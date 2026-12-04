'use client'

import { useEffect, useRef } from 'react'

const MOSAIC_DEFAULTS = { firstPauseMs: 300, laterPauseMs: 625, buildMs: 350, shapeScale: 0.875 }
const PAUSE_RADIUS = 14
const MOTIF_SCROLL_LIMIT = 0.18
const POINTER_LIGHT_RADIUS = 150
const POINTER_LIGHT_IDLE_MS = 1400

/*
 * The lamp's light, laid as a pale mosaic: small square tiles (the size of
 * the squares in the checkered band above Exploration) with a hairline of
 * grout, in shades only just off the wall colour, a few scattered in a second
 * colour like a laid mosaic (kilim mustard and terracotta in light mode). It
 * pools from the top right, where the lamp cord hangs; towards its edge, fewer
 * tiles show (an ordered dither), so it fades out evenly and drifts slowly.
 *
 * As you scroll, the field gathers into the photo window in the headline.
 * The visible area shrinks with a feathered mask from the
 * whole hero down to that window, then fades, and the photos carry on there.
 * Scrolling back up lets the light out again.
 *
 * The area around the headline and intro is kept clear so the text stays easy
 * to read. Reduced Motion: a still field, no drift and no gathering.
 *
 *   target   CSS selector of the window the light gathers into
 *   clear      CSS selector of the text block (used for motif placement)
 *   clearText  CSS selector(s) of the lines of text to keep clear; the
 *              light can then sit in the gaps between them
 */
const CELL = 8 // px per tile: the size of the squares in the checkered band
const GROUT = 1 // px of gap between tiles
const DRIFT = 0.000008 // how fast the light drifts: barely
// 4×4 ordered-dither thresholds (0…1): which squares turn on first.
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]].map((r) => r.map((n) => (n + 0.5) / 16))
const DARK_ACCENT_EVERY = 257
const DARK_ACCENT_TONES = ['transparent', '#1e211d', '#262a24', '#33382f']

/*
 * The first bird forms when the pointer slows down. Rest over the light
 * (or hold a finger still) to discover the other shapes. Some then move:
 * the bird and the butterfly flap and
 * fly off, the paper plane glides, the fish swims, the note floats up, and
 * the chai steams. Move and a resting one
 * melts back into the pattern.
 *
 * Each shape is drawn as text on the tile grid: '#' is the main colour, 'o'
 * the accent, '.' empty. `frames` holds its poses (all the same size), `rest`
 * the pose it forms in, `cycle` + `every` the poses it loops through, and
 * `path(k, t)` where it travels (in tiles) over its exit, k = 0…1. Shapes
 * without a path stay put until the mouse moves; `pulse` gently breathes
 * their brightness.
 */
const SHAPES = {
  bird: {
    frames: {
      up: ['...##........', '....##.......', '.....##..##..', '#.#########o.', '.########....', '.............', '.............'],
      mid: ['.............', '.............', '.........##..', '#.#########o.', '.#########...', '....####.....', '.............'],
      down: ['.............', '.............', '.........##..', '#.#########o.', '.########....', '.....##......', '......##.....'],
    },
    rest: 'mid', cycle: ['up', 'mid', 'down', 'mid'], every: 120,
    path: (k, t) => [k * k * 70 + k * 18, -k * 34 + Math.sin(t / 240) * 1.2],
  },
  butterfly: {
    frames: {
      open: ['.##.......##.', '####.....####', '#o###.#.###o#', '######o######', '.#####o#####.', '..###.o.###..', '.####.o.####.', '.###.....###.', '..#.......#..'],
      shut: ['....#...#....', '....##.##....', '.....#.#.....', '....##o##....', '....##o##....', '.....#o#.....', '....##o##....', '....#...#....', '.............'],
    },
    rest: 'open', cycle: ['open', 'shut'], every: 170,
    path: (k, t) => [-k * 26 + Math.sin(t / 320) * 3, -k * 42],
  },
  plane: {
    frames: {
      a: ['...........##', '........####.', '.....######..', '..########...', '##########...', '..ooo####....', '....oo###....', '......o##....', '.......#.....'],
    },
    rest: 'a', path: (k) => [k * 90, -k * 40 + k * k * 10],
  },
  note: {
    frames: {
      a: ['...######', '...######', '...#....#', '...#....#', '...#....#', '...#....#', '.###..###', '####.####', '####.####', '.##...##.'],
    },
    rest: 'a', path: (k, t) => [Math.sin(t / 300) * 2.5, -k * 36],
  },
  // a fish, tail flicking as it swims off to the right
  fish: {
    frames: {
      a: ['......###......', '....#######....', '#..##########..', '##.#######o#o#.', '##########o####', '##.#######o###.', '#..##########..', '....#######....', '......##.......'],
      b: ['......###......', '....#######....', '...##########..', '.#.#######o#o#.', '##########o####', '.#.#######o###.', '...##########..', '....#######....', '......##.......'],
    },
    rest: 'a', cycle: ['a', 'b'], every: 160,
    path: (k, t) => [k * 72, Math.sin(t / 260) * 1.3],
  },
  // a cutting chai: the small ribbed glass, tea inside, steam curling up
  chai: {
    frames: {
      s1: ['..o....o...', '...o....o..', '..o....o...', '.#########.', '.#ooooooo#.', '.#o#o#o#o#.', '..#ooooo#..', '..#o#o#o#..', '..#ooooo#..', '...#####...'],
      s2: ['...o....o..', '..o....o...', '...o....o..', '.#########.', '.#ooooooo#.', '.#o#o#o#o#.', '..#ooooo#..', '..#o#o#o#..', '..#ooooo#..', '...#####...'],
    },
    rest: 's1', cycle: ['s1', 's2'], every: 300,
  },
}
const MOTIF_NAMES = Object.keys(SHAPES)
const LEAVE_MS = 500 // dissolving back into the light
const FLY_MS = 2600 // a travelling shape's exit before it's gone
const WAKE_MS = 65
const RIPPLE_MS = 750
const RIPPLE_REACH = 112
const RIPPLE_WIDTH = 24

