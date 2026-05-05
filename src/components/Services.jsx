import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    num: '01',
    title: 'Full Stack Development',
    desc: 'From frontend interactions to backend APIs, I build complete web solutions. I work with modern stacks to deliver apps that are scalable, maintainable, and ready for real-world users.',
    techStack: [
      { id: '01', name: 'React, FastAPI' },
      { id: '02', name: 'REST APIs, Firebase, Docker' },
      { id: '03', name: 'Git, GitHub, Postman' }
    ]
  },
  {
    num: '02',
    title: 'UI/UX & Frontend',
    desc: 'I create clean, responsive, and user-friendly interfaces that provide seamless user experiences. I focus on clarity, accessibility, and smooth interactions to make products intuitive and engaging.',
    techStack: [
      { id: '01', name: 'TailwindCSS, GSAP' },
      { id: '02', name: 'Figma → Pixel-perfect code' },
      { id: '03', name: 'HTML, CSS, JavaScript' }
    ]
  },
  {
    num: '03',
    title: 'Optimization',
    desc: 'I optimize applications for performance, scalability, and reliability. By applying strong fundamentals and efficient system design, I ensure applications remain fast, stable, and production-ready.',
    techStack: [
      { id: '01', name: 'Data Structures & Algorithms' },
      { id: '02', name: 'DBMS, OOP, OS Fundamentals' },
      { id: '03', name: 'Scalable systems & data pipelines' }
    ]
  },
  {
    num: '04',
    title: 'Machine Learning',
    desc: 'I build intelligent systems that turn data into actionable insights. From data preprocessing to model deployment, I develop machine learning solutions that are accurate, efficient, and ready for real-world applications.',
    techStack: [
      { id: '01', name: 'Logistic Regression, Random Forest, Decision Tree, SVM' },
      { id: '02', name: 'Scikit-learn, NumPy, Pandas, OpenCV' },
      { id: '03', name: 'Data Preprocessing, Feature Engineering, Model Evaluation' }
    ]
  },
]

export default function Services() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {

      // Title reveal
      gsap.from('.services-title', {
        scrollTrigger: {
          trigger: '.services-title',
          start: 'top 90%',
          toggleActions: 'play reverse play reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
      })

      const cards = gsap.utils.toArray('.service-card')

      gsap.fromTo(
        cards,
        {
          y: 150,
          opacity: 0,
          scale: 0.95
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: {
            each: 0.2,
            from: 'start'
          },
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 85%',
            end: 'bottom 30%',
            scrub: 1,
            toggleActions: 'play none none reverse'
          }
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="min-h-screen py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-12 max-w-7xl mx-auto w-full flex flex-col justify-center scroll-mt-24">
      <div className="services-title">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-12 sm:mb-16 md:mb-20">
          What I Do <span className="text-indigo-400">/</span>
        </h2>
      </div>

      <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 lg:gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="service-card flex flex-col gap-6 sm:gap-8 group relative overflow-hidden hover:-translate-y-3 active:scale-95 hover:shadow-none active:shadow-none transition-all duration-300 ease-out cursor-pointer"
            onClick={(e) => {
              gsap.fromTo(
                e.currentTarget,
                { scale: 0.95 },
                { scale: 1, duration: 0.4, ease: 'power3.out' }
              )
            }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-40 group-active:opacity-40 transition-opacity duration-300 pointer-events-none bg-indigo-500/5 blur-xl" />
            <div className="text-muted text-sm font-mono pb-6 border-b border-white/10 group-hover:border-indigo-400/50 transition-colors duration-500">
              {service.num}
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white/80 group-hover:text-white group-active:text-white transition-all duration-300">{service.title}</h3>
            
            <p className="text-muted leading-relaxed font-light text-base sm:text-lg group-hover:text-white/90 group-active:text-white/90 transition-all duration-300">{service.desc}</p>
            
            <div className="mt-6 sm:mt-8 flex flex-col border-t border-white/5 pt-2 group-hover:border-indigo-400/30 transition-colors duration-300">
              {service.techStack.map((tech, techIdx) => (
                <div 
                  key={techIdx} 
                  className="group/tech py-5 flex items-center gap-5 border-b border-white/5 last:border-white/0 hover:border-indigo-400/30 transition-colors duration-300"
                >
                  <span className="text-xs font-mono text-muted/50 group-hover/tech:text-indigo-400 transition-colors duration-300">
                    {tech.id}
                  </span>
                  <span className="text-muted/50 group-hover/tech:translate-x-1 group-hover/tech:text-indigo-400 transition-all duration-300">
                    →
                  </span>
                  <span className="text-foreground/80 group-hover/tech:text-indigo-400 group-hover/tech:translate-x-1 transition-all duration-300 font-medium text-base md:text-lg">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
