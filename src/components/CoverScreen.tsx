import { useRef, useState, type CSSProperties } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { wedding } from '../data/wedding'
import { Backdrop } from './Backdrop'
import { WelcomeCard } from './WelcomeCard'

interface CoverScreenProps {
  onBeginOpen: () => void
  /** Build the page underneath, ready to receive the card. */
  onPrepare: () => void
  onOpen: () => void
}

type OpenPhase = 'idle' | 'unseal' | 'flap' | 'rise' | 'land'

interface Flight {
  /** Where the card ends up: exactly over the welcome card on the page. */
  left: number
  top: number
  width: number
  /** Screen height below the envelope's mouth, hidden while the card slides out. */
  below: number
  start: { x: number; y: number; scale: number; rotate: number }
  peek: { x: number; y: number; scale: number; rotate: number }
}

const ease = [0.22, 1, 0.36, 1] as const
const glide = [0.65, 0, 0.25, 1] as const
const settle = [0.45, 0, 0.15, 1] as const

const sparks = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2
  const reach = 90 + (i % 3) * 45
  return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, delay: (i % 4) * 0.03 }
})

function wait(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function nextFrame() {
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve))
  })
}

export function CoverScreen({ onBeginOpen, onPrepare, onOpen }: CoverScreenProps) {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<OpenPhase>('idle')
  const [flight, setFlight] = useState<Flight | null>(null)
  const envelope = useRef<HTMLDivElement>(null)
  const opening = phase !== 'idle'
  const flapOpen = phase === 'flap' || phase === 'rise' || phase === 'land'
  const landing = phase === 'land'

  function planFlight(): Flight | null {
    const target = document.querySelector('#welcome .invite-card')?.getBoundingClientRect()
    const mouth = envelope.current?.getBoundingClientRect()
    if (!target || !mouth) {
      return null
    }
    const scale = (mouth.width * 0.86) / target.width
    const x = mouth.left + mouth.width / 2 - (target.left + target.width / 2)
    return {
      left: target.left,
      top: target.top,
      width: target.width,
      below: window.innerHeight - mouth.top - 8,
      start: { x, y: mouth.top + 20 - target.top, scale: scale * 0.92, rotate: 0 },
      peek: { x, y: Math.max(20, mouth.top - 340) - target.top, scale, rotate: -3 },
    }
  }

  async function handleOpen() {
    if (phase !== 'idle') {
      return
    }

    onBeginOpen()

    if (reduceMotion) {
      onOpen()
      return
    }

    setPhase('unseal')
    await wait(420)
    setPhase('flap')
    await wait(620)
    // The page was built before the tap, so this only has to show it.
    window.scrollTo(0, 0)
    onPrepare()
    await nextFrame()
    const plan = planFlight()
    if (!plan) {
      onOpen()
      return
    }
    setFlight(plan)
    setPhase('rise')
    await wait(850)
    setPhase('land')
    await wait(1450)
    onOpen()
  }

  return (
    <motion.section
      className="fixed inset-0 z-50 overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      aria-label="Wedding invitation envelope"
    >
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: landing ? 0 : 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        <Backdrop follow={false} />
      </motion.div>

      <motion.div
        className="cover-stage"
        animate={
          landing ? { opacity: 0, y: 160, scale: 0.85 } : { opacity: 1, y: 0, scale: phase === 'unseal' ? 1.06 : 1 }
        }
        transition={{ duration: 0.9, ease: glide }}
      >
        <motion.div
          className="text-center"
          animate={{ opacity: opening ? 0 : 1, y: opening ? -16 : 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="cover-title">Wedding Invitation</p>
          <p className="mt-3 font-sans text-[11px] tracking-[0.28em] text-[#f0d48a] uppercase">
            {wedding.groomShortName} · {wedding.brideName}
          </p>
        </motion.div>

        <div ref={envelope} className="envelope-scene">
          <span className="envelope-rays" aria-hidden="true" />
          {flapOpen ? (
            <motion.span
              className="envelope-burst"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: [0, 0.95, 0], scale: 2.2 }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
            />
          ) : null}
          <div className={`envelope-float${opening ? ' is-still' : ''}`}>
            <button
              type="button"
              onClick={handleOpen}
              disabled={opening}
              aria-label="Open wedding invitation envelope"
              className="envelope"
            >
              <span className="envelope-back" />
              <span className="envelope-liner" />
              <span className="envelope-pocket">
                <svg viewBox="0 0 360 250" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 250 158 112M360 250 202 112" />
                  <rect x="9" y="9" width="342" height="232" rx="6" />
                </svg>
              </span>
              <motion.span
                className="envelope-flap"
                initial={false}
                animate={{ rotateX: flapOpen ? -178 : 0, zIndex: flapOpen ? 1 : 6 }}
                transition={{ duration: 0.75, ease: glide }}
              >
                <svg viewBox="0 0 360 150" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 1 180 149 360 1M18 1 180 134 342 1" />
                </svg>
              </motion.span>
              <span className="envelope-names">
                <span className="font-script text-3xl text-[#fbeed0]">{wedding.groomShortName}</span>
                <span className="mt-1 font-serif text-[10px] tracking-[0.3em] text-[#f0d48a] uppercase">
                  You are invited
                </span>
              </span>
              <span className={`wax-seal${opening ? ' is-broken' : ''}`} aria-hidden="true">
                {['wax-left', 'wax-right'].map((half) => (
                  <span key={half} className={`wax-half ${half}`}>
                    <svg viewBox="0 0 100 100">
                      <path d="M31 36C33 28 41 31 50 31H68L33 69H52C61 69 68 73 70 64M41 50H60" />
                    </svg>
                  </span>
                ))}
              </span>
            </button>
          </div>
          {opening
            ? sparks.map((spark, i) => (
                <motion.span
                  key={i}
                  className="envelope-spark"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                  animate={{ x: spark.x, y: spark.y, opacity: 0, scale: 1.3 }}
                  transition={{ duration: 0.9, delay: spark.delay, ease }}
                />
              ))
            : null}
        </div>

        <motion.div className="flex flex-col items-center" animate={{ opacity: opening ? 0 : 1 }}>
          <p className="cover-hint">Tap the envelope to open</p>
          <p className="mt-4 font-arabic text-xl text-[#f0d48a]">{wedding.bismillah}</p>
        </motion.div>
      </motion.div>

      {flight ? (
        <motion.div
          className="pointer-events-none absolute inset-0 z-20"
          initial={{ clipPath: `inset(0px 0px ${flight.below}px 0px)` }}
          animate={{ clipPath: `inset(0px 0px ${landing ? 0 : flight.below}px 0px)` }}
          transition={{ duration: 0.5, ease: glide }}
        >
          <motion.div
            className="flying-card"
            style={{ left: flight.left, top: flight.top, width: flight.width } as CSSProperties}
            initial={flight.start}
            animate={landing ? { x: 0, y: 0, scale: 1, rotate: 0 } : flight.peek}
            transition={landing ? { duration: 1.4, ease: settle } : { duration: 1.05, ease }}
          >
            <WelcomeCard />
          </motion.div>
        </motion.div>
      ) : null}
    </motion.section>
  )
}
