'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Context Map', href: '#artifact' },
  { label: 'Access', href: '#access' },
]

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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-[72px] container-px transition-colors duration-300',
          scrolled
            ? 'bg-[rgba(8,10,8,0.92)]'
            : 'bg-transparent'
        )}
        style={{
          borderBottom: '1px solid rgba(0,255,106,0.08)',
        }}
      >
        {/* Logo */}
        <a
          href="#"
          className="flex items-baseline gap-3 group"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }) }}
        >
          <span
            className="font-italic-serif text-[28px] leading-none text-nf-green"
            style={{ letterSpacing: '-0.02em' }}
          >
            NF
          </span>
          <span
            className="font-sans text-[10px] font-medium tracking-[0.15em] uppercase text-nf-body group-hover:text-nf-display transition-colors duration-150 linear"
          >
            NeuralForge
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-sans text-[14px] text-nf-body hover:text-nf-display transition-colors duration-150 linear"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#access"
            className="font-sans text-[14px] font-medium text-nf-display flex items-center group"
            data-cursor-hover
          >
            Request Access
            <ArrowRight />
          </a>
        </div>

        {/* Mobile three-dot */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-4 h-[1px] bg-nf-body transition-all duration-150"
              style={{
                transformOrigin: 'center',
                transform: menuOpen
                  ? i === 1 ? 'scaleX(0)' : i === 0 ? 'translateY(6px) rotate(45deg)' : 'translateY(-6px) rotate(-45deg)'
                  : 'none',
              }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-nf-bg flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setMenuOpen(false)}
                className="font-italic-serif text-[clamp(32px,8vw,56px)] text-nf-display hover:text-nf-green transition-colors duration-150"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#access"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-nf-green text-[14px] tracking-[0.1em] uppercase flex items-center gap-1"
            >
              Request Access →
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
