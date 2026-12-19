import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Pillars from './components/Pillars'
import FocusLenses from './components/FocusLenses'
import ReelsShowcase from './components/ReelsShowcase'
import Roadmap from './components/Roadmap'
import Collaborations from './components/Collaborations'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#101318] text-[#f4f6fb]">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Pillars />
          <FocusLenses />
          <ReelsShowcase />
          <Roadmap />
          <Collaborations />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
