import PhotoSlot from './PhotoSlot.jsx'

const ANGLES_8 = [0, 45, 90, 135, 180, 225, 270, 315]
const ANGLES_6 = [0, 60, 120, 180, 240, 300]

export default function Flower({ src, size, alt = false, petalCount = 8, delay = 0 }) {
  const angles = petalCount === 6 ? ANGLES_6 : ANGLES_8

  return (
    <div
      className={`flower${alt ? ' alt' : ''}`}
      style={{ width: size, height: size, animationDelay: `${delay}s` }}
    >
      <div className="petals">
        {angles.map((a) => (
          <div
            key={a}
            className="petal"
            style={{ transform: `rotate(${a}deg) translate(-50%,-100%)` }}
          />
        ))}
      </div>
      <PhotoSlot src={src} />
    </div>
  )
}
