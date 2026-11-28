import Link from 'next/link'

export const metadata = {
  title: 'Calendar Timeline',
  description: 'A small motion experiment for when plans move.',
}

export default function CalendarTimeline() {
  return (
    <main className="measure min-h-screen pb-28 pt-20 sm:pt-28">
      <Link href="/#craft" className="prose-link text-[0.85rem]">← Back to Craft</Link>
      <h1 className="display mt-6 text-[clamp(2.6rem,7vw,4.25rem)] leading-none">
        Calendar Timeline
      </h1>
      <p className="mt-4">A small motion experiment for when plans move.</p>

      <figure className="mt-8">
        <video
          aria-label="Calendar timeline motion study"
          aria-describedby="timeline-caption"
          className="block aspect-[160/113] w-full rounded-xl bg-raised"
          controls
          loop
          muted
          playsInline
          poster="/calendar-timeline/poster.jpg"
          preload="none"
          src="/calendar-timeline/loop.mp4"
        />
        <figcaption id="timeline-caption" className="mt-3 text-[0.85rem] leading-relaxed text-faint">
          The rail fills like water. A dashed extension previews the change before the date cap springs from 12 Jan to 16 Jan.
        </figcaption>
      </figure>
    </main>
  )
}
