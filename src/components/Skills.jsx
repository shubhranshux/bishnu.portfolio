import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const sectionRef = useRef(null)
  const liClasses = 'text-base md:text-lg text-white/60 transition-all duration-300 md:cursor-pointer w-fit skill-item group relative py-1 active:scale-95 will-change-transform md:overflow-hidden flex items-center leading-relaxed'

  useGSAP(() => {
    // DESKTOP ANIMATIONS
    gsap.matchMedia().add('(min-width: 768px)', () => {
      // Parallax
      gsap.to('.skills-title-wrapper', {
        yPercent: 15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Subtitle
      gsap.fromTo(
        '.skills-subtitle',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      )

      // Column headers
      gsap.fromTo(
        '.skills-col-header',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      )

      // Skill items (3D rotation)
      gsap.fromTo(
        '.skill-item',
        {
          opacity: 0,
          y: 40,
          rotateX: 20,
          scale: 0.9,
          transformPerspective: 1000,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 1,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 30%',
            scrub: 1.5,
          },
        }
      )

      gsap.fromTo(
        '.skill-line',
        {
          opacity: 0,
          y: 120,
          scale: 0.8,
          color: '#777777'
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          color: '#ffffff',
          duration: 4,
          stagger: 1,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: '.skills-title',
            start: 'top 100%',
            end: 'top 15%',
            scrub: 3,
          },
        }
      )
    })

    // MOBILE ANIMATIONS
    gsap.matchMedia().add('(max-width: 767px)', () => {
      // Title Intro (Mobile)
      gsap.fromTo(
        '.skills-title',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-title-wrapper',
            start: 'top 85%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      )

      // Subtitle & Header (Mobile)
      gsap.fromTo(
        ['.skills-subtitle', '.skills-col-header'],
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-content',
            start: 'top 90%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      )

      // Skill Items (INDIVIDUAL SCROLL + TEXT ROLL)
      const skillItems = gsap.utils.toArray('.skill-item')

      skillItems.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 50, filter: 'blur(6px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              toggleActions: 'play none none reverse'
            },
          }
        )

        const textSpan = item.querySelector('.skill-text')
        if (textSpan) {
          gsap.fromTo(
            textSpan,
            { y: 20, filter: 'blur(4px)' },
            {
              y: 0,
              filter: 'blur(0px)',
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none reverse'
              }
            }
          )
        }
      })
    })

  }, { scope: sectionRef })

  // Handle tap animation
  const handleTouchStart = (e) => {
    if (window.innerWidth < 768) {
      const target = e.currentTarget
      const textSpan = target.querySelector('.skill-text')

      gsap.to(target, { scale: 0.95, duration: 0.1, ease: 'power1.inOut' })
      if (textSpan) {
        gsap.to(textSpan, { y: -2, duration: 0.1, ease: 'power1.inOut', yoyo: true, repeat: 1 })
      }
    }
  }

  const handleTouchEnd = (e) => {
    if (window.innerWidth < 768) {
      const target = e.currentTarget
      gsap.to(target, { scale: 1, duration: 0.3, ease: 'elastic.out(1, 0.4)' })
    }
  }

  const skillCategories = [
    {
      title: 'Languages & Tools',
      skills: ['Python', 'SQL', 'C++', 'Java', 'JavaScript', 'TypeScript', 'Git', 'Postman', 'Docker', 'Firebase']
    },
    {
      title: 'Frameworks & Libraries',
      skills: ['React.js', 'FastAPI', 'Flask', 'Tailwind CSS', 'Bootstrap', 'GSAP']
    },
    {
      title: 'Core CS Concepts',
      skills: ['Data Structures & Algorithms', 'DBMS', 'OOP', 'Operating Systems', 'System Design']
    }
  ]

  return (
    <section id="skills" ref={sectionRef} className="w-full bg-black min-h-screen py-16 md:py-28 flex items-center relative overflow-hidden scroll-mt-24">
      <div className="max-w-6xl mx-auto px-5 md:px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          <div className="w-full">
            <div className="skills-title-wrapper flex flex-col gap-2 max-w-[500px]">
              <h2 className="skills-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-white/90">
                <span className="skill-line block">DEVELOPER</span>
                <span className="skill-line block">DESIGNER</span>
                <span className="skill-line block">PROBLEM SOLVER.</span>
              </h2>
            </div>
          </div>

          <div className="w-full md:max-w-xl md:ml-auto skills-content">
            <p className="skills-subtitle text-indigo-400 uppercase tracking-widest text-sm font-semibold mb-8 md:mb-10">Skills</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 text-left">
              {skillCategories.map((category, catIdx) => (
                <div key={catIdx} className="flex flex-col">
                  <h3 className="skills-col-header text-lg font-semibold text-white mb-4 border-b border-white/10 pb-3">{category.title}</h3>
                  <ul className="flex flex-col space-y-3">
                    {category.skills.map((skill, skillIdx) => (
                      <li
                        key={skillIdx}
                        className={liClasses}
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                        onTouchCancel={handleTouchEnd}
                      >
                        <span className="skill-text block transition-transform duration-300 md:group-hover:-translate-y-full text-white/60">{skill}</span>
                        <span className="absolute left-0 top-[2px] block translate-y-full transition-transform duration-300 md:group-hover:translate-y-0 text-white font-semibold hidden md:block pointer-events-none">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
