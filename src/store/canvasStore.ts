import { create } from 'zustand'

export type DrawMode = 'freehand' | 'line' | 'rectangle' | 'circle' | 'triangle'

// Module-level timer so showToast can manage it without React state
let toastTimer: ReturnType<typeof setTimeout> | null = null

interface CanvasStore {
  drawColor: string
  drawMode: DrawMode
  isListening: boolean
  isDrawingEnabled: boolean
  voiceToast: string | null

  setDrawColor: (color: string) => void
  setDrawMode: (mode: DrawMode) => void
  setIsListening: (v: boolean) => void
  toggleDrawing: () => void
  showToast: (text: string) => void
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  drawColor: '#ff4d4d',
  drawMode: 'freehand',
  isListening: false,
  isDrawingEnabled: true,
  voiceToast: null,

  setDrawColor: (color) => set({ drawColor: color }),
  setDrawMode: (mode) => set({ drawMode: mode }),
  setIsListening: (v) => set({ isListening: v }),
  toggleDrawing: () => set((s) => ({ isDrawingEnabled: !s.isDrawingEnabled })),
  showToast: (text) => {
    set({ voiceToast: text })
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => set({ voiceToast: null }), 1800)
  },
}))
