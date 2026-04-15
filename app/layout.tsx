import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/ui/smooth-scroll'
import CustomCursor from '@/components/ui/cursor'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NeuralForge — Inference Platform for Engineers',
  description: 'Build faster. Ship smarter. Forge the future. An AI-powered developer platform that understands your entire codebase.',
  openGraph: {
    title: 'NeuralForge — Inference Platform for Engineers',
    description: 'Build faster. Ship smarter. AI-powered developer intelligence.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#080A08',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${jetbrains.variable}`}>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <CustomCursor />
      </body>
    </html>
  )
}
