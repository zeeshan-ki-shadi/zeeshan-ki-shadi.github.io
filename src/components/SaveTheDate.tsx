import { motion, useReducedMotion } from 'framer-motion'
import { guestEvents, hasSehraBandi } from '../data/guest'
import { sehraBandi, wedding } from '../data/wedding'
import { FloralDivider } from './Ornaments'
import { Reveal } from './Reveal'
import { CardFlorals } from './CardFlorals'

export function SaveTheDate() {
  const reduceMotion = useReducedMotion()

  return (
    <Reveal id="save-the-date" className="px-4 py-4">
      <div className="invite-card relative text-center">
        <CardFlorals />
        <div className="card-copy">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-gold">
            Mark your calendars
          </p>
          <h2 className="mt-2 font-serif text-[2.1rem] italic text-maroon">Save the Date</h2>
          <p className="mt-2 font-serif text-base text-muted">
            {wedding.groomShortName} · {wedding.brideName}
          </p>
          <FloralDivider className="mx-auto mt-4 h-6 w-40 text-champagne" />
          <div className="mt-6 flex justify-center gap-2">
            {guestEvents.map((event, index) => (
              <motion.a
                key={event.id}
                href={`#${event.id}`}
                className="max-w-36 flex-1 rounded-2xl border border-champagne/30 bg-white/55 px-2 py-4 transition hover:border-champagne hover:bg-white/80"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * index, duration: 0.45 }}
                whileHover={reduceMotion ? undefined : { y: -3 }}
              >
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
                  {event.name}
                </p>
                <p className="mt-2 font-serif text-3xl text-ink">{event.dateISO.slice(-2)}</p>
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-muted">
                  Jan 2027
                </p>
                <p className="mt-2 font-serif text-xs text-muted">{event.dayLabel}</p>
              </motion.a>
            ))}
          </div>
          {hasSehraBandi ? (
            <a
              href="#sehra-bandi"
              className="mt-4 inline-block font-sans text-xs font-medium tracking-[0.16em] text-maroon uppercase"
            >
              Sehra Bandi · {sehraBandi.startTime}
            </a>
          ) : null}
        </div>
      </div>
    </Reveal>
  )
}
