import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PixelIcon from '../components/desktop/PixelIcon'
import RetroWindow from '../components/desktop/RetroWindow'
import Taskbar from '../components/desktop/Taskbar'
import WindowContent, { shortcuts, WelcomeContent, windowTitle } from '../components/desktop/WindowContent'
import useDesktopWindows from '../hooks/useDesktopWindows'
import type { WorkspaceSize } from '../types/desktop'
import '../styles/desktop.css'

const smallScreen = '(max-width: 899px), (max-height: 579px)'

export default function Desktop() {
  const workspaceRef = useRef<HTMLDivElement>(null)
  const [workspace, setWorkspace] = useState<WorkspaceSize>({ width: 0, height: 0 })
  const [mobile, setMobile] = useState(() => window.matchMedia(smallScreen).matches)
  const [mobileNote, setMobileNote] = useState(false)
  const manager = useDesktopWindows(workspace)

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

  if (mobile) return (
    <main className="mobile-launcher">
      <header className="mobile-launcher-top"><PixelIcon name="start"/><span>akshayaa.exe</span></header>
      <section className="mobile-welcome">
        <WelcomeContent/>
      </section>
      <nav className="mobile-shortcuts" aria-label="Portfolio applications">
        {shortcuts.map(item => item.id === 'notes' ? (
          <button key={item.id} type="button" aria-expanded={mobileNote} aria-controls="mobile-note"
            onClick={() => setMobileNote(value => !value)}>
            <PixelIcon name={item.id}/><span>{item.label}</span>
          </button>
        ) : (
          <Link key={item.id} to={item.path}><PixelIcon name={item.id}/><span>{item.label}</span></Link>
        ))}
      </nav>
      {mobileNote && <aside className="mobile-note" id="mobile-note"><WindowContent id="notes"/></aside>}
    </main>
  )

  return (
    <main className="retro-desktop" aria-label="Akshayaa's desktop">
      <div className="desktop-workspace" ref={workspaceRef}>
        <div className="wallpaper-mark" aria-hidden="true">
          <span>akshayaa.exe</span>
          <i>retro on the outside,<br/>scrapbook at heart.</i>
        </div>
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
        <button className="desktop-paper-note" type="button" onClick={() => manager.open('notes')}>
          <span>little reminder ♡</span>
          <strong>Keep creating.<br/>Keep growing.</strong>
        </button>
        {manager.windows.map((item, index) => (
          <RetroWindow key={item.id} window={item} workspace={workspace}
            title={windowTitle(item.id)} active={manager.activeId === item.id} stack={index}
            onFocus={() => manager.focus(item.id)}
            onClose={() => manager.close(item.id)}
            onMinimize={() => manager.minimize(item.id)}
            onMaximize={() => manager.maximize(item.id)}
            onBounds={bounds => manager.setBounds(item.id, bounds)}>
            <WindowContent id={item.id}/>
          </RetroWindow>
        ))}
      </div>
      <Taskbar windows={manager.windows} activeId={manager.activeId} onOpen={manager.open} onTask={manager.toggleTask}/>
    </main>
  )
}
