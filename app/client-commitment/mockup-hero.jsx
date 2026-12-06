import { CloudShader } from './cloud-shader'
import PendingMockup from './pending-mockup'
import styles from './mockup-hero.module.css'

export default function MockupHero() {
  return (
    <section
      data-case-hero
      className={`track-full mt-8 ${styles.hero}`}
      aria-label="Studio and client screens"
    >
      <div className={styles.sky} aria-hidden="true">
        <CloudShader />
      </div>
      <div className={styles.screens}>
        <img
          src="/client-commitment/timeline-filled.webp"
          alt="The studio checks a timeline filled from the contract and picks a launch date before sharing it."
          width={1440}
          height={1024}
          className={styles.studio}
          fetchPriority="high"
        />
        <img
          src="/client-commitment/plan-framed.webp"
          alt="The client’s due-today task shows actions to send files or ask for more time."
          width={760}
          height={1534}
          className={styles.plan}
        />
        <PendingMockup
          alt="Launch stays on 12 January while the studio checks a possible move to 14 January."
          className={styles.pending}
        />
      </div>
    </section>
  )
}
