import Link from 'next/link'

export default function ListeningCorner() {
  return (
    <footer className="lc" id="footer">
      <div className="lc__links">
        <a className="lc__email" href="mailto:ayushman15899@gmail.com">Email me <span aria-hidden="true">↗</span></a>
        <nav className="lc__nav" aria-label="Social profiles">
          <a href="https://www.linkedin.com/in/ayushman-bharadwaj-660759289/">LinkedIn</a>
          <a href="https://x.com/AyushmanBharad">X</a>
          <a href="https://github.com/Ayushman158">GitHub</a>
        </nav>
        <nav className="lc__nav" aria-label="Footer navigation">
          <Link href="/">Index</Link>
          <Link href="/#craft">Playground</Link>
          <Link href="/about">About</Link>
          <a href="/Ayushman_Bharadwaj_Resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</a>
        </nav>
      </div>

      <div className="lc__meta">
        <small>© {new Date().getFullYear()} Ayushman Bharadwaj</small>
        <span className="lc__thanks">thanks for rolling by</span>
        <a href="#">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  )
}
