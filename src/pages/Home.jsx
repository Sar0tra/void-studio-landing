import Cursor from '../components/Cursor'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import MarqueeBanner from '../components/MarqueeBanner'
import Work from '../components/Work'
import Services from '../components/Services'
import Stats from '../components/Stats'
import About from '../components/About'
import ContactSection from '../components/ContactSection'

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <MarqueeBanner />
      <Work />
      <Services />
      <Stats />
      <About />
      <ContactSection />
    </>
  )
}
