import { useEffect, useRef, useState } from 'react'
import useStoredState from './useStoredState'
import { isVolume } from '../data/desktopSettings'

export default function useDesktopMusic() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useStoredState('akshayaa.volume.v1', 0.4, isVolume)
  const [loop, setLoop] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  async function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) { audio.pause(); return }
    try {
      setError('')
      await audio.play()
    } catch {
      setError('Playback could not start. Try again or check your audio settings.')
    }
  }

  function seek(time: number) {
    const audio = audioRef.current
    if (!audio || !Number.isFinite(audio.duration)) return
    audio.currentTime = Math.min(Math.max(0, time), audio.duration)
    setPosition(audio.currentTime)
  }

  function syncTime() {
    const audio = audioRef.current
    if (!audio) return
    setPosition(audio.currentTime)
    setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
  }

  return {
    audioRef, playing, position, duration, volume, loop, error, toggle, seek, setVolume, setLoop, syncTime,
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onError: () => { setError('Audio is unavailable. Check that the included track is in public/audio.'); setPlaying(false) },
  }
}
export type DesktopMusic = ReturnType<typeof useDesktopMusic>
