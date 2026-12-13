'use client'

import { Back, CaseStudyOpening, CaseStudyPreview, Subhead, Tradeoffs } from '../components/case-study'
import AnnotatedScreen from '../components/annotated-screen'
import { W } from './wayfinding'
import { StepVideo } from './demos'
import { LoopPreview } from '../components/loop-preview'
import { Compare } from './compare'
import { MUKTA } from './font'
import { ColourVision, KeyDiagram, Mismatch, ReadingDistance, REFERENCES } from './system'
import { ArrowTurn, ForkConstruction, LiveScreen, SystemSection, OutOf100, Pan, Stop, SwipeHint, Trip } from './motion'
import Image from 'next/image'
import './editorial.css'
import { HIERARCHY } from './config'
import EditorialPhoto from '../components/signal/editorial-photo'
import ResultLine from '../components/signal/result-line'
import BeforeAfter from '../components/signal/before-after'
import ResultsChart from '../components/signal/results-chart'
import JourneyStrip from '../components/signal/journey-strip'
import SignSystem, { SYSTEM_LEDE } from '../components/signal/system-section'

/*
 * Signal: finding the right platform on the Delhi Metro.
 * The order matters. The 45% to 80% result was measured on the first, white
 * sign, in a phone test with 84 riders (Sheet read 1 Nov 2026). The black
 * "Night panel" system came after and remains a proposal. Keep the test
 * numbers beside the exact artwork that was tested.
 * Iteration 4 lives on at /signal/v4.
 */
const N = '/signal/night'
const MOCKUP = '/signal/mockups'

export const CREDITS = [
  REFERENCES[0], // the colour-vision model cited by the first-sign diagram as [1]
  ['Order and W&CO. Digital Wayfinding Manual for WMATA.', 'https://segd.org/projects/wmata-digital-wayfinding-manual/'],
  ['Amit Patel. Metro Visual System for Glydways.', 'https://amitpateldesigns.com/glydways/metro-visual-system'],
  ['Bhave, San and Sharma (2023). MetroInSight: Innovating Accessibility in DMRC.', 'https://www.behance.net/gallery/184857911/MetroInSight-Innovating-Accessibility-In-DMRC'],
  ['Mathur, Maitra and Sharma (2023). Revamping DMRC Ticketing System.', 'https://www.behance.net/gallery/187484571/Revamping-DMRC-Ticketing-System'],
  ['AIGA and US DOT. Symbol Signs (public domain arrow).', 'https://www.aiga.org/resources/symbol-signs'],
  ['Ek Type. Mukta (SIL Open Font Licence).', 'https://fonts.google.com/specimen/Mukta'],
  ['OpenStreetMap contributors. Delhi Metro network and station gates (ODbL).', 'https://www.openstreetmap.org/copyright'],
]

const SAATHI_PINS = [
  { x: 68, y: 18.9, title: 'In the sign’s own words', body: 'The first line is the direction the station signs use, so the phone and the station never disagree.' },
  { x: 88, y: 51.2, title: 'The numbers to remember, on top', body: 'The platform and the exit, in the same badges as the signs. A rider reads them once at the board and puts the phone away.' },
  { x: 51, y: 77.5, title: 'The full route below', body: 'The stops fold into one line, and open to match the strip above the doors.' },
]

const BOARD_PINS = [
  { x: 16, y: 24, title: 'Starts with places', body: 'A visitor knows India Gate or Red Fort, so the board starts there.' },
  { x: 35, y: 34, title: 'The platform is the hand-off', body: 'The same large platform badge carries the rider from this board to the ticket, signs and train.' },
  { x: 84, y: 43, title: 'The exit is part of the route', body: 'Each common place ends with the station and gate nearest to it, rather than stopping at the train.' },
  { x: 54, y: 82, title: 'Useful without a phone', body: 'The printed board answers common trips directly. Scanning is only for somewhere that is not already listed.' },
]

/* Chapters share an editorial frame; the wayfinding system gets one sign-like pivot below. */
function Section({ id, title, lede, eyebrow, first = false, finalDesign = false, children }) {
  return (
    <section id={id} className={`sig-section scroll-mt-24 ${first ? '' : 'pt-16 sm:pt-24'}`}>
      <header className="sig-section__header">
        {eyebrow && <p className="sig-eyebrow">{eyebrow}</p>}
        <h2 data-route="" id={finalDesign ? "final-design" : undefined} tabIndex={finalDesign ? -1 : undefined} className="headline scroll-mt-24">{title}</h2>
        {lede && <p className="sig-section__lede text-muted">{lede}</p>}
      </header>
      {children}
    </section>
  )
}

/*
 * The short page's section frame: a hairline, the title on the left half and
 * its lede on the right. The heading alone names the section; there is no
 * small label above it.
 */
function EdSection({ id, title, lede, note, children }) {
  return (
    <section id={id} className="sig-section ed-section scroll-mt-24">
      <header className={`ed-grid ed-section__header ${note ? 'ed-section__header--note' : ''}`}>
        {/* `note` is one large line set under the title, in the left half. */}
        {note
          ? <div className="ed-section__title"><h2 data-route="" className="headline">{title}</h2><p className="ed-statement ed-section__note">{note}</p></div>
          : <h2 data-route="" className="headline ed-section__title">{title}</h2>}
        {lede && <p className="ed-section__lede">{lede}</p>}
      </header>
      {children}
    </section>
  )
}

/* A part of a long section: a small label, then the visual, with room around it. */
const Part = ({ label, children }) => (
  <div className="pt-12 sm:pt-16">
    <Subhead>{label}</Subhead>
    {children}
  </div>
)

const Note = ({ children, className = 'mt-4' }) => <p className={`text-faint ${className}`} style={{ fontSize: 'var(--type-meta)', lineHeight: 1.5 }}>{children}</p>

const Cap = ({ children }) => <figcaption className="text-faint mt-2" style={{ fontSize: 'var(--type-meta)', lineHeight: 1.45 }}>{children}</figcaption>

