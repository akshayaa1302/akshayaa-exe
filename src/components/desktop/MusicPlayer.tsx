import { Play, Pause, Repeat, Volume2 } from 'lucide-react'
import type { DesktopMusic } from '../../hooks/useDesktopMusic'

function time(seconds: number) {
  const value = Math.floor(seconds)
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`
}

export default function MusicPlayer({ music }: { music: DesktopMusic }) {
  return (
    <section className="music-app">
      <div className="music-track">
        <div className={`music-record ${music.playing ? 'record-playing' : ''}`} aria-hidden="true"><span/></div>
        <div><h3>Little paper moons</h3><p>Original instrumental loop</p></div>
      </div>
      <div className="music-progress">
        <input type="range" min="0" max={music.duration || 1} step="0.1" value={music.position}
          aria-label="Playback position" disabled={!music.duration} onChange={event => music.seek(Number(event.target.value))}/>
        <div><span>{time(music.position)}</span><span>{time(music.duration)}</span></div>
      </div>
      <div className="music-controls">
        <button type="button" className="retro-action primary" onClick={() => void music.toggle()}>
          {music.playing ? <Pause size={18}/> : <Play size={18}/>} {music.playing ? 'Pause' : 'Play'}
        </button>
        <button type="button" className="retro-action" aria-pressed={music.loop} onClick={() => music.setLoop(value => !value)}><Repeat size={16}/> Loop {music.loop ? 'on' : 'off'}</button>
      </div>
      <label className="music-volume"><Volume2 size={17} aria-hidden="true"/> Volume
        <input aria-label="Volume" type="range" min="0" max="1" step="0.05" value={music.volume} onChange={event => music.setVolume(Number(event.target.value))}/>
      </label>
      {music.error && <p className="music-error" role="status">{music.error}</p>}
    </section>
  )
}
