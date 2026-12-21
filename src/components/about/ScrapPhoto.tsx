import { Image } from 'lucide-react'
import type { ScrapImage } from '../../data/about'

export default function ScrapPhoto({ photo, className = '', tape = true }: {
  photo: ScrapImage
  className?: string
  tape?: boolean
}) {
  return (
    <figure className={`scrap-photo ${tape ? 'scrap-photo-taped' : ''} ${className}`}>
      <div className="scrap-photo-image">
        {photo.src
          ? <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
          : <div className="scrap-photo-placeholder"><Image aria-hidden="true" size={25} strokeWidth={1}/><span>{photo.alt} to add</span></div>}
      </div>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  )
}
