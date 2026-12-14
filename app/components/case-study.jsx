'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { backToCard } from './case-transition'

/**
 * The furniture both case studies share, so they cannot drift apart again.
 * Everything reads from the site's tokens — no page pins its own palette.
 */

export function Rule() {
  return <div className="case-rule my-16" style={{ height: 1, background: 'var(--rule)' }} />
}

/**
 * A section heading. Plain words that say what the section is ("The problem",
 * "What I found"). No 01 / 02 numbers above it: the status bar on the left
 * already shows where you are, and the numbers read as a template.
 * (`n` is still accepted so existing pages don't need editing; it is ignored.)
 */
// eslint-disable-next-line no-unused-vars
export function Heading({ children, n, id }) {
  return (
    <h2 id={id} tabIndex={id ? -1 : undefined} className="mb-5" data-route="">
      <span className="headline block">{children}</span>
    </h2>
  )
}

/** A heading inside a section. */
export function Subhead({ children, id }) {
  return (
    <h3 id={id} tabIndex={id ? -1 : undefined} data-skip-target={id ? '' : undefined} className="subhead mb-3 mt-14">
      {children}
    </h3>
  )
}

/**
 * The first thing under a case study's title: what the project is, what was
 * wrong, why it mattered and what I did, in a sentence or two each, so the
 * problem is clear before anything has to be read at length.
 */
