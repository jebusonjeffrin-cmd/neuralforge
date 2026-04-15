'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import RevealLine from '@/components/ui/reveal-line'

const beforeFragments = [
  { label: 'Stack Overflow tab 12',  top: '8%',   left: '5%',   rot: -3  },
  { label: 'ChatGPT context reset',  top: '22%',  left: '42%',  rot: 2   },
  { label: 'GitHub → Slack',         top: '55%',  left: '12%',  rot: -1  },
  { label: 'Notion doc (outdated)',   top: '70%',  left: '55%',  rot: 4   },
  { label: 'Terminal tab 6',         top: '38%',  left: '68%',  rot: -2  },
  { label: 'VS Code file jump',      top: '15%',  left: '70%',  rot: 1   },
  { label: 'npm docs v3',            top: '80%',  left: '28%',  rot: -4  },
  { label: 'PR review comment',      top: '45%',  left: '32%',  rot: 3   },
]

const afterItems = [
  'Context loaded — 247 files indexed',
  'Dependency graph resolved (0.3s)',
  'Security scan complete — 0 issues',
  'Relevant docs surfaced (7)',
  'PR diff analyzed — ready',
]

const EASE = [0.16, 1, 0.3, 1] as const

export default function Proof() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'center center'],
  })

  // Clip-path wipe: progress 0..1 → inset from 100% to 0%
  const clipInsetPct = useTransform(scrollYProgress, [0, 1], [100, 0])
  const clipPath = useTransform(clipInsetPct, (v) => `inset(0 ${v}% 0 0)`)
  const wipeRight = useTransform(clipInsetPct, (v) => `${v}%`)

  return (
    <section id="proof" ref={sectionRef} className="section-py container-px max-w-container mx-auto">

      {/* Section header */}
      <div className="mb-16">
        <p className="eyebrow mb-4">The Problem</p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="font-italic-serif text-nf-display"
          style={{ fontSize: 'clamp(32px,4.5vw,60px)', lineHeight: 1.05, maxWidth: '18ch' }}
        >
          Context switching kills flow. We fixed it.
        </motion.h2>
      </div>

      {/* The Split Display */}
      <div className="relative w-full overflow-hidden rounded-sm" style={{ height: 'clamp(360px,55vh,520px)' }}>

        {/* BEFORE — scattered fragments */}
        <div
          className="absolute inset-0 border border-[rgba(0,255,106,0.06)]"
          style={{ background: 'rgba(8,10,8,0.6)' }}
        >
          {/* Label */}
          <div
            className="absolute top-4 left-4 eyebrow"
            style={{ color: 'rgba(0,255,106,0.4)', fontSize: 10 }}
          >
            BEFORE
          </div>

          {beforeFragments.map((f, i) => (
            <div
              key={i}
              className="absolute font-mono text-nf-muted"
              style={{
                top: f.top,
                left: f.left,
                fontSize: 11,
                transform: `rotate(${f.rot}deg)`,
                padding: '4px 8px',
                border: '1px solid rgba(0,255,106,0.08)',
                background: 'rgba(0,255,106,0.02)',
                whiteSpace: 'nowrap',
                letterSpacing: '0.02em',
              }}
            >
              {f.label}
            </div>
          ))}
        </div>

        {/* AFTER — wipe reveal using scroll-driven clipPath */}
        <motion.div
          className="absolute inset-0 border border-[rgba(0,255,106,0.15)]"
          style={{
            background: '#080A08',
            clipPath,
          }}
        >
          {/* Green wipe leading edge */}
          <motion.div
            className="absolute top-0 bottom-0"
            style={{
              right: wipeRight,
              width: 2,
              background: '#00FF6A',
              opacity: 0.8,
            }}
          />

          {/* Label */}
          <div className="absolute top-4 left-4 eyebrow" style={{ fontSize: 10 }}>
            AFTER
          </div>

          {/* Clean stream */}
          <div className="absolute inset-0 flex flex-col justify-center px-8 gap-3">
            {afterItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: EASE }}
                className="flex items-center gap-3"
              >
                <span className="text-nf-green text-[11px]">✓</span>
                <span
                  className="font-mono text-nf-display"
                  style={{ fontSize: 13, letterSpacing: '0.01em' }}
                >
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Vertical separator */}
        <div
          className="absolute top-0 bottom-0 w-[1px] left-1/2"
          style={{ background: 'rgba(0,255,106,0.08)', pointerEvents: 'none' }}
        />
      </div>

      <RevealLine className="mt-20" />
    </section>
  )
}
