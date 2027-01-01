export type CoupleTheme = 'cover' | 'mehndi' | 'barat' | 'walima'

interface CoupleSceneProps {
  src: string
  alt: string
  theme: CoupleTheme
  tall?: boolean
}

export function CoupleScene({ src, alt, theme, tall = false }: CoupleSceneProps) {
  return (
    <figure className={`couple-scene couple-theme-${theme}${tall ? ' couple-scene-tall' : ''}`}>
      <img src={src} alt={alt} />
    </figure>
  )
}
