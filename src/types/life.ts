export type AlbumTone = 'sage' | 'rose' | 'tan' | 'lilac'
export interface LifePhoto {
  id: string
  src?: string
  alt: string
  caption: string
  date?: string
  note?: string
}
export interface LifeAlbum {
  id: string
  title: string
  tone: AlbumTone
  description: string
  reflection?: string
  photos: LifePhoto[]
}
