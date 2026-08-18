import { useEffect, useRef, useState } from 'react'

export default function MusicPlayer({ src, label }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const fallbackIntervalRef = useRef(null)
  const fallbackContextRef = useRef(null)

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
      if (fallbackIntervalRef.current) {
        clearInterval(fallbackIntervalRef.current)
      }
      if (fallbackContextRef.current) {
        fallbackContextRef.current.close().catch(() => {})
      }
    }
  }, [])

  const stopFallback = () => {
    if (fallbackIntervalRef.current) {
      clearInterval(fallbackIntervalRef.current)
      fallbackIntervalRef.current = null
    }

    if (fallbackContextRef.current) {
      fallbackContextRef.current.close().catch(() => {})
      fallbackContextRef.current = null
    }
  }

  const startFallbackTone = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) {
      return false
    }

    const ctx = new AudioContextClass()
    fallbackContextRef.current = ctx

    const notes = [261.63, 329.63, 392.0, 329.63, 293.66, 392.0, 440.0]
    let index = 0

    const playNote = () => {
      if (!fallbackContextRef.current) return

      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const frequency = notes[index % notes.length]

      osc.type = 'sine'
      osc.frequency.value = frequency
      gain.gain.value = 0.0001

      osc.connect(gain)
      gain.connect(ctx.destination)

      const start = ctx.currentTime
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45)

      osc.start(start)
      osc.stop(start + 0.5)
      index += 1
    }

    playNote()
    fallbackIntervalRef.current = setInterval(playNote, 420)
    return true
  }

  const toggle = async () => {
    const audio = audioRef.current

    if (playing) {
      if (audio) {
        audio.pause()
      }
      stopFallback()
      setPlaying(false)
      return
    }

    if (audio && src) {
      try {
        audio.volume = 0.6
        await audio.play()
        setPlaying(true)
        return
      } catch {
        // Fall back to a generated tone when the file is missing or blocked.
      }
    }

    if (startFallbackTone()) {
      setPlaying(true)
      return
    }

    setPlaying(false)
  }

  return (
    <>
      <audio ref={audioRef} src={src} loop onEnded={() => setPlaying(false)} />
      <button
        className={`music-btn${playing ? ' playing' : ''}`}
        onClick={toggle}
        aria-pressed={playing}
      >
        <span className="dot" />
        {playing ? 'playing' : label}
      </button>
    </>
  )
}
