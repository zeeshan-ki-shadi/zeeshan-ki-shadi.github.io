import { toPng } from 'html-to-image'

async function waitForFonts(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready
  }
}

export async function downloadInvitationPng(
  node: HTMLElement,
  fileName: string,
): Promise<void> {
  await waitForFonts()
  await Promise.all(
    [...node.querySelectorAll('img')].map((image) =>
      image.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            image.addEventListener('load', () => resolve(), { once: true })
            image.addEventListener('error', () => resolve(), { once: true })
          }),
    ),
  )

  const dataUrl = await toPng(node, {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor: '#FBF6EC',
  })

  const link = document.createElement('a')
  link.href = dataUrl
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
}
