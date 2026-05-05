import { useEffect, useRef } from 'react'

/**
 * Ring-particle animation inspired by Google Antigravity.
 * Re-implements the CSS Houdini PaintWorklet "ring-particles"
 * as a React Canvas 2D component for cross-browser support.
 *
 * Tuned configuration:
 *   ring-radius: 120↔200 (breathing)
 *   ring-thickness: 400
 *   particle-count: 60 per ring × 20 rows = 1200 total
 *   particle-size: 1.5
 *   particle-color: #4338ca (indigo-700)
 */

// ── Seeded PRNG (same as the worklet uses) ─────────────────────
function createPRNG(seed) {
  let s = seed | 0
  return () => {
    s = (1831565813 + (s | 0)) | 0
    let a = Math.imul(s ^ (s >>> 15), 1 | s)
    a = (a + Math.imul(a ^ (a >>> 7), 61 | a)) ^ a
    return ((a ^ (a >>> 14)) >>> 0) / 4294967296
  }
}

function hash(v) {
  let a = 43758.5453123 * Math.sin(v)
  return a - Math.floor(a)
}

// ── Bezier easing helpers (matching worklet) ───────────────────
function getBezierValue(t, a, r, e, n) {
  const i = 1 - t
  const s = t * t
  const o = i * i
  return o * i * a + 3 * o * t * r + 3 * i * s * e + s * t * n
}

function solveBezierX(t, a, r) {
  let e = t
  for (let n = 0; n < 8; n++) {
    const val = getBezierValue(e, 0, a, r, 1)
    const deriv = (getBezierValue(e + 0.001, 0, a, r, 1) - val) / 0.001
    if (deriv === 0) break
    e -= (val - t) / deriv
  }
  return Math.max(0, Math.min(1, e))
}

// ease-in easing curve: [0.42, 0, 1, 1]
const EASE_X1 = 0.42
const EASE_Y1 = 0
const EASE_X2 = 1
const EASE_Y2 = 1

// ── Configuration ──────────────────────────────────────────────
const RING_RADIUS_MIN = 120
const RING_RADIUS_MAX = 200
const RING_THICKNESS = 600
const PARTICLE_COUNT = 140    // per ring row
const PARTICLE_ROWS = 45
const PARTICLE_SIZE = 1.5
const DASH_LENGTH = 3.5      // Elongate particles like the screenshot
const PARTICLE_COLOR = '#749BFF' // Vibrant periwinkle blue
const MIN_ALPHA = 0.15
const MAX_ALPHA = 0.9
const SEED = 200
const MOUSE_EASE = 0.04      // Smooth follow (~1.5s feel at 60fps)
const RING_CYCLE = 6          // 6s breathing cycle
const RIPPLE_CYCLE = 6        // 6s ripple cycle
const MAX_DPR = 1.5           // Cap pixel ratio for performance