/* One image from the system. Signs are flat artwork, so they get a small radius and no border. */
function Fig({ src, alt, w, h, cap, side, className = 'mt-16', framed = false, wide = false }) {
  return (
    <figure className={`track-wide case-fig ${className}`} data-side={side}>
      {wide
        ? <Pan label={alt}><img src={src} alt={alt} width={w} height={h} loading="lazy" className="block h-auto w-full" /></Pan>
        : <img src={src} alt={alt} width={w} height={h} loading="lazy" className="block h-auto w-full rounded-lg" style={framed ? { border: '1px solid var(--rule)' } : undefined} />}
      {cap && <Cap>{wide && <SwipeHint />}{cap}</Cap>}
    </figure>
  )
}

export const SIGNAL_TEST_METHOD = '84 of 120 riders completed all eight tasks on their phones. Each rider saw the existing sign at one station and the first redesign at the other. I randomly assigned which station showed each version.'
export const SIGNAL_TEST_SAMPLE = 'Most participants rode weekly. Only seven had ridden the metro one to five times, so the study tells us less about the occasional riders I designed for.'
export const SIGNAL_NEXT_TEST = 'I’d test the black-panel system with first-time and occasional riders at Kashmere Gate. I’d watch whether they carry platform 5 from ticket to gate to fork, and record where they hesitate, take a wrong turn, or ask for help.'

function Hero({ detail }) {
  return (
    <div id="overview" className="sig-wide sig-overview scroll-mt-24 pt-20 sm:pt-28 lg:pt-32">
      <Back />
      <CaseStudyOpening title="Helping riders find the right platform on the Delhi Metro" meta="2026 · Student project"
        jumpHref={detail ? undefined : '#mockups'} jumpLabel={detail ? undefined : 'View mockups'}>
        I redesigned signs at Kashmere Gate to show platform numbers and key stops. The proposal repeats the platform number on the ticket, at the fare gate and on station signs.
      </CaseStudyOpening>
      <CaseStudyPreview>
        <LoopPreview src="/signal/clips/sign-in-place.mp4" poster={`${N}/hero.jpg`} controlLabel="concourse animation"
          label="The proposed fork sign on its grid and in an illustrated metro concourse" />
      </CaseStudyPreview>
    </div>
  )
}

/*
 * The short page's opening: a two-line title, then the summary on the left and
 * the result as one plain sentence on the right, with a quiet line of facts.
 * No large numerals and no fact grid (he found those crowded, Dec 2026).
 * The film follows straight after. /signal/detail keeps the older Hero above.
 */
const HERO_TITLE = 'Helping riders find the right platform on the Delhi Metro'
const HERO_SUMMARY = 'I redesigned signs at Kashmere Gate to show platform numbers and key stops. The proposal repeats the platform number on the ticket, at the fare gate and on station signs.'
// His own sentence, from the page's description.
const HERO_RESULT = 'In a phone study with 84 riders, first-attempt platform accuracy was 45% with existing signs and 80% with the first redesign.'
const HERO_FACTS = 'Solo student project. M.Des Interaction Design, UPES, 2026.'

function EditorialHero() {
  return (
    <header id="overview" className="ed-hero scroll-mt-24">
      <div className="ed-wrap">
        <Back />
        <h1 className="display ed-hero__title">{HERO_TITLE}</h1>
        <div className="ed-grid ed-hero__row">
          <p className="ed-hero__summary">{HERO_SUMMARY}</p>
          <div className="ed-hero__side">
            <p className="ed-hero__result">{HERO_RESULT}</p>
            <p className="ed-hero__facts">{HERO_FACTS}</p>
          </div>
        </div>
      </div>
      {/* The looping film of the sign on its grid and in the concourse, in the page column.
          data-case-hero is where the homepage card grows into this page. */}
      <div className="ed-wrap ed-hero__photo">
        <figure data-case-hero data-reveal="" className="ed-fig">
          <div className="ed-hero__film">
            <LoopPreview src="/signal/clips/sign-in-place.mp4" poster={`${N}/hero.jpg`} controlLabel="concourse animation"
              label="The proposed fork sign on its grid and in an illustrated metro concourse" />
          </div>
        </figure>
      </div>
    </header>
  )
}

function DesignIntent() {
  return (
    <p className="sig-design-intent text-muted">
      As <a className="prose-link" href="https://delhimetrorail.com/pages/en/phase-iv">Delhi Metro expands</a>, I wanted to modernise the look of its signs and make them easier to scan. The redesign uses larger platform numbers, consistent arrows, and a colour for each line.
    </p>
  )
}

/* The only sign-like chapter break: the same key the rider follows through every touchpoint. */
function SystemPivot() {
  return (
    <div className="sig-pivot" role="img" aria-label="Platform 5, Violet Line, Mandi House and Lajpat Nagar: one key carried everywhere">
      <div className="sig-pivot__key" style={{ fontFamily: MUKTA }}>
        <span className="sig-pivot__badge">5</span>
        <span>
          <span className="sig-pivot__line">Violet Line</span>
          <span className="sig-pivot__places">मंडी हाउस · लाजपत नगर<br />Mandi House · Lajpat Nagar</span>
        </span>
      </div>
      <p className="sig-pivot__claim headline">Platform, line and two stops, at every step.</p>
    </div>
  )
}

/*
 * Two lengths from one source. `/signal` is the story a recruiter reads in a
 * few minutes; `/signal/detail` (detail) is the full system, for interviews.
 * Parts wrapped in `detail &&` appear only in the full version.
 */

