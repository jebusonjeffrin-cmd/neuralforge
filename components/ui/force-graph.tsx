'use client'

import { useEffect, useRef, useState } from 'react'
import * as d3Force from 'd3-force'
import { GRAPH_NODES, GRAPH_LINKS } from '@/lib/constants/site-content'

interface SimNode extends d3Force.SimulationNodeDatum {
  id: number
  label: string
  type: number
  x?: number
  y?: number
}

interface SimLink extends d3Force.SimulationLinkDatum<SimNode> {
  source: number | SimNode
  target: number | SimNode
}

const NODE_OPACITY = [0.7, 0.45, 0.25]   // by type: function, module, doc
const NODE_RADIUS  = [3.5, 2.8, 2]       // by type

export default function ForceGraph({ className }: { className?: string }) {
  const canvasRef   = useRef<HTMLCanvasElement>(null)
  const nodesRef    = useRef<SimNode[]>([])
  const linksRef    = useRef<SimLink[]>([])
  const hoveredRef  = useRef<SimNode | null>(null)
  const [tooltip, setTooltip] = useState<{ label: string; x: number; y: number } | null>(null)
  const rotationRef = useRef(0)
  const rafId       = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx    = canvas.getContext('2d')!
    function resize() {
      const rect = canvas.getBoundingClientRect()
      canvas.width  = rect.width  * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    // Build simulation data
    const nodes: SimNode[] = GRAPH_NODES.map((n) => ({ ...n }))
    const links: SimLink[] = GRAPH_LINKS.map((l) => ({ source: l.source, target: l.target }))
    nodesRef.current = nodes
    linksRef.current = links

    const sim = d3Force.forceSimulation<SimNode>(nodes)
      .force('link', d3Force.forceLink<SimNode, SimLink>(links).id((d) => d.id).distance(50).strength(0.4))
      .force('charge', d3Force.forceManyBody<SimNode>().strength(-60))
      .force('center', d3Force.forceCenter())
      .force('collision', d3Force.forceCollide(8))
      .alphaDecay(0.03)
      .on('tick', draw)
      .on('end', draw)

    function draw() {
      const rect = canvas.getBoundingClientRect()
      const rw = rect.width, rh = rect.height
      ctx.clearRect(0, 0, rw, rh)

      ctx.save()
      ctx.translate(rw / 2, rh / 2)

      // Subtle perspective skew from rotation
      const skew = Math.sin(rotationRef.current) * 0.08
      ctx.transform(1, 0, skew, 1, 0, 0)

      // Draw edges
      for (const link of links) {
        const s = link.source as SimNode
        const t = link.target as SimNode
        if (!s.x || !s.y || !t.x || !t.y) continue
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(t.x, t.y)
        ctx.strokeStyle = 'rgba(0,255,106,0.08)'
        ctx.lineWidth = 0.5
        ctx.stroke()
      }

      // Draw nodes
      for (const node of nodes) {
        if (node.x === undefined || node.y === undefined) continue
        const isHovered = hoveredRef.current?.id === node.id
        const opacity = isHovered ? 1 : NODE_OPACITY[node.type] ?? 0.3
        const radius  = isHovered ? (NODE_RADIUS[node.type] ?? 2) * 1.8 : (NODE_RADIUS[node.type] ?? 2)

        if (isHovered) {
          // Glow ring
          ctx.beginPath()
          ctx.arc(node.x, node.y, radius * 3, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(0,255,106,0.06)'
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,255,106,${opacity})`
        ctx.fill()
      }

      ctx.restore()
    }

    // Scroll-driven rotation
    function onScroll() {
      const section = canvas.closest('section')
      if (!section) return
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      // Progress 0..1 as section scrolls through viewport
      const progress = 1 - (rect.top + rect.height / 2) / vh
      rotationRef.current = (progress - 0.5) * Math.PI * 0.25 // ±22.5deg max
    }

    // Mouse interaction
    function onMouseMove(e: MouseEvent) {
      const rect = canvas.getBoundingClientRect()
      const mx = e.clientX - rect.left - rect.width / 2
      const my = e.clientY - rect.top  - rect.height / 2

      let closest: SimNode | null = null
      let minD = 20

      for (const node of nodes) {
        if (node.x === undefined || node.y === undefined) continue
        const d = Math.sqrt((node.x - mx) ** 2 + (node.y - my) ** 2)
        if (d < minD) { minD = d; closest = node }
      }

      hoveredRef.current = closest
      if (closest) {
        setTooltip({
          label: closest.label,
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        })
      } else {
        setTooltip(null)
      }

      draw()
    }

    function onMouseLeave() {
      hoveredRef.current = null
      setTooltip(null)
      draw()
    }

    // RAF for rotation only (sim handles its own draw)
    function rotationLoop() {
      draw()
      rafId.current = requestAnimationFrame(rotationLoop)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    window.addEventListener('scroll', onScroll, { passive: true })
    canvas.addEventListener('mousemove', onMouseMove, { passive: true })
    canvas.addEventListener('mouseleave', onMouseLeave)

    rafId.current = requestAnimationFrame(rotationLoop)

    return () => {
      sim.stop()
      cancelAnimationFrame(rafId.current)
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <div className={`relative ${className ?? ''}`}>
      <canvas
        ref={canvasRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
        aria-label="Interactive codebase context map"
      />
      {tooltip && (
        <div
          className="pointer-events-none absolute font-mono text-nf-green bg-nf-bg"
          style={{
            left: tooltip.x + 12,
            top:  tooltip.y - 8,
            fontSize: 11,
            letterSpacing: '0.03em',
            padding: '3px 8px',
            border: '1px solid rgba(0,255,106,0.2)',
            whiteSpace: 'nowrap',
            zIndex: 10,
          }}
        >
          {tooltip.label}
        </div>
      )}
    </div>
  )
}
