import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './Navbar.jsx'
import ParticleBackground from './ParticleBackground.jsx'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Hero() {
  const containerRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    tl.from('.hero-name span', {
      y: 40,
      opacity: 0,
      duration: 1.4,
      stagger: 0.1,
      delay: 0.1,
    })
      .from('.hero-subtitle span', {
        y: 15,
        opacity: 0,
        duration: 1,
        stagger: 0.03,
      }, '-=1.1')
      .from('.hero-desc', {
        y: 15,
        opacity: 0,
        duration: 1.2,
      }, '-=0.9')

    // Text content parallax fade
    gsap.to('.hero-content-wrapper', {
      yPercent: 15,
      opacity: 0.2,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    // Apple-style Frame Shrink & Darken
    gsap.to('.hero-frame', {
      scale: 0.92,
      borderRadius: '48px',
      opacity: 0.2,
      yPercent: 10,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
  }, { scope: containerRef })

  return (
    <section id="hero" className="relative w-full pt-[72px]" ref={containerRef}>
      {/* Navbar floats over everything */}
      <Navbar />

      {/* ── Rounded frame container ─────────────────────────── */}
      <div className="hero-frame">
        {/* Three.js particle canvas — fills the frame */}
        <ParticleBackground />

        <div className="hero-content-wrapper relative z-10 flex flex-col justify-end px-6 sm:px-8 md:px-14 max-w-7xl mx-auto w-full min-h-[calc(100vh-72px-1.5rem)] pb-16 md:pb-20">
          <div className="flex flex-col items-start gap-6">
            <div className="hero-name flex flex-col uppercase tracking-tighter leading-[0.9] font-bold text-[12vw] sm:text-[10vw] md:text-[9vw] lg:text-[130px]">
              <span>Bishnuprasad</span>
              <span className="hero-name-muted">Tripathy</span>
            </div>

            <p className="hero-subtitle text-base sm:text-lg md:text-2xl font-medium flex flex-wrap gap-x-2 gap-y-1 mt-2 sm:mt-4">
              <span>Full Stack Developer</span>
              <span className="hero-pipe">|</span>
              <span>ML Engineer</span>
              <span className="hero-pipe">|</span>
              <span>Python Developer</span>
            </p>

            <p className="hero-desc max-w-md sm:max-w-lg leading-relaxed font-light text-sm sm:text-base">
              I build fast, modern, scalable web applications with a focus on deep design aesthetics and premium user experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
