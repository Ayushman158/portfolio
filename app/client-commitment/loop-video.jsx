'use client'

/*
 * A short silent loop from the prototype (public/client-commitment/loops).
 *
 * - Plays only while it is on screen, and pauses when scrolled away (saves battery and CPU).
 * - With Reduced Motion on, it never plays: the poster (the loop's last, settled frame) shows.
 * - A small pause / play button sits in the corner, like the Oura and MetaLab case studies,
 *   so anyone can stop the motion.
 * - `label` is the text a screen reader hears instead of the video.
 * - `control={false}` drops the button (inside a phone it would sit on the phone's own buttons).
 */

import { useEffect, useRef, useState } from 'react'

export default function LoopVideo({ name, label, className = '', width, height, control = true }) {
  const ref = useRef(null)
  const [paused, setPaused] = useState(false)   // stopped by the visitor
  const [still, setStill] = useState(false)     // Reduced Motion

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setStill(rm.matches)
    sync()
    rm.addEventListener('change', sync)
    // play while at least a quarter of it is visible
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !rm.matches && !v.dataset.userPaused) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.25 })
    io.observe(v)
    return () => { io.disconnect(); rm.removeEventListener('change', sync) }
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) { delete v.dataset.userPaused; v.play().catch(() => {}); setPaused(false) }
    else { v.dataset.userPaused = '1'; v.pause(); setPaused(true) }
  }

  return (
    <div className={`relative ${className}`}>
      <video
        ref={ref}
        src={`/client-commitment/loops/${name}.mp4`}
        poster={`/client-commitment/loops/${name}.webp`}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="block h-auto w-full"
      />
      {!still && control && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? 'Play the loop' : 'Pause the loop'}
          className="absolute bottom-3 left-3 flex size-8 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-opacity hover:bg-black/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          {paused ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z" /></svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2.5" y="1.5" width="2.5" height="9" rx=".6" /><rect x="7" y="1.5" width="2.5" height="9" rx=".6" /></svg>
          )}
        </button>
      )}
    </div>
  )
}
