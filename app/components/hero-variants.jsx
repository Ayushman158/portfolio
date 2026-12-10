'use client'

/*
 * The homepage hero (Dec 2026). Version 3, "split", is the default: he
 * picked it as the experimental one to work on. The other two stay one
 * address away for comparison until he is settled:
 *   /?hero=0  the earlier hero: one centred bold sentence, fitted
 *   /?hero=1  title page: the sentence light at the display size, left edge
 * Once settled, delete the other branches, the ?hero= switch and their
 * .hero[data-v] rules in globals.css.
 *
 * The class names (.hero-title__text, .photo-slot--hero) stay the same in
 * every variation: PixelGlow looks for them to keep its light off the words.
 */

import { useEffect, useState } from 'react'
import PhotoSlot from './photo-slot'

export function useHeroVariant() {
  const [v, setV] = useState('3')
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('hero')
    if (q === '0' || q === '1') setV(q)
  }, [])
  return v
}

export function HeroTitle({ v }) {
  if (v === '1') {
    return (
      <h1 className="hero-title">
        <span className="hero-title__text">Designing experiences with care</span>{' '}
        <PhotoSlot className="photo-slot--hero" />{' '}
        <span className="hero-title__text">and a little delight.</span>
      </h1>
    )
  }
  if (v === '3') {
    return (
      <h1 className="hero-title">
        <span className="hero-title__line hero-v3__big"><span className="hero-title__text">Designing experiences</span></span>{' '}
        <span className="hero-title__line hero-v3__small">
          <span className="hero-title__text">with care</span>{' '}
          <PhotoSlot className="photo-slot--hero" />{' '}
          <span className="hero-title__text">and a little delight.</span>
        </span>
      </h1>
    )
  }
  // 0: the earlier hero, unchanged.
  return (
    <h1 className="hero-title">
      <span className="hero-title__line"><span className="hero-title__text">Designing experiences</span></span>{' '}
      <span className="hero-title__line hero-title__line--photo">
        <span className="hero-title__pair">
          <span className="hero-title__text">with care</span>{' '}
          <PhotoSlot className="photo-slot--hero" />
        </span>{' '}
        <span className="hero-title__text">and a little delight.</span>
      </span>
    </h1>
  )
}
