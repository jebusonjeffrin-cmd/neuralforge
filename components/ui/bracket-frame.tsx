'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface BracketFrameProps {
  children: React.ReactNode
  className?: string
  size?: number   // corner arm length in px
  color?: string
  animate?: boolean
}

export default function BracketFrame({
  children,
  className,
  size = 20,
  color = 'rgba(0,255,106,0.4)',
  animate = true,
}: BracketFrameProps) {
  const [hovered, setHovered] = useState(false)
  const strokeW = 1

  // SVG corner bracket component
  function Corner({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
    const isTop    = position[0] === 't'
    const isLeft   = position[1] === 'l'
    const x1h = isLeft ? strokeW / 2 : size - strokeW / 2
    const x2h = isLeft ? size : 0
    const y1v = isTop ? strokeW / 2 : size - strokeW / 2
    const y2v = isTop ? size : 0

    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{
          position: 'absolute',
          top: isTop ? 0 : 'auto',
          bottom: !isTop ? 0 : 'auto',
          left: isLeft ? 0 : 'auto',
          right: !isLeft ? 0 : 'auto',
          overflow: 'visible',
        }}
        aria-hidden="true"
      >
        {/* Horizontal arm */}
        <line
          x1={x1h}
          y1={isTop ? strokeW / 2 : size - strokeW / 2}
          x2={x2h}
          y2={isTop ? strokeW / 2 : size - strokeW / 2}
          stroke={color}
          strokeWidth={strokeW}
          strokeDasharray="4 4"
          strokeDashoffset="0"
          style={animate && hovered ? { animation: 'march 0.5s linear infinite' } : {}}
        />
        {/* Vertical arm */}
        <line
          x1={isLeft ? strokeW / 2 : size - strokeW / 2}
          y1={y1v}
          x2={isLeft ? strokeW / 2 : size - strokeW / 2}
          y2={y2v}
          stroke={color}
          strokeWidth={strokeW}
          strokeDasharray="4 4"
          strokeDashoffset="0"
          style={animate && hovered ? { animation: 'march 0.5s linear infinite' } : {}}
        />
      </svg>
    )
  }

  return (
    <div
      className={cn('relative', className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Corner position="tl" />
      <Corner position="tr" />
      <Corner position="bl" />
      <Corner position="br" />
      {children}
    </div>
  )
}
