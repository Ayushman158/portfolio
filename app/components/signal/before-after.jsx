import Image from 'next/image'
import StatusBadge from './status-badge'

/*
 * Two signs side by side, so both can be read at once without touching anything.
 * Both panes share one ratio, and neither is filtered: a fair comparison needs
 * the two pictures treated the same, and sign artwork is never filtered.
 *
 * Each pane is { src, alt, title, note, status?, focus?, crop?, annotation? }.
 *   focus  CSS object-position, when the picture simply fills the pane
 *   crop   a class that positions a zoomed image by hand (used for the close
 *          crops of platform 3), with the image's own width and height
 */
function Pane({ pane, ratio, sizes }) {
  return (
    <div className="ed-ba__pane">
      <div className="ed-ba__visual">
        <div className="ed-photo ed-photo--plain ed-ba__frame" style={{ aspectRatio: ratio.replace('/', ' / ') }}>
          {pane.crop
            ? <img src={pane.src} alt={pane.alt} width={pane.width} height={pane.height} loading="lazy" className={`ed-ba__crop ${pane.crop}`} />
            : <Image src={pane.src} alt={pane.alt} fill sizes={sizes} style={{ objectFit: 'cover', objectPosition: pane.focus || 'center' }} />}
          {pane.status && <StatusBadge variant={pane.status} className="ed-photo__badge" />}
        </div>
        {pane.annotation}
      </div>
      <p className="ed-ba__text"><strong>{pane.title}</strong>{pane.note && <span>{pane.note}</span>}</p>
    </div>
  )
}

export default function BeforeAfter({ before, after, ratio = '16/9', fig, caption, label }) {
  const sizes = '(min-width: 768px) 50vw, 100vw'
  return (
    <figure className="ed-fig ed-ba" data-reveal="" role="group" aria-label={label}>
      <div className="ed-ba__panes">
        <Pane pane={before} ratio={ratio} sizes={sizes} />
        <Pane pane={after} ratio={ratio} sizes={sizes} />
      </div>
      {(fig || caption) && (
        <figcaption className="ed-cap">
          {fig && <span className="ed-cap__fig">Fig. {Number(fig)}</span>}
          {caption && <span className="ed-cap__text">{caption}</span>}
        </figcaption>
      )}
    </figure>
  )
}
