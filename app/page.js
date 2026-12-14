'use client'

import Link from 'next/link'
import SelectedWork from './components/shipped'
import ListeningCorner from './components/listening-corner'
import CraftBand from './components/exploration-band'
import { HeroTitle, useHeroVariant } from './components/hero-variants'
import PixelGlow from './components/pixel-glow'
import SeatViewLink from './components/seat-view-link'

export default function Home() {
  // TRIAL: ?hero=1|2|3 swaps the hero's type treatment (hero-variants.jsx).
  const heroV = useHeroVariant()

  return (
    <>
    {/* The lamp's light in pixels, gathering into the photo window on scroll. */}
    <PixelGlow target=".photo-slot--hero" clear=".hero-title" clearText="#hero-copy .hero-title__text, #hero-copy .photo-slot--hero, #hero-copy .hero__intro a" />
    {/* data-wall: the home page is a cream wall the work hangs on (globals.css). */}
    <main data-wall className="portfolio-frame min-h-screen">
      <div className="hero track-wide" data-v={heroV}>
        <div id="hero-copy" className="hero__copy">
          <HeroTitle v={heroV} />
          <div className="hero__intro flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/about" className="prose-link">More about me</Link>
            <SeatViewLink />
          </div>
        </div>
      </div>

      <div id="work" tabIndex={-1} className="scroll-mt-24">
        <SelectedWork home />
      </div>
      <section id="craft" aria-label="Playground" className="scroll-mt-24 mt-[clamp(.75rem,2vw,1.5rem)]">
        <CraftBand compact only={['Creative Juice', 'Seat View', 'Calendar Timeline', 'Koi Wishing Pond', 'Gradient exploration', 'ALBUM//ALIVE', 'Gone or Still Here?', 'Banyan Tree']} />
      </section>

    </main>
    <ListeningCorner />
    </>
  )
}
