'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

export default function Access() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || submitted) return
    setLoading(true)
    setTimeout(() => {
      setSubmitted(true)
      setLoading(false)
      console.log('Access requested:', email)
    }, 800)
  }

  return (
    <section
      id="access"
      className="relative flex flex-col items-center justify-center text-center container-px"
      style={{ minHeight: '100vh' }}
    >
      {/* Top rule */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: 1, background: 'rgba(0,255,106,0.06)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.7, ease: EASE }}
        className="max-w-[800px] w-full"
      >
        <p className="eyebrow mb-8">Early Access</p>

        <h2
          className="font-italic-serif text-nf-display mb-8"
          style={{ fontSize: 'clamp(44px, 7vw, 96px)', lineHeight: 1.0, letterSpacing: '-0.02em' }}
        >
          Inference, finally yours.
        </h2>

        {/* Green rule accent */}
        <div
          className="mx-auto mb-12"
          style={{ width: 80, height: 3, background: '#00FF6A', opacity: 0.7 }}
        />

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EASE }}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-0 max-w-md mx-auto w-full"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent font-mono text-nf-display placeholder-nf-muted outline-none py-3 px-0 sm:pr-4"
                style={{
                  fontSize: 14,
                  borderBottom: '1px solid rgba(0,255,106,0.3)',
                  letterSpacing: '0.02em',
                }}
                disabled={loading}
              />

              <button
                type="submit"
                disabled={loading}
                className="font-sans font-medium text-nf-bg bg-nf-green px-6 py-3 mt-4 sm:mt-0 transition-opacity hover:opacity-90 active:opacity-75 disabled:opacity-50"
                style={{ fontSize: 14, flexShrink: 0, borderRadius: 0 }}
                data-cursor-hover
              >
                {loading ? (
                  <span className="inline-block w-4 h-4 border border-nf-bg border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>Request Access →</>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="text-center"
            >
              <p className="mono-stat text-nf-green" style={{ fontSize: 14 }}>
                ✓ You&apos;re in — we&apos;ll be in touch.
              </p>
              <p className="font-sans text-nf-muted mt-2" style={{ fontSize: 12 }}>
                {email}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
          className="font-sans text-nf-muted mt-8"
          style={{ fontSize: 12, letterSpacing: '0.02em' }}
        >
          No credit card. No setup fee. Limited spots.
        </motion.p>
      </motion.div>
    </section>
  )
}
