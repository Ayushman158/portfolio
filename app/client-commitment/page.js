import Link from 'next/link'
import { Back, Heading, Rule } from '../components/case-study'
import { Mockup } from './mockups'
import SystemMap from './system-map'
import { HeroFilm, ChapterPlan, ChapterAgree, ChapterSend, ChapterDecide, ChapterSameDate, ResultNumbers } from './chapters'
import chapterStyles from './chapters.module.css'
import styles from './mockups.module.css'

const PROJECT_FACTS = [
  ['Project', 'M.Des · 2026'],
  ['Team', 'Solo'],
  ['Role', 'Research, design, prototyping and testing'],
  ['Status', 'Redesigned prototype awaiting retest'],
]

export default function ClientCommitment() {
  return (
    <main className="portfolio-frame portfolio-case min-h-screen pb-24 pt-20">
      <Back />

      <header>
        <div className={chapterStyles.openingIntro}>
          <h1 className="display">Trellis</h1>
          <p>
            A shared project plan for creative studios and their clients to track what’s due and see which deadlines could move.
          </p>
        </div>
        <HeroFilm />
        <dl className={`t-meta ${chapterStyles.projectFacts}`}>
          {PROJECT_FACTS.map(([label, value]) => (
            <div key={label}>
              <dt className="font-medium text-faint">{label}</dt>
              <dd className="mt-0.5 text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section className="mt-12 sm:mt-16">
        <Heading>Scattered requests put launch dates at risk</Heading>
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
