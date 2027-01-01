import { useState } from 'react'
import { copyText } from '../lib/copy'

interface CopyAddressProps {
  address: string
}

export function CopyAddress({ address }: CopyAddressProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function handleCopy() {
    const succeeded = await copyText(address)
    setStatus(succeeded ? 'copied' : 'failed')
    window.setTimeout(() => setStatus('idle'), 2200)
  }

  const label =
    status === 'copied' ? 'Address copied' : status === 'failed' ? 'Select the address to copy' : 'Copy address'

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="mt-3 font-sans text-xs uppercase tracking-[0.18em] text-gold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
    >
      {label}
    </button>
  )
}
