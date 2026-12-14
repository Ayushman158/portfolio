import Link from 'next/link'
import { Back, Heading, Rule } from '../components/case-study'
import { Mockup } from './mockups'
import SystemMap from './system-map'
import { HeroFilm, ChapterPlan, ChapterAgree, ChapterSend, ChapterDecide, ChapterSameDate, ResultNumbers } from './chapters'
import styles from './mockups.module.css'

export default function ClientCommitment() {
  return (
    <main className="portfolio-frame portfolio-case min-h-screen pb-24 pt-20">
      <Back />

      <header className="mt-7 space-y-3">
        {/* The product's name is the heading; the film below opens on the tagline, so it is said once. */}
        <h1 className="display">Trellis</h1>
        <p className="max-w-[38rem] text-ink">
          Keeping creative projects moving: a shared plan that shows clients what’s due and studios what might move.
        </p>
        <p className="text-faint text-[length:var(--type-meta)]">M.Des project · 2026 · Solo research, design, prototyping, and testing</p>
      </header>

      {/* The hero film, built from the coded prototype (chapters.jsx). */}
      <HeroFilm />

      <section className="mt-12 sm:mt-16">
        <Heading>The problem</Heading>
        <p>
          A website project can stall over a missing logo, a page of copy, or an approval. When requests are
          scattered across email and WhatsApp, clients lose track of what’s due and studios have to chase
          them to find out whether the next milestone can still happen.
        </p>
      </section>

      <Rule />

      {/* The four features, one chapter each: a loop from the prototype on a sky stage, with a caption (chapters.jsx). */}
      <section>
        <Heading>What it does</Heading>
        <div className="track-wide flex flex-col gap-16 sm:gap-24">
          <ChapterPlan />
          <ChapterAgree />
          <ChapterSend />
          <ChapterDecide />
          <ChapterSameDate />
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
        <ResultNumbers />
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
          I made the agreed date explicit and marked the possible change with dots.
        </p>
        <p className="mt-2 text-faint text-[length:var(--type-meta)]">Maze test with 8 proxy participants.</p>
      </section>

      <Rule />

      <section>
        <Heading>What’s next</Heading>
        <p>
          Retest with real studio clients, then see on a live project whether files arrive sooner and follow-ups drop.
        </p>
        <p className="mt-4 text-faint text-[length:var(--type-meta)]"><strong>Work in progress.</strong> The redesign is awaiting a retest.</p>
      </section>

      <p className="mt-12">
        Back to <Link href="/#work" className="prose-link">the work index</Link>
      </p>
    </main>
  )
}