export default function ParticleBackground() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext('2d')

    // ── Derive random constants from seed (matching worklet) ────
    const rng = createPRNG(SEED)
    const randomInt = (min, max) => Math.floor(rng() * (max - min + 1)) + min
    const randomFloat = (min, max) => min + rng() * (max - min)

    const waveFreqM = randomInt(2, 8)       // Primary wave frequency
    const waveFreqI = randomInt(1, 2)       // Tick multiplier
    const dirS = hash(SEED + 10) > 0.5 ? 1 : -1
    const waveFreqZ = randomInt(2, 9)       // Secondary wave frequency
    const dirX = -dirS
    const rowPhase = randomFloat(0.2, 0.8)  // Row-dependent phase
    const waveAmp = randomInt(8, 20)        // Wave amplitude in px

    // ── Mouse state ────────────────────────────────────────────
    const mouse = { x: 50, y: 50, targetX: 50, targetY: 50 }

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      mouse.targetX = ((e.clientX - rect.left) / rect.width) * 100
      mouse.targetY = ((e.clientY - rect.top) / rect.height) * 100
    }
    window.addEventListener('mousemove', onMouseMove)

    // ── Resize ─────────────────────────────────────────────────
    let dpr = Math.min(window.devicePixelRatio, MAX_DPR)
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, MAX_DPR)
      const w = container.clientWidth
      const h = container.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
    }
    resize()
    window.addEventListener('resize', resize)

    // ── Animation loop ─────────────────────────────────────────
    let animId = null
    let time = 0

    const draw = () => {
      animId = requestAnimationFrame(draw)
      time += 1 / 60

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * MOUSE_EASE
      mouse.y += (mouse.targetY - mouse.y) * MOUSE_EASE

      const w = container.clientWidth
      const h = container.clientHeight

      // Reset transform to reliably clear the entire physical canvas
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      // Apply scale for DPR
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Ring center in CSS pixels
      const cx = (mouse.x / 100) * w
      const cy = (mouse.y / 100) * h

      // Breathing ring radius (oscillates 150 ↔ 250 over 6s)
      const ringRadius = (RING_RADIUS_MIN + RING_RADIUS_MAX) / 2 +
        Math.sin(time * Math.PI * 2 / RING_CYCLE) *
        (RING_RADIUS_MAX - RING_RADIUS_MIN) / 2

      // Ripple tick (0→2π over 6s)
      const tick = ((time % RIPPLE_CYCLE) / RIPPLE_CYCLE) * Math.PI * 2

      // Half thickness for edge-fade
      const halfThickness = RING_THICKNESS / 2
      const totalExtent = ringRadius + RING_THICKNESS

      ctx.fillStyle = PARTICLE_COLOR

      for (let row = 0; row < PARTICLE_ROWS; row++) {
        // Row radius: evenly spread across ring thickness
        const baseR = ringRadius + (PARTICLE_ROWS > 1
          ? (row / (PARTICLE_ROWS - 1)) * RING_THICKNESS
          : 0)

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          // Base angle for this particle
          const angle = (i / PARTICLE_COUNT) * Math.PI * 2

          // ── Wave distortion (exact worklet formula) ──────
          const wave =
            Math.sin(angle * waveFreqM + tick * waveFreqI * dirS) +
            Math.sin(angle * waveFreqZ + 1 * tick * dirX) +
            Math.sin(row * rowPhase + tick)

          // ── Alpha from wave ──────────────────────────────
          let normalizedWave = (wave + 3) / 6       // Map [-3,3] → [0,1]
          normalizedWave = Math.pow(Math.max(0, normalizedWave), 1.5)
          let alpha = MIN_ALPHA + normalizedWave * (MAX_ALPHA - MIN_ALPHA)

          // ── Radius with wave offset ──────────────────────
          const r = baseR + wave * waveAmp

          // ── Position ─────────────────────────────────────
          const px = cx + Math.cos(angle) * r
          const py = cy + Math.sin(angle) * r

          // ── Edge fade (bezier-eased) ─────────────────────
          let edgeFade = Math.min(r - ringRadius, totalExtent - r) / halfThickness
          edgeFade = Math.max(0, Math.min(1, edgeFade))
          const bezierT = solveBezierX(edgeFade, EASE_X1, EASE_X2)
          alpha *= getBezierValue(bezierT, 0, EASE_Y1, EASE_Y2, 1)

          // Clamp
          alpha = Math.max(0, Math.min(1, alpha))

          // Skip nearly invisible or off-screen particles
          if (alpha < 0.01) continue
          if (px < -20 || px > w + 20 || py < -20 || py > h + 20) continue

          ctx.globalAlpha = alpha
          ctx.save()
          ctx.translate(px, py)
          // Rotate to align tangentially to the ring
          ctx.rotate(angle + Math.PI / 2)
          ctx.beginPath()
          if (ctx.roundRect) {
            ctx.roundRect(-DASH_LENGTH / 2, -PARTICLE_SIZE / 2, DASH_LENGTH, PARTICLE_SIZE, PARTICLE_SIZE / 2)
          } else {
            ctx.rect(-DASH_LENGTH / 2, -PARTICLE_SIZE / 2, DASH_LENGTH, PARTICLE_SIZE)
          }
          ctx.fill()
          ctx.restore()
        }
      }

      ctx.globalAlpha = 1
    }

    draw()

    // ── Cleanup ────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 overflow-hidden"
      style={{ pointerEvents: 'auto' }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  )
}
