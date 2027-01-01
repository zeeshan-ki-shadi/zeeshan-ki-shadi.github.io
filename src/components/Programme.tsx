import { motion, useReducedMotion } from 'framer-motion'
import { guestEvents, hasSehraBandi, programmeKicker } from '../data/guest'
import { sehraBandi } from '../data/wedding'
import { FloralDivider } from './Ornaments'
import { Reveal } from './Reveal'
import { CardFlorals } from './CardFlorals'

export function Programme() {
  const reduceMotion = useReducedMotion()
  const items = guestEvents.flatMap((event) => {
    const item = {
      href: `#${event.id}`,
      title: event.name,
      detail: `${event.dayLabel} · ${event.dateLabel} · ${event.startTime} – ${event.endTime}`,
      venue: event.venueName,
    }
    if (event.id !== 'barat' || !hasSehraBandi) {
      return [item]
    }
    const prelude = {
      href: '#sehra-bandi',
      title: sehraBandi.name,
      detail: `${sehraBandi.dayLabel} · ${sehraBandi.dateLabel} · ${sehraBandi.startTime}`,
      venue: sehraBandi.venueName,
    }
    return [prelude, item]
  })

  return (
    <Reveal id="programme" className="px-4 py-4">
      <div className="invite-card">
        <CardFlorals />
        <div className="card-copy">
          <div className="text-center">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-gold">
              {programmeKicker}
            </p>
            <h2 className="mt-2 font-serif text-[2.1rem] italic text-maroon">Wedding Programme</h2>
            <FloralDivider className="mx-auto mt-4 h-6 w-40 text-champagne" />
          </div>
          <ol className="mt-6 space-y-4">
            {items.map((item, index) => (
              <motion.li
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.07 * index, duration: 0.45 }}
              >
                <a
                  href={item.href}
                  className="flex gap-4 rounded-2xl border border-champagne/25 bg-white/55 px-4 py-4 text-left transition hover:border-champagne hover:bg-white/80"
                >
                  <span className="font-serif text-2xl text-champagne">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-serif text-xl text-ink">{item.title}</span>
                    <span className="mt-1 block font-sans text-xs leading-relaxed text-muted">
                      {item.detail}
                    </span>
                    <span className="mt-1 block font-sans text-xs text-gold">{item.venue}</span>
                  </span>
                </a>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  )
}
