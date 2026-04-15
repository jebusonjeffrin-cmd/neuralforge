import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Proof from '@/components/proof'
import Capabilities from '@/components/capabilities'
import Artifact from '@/components/artifact'
import Access from '@/components/access'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Proof />
        <Capabilities />
        <Artifact />
        <Access />
      </main>
      <Footer />
    </>
  )
}
