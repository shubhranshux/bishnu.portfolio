import { useState, useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import Projects from '../components/Projects.jsx'
import Skills from '../components/Skills.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'
import IntroLoader from '../components/IntroLoader.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Coming back from a project detail page — skip the intro loader
    const skip = sessionStorage.getItem('skipLoader')
    const scrollTarget = sessionStorage.getItem('scrollTo')

    if (skip === '1') {
      sessionStorage.removeItem('skipLoader')
      sessionStorage.removeItem('scrollTo')
      setLoading(false)
      setShowContent(true)
      // After content mounts, scroll to the target section
      if (scrollTarget) {
        setTimeout(() => {
          const el = document.getElementById(scrollTarget)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 120)
      }
      return
    }

    // Normal first visit — scroll to top before loader starts
    window.scrollTo(0, 0)
  }, [])

  function handleLoaderComplete() {
    setLoading(false)
    setTimeout(() => {
      setShowContent(true)
      window.scrollTo(0, 0)
    }, 300)
  }

  return (
    <>
      {loading && <IntroLoader onComplete={handleLoaderComplete} />}

      {showContent && (
        <main className="flex flex-col w-full">
          <Hero />
          <Services />
          <Projects />
          <Skills />
          <About />
          <Contact />
          <Footer />
        </main>
      )}
    </>
  )
}
