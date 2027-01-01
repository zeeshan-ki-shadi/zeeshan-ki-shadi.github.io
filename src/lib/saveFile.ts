export async function saveFile(dataUrl: string, fileName: string): Promise<void> {
  const blob = await (await fetch(dataUrl)).blob()
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000)
}

/** Opens the phone's share sheet, which offers "Save image"; downloads if there is none. */
export async function shareOrSave(dataUrl: string, fileName: string): Promise<void> {
  const blob = await (await fetch(dataUrl)).blob()
  const files = [new File([blob], fileName, { type: blob.type })]

  if (navigator.canShare?.({ files })) {
    try {
      await navigator.share({ files })
      return
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return
      }
    }
  }

  await saveFile(dataUrl, fileName)
}
