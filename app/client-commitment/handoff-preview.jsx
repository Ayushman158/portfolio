'use client'

import PendingMockup from './pending-mockup'
import styles from './system-story.module.css'

export default function HandoffPreview() {
  return (
    <ol className={styles.story} aria-label="A client handoff, from files to launch">
      <li>
        <figure>
          <img
            className={styles.screen}
            src="/client-commitment/request-framed.webp"
            alt="The logo request shows the colour and mono logos ready to send. Fonts are still missing."
            width={760}
            height={1534}
            loading="lazy"
          />
          <figcaption>
            <h3>The client sends what’s ready</h3>
            <p>2 of 3 logo files arrive on 2 Dec. They were due 28 Nov.</p>
          </figcaption>
        </figure>
      </li>

      <li>
        <figure>
          <PendingMockup
            className={styles.screen}
            alt="The shared plan says “Nothing has moved yet”. Launch is 12 Jan, with 13 and 14 Jan dotted as possible extra days."
            loading="lazy"
          />
          <figcaption>
            <h3>Both sides see the same date</h3>
            <p>12 Jan stays. Two covered days leave a possible two-day move.</p>
          </figcaption>
        </figure>
      </li>

      <li>
        <figure>
          {/* The real Keep or waive panel from the studio app (was a coded rail
              that didn't match the product's design). Sized to the phones' height. */}
          <img
            className={styles.sheet}
            style={{ maxWidth: '11.3rem', marginInline: 'auto' }}
            src="/client-commitment/keep-sheet.webp"
            alt="The studio's Keep or waive panel: the logo files that arrived, the plan being checked, and what changes if the new dates are kept (Launch 12 Jan to 14 Jan)."
            width={920}
            height={2352}
            loading="lazy"
          />
          <figcaption>
            <h3>The studio makes the call</h3>
            <p>Both sides see the decision and the reason.</p>
          </figcaption>
        </figure>
      </li>
    </ol>
  )
}
