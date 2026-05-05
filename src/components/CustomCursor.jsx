import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const colors = ['#6366f1', '#7c83f6', '#8b5cf6', '#a78bfa']
  const trailRef = useRef([])

  useEffect(() => {
    // Disable custom cursor on mobile
    if (window.innerWidth < 768) {
      return
    }
    const dots = trailRef.current

    const positions = dots.map(() => ({ x: 0, y: 0 }))

    const moveCursor = (e) => {
      positions[0].x = e.clientX
      positions[0].y = e.clientY
    }

    const animate = () => {
      for (let i = 0; i < positions.length; i++) {
        const current = positions[i]
        const next = positions[i + 1] || positions[0]

        current.x += (next.x - current.x) * 0.15
        current.y += (next.y - current.y) * 0.15

        gsap.set(dots[i], {
          x: current.x,
          y: current.y,
          background: colors[i % colors.length],
          scale: 1 - i * 0.08,
        })
      }

      requestAnimationFrame(animate)
    }

    animate()
    window.addEventListener('mousemove', moveCursor)

    const hoverEls = document.querySelectorAll('a, button')

    const handleEnter = () => {
      trailRef.current.forEach((dot) => {
        gsap.to(dot, {
          scale: 2,
          x: '+=' + (Math.random() * 30 - 15),
          y: '+=' + (Math.random() * 30 - 15),
          background: '#8b5cf6',
          duration: 0.3,
          ease: 'power2.out',
        })
      })
    }

    const handleLeave = () => {
      trailRef.current.forEach((dot, i) => {
        gsap.to(dot, {
          scale: 1 - i * 0.08,
          background: colors[i % colors.length],
          duration: 0.4,
          ease: 'power3.out',
        })
      })
    }

    hoverEls.forEach((el) => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })

    return () => {
      window.removeEventListener('mousemove', moveCursor)

      hoverEls.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter)
        el.removeEventListener('mouseleave', handleLeave)
      })
    }
  }, [])

  return (
    <>
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) trailRef.current[i] = el
          }}
          className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9999]"
          style={{
            transform: 'translate(-50%, -50%)',
            opacity: 1 - i * 0.12,
          }}
        />
      ))}
    </>
  )
}
