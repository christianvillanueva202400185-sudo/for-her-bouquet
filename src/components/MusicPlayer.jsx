import { useRef, useState } from 'react'

export default function MusicPlayer({ src, label }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().catch(() => {
        // File missing or blocked — button just stays idle.
      })
      setPlaying(true)
    }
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
