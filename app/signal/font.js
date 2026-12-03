import localFont from 'next/font/local'

// Self-host the Latin and Devanagari faces used in the station signs and demos.
const latin = localFont({
  src: '../../public/fonts/signal/noto-sans-latin.woff2',
  weight: '100 900',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
})
const deva = localFont({
  src: '../../public/fonts/signal/noto-sans-devanagari.woff2',
  weight: '100 900',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
})

export const DEVA = deva.style.fontFamily
export const SIGN_FONT = `${latin.style.fontFamily}, ${DEVA}, system-ui, sans-serif`

const muktaLatin = localFont({
  src: [
    { path: '../../public/fonts/signal/mukta-latin-500.woff2', weight: '500' },
    { path: '../../public/fonts/signal/mukta-latin-700.woff2', weight: '700' },
    { path: '../../public/fonts/signal/mukta-latin-800.woff2', weight: '800' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
})
const muktaDeva = localFont({
  src: [
    { path: '../../public/fonts/signal/mukta-devanagari-500.woff2', weight: '500' },
    { path: '../../public/fonts/signal/mukta-devanagari-700.woff2', weight: '700' },
    { path: '../../public/fonts/signal/mukta-devanagari-800.woff2', weight: '800' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
})

export const MUKTA = `${muktaLatin.style.fontFamily}, ${muktaDeva.style.fontFamily}, system-ui, sans-serif`