const TRIP = [
  { label: 'Kashmere Gate · Street', question: 'Where is my station?', src: `${N}/mock-street.jpg`, w: 2000, h: 1333, alt: 'Kashmere Gate street totem with the metro symbol, three line names and Gate 3', cap: 'The totem names the station, its lines and the entrance. Concept image.' },
  { label: 'Ticket hall', question: 'How do I look up my platform?', wide: true, src: `${N}/hall-board.jpg`, w: 2400, h: 1200, alt: 'The ticket hall board, with station names in Hindi and English and a numbered platform circle beside each row', cap: 'This sample shows how riders look up a station in Hindi order or A to Z.' },
  { label: 'Ticket counter', question: 'What do I need to remember?', compact: true, src: `${N}/ticket-new.jpg`, w: 928, h: 1446, alt: 'Sample ticket to Vinobapuri showing Violet Line platform 5, a change at Lajpat Nagar, then Pink Line platform 3', cap: 'The ticket prints both legs: platform 5 on the Violet Line, then platform 3 on the Pink Line after changing at Lajpat Nagar.' },
  { label: 'Fare gate', question: 'Am I going the right way?', src: `${MOCKUP}/kashmere-gate-fare-gate-v2.webp`, w: 1536, h: 1024, alt: 'A fare gate screen with a check mark, Violet Line platform 5, and Mandi House and Lajpat Nagar', cap: 'Her QR scan brings up platform 5 again. AI-generated concept image.' },
  { label: 'Concourse fork', question: 'Which way to platform 5?', wide: true, src: `${N}/night-fork.jpg`, w: 2400, h: 300, alt: 'Kashmere Gate fork sign: platform 3 left, platforms 1, 2 and 5 straight ahead, and platform 4 right', cap: 'One arrow per direction, one row per platform. Neha sees 5 in violet beside Mandi House and Lajpat Nagar, straight ahead. The first redesign was tested in a phone study.' },
  { label: 'Violet Line platform 5', question: 'Is this the right train?', src: `${MOCKUP}/violet-line-platform.webp`, w: 1536, h: 1024, alt: 'A platform 5 totem beside the track, listing Violet Line stops through Lajpat Nagar', cap: 'The totem confirms platform 5 and lists the stops through Lajpat Nagar. Concept image.' },
  { label: 'Platform wall', question: 'How many stops to the change?', wide: true, src: `${N}/wall-strip.jpg`, w: 2400, h: 1000, alt: 'Numbered Violet Line stations ahead, with line bars marking interchanges', cap: 'Neha can count 11 stops to Lajpat Nagar on the wall strip.' },
  { label: 'On the Violet Line', question: 'What’s the next stop?', src: `${MOCKUP}/violet-line-carriage.webp`, w: 1536, h: 1024, alt: 'Train display showing Mandi House next, doors on the left and the following stops', cap: 'The display names the next stop and the door side. AI-generated concept image.' },
  { label: 'Lajpat Nagar interchange', question: 'Where do I change?', wide: true, src: `${N}/change-split.jpg`, w: 1600, h: 300, alt: 'Interchange sign pointing left to the Pink Line and right to the exit', cap: 'Neha follows the Pink Line bar. The green panel points towards the exit.' },
  { label: 'Pink Line stairs', question: 'Which platform goes to Vinobapuri?', wide: true, src: `${N}/night-stair.jpg`, w: 1600, h: 300, alt: 'Pink Line stair sign showing platform 3 for Vinobapuri and Mayur Vihar-I, and platform 4 for South Extension and INA', cap: 'Vinobapuri is on the platform 3 row, matching the second leg printed on her ticket.' },
  { label: 'Vinobapuri · Exit', question: 'How do I find my exit?', wide: true, src: `${N}/exit-fork.jpg`, w: 1600, h: 300, alt: 'A green exit sign with arrows for Gates 1, 2 and 3', cap: 'Neha arrives at Vinobapuri. The green sign shows how the proposed exit system works, with sample gate numbers.' },
]

export const MANUAL_SCOPE = 'I tested the first sign redesign in a phone study. The standards manual proposes a broader system for future station testing.'

export const MANUAL_PREVIEW = [
  { label: 'Page 13 · Paper ticket', src: `${N}/standards-page-13.jpg`, alt: 'Three sample paper tickets at actual size, including the two-leg trip to Vinobapuri', cap: 'One row per ride, with the change printed between them.' },
  { label: 'Page 14 · Gate screen', src: `${N}/standards-page-14.jpg`, alt: 'Three fare gate states: ask for help, QR scan with platform 5 and card tap with a check mark', cap: 'A QR scan confirms the first platform. The other states cover card taps and help.' },
  { label: 'Page 15 · Fork sign', src: `${N}/standards-page-15.jpg`, alt: 'The static Kashmere Gate fork sign, showing five platforms grouped into three directions', cap: 'Platform 5 carries into the concourse with the line colour and two stops.' },
  { label: 'Page 31 · Missing times and recovery', src: `${N}/standards-page-31.jpg`, alt: 'Two platform screens showing a missing arrival time and a service recovery message', cap: 'When live times are missing, the platform and stops stay visible.' },
].map((page) => ({ ...page, w: 1680, h: 1188 }))

/*
 * Short page, chapters 2 and 3 as one trip: Kashmere Gate towards Lajpat Nagar.
 * `area` is the step's place in the mosaic.
 */
const JOURNEY = [
  {
    name: 'Ticket', area: 'ticket', enlarge: true,
    src: `${N}/ticket-new.jpg`, width: 928, height: 1446,
    alt: 'Sample ticket for Vinobapuri showing Violet Line platform 5 and the change at Lajpat Nagar.',
    caption: 'Platform 5 is printed on the ticket.',
  },
  {
    name: 'Ticket scan', area: 'gate', enlarge: true, frame: '5/3', focus: '50% 88%',
    src: `${MOCKUP}/kashmere-gate-fare-gate-v2.webp`,
    calmRegion: '18% 15%, 70% 13%, 86% 80%, 29% 88%',
    alt: 'Fare gate screen with a check mark and a violet Platform 5 badge.',
    caption: 'The gate confirms Platform 5 after the QR scan.',
  },
  {
    name: 'Fork sign', area: 'fork', enlarge: true, frame: '5/3',
    src: `${MOCKUP}/kashmere-gate-fork-approach.webp`,
    calmRegion: '0 21%, 100% 21%, 100% 55.5%, 0 55.5%',
    alt: 'A close view of the proposed overhead fork sign at Kashmere Gate. The straight-ahead arrow serves platforms 1, 2 and 5, with Mandi House and Lajpat Nagar beside the violet 5.',
    caption: 'The overhead sign points straight ahead for Platform 5.',
  },
  {
    name: 'Platform', area: 'platform', enlarge: true, frame: '5/3',
    src: `${MOCKUP}/violet-line-platform.webp`,
    calmRegion: '48.5% 8%, 64% 8%, 65% 94%, 48% 94%',
    alt: 'Platform 5 wayfinding totem beside a passing Delhi Metro train.',
    caption: 'The totem beside the track repeats platform 5.',
  },
  {
    name: 'Train', area: 'train', enlarge: true, frame: '5/3',
    src: `${MOCKUP}/violet-line-carriage.webp`,
    calmRegion: '14.5% 12.5%, 92.5% 24%, 92.5% 47%, 14% 41%',
    alt: 'In-train display above the doors showing Mandi House next and which doors will open',
    caption: 'The display names the next stop and the door side.',
  },
]

