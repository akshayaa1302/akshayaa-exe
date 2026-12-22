import { useState } from 'react'
import type { DesktopWindowState, WindowBounds, WindowId, WorkspaceSize } from '../types/desktop'

export function fitBounds(bounds: WindowBounds, workspace: WorkspaceSize): WindowBounds {
  if (!workspace.width || !workspace.height) return bounds
  const width = Math.min(Math.max(320, bounds.width), workspace.width)
  const height = Math.min(Math.max(240, bounds.height), workspace.height)
  return {
    width, height,
    x: Math.max(0, Math.min(bounds.x, workspace.width - width)),
    y: Math.max(0, Math.min(bounds.y, workspace.height - height)),
  }
}

const initialWindow: DesktopWindowState = {
  id: 'welcome',
  bounds: { x: 218, y: 102, width: 650, height: 395 },
  minimized: false,
  maximized: false,
}

/** The array is ordered back-to-front, so raising a window means moving it to the end. */
export default function useDesktopWindows(workspace: WorkspaceSize) {
  const [windows, setWindows] = useState<DesktopWindowState[]>([initialWindow])

  function open(id: WindowId) {
    setWindows(current => {
      const existing = current.find(item => item.id === id)
      if (existing) return [...current.filter(item => item.id !== id), { ...existing, minimized: false }]
      const offset = (current.length % 5) * 24
      const desired = id === 'welcome'
        ? initialWindow.bounds
        : { x: 255 + offset, y: 65 + offset, width: id === 'notes' ? 460 : id === 'music' ? 400 : 530, height: id === 'notes' ? 420 : id === 'music' ? 340 : 390 }
      return [...current, { id, bounds: fitBounds(desired, workspace), minimized: false, maximized: false }]
    })
  }

  function focus(id: WindowId) {
    setWindows(current => {
      const existing = current.find(item => item.id === id)
      if (!existing || current[current.length - 1]?.id === id) return current
      return [...current.filter(item => item.id !== id), existing]
    })
  }

  function update(id: WindowId, changes: Partial<DesktopWindowState>) {
    setWindows(current => current.map(item => item.id === id ? { ...item, ...changes } : item))
  }

  function toggleTask(id: WindowId) {
    setWindows(current => {
      const item = current.find(entry => entry.id === id)
      if (!item) return current
      const active = [...current].reverse().find(entry => !entry.minimized)
      if (!item.minimized && active?.id === id) {
        return current.map(entry => entry.id === id ? { ...entry, minimized: true } : entry)
      }
      return [...current.filter(entry => entry.id !== id), { ...item, minimized: false }]
    })
  }

  return {
    windows,
    activeId: [...windows].reverse().find(item => !item.minimized)?.id,
    open, focus, toggleTask,
    close: (id: WindowId) => setWindows(current => current.filter(item => item.id !== id)),
    minimize: (id: WindowId) => update(id, { minimized: true }),
    maximize: (id: WindowId) => {
      setWindows(current => {
        const item = current.find(entry => entry.id === id)
        if (!item) return current
        return [...current.filter(entry => entry.id !== id), { ...item, maximized: !item.maximized, minimized: false }]
      })
    },
    setBounds: (id: WindowId, bounds: WindowBounds) => update(id, { bounds: fitBounds(bounds, workspace) }),
  }
}
