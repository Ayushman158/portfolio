'use client'

import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react'
import styles from './mockups.module.css'

const MockupContext = createContext(null)

export function MockupViewer({ children }) {
  const dialog = useRef(null)
  const [mockup, setMockup] = useState(null)

  useLayoutEffect(() => {
    if (mockup && !dialog.current.open) {
      dialog.current.showModal()
      dialog.current.scrollTop = 0
    }
  }, [mockup])

  return (
    <MockupContext.Provider value={setMockup}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="commitment-mockup-title"
        className={styles.viewer}
        data-kind={mockup?.kind}
        data-lenis-prevent=""
        onClose={() => setMockup(null)}
        onClick={event => {
          if (event.target === event.currentTarget) {
            const bounds = event.currentTarget.getBoundingClientRect()
            if (
              event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom
            ) {
              dialog.current.close()
            }
          }
        }}
      >
        <div className={styles.viewerBar}>
          <h2 id="commitment-mockup-title">{mockup?.title}</h2>
          <div className={styles.viewerActions}>
            {mockup && <a href={mockup.src} target="_blank" rel="noopener noreferrer" className="prose-link">Open image</a>}
            <button type="button" autoFocus onClick={() => dialog.current.close()}>Close</button>
          </div>
        </div>
        {mockup && (
          <img
            className={styles.viewerImage}
            data-kind={mockup.kind}
            src={mockup.src}
            alt={mockup.alt}
            width={mockup.width}
            height={mockup.height}
          />
        )}
      </dialog>
    </MockupContext.Provider>
  )
}

export function Mockup({
  file, alt, caption, title = caption, width, height, kind = 'desktop',
  className = '',
}) {
  const open = useContext(MockupContext)
  const src = '/client-commitment/' + file + '.webp'

  return (
    <figure className={styles.figure + ' ' + className}>
      {kind === 'study' && <figcaption className={styles.caption}>{caption}</figcaption>}
      <button
        type="button"
        className={styles.frame + ' ' + styles[kind]}
        aria-label={'Enlarge ' + title}
        aria-haspopup="dialog"
        title="Enlarge mockup"
        onClick={() => open({ src, alt, title, width, height, kind })}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
        />
        <span className={styles.inspect} aria-hidden="true">
          <i className="ph ph-arrow-up-right" />
        </span>
      </button>
      {caption && kind !== 'study' && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  )
}
