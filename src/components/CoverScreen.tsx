import { asset } from '../lib/asset'
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { dateRangeLabel } from '../data/guest'
import { wedding } from '../data/wedding'
import { PetalField } from './Ornaments'
import { Backdrop } from './Backdrop'
import { CardFlorals } from './CardFlorals'

interface CoverScreenProps {
  onBeginOpen: () => void
  onOpen: () => void
}

type OpenPhase = 'idle' | 'unseal' | 'flap' | 'emerge'

const ease = [0.22, 1, 0.36, 1] as const
function wait(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export function CoverScreen({ onBeginOpen, onOpen }: CoverScreenProps) {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<OpenPhase>('idle')
  const opening = phase !== 'idle'
  const flapOpen = phase === 'flap' || phase === 'emerge'
  const emerged = phase === 'emerge'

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
    await wait(320)
    setPhase('flap')
    await wait(620)
    setPhase('emerge')
    await wait(2100)
    onOpen()
  }

  return (
    <motion.section
      className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden bg-[#2c1014]"
      initial={false}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      aria-label="Wedding invitation envelope"
    >
      <div
        className="cover-photo fixed inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${asset('illustrations/theme-cover-bg.jpg')})` }}
      />
      <div className="fixed inset-0 bg-[#2c1014]/45" />
      <Backdrop seeThrough />
      <PetalField overlay />

      <div className="cover-stage">
        <motion.p
          className="font-script text-[2.6rem] leading-none text-[#f8f1e4] drop-shadow"
          animate={{ opacity: opening ? 0 : 1, y: opening ? -8 : 0 }}
          transition={{ duration: 0.45, ease }}
        >
          Wedding Invitation
        </motion.p>
        <motion.p
          className="mt-3 font-sans text-[11px] tracking-[0.28em] text-[#f0d48a] uppercase"
          animate={{ opacity: opening ? 0 : 1 }}
        >
          {wedding.groomShortName} · {wedding.brideName}
        </motion.p>

        <div className="envelope-scene relative mt-8 h-[560px]">
          {!emerged ? (
            <div className="envelope-peek-wrap">
              <motion.div
                className="envelope-peek"
                animate={
                  reduceMotion
                    ? { y: 0 }
                    : flapOpen
                      ? { y: -18, opacity: 0 }
                      : { y: [0, -7, 0] }
                }
                transition={
                  flapOpen
                    ? { duration: 0.45, ease }
                    : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <span>Open me</span>
              </motion.div>
            </div>
          ) : null}

          {emerged ? (
            <div className="emerge-clip">
              <motion.article
                className="cover-card"
                initial={{ x: '-50%', y: 420, scale: 0.9 }}
                animate={{ x: '-50%', y: 0, scale: 1 }}
                transition={{ duration: 1.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <CardFlorals />
                <p className="font-sans text-[10px] font-semibold tracking-[0.24em] text-gold uppercase">
                  Together with their families
                </p>
                <h2 className="mt-2 font-script text-[2.6rem] leading-tight text-maroon">Wedding Invitation</h2>
                <p className="mt-2 font-script text-2xl text-ink">{wedding.groomName}</p>
                <p className="font-serif text-lg text-champagne">&amp;</p>
                <p className="font-script text-2xl text-ink">{wedding.brideName}</p>
                <p className="mt-2 font-serif text-sm font-semibold text-muted">
                  {dateRangeLabel} · {wedding.city}
                </p>
                <img src={asset('illustrations/couple-cover.png')} alt="" />
              </motion.article>
            </div>
          ) : null}

          <motion.div
            className="envelope-float"
            animate={
              opening
                ? {
                    y: emerged ? 60 : 0,
                    opacity: emerged ? 0 : 1,
                    scale: emerged ? 0.94 : 1,
                  }
                : reduceMotion
                  ? { y: 0 }
                  : { y: [0, -8, 0] }
            }
            transition={
              opening
                ? { duration: 1.4, delay: emerged ? 0.35 : 0, ease }
                : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
            }
          >
          <button
            type="button"
            onClick={handleOpen}
            disabled={opening}
            aria-label="Open wedding invitation envelope"
            className="envelope"
          >
            <span className="envelope-back" />
            <span className="envelope-liner" />
            <span className="envelope-left" />
            <span className="envelope-right" />
            <span className="envelope-bottom" />
            <motion.span
              className="envelope-flap"
              animate={{ rotateX: flapOpen ? -172 : 0, zIndex: flapOpen ? 2 : 6 }}
              transition={{ duration: 0.9, ease }}
            />
            <span className="envelope-front-copy">
              <span className="font-script text-2xl text-[#f8f1e4]">Zeeshan</span>
              <span className="mt-0.5 font-serif text-[10px] tracking-[0.18em] text-[#f0d48a] uppercase">Wedding Invitation</span>
            </span>
            <motion.span
              className="envelope-seal"
              animate={
                phase === 'idle' && !reduceMotion
                  ? { opacity: 1, scale: [1, 1.06, 1] }
                  : { opacity: 0, scale: 0.55 }
              }
              transition={
                phase === 'idle' && !reduceMotion
                  ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.4, ease }
              }
            >
              Z
            </motion.span>
          </button>
          </motion.div>
        </div>

        <motion.div
          className="mt-8 flex flex-col items-center"
          animate={{ opacity: opening ? 0 : 1 }}
        >
          <motion.span
            className="tap-cue"
            animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <p className="mt-3 font-sans text-xs tracking-[0.24em] text-[#f8f1e4] uppercase">
            Tap the envelope to open
          </p>
          <p className="mt-3 font-arabic text-lg text-[#f0d48a]">{wedding.bismillah}</p>
        </motion.div>
      </div>
    </motion.section>
  )
}
