import AgentationToolbar from './components/agentation-toolbar'
import './globals.css'
import './phosphor.css'
import { ThemeProvider, themeInitScript, Lamp } from './components/theme'
import Dock from './components/dock'
import AwayTitle from './components/away-title'
import StatusBar from './components/status-bar'
import SmoothScroll from './components/smooth-scroll'
import PageReveal from './components/page-reveal'

const TITLE = 'Ayushman Bharadwaj — Interaction Design Portfolio'
const DESCRIPTION = 'Designing experiences with care and a little delight. Selected work includes Signal, a Delhi Metro wayfinding study, and Trellis, a shared plan for creative projects.'
const SHARE_IMAGE = { url: '/portfolio-share.jpg', width: 1200, height: 630, alt: 'Ayushman Bharadwaj’s portfolio. Designing experiences with care and a little delight, with previews of Signal and Trellis.' }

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
    images: [SHARE_IMAGE],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
}

export const viewport = { themeColor: '#121110' }

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      style={{ backgroundColor: 'var(--ground, #121110)' }}
      suppressHydrationWarning
    >
      <head>
        {/* Apply any saved preference before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="stylesheet" href="/fonts/site-type.css" />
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
          {process.env.NODE_ENV === 'development' && <AgentationToolbar />}
        </ThemeProvider>
      </body>
    </html>
  )
}