function EdJourney() {
  return (
    <EdSection id="system" title="The number follows you"
      lede="For a trip toward Lajpat Nagar, the ticket prints Platform 5, the fare gate confirms it, and the sign where the corridor splits points straight ahead.">
      <div className="ed-grid ed-block">
        <EditorialPhoto span={10} start={3} treatment="plain"
          sizes="(min-width: 1024px) 1040px, 100vw"
          src={`${MOCKUP}/ticket-to-gate-v2.webp`}
          calmRegion="41% 22%, 87% 18%, 96% 66%, 49% 75%"
          alt="A rider holds a paper ticket marked Platform 5 beside a fare gate screen with the same number in violet."
          caption="The paper ticket and the gate screen give the rider the same platform number." />
      </div>
      <div className="ed-block"><JourneyStrip steps={JOURNEY} /></div>
    </EdSection>
  )
}

function TestEvidence({ detail = false }) {
  return (
    <Section id="result" title={detail ? 'Platform choice test results' : 'What the test showed'} lede={detail ? SIGNAL_TEST_METHOD : "In a phone study, riders chose a platform using photos of the existing sign and the first redesign."}>
      <p className="sig-result">
        <strong className="tnum">45% → 80%</strong><span>First-attempt platform accuracy · 84 riders</span>
      </p>
      <div className="sig-test-images">
        <Fig src={`${W}/kg-today.jpg`} w={1250} h={780} className="mt-0"
          alt="The existing Kashmere Gate fork sign uses line termini for directions."
          cap="Existing sign" />
        <Fig src={`${W}/kg-new.jpg`} w={1250} h={780} className="mt-0"
          alt="The first redesign gives each platform a row. Platform 5 is violet, with Mandi House and Lajpat Nagar listed."
          cap="First redesign, as tested" />
      </div>
      <Note>{detail ? SIGNAL_TEST_SAMPLE : 'Most participants rode weekly. Only seven had ridden one to five times.'}</Note>
      {!detail && <p className="text-ink mt-8" style={{ fontSize: 'var(--type-body)', lineHeight: 1.35, maxWidth: '34rem', textWrap: 'balance' }}>
        The gain was biggest when the sign named the rider’s stop: 48% to 91%. When it didn’t, 39% to 60%.
      </p>}
      {!detail && <p className="mt-4 text-[length:var(--type-meta)]"><a href="/signal/detail#result" className="prose-link">Read the study method and full results</a></p>}
      {detail && <div className="mt-8 grid items-start gap-6 sm:grid-cols-2 sm:gap-12">
        <div>
          <p className="text-ink" style={{ fontSize: 'var(--type-body)', lineHeight: 1.35, maxWidth: '34rem', textWrap: 'balance' }}>
            The biggest gain was for destinations printed on the sign. First-attempt accuracy rose from 48% to 91% for those destinations and from 39% to 60% for the others.
          </p>
          <OutOf100 before={45} after={80} />
        </div>
        <div style={{ fontSize: 'var(--type-meta)', lineHeight: 1.5 }}>
          <p className="text-faint mb-3" style={{ fontSize: 'var(--type-meta)' }}>Share of attempts, existing signs → first redesign</p>
          <dl className="space-y-3">
            {[
              ['Right first try, when the sign named their stop', '48% → 91%'],
              ['Right first try, when it didn’t', '39% → 60%'],
              ['Answered “not sure”', '26% → 10%'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 border-t border-rule pt-2">
                <dt className="text-ink">{k}</dt>
                <dd className="tnum m-0 shrink-0">{v}</dd>
              </div>
            ))}
          </dl>
          <Note>The test measured platform choices on a phone using station photos.</Note>
          <p className="text-ink mt-4">Across the task set, 56 riders scored higher with the first redesign, 18 tied, and 10 scored lower.</p>
        </div>
      </div>}
      {detail && <>
        <Part label="What riders needed to remember"><KeyDiagram /></Part>
        <Part label="How far the first sign reads"><ReadingDistance /></Part>
        <Part label="In the first sign, colour is never the only cue"><ColourVision /></Part>
      </>}
    </Section>
  )
}

