import { formatAddress, sehraBandi } from '../data/wedding'
import { CopyAddress } from './CopyAddress'
import { Reveal } from './Reveal'
import { WeddingInvitationArtwork } from './invitation/WeddingInvitationArtwork'

export function SehraBandiCard() {
  const address = `${sehraBandi.venueName}, ${formatAddress(sehraBandi.addressLines)}`

  return (
    <Reveal id="sehra-bandi" className="theme-barat px-2.5 py-4">
      <WeddingInvitationArtwork
        theme="barat"
        title="Sehra Bandi"
        showBride={false}
        dayLabel={sehraBandi.dayLabel}
        dateLabel={sehraBandi.dateLabel}
        timeLines={[sehraBandi.startTime]}
        venueName={sehraBandi.venueName}
        addressLines={sehraBandi.addressLines}
      />
      <div className="invite-actions">
        <CopyAddress address={address} />
        <p className="text-center font-sans text-xs leading-relaxed text-muted">
          Please arrive for Sehra Bandi at 5:00 PM. The Barat celebration follows from 6:00 PM to 10:00 PM at Celebration Marquee.
        </p>
      </div>
    </Reveal>
  )
}
