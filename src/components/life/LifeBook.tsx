import { useState } from 'react'
import { Heart } from 'lucide-react'
import type { LifeAlbum } from '../../types/life'
import LifePhotoFrame from './LifePhotoFrame'
import LifePhotoViewer from './LifePhotoViewer'

export const photosPerSpread = 3

export default function LifeBook({ album, spread }: { album: LifeAlbum; spread: number }) {
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const start = spread * photosPerSpread
  const photos = album.photos.slice(start, start + photosPerSpread)

  return (
    <div className={`life-book tone-${album.tone}`}>
      <div className="life-book-page life-book-left">
        <div className="life-book-heading">
          <h2>{album.title}</h2>
          <p>{album.description}</p>
        </div>
        {photos[0] && <LifePhotoFrame photo={photos[0]} onOpen={() => setPhotoIndex(start)} className="life-main-photo"/>}
        {photos[0]?.note && <p className="life-photo-margin">{photos[0].note}</p>}
        {album.reflection && <p className="life-reflection">{album.reflection}</p>}
        {!photos.length && <p className="life-empty-album">Photos can be added to this chapter.</p>}
        <div className="life-book-flower" aria-hidden="true">
          <span/><span/><span/><span/><span/><i/>
        </div>
      </div>
      <div className="life-book-page life-book-right">
        {photos[1] && <LifePhotoFrame photo={photos[1]} onOpen={() => setPhotoIndex(start + 1)} className="life-secondary-photo"/>}
        {photos[2] && <LifePhotoFrame photo={photos[2]} onOpen={() => setPhotoIndex(start + 2)} className="life-tertiary-photo"/>}
        <span className="life-postage" aria-hidden="true"><Heart size={25} strokeWidth={1}/></span>
        <div className="life-torn-note">
          <p>{photos[2]?.note || photos[1]?.note || 'a little moment to keep ♡'}</p>
        </div>
      </div>
      {photoIndex !== null && album.photos[photoIndex] && (
        <LifePhotoViewer photos={album.photos} index={photoIndex} onChange={setPhotoIndex} onClose={() => setPhotoIndex(null)}/>
      )}
    </div>
  )
}
