/*
 * "What it does", in two parts: how it helps the studio (the main user) and
 * how it helps the studio's client. Still screens only, the ones with the most
 * craft, exported from the Figma "Portfolio · main screens" page.
 * Styles live in system-story.module.css.
 */

import s from './system-story.module.css'

const src = (f) => `/client-commitment/${f}.webp`

const STUDIO_MAIN = ['overview', 'One morning view', 'The studio Overview: decisions waiting, what came in overnight, money by month with invoices, and how much of each plan’s time has passed.', 2160, 1673]
const STUDIO = [
  ['timeline-filled', 'The contract fills the plan', 'The timeline filled from the attached contract, each date with the page it came from, and the vague launch date waiting for a day.', 2160, 1536, 'left'],
  ['keep-or-waive', 'The studio decides what moves', 'Logo files arrived after their date. The panel shows what arrived, what could move and what changes if the new dates are kept.', 2160, 1712, 'right'],
]

const CLIENT = [
  ['sent-framed', 'Send what’s ready', 'Sent to Atelier Nine: two logo files in an open folder, with what happens next.'],
  ['being-checked-framed', 'Know what might move', 'Nothing has moved yet. Launch stays 12 Jan; 13 and 14 Jan are dotted as possible days.'],
  ['plan-framed', 'One ask at a time', 'The plan on the day the logo files are due, with Send files and Need more time?'],
  ['calendar-framed', 'The month at a glance', 'December with plan days, days something is due from the client, and today.'],
]

/* A studio screen. With `crop`, the screen is zoomed in on a soft panel and
   runs off the panel's edge, so the main feature is big enough to read:
   'left' keeps the top-left of the screen, 'right' keeps the top-right. */
function Desk({ file, title, alt, w, h, crop, className = '' }) {
  const img = <img src={src(file)} alt={alt} width={w} height={h} loading="lazy" />
  return (
    <figure className={`${s.desk} ${className}`}>
      {crop ? <div className={s.crop} data-anchor={crop}>{img}</div> : img}
      <figcaption>{title}</figcaption>
    </figure>
  )
}

export default function FeatureReel() {
  const [file, title, alt, w, h] = STUDIO_MAIN
  return (
    <div className={s.reel}>
      <section className={s.side} aria-labelledby="for-the-studio">
        <header className={s.sideHead}>
          <h3 id="for-the-studio">For the studio</h3>
          <p>Less chasing. The plan builds itself from the contract, the morning shows only what needs a decision, and a late file never moves a date until the studio says so.</p>
        </header>
        <Desk file={file} title={title} alt={alt} w={w} h={h} />
        <div className={s.deskPair}>
          {STUDIO.map(([f, t, a, ww, hh, crop]) => <Desk key={f} file={f} title={t} alt={a} w={ww} h={hh} crop={crop} />)}
        </div>
      </section>

      <section className={s.side} aria-labelledby="for-the-client">
        <header className={s.sideHead}>
          <h3 id="for-the-client">For the client</h3>
          <p>One link, no account. They see what’s due and how long it takes, send what they have, and know when a date might move before it does.</p>
        </header>
        <ol className={s.stagger}>
          {CLIENT.map(([f, t, a]) => (
            <li key={f}>
              <figure>
                <img src={src(f)} alt={a} width={760} height={1534} loading="lazy" />
                <figcaption>{t}</figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
