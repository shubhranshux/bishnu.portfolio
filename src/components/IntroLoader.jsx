import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const greetings = ['Hello']
const storyLines = ['I build things.', 'I solve problems.', 'I design experiences.']

const GREET_VIS = 550
const GREET_FADE = 0.28
const TYPE_SPEED_MIN = 40
const TYPE_SPEED_MAX = 70
const LINE_PAUSE = 400
const CURSOR_HOLD = 800
const EXIT_DUR = 0.5

// Synthesize a soft keyboard click via Web Audio API
function createTypeSoundPlayer() {
  let audioCtx = null

  return () => {
    try {
      if (!audioCtx) audioCtx = new AudioContext()
      const ctx = audioCtx

      // Short noise burst → soft mechanical click
      const bufferLen = Math.floor(ctx.sampleRate * 0.012) // 12ms
      const buffer = ctx.createBuffer(1, bufferLen, ctx.sampleRate)
      const data = buffer.getChannelData(0)

      for (let i = 0; i < bufferLen; i++) {
        // Decaying white noise
        const t = i / bufferLen
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 4) * 0.3
      }

      const source = ctx.createBufferSource()
      source.buffer = buffer

      // Bandpass filter → make it sound like a key
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.value = 1800 + Math.random() * 600 // slight variation
      filter.Q.value = 1.2

      // Very low volume
      const gain = ctx.createGain()
      gain.gain.value = 0.08 + Math.random() * 0.04 // 0.08–0.12

      source.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      source.start()
    } catch {
      // Audio not available — fail silently
    }
  }
}

export default function IntroLoader({ onComplete }) {
  const [phase, setPhase] = useState('greetings')
  const [greetIdx, setGreetIdx] = useState(0)
  const [showGreet, setShowGreet] = useState(true)

  // Typewriter state
  const [typedLines, setTypedLines] = useState([])
  const [currentLineIdx, setCurrentLineIdx] = useState(0)
  const [currentCharIdx, setCurrentCharIdx] = useState(0)
  const [showCursor, setShowCursor] = useState(true)

  const playTypeSound = useRef(() => {})

  // Initialize audio on first user-visible render
  useEffect(() => {
    playTypeSound.current = createTypeSoundPlayer()
  }, [])

  // Greetings — fast flashes
  useEffect(() => {
    if (phase !== 'greetings') return
    const t = setTimeout(() => setShowGreet(false), GREET_VIS)
    return () => clearTimeout(t)
  }, [phase, greetIdx])

  useEffect(() => {
    if (phase !== 'greetings' || showGreet) return
    const t = setTimeout(() => {
      if (greetIdx < greetings.length - 1) {
        setGreetIdx((i) => i + 1)
        setShowGreet(true)
      } else {
        setPhase('story')
      }
    }, GREET_FADE * 1000)
    return () => clearTimeout(t)
  }, [phase, showGreet, greetIdx])

  // Typewriter effect with sound
  useEffect(() => {
    if (phase !== 'story') return
    if (currentLineIdx >= storyLines.length) {
      // All lines typed — hold cursor then exit
      const t = setTimeout(() => {
        setShowCursor(false)
        setPhase('exit')
      }, CURSOR_HOLD)
      return () => clearTimeout(t)
    }

    const line = storyLines[currentLineIdx]

    if (currentCharIdx <= line.length) {
      // Type next character
      const speed = TYPE_SPEED_MIN + Math.random() * (TYPE_SPEED_MAX - TYPE_SPEED_MIN)
      const t = setTimeout(() => {
        if (currentCharIdx < line.length) {
          playTypeSound.current()
        }
        setTypedLines((prev) => {
          const updated = [...prev]
          updated[currentLineIdx] = line.slice(0, currentCharIdx + 1)
          return updated
        })
        setCurrentCharIdx((c) => c + 1)
      }, currentCharIdx === 0 && currentLineIdx === 0 ? 300 : speed)
      return () => clearTimeout(t)
    }

    // Line complete — pause, then start next line
    const t = setTimeout(() => {
      setCurrentLineIdx((l) => l + 1)
      setCurrentCharIdx(0)
    }, LINE_PAUSE)
    return () => clearTimeout(t)
  }, [phase, currentLineIdx, currentCharIdx])

  // Exit → done
  useEffect(() => {
    if (phase !== 'exit') return
    const t = setTimeout(() => setPhase('done'), EXIT_DUR * 1000 + 50)
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase === 'done') onComplete()
  }, [phase, onComplete])

  if (phase === 'done') return null

  return (
    <motion.div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black"
      style={{
        fontFamily:
          "'Inter','Noto Sans','Noto Sans Devanagari','Noto Sans Oriya',system-ui,sans-serif",
      }}
      animate={phase === 'exit' ? { opacity: 0 } : { opacity: 1 }}
      transition={phase === 'exit' ? { duration: EXIT_DUR, ease: 'easeInOut' } : undefined}
    >
      {/* Greetings */}
      {phase === 'greetings' && (
        <div className="flex items-center justify-center">
          {showGreet && (
            <motion.h1
              key={greetings[greetIdx]}
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.02, filter: 'blur(6px)' }}
              transition={{ duration: GREET_FADE, ease: 'easeInOut' }}
              className="text-4xl md:text-6xl font-semibold text-white select-none"
            >
              {greetings[greetIdx]}
              <span className="text-indigo-400">.</span>
            </motion.h1>
          )}
        </div>
      )}

      {/* Story — typewriter effect */}
      {(phase === 'story' || phase === 'exit') && (
        <div className="flex flex-col items-start gap-2 md:gap-3 px-6 max-w-xl">
          {storyLines.map((line, i) => {
            const typed = typedLines[i] || ''
            if (i > currentLineIdx) return null // Not started yet

            return (
              <p
                key={line}
                className="text-xl md:text-3xl font-medium text-zinc-200 select-none font-mono tracking-tight"
              >
                {typed}
                {/* Blinking cursor on the active line */}
                {i === currentLineIdx && showCursor && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
                    className="inline-block w-[3px] h-[1.1em] bg-indigo-400 ml-[2px] align-middle"
                  />
                )}
                {/* Static cursor at the end after all lines done */}
                {i === storyLines.length - 1 &&
                  currentLineIdx >= storyLines.length &&
                  showCursor && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
                      className="inline-block w-[3px] h-[1.1em] bg-indigo-400 ml-[2px] align-middle"
                    />
                  )}
              </p>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}
