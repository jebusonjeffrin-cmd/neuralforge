'use client'

import { useEffect, useRef } from 'react'
import { clamp, lerp } from '@/lib/utils'

// Generate Poisson disk sampled particle positions that form "NF" letterform density
// For production, pre-compute with opentype.js. Here we create a mathematically
// defined distribution that is denser along the letter outlines.
function generateParticles(width: number, height: number, count = 600): Float32Array {
  // Particle data layout: [x, y, vx, vy, restX, restY, opacity, ...] per particle = 7 floats
  const data = new Float32Array(count * 7)

  // Letter "N" bounding box: left 15% to 40% of width, "F" 55% to 75%
  // We'll create a density map biased toward these letterform outlines
  const rand = mulberry32(42) // seeded random for reproducibility

  for (let i = 0; i < count; i++) {
    let x: number, y: number

    // 60% of particles form the letterforms, 40% are scattered background
    const inLetter = rand() < 0.60

    if (inLetter) {
      // Randomly pick N or F
      const letter = rand() < 0.45 ? 'N' : 'F'
      ;({ x, y } = sampleLetterPoint(letter, width, height, rand))
    } else {
      // Background scatter (Poisson-ish via jittered grid)
      x = (rand() * 0.9 + 0.05) * width
      y = (rand() * 0.8 + 0.10) * height
    }

    const base = i * 7
    data[base + 0] = x        // current x
    data[base + 1] = y        // current y
    data[base + 2] = 0        // vx
    data[base + 3] = 0        // vy
    data[base + 4] = x        // rest x
    data[base + 5] = y        // rest y
    data[base + 6] = 0.08     // opacity
  }

  return data
}

// Sample a point on or near the outline of letter N or F
function sampleLetterPoint(
  letter: 'N' | 'F',
  w: number,
  h: number,
  rand: () => number
): { x: number; y: number } {
  const yTop = h * 0.15
  const yBot = h * 0.85
  const yH = yBot - yTop

  if (letter === 'N') {
    // N occupies x: 5%–42%
    const x0 = w * 0.05
    const x1 = w * 0.42
    const xW = x1 - x0
    const stroke = xW * 0.18 // stroke width relative

    // Pick one of 4 strokes: left vertical, right vertical, diagonal (2 segments)
    const part = rand()
    if (part < 0.3) {
      // Left vertical
      return { x: x0 + rand() * stroke, y: yTop + rand() * yH }
    } else if (part < 0.6) {
      // Right vertical
      return { x: x1 - rand() * stroke, y: yTop + rand() * yH }
    } else {
      // Diagonal (top-left to bottom-right)
      const t = rand()
      const cx = x0 + t * (xW - stroke)
      const cy = yTop + t * yH
      return {
        x: cx + rand() * stroke - stroke / 2,
        y: cy + (rand() - 0.5) * stroke * 0.5,
      }
    }
  } else {
    // F occupies x: 55%–80%
    const x0 = w * 0.55
    const x1 = w * 0.80
    const xW = x1 - x0
    const stroke = xW * 0.18

    const part = rand()
    if (part < 0.35) {
      // Left vertical
      return { x: x0 + rand() * stroke, y: yTop + rand() * yH }
    } else if (part < 0.60) {
      // Top horizontal bar
      return { x: x0 + rand() * xW, y: yTop + rand() * stroke }
    } else {
      // Mid horizontal bar (slightly below center)
      const midY = yTop + yH * 0.48
      return { x: x0 + rand() * (xW * 0.75), y: midY + rand() * stroke }
    }
  }
}

// Seeded PRNG (Mulberry32)
function mulberry32(seed: number) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

interface Particle {
  x: number; y: number; vx: number; vy: number
  restX: number; restY: number; opacity: number
}

