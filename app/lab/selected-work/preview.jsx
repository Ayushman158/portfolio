'use client'

import { useState } from 'react'
import Link from 'next/link'
import SelectedWork from '../../components/shipped'
import styles from './preview.module.css'

const LAYOUTS = [
  { id: 'editorial', name: 'Editorial', description: 'Side-by-side images and stories for easier scanning.' },
  { id: 'gallery', name: 'Gallery', description: 'Full-width artwork with a short caption for each project.' },
  { id: 'feature', name: 'Feature grid', description: 'Signal leads, with Kizuku and Hoychoy side by side.' },
]

export default function SelectedWorkPreview() {
  const [layout, setLayout] = useState(LAYOUTS[2])

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/#work" className="prose-link">← Back to the portfolio</Link>
        <h1 className="type-title">Selected work</h1>
        <div className={styles.controls}>
          <fieldset className={styles.picker} aria-describedby="layout-description">
            <legend>Compare layouts</legend>
            <div className={styles.options}>
              {LAYOUTS.map((option) => (
                <label key={option.id}>
                  <input
                    type="radio"
                    name="work-layout"
                    value={option.id}
                    checked={layout.id === option.id}
                    onChange={() => setLayout(option)}
                  />
                  <span>{option.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p id="layout-description" className={styles.description}>{layout.description}</p>
        </div>
      </header>
      <SelectedWork layout={layout.id} />
    </main>
  )
}
