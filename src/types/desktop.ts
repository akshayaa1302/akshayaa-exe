export type WindowId = 'welcome' | 'about' | 'projects' | 'experience' | 'life' | 'skills' | 'resume' | 'contact' | 'notes' | 'music' | 'wallpaper'

export interface WindowBounds {
  x: number
  y: number
  width: number
  height: number
}

export interface DesktopWindowState {
  id: WindowId
  bounds: WindowBounds
  minimized: boolean
  maximized: boolean
}

export interface WorkspaceSize {
  width: number
  height: number
}
