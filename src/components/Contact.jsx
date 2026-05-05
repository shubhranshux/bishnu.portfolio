import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  useEffect(() => {
    const style = document.createElement('style')
    style.innerHTML = `
      @keyframes drop {
        0% { transform: translateY(-20px); opacity: 0; }
        100% { transform: translateY(0); opacity: 1; }
      }
      @keyframes rotateDrop {
        0% {
          transform: translateY(-40px) rotate(-90deg);
          opacity: 0;
        }
        60% {
          transform: translateY(5px) rotate(10deg);
          opacity: 1;
        }
        100% {
          transform: translateY(0) rotate(0deg);
          opacity: 1;
        }
      }
    `
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [])

  const [time, setTime] = useState('')
  const formRef = useRef(null)
  const headingRef = useRef(null)
  const topLineRef = useRef(null)
  const bottomLineRef = useRef(null)

  const [dynamicHeading, setDynamicHeading] = useState("LET'S MAKE IT HAPPEN")
  const [topText, setTopText] = useState('Have a project in mind?')
  const [typedText, setTypedText] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()

      const formatted = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })

      setTime(formatted)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!topLineRef.current) return

    let observer
    let interval = null

    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]

        if (entry.isIntersecting) {
          let i = 0
          setTypedText('')

          if (interval) clearInterval(interval)

          interval = setInterval(() => {
            setTypedText((prev) => {
              if (i >= topText.length) {
                if (interval) clearInterval(interval)
                return topText
              }
              const next = topText.slice(0, i + 1)
              i++
              return next
            })
          }, 40)
        } else {
          // reset when leaving viewport
          if (interval) clearInterval(interval)
          setTypedText('')
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(topLineRef.current)

    return () => {
      observer.disconnect()
      if (interval) clearInterval(interval)
    }
  }, [topText])

  useEffect(() => {
    if (!topLineRef.current || !bottomLineRef.current) return

    gsap.killTweensOf([topLineRef.current, bottomLineRef.current])

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: headingRef.current,
        start: 'top 80%',
        end: 'top 30%',
        toggleActions: 'restart none restart none',
      },
    })

    tl.fromTo(
      topLineRef.current,
      { y: -80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
      }
    ).fromTo(
      bottomLineRef.current,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.4'
    )

    return () => {
      tl.scrollTrigger?.kill()
    }
  }, [dynamicHeading])

  useEffect(() => {
    if (!bottomLineRef.current) return

    const letters = bottomLineRef.current.querySelectorAll('.letter')

    gsap.fromTo(
      letters,
      {
        y: 40,
        opacity: 0,
        filter: 'blur(6px)',
      },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bottomLineRef.current,
          start: 'top 85%',
          end: 'top 30%',
          toggleActions: 'play reverse play reverse',
        },
      }
    )
  }, [dynamicHeading])

  useEffect(() => {
    if (!headingRef.current) return

    gsap.fromTo(
      headingRef.current,
      { opacity: 0.3, scale: 0.98 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: 'power2.out',
      }
    )
  }, [dynamicHeading])

  const sendEmail = (e) => {
    e.preventDefault()

    if (!formRef.current) return

    const form = formRef.current

    emailjs.send(
      'service_eqbf576',
      'template_sq4dc4k',
      {
        from_name: form.from_name.value,
        from_email: form.from_email.value,
        message: form.message.value,
      },
      'hhkIyDlye36-FQZSq'
    )
      .then(
        (result) => {
          console.log('SUCCESS:', result.text)
          setDynamicHeading('Awesome idea. Let\'s make it happen')
          setTopText('Got it. Let\'s build this')
          form.reset()
        },
        (error) => {
          console.log('FAILED:', error.text)
          setDynamicHeading('Oops! Something went wrong')
          setTopText('Try again or contact me directly.')
        }
      )
  }

  return (
    <section id="contact" className="min-h-screen py-16 md:py-28 px-4 sm:px-5 md:px-12 max-w-7xl mx-auto w-full flex flex-col justify-center overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 md:gap-6"
        >
          <p className="text-base sm:text-lg md:text-xl text-muted font-light flex items-center gap-1">
            {typedText}
            <span className="w-2 h-5 bg-indigo-500 animate-pulse"></span>
          </p>

          <h2 key={dynamicHeading} ref={headingRef} className="text-3xl sm:text-4xl md:text-7xl font-bold tracking-tight md:tracking-tighter uppercase leading-tight space-y-1 md:space-y-2 break-words">
            {dynamicHeading === "LET'S MAKE IT HAPPEN" ? (
              <>
                <div ref={topLineRef}>LET'S MAKE</div>
                <div ref={bottomLineRef}>
                  <span className="mr-4">IT</span>
                  {'HAPPEN'.split('').map((char, i) => (
                    <span
                      key={i}
                      className={`letter inline-block ${
                        char === 'N' ? 'text-indigo-400 animate-pulse' : ''
                      } ${
                        char === 'G' ? 'text-indigo-400' : ''
                      }`}
                      style={
                        char === 'G'
                          ? {
                              animation: 'drop 0.6s ease',
                            }
                          : {}
                      }
                    >
                      {char}
                    </span>
                  ))}
                  <span className="text-indigo-400">.</span>
                </div>
              </>
            ) : dynamicHeading === 'Looks interesting 👀' ? (
              <>
                <div ref={topLineRef}>LOOKS</div>
                <div ref={bottomLineRef}>
                  {'INTERESTING'.split('').map((char, i) => (
                    <span
                      key={i}
                      className={`letter inline-block ${
                        char === 'G' ? 'text-indigo-400 animate-pulse' : ''
                      }`}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </>
            ) : dynamicHeading === "Let's make this real." ? (
              <>
                <div ref={topLineRef}>LET'S MAKE</div>
                <div ref={bottomLineRef}>
                  {'THIS REAL'.split('').map((char, i) => (
                    <span
                      key={i}
                      className={`letter inline-block ${
                        char === 'L'
                          ? 'text-indigo-400 animate-bounce'
                          : ''
                      } ${char === ' ' ? 'mr-4' : ''}`}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              dynamicHeading
            )}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-5 md:gap-6 lg:justify-center"
        >
          <form
            ref={formRef}
            className="flex flex-col gap-6 md:gap-8 w-full max-w-full sm:max-w-md lg:ml-auto"
            onSubmit={sendEmail}
          >
            <div className="group relative">
              <input
                type="text"
                name="from_name"
                placeholder="Name"
                className="w-full bg-transparent border-b border-white/20 py-3 md:py-4 outline-none focus:border-indigo-400 transition-colors font-light text-base md:text-lg placeholder:text-muted/50"
              />
            </div>
            <div className="group relative">
              <input
                type="email"
                name="from_email"
                placeholder="Email address"
                className="w-full bg-transparent border-b border-white/20 py-3 md:py-4 outline-none focus:border-indigo-400 transition-colors font-light text-base md:text-lg placeholder:text-muted/50"
              />
            </div>
            <div className="group relative">
              <textarea
                name="message"
                placeholder="Message"
                rows={3}
                onChange={(e) => {
                  const value = e.target.value

                  if (value.length === 0) {
                    setDynamicHeading("LET'S MAKE IT HAPPEN")
                    setTopText('Have a project in mind?')
                  } else if (value.length <= 10) {
                    setDynamicHeading('Looks interesting 👀')
                    setTopText('Hmm… tell me more.')
                  } else {
                    setDynamicHeading("Let's make this real.")
                    setTopText('This could be something big.')
                  }
                }}
                className="w-full bg-transparent border-b border-white/20 py-3 md:py-4 outline-none focus:border-indigo-400 transition-colors font-light text-base md:text-lg placeholder:text-muted/50 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="group flex items-center justify-between border border-white/20 rounded-full px-6 md:px-8 py-3 md:py-4 mt-4 hover:bg-white hover:text-black transition-all duration-300 active:scale-95"
            >
              <span className="text-lg font-medium tracking-wide">Get a quote</span>
              <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
