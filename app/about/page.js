'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { motion, useReducedMotion } from 'motion/react'
import { splitText } from 'kugiri'
import { FigmaMark, FramerMark, ClaudeMark, IllustratorGlyph, PromptGlyph } from '../components/tool-marks'

/*
 * About, in Ayushman's own words from a voice note, then the background that
 * used to be the résumé page, kept verbatim. The résumé itself comes back
 * later as a download; /resume redirects here until then.
 */

const ROLES = [
  {
    org: 'Dopamine Ventures',
    title: 'Manager, Product & Websites',
    dates: 'June 2024 → July 2025',
    points: [
      'Led UX and system design for early-stage products: flows, interactions and how the parts fit together.',
      'Designed scheduling systems that handle availability, conflicts, manual overrides and edge cases.',
      'Ran user research and built personas to decide what to build.',
      'Mapped onboarding, scheduling and client follow-up from start to finish.',
      'Wrote PRDs from the design decisions and kept design, engineering and business agreed on what would be built.',
    ],
  },
  {
    org: 'Ernst & Young',
    title: 'Cybersecurity Analyst',
    dates: 'July 2022 → Aug 2023',
    points: [
      'Ran SAST/DAST and VAPT on web and mobile apps and found critical security risks that also affected how people used them.',
      'Tested APIs and web apps, which taught me how systems behave at their edges and when they fail.',
      'Reviewed firewall and OS configurations, where I learned to design for what can go wrong.',
    ],
  },
]

const EDUCATION = [
  { school: 'UPES, Dehradun', dates: '2025 → mid 2027 (expected)', detail: 'M.des — Interaction Design' },
  { school: 'SMIT, Sikkim', dates: 'June 2022', detail: 'B.Tech — Computer Science Engineering' },
  { school: 'Sai RNS Academy', dates: 'June 2018', detail: 'Class XII, Higher Secondary, PCM' },
  { school: 'Sangam Academy', dates: 'June 2016', detail: 'Class X, SSC' },
]

/* The shelf: one book per job and degree, over the same records as the
   entries below, so a book and its entry can point at each other. */
const BOOKS = [
  { id: 'dop', spine: 'Dopamine Ventures', w: 28, h: 158, hue: 60, kind: 'role', ref: ROLES[0] },
  { id: 'ey', spine: 'Ernst & Young', w: 24, h: 138, hue: 150, kind: 'role', ref: ROLES[1] },
  { id: 'upes', spine: 'M.Des · UPES', w: 30, h: 150, hue: 250, kind: 'edu', ref: EDUCATION[0] },
  { id: 'smit', spine: 'B.Tech · SMIT', w: 26, h: 128, hue: 25, kind: 'edu', ref: EDUCATION[1] },
]
// Lightness 0.5 keeps the cream spine titles readable (about 5:1); at 0.62
// they fell to 3.3:1.
const bookColor = (hue) => `oklch(0.5 0.07 ${hue})`

// matter-js is ~30 kB gzipped and only matters once this section is reached, so
// it is split out of the initial bundle entirely rather than shipped with the fold.
const SkillsGravity = dynamic(() => import('../components/skills-gravity'), { ssr: false })

// Each tool is a button in its own colour; the methods are paper tags.
const TOOLS = [
  { label: 'Figma', mark: <FigmaMark />, ball: '#F7F5F0' },
  { label: 'Framer', mark: <FramerMark fill="#fff" />, ball: '#2553F0' },
  { label: 'Illustrator', mark: <IllustratorGlyph />, ball: '#2B0A02' },
  { label: 'Claude', mark: <ClaudeMark />, ball: '#F3ECE0' },
  { label: 'Codex', mark: <PromptGlyph />, ball: '#111111' },
]

const METHODS = ['UX Research', 'Usability Design', 'Design Thinking', 'Design Systems']

