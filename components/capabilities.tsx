'use client'

import { motion } from 'framer-motion'
import RevealLine from '@/components/ui/reveal-line'

const EASE = [0.16, 1, 0.3, 1] as const

const pillars = [
  {
    label:    'Context Engine',
    title:    'Whole codebase. Not just this file.',
    body:     'Indexes every function, dependency, and doc across your entire repo. When you ask a question, NeuralForge already has the answer.',
    stat:     '247k tokens / session',
    align:    'top',    // vertical alignment within column
  },
  {
    label:    'Inference Layer',
    title:    'Predicts what you need before you ask.',
    body:     'Trained on engineering workflows, not just code. It understands intent, not just syntax — and surfaces suggestions before you reach for them.',
    stat:     '34ms p50 latency',
    align:    'center',
  },
  {
    label:    'Flow Guard',
    title:    'Interrupts only when it is worth it.',
    body:     'Silence is a feature. NeuralForge filters noise so you hear only what matters — then gets out of the way.',
    stat:     '92% noise reduction',
    align:    'bottom',
  },
]

export default function Capabilities() {
  return (
    <section id="capabilities" className="section-py container-px max-w-container mx-auto">

      {/* Header */}
      <div className="mb-4">
        <p className="eyebrow">Capabilities</p>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.6, ease: EASE }}
        className="font-sans text-nf-body mb-12"
        style={{ fontSize: 16, lineHeight: 1.65, maxWidth: '38ch' }}
      >
        Three engines. One context.
      </motion.p>

      {/* Top reveal line */}
      <RevealLine delay={0} color="rgba(0,255,106,0.06)" />

      {/* Three pillars */}
      <div
        className="grid grid-cols-1 md:grid-cols-3"
        style={{
          minHeight: 'clamp(340px, 50vh, 480px)',
          borderLeft: '1px solid rgba(0,255,106,0.05)',
        }}
      >
        {pillars.map((pillar, i) => (
          <motion.div
            key={pillar.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
            className="relative flex flex-col py-12 px-8 md:px-10"
            style={{
              borderRight: '1px solid rgba(0,255,106,0.05)',
              justifyContent:
                pillar.align === 'top'    ? 'flex-start' :
                pillar.align === 'center' ? 'center'     : 'flex-end',
            }}
          >
            <div>
              <p className="eyebrow mb-5" style={{ fontSize: 10 }}>{pillar.label}</p>

              <h3
                className="font-italic-serif text-nf-display mb-4"
                style={{ fontSize: 'clamp(22px, 2.8vw, 34px)', lineHeight: 1.1, letterSpacing: '-0.01em' }}
              >
                {pillar.title}
              </h3>

              <p
                className="font-sans text-nf-body mb-8"
                style={{ fontSize: 14, lineHeight: 1.7, maxWidth: '34ch' }}
              >
                {pillar.body}
              </p>

              <p className="mono-stat">{pillar.stat}</p>
            </div>

            {/* Column index */}
            <span
              className="absolute top-4 right-4 font-mono text-nf-muted"
              style={{ fontSize: 10, opacity: 0.4, letterSpacing: '0.05em' }}
            >
              0{i + 1}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom reveal line */}
      <RevealLine delay={0.3} color="rgba(0,255,106,0.06)" />

      <div className="mt-24" />
    </section>
  )
}
