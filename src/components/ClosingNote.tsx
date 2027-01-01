import { wedding } from '../data/wedding'
import { FloralDivider, MonogramSeal } from './Ornaments'
import { Reveal } from './Reveal'
import { CardFlorals } from './CardFlorals'

export function ClosingNote() {
  return (
    <Reveal id="closing" className="px-4 pb-16 pt-4 text-center">
      <div className="invite-card">
        <CardFlorals />
        <div className="card-copy">
          <MonogramSeal className="mx-auto h-16 w-16 text-champagne" />
          <h2 className="mt-4 font-serif text-[2.1rem] italic text-maroon">With dua</h2>
          <FloralDivider className="mx-auto mt-4 h-6 w-40 text-champagne" />
          <p className="mx-auto mt-5 max-w-sm font-serif text-lg leading-relaxed text-ink">
            {wedding.closingMessage}
          </p>
          <p className="mt-6 font-arabic text-xl leading-relaxed text-gold">{wedding.duaArabic}</p>
          <p className="mx-auto mt-3 max-w-sm font-serif text-sm italic leading-relaxed text-muted">
            {wedding.duaTranslation}
          </p>
          <p className="mt-8 font-serif text-2xl italic text-maroon">{wedding.groomShortName}</p>
          <p className="mt-1 font-serif text-base text-ink">& {wedding.brideName}</p>
        </div>
      </div>
    </Reveal>
  )
}
