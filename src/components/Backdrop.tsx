import { useEffect, useState, type CSSProperties } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

type Scene = 'royal' | 'mehndi' | 'barat' | 'walima'

const scenes: Scene[] = ['royal', 'mehndi', 'barat', 'walima']

const sectionScenes: Record<string, Scene> = {
  welcome: 'royal',
  'save-the-date': 'royal',
  countdown: 'royal',
  mehndi: 'mehndi',
  'sehra-bandi': 'barat',
  barat: 'barat',
  walima: 'walima',
  programme: 'royal',
  closing: 'royal',
}

/** Changes the sky to match whichever function is in the middle of the screen. */
function useScene(follow: boolean): Scene {
  const [scene, setScene] = useState<Scene>('royal')

  useEffect(() => {
    if (!follow) {
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setScene(sectionScenes[entry.target.id] ?? 'royal')
          }
        }
      },
      { rootMargin: '-50% 0px -49% 0px' },
    )
    for (const id of Object.keys(sectionScenes)) {
      const section = document.getElementById(id)
      if (section) {
        observer.observe(section)
      }
    }
    return () => observer.disconnect()
  }, [follow])

  return scene
}

/** Evenly scattered but repeatable values, so nothing jumps between renders. */
function spread(index: number, salt: number): number {
  return (index * salt * 0.61803) % 1
}

const sparkles = Array.from({ length: 26 }, (_, i) => ({
  left: `${spread(i + 1, 1) * 100}%`,
  top: `${spread(i + 1, 7) * 100}%`,
  '--size': `${3 + spread(i + 1, 3) * 7}px`,
  animationDelay: `${-spread(i + 1, 5) * 4}s`,
  animationDuration: `${2.4 + spread(i + 1, 11) * 2.6}s`,
}))

const lanterns = Array.from({ length: 8 }, (_, i) => ({
  left: `${(i * 12.5 + spread(i + 1, 13) * 9) % 96}%`,
  '--size': `${14 + spread(i + 1, 17) * 20}px`,
  animationDelay: `${-spread(i + 1, 19) * 26}s, ${-i * 0.7}s`,
  animationDuration: `${18 + spread(i + 1, 23) * 14}s, ${3.5 + spread(i + 1, 29) * 2}s`,
}))

const garlands = [
  { x: 1, beads: 11 },
  { x: 7, beads: 6 },
  { x: 13, beads: 2 },
  { x: 28, beads: 0 },
  { x: 72, beads: 0 },
  { x: 87, beads: 2 },
  { x: 93, beads: 6 },
  { x: 99, beads: 11 },
]

function Mandala({ className }: { className: string }) {
  return (
    <svg className={`backdrop-mandala ${className}`} viewBox="-100 -100 200 200" fill="none">
      {[
        { count: 24, d: 'M0-96C7-86 7-76 0-68C-7-76-7-86 0-96Z' },
        { count: 16, d: 'M0-68C14-54 12-40 0-32C-12-40-14-54 0-68Z' },
        { count: 12, d: 'M0-32C8-24 8-16 0-8C-8-16-8-24 0-32Z' },
      ].map((ring) =>
        Array.from({ length: ring.count }, (_, i) => (
          <path key={`${ring.count}-${i}`} d={ring.d} transform={`rotate(${(360 / ring.count) * i})`} />
        )),
      )}
      {[97, 68, 50, 32, 8].map((r) => (
        <circle key={r} r={r} />
      ))}
    </svg>
  )
}

/**
 * Illustrated, moving wedding night behind the page: glowing sky, turning
 * mandalas, swaying flower strings, rising lanterns and twinkling lights.
 * With `see through` the sky is left off so the picture behind shows.
 */
export function Backdrop({ seeThrough = false }: { seeThrough?: boolean }) {
  const scene = useScene(!seeThrough)
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 6000], [0, reduceMotion ? 0 : -260])

  return (
    <div className="backdrop" aria-hidden="true">
      {seeThrough
        ? null
        : scenes.map((name) => (
            <div key={name} className={`backdrop-sky backdrop-sky-${name}${name === scene ? ' is-active' : ''}`} />
          ))}

      {seeThrough ? null : (
        <motion.div className="backdrop-layer" style={{ y: drift }}>
          <Mandala className="backdrop-mandala-top" />
          <Mandala className="backdrop-mandala-middle" />
          <Mandala className="backdrop-mandala-bottom" />
        </motion.div>
      )}

      {sparkles.map((style, i) => (
        <span key={i} className="backdrop-sparkle" style={style as CSSProperties} />
      ))}
      {lanterns.map((style, i) => (
        <span key={i} className="backdrop-lantern" style={style as CSSProperties} />
      ))}

      {garlands.map((garland, i) => (
        <div
          key={garland.x}
          className="backdrop-garland"
          style={{ left: `${garland.x}%`, animationDelay: `${-i * 0.9}s` }}
        >
          {Array.from({ length: garland.beads }, (_, bead) => (
            <span key={bead} className={`backdrop-bloom backdrop-bloom-${(bead + i) % 3}`} />
          ))}
          <span className="backdrop-tassel" />
        </div>
      ))}
    </div>
  )
}
