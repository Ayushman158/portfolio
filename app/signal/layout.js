const TITLE = 'Signal — Finding the right platform on the Delhi Metro'
const DESCRIPTION = 'A wayfinding case study at Kashmere Gate. First-attempt platform accuracy rose from 45% to 80% in a phone study of the first sign redesign with 84 commuters.'
const SHARE_IMAGE = { url: '/signal/og.jpg', width: 1200, height: 630, alt: 'The proposed Delhi Metro fork sign above the Kashmere Gate concourse.' }

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/signal',
    siteName: 'Ayushman Bharadwaj',
    type: 'website',
    images: [SHARE_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
}

export default function SignalLayout({ children }) {
  return children;
}
