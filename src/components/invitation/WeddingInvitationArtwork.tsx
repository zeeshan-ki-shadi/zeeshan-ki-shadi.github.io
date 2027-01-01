import { useRef, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'
import { invitationArtworkThemes, type ArtworkTheme } from '../../data/invitationThemes'
import { wedding } from '../../data/wedding'
import { Chandelier } from './Chandelier'
import { DetailIcon, GoldFrame, HeartDivider } from './Ornamentation'

interface WeddingInvitationArtworkProps {
  theme: ArtworkTheme
  title?: string
  dayLabel: string
  dateLabel: string
  timeLines: string[]
  venueName: string
  addressLines: string[]
  download?: boolean
  showBride?: boolean
}

/** Stagger position of an element in the entrance animation. */
function step(index: number): CSSProperties {
  return { '--step': index } as CSSProperties
}

const [groomFirst, ...groomRest] = wedding.groomName.split(' ')
const [brideFirst, brideRest] = wedding.brideName.split(' of ')

export function WeddingInvitationArtwork({
  theme,
  title,
  dayLabel,
  dateLabel,
  timeLines,
  venueName,
  addressLines,
  download = false,
  showBride = true,
}: WeddingInvitationArtworkProps) {
  const palette = invitationArtworkThemes[theme]
  const heading = title ?? palette.title
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  const motionClass = download ? '' : ` invite-artwork-animate${inView ? ' is-visible' : ''}`

  return (
    <article
      ref={ref}
      className={`invite-artwork invite-artwork-${theme}${download ? ' invite-artwork-download' : ''}${motionClass}`}
      style={
        {
          '--paper': palette.paper,
          '--paper-edge': palette.paperEdge,
          '--ink': palette.ink,
          '--accent': palette.accent,
          '--script': palette.script,
          '--plaque': palette.plaque,
          '--gold': palette.gold,
        } as CSSProperties
      }
    >
      <div className="invite-canvas">
        <GoldFrame />
        <Chandelier />

        {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
          <div key={corner} className={`invite-floral invite-floral-${corner}`}>
            <img src={palette.cornerFloralSrc} alt="" loading={download ? 'eager' : 'lazy'} decoding="async" />
          </div>
        ))}

        <figure className="invite-couple" data-anim="couple" style={step(3)}>
          <img
            src={palette.coupleSrc}
            alt="Illustrated bride and groom in ceremony attire"
            loading="eager"
            decoding="async"
          />
        </figure>

        <div className="invite-column">
          <p className="invite-intro" data-anim style={step(1)}>
            Together with our families
            <br />
            we joyfully invite you to
            <br />
            celebrate our
          </p>

          <div className="invite-heading" data-anim="write" style={step(2)}>
            <h2 className={`invite-title${heading.length > 8 ? ' invite-title-long' : ''}`}>{heading}</h2>
            <HeartDivider />
          </div>

          <div className="invite-names" data-anim="write" style={step(3)}>
            <p>
              {groomFirst}
              <br />
              {groomRest.join(' ')}
            </p>
            {showBride ? (
              <>
                <p className="invite-amp">&amp;</p>
                <p>
                  {brideFirst} of
                  <br />
                  {brideRest}
                </p>
              </>
            ) : null}
          </div>

          <dl className="invite-details">
            <div className="invite-detail" data-anim="slide" style={step(4)}>
              <DetailIcon name="date" />
              <div>
                <dt>Date</dt>
                <dd className="invite-detail-main">{dateLabel}</dd>
                <dd>{dayLabel}</dd>
              </div>
            </div>
            <div className="invite-detail" data-anim="slide" style={step(5)}>
              <DetailIcon name="venue" />
              <div>
                <dt>Venue</dt>
                <dd className="invite-detail-main">{venueName}</dd>
                <dd>{addressLines.join(', ')}</dd>
              </div>
            </div>
            <div className="invite-detail" data-anim="slide" style={step(6)}>
              <DetailIcon name="time" />
              <div>
                <dt>Time</dt>
                {timeLines.map((line) => (
                  <dd key={line} className="invite-detail-main">
                    {line}
                  </dd>
                ))}
              </div>
            </div>
          </dl>
        </div>

        <div className="invite-plaque" data-anim="pop" style={step(7)}>
          <p>
            We look forward to celebrating this special evening with you and making beautiful memories together.
          </p>
          <span aria-hidden="true">♥</span>
        </div>
      </div>
    </article>
  )
}
