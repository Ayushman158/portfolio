import Link from 'next/link'
import { Back, Heading, Rule } from '../components/case-study'
import { Mockup } from './mockups'
import MockupHero from './mockup-hero'
import HandoffPreview from './handoff-preview'
import SystemMap from './system-map'
import FeatureReel from './feature-reel'
import styles from './mockups.module.css'

export default function ClientCommitment() {
  return (
    <main className="measure min-h-screen pb-24 pt-20">
      <Back />

      <header className="mt-7 space-y-3">
        <h1 className="display">Keeping creative projects moving</h1>
        <p className="max-w-[38rem] text-ink">
          A shared plan that shows clients what’s due and studios what might move.
        </p>
        <p className="text-faint text-sm">Client Commitment Tool · M.Des project · 2026 · Solo research, design, prototyping, and testing</p>
      </header>

      <MockupHero />

      <section className="mt-12 sm:mt-16">
        <Heading>The problem</Heading>
        <p>
          A website project can stall over a missing logo, a page of copy, or an approval. When requests are
          scattered across email and WhatsApp, clients lose track of what’s due and studios have to chase
          them to find out whether the next milestone can still happen.
        </p>
      </section>

      <Rule />

      {/* The main features as small animated screens (feature-reel.jsx). */}
      <section>
        <Heading>What it does</Heading>
        <div className="track-wide">
          <FeatureReel />
        </div>
      </section>

      <Rule />

      <section>
        <Heading>From files to launch</Heading>
        <div className="track-wide">
          <HandoffPreview />
        </div>
      </section>

      <Rule />

      <section>
        <Heading>How the system works</Heading>
        <div className="track-wide">
          <SystemMap />
        </div>
      </section>

      <Rule />

      <section>
        <Heading>What the test changed</Heading>
        <div className={styles.comparisonPair}>
          <Mockup
            file="pending-date-tested"
            title="the tested pending-date screen"
            alt="The tested design uses a dashed extension and gives the possible launch date too much emphasis."
            caption="Tested"
            width={247}
            height={531}
            kind="study"
          />
          <Mockup
            file="pending-date-revised"
            title="the revised pending-date screen"
            alt="The redesigned screen says nothing has moved yet. Launch stays on 12 January and could move to 14 January."
            caption="Revised"
            width={248}
            height={531}
            kind="study"
          />
        </div>
        <p className="mt-5">
          <strong>4 of 4</strong> sent files. <strong>0 of 3</strong> understood the pending date. I made the agreed date
          explicit and marked the possible change with dots.
        </p>
        <p className="mt-2 text-faint text-sm">Maze test with 8 proxy participants.</p>
      </section>

      <Rule />

      <section>
        <Heading>What’s next</Heading>
        <p>
          Retest with real studio clients, then see on a live project whether files arrive sooner and follow-ups drop.
        </p>
        <p className="mt-4 text-faint text-sm"><strong>Work in progress.</strong> The redesign is awaiting a retest.</p>
      </section>

      <p className="mt-12">
        Back to <Link href="/#work" className="prose-link">the work index</Link>
      </p>
    </main>
  )
}
