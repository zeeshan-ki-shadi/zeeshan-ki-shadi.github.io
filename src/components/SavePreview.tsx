import { shareOrSave } from '../lib/saveFile'

interface SavePreviewProps {
  image: string
  fileName: string
  onClose: () => void
}

/**
 * Phones often block automatic downloads (WhatsApp's browser especially),
 * so show the finished card and let the guest save it with their own tap.
 */
export function SavePreview({ image, fileName, onClose }: SavePreviewProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Save invitation"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 overscroll-contain bg-[#2c1014] p-4"
    >
      <img src={image} alt="Your invitation card" className="min-h-0 max-w-full flex-1 object-contain" />
      <p className="text-center font-sans text-sm text-ivory">
        Tap Save, or press and hold the picture to keep it.
      </p>
      <div className="grid w-full max-w-sm grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => void shareOrSave(image, fileName)}
          className="min-h-12 rounded-full bg-champagne font-sans text-sm font-semibold tracking-[0.12em] text-ink uppercase"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onClose}
          className="min-h-12 rounded-full border border-champagne/70 font-sans text-sm font-semibold tracking-[0.12em] text-ivory uppercase"
        >
          Close
        </button>
      </div>
    </div>
  )
}
