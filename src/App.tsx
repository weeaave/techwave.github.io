import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { Solutions } from './components/Solutions'

function App() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Solutions />
        <Approach />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
