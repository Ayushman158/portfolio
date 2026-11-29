'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import LetterSwap from './components/letter-swap'
import SelectedWork from './components/shipped'
import ListeningCorner from './components/listening-corner'
import CraftBand from './components/exploration-band'
import CheckerStrip from './components/checker-strip'
import PhotoSlot from './components/photo-slot'
import EditedIntro from './components/edited-intro'
import PixelGlow from './components/pixel-glow'

export default function Home() {
  const reduceMotion = useReducedMotion()
  // Coming back from a case study, the page is already here: a card is about
  // to shrink into place, and a page fading in underneath would swallow it.
  const [returning] = useState(() => typeof window !== 'undefined' && window.__caseReturn === true)
  useEffect(() => { window.__caseReturn = false }, [])

  const rise = (delay) => returning ? { initial: false } : ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0.2 : 0.5, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <>
    {/* The lamp's light in pixels, gathering into the photo window on scroll. */}
    <PixelGlow target=".photo-slot--hero" clear="#hero-copy" clearText="#hero-copy .hero-title, #hero-copy .hero__intro" />
    {/* data-wall: the home page is a cream wall the work hangs on (globals.css). */}
    <main data-wall className="measure min-h-screen pb-8 pt-20 sm:pb-12 sm:pt-28 lg:pt-36">
      <div className="hero track-wide">
        <div id="hero-copy" className="hero__copy">
          <h1 className="hero-title" aria-label="I make the next step clear.">
            <LetterSwap>I make the</LetterSwap>{' '}
            <PhotoSlot className="photo-slot--hero" />{' '}
            <span className="hero-title__end">next step clear.</span>
          </h1>
          <div className="hero__intro">
            <p>I’m Ayushman, a designer.</p>
            <EditedIntro skip={returning} mode="mark" className="" />
            {/* No "Selected work ↓" link here any more: he chose no scroll cue
                (Nov 2026); the work starts right under the first screen. */}
            <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <Link href="/about" className="prose-link">More about me</Link>
              <a href="https://gnr-stadium-seat-view.netlify.app" target="_blank" rel="noopener noreferrer" className="prose-link">Try Seat View <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </div>

      <motion.div id="work" tabIndex={-1} className="scroll-mt-24" {...rise(0.12)}>
        <SelectedWork home />
      </motion.div>
      <div className="track-wide">
        {/* Craft: the experiments and smaller work. The title sits on the
            checkered strip (Hazel lives behind it), then every piece in one
            drifting band seen through a curved lens (exploration-band.jsx).
            This replaced the separate Exploration page; /archive now comes here. */}
        <section id="craft" aria-labelledby="home-craft" className="mt-24 scroll-mt-24 sm:mt-28">
          {/* The heading is a plain sentence in his voice; the typed note on the
              right says what kind of work sits in the band. */}
          <CheckerStrip
            id="home-craft"
            title="I explore a lot."
            aside={<span className="type-meta">experiments · sketches · small tools</span>}
          />
          {/* Seat View leads, followed by the newest pieces. */}
          <CraftBand only={['Seat View', 'Calendar Timeline', 'Koi Wishing Pond', 'Gradient exploration', 'ALBUM//ALIVE', 'Gone or Still Here?', 'Choose Assam', 'Banyan Tree']} />
        </section>
      </div>

    </main>
    <ListeningCorner />
    </>
  )
}
