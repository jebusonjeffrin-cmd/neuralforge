'use client'

import { useEffect, useRef } from 'react'
import { lerp } from '@/lib/utils'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia('(hover: none)').matches) return

    const dot  = dotRef.current!
    const ring = ringRef.current!

    let mouseX = -100, mouseY = -100
    let dotX   = -100, dotY  = -100
    let ringX  = -100, ringY = -100
    let rafId: number
    let isHovering = false

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    function onMouseOver(e: MouseEvent) {
      const target = e.target as HTMLElement
      isHovering = !!(
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('[data-cursor-hover]')
      )
      ring.style.transform = isHovering
        ? `translate(${ringX - 16}px, ${ringY - 16}px) scale(1.6)`
        : `translate(${ringX - 8}px, ${ringY - 8}px) scale(1)`
    }

    function tick() {
      dotX  = lerp(dotX,  mouseX, 1.0)
      dotY  = lerp(dotY,  mouseY, 1.0)
      ringX = lerp(ringX, mouseX, 0.08)
      ringY = lerp(ringY, mouseY, 0.08)

      dot.style.transform  = `translate(${dotX - 3}px, ${dotY - 3}px)`
      ring.style.transform = isHovering
        ? `translate(${ringX - 16}px, ${ringY - 16}px) scale(1.6)`
        : `translate(${ringX - 8}px, ${ringY - 8}px) scale(1)`

      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseover', onMouseOver, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {/* Inner dot — snaps immediately */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: '#00FF6A',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
        }}
      />
      {/* Outer ring — lags with lerp */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 16,
          height: 16,
          borderRadius: '50%',
          border: '1px solid rgba(0,255,106,0.5)',
          pointerEvents: 'none',
          zIndex: 9998,
          willChange: 'transform',
          transition: 'transform 0.15s cubic-bezier(0.34,1.56,0.64,1)',
        }}
      />
    </>
  )
}
