'use client'

import { useCanvasStore, type DrawMode } from '@/store/canvasStore'
import { SHAPES } from '@/config/shapes'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-black/50'

const ICONS: Record<DrawMode, React.ReactNode> = {
  freehand: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <path d="M3 17c3-3 4-7 8-7s5 4 8 1" />
    </svg>
  ),
  line: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="w-4 h-4" aria-hidden="true">
      <line x1="4" y1="20" x2="20" y2="4" />
    </svg>
  ),
  rectangle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="1" />
    </svg>
  ),
  circle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
  triangle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <polygon points="12,3 22,21 2,21" />
    </svg>
  ),
}

export default function ShapePanel() {
  const mode        = useCanvasStore((s) => s.drawMode)
  const setDrawMode = useCanvasStore((s) => s.setDrawMode)

  return (
    <div
      role="radiogroup"
      aria-label="Drawing shape"
      className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md p-2.5 shadow-xl"
    >
      {SHAPES.map(({ mode: m, label }) => {
        const selected = mode === m
        return (
          <button
            key={m}
            role="radio"
            aria-checked={selected}
            aria-label={`${label} shape${selected ? ' (selected)' : ''}`}
            onClick={() => setDrawMode(m)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-white transition-transform hover:scale-110 ${FOCUS}`}
            style={{
              background: selected ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.05)',
              border:     selected ? '2px solid rgba(255,255,255,0.9)' : '2px solid transparent',
              transform:  selected ? 'scale(1.12)' : undefined,
              boxShadow:  selected ? '0 0 0 1px rgba(255,255,255,0.2)' : undefined,
            }}
          >
            {ICONS[m]}
          </button>
        )
      })}
    </div>
  )
}
