import { Image, Maximize2 } from 'lucide-react'
import type { LifePhoto } from '../../types/life'

export function LifePhotoImage({ photo }: { photo: LifePhoto }) {
  return photo.src
    ? <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"/>
    : <span className="life-photo-placeholder"><Image size={30} strokeWidth={1} aria-hidden="true"/><span>{photo.alt} to add</span></span>
}

export default function LifePhotoFrame({ photo, onOpen, className = '' }: {
  photo: LifePhoto
  onOpen: () => void
  className?: string
}) {
  return (
    <button type="button" className={`life-polaroid ${className}`} onClick={onOpen} aria-label={`View ${photo.alt}`}>
      <span className="life-polaroid-image"><LifePhotoImage photo={photo}/><span className="life-photo-expand"><Maximize2 size={15} aria-hidden="true"/></span></span>
      <span className="life-polaroid-caption">{photo.caption}</span>
      {photo.date && <span className="life-photo-date">{photo.date}</span>}
    </button>
  )
}