export default function About() {
  const reduceMotion = useReducedMotion()
  const intro = useRef(null)
  const [hover, setHover] = useState(null)

  useEffect(() => {
    const paragraph = intro.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches || !paragraph?.animate) return

    let active = true
    let split
    let animations = []

    const finish = () => {
      active = false
      window.removeEventListener('resize', finish)
      preference.removeEventListener('change', finish)
      animations.forEach((animation) => animation.cancel())
      animations = []
      split?.revert()
      split = undefined
    }

    // Measure the loaded type, then return to live text so it can reflow normally.
    Promise.resolve(document.fonts?.ready).then(() => {
      if (!active || preference.matches || paragraph.getBoundingClientRect().top >= window.innerHeight) return
      const easing = getComputedStyle(paragraph).getPropertyValue('--ease-out').trim()
      split = splitText(paragraph, { type: ['lines'] })
      animations = split.lines.map((line, index) => line.animate(
        [{ transform: 'translateY(8px)', opacity: .55 }, { transform: 'none', opacity: 1 }],
        { duration: 300, delay: index * 50, easing, fill: 'backwards' },
      ))
      window.addEventListener('resize', finish)
      preference.addEventListener('change', finish)
      Promise.allSettled(animations.map((animation) => animation.finished)).then(finish)
    })

    return finish
  }, [])

  const rise = (delay) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0.2 : 0.5, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <main className="portfolio-frame min-h-screen pb-28 pt-20 sm:pt-28 lg:pt-36">
      <div className="track-wide flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
        <motion.div {...rise(0.06)} className="min-w-0 flex-1 space-y-5 [&>*]:max-w-[38rem]">
          <h1 className="display">About</h1>
          <p style={{ color: 'var(--ink)', fontSize: '1.1rem' }}>
            I’m Ayushman, a designer who likes figuring things out.
          </p>
          <p ref={intro}>
            People tell me I’m calm, and I am. When something interests me I focus on it, a little
            obsessively. Outside design I’m fairly disciplined and I like working on myself. I care about
            my peace, my family, my dog, and staying curious about what’s going on around me.
          </p>
          <p>
            I’m drawn to the space between people and technology: understanding how people think and
            feel, working within real-world constraints, and turning that into things that are useful,
            easy to use and good to look at.
          </p>
          <p>
            I care a lot about taste: in design, in music, in objects, in the choices people make. I want
            that to show up in my work without being pulled apart from function or purpose.
          </p>
          <p>
            My background is in technology, and it made me comfortable thinking past the interface: how
            things work, what’s technically possible, and how a design decision turns into something that
            can actually be built. I’m looking for UX/UI or design-engineering work where I can take an
            idea from research through to shipping. Eventually I want a
            one-person studio, working closely with people, making things I believe in, and shipping
            products of my own.
          </p>
          <p className="text-[0.95rem]">
            <a href="mailto:ayushman15899@gmail.com" className="prose-link">ayushman15899@gmail.com</a>
            <span className="text-faint"> · </span>
            <a href="/resume" className="prose-link">Résumé (PDF)</a>
            <span className="text-faint"> · </span>
            <a href="https://linkedin.com/in/ayushman-bharadwaj-660759289" target="_blank" rel="noopener noreferrer" className="prose-link">LinkedIn</a>
          </p>
        </motion.div>

        <motion.div {...rise(0.1)} className="flex-none">
          <Shelf active={hover} setHover={setHover} />
        </motion.div>
      </div>

      {/* Keep shelf anchors while giving work and education independent headings. */}
      <motion.div {...rise(0.14)} className="track-wide mt-20 space-y-16">
        {[
          { id: 'experience-heading', title: 'Work experience', kind: 'role' },
          { id: 'education-heading', title: 'Education', kind: 'edu' },
        ].map(({ id, title, kind }) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="headline">{title}</h2>
            <div className="mt-5 grid gap-x-12 gap-y-8 lg:grid-cols-2">
              {BOOKS.filter((book) => book.kind === kind).map((book) => {
                const record = book.ref
                const work = kind === 'role'
                return (
                  <article key={book.id} id={`experience-${book.id}`} tabIndex={-1}
                    onMouseEnter={() => setHover(book.id)} onMouseLeave={() => setHover(null)}
                    className="scroll-mt-24 border-t pt-4"
                    style={{ borderColor: hover === book.id ? 'var(--accent)' : 'var(--rule)' }}>
                    <h3 className="font-semibold text-ink">{work ? record.org : record.school}</h3>
                    <p className="mt-1">{work ? record.title : record.detail}</p>
                    <p className="tnum text-faint mt-1 text-[0.85rem]">{record.dates}</p>
                    {work && (
                      <ul className="mt-3 list-disc space-y-1.5 pl-5">
                        {record.points.map((point) => <li key={point} className="text-[0.95rem]">{point}</li>)}
                      </ul>
                    )}
                  </article>
                )
              })}
            </div>
            {kind === 'edu' && (
              <p className="text-faint mt-6 text-[0.85rem]">
                Earlier education: {EDUCATION.slice(2).map((entry) => `${entry.school}, ${entry.detail} (${entry.dates})`).join(' · ')}
              </p>
            )}
          </section>
        ))}
      </motion.div>

      <motion.section {...rise(0.2)} className="track-wide mt-16">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="headline">Skills</h2>
          {!reduceMotion && <span aria-hidden="true" className="text-faint text-[0.95rem]">drag them around</span>}
        </div>
        <p className="sr-only">{METHODS.join(', ')}. Tools: {TOOLS.map(({ label }) => label).join(', ')}.</p>
        <SkillsGravity tools={TOOLS} tags={METHODS} still={!!reduceMotion} />
        <p className="mt-3 text-faint text-[0.9rem]">I also use After Effects and Antigravity.</p>
      </motion.section>
    </main>
  )
}

