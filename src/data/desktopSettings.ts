export const wallpapers = [
  { id: 'sage-grid', label: 'Botanical scrapbook', description: 'Pressed flowers and vintage paper' },
  { id: 'sage-notebook', label: 'Sage notebook', description: 'Soft green grid paper' },
  { id: 'cream-paper', label: 'Cream paper', description: 'Warm vintage paper' },
  { id: 'rose-gingham', label: 'Dusty rose', description: 'Pink gingham' },
  { id: 'lilac-stars', label: 'Lilac skies', description: 'Muted lilac and subtle dots' },
  { id: 'forest-check', label: 'Forest garden', description: 'Deep green woven pattern' },
] as const
export type WallpaperId = typeof wallpapers[number]['id']
export const isWallpaper = (value: unknown): value is WallpaperId => wallpapers.some(item => item.id === value)

export const noteColors = ['tan', 'rose', 'sage', 'lilac'] as const
export type NoteColor = typeof noteColors[number]
export interface StickyNote { id: string; text: string; color: NoteColor }
export const initialNotes: StickyNote[] = [{ id: 'first-note', text: 'Keep creating.\nKeep growing. ♡', color: 'tan' }]
export const isNotes = (value: unknown): value is StickyNote[] => Array.isArray(value) && value.length <= 12 &&
  value.every(note => !!note && typeof note.id === 'string' && typeof note.text === 'string' && note.text.length <= 280 && noteColors.includes(note.color))
export const isVolume = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1
