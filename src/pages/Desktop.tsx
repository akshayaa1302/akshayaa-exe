import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PixelIcon from '../components/desktop/PixelIcon'
import RetroWindow from '../components/desktop/RetroWindow'
import Taskbar from '../components/desktop/Taskbar'
import WindowContent, { shortcuts, desktopExtras, WelcomeContent, windowTitle } from '../components/desktop/WindowContent'
import StickyNotes from '../components/desktop/StickyNotes'
import WallpaperSettings from '../components/desktop/WallpaperSettings'
import MusicPlayer from '../components/desktop/MusicPlayer'
import PixelCat from '../components/desktop/PixelCat'
import useDesktopWindows from '../hooks/useDesktopWindows'
import useDesktopMusic from '../hooks/useDesktopMusic'
import useStoredState from '../hooks/useStoredState'
import { initialNotes, isNotes, isWallpaper, type StickyNote, type WallpaperId } from '../data/desktopSettings'
import type { WorkspaceSize, WindowId } from '../types/desktop'
import '../styles/desktop.css'
import '../styles/desktop-extras.css'
import '../styles/desktop-polish.css'

const smallScreen = '(max-width: 899px), (max-height: 579px)'
type ExtraId = 'notes' | 'music' | 'wallpaper'

export default function Desktop() {
  const workspaceRef = useRef<HTMLDivElement>(null)
  const [workspace, setWorkspace] = useState<WorkspaceSize>({ width: 0, height: 0 })
  const [mobile, setMobile] = useState(() => window.matchMedia(smallScreen).matches)
  const [mobileApp, setMobileApp] = useState<ExtraId | null>(null)
  const [notes, setNotes] = useStoredState('akshayaa.notes.v1', initialNotes, isNotes)
  const [wallpaper, setWallpaper] = useStoredState<WallpaperId>('akshayaa.wallpaper.v1', 'sage-grid', isWallpaper)
  const manager = useDesktopWindows(workspace)
  const music = useDesktopMusic()

  useEffect(() => {
    const media = window.matchMedia(smallScreen)
    const update = () => setMobile(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const area = workspaceRef.current
    if (!area || mobile) return
    const measure = () => setWorkspace({ width: area.clientWidth, height: area.clientHeight })
    const observer = new ResizeObserver(measure)
    observer.observe(area)
    measure()
    return () => observer.disconnect()
  }, [mobile])

  function addNote() {
    const id = globalThis.crypto?.randomUUID?.() ?? `note-${Date.now()}-${Math.random().toString(36).slice(2)}`
    setNotes(current => current.length < 12 ? [...current, { id, text: '', color: 'tan' }] : current)
  }
  function updateNote(id: string, changes: Partial<Pick<StickyNote, 'text' | 'color'>>) {
    setNotes(current => current.map(note => note.id === id ? { ...note, ...changes } : note))
  }
  function deleteNote(id: string) {
    setNotes(current => current.filter(note => note.id !== id))
  }
  function content(id: WindowId) {
    if (id === 'notes') return <StickyNotes notes={notes} onAdd={addNote} onUpdate={updateNote} onDelete={deleteNote}/>
    if (id === 'music') return <MusicPlayer music={music}/>
    if (id === 'wallpaper') return <WallpaperSettings value={wallpaper} onChange={setWallpaper}/>
    return <WindowContent id={id}/>
  }

  return (
    <>
      {/* Keep one audio element mounted across window changes and mobile/desktop layouts. */}
      <audio ref={music.audioRef} src="/audio/little-paper-moons.mp3" preload="none" loop={music.loop}
        onPlay={music.onPlay} onPause={music.onPause} onEnded={music.onPause}
        onLoadedMetadata={music.syncTime} onTimeUpdate={music.syncTime} onError={music.onError}/>
      {mobile ? (
        <main className={`mobile-launcher wallpaper-${wallpaper}`}>
          <header className="mobile-launcher-top"><PixelIcon name="start"/><span>akshayaa.exe</span><PixelCat/></header>
          <section className="mobile-welcome"><WelcomeContent/></section>
          <nav className="mobile-shortcuts" aria-label="Portfolio applications">
            {shortcuts.filter(item => item.id !== 'notes').map(item =>
              <Link key={item.id} to={item.path}><PixelIcon name={item.id}/><span>{item.label}</span></Link>
            )}
            {[{ id: 'notes' as const, label: 'Sticky Notes' }, ...desktopExtras].map(item =>
              <button key={item.id} type="button" aria-expanded={mobileApp === item.id}
                onClick={() => setMobileApp(current => current === item.id ? null : item.id)}>
                <PixelIcon name={item.id}/><span>{item.label}</span>
              </button>
            )}
          </nav>
          {mobileApp && <aside className="mobile-extra"><h2>{windowTitle(mobileApp)}</h2>{content(mobileApp)}</aside>}
        </main>
      ) : (
        <main className="retro-desktop" aria-label="Akshayaa's desktop">
          <div className={`desktop-workspace wallpaper-${wallpaper}`} ref={workspaceRef}>
            <header className="desktop-topline">
              <div className="desktop-brand">
                <span>akshayaa.exe</span>
                <i>my little digital world</i>
              </div>
              <div className="desktop-quick-apps" aria-label="Desktop settings">
                {desktopExtras.map(item => (
                  <button key={item.id} type="button" onClick={() => manager.open(item.id)}>
                    <PixelIcon name={item.id}/><span>{item.label}</span>
                  </button>
                ))}
              </div>
              <div className="desktop-cat-position"><PixelCat/></div>
            </header>
            <nav className="desktop-shortcuts" aria-label="Desktop shortcuts">
              {shortcuts.map(item => (
                <button type="button" key={item.id} onClick={() => manager.open(item.id)}>
                  <PixelIcon name={item.id}/><span>{item.label}</span>
                </button>
              ))}
              <button type="button" onClick={() => manager.open('welcome')}>
                <PixelIcon name="welcome"/><span>Welcome</span>
              </button>
            </nav>
            <aside className="desktop-scraps" aria-label="Desktop scrapbook">
              <button className={`desktop-paper-note sticky-${notes[0]?.color ?? 'tan'}`} type="button" onClick={() => manager.open('notes')} aria-label="Open sticky notes">
                <span>little reminder ♡</span>
                <strong>{notes[0]?.text || 'Add a little note…'}</strong>
              </button>
              <Link className="desktop-scrapbook-link" to="/life">
                <PixelIcon name="life"/>
                <span>My Life<small>open my scrapbook ↗</small></span>
              </Link>
            </aside>
            {manager.windows.map((item, index) => (
              <RetroWindow key={item.id} window={item} workspace={workspace}
                title={windowTitle(item.id)} active={manager.activeId === item.id} stack={index}
                onFocus={() => manager.focus(item.id)}
                onClose={() => manager.close(item.id)}
                onMinimize={() => manager.minimize(item.id)}
                onMaximize={() => manager.maximize(item.id)}
                onBounds={bounds => manager.setBounds(item.id, bounds)}>
                {content(item.id)}
              </RetroWindow>
            ))}
          </div>
          <Taskbar windows={manager.windows} activeId={manager.activeId} onOpen={manager.open} onTask={manager.toggleTask} playing={music.playing}/>
        </main>
      )}
    </>
  )
}