export default function LatentField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: -1000, y: -1000 })
  const mouseVel = useRef({ x: 0, y: 0 })
  const lastMouse = useRef({ x: -1000, y: -1000 })
  const stationaryTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const returning = useRef(false)
  const particles = useRef<Particle[]>([])
  const rafId = useRef<number>(0)
  const isTouch = useRef(false)

  useEffect(() => {
    isTouch.current = window.matchMedia('(hover: none)').matches

    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    function resize() {
      const rect = canvas.getBoundingClientRect()
      canvas.width  = rect.width  * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      // Re-initialize particles on resize
      initParticles()
    }

    function initParticles() {
      const rect = canvas.getBoundingClientRect()
      const rw = rect.width, rh = rect.height
      const raw = generateParticles(rw, rh, isTouch.current ? 300 : 600)
      particles.current = []
      const count = raw.length / 7
      for (let i = 0; i < count; i++) {
        const b = i * 7
        particles.current.push({
          x: raw[b], y: raw[b+1], vx: raw[b+2], vy: raw[b+3],
          restX: raw[b+4], restY: raw[b+5], opacity: raw[b+6],
        })
      }
    }

    function onMouseMove(e: MouseEvent) {
      const rect = canvas.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      mouse.current = { x: mx, y: my }

      // velocity
      mouseVel.current = {
        x: mx - lastMouse.current.x,
        y: my - lastMouse.current.y,
      }
      lastMouse.current = { x: mx, y: my }

      returning.current = false

      if (stationaryTimer.current) clearTimeout(stationaryTimer.current)
      stationaryTimer.current = setTimeout(() => {
        returning.current = true
      }, 2000)
    }

    function draw() {
      const rect = canvas.getBoundingClientRect()
      const rw = rect.width, rh = rect.height

      ctx.clearRect(0, 0, rw, rh)

      const mx = mouse.current.x
      const my = mouse.current.y
      const speed = Math.sqrt(mouseVel.current.x ** 2 + mouseVel.current.y ** 2)

      for (const p of particles.current) {
        const dx = mx - p.x
        const dy = my - p.y
        const d = Math.sqrt(dx * dx + dy * dy) || 0.001

        if (!returning.current && mx > -100) {
          if (d < 60) {
            // Attraction zone — pull toward cursor but never reach (stop at 20px)
            const force = clamp((60 - d) / 60, 0, 1) * 0.6
            const targetX = mx - (dx / d) * 20
            const targetY = my - (dy / d) * 20
            p.vx += (targetX - p.x) * force * 0.04
            p.vy += (targetY - p.y) * force * 0.04
            p.opacity = lerp(p.opacity, 0.35, 0.1)
          } else if (d < 120) {
            // Orbital zone — tangential velocity
            const orbitForce = clamp((120 - d) / 120, 0, 1) * 0.3
            // Perpendicular (clockwise): (-dy/d, dx/d)
            p.vx += (-dy / d) * orbitForce * 0.02
            p.vy +=  (dx / d) * orbitForce * 0.02
            p.opacity = lerp(p.opacity, 0.22, 0.08)
          } else if (d < 180) {
            // Halo — just brighten
            p.opacity = lerp(p.opacity, 0.22, 0.05)
          } else {
            p.opacity = lerp(p.opacity, 0.08, 0.03)
          }

          // Speed slingshot — add velocity proportional to mouse speed
          if (d < 80 && speed > 3) {
            const sling = clamp(speed / 20, 0, 1)
            p.vx += mouseVel.current.x * sling * 0.15
            p.vy += mouseVel.current.y * sling * 0.15
          }
        } else {
          // Return to rest
          const rx = p.restX - p.x
          const ry = p.restY - p.y
          p.vx += rx * 0.03
          p.vy += ry * 0.03
          p.opacity = lerp(p.opacity, 0.08, 0.02)
        }

        // Damping (spring stiffness 280, damping 18 equivalent)
        p.vx *= 0.88
        p.vy *= 0.88

        // Clamp velocity
        const maxV = 8
        const v = Math.sqrt(p.vx ** 2 + p.vy ** 2)
        if (v > maxV) { p.vx = (p.vx / v) * maxV; p.vy = (p.vy / v) * maxV }

        p.x += p.vx
        p.y += p.vy

        // Boundary
        p.x = clamp(p.x, 0, rw)
        p.y = clamp(p.y, 0, rh)

        // Draw dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,255,106,${clamp(p.opacity, 0.04, 0.5)})`
        ctx.fill()
      }

      rafId.current = requestAnimationFrame(draw)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    if (!isTouch.current) {
      canvas.addEventListener('mousemove', onMouseMove, { passive: true })
      // Also track from parent (in case canvas doesn't receive events due to size)
      const parent = canvas.parentElement
      parent?.addEventListener('mousemove', onMouseMove, { passive: true })
    }

    rafId.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId.current)
      ro.disconnect()
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.parentElement?.removeEventListener('mousemove', onMouseMove)
      if (stationaryTimer.current) clearTimeout(stationaryTimer.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: 'block', width: '100%', height: '100%' }}
      aria-hidden="true"
    />
  )
}
