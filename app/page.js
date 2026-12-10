'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import SelectedWork from './components/shipped'
import ListeningCorner from './components/listening-corner'
import CraftBand from './components/exploration-band'
import CheckerStrip from './components/checker-strip'
import { HeroTitle, useHeroVariant } from './components/hero-variants'
import PixelGlow from './components/pixel-glow'
import SeatViewLink from './components/seat-view-link'

export default function Home() {
  const reduceMotion = useReducedMotion()
  // TRIAL: ?hero=1|2|3 swaps the hero's type treatment (hero-variants.jsx).
  const heroV = useHeroVariant()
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
    <PixelGlow target=".photo-slot--hero" clear=".hero-title" clearText="#hero-copy .hero-title__text, #hero-copy .photo-slot--hero, #hero-copy .hero__intro a" />
    {/* data-wall: the home page is a cream wall the work hangs on (globals.css). */}
    <main data-wall className="measure min-h-screen pb-8 sm:pb-12">
      <div className="hero track-wide" data-v={heroV}>
        <div id="hero-copy" className="hero__copy">
          <HeroTitle v={heroV} />
          <div className="hero__intro flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/about" className="prose-link">More about me</Link>
            <SeatViewLink />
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