/**
 * A small shelf of four books, one per job and degree. Hover lifts a book a
 * little, and activating it takes the reader to the matching entry.
 */
function Shelf({ active, setHover }) {
  let x = 30
  return (
    <div data-lamp-target className="relative h-[250px] w-[260px]">
      <div className="shelf-wood absolute bottom-7 left-[22px] h-[52px] w-1.5 rounded-t-[1px]" />
      {BOOKS.map((b) => {
        const left = x
        x += b.w + 2
        const lift = active === b.id ? -6 : 0
        const label = b.kind === 'role' ? `${b.ref.org}, ${b.ref.dates}` : `${b.ref.school}, ${b.ref.detail}`
        return (
          <a
            key={b.id}
            href={`#experience-${b.id}`}
            aria-label={label}
            onClick={() => setHover(null)}
            onMouseEnter={() => setHover(b.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(b.id)}
            onBlur={() => setHover(null)}
            className="book absolute bottom-7 flex items-center justify-center rounded-t-[2px] rounded-b-[1px]"
            style={{ left, width: b.w, height: b.h, background: bookColor(b.hue), transform: `translateY(${lift}px)` }}
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-[9px] h-0.5" style={{ background: 'rgba(255,240,200,.35)' }} />
            <span aria-hidden="true" className="absolute inset-x-0 top-[14px] h-px" style={{ background: 'rgba(255,240,200,.25)' }} />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-3 h-0.5" style={{ background: 'rgba(255,240,200,.35)' }} />
            <span aria-hidden="true" className="book-spine">{b.spine}</span>
          </a>
        )
      })}
      <div className="shelf-wood shelf-board absolute bottom-5 left-2.5 h-2 w-[170px] rounded-[1px]" />
      <div className="shelf-wood absolute bottom-1.5 left-[30px] h-3.5 w-1" />
      <div className="shelf-wood absolute bottom-1.5 left-[156px] h-3.5 w-1" />
    </div>
  )
}
