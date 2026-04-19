'use client'

import { useEffect, useRef, useCallback } from 'react'
import { drawShape, type Point } from '@/lib/drawShape'
import { useCanvasStore } from '@/store/canvasStore'

type HandResults = {
  multiHandLandmarks?: Array<Array<{ x: number; y: number; z: number }>>
}

interface UseCanvasDrawOptions {
  drawCanvasRef: React.RefObject<HTMLCanvasElement | null>
  previewCanvasRef: React.RefObject<HTMLCanvasElement | null>
}

export function useCanvasDraw({ drawCanvasRef, previewCanvasRef }: UseCanvasDrawOptions) {
  const prevPointsRef = useRef<Map<number, Point>>(new Map())
  const startPointRef = useRef<Point | null>(null)

  // Reset preview + finger state whenever draw mode changes
  const drawMode = useCanvasStore((s) => s.drawMode)
  useEffect(() => {
    const preview = previewCanvasRef.current
    if (preview) {
      preview.getContext('2d')?.clearRect(0, 0, preview.width, preview.height)
    }
    startPointRef.current = null
    prevPointsRef.current.clear()
  }, [drawMode, previewCanvasRef])

  const onResults = useCallback((results: HandResults) => {
    const c = drawCanvasRef.current
    const p = previewCanvasRef.current
    if (!c || !p) return
    const drawCtx    = c.getContext('2d')
    const previewCtx = p.getContext('2d')
    if (!drawCtx || !previewCtx) return

    // Read latest state without subscribing — avoids stale closure issues
    const { drawMode: mode, drawColor: color, isDrawingEnabled } = useCanvasStore.getState()
    if (!isDrawingEnabled) return
    const landmarks = results.multiHandLandmarks?.[0]

    if (!landmarks) {
      if (mode !== 'freehand') {
        const start = startPointRef.current
        const last  = prevPointsRef.current.get(0)
        if (start && last) drawShape(drawCtx, mode, start, last, color)
        previewCtx.clearRect(0, 0, p.width, p.height)
        startPointRef.current = null
      }
      prevPointsRef.current.clear()
      return
    }

    const tip = landmarks[8]
    const x = (1 - tip.x) * c.width
    const y = tip.y * c.height

    if (mode === 'freehand') {
      startPointRef.current = null
      const prev = prevPointsRef.current.get(0)
      if (prev) {
        const dist = Math.hypot(x - prev.x, y - prev.y)
        if (dist >= 4 && dist < 200) {
          drawCtx.beginPath()
          drawCtx.moveTo(prev.x, prev.y)
          drawCtx.lineTo(x, y)
          drawCtx.strokeStyle = color
          drawCtx.lineWidth = 5
          drawCtx.lineCap = 'round'
          drawCtx.lineJoin = 'round'
          drawCtx.stroke()
        }
      }
    } else {
      if (!startPointRef.current) startPointRef.current = { x, y }
      previewCtx.clearRect(0, 0, p.width, p.height)
      previewCtx.globalAlpha = 0.7
      previewCtx.setLineDash([8, 5])
      drawShape(previewCtx, mode, startPointRef.current, { x, y }, color)
      previewCtx.setLineDash([])
      previewCtx.globalAlpha = 1
    }

    prevPointsRef.current.set(0, { x, y })
  }, [drawCanvasRef, previewCanvasRef])

  const clearCanvas = useCallback(() => {
    for (const ref of [drawCanvasRef, previewCanvasRef]) {
      const c = ref.current
      if (c) c.getContext('2d')?.clearRect(0, 0, c.width, c.height)
    }
    prevPointsRef.current.clear()
    startPointRef.current = null
  }, [drawCanvasRef, previewCanvasRef])

  const autoDrawShape = useCallback((mode: ReturnType<typeof useCanvasStore.getState>['drawMode']) => {
    if (mode === 'freehand') return
    const canvas = drawCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const cx = canvas.width / 2
    const cy = canvas.height / 2
    const hw = canvas.width * 0.18
    const hh = canvas.height * 0.18

    const start = mode === 'circle' ? { x: cx, y: cy }      : { x: cx - hw, y: cy - hh }
    const end   = mode === 'circle' ? { x: cx + hw, y: cy } : { x: cx + hw, y: cy + hh }

    drawShape(ctx, mode, start, end, useCanvasStore.getState().drawColor)
  }, [drawCanvasRef])

  return { onResults, clearCanvas, autoDrawShape }
}
