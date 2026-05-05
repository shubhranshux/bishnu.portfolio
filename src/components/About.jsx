import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail } from 'lucide-react'

export default function About() {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const textRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        end: 'top 30%',
        scrub: 1.2,
      },
    })

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, ease: 'power3.out' }
    )
    .fromTo(
      textRef.current,
      { opacity: 0, y: 70 },
      { opacity: 1, y: 0, ease: 'power3.out' },
      '+=0.2'
    )
    .fromTo(
      imageRef.current,
      { opacity: 0, scale: 0.9, y: 60 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
      },
      '+=0.2'
    )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section id="about" className="w-full min-h-screen flex justify-center items-center px-4 sm:px-5 md:px-12 lg:px-24 py-16 sm:py-20 md:py-28 relative bg-black">
      <div ref={containerRef} className="flex flex-col md:flex-row items-start md:items-start justify-between gap-10 sm:gap-12 md:gap-20 w-full max-w-7xl text-left">
        {/* Text Content */}
        <div className="w-full md:w-[60%] max-w-2xl">
          <h2
            className="text-[10px] tracking-[0.25em] text-[#22c55e] uppercase mb-4"
          />
          
          <p
            ref={titleRef}
            className="text-2xl sm:text-3xl md:text-5xl leading-[1.2] md:leading-[1.1] font-semibold mb-6 md:mb-8"
          >
            <span className="text-white ">Hi, I'm Bishnu.</span>{' '}
            <span className="text-white/30">
              Obsessed with building things that matter.
            </span>
          </p>

          <p
            ref={textRef}
            className="text-sm sm:text-base md:text-lg text-white/50 leading-6 sm:leading-7 md:leading-8 tracking-wide text-left md:text-justify mt-4 md:mt-6"
          >
          I'm a self-driven full-stack developer from Odisha, passionate about building real-world, scalable applications. I specialize in crafting clean frontend experiences backed by strong backend logic.<br />
           Currently pursuing Computer Science, I actively work with React, Next.js, FastAPI, and Python to create impactful digital solutions.

I enjoy solving complex problems and turning ideas into functional, user-friendly products. My approach focuses on writing clean, maintainable code while ensuring performance and scalability in every project I build.
<br />
Beyond development, I'm constantly learning and exploring new technologies to stay ahead in this fast-evolving tech landscape. I believe in continuous improvement and building projects that not only work but create real value.
<br />

<span className="text-white">
    If you're looking for someone who can take a project from concept to deployment
  </span>{' '}
  <br />
  <span
  ref={(el) => {
    if (!el) return

    // prevent multiple triggers
    if (el._typingInitialized) return
    el._typingInitialized = true

    const text = "— I'm your developer. Let's build something awesome together !"
    let i = 0

    let typingTimeout

    const type = () => {
      if (i < text.length) {
        el.innerHTML += text.charAt(i)
        i++
        typingTimeout = window.setTimeout(type, 45)
      }
    }

    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => {
        clearTimeout(typingTimeout)
        el.innerHTML = ''
        i = 0
        type()
      },
    })
  }}
  className="text-[#22c55e] font-semibold"
/>
          </p>
        </div>

        {/* Profile Image */}
        <div ref={imageRef} className="flex-shrink-0 flex flex-col items-center gap-4 sm:gap-5 relative mt-8 md:mt-0 md:w-[40%] w-full">
          {/* Green glow background */}
          <div className="absolute w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] md:w-[420px] md:h-[420px] rounded-xl bg-green-500/20 blur-3xl -z-10" />

          <img
            src="/profile5.png"
            alt="Bishnuprasad Profile"
            className="w-[220px] h-[280px] sm:w-[260px] sm:h-[340px] md:w-[370px] md:h-[500px] rounded-none object-cover object-[center_30%] border border-white/10 shadow-2xl md:hover:scale-105 transition duration-500"
          />

          {/* Resume Button */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium px-6 sm:px-10 md:px-12 py-3 border border-white/20 hover:border-[#22c55e] hover:bg-[#22c55e]/10 hover:text-[#22c55e] transition duration-300 w-full sm:w-auto text-center"
            >
              View Résumé ↗
            </a>

            <a
              href="/resume.pdf"
              download="Bishnuprasad_Tripathy_Resume.pdf"
              className="px-4 py-3 border border-white/20 hover:border-[#22c55e] hover:bg-[#22c55e]/10 hover:text-[#22c55e] transition duration-300 rounded-none w-full sm:w-auto text-center"
            >
              ↓
            </a>
          </div>

          {/* Email */}
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs sm:text-sm text-white/60 hover:text-[#22c55e] transition duration-300 cursor-pointer text-center md:text-left">
            <Mail size={16} />
            <span>bishnuprasadtripathy.work@gmail.com</span>
          </div>
        </div>
      </div>
    </section>
  )
}
