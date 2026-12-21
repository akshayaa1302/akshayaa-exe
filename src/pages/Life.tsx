import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react'
import { lifeAlbums } from '../data/life'
import LifeBook, { photosPerSpread } from '../components/life/LifeBook'
import '../styles/life.css'

export default function Life() {
  const [params, setParams] = useSearchParams()
  const albumIndex = Math.max(0, lifeAlbums.findIndex(album => album.id === params.get('album')))
  const album = lifeAlbums[albumIndex]

  if (!album) return <section className="life-journal"><h1>My life scrapbook</h1><p>Albums will be added here.</p></section>

  const spreadCount = Math.max(1, Math.ceil(album.photos.length / photosPerSpread))
  const requested = Number(params.get('spread') ?? '1') - 1
  const spread = Number.isSafeInteger(requested) ? Math.min(Math.max(0, requested), spreadCount - 1) : 0

  function navigate(index: number, nextSpread = 0) {
    const next = lifeAlbums[index]
    if (!next) return
    const query = new URLSearchParams(params)
    query.set('album', next.id)
    if (nextSpread > 0) query.set('spread', String(nextSpread + 1))
    else query.delete('spread')
    setParams(query)
  }

  function previous() {
    if (spread > 0) navigate(albumIndex, spread - 1)
    else if (albumIndex > 0) {
      const previousAlbum = lifeAlbums[albumIndex - 1]
      navigate(albumIndex - 1, Math.max(0, Math.ceil(previousAlbum.photos.length / photosPerSpread) - 1))
    }
  }

  function next() {
    if (spread < spreadCount - 1) navigate(albumIndex, spread + 1)
    else navigate(albumIndex + 1)
  }

  const firstPage = albumIndex === 0 && spread === 0
  const lastPage = albumIndex === lifeAlbums.length - 1 && spread === spreadCount - 1

  return (
    <article className="life-journal" aria-labelledby="life-title">
      <header className="life-journal-header">
        <div>
          <h1 id="life-title">The <em>little things.</em></h1>
          <p className="life-handwritten">a scrapbook of my poly days ♡</p>
        </div>
        <p>A collection of dances, people, school days and little moments I want to hold on to.</p>
      </header>

      <div className="life-album-layout">
        <nav className="life-chapter-nav" aria-label="Scrapbook chapters">
          <h2><BookOpen size={18} strokeWidth={1.5} aria-hidden="true"/> Chapters</h2>
          <div className="life-chapter-links">
            {lifeAlbums.map((entry, i) => (
              <button key={entry.id} type="button" className={`life-chapter-button marker-${entry.tone} ${i === albumIndex ? 'current-chapter' : ''}`}
                aria-pressed={i === albumIndex} onClick={() => navigate(i)}>
                <span className="life-chapter-tab" aria-hidden="true"/>{entry.title}
              </button>
            ))}
          </div>
        </nav>

        <div className="life-album-main">
          <div className="life-album-toolbar"><span aria-live="polite">{album.title}{spreadCount > 1 ? ` · Spread ${spread + 1} of ${spreadCount}` : ''}</span><span>Chapter {albumIndex + 1} / {lifeAlbums.length}</span></div>
          <LifeBook key={`${album.id}-${spread}`} album={album} spread={spread}/>
          <nav className="life-page-controls" aria-label="Turn scrapbook pages">
            <button type="button" disabled={firstPage} onClick={previous}><ChevronLeft size={18} aria-hidden="true"/> Previous</button>
            <span>{albumIndex + 1} / {lifeAlbums.length}</span>
            <button type="button" disabled={lastPage} onClick={next}>Next <ChevronRight size={18} aria-hidden="true"/></button>
          </nav>
        </div>
      </div>
    </article>
  )
}
