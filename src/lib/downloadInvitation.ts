import { toJpeg } from 'html-to-image'

async function waitForAssets(node: HTMLElement): Promise<void> {
  await document.fonts?.ready
  await Promise.all([...node.querySelectorAll('img')].map((image) => image.decode().catch(() => {})))
}

/** Draws the invitation card and returns it as a JPEG data URL. */
export async function renderInvitation(node: HTMLElement): Promise<string> {
  await waitForAssets(node)
  const options = { pixelRatio: 1.5, quality: 0.92, backgroundColor: '#FBF6EC' }

  // Safari (every iPhone browser) can leave pictures out of its first drawing.
  if (navigator.vendor.startsWith('Apple')) {
    await toJpeg(node, options)
  }

  return toJpeg(node, options)
}
