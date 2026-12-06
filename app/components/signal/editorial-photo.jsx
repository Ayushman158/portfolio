'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import StatusBadge from './status-badge'

/*
 * One image on the Signal page, with its figure number, caption and status.
 *
 * `treatment` decides how much is done to the picture:
 *   'photo'  a real field photo: slight desaturation, grain, vignette, and the
 *            navy tint when tone="navy". All of it is CSS; the file is untouched.
 *   'plain'  sign artwork, mockups and AI-generated concepts: frame, caption and
 *            badge only. Nothing is filtered, because legibility is what was
 *            tested, and an AI image must never be dressed up as a photograph.
 * An image badged `ai` is always plain, whatever is passed.
 *
 * `span` is how many of the 12 grid columns the image takes (8, 10 or 12) and
 * `start` is the column it begins on. `bleed` runs it to both window edges.
 * `focus` is the CSS object-position, for keeping the sign text inside the crop.
 */
export default function EditorialPhoto({
  src, alt, fig, caption, status,
  ratio = '3/2', bleed = false, tone = 'neutral', treatment = 'photo',
  span = 12, start, focus = 'center', priority = false, hero = false,
  sizes = '(min-width: 1280px) 1280px, 100vw',
  children, // anything drawn over the picture, inside its frame (the pictogram grid)
}) {
  const plain = treatment === 'plain' || status === 'ai'
  const frame = useRef(null)
  // 'shown' until the script decides this image is below the fold, so a visitor
  // without script, or with Reduced Motion, always sees the picture.
  const [reveal, setReveal] = useState('shown')

  useEffect(() => {
    const el = frame.current
    // The hero never hides: the homepage card grows into it.
    if (hero) return undefined
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return undefined
    setReveal('pre')
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setReveal('in')
      io.disconnect()
    }, { rootMargin: '0px 0px -10% 0px' })
    // Watch the figure, not the frame: while the frame is wiped shut it has no visible
    // area, so a jump straight to it (an anchor link, Back) would never count as "in view".
    io.observe(el.closest('figure') || el)
    return () => io.disconnect()
  }, [hero])

  return (
    // data-reveal="" tells the site-wide rise (page-reveal.jsx) to leave this
    // figure alone: it has its own wipe.
    <figure className={`ed-fig ${bleed ? 'ed-fig--bleed' : ''}`} data-reveal="" data-span={span}
      style={start ? { '--ed-start': start } : undefined} {...(hero ? { 'data-case-hero': '' } : {})}>
      <div ref={frame} className={`ed-photo ${plain ? 'ed-photo--plain' : ''} ${!plain && tone === 'navy' ? 'navy' : ''}`}
        data-state={reveal} style={{ aspectRatio: ratio.replace('/', ' / ') }}>
        <Image src={src} alt={alt} fill sizes={bleed ? '100vw' : sizes} priority={priority}
          style={{ objectFit: 'cover', objectPosition: focus }} />
        {!plain && tone === 'navy' && <span className="tint" aria-hidden="true" />}
        {!plain && <span className="lift" aria-hidden="true" />}
        {!plain && <span className="grain" aria-hidden="true" />}
        {children}
        {status && <StatusBadge variant={status} className="ed-photo__badge" />}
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
