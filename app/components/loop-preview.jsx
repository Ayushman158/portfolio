'use client'

import { useEffect, useRef, useState } from 'react'

export function PlayButton({ playing, toggle, label }) {
  return (
    <button type="button" onClick={toggle} aria-label={playing ? `Pause ${label}` : `Play ${label}`} className="sig-play absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full" style={{ background: 'var(--ground)', color: 'var(--ink)', border: '1px solid var(--rule)' }}>
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        {playing ? <path d="M3 2h3v10H3zM8 2h3v10H8z" fill="currentColor" /> : <path d="M3 1.5v11l9-5.5z" fill="currentColor" />}
      </svg>
    </button>
  )
}

export function LoopPreview({ src, poster, label, controlLabel, width = 1280, height = 720 }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [preference, setPreference] = useState(null)

  useEffect(() => {
    const video = ref.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = typeof IntersectionObserver === 'undefined'

    const sync = () => {
      const shouldPlay = visible && !document.hidden && (preference ?? !reduce.matches)
      if (shouldPlay) video.play().catch(() => {})
      else video.pause()
    }

    const observer = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    if (observer) observer.observe(video)
    else sync()
    document.addEventListener('visibilitychange', sync)
    reduce.addEventListener('change', sync)

    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduce.removeEventListener('change', sync)
    }
  }, [preference])

  return (
    <div className="relative">
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none"
        width={width} height={height} aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <PlayButton playing={playing} toggle={() => setPreference(!playing)} label={controlLabel} />
    </div>
  )
}
