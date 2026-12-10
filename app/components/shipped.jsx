'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useId, useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { openCase } from './case-transition'
import { Media } from './pinboard'
import { SELECTED } from './selected-projects'
import styles from './selected-work.module.css'
import ClientCommitmentTile from '../client-commitment/case-tile'

export default function SelectedWork({ layout = 'feature', home = false }) {
  const sectionId = useId()
  const reduceMotion = useReducedMotion()
  return (
    // On the homepage the section sits on the hero's track, so the hero, the
    // nav and the work share one left edge.
    <section className={home ? 'track-wide mt-16' : undefined} aria-labelledby={home ? sectionId : undefined} aria-label={home ? undefined : 'Selected projects'}>
      {home && <h2 id={sectionId} className={`display ${styles.heading}`}>Selected work</h2>}
      <div className={styles.projects} data-layout={layout}>
        {SELECTED.map((project, index) => (
          <Project key={project.href} project={project} index={index} layout={layout} home={home} playVideo={reduceMotion === false} />
        ))}
      </div>
    </section>
  )
}

function Project({ project, index, layout, home, playVideo }) {
  const router = useRouter()
  const titleId = useId()
  const Title = home ? 'h3' : 'h2'
  const sizes = layout === 'editorial'
    ? '(min-width: 1330px) 750px, (min-width: 960px) 56vw, 94vw'
    : layout === 'feature' && index > 0 && !project.wide
      ? '(min-width: 1330px) 620px, (min-width: 960px) 46vw, 94vw'
      : '(min-width: 1330px) 1260px, 94vw'

  return (
    <article className={styles.project} data-wide={project.wide || undefined}>
      <Link
        className={styles.link}
        href={project.href}
        aria-labelledby={titleId}
        onClick={home ? (event) => openCase(event, router, project.href, event.currentTarget.firstElementChild) : undefined}
      >
        <div className={`relative ${styles.media}`} data-case-card={home ? project.href : undefined}>
          {project.tile === 'client-commitment' ? (
            // A live tile: the case study's cloud-shader sky behind its screens.
            <ClientCommitmentTile />
          ) : home && project.video ? (
            <Media piece={{ video: project.video, poster: project.shot }} play={playVideo} />
          ) : (
            <Image
              src={project.shot}
              alt={project.alt}
              width={project.width}
              height={project.height}
              sizes={sizes}
              priority={!home && index === 0}
            />
          )}
          {home && project.live && <LiveBadge />}
        </div>
        <div className={styles.copy}>
          <p className={styles.kind}>{project.kind}</p>
          <Title id={titleId}>{project.name}</Title>
          <p className={styles.summary}>{project.summary}</p>
          <p className={styles.proof}>{project.proof}</p>
          {/* On the homepage the whole card is the link, so no extra line. */}
          {!home && <span className={styles.read}>Read case study <span aria-hidden="true">→</span></span>}
        </div>
      </Link>
      {home && project.url && (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className={`prose-link type-meta ${styles.site}`}>
          {project.site} <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  )
}

const HOYCHOY_STATUS = 'https://hoychoy-cafe-backend.onrender.com/api/app-status'

function LiveBadge() {
  const [status, setStatus] = useState(null)

  useEffect(() => {
    const ctrl = new AbortController()
    // The backend sleeps when idle; give it a while to wake, then give up.
    const t = setTimeout(() => ctrl.abort(), 12000)
    fetch(HOYCHOY_STATUS, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d && typeof d.open === 'boolean') setStatus(d) })
      .catch(() => {})
      .finally(() => clearTimeout(t))
    return () => { clearTimeout(t); ctrl.abort() }
  }, [])

  if (!status) return null

  const back = !status.open && status.closedUntil > 0
    ? new Date(status.closedUntil).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).toLowerCase()
    : null

  return (
    <span
      title="Live from the café’s own ordering system"
      className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-2 rounded-full py-1 pl-2 pr-2.5"
      style={{ background: 'rgba(20,19,17,.72)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', color: '#f3efe6', fontSize: 'var(--type-meta)', lineHeight: 1.3 }}
    >
      <span className="live-dot block h-[7px] w-[7px] rounded-full" data-open={status.open || undefined} style={{ background: status.open ? undefined : '#b0a99c' }} />
      {status.open ? 'Taking orders now' : back ? `Closed · back at ${back}` : 'Not taking orders right now'}
    </span>
  )
}
