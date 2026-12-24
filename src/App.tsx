import { MotionConfig } from 'motion/react'
import { Analytics } from '@vercel/analytics/react'
import { AmbientBackground } from './components/AmbientBackground'
import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { Solutions } from './components/Solutions'
import { useSmoothScroll } from './hooks/useSmoothScroll'

function App() {
  useSmoothScroll()

  return (
    <MotionConfig reducedMotion="user">
      <SiteHeader />
      <main id="top">
        <Hero />
        <div className="sections-canvas">
          <AmbientBackground />
          <Solutions />
          <Approach />
          <Contact />
        </div>
      </main>
      <SiteFooter />
      <Analytics />
    </MotionConfig>
  )
}

export default App
