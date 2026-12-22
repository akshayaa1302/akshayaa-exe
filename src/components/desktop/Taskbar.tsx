import { useEffect, useRef, useState } from 'react'
import PixelIcon from './PixelIcon'
import { shortcuts, desktopExtras, windowTitle } from './WindowContent'
import type { DesktopWindowState, WindowId } from '../../types/desktop'

interface Props {
  windows: DesktopWindowState[]
  activeId?: WindowId
  onOpen: (id: WindowId) => void
  onTask: (id: WindowId) => void
  playing: boolean
}

const formatTime = (date: Date) => new Intl.DateTimeFormat('en-SG', { hour: '2-digit', minute: '2-digit', hour12: false }).format(date)
const formatDate = (date: Date) => new Intl.DateTimeFormat('en-SG', { day: 'numeric', month: 'short' }).format(date)

export default function Taskbar({ windows, activeId, onOpen, onTask, playing }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [now, setNow] = useState(() => new Date())
  const menuRef = useRef<HTMLDivElement>(null)
  const startRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setMenuOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        startRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [menuOpen])

  const choose = (id: WindowId) => { onOpen(id); setMenuOpen(false); startRef.current?.focus() }

  return (
    <footer className="desktop-taskbar">
      <div className="start-wrap" ref={menuRef}>
        <button ref={startRef} className="start-button" type="button" aria-expanded={menuOpen}
          aria-controls="desktop-start-menu" onClick={() => setMenuOpen(open => !open)}>
          <PixelIcon name="start"/> Start
        </button>
        {menuOpen && (
          <nav className="start-menu" id="desktop-start-menu" aria-label="Start menu">
            <div className="start-menu-header">akshayaa.exe</div>
            <button type="button" onClick={() => choose('welcome')}><PixelIcon name="welcome"/> Welcome</button>
            {[...shortcuts, ...desktopExtras].map(item => <button type="button" key={item.id} onClick={() => choose(item.id)}>
              <PixelIcon name={item.id}/>{item.label}
            </button>)}
          </nav>
        )}
      </div>
      <div className="taskbar-apps" aria-label="Open windows">
        {windows.map(item => (
          <button type="button" key={item.id} className={`task-button ${activeId === item.id ? 'task-active' : ''} ${item.minimized ? 'task-minimized' : ''}`}
            aria-pressed={activeId === item.id} title={`${item.minimized ? 'Restore' : 'Show'} ${windowTitle(item.id)}`}
            onClick={() => onTask(item.id)}>
            <PixelIcon name={item.id}/><span>{windowTitle(item.id)}</span>
          </button>
        ))}
      </div>
      <div className="desktop-tray">
        <button type="button" aria-label={playing ? 'Open music player (playing)' : 'Open music player'} title="Music Player" onClick={() => onOpen('music')} className={playing ? 'tray-playing' : ''}><PixelIcon name="music"/></button>
        <button type="button" aria-label="Open wallpaper settings" title="Wallpaper" onClick={() => onOpen('wallpaper')}><PixelIcon name="wallpaper"/></button>
      </div>
      <time className="taskbar-clock" dateTime={now.toISOString()} title={now.toLocaleDateString()}>
        <span>{formatTime(now)}</span><small>{formatDate(now)}</small>
      </time>
    </footer>
  )
}
