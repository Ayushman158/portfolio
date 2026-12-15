'use client'

import Image from 'next/image'
import FramedImage from './framed-image'
import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'

/*
 * One trip in five steps: ticket, fare gate, fork sign, platform, train.
 *
 * Wide screens (1024px and up): a mosaic. The ticket stands tall on the left;
 * the other four steps sit two by two beside it, so the whole trip fits in one
 * screen. Under the block runs a hairline with five stops, and a violet "5"
 * (the platform this trip uses) travels along it as the line scrolls up the window.
 *
 * Below 1024px: the steps stack, the hairline runs down the left edge with a
 * stop beside each step, and the "5" travels down it.
 *
 * Reduced Motion, or no script: the marker stays on the first stop and every
 * step is visible. Nothing here is hidden waiting for the scroll.
 *
 * Each step is { name, area, caption, src, alt, and then either width + height
 * (shown whole), or frame (the cell's shape) with focus (object-position) for a
 * crop, or frame + inner (the picture's own shape, centred in the cell on black)
 * for very wide artwork. enlarge: true opens the full image in a new tab }.
 * A step can supply its own visual, such as the QR ticket comparison.
 * Concept photos can use a calmRegion polygon in the frame to keep the sign in colour.
 */
function Picture({ step }) {
  const sizes = step.area === 'ticket' ? '(min-width: 1024px) 400px, 240px' : '(min-width: 1024px) 420px, 100vw'
  let img
  if (step.inner) {
    img = (
      <span className="ed-photo ed-photo--plain ed-journey__frame ed-journey__frame--mat" style={{ aspectRatio: step.frame.replace('/', ' / ') }}>
        <span className="ed-journey__inner" style={{ aspectRatio: step.inner.replace('/', ' / ') }}>
          <Image src={step.src} alt={step.alt} fill sizes={sizes} style={{ objectFit: 'cover', objectPosition: step.focus || 'center' }} />
        </span>
      </span>
    )
  } else if (step.frame) {
    img = (
      <span className="ed-photo ed-photo--plain ed-journey__frame" style={{ aspectRatio: step.frame.replace('/', ' / ') }}>
        <FramedImage src={step.src} alt={step.alt} sizes={sizes} focus={step.focus} calmRegion={step.calmRegion} />
      </span>
    )
  } else {
    img = (
      <span className="ed-photo ed-photo--plain ed-journey__frame">
        <Image src={step.src} alt={step.alt} width={step.width} height={step.height} sizes={sizes} className="ed-journey__img" />
      </span>
    )
  }
  if (!step.enlarge) return img
  return (
    <a className="ed-journey__link" href={step.src} target="_blank" rel="noreferrer" aria-label={`View ${step.name.toLowerCase()} image at full size`}>
      {img}
    </a>
  )
}

export default function JourneyStrip({ steps, platform = '5' }) {
  const root = useRef(null)
  const rail = useRef(null)
  // Where the first and last stops sit, measured from the block's corner.
  const ends = useRef({ x0: 0, y0: 0, x1: 0, y1: 0 })
  // wide: the rail under the mosaic is in use. still: the visitor asked for Reduced Motion.
  const mode = useRef({ wide: false, still: false })
  const tick = useMotionValue(0) // bumped after each measure so the marker re-reads the refs

  // Stacked: progress follows the whole list. Mosaic: it follows the rail as it rises
  // from the bottom of the window to just above the middle.
  const list = useScroll({ target: root, offset: ['start 0.75', 'end 0.6'] })
  const line = useScroll({ target: rail, offset: ['start 0.95', 'start 0.4'] })
  const at = (a, b) => ([stacked, across]) => {
    if (mode.current.still) return ends.current[a]
    const p = mode.current.wide ? across : stacked
    return ends.current[a] + (ends.current[b] - ends.current[a]) * p
  }
  const x = useTransform([list.scrollYProgress, line.scrollYProgress, tick], at('x0', 'x1'))
  const y = useTransform([list.scrollYProgress, line.scrollYProgress, tick], at('y0', 'y1'))

  useEffect(() => {
    const el = root.current
    if (!el) return undefined
    const measure = () => {
      // Only the stops that are on screen in this layout: the rail's on wide screens, the list's otherwise.
      const stops = [...el.querySelectorAll('.ed-journey__stop')].filter((s) => s.offsetParent !== null)
      if (!stops.length) return
      const box = el.getBoundingClientRect()
      const centre = (s) => {
        const r = s.getBoundingClientRect()
        return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]
      }
      const [x0, y0] = centre(stops[0])
      const [x1, y1] = centre(stops[stops.length - 1])
      ends.current = { x0, y0, x1, y1 }
      mode.current.wide = Boolean(rail.current && rail.current.offsetParent !== null)
      tick.set(tick.get() + 1)
    }
    // Read the Reduced Motion setting here, and again if it changes while the page is open.
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => { mode.current.still = mq.matches; tick.set(tick.get() + 1) }
    sync()
    mq.addEventListener('change', sync)
    measure()
    // Images loading and the window resizing both move the stops.
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => { ro.disconnect(); mq.removeEventListener('change', sync) }
  }, [tick])

  return (
    <div ref={root} className="ed-journey">
      <motion.span className="ed-journey__marker" aria-hidden="true" style={{ x, y }}>{platform}</motion.span>
      <ol className="ed-journey__steps">
        {steps.map((step, i) => (
          <li key={step.name} className={`ed-journey__step ed-journey__step--${step.area}`}>
            <span className="ed-journey__stop" aria-hidden="true" />
            <figure className="ed-journey__figure" data-reveal="">
              {step.visual ?? <Picture step={step} />}
              <figcaption className="ed-journey__caption">
                <h3 className="ed-journey__name"><span className="ed-journey__num">{i + 1}</span>{step.name}</h3>
                <span>{step.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
      {/* The line under the mosaic: five evenly spaced stops, named so the order is clear. */}
      <div ref={rail} className="ed-journey__rail" aria-hidden="true">
        {steps.map((step) => (
          <span key={step.name} className="ed-journey__rail-stop">
            <span className="ed-journey__stop" />
            <span className="ed-journey__rail-name">{step.name}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