/* The problem, shared by both lengths. The short page keeps the sign pair and one line; the full page adds the evidence. */
function ProblemSection({ detail = false }) {
  return (
          <Section id="problem" title="The problem" lede="Signs name each platform by the last station on its line, which doesn’t help someone who knows only where they’re going. Once lost underground, there’s often no signal for a map.">
            <Mismatch />
            {detail ? <>
            <p className="text-ink mt-16" style={{ fontSize: 'var(--type-body)', lineHeight: 1.35, maxWidth: '34rem', textWrap: 'balance' }}>
              It happened to me first. On every ride I was unsure which way to go and which gate to leave by.
            </p>
            <dl className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-10">
              {[
                ['2 of 6', 'of my own rides went the wrong way'],
                ['3 of 5', 'occasional riders I know in Delhi said direction confuses them'],
                ['4', 'people on r/DelhiMetro brought up wrong-direction trips without being asked'],
              ].map(([n, d]) => (
                <div key={n} className="m-0">
                  <dt className="headline text-ink tnum" style={{ fontSize: 'var(--type-title)', lineHeight: 1 }}>{n}</dt>
                  <dd className="text-ink mt-3 ml-0" style={{ fontSize: 'var(--type-body)', lineHeight: 1.45, maxWidth: '18rem' }}>{d}</dd>
                </div>
              ))}
            </dl>
            <Note className="mt-6 max-w-[38rem]">I asked my friends about direction directly, so their answers were prompted. The Reddit thread asked about signs and exits in general.</Note>
            </> : (
              <p className="text-ink mt-12" style={{ fontSize: 'var(--type-body)', lineHeight: 1.35, maxWidth: '34rem', textWrap: 'balance' }}>
                It happened to me first: 2 of my own 6 rides went the wrong way.
              </p>
            )}
          </Section>
  )
}

