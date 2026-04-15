'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

interface RevealLineProps {
  className?: string
  delay?: number
  color?: string
}

export default function RevealLine({ className, delay = 0, color = 'rgba(0,255,106,0.06)' }: RevealLineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.76, 0, 0.24, 1],
        }}
        style={{
          height: 1,
          backgroundColor: color,
          transformOrigin: 'left center',
          width: '100%',
        }}
      />
    </div>
  )
}
