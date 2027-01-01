import { motion, useReducedMotion } from 'framer-motion'
import { formatAddress, type WeddingEvent } from '../data/wedding'
import { downloadCalendar } from '../lib/calendar'
import { CopyAddress } from './CopyAddress'
import { Reveal } from './Reveal'
import { WeddingInvitationArtwork } from './invitation/WeddingInvitationArtwork'

interface EventCardProps {
  event: WeddingEvent
  downloading: boolean
  onDownload: (event: WeddingEvent) => void
}

export function EventCard({ event, downloading, onDownload }: EventCardProps) {
  const reduceMotion = useReducedMotion()
  const address = formatAddress(event.addressLines)

  return (
    <Reveal id={event.id} className={`theme-${event.theme} px-2.5 py-4`}>
      <WeddingInvitationArtwork
        theme={event.theme}
        dayLabel={event.dayLabel}
        dateLabel={event.dateLabel}
        timeLines={[`${event.startTime} – ${event.endTime}`]}
        venueName={event.venueName}
        addressLines={event.addressLines}
      />

      <div className="invite-actions">
        <CopyAddress address={`${event.venueName}, ${address}`} />
        <motion.a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--event-accent)] px-5 font-sans text-sm font-semibold tracking-[0.14em] text-ivory uppercase"
          whileHover={reduceMotion ? undefined : { y: -1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        >
          Get Directions
        </motion.a>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => downloadCalendar(event)}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-champagne/60 bg-[#fffdf8] px-3 font-sans text-xs font-semibold tracking-[0.12em] text-ink uppercase"
          >
            Add to Calendar
          </button>
          <button
            type="button"
            onClick={() => onDownload(event)}
            disabled={downloading}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-champagne/60 bg-[#fffdf8] px-3 font-sans text-xs font-semibold tracking-[0.12em] text-ink uppercase disabled:opacity-60"
          >
            {downloading ? 'Preparing…' : 'Download Invitation'}
          </button>
        </div>
      </div>
    </Reveal>
  )
}
