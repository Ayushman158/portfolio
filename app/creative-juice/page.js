import Link from 'next/link'

export const metadata = {
  title: 'Creative Juice',
  description: 'Motion studies for a React component library, from a soft button press to a dragon fruit in a rage.',
}

const clips = [
  {
    id: 'pitaya',
    title: 'Pitaya Bot',
    caption: 'The dragon fruit changes expression and color as it listens, thinks, works, and reacts to an error.',
  },
  {
    id: 'splash-menu',
    title: 'Splash Menu',
    caption: 'Three actions peel away from the plus button, then merge back into it when the menu closes.',
  },
  {
    id: 'dragon-fruit-password',
    title: 'Dragon Fruit Password',
    caption: 'The field ripples as you type, with a bright edge around the focused input.',
  },
  {
    id: 'squish-button',
    title: 'Squish Button',
    caption: 'The Publish button squashes on press, then changes its label as it works and confirms.',
  },
]

export default function CreativeJuice() {
  return (
    <main className="measure min-h-screen pb-28 pt-20 sm:pt-28">
      <Link href="/#craft" className="prose-link t-meta">← Back to Playground</Link>
      <h1 className="t-title mt-6">Creative Juice</h1>
      <p className="mt-4 max-w-[52ch]">
        Four motion studies for a React component library. Each shows how a control or character responds as its state changes.
      </p>

      <div className="track-wide mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2">
        {clips.map(({ id, title, caption }) => (
          <figure className="min-w-0" key={id}>
            <video
              className="block aspect-[24/17] w-full rounded-[5px] bg-raised object-cover"
              width={960}
              height={680}
              controls
              playsInline
              preload="none"
              src={`/creative-juice/${id}.mp4`}
              poster={`/creative-juice/${id}.webp`}
              aria-labelledby={`${id}-title`}
              aria-describedby={`${id}-caption`}
            />
            <figcaption className="mt-3">
              <h2 id={`${id}-title`} className="t-body text-ink">{title}</h2>
              <p id={`${id}-caption`} className="t-meta mt-1 max-w-[52ch] text-muted">{caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  )
}
