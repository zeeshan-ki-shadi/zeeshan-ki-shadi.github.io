import { events, type WeddingEvent } from './wedding'

// Send each guest the site address followed by ?dawat=NAME.
// This only hides functions; anyone reading the site's code can find the others.
const invites: Record<string, Array<WeddingEvent['id']>> = {
  'shaadi-mubarak': ['mehndi', 'barat', 'walima'], // All functions, including Sehra Bandi
  'rang-e-khushi': ['mehndi', 'walima'], // Mehndi + Walima
  'dawat-e-walima': ['walima'], // Walima only
}

// A missing or mistyped code shows the Walima only.
const code = new URLSearchParams(window.location.search).get('dawat')?.trim().toLowerCase() ?? ''
const invited = (Object.hasOwn(invites, code) ? invites[code] : undefined) ?? ['walima']

export const guestEvents = events.filter((event) => invited.includes(event.id))

/** Sehra Bandi belongs to the Barat, so it follows the Barat invitation. */
export const hasSehraBandi = invited.includes('barat')

const days = guestEvents.map((event) => Number(event.dateISO.slice(-2)))
const firstDay = Math.min(...days)
const lastDay = Math.max(...days)
const joiner = lastDay - firstDay + 1 === days.length ? ' – ' : ' & '

export const dateRangeLabel =
  days.length === 1 ? `${firstDay} January 2027` : `${firstDay}${joiner}${lastDay} January 2027`

export const programmeKicker = ['One evening of celebration', 'Two days of celebration', 'Three days of celebration'][
  guestEvents.length - 1
]

const first = guestEvents[0]!
export const countdownTargetISO = `${first.dateISO}T18:00:00+05:00`
export const countdownLabel = `Until ${first.name} · ${first.dateLabel}`
