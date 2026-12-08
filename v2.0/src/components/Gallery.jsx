import { useState } from 'react'

const url = (file) => `${import.meta.env.BASE_URL}${file}`

/** Screenshot gallery for a case study: one large image, thumbnails to switch. */
export default function Gallery({ images }) {
  const [i, setI] = useState(0)
  const img = images[i]

  return (
    <section className="gallery" aria-label="Screenshots">
      <h3 className="label mono">Screenshots</h3>
      <figure className="shot">
        <a href={url(img.file)} target="_blank" rel="noreferrer" title="Open full size">
          <img src={url(img.file)} alt={img.alt} loading="lazy" />
        </a>
        <figcaption>{img.caption}</figcaption>
      </figure>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((im, k) => (
            <button
              key={im.file}
              type="button"
              className={`thumb${k === i ? ' on' : ''}`}
              onClick={() => setI(k)}
              aria-label={`Show screenshot ${k + 1}: ${im.alt}`}
              aria-pressed={k === i}
            >
              <img src={url(im.file)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
