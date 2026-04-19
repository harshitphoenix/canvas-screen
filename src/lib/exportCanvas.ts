export function exportPNG(
  video: HTMLVideoElement,
  drawCanvas: HTMLCanvasElement,
) {
  const w = drawCanvas.width
  const h = drawCanvas.height

  const offscreen = document.createElement('canvas')
  offscreen.width = w
  offscreen.height = h
  const ctx = offscreen.getContext('2d')
  if (!ctx) return

  // Mirror the video frame to match the CSS scaleX(-1) applied to the element
  ctx.save()
  ctx.scale(-1, 1)
  ctx.drawImage(video, -w, 0, w, h)
  ctx.restore()

  // Composite the drawing layer on top
  ctx.drawImage(drawCanvas, 0, 0)

  offscreen.toBlob((blob) => {
    if (!blob) return
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `canvas-${Date.now()}.png`
    a.click()
    URL.revokeObjectURL(url)
  }, 'image/png')
}
