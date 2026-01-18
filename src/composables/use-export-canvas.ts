import html2canvas from 'html2canvas'

/**
 * Export canvas element to PNG image
 */
export async function exportToPng(element: HTMLElement, filename = 'screenshot.png') {
  const canvas = await html2canvas(element, {
    backgroundColor: null,
    scale: 2, // Higher quality
    useCORS: true,
    logging: false,
  })

  const link = document.createElement('a')
  link.download = filename
  link.href = canvas.toDataURL('image/png')
  link.click()
}
