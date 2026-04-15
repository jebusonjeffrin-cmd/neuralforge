'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import BracketFrame from '@/components/ui/bracket-frame'
import RevealLine from '@/components/ui/reveal-line'

const LatentField = dynamic(() => import('@/components/ui/latent-field'), { ssr: false })

const EASE_EXPO = [0.16, 1, 0.3, 1] as const

function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay, ease: EASE_EXPO }}
    >
      {children}
    </motion.div>
  )
}

function ArrowRight() {
  return (
    <motion.span
      className="inline-block ml-1"
      initial={{ x: 0 }}
      whileHover={{ x: 4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      →
    </motion.span>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col"
      style={{ paddingTop: 'var(--nav-height)' }}
    >
      <div className="flex-1 flex flex-col lg:flex-row max-w-container mx-auto w-full container-px">

        {/* Left — Typography */}
        <div className="flex flex-col justify-center lg:w-[55%] py-16 lg:py-0 lg:pr-16">

          <FadeIn delay={0.1}>
            <p className="eyebrow mb-8">Inference Platform</p>
          </FadeIn>

          <div className="mb-8 overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: EASE_EXPO }}
              className="font-italic-serif text-nf-display"
              style={{ lineHeight: 0.92, letterSpacing: '-0.02em' }}
            >
              <span style={{ fontSize: 'clamp(52px, 7vw, 88px)', display: 'block' }}>
                Neural
              </span>
              <span
                style={{
                  fontSize: 'clamp(34px, 4.5vw, 56px)',
                  display: 'block',
                  marginTop: '0.05em',
                }}
              >
                Forge.
              </span>
            </motion.h1>
          </div>

          <FadeIn delay={0.35} className="mb-10">
            <p
              className="font-sans text-nf-body max-w-prose-sm"
              style={{ fontSize: 16, lineHeight: 1.65 }}
            >
              AI that reads your entire codebase, not just the file you have open.
              Stop switching contexts. Start shipping.
            </p>
          </FadeIn>

          <FadeIn delay={0.5}>
            <a
              href="#access"
              className="inline-flex items-center font-sans font-medium text-nf-display hover:text-nf-green transition-colors duration-150"
              style={{ fontSize: 15 }}
              data-cursor-hover
            >
              Request Access
              <ArrowRight />
            </a>
          </FadeIn>

          <FadeIn delay={0.65} className="mt-16">
            <p className="mono-stat" style={{ opacity: 0.55 }}>
              model.status = &apos;initializing_v2.4.1&apos;
            </p>
          </FadeIn>
        </div>

        {/* Right — Latent Field canvas */}
        <div className="lg:w-[45%] relative min-h-[300px] lg:min-h-0">
          <FadeIn delay={0.3} className="absolute inset-0">
            <BracketFrame
              className="absolute inset-4 lg:inset-8"
              size={24}
              color="rgba(0,255,106,0.35)"
              animate
            >
              <LatentField className="w-full h-full" />
            </BracketFrame>
          </FadeIn>

          {/* Subtle label at bottom of canvas */}
          <FadeIn delay={0.8} className="absolute bottom-4 right-4 lg:bottom-10 lg:right-10">
            <p className="mono-stat text-right" style={{ opacity: 0.4, fontSize: 11 }}>
              latent space / 600 nodes
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Bottom rule */}
      <RevealLine delay={0.9} />
    </section>
  )
}
