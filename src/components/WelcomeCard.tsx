import { dateRangeLabel } from '../data/guest'
import { wedding } from '../data/wedding'
import { asset } from '../lib/asset'
import { CardFlorals } from './CardFlorals'
import { CoupleScene } from './CoupleScene'
import { Chandelier } from './invitation/Chandelier'
import { FloralDivider } from './Ornaments'

/** Used both inside the envelope and on the page, so one can hand over to the other. */
export function WelcomeCard() {
  return (
    <div className="invite-card">
      <CardFlorals />
      <div className="card-copy card-copy-hero">
        <Chandelier />
        <p className="font-arabic text-2xl leading-relaxed text-gold">{wedding.bismillah}</p>
        <p className="mt-5 font-script text-5xl text-maroon">Wedding Invitation</p>
        <p className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
          Together with their families
        </p>
        <h2 className="mt-4 font-serif text-[2.1rem] leading-tight text-maroon">{wedding.groomName}</h2>
        <p className="mt-3 font-serif text-sm italic text-muted">{wedding.familyLine}</p>
        <p className="mt-4 font-serif text-xl text-champagne">&</p>
        <h2 className="mt-3 font-serif text-[1.55rem] leading-tight text-ink">{wedding.brideName}</h2>
        <FloralDivider className="mx-auto mt-6 h-6 w-44 text-champagne" />
        <p className="mx-auto mt-5 max-w-sm font-serif text-lg leading-relaxed text-ink">
          {wedding.invitationMessage}
        </p>
        <p className="mt-5 font-sans text-xs uppercase tracking-[0.28em] text-muted">
          {wedding.city} · {dateRangeLabel}
        </p>
      </div>
      <CoupleScene
        src={asset('illustrations/couple-cover.webp')}
        theme="cover"
        alt="Illustration of the groom and bride with faces hidden"
        tall
      />
    </div>
  )
}
