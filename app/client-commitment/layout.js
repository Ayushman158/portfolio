import { MockupViewer } from './mockups';

const TITLE = 'Trellis — Keeping creative projects moving'
const DESCRIPTION = 'A shared plan that shows clients what’s due and studios what might move, with files, approvals and deadlines in one place.'
const SHARE_IMAGE = { url: '/client-commitment/share.jpg', width: 1200, height: 630, alt: 'Trellis studio dashboard beside two client screens showing the project plan.' }

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/client-commitment',
    siteName: 'Ayushman Bharadwaj',
    type: 'website',
    images: [SHARE_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
}

export default function ClientCommitmentLayout({ children }) {
  return <MockupViewer>{children}</MockupViewer>;
}
