'use client'

import { useCanvasStore } from '@/store/canvasStore'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-black/50'
const BTN_BASE = `flex items-center justify-center rounded-full backdrop-blur-md transition-colors border text-white text-sm font-medium ${FOCUS}`
const BTN_IDLE = 'bg-black/50 hover:bg-black/70 border-white/20'

interface ControlsProps {
  onToggleVoice: () => void
  onExportPNG: () => void
  onClearCanvas: () => void
}

export default function Controls({ onToggleVoice, onExportPNG, onClearCanvas }: ControlsProps) {
  const isListening      = useCanvasStore((s) => s.isListening)
  const isDrawingEnabled = useCanvasStore((s) => s.isDrawingEnabled)
  const toggleDrawing    = useCanvasStore((s) => s.toggleDrawing)

  return (
    <div role="toolbar" aria-label="Drawing controls" className="absolute bottom-6 right-6 flex gap-2 items-center">

      {/* Draw toggle */}
      <button
        onClick={toggleDrawing}
        aria-pressed={isDrawingEnabled}
        aria-label={isDrawingEnabled ? 'Disable drawing' : 'Enable drawing'}
        className={`w-10 h-10 ${BTN_BASE}`}
        style={{
          background:  isDrawingEnabled ? 'rgba(74,222,128,0.25)' : 'rgba(0,0,0,0.55)',
          borderColor: isDrawingEnabled ? 'rgba(74,222,128,0.8)'  : 'rgba(255,255,255,0.2)',
          boxShadow:   isDrawingEnabled ? '0 0 0 3px rgba(74,222,128,0.2)' : undefined,
        }}
      >
        {isDrawingEnabled
          ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" strokeOpacity={0.4} />
              <line x1="3" y1="3" x2="21" y2="21" />
            </svg>
          )
        }
      </button>

      {/* Mic toggle */}
      <button
        onClick={onToggleVoice}
        aria-pressed={isListening}
        aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
        className={`w-10 h-10 ${BTN_BASE}`}
        style={{
          background:  isListening ? 'rgba(239,68,68,0.35)' : 'rgba(0,0,0,0.55)',
          borderColor: isListening ? 'rgba(239,68,68,0.8)'  : 'rgba(255,255,255,0.2)',
          boxShadow:   isListening ? '0 0 0 3px rgba(239,68,68,0.25)' : undefined,
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          {isListening
            ? <rect x="9" y="9" width="6" height="6" rx="1" fill="white" stroke="none" />
            : <>
                <path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
                <path d="M19 10a7 7 0 0 1-14 0" />
                <line x1="12" y1="19" x2="12" y2="22" />
                <line x1="8"  y1="22" x2="16" y2="22" />
              </>
          }
        </svg>
      </button>

      <button
        onClick={onExportPNG}
        aria-label="Export canvas as PNG"
        className={`px-5 py-2 ${BTN_BASE} ${BTN_IDLE}`}
      >
        Export PNG
      </button>

      <button
        onClick={onClearCanvas}
        aria-label="Clear the canvas"
        className={`px-5 py-2 ${BTN_BASE} ${BTN_IDLE}`}
      >
        Clear
      </button>
    </div>
  )
}
