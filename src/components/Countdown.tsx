import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { countdownLabel, countdownTargetISO } from '../data/guest'
import { getCountdownParts, padTime, type CountdownParts } from '../lib/countdown'
import { FloralDivider } from './Ornaments'
import { Reveal } from './Reveal'
import { CardFlorals } from './CardFlorals'

const units: Array<{ key: keyof Omit<CountdownParts, 'complete'>; label: string }> = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Mins' },
  { key: 'seconds', label: 'Secs' },
]

export function Countdown() {
  const reduceMotion = useReducedMotion()
  const [parts, setParts] = useState(() => getCountdownParts(countdownTargetISO))

  useEffect(() => {
    const timer = window.setInterval(() => {
      setParts(getCountdownParts(countdownTargetISO))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <Reveal id="countdown" className="px-4 py-4">
      <div className="invite-card text-center">
        <CardFlorals />
        <div className="card-copy">
          <h2 className="font-serif text-[2.1rem] italic text-maroon">Countdown</h2>
          <p className="mt-2 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
            {countdownLabel}
          </p>
          <FloralDivider className="mx-auto mt-4 h-6 w-40 text-champagne" />
          {parts.complete ? (
            <p className="mt-6 font-serif text-xl text-ink">The celebrations have begun.</p>
          ) : (
            <div className="mt-6 grid grid-cols-4 gap-2">
              {units.map((unit) => {
                const value = padTime(parts[unit.key])
                return (
                  <div
                    key={unit.key}
                    className="overflow-hidden rounded-2xl border border-champagne/30 bg-white/65 px-1 py-3"
                  >
                    <div className="relative h-8">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.p
                          key={value}
                          className="absolute inset-0 font-serif text-2xl text-ink"
                          initial={reduceMotion ? false : { y: 10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { y: -10, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                        >
                          {value}
                        </motion.p>
                      </AnimatePresence>
                    </div>
                    <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.18em] text-muted">
                      {unit.label}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </Reveal>
  )
}
