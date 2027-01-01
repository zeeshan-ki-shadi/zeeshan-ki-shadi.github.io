import { isPhone } from '../lib/device'

interface OrnamentProps {
  className?: string
}

const petals = [
  { left: '6%', delay: '0s', duration: '9s', color: '#b4233a' },
  { left: '18%', delay: '1.4s', duration: '11s', color: '#d0892f' },
  { left: '31%', delay: '0.6s', duration: '10s', color: '#e8b7b0' },
  { left: '47%', delay: '2.2s', duration: '12s', color: '#8b1e2d' },
  { left: '62%', delay: '0.9s', duration: '9.5s', color: '#c9a45a' },
  { left: '74%', delay: '1.8s', duration: '11.5s', color: '#b4233a' },
  { left: '86%', delay: '0.3s', duration: '10.5s', color: '#e8b7b0' },
  { left: '12%', delay: '3.1s', duration: '13s', color: '#d0892f' },
  { left: '54%', delay: '2.7s', duration: '12.5s', color: '#8b1e2d' },
  { left: '91%', delay: '3.6s', duration: '10.8s', color: '#c9a45a' },
]

export function FloralDivider({ className = '' }: OrnamentProps) {
  return (
    <svg className={className} viewBox="0 0 240 28" fill="none" aria-hidden="true">
      <path d="M8 14h78" stroke="currentColor" strokeWidth="0.8" />
      <path d="M154 14h78" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M120 7c5 3.4 8.5 7 8.5 7s-3.5 3.6-8.5 7c-5-3.4-8.5-7-8.5-7s3.5-3.6 8.5-7Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="120" cy="14" r="1.6" fill="currentColor" />
    </svg>
  )
}

export function CornerFlourish({ className = '' }: OrnamentProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M8 56c2-22 14-38 40-46" stroke="currentColor" strokeWidth="1.2" />
      <path d="M16 50c8-10 16-14 28-16" stroke="#c9a45a" strokeWidth="0.8" />
      <circle cx="18" cy="22" r="5" fill="#b4233a" />
      <circle cx="28" cy="16" r="4" fill="#d0892f" />
      <circle cx="14" cy="32" r="3.5" fill="#e8b7b0" />
      <path d="M22 28c6-8 14-8 18-2" stroke="#2f6b3a" strokeWidth="1" />
    </svg>
  )
}

export function MonogramSeal({ className = '' }: OrnamentProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="0.6" />
      <text
        x="60"
        y="72"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Great Vibes, cursive"
        fontSize="42"
      >
        SZ
      </text>
    </svg>
  )
}

export function PetalField({ overlay = false }: { overlay?: boolean }) {
  return (
    <div className={`petal-rain${overlay ? ' petal-rain-overlay' : ''}`} aria-hidden="true">
      {petals.slice(0, isPhone ? 5 : petals.length).map((petal) => (
        <span
          key={`${petal.left}-${petal.delay}`}
          className="petal"
          style={{
            left: petal.left,
            background: petal.color,
            animationDelay: `-${petal.delay}, -${petal.delay}`,
            animationDuration: `${petal.duration}, 3.2s`,
          }}
        />
      ))}
      {petals.slice(0, isPhone ? 0 : 6).map((petal) => (
        <svg
          key={`flower-${petal.left}`}
          className="falling-flower"
          viewBox="0 0 32 32"
          style={{
            left: `calc(${petal.left} + 4%)`,
            color: petal.color,
            animationDelay: `calc(${petal.delay} * -2 - 3s), -${petal.delay}`,
            animationDuration: `${petal.duration}, 4s`,
          }}
        >
          <circle cx="16" cy="8" r="5" fill="currentColor" />
          <circle cx="24" cy="14" r="5" fill="currentColor" />
          <circle cx="21" cy="23" r="5" fill="currentColor" />
          <circle cx="11" cy="23" r="5" fill="currentColor" />
          <circle cx="8" cy="14" r="5" fill="currentColor" />
          <circle cx="16" cy="16" r="3.2" fill="#f0d48a" />
        </svg>
      ))}
    </div>
  )
}

export function FloralCorners() {
  return (
    <>
      <CornerFlourish className="pointer-events-none absolute left-1 top-1 h-14 w-14" />
      <CornerFlourish className="pointer-events-none absolute right-1 top-1 h-14 w-14 -scale-x-100" />
      <CornerFlourish className="pointer-events-none absolute bottom-1 left-1 h-14 w-14 -scale-y-100" />
      <CornerFlourish className="pointer-events-none absolute right-1 bottom-1 h-14 w-14 -scale-100" />
    </>
  )
}
