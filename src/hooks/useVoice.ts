'use client'

import { useRef, useCallback } from 'react'
import { CLEAR_WORDS, EXPORT_WORDS, DRAW_ENABLE_WORDS, DRAW_DISABLE_WORDS, VOICE_DISABLE_WORDS, VOICE_TARGET_WORDS } from '@/config/constants'
import { VOICE_MAP, MODE_LABELS, ACTION_WORDS } from '@/config/shapes'
import { COLOR_MAP } from '@/config/colors'
import { useCanvasStore } from '@/store/canvasStore'
import type { DrawMode } from '@/store/canvasStore'

interface UseVoiceOptions {
  autoDrawShape: (mode: DrawMode) => void
  onClear: () => void
  onExport: () => void
}

type SpeechResultEvent = {
  results: { [k: number]: { [k: number]: { transcript: string } }; length: number }
}

export function useVoice({ autoDrawShape, onClear, onExport }: UseVoiceOptions) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null)

  const toggleVoice = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition
    const { isListening, setIsListening, showToast } = useCanvasStore.getState()

    if (!SR) { showToast('Voice not supported in this browser'); return }

    if (isListening) {
      recognitionRef.current?.stop()
      recognitionRef.current = null
      setIsListening(false)
      return
    }

    const rec = new SR()
    rec.continuous = true
    rec.interimResults = false
    rec.lang = 'en-US'

    rec.onresult = (e: SpeechResultEvent) => {
      const transcript = e.results[e.results.length - 1][0].transcript.toLowerCase().trim()
      const words = transcript.split(/\s+/)
      const { showToast, setDrawMode, setDrawColor } = useCanvasStore.getState()

      // Clear / export commands — highest priority
      if (words.some((w) => CLEAR_WORDS.has(w))) {
        onClear()
        showToast('Canvas cleared')
        return
      }
      if (words.some((w) => EXPORT_WORDS.has(w))) {
        onExport()
        showToast('Exported')
        return
      }

      // Drawing toggle — "pause/stop/disable [drawing]" or "resume/start/enable [drawing]"
      const hasDrawingKeyword = words.includes('drawing') || words.includes('draw')
      if (words.some((w) => DRAW_DISABLE_WORDS.has(w)) && hasDrawingKeyword) {
        const { isDrawingEnabled, toggleDrawing } = useCanvasStore.getState()
        if (isDrawingEnabled) { toggleDrawing(); showToast('Drawing paused') }
        return
      }
      if (words.some((w) => DRAW_ENABLE_WORDS.has(w)) && hasDrawingKeyword) {
        const { isDrawingEnabled, toggleDrawing } = useCanvasStore.getState()
        if (!isDrawingEnabled) { toggleDrawing(); showToast('Drawing resumed') }
        return
      }

      // Voice disable — "stop/disable/mute listening/voice/mic"
      if (words.some((w) => VOICE_DISABLE_WORDS.has(w)) && words.some((w) => VOICE_TARGET_WORDS.has(w))) {
        showToast('Voice off')
        setTimeout(() => toggleVoice(), 400)
        return
      }

      // "draw/make/create [a] <shape>" → auto-draw centred on canvas
      const actionIdx = words.findIndex((w) => ACTION_WORDS.has(w))
      if (actionIdx !== -1) {
        const after = words.slice(actionIdx + 1).filter((w) => !['a', 'an', 'the'].includes(w))
        const hit = after.find((w) => VOICE_MAP[w])
        if (hit) {
          const mode = VOICE_MAP[hit]
          setDrawMode(mode)
          autoDrawShape(mode)
          showToast(`Drawing ${MODE_LABELS[mode]}`)
          return
        }
      }

      // Color word → change draw color
      const colorWord = words.find((w) => COLOR_MAP[w])
      if (colorWord) {
        setDrawColor(COLOR_MAP[colorWord])
        showToast(`Color: ${colorWord.charAt(0).toUpperCase() + colorWord.slice(1)}`)
        return
      }

      // Plain shape name → switch mode only
      const hit = words.find((w) => VOICE_MAP[w])
      if (hit) {
        const mode = VOICE_MAP[hit]
        setDrawMode(mode)
        showToast(MODE_LABELS[mode])
      }
    }

    // Chrome stops on silence — restart while still listening
    rec.onend = () => { if (recognitionRef.current === rec) rec.start() }

    rec.onerror = (e: { error: string }) => {
      if (e.error !== 'no-speech') {
        useCanvasStore.getState().showToast(`Mic error: ${e.error}`)
        useCanvasStore.getState().setIsListening(false)
        recognitionRef.current = null
      }
    }

    rec.start()
    recognitionRef.current = rec
    setIsListening(true)
  }, [autoDrawShape, onClear, onExport])

  return { toggleVoice }
}
