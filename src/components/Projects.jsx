import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const projects = [
  { name: 'Velora', description: 'A smart AI-powered expense tracking app built with modern web tech.', year: '2024', tag: 'Mobile App', href: '/projects/velora', glowColor: 'bg-blue-500' },
  { name: 'CardioPredict', description: 'Machine learning-based heart risk prediction system using advanced datasets.', year: '2024', tag: 'Healthcare AI', href: '/projects/heart-disease', glowColor: 'bg-rose-500' },
  { name: 'DiaPredict', description: 'Machine learning-based diabetes prediction system deployed on edge.', year: '2023', tag: 'Data Science', href: '/projects/ai-proctoring', glowColor: 'bg-emerald-400' },
  { name: 'Quantum UI', description: 'A futuristic design system and component library for modern applications.', year: '2025', tag: 'Design System', href: '#', glowColor: 'bg-violet-500' },
  { name: 'NeuralNet', description: 'Deep learning visualizer for complex convolutional networks.', year: '2025', tag: 'WebGL', href: '#', glowColor: 'bg-fuchsia-500' },
  { name: 'FinFlow', description: 'Real-time cryptocurrency analytics dashboard with high-frequency charting.', year: '2023', tag: 'FinTech', href: '#', glowColor: 'bg-amber-500' }
]

function ProjectCard({ project }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // 3D Tilt calculation
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -8 // Max 8 deg
    const rotateY = ((x - centerX) / centerX) * 8

    cardRef.current.style.setProperty('--mouse-x', `${x}px`)
    cardRef.current.style.setProperty('--mouse-y', `${y}px`)
    cardRef.current.style.setProperty('--rotate-x', `${rotateX}deg`)
    cardRef.current.style.setProperty('--rotate-y', `${rotateY}deg`)
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.setProperty('--rotate-x', '0deg')
    cardRef.current.style.setProperty('--rotate-y', '0deg')
    cardRef.current.style.setProperty('--scale', '1')
  }

  const handleMouseEnter = () => {
    if (!cardRef.current) return
    cardRef.current.style.setProperty('--scale', '1.02')
  }

  return (
    <div className="proj-card flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] h-full" style={{ perspective: '2000px' }}>
      <Link
        to={project.href}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className="group block w-full h-full relative"
        style={{
          transform: 'rotateX(var(--rotate-x, 0deg)) rotateY(var(--rotate-y, 0deg)) scale3d(var(--scale, 1), var(--scale, 1), 1)',
          transition: 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Base Dark Container */}
        <div className="absolute inset-0 bg-[#070707] rounded-[40px] overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-[0_0_80px_rgba(255,255,255,0.05)] border border-white/5">
          
          {/* Dynamic Cursor Spotlight (The Unreal Glow) */}
          <div 
            className={`absolute w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none opacity-0 group-hover:opacity-60 transition-opacity duration-700 mix-blend-screen ${project.glowColor}`}
            style={{
              transform: 'translate(-50%, -50%)',
              left: 'var(--mouse-x, -1000px)',
              top: 'var(--mouse-y, -1000px)'
            }}
          />

          {/* Noise Texture */}
          <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }} />

          {/* Glass Overlay Diffuser */}
          <div className="absolute inset-[1px] bg-white/[0.01] backdrop-blur-[2px] rounded-[39px] pointer-events-none border border-white/[0.05]" />
        </div>

        {/* Content Layer (Elevated in 3D Space) */}
        <div 
          className="relative h-full flex flex-col justify-between p-8 md:p-12 z-20 pointer-events-none"
          style={{ transform: 'translateZ(60px)' }} // Physically floats above the glowing background
        >
          {/* Top Bar */}
          <div className="flex justify-between items-start">
            <div className="px-5 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl text-sm font-mono text-white/80 shadow-lg">
              {project.year}
            </div>
            <div className="w-16 h-16 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-500 shadow-lg">
              <span className="text-2xl font-light transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500">↗</span>
            </div>
          </div>

          {/* Bottom Text Area */}
          <div className="flex flex-col gap-6">
            <div className="flex">
              <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-xs tracking-widest uppercase text-white/80 shadow-lg">
                {project.tag}
              </span>
            </div>
            <div>
              <h3 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-white/40 mb-4">
                {project.name}
              </h3>
              <p className="text-zinc-400 text-lg md:text-xl font-light max-w-2xl leading-relaxed line-clamp-2">
                {project.description}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default function Projects() {
  const containerRef = useRef(null)
  const sliderRef = useRef(null)
  const spacerRef = useRef(null)

  useGSAP(() => {
    const slider = sliderRef.current
    
    // Calculate how far to move the slider horizontally
    const getScrollAmount = () => {
      let sliderWidth = slider.scrollWidth
      return -(sliderWidth - window.innerWidth + 80) // 80px buffer for padding
    }

    // Set the manual spacer height to the horizontal scroll distance
    gsap.set(spacerRef.current, { height: () => Math.abs(getScrollAmount()) })

    // 1. Horizontal Scroll Animation
    gsap.to(slider, {
      x: getScrollAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${Math.abs(getScrollAmount())}`,
        scrub: 1,
        invalidateOnRefresh: true,
      }
    })

    // 2. Pin the section, but let the NEXT section overlap it
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      // Pin for the scroll distance + one extra screen height to allow the next section to slide over completely
      end: () => `+=${Math.abs(getScrollAmount()) + window.innerHeight}`,
      pin: true,
      pinSpacing: false, // Prevents pushing the next section down, relying on our manual spacer instead
      invalidateOnRefresh: true,
    })

    // Masked Text Reveals for the title
    gsap.from('.proj-title span', {
      y: '100%',
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    })

  }, { scope: containerRef })

  return (
    <>
      <section 
        id="projects" 
        ref={containerRef} 
        className="h-screen w-full flex flex-col justify-center overflow-hidden bg-black relative z-0"
      >
        <div className="absolute top-12 left-6 md:left-12 lg:left-24 z-10">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight proj-title overflow-hidden flex gap-2">
            <span className="inline-block">Selected</span>
            <span className="inline-block">Works</span>
            <span className="text-indigo-400 inline-block">/</span>
          </h2>
        </div>

        {/* The Horizontal Slider Container */}
      <div 
        ref={sliderRef} 
        className="flex items-center h-[75vh] px-6 md:px-12 lg:px-24 gap-6 md:gap-10 mt-16 w-max"
      >
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
          {/* Empty space at end to allow final card to clear the right edge */}
          <div className="w-[10vw] flex-shrink-0" />
        </div>
      </section>
      
      {/* Manual spacer that provides the scroll distance for the horizontal animation */}
      <div ref={spacerRef} className="w-full pointer-events-none" />
    </>
  )
}
