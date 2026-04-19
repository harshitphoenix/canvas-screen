'use client'

import { useEffect } from 'react'

type HandResults = {
  multiHandLandmarks?: Array<Array<{ x: number; y: number; z: number }>>
}

interface UseHandTrackingOptions {
  videoRef: React.RefObject<HTMLVideoElement | null>
  onResults: (results: HandResults) => void
}

export function useHandTracking({ videoRef, onResults }: UseHandTrackingOptions) {
  useEffect(() => {
    let animFrameId: number
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let handsInstance: any = null
    let running = true

    async function init() {
      const { Hands } = await import('@mediapipe/hands')

      handsInstance = new Hands({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/${file}`,
      })

      handsInstance.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.5,
      })

      handsInstance.onResults(onResults)

      async function processFrame() {
        if (!running) return
        const video = videoRef.current
        if (video && video.readyState >= 2) {
          await handsInstance.send({ image: video })
        }
        animFrameId = requestAnimationFrame(processFrame)
      }

      processFrame()
    }

    init().catch(console.error)

    return () => {
      running = false
      cancelAnimationFrame(animFrameId)
      handsInstance?.close()
    }
  // onResults is a stable useCallback — safe to omit from deps
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
