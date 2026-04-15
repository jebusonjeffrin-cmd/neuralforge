'use client'

import { motion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.266 5.64zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const productLinks = ['Features', 'Context Map', 'Pricing', 'Changelog']
const companyLinks = ['About', 'Blog', 'Careers', 'Contact']

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(0,255,106,0.08)',
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="max-w-container mx-auto container-px py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
      >
        {/* Logo + tagline */}
        <div className="flex items-baseline gap-3">
          <span
            className="font-italic-serif text-nf-green"
            style={{ fontSize: 22, letterSpacing: '-0.02em' }}
          >
            NF
          </span>
          <span
            className="font-sans text-nf-muted"
            style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase' }}
          >
            NeuralForge
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          {[...productLinks, ...companyLinks].slice(0, 6).map((link) => (
            <a
              key={link}
              href="#"
              className="font-sans text-nf-muted hover:text-nf-display transition-colors duration-150"
              style={{ fontSize: 12, letterSpacing: '0.02em' }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Social + copyright */}
        <div className="flex items-center gap-5">
          <a
            href="#"
            className="text-nf-muted hover:text-nf-display transition-colors duration-150"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href="#"
            className="text-nf-muted hover:text-nf-display transition-colors duration-150"
            aria-label="X / Twitter"
          >
            <XIcon />
          </a>

          <span
            className="font-sans text-nf-muted hidden lg:block"
            style={{ fontSize: 11, letterSpacing: '0.02em', borderLeft: '1px solid rgba(0,255,106,0.1)', paddingLeft: 16, marginLeft: 4 }}
          >
            © 2025 NeuralForge
          </span>
        </div>
      </motion.div>

      {/* Bottom strip */}
      <div
        className="max-w-container mx-auto container-px pb-6 hidden md:block"
      >
        <p
          className="font-sans text-nf-muted"
          style={{ fontSize: 10, letterSpacing: '0.04em', opacity: 0.5 }}
        >
          Built for engineers who refuse to be slow.
        </p>
      </div>
    </footer>
  )
}
