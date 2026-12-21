import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { LifePhoto } from '../../types/life'
import { LifePhotoImage } from './LifePhotoFrame'

export default function LifePhotoViewer({ photos, index, onChange, onClose }: {
  photos: LifePhoto[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const photo = photos[index]

  useEffect(() => {
    const dialog = ref.current
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (dialog && !dialog.open) dialog.showModal()
    return () => {
      if (dialog?.open) dialog.close()
      previousFocus?.focus()
    }
  }, [])

  if (!photo) return null

  function move(delta: number) {
    const next = index + delta
    if (next >= 0 && next < photos.length) onChange(next)
  }

  return (
    <dialog ref={ref} className="life-lightbox" aria-label="Photograph viewer"
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
      }}>
      <div className="life-lightbox-content">
        <header>
          <span>{index + 1} of {photos.length}</span>
          <button type="button" aria-label="Close photo viewer" onClick={onClose} autoFocus><X size={22}/></button>
        </header>
        <div className="life-lightbox-photo"><LifePhotoImage photo={photo}/></div>
        <p className="life-polaroid-caption">{photo.caption}</p>
        {photo.date && <p className="life-photo-date">{photo.date}</p>}
        {photo.note && <p className="life-lightbox-note">{photo.note}</p>}
        <footer>
          <button type="button" onClick={() => move(-1)} disabled={index === 0}><ChevronLeft size={18} aria-hidden="true"/> Previous photo</button>
          <button type="button" onClick={() => move(1)} disabled={index === photos.length - 1}>Next photo <ChevronRight size={18} aria-hidden="true"/></button>
        </footer>
      </div>
    </dialog>
  )
}