/* Who it's for: the two personas, shared by both lengths. */
function WhoSection({ detail = false }) {
  return (
          <Section id="who" title="Who it’s for" lede="First-time and occasional riders, who know where they’re going but not how the network is laid out. I designed around two personas.">
            <div className="sig-personas">
              {[
                ['Neha', '/signal/personas/neha.png', 'Minimal illustrated portrait of Neha, a fictional first-time Delhi Metro rider', 'First time on this route. She has a phone. She knows the place, not the station.'],
                ['Mohan-ji', '/signal/personas/mohan-ji.png', 'Minimal illustrated portrait of Mohan-ji, a fictional older Delhi Metro rider', 'He uses his phone for calls, not maps. He trusts signs and staff.'],
              ].map(([n, src, alt, d]) => (
                <article key={n} className="sig-persona">
                  <figure className="sig-persona__portrait">
                    <img src={src} width={1122} height={1402} loading="lazy" alt={alt} />
                  </figure>
                  <div>
                    <h3 className="headline text-ink" style={{ fontSize: 'var(--type-title)', lineHeight: 1.05 }}>{n}</h3>
                    <p className="text-ink mt-3" style={{ fontSize: 'var(--type-body)', lineHeight: 1.5, maxWidth: '26rem' }}>{d}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="headline text-ink mt-10" style={{ fontSize: 'var(--type-title)', lineHeight: 1.2 }}>Every step has to work with no phone.</p>
            {detail && <Note className="mt-6 max-w-[38rem]">Neha and Mohan-ji are personas. Most of the 84 people in the test ride weekly, and only 7 had ridden 1 to 5 times, so riders like these two are under-represented in the result.</Note>}
          </Section>
  )
}

const PROBLEM_LEDE = 'Signs name each platform by the last station on its line, which doesn’t help someone who knows only where they’re going. Once lost underground, there’s often no signal for a map.'
const WHO_LEDE = 'First-time and occasional riders, who know where they’re going but not how the network is laid out. I designed around two personas.'
const IDEA_LEDE = 'Give each trip one platform number and repeat it at every step, from the ticket to the train.'

/* Short page, the problem: his own rides as a large line under the title, then the two
   "does not equal" card rows. No photo here
   (removed Dec 2026 to keep the section short); the existing sign is shown in the next two sections. */
function EdProblem() {
  return (
    <EdSection id="problem" title="The problem" lede={PROBLEM_LEDE}
      note="It happened to me first: 2 of my own 6 rides went the wrong way.">
      <Mismatch />
    </EdSection>
  )
}

const PERSONAS = [
  ['Neha', '/signal/personas/neha.png', 'Minimal illustrated portrait of Neha, a fictional first-time Delhi Metro rider', 'First time on this route. She has a phone. She knows the place, not the station.'],
  ['Mohan-ji', '/signal/personas/mohan-ji.png', 'Minimal illustrated portrait of Mohan-ji, a fictional older Delhi Metro rider', 'He uses his phone for calls, not maps. He trusts signs and staff.'],
]

/* The two personas, with the rule they set for the design. */
function EdPersonas({ heading = false }) {
  return (
    <div className={heading ? 'ed-who' : undefined}>
      {heading && (
        <div className="ed-grid ed-who__header">
          <h3 className="headline ed-who__title">Who it’s for</h3>
          <p className="ed-who__lede">{WHO_LEDE}</p>
        </div>
      )}
      <div className="sig-personas">
        {PERSONAS.map(([n, src, alt, d]) => (
          <article key={n} className="sig-persona">
            <figure className="sig-persona__portrait">
              {/* The portraits are 2 MB PNGs shown at about 160px, so they go through next/image. */}
              <Image src={src} width={1122} height={1402} sizes="170px" alt={alt} />
            </figure>
            <div>
              <h3 className="headline text-ink" style={{ fontSize: 'var(--type-title)', lineHeight: 1.05 }}>{n}</h3>
              <p className="text-ink mt-3" style={{ fontSize: 'var(--type-body)', lineHeight: 1.5, maxWidth: '26rem' }}>{d}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="ed-grid ed-block">
        <p className="ed-statement">Every step has to work with no phone.</p>
      </div>
    </div>
  )
}

/* Short page, the idea: the big statement line. RESULT_FIRST puts the personas under it. */
function EdIdea({ withPersonas }) {
  return (
    <EdSection id="idea" title="The idea" lede={IDEA_LEDE}>
      <SystemPivot />
      {withPersonas && <EdPersonas heading />}
    </EdSection>
  )
}

/* STORY_FIRST keeps the personas as their own section, before the idea. */
function EdWho() {
  return (
    <EdSection id="who" title="Who it’s for" lede={WHO_LEDE}>
      <EdPersonas />
    </EdSection>
  )
}

/*
 * Short page, chapter 1: what changed on the sign. The existing sign against
 * the proposed black sign, then the proposed board in the concourse. Both are
 * proposals and say so; the tested sign and its numbers follow in EdResult.
 */
function EdChapterOne() {
  return (
    <>
      <div className="ed-wrap">
      <EdSection id="direction-signs" title="Key stops replace the last station"
        lede="At Kashmere Gate, I redesigned the overhead sign so riders can match key stops in their direction to a platform number.">
        <DesignIntent />
        <div className="ed-block">
          <BeforeAfter ratio="16/9" label="Platform 3 on the existing sign and on the proposed sign"
            before={{
              src: `${W}/kg-today.jpg`, width: 1250, height: 780, crop: 'ed-ba__crop--existing',
              alt: 'Platform 3 points up-left and reads Towards Rithala in Hindi and English.',
              title: 'Existing sign', note: 'Names the last stop, Rithala.',
            }}
            after={{
              src: `${N}/night-fork.jpg`, width: 2400, height: 300, crop: 'ed-ba__crop--proposal',
              alt: 'Proposed Platform 3 sign points up-left and names the Red Line, Tis Hazari and Inderlok in Hindi and English.',
              title: 'Proposed sign', note: 'Names two stops in that direction, Tis Hazari and Inderlok.',
            }} />
        </div>
      </EdSection>
      </div>
      {/* The concourse mockup takes 10 of the 12 columns, centred. */}
      <div className="ed-wrap">
        <div className="ed-grid ed-block">
          <EditorialPhoto span={10} start={2} treatment="plain" ratio="3/2"
            sizes="(min-width: 1024px) 1024px, 100vw"
            src={`${MOCKUP}/kashmere-gate-concourse.webp`}
            calmRegion="7.9% 38.4%, 94.6% 25.8%, 94.6% 44.8%, 7.9% 53.1%"
            alt="Mockup of the full proposed wayfinding board suspended above the concourse, with platforms grouped by walking direction." />
        </div>
      </div>
    </>
  )
}

/*
 * Short page, the result. The numbers sit beside the exact sign that was
 * tested (the first redesign), never beside the black proposal.
 */
function EdResult() {
  return (
    <EdSection id="result" title="What the test showed"
      lede="In a phone study, riders chose a platform using photos of the existing sign and the first redesign.">
      <div className="ed-block">
        <BeforeAfter ratio="16/9" label="The two signs riders saw in the phone study"
          before={{
            src: `${W}/kg-today.jpg`, focus: 'center 45%',
            alt: 'The existing Kashmere Gate fork sign uses line termini for directions.',
            title: 'Existing sign',
          }}
          after={{
            src: `${W}/kg-new.jpg`, focus: 'center 45%', status: 'tested',
            alt: 'The first redesign gives each platform a row. Platform 5 is violet, with Mandi House and Lajpat Nagar listed.',
            title: 'First redesign, as tested',
          }} />
      </div>
      <div className="ed-grid ed-block ed-result-row">
        <div className="ed-result-row__claim">
          <ResultLine />
          <p className="ed-statement">The gain was biggest when the sign named the rider’s stop: 48% to 91%. When it didn’t, 39% to 60%.</p>
          <p className="text-[length:var(--type-meta)]"><a href="/signal/detail#result" className="prose-link">Read the study method and full results</a></p>
        </div>
        <div className="ed-result-row__chart"><ResultsChart /></div>
      </div>
    </EdSection>
  )
}

/*
 * Short page, the ending: what is still untested, the idea in one line, the
 * supporting work, and the disclaimer. This page is the full case study, so
 * the links are "Go deeper", not "read the full version".
 */
function EdClosing() {
  return (
    <>
      <EdSection id="limits" title="What I’d test next" lede="Can first-time riders follow Platform 5 from ticket to fork in the station?">
        <div className="ed-grid ed-block ed-closing">
          <p className="ed-statement">In short: one platform number, printed on the ticket, confirmed at the gate and repeated on every sign.</p>
        </div>
        <nav className="ed-grid ed-deeper" aria-labelledby="go-deeper">
          <h3 id="go-deeper" className="headline ed-deeper__title">Go deeper</h3>
          <ul className="ed-deeper__links">
            <li><a className="prose-link" href="/signal/detail#saathi">Saathi route finder</a></li>
            <li><a className="prose-link" href="/signal/detail#manual">Standards manual</a></li>
          </ul>
        </nav>
      </EdSection>
      <footer className="ed-foot">
        {/* The badges on each picture were removed at his request (Dec 2026). This one line
            keeps the page honest about what was tested and which pictures are AI-generated. */}
        <p>Only the first sign was tested with riders. The proposed station and train scenes are AI-generated concepts.</p>
        <p>Student proposal. Independent of DMRC.</p>
        <a className="prose-link" href="/signal/v4">Earlier study: waiting during a delay</a>
      </footer>
    </>
  )
}

export default function SignalContent({ detail = false }) {
  return (
    <main className="sig-page">
      {detail && (
        <p className="measure pt-24 text-faint" style={{ fontSize: 'var(--type-meta)' }}>
          The full system, for interviews. The short version is at <a className="prose-link" href="/signal">/signal</a>.
        </p>
      )}
      {detail ? <Hero detail /> : <EditorialHero />}
      {detail && (
      <div className="sig-wide sig-flow pt-12 sm:pt-20">
        <dl className="sig-project-meta" aria-label="Project scope and context">
          <div className="sig-project-meta__scope">
            <dt>Scope</dt>
            <dd>
              {['Signs and station screens', 'Type, colour and pictograms', 'Paper ticket and gate', 'Standards manual', 'Saathi, a route finder'].map((item, i) => (
                <span key={item}>{i > 0 && <i aria-hidden="true">·</i>}{item}</span>
              ))}
            </dd>
          </div>
          <div>
            <dt>Context</dt>
            <dd>M.Des Interaction Design, UPES</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>2026</dd>
          </div>
        </dl>

        <ProblemSection detail />
        <WhoSection detail />

        <TestEvidence detail />
      </div>
      )}

      {!detail && (
      <div className="ed-wrap sig-flow">
        <EdProblem />
        {HIERARCHY === 'STORY_FIRST'
          ? <><EdWho /><EdIdea /></>
          : <EdIdea withPersonas />}
      </div>
      )}
      {/* Chapter 1. Its mockup runs edge to edge, so it sits outside the page column. */}
      {!detail && <div className="sig-flow"><EdChapterOne /></div>}
      {!detail && HIERARCHY !== 'STORY_FIRST' && <div className="ed-wrap sig-flow"><EdResult /></div>}
      {!detail && <div className="ed-wrap sig-flow"><EdJourney /></div>}
      {/* The rules behind the signs. (Named SignSystem here: SystemSection is already the page wrapper below.) */}
      {!detail && (
        <div className="ed-wrap sig-flow">
          <EdSection id="pictograms" title="The system behind the signs" lede={SYSTEM_LEDE}>
            <SignSystem />
          </EdSection>
        </div>
      )}

      <SystemSection><div className={detail ? 'sig-wide sig-flow pb-24 pt-16 sm:pt-24' : 'ed-wrap sig-flow pb-24'}>

        {detail ? <>
        <SystemPivot />

        {/* ---------- The system ---------- */}
        <Section id="system" first finalDesign title="One visual system" lede="One arrow, one typeface, and colour reserved for platforms and lines.">
          <DesignIntent />
          <ForkConstruction
            alt="Proposed black-panel fork sign: platform 3 left, platforms 1, 2 and 5 straight ahead, and platform 4 right."
            cap="Proposed fork sign on a 40 mm grid. The layout still needs a station test."
          />
          {detail && (
            <>
              <Part label="One arrow, turned in 45° steps"><ArrowTurn /></Part>
              <Part label="24 pictograms drawn on the arrow’s grid">
                <Fig src={`${N}/picto-set.jpg`} w={1600} h={1200} className="mt-8" alt="A black sheet of 24 white pictograms including train, change trains, walkway, stairs, escalator, lift, exit, tickets, toilets, accessible route, bus, auto-rickshaw, taxi, railway station and airport, each with Hindi and English labels" cap="Comprehension is not tested yet." />
              </Part>
            </>
          )}
        </Section>

        {/* ---------- Street to exit ---------- */}
        <Section id="signs" title="Kashmere Gate to Vinobapuri" lede="Neha starts on Violet Line platform 5, changes at Lajpat Nagar, then takes Pink Line platform 3 to Vinobapuri. This trip uses the proposed signs and paper ticket.">
          <Trip>
            {TRIP.map((stop) => <Stop key={stop.label} {...stop} />)}
          </Trip>
          <p className="mt-10 text-[length:var(--type-meta)] text-muted">See <a className="prose-link" href="#saathi">Saathi for a separate trip ending at Lajpat Nagar</a>.</p>
        </Section>
        </> : (
          <>
            {HIERARCHY === 'STORY_FIRST' && <EdResult />}
          </>
        )}

        {detail && (<>
        {/* ---------- Screens ---------- */}
        <Section id="screens" title="Station and in-train screens" lede="The proposed screens add live times alongside the printed signs.">
          <Fig wide src={`${N}/digital-fork.jpg`} w={2400} h={300} alt="The fork as a live screen: the same layout as the static sign, with minutes to the next train beside each platform" cap="The fork sign with minutes added." />
          <LiveScreen cap="The next train, then arriving, then a service change." />
          <Fig src={`${MOCKUP}/violet-line-carriage.webp`} w={1536} h={1024} className="mt-16" alt="Concept image of an in-train display above the doors showing Mandi House as the next station, doors opening on the left, and the following Violet Line stops" cap="Next station, door side and what comes after. AI-generated concept image." />
          <div className="track-wide case-fig mt-8 grid gap-2">
            {[['train-interchange', 'an interchange coming up'], ['train-arriving', 'arriving at the station']].map(([n, t]) => (
              <img key={n} src={`${N}/${n}.jpg`} width={1920} height={360} loading="lazy" alt={`Display above the train doors showing ${t}`} className="block h-auto w-full rounded-lg" />
            ))}
            <Cap>The same display at an interchange and on arrival.</Cap>
          </div>
          <div className="track-wide mt-16 grid grid-cols-2 items-end gap-4 sm:grid-cols-[1fr_1fr_2fr]">
            <figure className="case-fig"><img src={`${N}/kiosk-home.jpg`} width={1080} height={1920} loading="lazy" alt="Station finder kiosk start screen asking Where are you going, with common trips listed" className="block h-auto w-full rounded-lg" /></figure>
            <figure className="case-fig"><img src={`${N}/kiosk-answer.jpg`} width={1080} height={1920} loading="lazy" alt="Station finder kiosk answer: Lajpat Nagar, a large arrow and platform 5" className="block h-auto w-full rounded-lg" /></figure>
            <p className="col-span-2 text-ink sm:col-span-1 sm:pl-6" style={{ fontSize: 'var(--type-body)', lineHeight: 1.5 }}>A station finder kiosk asks where you’re going, offers common trips first, then gives one big answer.</p>
          </div>
        </Section>

        {/* ---------- Ticket and gate ---------- */}
        <Section id="ticket" title="The ticket and the gate" lede="The ticket fits the existing 58 mm roll. The gate confirms the platform or directs riders to Customer Care.">
          <Fig src={`${MOCKUP}/kashmere-gate-fare-gate-v2.webp`} w={1536} h={1024} className="mt-16" alt="Concept image of a metro fare gate screen showing a tick and platform 5, Violet Line, Mandi House and Lajpat Nagar" cap="A QR scan confirms the first platform. A smart card tap shows only a tick, so nobody sees a balance. AI-generated concept image." />
          <div className="track-wide mt-8 grid items-start gap-4 sm:grid-cols-[minmax(0,19rem)_minmax(0,32rem)]">
            <figure className="case-fig">
              <Compare
                aspect="928 / 1446"
                before={{ src: `${N}/ticket-today.jpg`, alt: 'Today’s ticket for Kashmere Gate to Vinobapuri: a QR code, the fare as the largest text, station names in Hindi only, then a carbon message and an app advert' }}
                after={{ src: `${N}/ticket-new.jpg`, alt: 'The redesigned ticket for the same trip: QR beside the destination, platform 5 on the Violet Line, a line reading Change at Lajpat Nagar, then platform 3 on the Pink Line' }}
              />
              <Cap>The same two-ride trip, on the same paper roll. Drag to compare. Sample tickets, not valid.</Cap>
            </figure>
            <div className="grid gap-4">
              <figure className="case-fig"><img src={`${N}/gate-problem.jpg`} width={1600} height={1200} loading="lazy" alt="Gate screen with a yellow block reading Please ask for help, and an arrow to Customer Care" className="block h-auto w-full rounded-lg" /><Cap>A problem, and where to get help.</Cap></figure>
                          </div>
          </div>
        </Section>

        {/* ---------- Manual ---------- */}
        <Section id="manual" title="The standards manual" lede="The rules for tickets, signs, and live screens.">
          <p className="mt-5 text-[length:var(--type-meta)] text-muted">{MANUAL_SCOPE}</p>
          <div className="track-wide mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2">
            {MANUAL_PREVIEW.map(({ label, src, alt, w, h, cap }) => (
              <figure key={src} className="case-fig">
                <a href={src} aria-label={`Open ${label.toLowerCase()} at full size`}>
                  <img src={src} width={w} height={h} loading="lazy" alt={alt} className="block h-auto w-full rounded-lg border border-rule" />
                </a>
                <figcaption className="mt-3">
                  <p className="text-[length:var(--type-meta)] text-ink">{label}</p>
                  <p className="mt-1 text-[length:var(--type-meta)] text-faint">{cap}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10" style={{ fontSize: 'var(--type-meta)' }}>
            <a className="prose-link" href="/signal/Delhi-Metro-Standards-Manual.pdf" target="_blank" rel="noreferrer">Read the manual (PDF, 1 MB)</a>
          </p>
        </Section>

        {/* ---------- Saathi ---------- */}
        <Section id="saathi" title="Saathi, the route finder" lede="A QR board opens the route and exit for Lajpat Nagar Central Market.">
          <AnnotatedScreen
            src="/signal/gallery/board-inside.jpg"
            width={780}
            height={1100}
            maxW="31rem"
            alt="A printed Saathi board listing major places from Kashmere Gate, the platform and line to take, and the station and exit gate nearest each place"
            pins={BOARD_PINS}
            caption="Printed-board prototype. Routes and gates come from OpenStreetMap; only Kashmere Gate and Lajpat Nagar were checked on site."
          />
          <StepVideo className="track-wide mt-16" name="saathi-trip" label="Saathi recording: a trip from Kashmere Gate to Lajpat Nagar Central Market" />
          <AnnotatedScreen
            src={`${W}/saathi-route.jpg`}
            width={780}
            height={1720}
            maxW="16.5rem"
            alt="Saathi's route to Lajpat Nagar: Take the train towards Raja Nahar Singh (Ballabhgarh); a summary card with platform 5, Violet Line, at Kashmere Gate and the exit at Lajpat Nagar; below it the full route, with 11 stops folded into one line and the exit"
            pins={SAATHI_PINS}
            caption="Saathi is an unofficial student prototype, not made with or for DMRC. It still uses the first sign style."
          />
          <p className="mt-10" style={{ fontSize: 'var(--type-meta)' }}>
            Live at <a className="prose-link" href="https://saathi-delhi-metro.vercel.app" target="_blank" rel="noreferrer">saathi-delhi-metro.vercel.app</a>.
          </p>
        </Section>

        </>)}

        {/* ---------- Limits ---------- */}
        {detail && <Section id="limits" title="What I’d test next" lede={SIGNAL_NEXT_TEST}>
          {detail && <>
          <div className="mt-16">
            <Tradeoffs items={[
              ['The black signs are new', 'Kept the tested arrow, platform, line name and two stops, and changed only the look', 'I can’t claim the 45% to 80% result for them until I re-test'],
              ['Some riders have no smartphone', 'Every step works on signs and the ticket alone', 'The phone can only add, never fix a bad sign'],
              ['No signal underground', 'Boards where riders already stop to ask for help; once opened, the route stays on the phone', 'The first scan needs signal where the board hangs'],
              ['Hindi station names on the ticket', 'One row per ride, with both stations in both scripts', 'The ticket is about 6 mm longer than today’s for a two-ride trip'],
            ]} />
          </div>
          <p className="mt-12 max-w-[36rem]" style={{ fontSize: 'var(--type-body)', lineHeight: 1.55 }}>Apart from the phone test of the first sign, none of this has been tested with riders or built in a station. This work only helps people who find their way by sight. Blind and low-vision riders need their own research, and <a className="prose-link" href="https://www.behance.net/gallery/184857911/MetroInSight-Innovating-Accessibility-In-DMRC" target="_blank" rel="noreferrer">MetroInSight</a> is a student project on that for the Delhi Metro.</p>
          <Subhead>References</Subhead>
          <ol className="mt-6 space-y-2" style={{ fontSize: 'var(--type-meta)' }}>
            {CREDITS.map(([t, href], i) => (
              <li key={t} id={`ref-${i + 1}`} className="grid scroll-mt-24 grid-cols-[2rem_1fr] border-t border-rule pt-2">
                <span className="text-faint tnum">[{i + 1}]</span>
                <a className="prose-link" href={href} target="_blank" rel="noreferrer">{t}</a>
              </li>
            ))}
          </ol>
          </>}
        </Section>}

        {detail && <footer className="mt-20 space-y-3 border-t border-rule pt-6 text-faint" style={{ fontSize: 'var(--type-meta)', lineHeight: 1.55 }}>
          {detail && <p>Network data from OpenStreetMap; only Kashmere Gate and Lajpat Nagar were checked on site.</p>}
          <p>Student proposal. Independent of DMRC.</p>
          <a className="prose-link" href="/signal/v4">Earlier study: waiting during a delay</a>
        </footer>}
        {!detail && <EdClosing />}
      </div></SystemSection>
    </main>
  )
}
