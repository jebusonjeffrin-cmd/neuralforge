'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import BracketFrame from '@/components/ui/bracket-frame'
import RevealLine from '@/components/ui/reveal-line'

const ForceGraph = dynamic(() => import('@/components/ui/force-graph'), { ssr: false })

const EASE = [0.16, 1, 0.3, 1] as const

export default function Artifact() {
  return (
    <section id="artifact" className="section-py container-px max-w-container mx-auto">

      {/* Header */}
      <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="eyebrow mb-4">Live Context Map</p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-italic-serif text-nf-display"
            style={{ fontSize: 'clamp(32px,4.5vw,60px)', lineHeight: 1.05, maxWidth: '18ch' }}
          >
            Your codebase, finally legible.
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
          className="font-sans text-nf-body max-w-prose-sm md:text-right"
          style={{ fontSize: 14, lineHeight: 1.65 }}
        >
          Hover nodes to explore. NeuralForge maps every relationship in your repo — functions,
          modules, docs — into a single navigable context.
        </motion.p>
      </div>

      {/* Graph */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-5%' }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <BracketFrame size={28} color="rgba(0,255,106,0.3)" animate>
          <div style={{ height: 'clamp(320px, 55vh, 640px)' }}>
            <ForceGraph className="w-full h-full" />
          </div>
        </BracketFrame>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
        className="mt-6 flex items-center gap-6 flex-wrap"
      >
        {[
          { label: 'Functions',  opacity: 0.7 },
          { label: 'Modules',    opacity: 0.45 },
          { label: 'Docs',       opacity: 0.25 },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: `rgba(0,255,106,${item.opacity})` }}
            />
            <span className="mono-stat" style={{ fontSize: 11, opacity: 0.6 }}>
              {item.label}
            </span>
          </div>
        ))}
        <span className="mono-stat ml-auto" style={{ fontSize: 11, opacity: 0.4 }}>
          50 nodes / 55 edges
        </span>
      </motion.div>

      <RevealLine className="mt-20" />
    </section>
  )
}
