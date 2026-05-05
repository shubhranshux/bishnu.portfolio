import { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const [time, setTime] = useState('')
  const footerRef = useRef(null)

  useEffect(() => {
    const updateTime = () => setTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  useGSAP(() => {
    gsap.fromTo(footerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  }, { scope: footerRef })

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer ref={footerRef} className="mt-4 pt-4 pb-6 border-t border-white/15 w-full px-4 sm:px-5 md:px-12 bg-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <div>
          <h3 className="text-white text-lg font-semibold mb-4 border-b border-white/20 pb-2">Menu</h3>
          <ul className="space-y-2 text-white/50">
            {[
              { name: 'Home', id: 'hero' },
              { name: 'Services', id: 'services' },
              { name: 'Works', id: 'projects' },
              { name: 'About', id: 'about' },
              { name: 'Contact', id: 'contact' },
            ].map((item) => (
              <li key={item.name} className="group relative overflow-hidden w-fit cursor-pointer active:scale-95">
                <button onClick={() => scrollToSection(item.id)}>
                  <span className="block transition-transform duration-300 md:group-hover:-translate-y-full text-white/50 group-active:-translate-y-full">
                    {item.name}
                  </span>
                  <span className="absolute left-0 top-0 block translate-y-full transition-transform duration-300 md:group-hover:translate-y-0 group-active:translate-y-0 text-white font-semibold">
                    {item.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-white text-lg font-semibold mb-2 border-b border-white/20 pb-2">Socials</h3>
          <ul className="flex flex-wrap gap-6 text-white/50">
            {[
              { name: 'LinkedIn', href: 'https://www.linkedin.com/in/bishnuprasad-tripathy' },
              { name: 'Instagram', href: 'https://www.instagram.com/__bishnu_prasad__/' },
              { name: 'GitHub', href: 'https://github.com/bishnu-prasad' },
              { name: 'LeetCode', href: 'https://leetcode.com/' },
            ].map((item) => (
              <li key={item.name} className="group relative overflow-hidden cursor-pointer active:scale-95">
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className="block transition-transform duration-300 md:group-hover:-translate-y-full text-white/50 group-active:-translate-y-full">
                    {item.name}
                  </span>
                  <span className="absolute left-0 top-0 block translate-y-full transition-transform duration-300 md:group-hover:translate-y-0 group-active:translate-y-0 text-white font-semibold">
                    {item.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-4 flex flex-col md:flex-row justify-between items-start text-xs sm:text-sm text-white/50 gap-2">
        <p>© {new Date().getFullYear()} Bishnuprasad Tripathy. All rights reserved.</p>
        <div className="mt-2 md:mt-0 text-right ml-auto md:ml-0">
          <p className="text-xs tracking-widest uppercase text-white/30">Local Time</p>
          <p className="text-white">{time}, IST</p>
        </div>
      </div>
      <div className="mt-6 text-right">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-white/50 hover:text-white transition flex items-center gap-2 justify-end active:scale-95">
          Back to top <span>↑</span>
        </button>
      </div>
    </footer>
  )
}
