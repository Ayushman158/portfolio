import './globals.css'
import './phosphor.css'
import { ThemeProvider, themeInitScript, Lamp } from './components/theme'
import Dock from './components/dock'
import AwayTitle from './components/away-title'
import StatusBar from './components/status-bar'
import SmoothScroll from './components/smooth-scroll'
import PageReveal from './components/page-reveal'
import localFont from 'next/font/local'
import { Inter, Reenie_Beanie } from 'next/font/google'

const sans = localFont({
  src: '../public/fonts/figtree-latin.woff2',
  weight: '400 700',
  variable: '--font-sans',
  display: 'swap',
})

// Inter is available to project demos and the typography comparison.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  preload: false
})

const reenieBeanie = Reenie_Beanie({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-reenie-beanie'
})

// One positioning line, everywhere. It matches the home h1 and the Connect
// section rather than offering a third phrasing to anyone reading the preview.
const TITLE = 'Ayushman Bharadwaj — a designer who likes figuring things out'
const DESCRIPTION =
  'A designer who likes figuring things out, drawn to the space between people and technology. I take ideas from research through design to shipping.'

export const metadata = {
  // Absolute base so social/OG images resolve against the live site rather than
  // localhost. `.com` is not pointed yet; the vercel domain is what serves.
  metadataBase: new URL('https://ayushman-bharadwaj.vercel.app'),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    siteName: 'Ayushman Bharadwaj',
    // The work, not the avatar: a card in the site's own palette carrying the
    // one line the whole page is built to deliver.
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Ayushman Bharadwaj, a designer who likes figuring things out.' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og.jpg'],
  },
}

export const viewport = { themeColor: '#121110' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${sans.variable} ${inter.variable} ${reenieBeanie.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply any saved preference before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Without scripts nothing runs the entrance, so show what it reveals. */}
        <noscript><style>{'.magnet-drop{opacity:1!important}'}</style></noscript>
      </head>
      <body className="font-sans overflow-x-hidden">
        <ThemeProvider>
          {/* First in the document, so the nav is the first thing a keyboard reaches. */}
          <Dock />
          <Lamp />
          <AwayTitle />
          <StatusBar />
          <SmoothScroll />
          <PageReveal />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
