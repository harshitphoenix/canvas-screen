'use client'

import { useRef, useCallback } from 'react'
import { useCanvasStore } from '@/store/canvasStore'
import { useCamera } from '@/hooks/useCamera'
import { useHandTracking } from '@/hooks/useHandTracking'
import { useCanvasDraw } from '@/hooks/useCanvasDraw'
import { useVoice } from '@/hooks/useVoice'
import { exportPNG } from '@/lib/exportCanvas'
import ColorPanel from './ColorPanel'
import ShapePanel from './ShapePanel'
import Controls from './Controls'

export default function FingerCanvas() {
  const videoRef         = useRef<HTMLVideoElement>(null)
  const drawCanvasRef    = useRef<HTMLCanvasElement>(null)
  const previewCanvasRef = useRef<HTMLCanvasElement>(null)

  const drawMode   = useCanvasStore((s) => s.drawMode)
  const voiceToast = useCanvasStore((s) => s.voiceToast)

  function onResize(w: number, h: number) {
    if (drawCanvasRef.current)    { drawCanvasRef.current.width = w;    drawCanvasRef.current.height = h }
    if (previewCanvasRef.current) { previewCanvasRef.current.width = w; previewCanvasRef.current.height = h }
  }

  const { status } = useCamera(videoRef, onResize)
  const { onResults, clearCanvas, autoDrawShape } = useCanvasDraw({ drawCanvasRef, previewCanvasRef })
  useHandTracking({ videoRef, onResults })

  const handleExport = useCallback(() => {
    if (videoRef.current && drawCanvasRef.current) {
      exportPNG(videoRef.current, drawCanvasRef.current)
    }
  }, [])

  const { toggleVoice } = useVoice({ autoDrawShape, onClear: clearCanvas, onExport: handleExport })

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ transform: 'scaleX(-1)' }}
        muted
        playsInline
      />

      <canvas ref={drawCanvasRef}    className="absolute inset-0 w-full h-full" />
      <canvas ref={previewCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <ColorPanel />
      <ShapePanel />

      <Controls
        onToggleVoice={toggleVoice}
        onExportPNG={handleExport}
        onClearCanvas={clearCanvas}
      />

      {status && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/70 text-white text-sm px-5 py-2 rounded-full backdrop-blur-sm">
          {status}
        </div>
      )}

      {voiceToast && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/70 text-white text-sm px-5 py-2 rounded-full backdrop-blur-md border border-white/20">
          {voiceToast}
        </div>
      )}

      <div className="absolute bottom-6 left-6 text-white/50 text-xs">
        {drawMode === 'freehand'
          ? 'Move your index finger to draw'
          : 'Show finger to set start → move → lift to place shape'}
      </div>
    </div>
  )
}
