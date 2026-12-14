'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import KizukuInteractions from '../components/kizuku-interactions'
import { Back, CaseStudyOpening, CaseStudyPreview, Heading, Rule, Shots, Subhead } from '../components/case-study'
import { LoopPreview } from '../components/loop-preview'
import LiveApp from './live-app'
import { Palette, Plate } from './diagrams'

const SCREENS = [
  ['/kizuku/app/reveal.jpg', 'Discover your tree type.'],
  ['/kizuku/app/garden.jpg', 'See your tree in the garden.'],
  ['/kizuku/app/worry.jpg', 'Write down one worry.'],
  ['/kizuku/app/action.jpg', 'Get one small action to try.'],
  ['/kizuku/app/reflection.jpg', 'Reflect on what happened.'],
  ['/kizuku/app/growth.jpg', 'See your tree grow.'],
]

const GROWTH = [
  ['/kizuku/growth-seeker.webp', 'Seeker · Crystal tree'],
  ['/kizuku/growth-optimizer.webp', 'Optimizer · Spiral tree'],
  ['/kizuku/growth-planner.webp', 'Planner · Strata tree'],
]

const COLOURS = [
  ['parchment', '#F2EDE0', 'A warm background for the app.'],
  ['forest', '#2C5228', 'The colour of growth.'],
  ['amber', '#ECD858', 'The light on the logo’s leaf tips.'],
  ['sky', '#A8CEDE', 'The seeker’s colour.'],
  ['sage', '#A8CA9C', 'The planner’s colour.'],
  ['salmon', '#E0906F', 'Marks the 30-day milestone.'],
]

export default function Kizuku() {
  const reduceMotion = useReducedMotion()

  const rise = (delay) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0.2 : 0.5, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <main className="portfolio-frame portfolio-case min-h-screen pb-28 pt-20 sm:pt-28 lg:pt-36">
      <motion.div {...rise(0)}>
        <Back />
      </motion.div>

      <CaseStudyOpening title="Kizuku" meta="2026 · iOS app in development" jumpLabel="See the app screens">
        I’m building an iOS app that helps people turn a worry about the future into one small action they can take today.
      </CaseStudyOpening>
      <CaseStudyPreview>
        <LoopPreview src="/kizuku/app/intro-loop.mp4" poster="/kizuku/app/intro-poster.jpg"
          width={1440} height={900} controlLabel="Kizuku intro"
          label="Kizuku in four steps: write a worry, take one small action, reflect on what happened, and watch your tree grow." />
      </CaseStudyPreview>

      <Rule />

      <section aria-labelledby="final-design">
        <Heading id="final-design">App screens</Heading>
        <Shots items={SCREENS} cols="grid-cols-2 sm:grid-cols-3" />

        <Subhead>Try the web preview</Subhead>
        <LiveApp />

        <Subhead>App interactions</Subhead>
        <KizukuInteractions />

        <Subhead id="trees">Tree illustrations</Subhead>
        <p className="mb-6">Each tree grows through six stages as you complete actions.</p>
        <div className="space-y-6">
          {GROWTH.map(([src, caption]) => (
            <Plate key={src} src={src} alt={`Six growth stages of the ${caption}`} caption={caption} w={929} h={300} />
          ))}
        </div>

        <Subhead>Logo and colour</Subhead>
        <figure className="track-wide case-fig mb-10" data-side="right">
          <img src="/kizuku/logo-formation.webp" alt="The letter K, mirrored and joined with bamboo, forms the Kizuku mark. The app icon is shown on five colours." width={908} height={693} loading="lazy" className="block h-auto w-full rounded-xl" style={{ border: '1px solid var(--rule)', background: '#fff' }} />
          <figcaption>The Kizuku mark combines a mirrored K with bamboo.</figcaption>
        </figure>
        <Palette colours={COLOURS} />
      </section>

      <motion.footer {...rise(0.28)} className="mt-16 flex flex-wrap gap-x-6 gap-y-3" aria-label="More about Kizuku">
        <Link href="/kizuku/process" className="prose-link">Full design process</Link>
        <a href="https://www.figma.com/proto/80dVRiAfseQp409VZtvZZ6/Kizuku?node-id=160-994&t=xcyzJ9w5g52hdI6V-1" target="_blank" rel="noopener noreferrer" className="prose-link">Figma prototype</a>
        <Link href="/#work" className="prose-link">Back to selected work</Link>
      </motion.footer>
    </main>
  )
}
