import { asset } from '../lib/asset'
import { motion, useReducedMotion } from 'framer-motion'
import { dateRangeLabel } from '../data/guest'
import { wedding } from '../data/wedding'
import { CoupleScene } from './CoupleScene'
import { FloralDivider } from './Ornaments'
import { Chandelier } from './invitation/Chandelier'
import { CardFlorals } from './CardFlorals'

const ease = [0.22, 1, 0.36, 1] as const

export function InvitationIntro() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      id="welcome"
      className="px-4 pb-4 pt-6 text-center"
      initial={reduceMotion ? false : { opacity: 0, y: 48 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease }}
    >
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
          src={asset('illustrations/couple-cover.png')}
          theme="cover"
          alt="Illustration of the groom and bride with faces hidden"
          tall
        />
      </div>
    </motion.section>
  )
}
