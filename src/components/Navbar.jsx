import { useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import ProjectBackButton from './ProjectBackButton.jsx'

/**
 * Universal Navbar — works on both the homepage (hash anchors)
 * and project detail pages (links back to home sections).
 */
export default function Navbar() {
  const location = useLocation()
  const isProjectPage = location.pathname.startsWith('/projects')

  const [showNavbar, setShowNavbar] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        setShowNavbar(false) // scroll down → hide
      } else {
        setShowNavbar(true) // scroll up → show
      }
      setLastScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  // On project pages, links go to /#section; on homepage, they're hash-only
  const href = (section) =>
    isProjectPage ? `/#${section}` : `#${section}`

  const scrollToSection = (section) => {
    setMenuOpen(false)
    if (isProjectPage) return // Let the Link navigate
    setTimeout(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: showNavbar ? 0 : -100 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur-xl py-5 transition-all duration-500"
    >
      <div className="w-full px-6 md:px-8 flex items-center justify-between">
        <div className="md:hidden">
          <a
            href={href('contact')}
            onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            className="px-3 py-1.5 border border-white/10 rounded-full text-xs text-white hover:border-white transition-all"
          >
            Contact ↗
          </a>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          {['services', 'projects', 'skills', 'about'].map((section) => (
            <a
              key={section}
              href={href(section)}
              onClick={(e) => { e.preventDefault(); scrollToSection(section) }}
              className="relative group"
            >
              <span className="group relative overflow-hidden inline-block">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  {section === 'projects' ? 'Work' : section.charAt(0).toUpperCase() + section.slice(1)}
                </span>
                <span className="absolute left-0 top-0 block translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-white font-semibold">
                  {section === 'projects' ? 'Work' : section.charAt(0).toUpperCase() + section.slice(1)}
                </span>
              </span>
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4 ml-auto">
          <a
            href={href('contact')}
            onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
            className="hidden md:inline-flex mr-2 px-5 py-2 rounded-full text-sm border border-white/20 bg-white/5 hover:bg-white hover:text-black hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Contact ↗
          </a>

          <button
            className="md:hidden text-white text-xl ml-2 hover:scale-110 transition duration-300 pointer-events-auto"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 w-full h-screen bg-black/95 backdrop-blur-2xl flex flex-col justify-between px-8 py-12 text-white z-[10000] md:hidden pointer-events-auto"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
            className="flex flex-col gap-4 text-4xl font-semibold"
          >
            {[
              { label: 'SERVICES', section: 'services' },
              { label: 'WORK', section: 'projects' },
              { label: 'SKILLS', section: 'skills' },
              { label: 'ABOUT', section: 'about' },
              { label: 'CONTACT', section: 'contact' },
            ].map((item) => (
              <a
                key={item.section}
                href={href(item.section)}
                className="hover:opacity-80 hover:text-white transition-all duration-300 ease-out"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.section)
                }}
              >
                {item.label}
              </a>
            ))}
          </motion.div>

          <div className="text-sm text-white/60">
            <div className="mb-2">EMAIL ADDRESS</div>
            <div className="text-white">bishnuprasadtripathy.work@gmail.com</div>

            <div className="mt-6 flex gap-6 text-white/70">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
              <a href="https://leetcode.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">LeetCode</a>
            </div>
          </div>

          <button
            className="absolute top-6 right-6 text-3xl bg-white/10 rounded-full w-12 h-12 flex items-center justify-center pointer-events-auto"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </motion.div>
      )}

      {/* Sub-bar: Back button — shown only on project detail pages */}
      {isProjectPage && (
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-3 pb-1 border-t border-white/[0.05] mt-3">
          <ProjectBackButton />
        </div>
      )}
    </motion.nav>
  )
}
