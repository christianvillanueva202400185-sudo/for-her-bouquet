import { useState } from 'react'

export default function PhotoSlot({ src }) {
  const [broken, setBroken] = useState(false)
  const filename = src.split('/').pop()

  return (
    <div className="photo-slot">
      {!broken ? (
        <img src={src} alt="" onError={() => setBroken(true)} />
      ) : (
        <span className="missing-label">
          add
          <br />
          {filename}
        </span>
      )}
    </div>
  )
}
