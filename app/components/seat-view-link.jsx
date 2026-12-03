'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useReducedMotion } from 'motion/react'
import { Media, PIECES } from './pinboard'

const seatView = PIECES.find((piece) => piece.title === 'Seat View')
const PREVIEW_WIDTH = 304
const EDGE = 12
const OFFSET = 16

export default function SeatViewLink() {
  const layer = useRef(null)
  const [position, setPosition] = useState(null)
  const [visible, setVisible] = useState(false)
  const reducedMotion = useReducedMotion()

  const move = (clientX, clientY) => {
    const width = Math.min(PREVIEW_WIDTH, document.documentElement.clientWidth - 2 * EDGE)
    const height = width * 3 / 4
    const x = Math.max(EDGE, Math.min(clientX - width / 2, document.documentElement.clientWidth - width - EDGE))
    const below = clientY + OFFSET
    const y = below + height + EDGE <= window.innerHeight ? below : Math.max(EDGE, clientY - height - OFFSET)
    const transform = `translate3d(${x}px, ${y}px, 0)`

    if (layer.current) layer.current.style.transform = transform
    else setPosition(transform)
  }

  useEffect(() => {
    if (!visible) return
    const dismiss = () => setVisible(false)
    const onKeyDown = (event) => { if (event.key === 'Escape') dismiss() }
    window.addEventListener('scroll', dismiss, { passive: true })
    window.addEventListener('blur', dismiss)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('scroll', dismiss)
      window.removeEventListener('blur', dismiss)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [visible])

  return (
    <>
      <a href={seatView.href} target="_blank" rel="noopener noreferrer" className="prose-link"
        onPointerEnter={(event) => {
          if (event.pointerType !== 'mouse') return
          move(event.clientX, event.clientY)
          setVisible(true)
        }}
        onPointerMove={(event) => {
          if (visible && event.pointerType === 'mouse') move(event.clientX, event.clientY)
        }}
        onPointerLeave={() => setVisible(false)}
        onFocus={(event) => {
          if (!event.currentTarget.matches(':focus-visible')) return
          const bounds = event.currentTarget.getBoundingClientRect()
          move(bounds.left + bounds.width / 2, bounds.bottom)
          setVisible(true)
        }}
        onBlur={() => setVisible(false)}>
        Try Seat View <span aria-hidden="true">↗</span>
      </a>
      {position && createPortal(
        <div ref={layer} className="seat-view-preview" aria-hidden="true" style={{ transform: position }}
          data-visible={visible || undefined}>
          <Media piece={seatView} play={visible && reducedMotion === false} />
        </div>,
        document.body
      )}
    </>
  )
}
