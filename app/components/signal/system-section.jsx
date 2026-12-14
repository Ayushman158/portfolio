'use client'

import { useEffect, useRef, useState } from 'react'
import EditorialPhoto from './editorial-photo'

/*
 * The pictogram sheet and its construction grid are followed by the design
 * note and manual.
 * The sheet is artwork, so it is shown exactly as exported: no crop, no filter.
 * Its 4/3 frame matches the file (1600 x 1200), so nothing is cut off.
 */
export const SYSTEM_LEDE = 'The signs share one 1200-unit grid. Every shape is solid, and nothing is thinner than 100 of the 1200 units. Chamfered corners use 45° cuts. Hindi and English are paired on every label.'

/*
 * Where the pictograms sit in the 1600 x 1200 sheet, measured from the file:
 * each one fills a 136px square (its 1200 units), six across and four down.
 * Twelve squares of 100 units fit across each box, which is the grid drawn here.
 * If the sheet is re-exported at another layout, change these five numbers.
 */
const BOX = 136
const LEFT = 99.5
const TOP = 75.5
const STEP_X = 253.2
const STEP_Y = 282
const MODULES = 12

// One pictogram's grid as a single path: 13 lines down, 13 across.
function gridPath(x, y) {
  const m = BOX / MODULES
  let d = ''
  for (let i = 0; i <= MODULES; i += 1) {
    d += `M${(x + i * m).toFixed(2)} ${y}v${BOX}M${x} ${(y + i * m).toFixed(2)}h${BOX}`
  }
  return d
}

/*
 * The grid appears when the sheet scrolls into view: it wipes across each
 * pictogram in turn, row by row, then settles to a faint trace so the symbols
 * stay easy to read. Reduced Motion, or no script: the faint grid is simply there.
 */
function PictogramGrid() {
  const ref = useRef(null)
  const [state, setState] = useState('rest')

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    setState('wait')
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setState('draw')
      io.disconnect()
    }, { threshold: 0.35 })
    // Watch the whole figure: the sheet's own frame is wiped shut until it is revealed.
    io.observe(el.closest('figure') || el)
    return () => io.disconnect()
  }, [])

  const cells = []
  for (let r = 0; r < 4; r += 1) for (let c = 0; c < 6; c += 1) cells.push([LEFT + c * STEP_X, TOP + r * STEP_Y, r * 6 + c])

  return (
    <svg ref={ref} className="ed-pgrid" data-state={state} viewBox="0 0 1600 1200" aria-hidden="true">
      {cells.map(([x, y, i]) => (
        <g key={i} className="ed-pgrid__cell" style={{ '--i': i }}>
          <path className="ed-pgrid__lines" d={gridPath(x, y)} />
          <rect className="ed-pgrid__box" x={x} y={y} width={BOX} height={BOX} />
        </g>
      ))}
    </svg>
  )
}

export default function SystemSection() {
  return (
    <>
      <div className="ed-block">
        <EditorialPhoto treatment="plain" ratio="4/3"
          src="/signal/night/picto-set.jpg"
          alt="A black sheet of 24 white pictograms, each labelled in Hindi and English: metro train, change trains, walkway, stairs, escalator, lift, exit, QR ticket, ticket counter, smart card, information, help phone, toilets, accessible, drinking water, first aid, security check, women’s coach, bus, auto-rickshaw, taxi, parking, railway station and airport."
          caption="24 station pictograms, Hindi and English. The lines show the grid each one is drawn on: 12 squares of 100 units.">
          <PictogramGrid />
        </EditorialPhoto>
      </div>
      <div className="ed-grid ed-block">
        <div className="ed-system__note">
          <p>Many symbols follow familiar metro conventions; the work here is the shared grid, the rules and the bilingual pairing.</p>
          <p><a className="prose-link" href="/signal/night/picto-set.jpg" target="_blank" rel="noreferrer">Open the full pictogram sheet</a></p>
          <p><a className="prose-link" href="/signal/Delhi-Metro-Standards-Manual.pdf" target="_blank" rel="noreferrer">Read the standards manual (PDF, 1 MB)</a></p>
        </div>
      </div>
    </>
  )
}
