/*
 * The case study's feature chapters and its film, after MetaLab (Suno, Uber) and Oura: one screen per
 * feature on a light periwinkle stage (the hero film keeps the sky), with a short caption. Every loop is recorded from the coded prototype
 * (~/client-commitment-tool/web, routes /film, /film/contract and /prototype) and lives in
 * public/client-commitment/loops. Agreed in docs/client-commitment-storyboard.html (v4).
 */

import LoopVideo from './loop-video'
import s from './chapters.module.css'

/* the 20 s hero film: title, the client sends, the studio decides, the date moves */
export function HeroFilm() {
  return (
    <figure className={s.openingFilm}>
      <div className={s.film}>
        <LoopVideo
          name="hero-film"
          width={1920}
          height={1080}
          label="A client sends two of the three logo files from their phone. The studio reviews the delivery and confirms that launch moves from 12 to 14 January."
        />
      </div>
      <figcaption className="t-meta mt-3 max-w-[60ch] text-faint">
        Two of the three logo files arrive. The studio reviews them before the shared launch date moves.
      </figcaption>
    </figure>
  )
}

/* a phone loop in the iPhone frame */
function Phone({ name, label }) {
  return (
    <div className={s.phone}>
      <div className={s.screen}><LoopVideo name={name} label={label} control={false} /></div>
      <img className={s.frame} src="/client-commitment/loops/iphone-frame.png" alt="" width={1072} height={2163} loading="lazy" />
    </div>
  )
}

export function ChapterPlan() {
  return (
    <div className={s.chapter}>
      <div className={s.film}>
        <LoopVideo
          name="contract-read"
          width={1920}
          height={1080}
          label="The studio uploads the contract. Page 3 is scanned, and the timeline fills with its milestones: Concept to 12 December, Design to 30 December, and Launch, which the contract only calls mid-January, set to 12 January."
        />
      </div>
      <div className={s.caption}>
        <h3>The contract fills the plan</h3>
        <p>The studio uploads the contract, it is read, and the timeline fills itself, each date with the page it came from. Launch only says “mid-January”, so it waits for the studio to pick a day.</p>
      </div>
    </div>
  )
}

export function ChapterAgree() {
  return (
    <div className={`${s.chapter} ${s.split} ${s.flip}`}>
      <div className={s.stage}>
        <Phone name="agree" label="The client's first visit: they scroll through what's due and how dates move for both sides, 'Dates and terms look right' is ticked, and they tap Agree to the plan. Their plan opens." />
      </div>
      <div className={s.caption}>
        <h3>Both sides agree to the same plan</h3>
        <p>The client opens one link. They see what’s needed from them, and how dates move for both sides if something arrives late. They agree, and the plan starts from there.</p>
      </div>
    </div>
  )
}

export function ChapterSend() {
  // one phone, one seamless loop of both choices: ask for more time, then send what's ready
  // (ch2-choices.mp4 joins the two recordings with soft dissolves, so it never jumps back)
  return (
    <div className={`${s.chapter} ${s.split}`}>
      <div className={s.stage}>
        <Phone name="ch2-choices" label="The client's request for the logo files. First they tap Need more time, move the date two days to Wednesday 2 December and use it; the studio sees it too. Then they send the two files that are ready, and the screen confirms they went to the studio." />
      </div>
      <div className={s.caption}>
        <h3>Send what’s ready, or ask for time</h3>
        <p>One link, no account. The client sees what’s due and how long it takes. They can send what they have now, or pick a new date up to a week away, before the date passes. Either way, the studio sees it.</p>
      </div>
    </div>
  )
}

export function ChapterDecide() {
  // the studio's morning (Needs you, the decision row arriving), then the decision itself
  return (
    <div className={s.chapter}>
      {/* the studio's morning across the full width, like the decision below it; the caption follows */}
      <div className={s.stage}>
        <div className={s.glass}>
          <LoopVideo name="needs-morning" label="The studio's Needs you list: the row 'Logo files arrived 4 days after 28 Nov' appears under Decide, and the count goes from 4 to 5." />
        </div>
      </div>
      <div className={s.caption}>
        <h3>The studio makes the call</h3>
        <p>The studio’s morning is one list of what needs it. When the client’s files arrive late, a decision appears there. A late file never moves a date until the studio says so.</p>
      </div>
      <div className={s.stage}>
        <div className={s.glass}>
          <LoopVideo name="studio-decide" label="The studio opens the decision: it checks the files, accepts one, asks for a fix on the other, and keeps the new dates." />
        </div>
      </div>
    </div>
  )
}

export function ChapterSameDate() {
  return (
    <div className={s.chapter}>
      <div className={s.film}>
        <LoopVideo name="milestone-move" label="The client's plan card: Launch on 12 January with two pale possible days; then the date glides to 14 January and the plan says Moved +2 days." />
      </div>
      <div className={`${s.chapter} ${s.split}`}>
        <div className={s.caption}>
          <h3>Both sides see the same date</h3>
          <p>Launch moved to 14 Jan, the next payment moved with it, and the studio’s note sits on the logo files.</p>
        </div>
        <div className={s.stage}>
          <Phone name="ch4-changed" label="The client's phone: their plan changes to Moved +2 days, with what changed and the studio's note on the mono logo." />
        </div>
      </div>
    </div>
  )
}

/* the test result as two numbers (shown above the Tested and Revised screens) */
export function ResultNumbers() {
  return (
    <div className={s.numbers}>
      <div><b>4 of 4</b><span>sent files</span></div>
      <div><b>0 of 3</b><span>understood the pending date</span></div>
    </div>
  )
}
