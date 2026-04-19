'use client'

import { useCanvasStore } from '@/store/canvasStore'
import { PRESETS, PRESET_NAMES } from '@/config/colors'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-black/50'

export default function ColorPanel() {
  const color       = useCanvasStore((s) => s.drawColor)
  const setDrawColor = useCanvasStore((s) => s.setDrawColor)

  return (
    <div
      role="radiogroup"
      aria-label="Draw color"
      className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md p-2.5 shadow-xl"
    >
      {PRESETS.map((preset) => {
        const isSelected = color === preset
        const name = PRESET_NAMES[preset] ?? preset
        return (
          <button
            key={preset}
            role="radio"
            aria-checked={isSelected}
            aria-label={`${name} color${isSelected ? ' (selected)' : ''}`}
            onClick={() => setDrawColor(preset)}
            className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${FOCUS}`}
            style={{
              background:  preset,
              borderColor: isSelected ? '#fff' : 'transparent',
              boxShadow:   isSelected ? '0 0 0 1px rgba(255,255,255,0.4)' : undefined,
              transform:   isSelected ? 'scale(1.15)' : undefined,
            }}
          />
        )
      })}

      <div aria-hidden="true" className="w-6 h-px bg-white/20 my-0.5" />

      <label
        aria-label="Custom color picker"
        className={`w-8 h-8 rounded-full border-2 border-white/30 overflow-hidden cursor-pointer hover:scale-110 transition-transform flex items-center justify-center ${FOCUS}`}
        style={{
          background:  PRESETS.includes(color) ? 'conic-gradient(red, yellow, lime, cyan, blue, magenta, red)' : color,
          borderColor: !PRESETS.includes(color) ? '#fff' : 'rgba(255,255,255,0.3)',
        }}
      >
        <input
          type="color"
          value={color}
          onChange={(e) => setDrawColor(e.target.value)}
          aria-label="Pick a custom draw color"
          className="opacity-0 absolute w-px h-px"
        />
      </label>
    </div>
  )
}
