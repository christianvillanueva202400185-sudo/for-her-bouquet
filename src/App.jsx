import Flower from './components/Flower.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import { content } from './content.js'

export default function App() {
  return (
    <div className="page">
      <h1 className="headline">{content.headline}</h1>
      <p className="subtext">{content.message}</p>

      <div className="bouquet">
        <svg className="stems" viewBox="0 0 560 520" preserveAspectRatio="none">
          <path d="M280,500 C280,420 300,300 300,220" stroke="var(--sage)" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M280,500 C270,430 210,340 180,260" stroke="var(--sage)" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M280,500 C290,430 370,340 400,270" stroke="var(--sage)" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M280,500 C255,440 130,380 100,320" stroke="var(--sage)" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M280,500 C305,440 440,380 480,320" stroke="var(--sage)" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>

        <div className="leaf" style={{ width: 60, height: 34, left: 170, top: 390, transform: 'rotate(-25deg)' }} />
        <div className="leaf" style={{ width: 56, height: 32, left: 350, top: 400, transform: 'rotate(35deg)' }} />
        <div className="leaf" style={{ width: 44, height: 26, left: 120, top: 340, transform: 'rotate(-45deg)' }} />

        <div style={{ position: 'absolute', left: 210, top: 60 }}>
          <Flower src={content.photos.center} size={170} delay={0.05} />
        </div>
        <div style={{ position: 'absolute', left: 90, top: 120 }}>
          <Flower src={content.photos.left} size={130} alt delay={0.15} />
        </div>
        <div style={{ position: 'absolute', left: 340, top: 130 }}>
          <Flower src={content.photos.right} size={130} delay={0.25} />
        </div>
        <div style={{ position: 'absolute', left: 20, top: 230 }}>
          <Flower src={content.photos.farLeft} size={96} alt petalCount={6} delay={0.35} />
        </div>
        <div style={{ position: 'absolute', left: 444, top: 230 }}>
          <Flower src={content.photos.farRight} size={96} petalCount={6} delay={0.45} />
        </div>

        <svg className="bow" style={{ left: 240, top: 478, width: 80, height: 56 }} viewBox="0 0 80 56">
          <path d="M40,28 C40,10 10,4 4,16 C-2,28 20,32 40,28 Z" fill="var(--rose-deep)" />
          <path d="M40,28 C40,10 70,4 76,16 C82,28 60,32 40,28 Z" fill="var(--rose-deep)" />
          <circle cx="40" cy="28" r="7" fill="var(--rose)" />
          <path d="M40,30 C34,40 26,46 20,52" stroke="var(--rose-deep)" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M40,30 C46,40 54,46 60,52" stroke="var(--rose-deep)" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      <p className="signature">{content.signature}</p>

      <MusicPlayer src={content.music} label={content.musicLabel} />
    </div>
  )
}
