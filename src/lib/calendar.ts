import { formatAddress, wedding, type WeddingEvent } from '../data/wedding'

function escapeICS(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
}

export function downloadCalendar(event: WeddingEvent): void {
  const location = `${event.venueName}, ${formatAddress(event.addressLines)}`
  const description = `${wedding.groomName} & ${wedding.brideName} — ${event.name}`
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Zeeshan Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}-zeeshan-wedding@invitation`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=${wedding.timezone}:${event.calendarStart}`,
    `DTEND;TZID=${wedding.timezone}:${event.calendarEnd}`,
    `SUMMARY:${escapeICS(`${event.name} · ${wedding.groomShortName}`)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `Zeeshan-${event.name}.ics`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
