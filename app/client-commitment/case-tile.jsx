'use client'

/*
 * The homepage card for this case study: the same cloud shader sky as the
 * case study's hero (cloud-shader.tsx), with the studio timeline and two client
 * phones in front. It reuses the hero's own styles so the card and the page it
 * opens into match. The fallback image shows until the shader is ready.
 *
 * Entrance: when the card scrolls into view the screens rise and fade in, one
 * after another (desktop, then each phone), so the eye lands on them. Once.
 * With Reduced Motion they are simply there.
 */

import { useEffect, useRef, useState } from 'react'
import { CloudShader } from './cloud-shader'
import PendingMockup from './pending-mockup'
import styles from './mockup-hero.module.css'

export default function ClientCommitmentTile() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setShown(true)
      io.disconnect()
    }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`${styles.hero} ${styles.tile}`} data-shown={shown || undefined}>
      <div className={styles.sky} aria-hidden="true">
        <CloudShader />
      </div>
      <div className={styles.screens}>
        <img
          src="/client-commitment/timeline-filled.webp"
          alt="The studio checks a timeline filled from the contract before sharing it."
          width={2160}
          height={1536}
          className={styles.studio}
          loading="lazy"
        />
        <img
          src="/client-commitment/plan-framed.webp"
          alt="The client’s plan on the day files are due, with Send files and Need more time."
          width={760}
          height={1534}
          className={styles.plan}
          loading="lazy"
        />
        <PendingMockup
          alt="Launch stays on 12 January while the studio checks a possible move to 14 January."
          className={styles.pending}
          loading="lazy"
        />
      </div>
    </div>
  )
}
