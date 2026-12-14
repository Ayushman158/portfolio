export const metadata = {
  title: 'Finding the right platform on the Delhi Metro',
  description: 'A Delhi Metro wayfinding case study about choosing the right platform at Kashmere Gate.',
  openGraph: { images: [{ url: '/signal/og.jpg', width: 1200, height: 630, alt: 'Concept image: a black metro sign hanging still above a blurred crowd' }] },
  twitter: { card: 'summary_large_image', images: ['/signal/og.jpg'] },
};

export default function SignalLayout({ children }) {
  return children;
}
