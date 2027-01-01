interface MusicToggleProps {
  muted: boolean
  onToggle: () => void
}

export function MusicToggle({ muted, onToggle }: MusicToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!muted}
      aria-label={muted ? 'Unmute wedding music' : 'Mute wedding music'}
      className="fixed right-4 top-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-champagne/60 bg-[#f8f1e4]/95 text-maroon shadow-lg backdrop-blur transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne md:right-[max(1rem,calc(50%-16.5rem))]"
    >
      {muted ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M4 10v4h3l4 3V7L7 10H4Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="m16 9 5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M4 10v4h3l4 3V7L7 10H4Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 9.5c1.2 1 1.2 4 0 5M18.5 7.5c2.2 2 2.2 7 0 9" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )}
    </button>
  )
}
