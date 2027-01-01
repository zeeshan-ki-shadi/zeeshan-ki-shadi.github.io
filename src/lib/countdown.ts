export interface CountdownParts {
  days: number
  hours: number
  minutes: number
  seconds: number
  complete: boolean
}

export function getCountdownParts(targetISO: string, now = new Date()): CountdownParts {
  const target = new Date(targetISO).getTime()
  const diff = Math.max(0, target - now.getTime())
  const complete = diff === 0

  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const seconds = Math.floor((diff % 60_000) / 1000)

  return { days, hours, minutes, seconds, complete }
}

export function padTime(value: number): string {
  return String(value).padStart(2, '0')
}