// Small value-noise: smooth random hills in 2D, enough for soft clouds.
function makeNoise(seed = 7) {
  const p = new Uint8Array(512)
  let s = seed
  for (let i = 0; i < 256; i++) { s = (s * 16807) % 2147483647; p[i] = s & 255 }
  for (let i = 0; i < 256; i++) p[i + 256] = p[i]
  const h = (x, y) => p[(p[x & 255] + y) & 511] / 255
  const sm = (t) => t * t * (3 - 2 * t)
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi)
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1)
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
  }
}

export default function PixelGlow({ target, clear, clearText }) {
  const canvas = useRef(null)

  useEffect(() => {
    const cv = canvas.current
    const ctx = cv.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const noise = makeNoise()
    let w = 0, h = 0, dpr = 1, raf = 0, palette = null, clearBox = null
    let textBoxes = [] // the actual lines of text to keep clear (name, intro, link)
    let tide = null // the open space under the name, where light laps in from the left
    let gathered = 0 // 0 at the top of the page, 1 once the light is in the window
    const mouse = { x: -999, y: -999, down: false, lifted: false }
    const light = { x: -999, y: -999, strength: 0, target: 0, movedAt: 0 }
    const pause = { x: -999, y: -999, since: 0 }
    const ripple = { x: 0, y: 0, since: -RIPPLE_MS }
    // The hidden motif: which one, where it sits in pixels, and how visible.
    // phase: off → forming → held (or flying, for the bird) → leaving → off
    const motif = { name: null, cx: 0, cy: 0, phase: 'off', t0: 0, fx: 0, fy: 0, frame: 'mid', count: 0, armed: true, committed: false, formedMs: 0 }
    const easeOut = (t) => 1 - Math.pow(1 - t, 3)
    const smoothstep = (t) => {
      const p = Math.max(0, Math.min(1, t))
      return p * p * (3 - 2 * p)
    }
    const motifCell = (cols, rows) => {
      const preferred = Math.round(CELL * MOSAIC_DEFAULTS.shapeScale)
      const availableHeight = clearBox?.y ?? h
      return Math.max(2, Math.min(preferred, Math.floor(w / (cols + 2)), Math.floor(availableHeight / (rows + 2))))
    }
    let lightB = null // a second set of tones, for palettes that alternate squares
    let darkAccent = null
    let motifTones = ['#d8b678', '#d59a80'] // the motif's two tones, a little stronger

    // Dark mode uses deep amber with occasional muted teal tiles.
    const readPalette = () => {
      const dark = document.documentElement.dataset.theme === 'dark'
      // Kept very close to the wall colour, so it's almost not there.
      lightB = null
      darkAccent = dark ? DARK_ACCENT_TONES : null
      if (dark) {
        palette = ['rgba(0,0,0,0)', '#201a14', '#2a2119', '#3a2c1e']
        motifTones = ['#68503a', '#754a36']
      } else {
        motifTones = ['#d8b678', '#d59a80']
        // Light mode: a kilim weave, mustard and terracotta squares
        // alternating, like the rug in the footer room. Still very pale.
        palette = ['rgba(0,0,0,0)', '#efe3c9', '#ead7b2', '#e2c48d']
        lightB = ['rgba(0,0,0,0)', '#f0dcd1', '#eacbbd', '#dfae99']
      }
    }

    const measure = () => {
      const r = cv.getBoundingClientRect()
      dpr = Math.min(2, window.devicePixelRatio || 1)
      w = r.width; h = r.height
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)
      const c = clear && document.querySelector(clear)
      if (c) {
        const b = c.getBoundingClientRect()
        clearBox = { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height }
      }
      textBoxes = clearText ? [...document.querySelectorAll(clearText)].map((el) => {
        const b = el.getBoundingClientRect()
        return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height }
      }) : []
      // On wide screens light drifts below the headline, to the left of the photo.
      tide = null
      const slot = target && document.querySelector(target)
      const intro = document.querySelector('.hero__intro')
      if (clearBox && slot && intro && w >= 960) {
        const sb = slot.getBoundingClientRect(), ib = intro.getBoundingClientRect()
        const left = clearBox.x, right = sb.left - r.left
        const nb = document.querySelector('.hero-title')?.getBoundingClientRect()
        if (right - left > 160 && nb) tide = { top: nb.bottom - r.top, bottom: ib.bottom - r.top, reach: right - 40 }
      }
      readPalette()
    }

    const draw = (time) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const t = still ? 0 : time * DRIFT
      const cols = Math.ceil(w / CELL), rows = Math.ceil(h / CELL)
      const rippleProgress = Math.max(0, (time - ripple.since) / RIPPLE_MS)
      const rippleRadius = RIPPLE_REACH * easeOut(Math.min(1, rippleProgress))
      const rippleStrength = 1 - smoothstep(rippleProgress)
      const rippleBounds = rippleRadius + RIPPLE_WIDTH
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const px = x * CELL, py = y * CELL
          let sampleX = x, sampleY = y, wave = 0
          if (rippleStrength > 0 && Math.abs(px - ripple.x) < rippleBounds && Math.abs(py - ripple.y) < rippleBounds) {
            const dx = px - ripple.x, dy = py - ripple.y
            const distance = Math.hypot(dx, dy)
            const band = (distance - rippleRadius) / RIPPLE_WIDTH
            wave = (1 - smoothstep(Math.abs(band))) * rippleStrength
            const displacement = wave * (1 - Math.abs(band)) * 1.8 / Math.max(1, distance)
            sampleX -= dx * displacement
            sampleY -= dy * displacement
          }
          // Light pools from the top right (the lamp) and thins out down and left.
          const fx = px / w, fy = py / h
          const pool = Math.max(0, 1 - Math.hypot((1 - fx) * 0.9, fy * 1.25))
          let v = noise(sampleX * 0.045 + t * 40, sampleY * 0.055 - t * 25) * 0.7 + noise(sampleX * 0.12 - t * 60, sampleY * 0.12) * 0.3
          v = v * 0.4 + pool * 0.5 - 0.22 + (1 - fy) * 0.05
          if (light.strength > 0.01) {
            const dx = px + CELL / 2 - light.x
            const dy = py + CELL / 2 - light.y
            v += 0.55 * light.strength * Math.exp(-(dx * dx + dy * dy) / (2 * POINTER_LIGHT_RADIUS ** 2))
          }
          // The faint pool in the open space under the name (wide screens).
          let low = 0, boxDist = Infinity
          if (tide && py > tide.top && py < tide.bottom) {
            // How far the water has come in at this height: a slow swell
            // (about 9 s in and out), a quicker ripple along the edge, and
            // some noise so the front isn't a straight line.
            const s1 = Math.sin(time / 1450), s2 = Math.sin(time / 610 + py * 0.018)
            const front = tide.reach * (0.42 + 0.2 * s1 + 0.05 * s2) + (noise(py * 0.03, time * 0.00012) - 0.5) * 70
            if (px < front) {
              const depth = 1 - px / front // 1 at the page edge, 0 at the front
              const band = Math.sin(Math.PI * (py - tide.top) / (tide.bottom - tide.top)) // soft at top and bottom
              low = 0.24 * depth * depth * band * (1 - gathered)
            }
          }
          // Keep a soft clearing around the text: around each line of it when
          // known, else around the whole block.
          const boxes = textBoxes.length ? textBoxes : clearBox ? [clearBox] : []
          if (boxes.length) {
            let d = Infinity
            for (const bx of boxes) {
              const dx = Math.max(bx.x - 24 - px, 0, px - (bx.x + bx.w + 24))
              const dy = Math.max(bx.y - 24 - py, 0, py - (bx.y + bx.h + 24))
              d = Math.min(d, Math.hypot(dx, dy))
            }
            boxDist = d
            // The clearing fills in as the light gathers, so the window it
            // shrinks into (which sits in the text) isn't empty.
            v *= Math.min(1, d / 90) * (1 - gathered) + gathered
          }
          // Fade out softly towards the bottom of the hero, instead of stopping.
          v *= Math.min(1, (1 - fy) / 0.45) * (1 - gathered) + gathered
          if (low) v = Math.max(v, low * (boxes.length ? Math.min(1, boxDist / 60) : 1))
          v += 0.12 * gathered * (1 - gathered)
          // Mosaic tiles: every square is a small tile with a hairline of
          // grout around it. How many tiles show depends on how strong the
          // light is (an ordered threshold, so the edge breaks up evenly).
          const bayer = BAYER[y & 3][x & 3]
          // Below a small floor nothing shows, so no stray tiles far away.
          // Just above its threshold a tile is only partly there, so as the
          // light moves, tiles fade in and out instead of popping.
          const over = (v - 0.1) * 1.3 - bayer
          if (over <= 0) continue
          ctx.globalAlpha = smoothstep(over / 0.18) * (1 - wave * 0.35)
          // Keep accent tiles at fixed positions as the light moves.
          const pick = ((x * 73856093) ^ (y * 19349663)) >>> 0
          let tones = palette
          if (darkAccent && pick % DARK_ACCENT_EVERY === 0) tones = darkAccent
          else if (lightB && pick % 5 === 0) tones = lightB
          ctx.fillStyle = tones[v > 0.85 ? 3 : v > 0.55 ? 2 : 1]
          ctx.fillRect(px + GROUT, py + GROUT, CELL - GROUT, CELL - GROUT)
        }
      }
      ctx.globalAlpha = 1
      // Pull tiles into the silhouette along one current. On exit, run the
      // same motion back from the point each tile actually reached.
      if (motif.phase !== 'off') {
        const shape = SHAPES[motif.name]
        const rows2 = shape.frames[motif.frame] || shape.frames[shape.rest]
        const mw = rows2[0].length, mh = rows2.length
        const cell = motifCell(mw, mh)
        const ox = motif.fx - mw * cell / 2
        const oy = motif.fy - mh * cell / 2
        const el = time - motif.t0
        const buildMs = MOSAIC_DEFAULTS.buildMs
        const tileMs = buildMs * 0.65
        const maxD = Math.hypot(mw / 2, mh / 2)
        const formation = motif.phase === 'forming' ? el : motif.phase === 'leaving'
          ? motif.formedMs * (1 - smoothstep(el / LEAVE_MS))
          : buildMs
        let flyFade = 1
        let wakeX = 0, wakeY = 0
        if (motif.phase === 'flying') {
          flyFade = 1 - smoothstep((el / FLY_MS - 0.62) / 0.38)
          const past = Math.max(0, el - WAKE_MS)
          const [dx, dy] = shape.path(past / FLY_MS, past)
          wakeX = motif.cx + dx * CELL - motif.fx
          wakeY = motif.cy + dy * CELL - motif.fy
        }
        const hasWake = Math.hypot(wakeX, wakeY) > 1
        rows2.forEach((row, j) => {
          for (let i = 0; i < row.length; i++) {
            if (row[i] === '.') continue
            const x = i - (mw - 1) / 2
            const y = j - (mh - 1) / 2
            const delay = Math.hypot(x, y) / maxD * (buildMs - tileMs)
            const p = easeOut(Math.max(0, Math.min(1, (formation - delay) / tileMs)))
            if (p <= 0.01) continue
            const drift = 1 - p
            const tx = ox + (i + (x * 0.22 - y * 0.55 - 1.4) * drift) * cell + GROUT
            const ty = oy + (j + (y * 0.22 + x * 0.55 + 0.8) * drift) * cell + GROUT
            const size = (cell - GROUT) * (1 + 0.26 * Math.sin(p * Math.PI))
            ctx.fillStyle = row[i] === 'o' ? motifTones[1] : motifTones[0]
            // A short wake on the trailing outline softens flight without
            // leaving a second silhouette behind the bird.
            const neighbor = row[i + (wakeX <= 0 ? -1 : 1)]
            if (hasWake && (neighbor === '.' || neighbor === undefined)) {
              ctx.globalAlpha = 0.24 * flyFade
              ctx.beginPath()
              ctx.moveTo(tx + size / 2, ty + size / 2)
              ctx.lineTo(tx + size / 2 + wakeX, ty + size / 2 + wakeY)
              ctx.lineCap = 'round'
              ctx.lineWidth = size * 0.68
              ctx.strokeStyle = ctx.fillStyle
              ctx.stroke()
            }
            ctx.globalAlpha = 0.9 * p * flyFade
            if (typeof ctx.roundRect === 'function') {
              ctx.beginPath()
              ctx.roundRect(tx, ty, size, size, Math.min(size * 0.35, 0.5 + 2 * drift))
              ctx.fill()
            } else {
              ctx.fillRect(tx, ty, size, size)
            }
          }
        })
        ctx.globalAlpha = 1
      }
    }

    // Feather the field as it gathers around the photo, then fade it out.
    const gather = () => {
      const tg = target && document.querySelector(target)
      if (!tg || still) return
      const range = window.innerHeight * 0.55
      const p = Math.max(0, Math.min(1, window.scrollY / range))
      const e = smoothstep(p)
      gathered = e
      cv.style.opacity = String(1 - smoothstep((p - 0.3) / 0.7))
      if (p === 0 || p === 1) {
        cv.style.maskImage = 'none'
        return
      }
      const c = cv.getBoundingClientRect(), s = tg.getBoundingClientRect()
      const x = w / 2 * (1 - e) + (s.left - c.left + s.width / 2) * e
      const y = h / 2 * (1 - e) + (s.top - c.top + s.height / 2) * e
      const rx = w * 1.25 * (1 - e) + s.width * e
      const ry = h * 1.25 * (1 - e) + s.height * e
      cv.style.maskImage = `radial-gradient(ellipse ${rx}px ${ry}px at ${x}px ${y}px, black 60%, rgb(0 0 0 / .45) 80%, transparent 100%)`
    }

    const startMotif = (name, time, x, y, committed) => {
      const shape = SHAPES[name]
      const rows = shape.frames[shape.rest]
      const cell = motifCell(rows[0].length, rows.length)
      const insetX = (rows[0].length / 2 + 1) * cell
      const insetY = (rows.length / 2 + 1) * cell
      motif.fx = motif.cx = Math.max(insetX, Math.min(w - insetX, x))
      motif.fy = motif.cy = Math.max(insetY, Math.min((clearBox?.y ?? h) - insetY, y))
      ripple.x = motif.cx
      ripple.y = motif.cy
      ripple.since = time
      motif.name = name
      motif.frame = shape.rest
      motif.phase = 'forming'
      motif.t0 = time
      motif.committed = committed
      motif.armed = false
      motif.count++
    }

    let last = 0
    const loop = (time) => {
      const wasActive = motif.phase !== 'off'
      light.x += (mouse.x - light.x) * 0.12
      light.y += (mouse.y - light.y) * 0.12
      if (!mouse.down && time - light.movedAt > POINTER_LIGHT_IDLE_MS) light.target = 0
      light.strength += (light.target - light.strength) * 0.06
      // Allow a little trackpad or touch drift while waiting for a reveal.
      const overText = textBoxes.some((box) =>
        mouse.x > box.x - 12 && mouse.x < box.x + box.w + 12 &&
        mouse.y > box.y - 12 && mouse.y < box.y + box.h + 12
      )
      const firstBird = motif.count === 0 && !mouse.down
      const pauseMs = firstBird ? MOSAIC_DEFAULTS.firstPauseMs : MOSAIC_DEFAULTS.laterPauseMs
      const rest = time - pause.since >= pauseMs && !overText && gathered < MOTIF_SCROLL_LIMIT && !mouse.lifted &&
        mouse.y >= 0 && mouse.y <= h * 0.7 && mouse.x >= 0 && mouse.x <= w
      // After one motif, the mouse has to move before the next can appear.
      if (rest && motif.phase === 'off' && motif.armed) {
        let next = motif.count === 0 ? 'bird' : motif.name
        while (motif.count > 0 && next === motif.name) next = MOTIF_NAMES[Math.floor(Math.random() * MOTIF_NAMES.length)]
        startMotif(next, time, mouse.x, mouse.y, firstBird)
      }
      if (motif.phase === 'forming' && time - motif.t0 >= MOSAIC_DEFAULTS.buildMs) {
        motif.phase = SHAPES[motif.name].path ? 'flying' : 'held'; motif.t0 = time
      }
      const canLeave = motif.phase === 'held' || (motif.phase === 'forming' && !motif.committed)
      if (canLeave && !rest) {
        motif.formedMs = motif.phase === 'forming' ? time - motif.t0 : MOSAIC_DEFAULTS.buildMs
        motif.phase = 'leaving'
        motif.t0 = time
      }
      const since = time - motif.t0
      if (motif.phase === 'leaving' && since > LEAVE_MS) motif.phase = 'off'
      // Loop through the shape's poses (wings, steam) once it has formed.
      const sh = motif.name && SHAPES[motif.name]
      if (sh && sh.cycle && (motif.phase === 'flying' || motif.phase === 'held')) {
        motif.frame = sh.cycle[Math.floor(since / sh.every) % sh.cycle.length]
      }
      if (motif.phase === 'flying') {
        // Keep the flight continuous between the tile poses.
        const k = since / FLY_MS
        const [dx, dy] = sh.path(k, since)
        motif.fx = motif.cx + dx * CELL
        motif.fy = motif.cy + dy * CELL
        if (since > FLY_MS || motif.fx > w + 140 || motif.fx < -140 || motif.fy < -100) {
          motif.phase = 'off'; motif.t0 = time
        }
      }
      // Draw active motifs and the tide at about 30 fps, and the slow drift
      // at about 6 fps. Skip drawing while off screen or in a hidden tab.
      const busy = light.strength > 0.01 || light.target > 0 || motif.phase !== 'off' || time - ripple.since < RIPPLE_MS || (tide && gathered < 0.05)
      const finished = wasActive && motif.phase === 'off'
      if (visible && gathered < 1 && !document.hidden && (finished || time - last > (busy ? 33 : 160))) { draw(time); last = time }
      raf = requestAnimationFrame(loop)
    }
    // Rest the pointer or press and hold to reveal a motif. Touch scrolling
    // takes over as usual because these listeners are passive.
    const onPointer = (e) => {
      if (e.pointerType !== 'mouse' && !mouse.down) return
      const r = cv.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      mouse.x = x; mouse.y = y
      if (light.strength < 0.02) {
        light.x = x
        light.y = y
      }
      light.movedAt = performance.now()
      light.target = x >= 0 && x <= r.width && y >= 0 && y <= r.height ? 1 : 0
      const onControl = e.target instanceof Element && e.target.closest('a, button, input')
      if (mouse.lifted || Math.hypot(x - pause.x, y - pause.y) > PAUSE_RADIUS) {
        pause.x = x; pause.y = y; pause.since = light.movedAt
      }
      mouse.lifted = Boolean(onControl)
      motif.armed = true
    }
    const onDown = (e) => {
      if (e.pointerType === 'mouse') return
      mouse.down = true
      mouse.lifted = true
      light.strength = 0
      onPointer(e)
    }
    const onUp = (e) => {
      if (e.pointerType === 'mouse') return
      mouse.down = false; mouse.lifted = true
      light.target = 0
    }
    if (!still) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      window.addEventListener('pointerdown', onDown, { passive: true })
      window.addEventListener('pointerup', onUp, { passive: true })
      window.addEventListener('pointercancel', onUp, { passive: true })
    }
    // Only draw while the light is on screen.
    let visible = true
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
    io.observe(cv)

    measure()
    draw(0)
    gather()
    if (!still) raf = requestAnimationFrame(loop)
    const ro = new ResizeObserver(() => { measure(); draw(performance.now()); gather() })
    ro.observe(cv)
    const onScroll = () => gather()
    window.addEventListener('scroll', onScroll, { passive: true })
    // Re-colour when the lamp switches the theme.
    const mo = new MutationObserver(() => { readPalette(); draw(performance.now()) })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    // Fonts and the photo window settle after first paint; re-measure then.
    const settle = setTimeout(() => { measure(); draw(performance.now()); gather() }, 600)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); clearTimeout(settle)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      io.disconnect()
    }
  }, [target, clear, clearText])

  return <canvas ref={canvas} className="pixel-glow" aria-hidden="true" />
}
