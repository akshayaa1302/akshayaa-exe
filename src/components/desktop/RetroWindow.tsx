import type { ReactNode } from 'react'
import { Rnd } from 'react-rnd'
import { Minus, Square, X, Copy } from 'lucide-react'
import PixelIcon from './PixelIcon'
import { fitBounds } from '../../hooks/useDesktopWindows'
import type { DesktopWindowState, WindowBounds, WorkspaceSize } from '../../types/desktop'

interface Props {
  window: DesktopWindowState
  workspace: WorkspaceSize
  title: string
  active: boolean
  stack: number
  children: ReactNode
  onFocus: () => void
  onClose: () => void
  onMinimize: () => void
  onMaximize: () => void
  onBounds: (bounds: WindowBounds) => void
}

export default function RetroWindow({ window, workspace, title, active, stack, children,
  onFocus, onClose, onMinimize, onMaximize, onBounds }: Props) {
  const bounds = window.maximized
    ? { x: 0, y: 0, width: workspace.width, height: workspace.height }
    : fitBounds(window.bounds, workspace)

  if (window.minimized || !workspace.width || !workspace.height) return null

  return (
    <Rnd
      bounds="parent"
      size={{ width: bounds.width, height: bounds.height }}
      position={{ x: bounds.x, y: bounds.y }}
      minWidth={320}
      minHeight={240}
      maxWidth={workspace.width}
      maxHeight={workspace.height}
      disableDragging={window.maximized}
      enableResizing={!window.maximized}
      dragHandleClassName="retro-window-title"
      cancel=".window-controls, button, a"
      style={{ zIndex: stack + 10 }}
      className={`retro-window ${active ? 'is-active' : ''}`}
      onDragStart={() => onFocus()}
      onResizeStart={() => { onFocus() }}
      onDragStop={(_, data) => onBounds({ ...bounds, x: data.x, y: data.y })}
      onResizeStop={(_, __, ref, ___, position) => onBounds({
        ...position, width: ref.offsetWidth, height: ref.offsetHeight,
      })}
    >
      <section className="retro-window-frame" aria-labelledby={`title-${window.id}`}
        onPointerDown={onFocus} onFocusCapture={onFocus}>
        <header className="retro-window-title" onDoubleClick={onMaximize}>
          <PixelIcon name={window.id} className="window-title-icon"/>
          <h2 id={`title-${window.id}`} tabIndex={0}
            title="Arrow keys move. Shift + arrow keys resize."
            onKeyDown={event => {
              if (window.maximized || !event.key.startsWith('Arrow')) return
              event.preventDefault()
              const dx = event.key === 'ArrowRight' ? 16 : event.key === 'ArrowLeft' ? -16 : 0
              const dy = event.key === 'ArrowDown' ? 16 : event.key === 'ArrowUp' ? -16 : 0
              onBounds(event.shiftKey
                ? { ...bounds, width: bounds.width + dx, height: bounds.height + dy }
                : { ...bounds, x: bounds.x + dx, y: bounds.y + dy })
            }}>{title}</h2>
          <div className="window-controls" onDoubleClick={e => e.stopPropagation()}>
            <button type="button" title="Minimise" aria-label={`Minimise ${title}`} onClick={onMinimize}><Minus size={15}/></button>
            <button type="button" title={window.maximized ? 'Restore' : 'Maximise'} aria-label={`${window.maximized ? 'Restore' : 'Maximise'} ${title}`} onClick={onMaximize}>
              {window.maximized ? <Copy size={13}/> : <Square size={13}/>}
            </button>
            <button type="button" className="close-window" title="Close" aria-label={`Close ${title}`} onClick={onClose}><X size={16}/></button>
          </div>
        </header>
        <div className="retro-window-content">{children}</div>
      </section>
    </Rnd>
  )
}
