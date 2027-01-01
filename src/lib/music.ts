const SOFT = 0.04
const FULL = 0.7
const SWELL_MS = 3500

export interface Music {
  element: HTMLAudioElement
  /** Quiet playback. Browsers may refuse until the guest has touched the page. */
  playSoft: () => Promise<void>
  /** Play and rise smoothly to full volume. Call straight from a tap. */
  swell: () => Promise<void>
  stop: () => void
}

export function createMusic(src: string): Music {
  const element = new Audio(src)
  element.loop = true
  element.preload = 'auto'
  element.volume = SOFT

  // iPhones ignore `volume`, so there the sound has to pass through a gain node.
  const fixedVolume = element.volume !== SOFT
  let context: AudioContext | null = null
  let gain: GainNode | null = null
  let timer = 0

  function connectGain() {
    if (!fixedVolume || context) {
      return
    }
    // Without this, the iPhone's silent switch would mute the music.
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
    if (session) {
      session.type = 'playback'
    }
    context = new AudioContext()
    gain = context.createGain()
    gain.gain.value = SOFT
    context.createMediaElementSource(element).connect(gain).connect(context.destination)
  }

  function rise() {
    if (context && gain) {
      const now = context.currentTime
      gain.gain.setValueAtTime(gain.gain.value, now)
      gain.gain.linearRampToValueAtTime(FULL, now + SWELL_MS / 1000)
      return
    }
    const from = element.volume
    const started = performance.now()
    window.clearInterval(timer)
    timer = window.setInterval(() => {
      const progress = Math.min(1, (performance.now() - started) / SWELL_MS)
      element.volume = from + (FULL - from) * progress
      if (progress === 1) {
        window.clearInterval(timer)
      }
    }, 40)
  }

  return {
    element,
    playSoft: () => element.play(),
    async swell() {
      connectGain()
      // Both calls must start inside the tap, before anything is awaited.
      await Promise.all([context?.resume(), element.play()])
      rise()
    },
    stop() {
      window.clearInterval(timer)
      element.pause()
    },
  }
}
