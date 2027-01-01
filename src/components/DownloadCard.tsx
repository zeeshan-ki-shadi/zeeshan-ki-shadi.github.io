import { forwardRef } from 'react'
import { sehraBandi, type WeddingEvent } from '../data/wedding'
import { WeddingInvitationArtwork } from './invitation/WeddingInvitationArtwork'

interface DownloadCardProps {
  event: WeddingEvent
  qrDataUrl: string | null
}

export const DownloadCard = forwardRef<HTMLDivElement, DownloadCardProps>(
  function DownloadCard({ event, qrDataUrl: _qrDataUrl }, ref) {
    const timeLines =
      event.id === 'barat'
        ? [`Sehra Bandi  ${sehraBandi.startTime}`, `Barat  ${event.startTime} – ${event.endTime}`]
        : [`${event.startTime} – ${event.endTime}`]

    return (
      <div
        ref={ref}
        className="relative overflow-hidden"
        style={{
          width: 1080,
          height: 1620,
          background: '#f7f0e4',
        }}
      >
        <WeddingInvitationArtwork
          theme={event.theme}
          dayLabel={event.dayLabel}
          dateLabel={event.dateLabel}
          timeLines={timeLines}
          venueName={event.venueName}
          addressLines={event.addressLines}
          download
        />
      </div>
    )
  },
)
