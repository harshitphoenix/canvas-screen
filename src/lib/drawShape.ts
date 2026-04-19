import type { DrawMode } from '@/store/canvasStore'

export interface Point {
  x: number
  y: number
}

export function drawShape(
  ctx: CanvasRenderingContext2D,
  mode: DrawMode,
  start: Point,
  end: Point,
  color: string,
) {
  ctx.strokeStyle = color
  ctx.lineWidth = 5
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()

  switch (mode) {
    case 'line':
      ctx.moveTo(start.x, start.y)
      ctx.lineTo(end.x, end.y)
      break
    case 'rectangle': {
      const x = Math.min(start.x, end.x)
      const y = Math.min(start.y, end.y)
      ctx.rect(x, y, Math.abs(end.x - start.x), Math.abs(end.y - start.y))
      break
    }
    case 'circle':
      ctx.arc(start.x, start.y, Math.hypot(end.x - start.x, end.y - start.y), 0, 2 * Math.PI)
      break
    case 'triangle': {
      const x = Math.min(start.x, end.x)
      const y = Math.min(start.y, end.y)
      const w = Math.abs(end.x - start.x)
      const h = Math.abs(end.y - start.y)
      ctx.moveTo(x + w / 2, y)
      ctx.lineTo(x + w, y + h)
      ctx.lineTo(x, y + h)
      ctx.closePath()
      break
    }
  }

  ctx.stroke()
}