export function Overview({ items }) {
  return (
    <dl className="overview mt-10 grid gap-x-8 gap-y-7 border-t border-rule pt-7 sm:grid-cols-2">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="type-meta mb-1.5">{k}</dt>
          <dd className="text-ink text-[length:var(--type-meta)] leading-relaxed">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Back({ href = '/#work', label = '← work' }) {
  const router = useRouter()
  // Arrived from a card? The top image shrinks back into it.
  return <Link href={href} onClick={href === '/#work' ? (e) => backToCard(e, router) : undefined} className="prose-link text-[length:var(--type-meta)]">{label}</Link>
}

/** Role, scope, stack — the four rows a recruiter reads first. */
export function Facts({ rows }) {
  return (
    <dl className="mt-10">
      {rows.map(([k, v]) => (
        <div key={k} className="index-row">
          <dt className="text-faint">{k}</dt>
          <dd style={{ color: 'var(--ink)', textAlign: 'right' }}>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** A numbered argument list. The number is faint; the claim carries the weight. */
export function Decisions({ items }) {
  return (
    <div className="mt-6">
      {items.map(([title, body], i) => (
        <div key={title} className="py-5" style={{ borderBottom: '1px solid var(--rule)' }}>
          <div className="flex gap-4">
            <span className="text-faint tabular-nums" style={{ fontSize: 'var(--type-meta)', paddingTop: '0.15rem' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <p style={{ color: 'var(--ink)' }}>{title}</p>
              <p className="text-faint mt-1" style={{ fontSize: 'var(--type-meta)' }}>{body}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Before and after, side by side. The tildes are kept: they were estimates. */
export function BeforeAfter({ rows }) {
  return (
    <div className="mt-8">
      <div className="index-row" style={{ gridTemplateColumns: '1fr auto auto', gap: '1.25rem' }}>
        <span className="text-faint" style={{ fontSize: 'var(--type-meta)' }} />
        <span className="text-faint" style={{ fontSize: 'var(--type-meta)', minWidth: '5.5rem', textAlign: 'right' }}>before</span>
        <span className="text-faint" style={{ fontSize: 'var(--type-meta)', minWidth: '5.5rem', textAlign: 'right' }}>after</span>
      </div>
      {rows.map(([label, before, after]) => (
        <div key={label} className="index-row" style={{ gridTemplateColumns: '1fr auto auto', gap: '1.25rem' }}>
          <span>{label}</span>
          <span className="text-faint tabular-nums" style={{ minWidth: '5.5rem', textAlign: 'right' }}>{before}</span>
          <span className="tabular-nums" style={{ color: 'var(--ink)', minWidth: '5.5rem', textAlign: 'right' }}>{after}</span>
        </div>
      ))}
    </div>
  )
}

/**
 * One wide figure, for a shot that carries an argument rather than illustrating
 * one. Breaks the reading measure on desktop like the screenshot rows do.
 */
export function Figure({ src, alt, caption, track = 'track-full', className = '' }) {
  // No `m-0` on the figure: it is a utility, so it would win over the track's
  // margin-inline and the figure would overflow instead of breaking out.
  // Preflight already zeroes figure margins.
  return (
    <figure className={`${track} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-auto rounded-xl"
        style={{ border: '1px solid var(--rule)' }}
      />
      {caption && (
        <figcaption className="text-faint mt-2" style={{ fontSize: 'var(--type-meta)', lineHeight: 1.45 }}>
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

/**
 * Screenshots with captions, in a responsive row. On desktop the row leaves the
 * reading measure: five phone screens at 192px each told nobody anything, and
 * these are a sequence, so a single filmstrip of five reads as the flow rather
 * than as a 3-then-2 grid.
 */
export function Shots({ items, cols = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5', side }) {
  // With a side, the row is a numbered case-study figure at 62% of the column.
  const frame = side ? 'track-wide case-fig' : 'track-full'
  return (
    <div className={`${frame} grid ${cols} gap-x-4 gap-y-8`} data-side={side}>
      {items.map(([src, caption, crop]) => (
        <figure key={src} className="m-0">
          {/* One capture is a 1170x4641 scroll — left at its natural height it
              hangs 450px below its neighbours and strands its own caption. The
              third slot names where to crop it to a phone's shape instead, so
              the row stays a row and the part the caption is about stays in. */}
          <img
            src={src}
            alt={caption}
            loading="lazy"
            className={`w-full h-auto rounded-xl${crop ? ' aspect-[430/932] object-cover' : ''}`}
            style={{ border: '1px solid var(--rule)', objectPosition: crop || undefined }}
          />
          <figcaption className="text-faint mt-2" style={{ fontSize: 'var(--type-meta)', lineHeight: 1.45 }}>
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/** Big numbers first, the words underneath. */
export function Numbers({ items, cols = 'grid-cols-2 sm:grid-cols-4' }) {
  return (
    <div className={`grid ${cols} gap-px overflow-hidden rounded-xl`} style={{ background: 'var(--rule)', border: '1px solid var(--rule)' }}>
      {items.map(([value, text]) => (
        <div key={text} className="p-4 sm:p-5" style={{ background: 'var(--ground)' }}>
          <p className="tnum font-light" style={{ color: 'var(--ink)', fontSize: 'var(--type-title)', lineHeight: 1 }}>
            {value}
          </p>
          <p className="text-faint mt-2" style={{ fontSize: 'var(--type-meta)', lineHeight: 1.4 }}>{text}</p>
        </div>
      ))}
    </div>
  )
}

/**
 * What changed because of the work, right under the overview, so the result
 * is visible before any process. Each item is [value, what it measures,
 * before?]; a before value is shown struck through above the after.
 */
export function Impact({ items, note, label = 'Outcome' }) {
  return (
    <section aria-label={label} className="mt-10">
      <p className="text-faint mb-3 text-[length:var(--type-meta)]">{label}</p>
      <div className={`grid grid-cols-2 gap-px overflow-hidden rounded-xl ${items.length > 3 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`} style={{ background: 'var(--rule)', border: '1px solid var(--rule)' }}>
        {items.map(([value, text, before]) => (
          <div key={text} className="p-4 sm:p-5" style={{ background: 'var(--ground)' }}>
            {before && <p className="text-faint tnum line-through" style={{ fontSize: 'var(--type-meta)', textDecorationColor: 'var(--faint)' }}>{before}</p>}
            <p className="tnum font-light" style={{ color: 'var(--ink)', fontSize: 'var(--type-title)', lineHeight: 1.05 }}>{value}</p>
            <p className="text-faint mt-2" style={{ fontSize: 'var(--type-meta)', lineHeight: 1.4 }}>{text}</p>
          </div>
        ))}
      </div>
      {note && <p className="text-faint mt-3" style={{ fontSize: 'var(--type-meta)', lineHeight: 1.5 }}>{note}</p>}
    </section>
  )
}

/**
 * Constraints and tradeoffs as a table: what I was up against, what I chose,
 * and what that choice gave up. Three columns on a wide screen; stacked with
 * labels on a phone.
 */
export function Tradeoffs({ items }) {
  const head = ['Constraint', 'What I chose', 'What it cost']
  return (
    <div className="track-wide">
      <div className="text-faint hidden grid-cols-3 gap-8 border-b border-rule pb-2 text-[length:var(--type-meta)] md:grid">
        {head.map((h) => <span key={h}>{h}</span>)}
      </div>
      {items.map((row) => (
        <div key={row[0]} className="grid gap-x-8 gap-y-1.5 border-b border-rule py-4 md:grid-cols-3">
          {row.map((cell, i) => (
            <div key={i}>
              <span className="text-faint block text-[length:var(--type-meta)] md:hidden">{head[i]}</span>
              <span className={i === 0 ? 'text-ink' : 'text-[length:var(--type-meta)]'}>{cell}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

/** Short titled cards in a grid, for lists whose items are parallel. */
export function Cards({ items, cols = 'sm:grid-cols-2' }) {
  return (
    <div className={`grid gap-3 ${cols}`}>
      {items.map(([title, body], i) => (
        <div key={title} className="rounded-xl p-5" style={{ border: '1px solid var(--rule)' }}>
          <p className="text-faint tnum" style={{ fontSize: 'var(--type-meta)' }}>{String(i + 1).padStart(2, '0')}</p>
          <p className="mt-2" style={{ color: 'var(--ink)' }}>{title}</p>
          <p className="text-faint mt-1.5" style={{ fontSize: 'var(--type-meta)', lineHeight: 1.45 }}>{body}</p>
        </div>
      ))}
    </div>
  )
}

// Selected case studies open in the same order: outcome, finished work, then the evidence.
export function CaseStudyOpening({ title, meta, children, jumpHref = '#final-design', jumpLabel = 'Jump to the final design' }) {
  return (
    <header className="case-opening">
      <h1 className="display">{title}</h1>
      <p className="case-opening__lede">{children}</p>
      <p className="case-opening__meta">{meta}</p>
      <a href={jumpHref} className="prose-link case-opening__jump">{jumpLabel} <span aria-hidden="true">↓</span></a>
    </header>
  )
}

export function CaseStudyPreview({ children, caption }) {
  return (
    <figure data-case-hero className="track-full case-opening__preview">
      <div className="case-opening__media">{children}</div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

/**
 * Working artefacts — boards, maps, sheets — as equal thumbnails that open
 * full size. Unlike Shots, which is for phone screens, these are wide and
 * dense: the thumbnail is only an invitation, and the real thing is one click
 * away, at a size where the notes on it can be read.
 */
export function Gallery({ items }) {
  return (
    <div className="track-wide grid gap-4 sm:grid-cols-3">
      {items.map(([src, caption, alt]) => (
        <figure key={src} className="m-0">
          <a href={src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl" style={{ border: '1px solid var(--rule)' }}>
            <img
              src={src}
              alt={alt || caption}
              loading="lazy"
              className="block aspect-[4/3] w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.02]"
            />
          </a>
          <figcaption className="text-faint mt-2" style={{ fontSize: 'var(--type-meta)', lineHeight: 1.45 }}>{caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}
