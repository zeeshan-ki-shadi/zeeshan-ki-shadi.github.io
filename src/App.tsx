import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Backdrop } from './components/Backdrop'
import { ClosingNote } from './components/ClosingNote'
import { Countdown } from './components/Countdown'
import { CoverScreen } from './components/CoverScreen'
import { DownloadCard } from './components/DownloadCard'
import { EventCard } from './components/EventCard'
import { InvitationIntro } from './components/InvitationIntro'
import { MusicToggle } from './components/MusicToggle'
import { Programme } from './components/Programme'
import { SavePreview } from './components/SavePreview'
import { SaveTheDate } from './components/SaveTheDate'
import { SehraBandiCard } from './components/SehraBandiCard'
import { PetalField } from './components/Ornaments'
import { guestEvents, hasSehraBandi } from './data/guest'
import { createMusic } from './lib/music'
import { saveFile } from './lib/saveFile'
import { wedding, type WeddingEvent } from './data/wedding'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [prepared, setPrepared] = useState(false)
  const [muted, setMuted] = useState(false)
  const [downloadingId, setDownloadingId] = useState<WeddingEvent['id'] | null>(null)
  const [preview, setPreview] = useState<{ image: string; fileName: string } | null>(null)
  const [qrCodes, setQrCodes] = useState<Partial<Record<WeddingEvent['id'], string>>>({})
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const downloadRefs = useRef<Partial<Record<WeddingEvent['id'], HTMLDivElement | null>>>({})

  useEffect(() => {
    document.body.classList.toggle('invitation-locked', !opened)
    return () => document.body.classList.remove('invitation-locked')
  }, [opened])

  useEffect(() => {
    let cancelled = false

    async function buildQrCodes() {
      const { default: QRCode } = await import('qrcode')
      const entries = await Promise.all(
        guestEvents.map(async (event) => {
          const dataUrl = await QRCode.toDataURL(event.mapsUrl, {
            margin: 1,
            width: 296,
            color: { dark: '#3A2A24', light: '#FFFFFF' },
          })
          return [event.id, dataUrl] as const
        }),
      )

      if (!cancelled) {
        setQrCodes(Object.fromEntries(entries))
      }
    }

    void buildQrCodes()
    return () => {
      cancelled = true
    }
  }, [])

  const music = useMemo(() => createMusic(wedding.audioSrc), [])
  const audio = music.element
  const stopSoftStart = useRef<() => void>(() => {})

  // Play quietly as soon as the link opens, or at the guest's first touch if the browser insists.
  useEffect(() => {
    const start = () => {
      stop()
      void music.playSoft().catch(() => {})
    }
    const stop = () => {
      window.removeEventListener('pointerup', start)
      window.removeEventListener('keydown', start)
    }
    stopSoftStart.current = stop
    window.addEventListener('pointerup', start)
    window.addEventListener('keydown', start)
    void music.playSoft().then(stop, () => {})
    return stop
  }, [music])

  useEffect(() => {
    audioRef.current = audio

    // Stay quiet while the guest is in another tab or app.
    let resume = false
    function handleVisibility() {
      if (document.hidden) {
        resume = !audio.paused
        audio.pause()
      } else if (resume) {
        void audio.play().catch(() => setMuted(true))
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
      music.stop()
    }
  }, [audio, music])

  async function handleBeginOpen() {
    stopSoftStart.current()
    try {
      await music.swell()
      setMuted(false)
    } catch {
      setMuted(true)
    }
  }

  function handleOpen() {
    setOpened(true)
  }

  async function handleToggleMusic() {
    const player = audioRef.current
    if (!player) {
      return
    }

    if (player.paused || muted) {
      try {
        await player.play()
        setMuted(false)
      } catch {
        setMuted(true)
      }
      return
    }

    player.pause()
    setMuted(true)
  }

  async function handleDownload(event: WeddingEvent) {
    const node = downloadRefs.current[event.id]
    if (!node) {
      return
    }

    setDownloadingId(event.id)
    try {
      const { renderInvitation } = await import('./lib/downloadInvitation')
      const image = await renderInvitation(node)
      if (window.matchMedia('(pointer: coarse)').matches) {
        setPreview({ image, fileName: event.downloadFileName })
      } else {
        await saveFile(image, event.downloadFileName)
      }
    } catch {
      window.alert('Sorry, the card could not be prepared. Please try again.')
    } finally {
      setDownloadingId(null)
    }
  }

  return (
    <>
      <AnimatePresence>
        {!opened ? <CoverScreen
            onBeginOpen={handleBeginOpen}
            onPrepare={() => setPrepared(true)}
            onOpen={handleOpen}
          /> : null}
      </AnimatePresence>

      {prepared || opened ? <Backdrop /> : null}

      <main className={`invitation-shell${prepared || opened ? '' : ' invisible'}`} inert={!opened}>
          <PetalField />
          <div className="relative z-10">
            <InvitationIntro waiting={!opened} />
            <SaveTheDate />
            <Countdown />
            {guestEvents.map((event) => (
              <Fragment key={event.id}>
                {event.id === 'barat' && hasSehraBandi ? <SehraBandiCard /> : null}
                <EventCard event={event} downloading={downloadingId === event.id} onDownload={handleDownload} />
              </Fragment>
            ))}
            <Programme />
            <ClosingNote />
          </div>
          <MusicToggle muted={muted} onToggle={handleToggleMusic} />
      </main>

      {preview ? <SavePreview {...preview} onClose={() => setPreview(null)} /> : null}

      <div className="download-stage" aria-hidden="true" inert>
        {guestEvents.map((event) => (
          <DownloadCard
            key={event.id}
            event={event}
            qrDataUrl={qrCodes[event.id] ?? null}
            ref={(node) => {
              downloadRefs.current[event.id] = node
            }}
          />
        ))}
      </div>
    </>
  )
}
