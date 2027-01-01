import { useId } from 'react'

// Crystal tiers, top to bottom: centre height, half-width, bead count.
const tiers = [
  { y: 30, rx: 60, count: 17, drop: 9 },
  { y: 52, rx: 86, count: 23, drop: 12 },
  { y: 74, rx: 64, count: 19, drop: 11 },
  { y: 92, rx: 40, count: 12, drop: 10 },
  { y: 107, rx: 18, count: 6, drop: 9 },
]

const bulbs = [
  [18, 44], [52, 56], [90, 63], [130, 63], [172, 55], [214, 41],
  [386, 41], [428, 55], [470, 63], [510, 63], [548, 56], [582, 44],
] as const

export function Chandelier() {
  const id = useId()
  const crystal = `${id}-crystal`
  const glow = `${id}-glow`

  return (
    <svg className="invite-chandelier" viewBox="0 0 600 140" aria-hidden="true">
      <defs>
        <linearGradient id={crystal} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf4" />
          <stop offset="1" stopColor="#d9b56a" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#fff0b8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffd978" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="invite-glow" cx="300" cy="64" rx="150" ry="74" fill={`url(#${glow})`} opacity="0.55" />

      <path d="M2 30Q110 96 250 22M350 22Q490 96 598 30" fill="none" stroke="#b9924a" strokeWidth="1" />
      {bulbs.map(([x, y], index) => (
        <g key={x} className="invite-bulb" style={{ animationDelay: `${(index % 5) * -0.55}s` }}>
          <circle cx={x} cy={y} r="9" fill={`url(#${glow})`} />
          <circle cx={x} cy={y} r="2.4" fill="#fff6d2" />
        </g>
      ))}

      <path d="M300 0v30M300 4 240 30M300 4l60 26" stroke="#a7843d" strokeWidth="1.4" fill="none" />
      {tiers.map((tier) => (
        <g key={tier.y}>
          <ellipse cx="300" cy={tier.y} rx={tier.rx} ry="5" fill="none" stroke="#b9924a" strokeWidth="2.2" />
          {Array.from({ length: tier.count }, (_, index) => {
            const angle = (Math.PI * index) / (tier.count - 1)
            const x = 300 - Math.cos(angle) * tier.rx
            const y = tier.y + Math.sin(angle) * 6
            const length = tier.drop + (index % 2) * 5
            return (
              <g key={index}>
                <path d={`M${x} ${y}v${length}`} stroke="#d9bd80" strokeWidth="0.8" />
                <path
                  d={`M${x} ${y + length - 3}q4 6 0 10q-4-4 0-10Z`}
                  fill={`url(#${crystal})`}
                  stroke="#c49c55"
                  strokeWidth="0.5"
                />
                <circle cx={x} cy={y + 3} r="2" fill={`url(#${crystal})`} />
              </g>
            )
          })}
        </g>
      ))}
    </svg>
  )
}
