'use client'

import { useEffect, useState } from 'react'

type OnResize = (width: number, height: number) => void

export function useCamera(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  onResize?: OnResize,
) {
  const [status, setStatus] = useState('Starting camera...')

  useEffect(() => {
    let stream: MediaStream | null = null

    function handleResize() {
      onResize?.(window.innerWidth, window.innerHeight)
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    async function init() {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
      if (!videoRef.current) return
      videoRef.current.srcObject = stream
      await videoRef.current.play()
      setStatus('')
    }

    init().catch((err: Error) => setStatus(`Error: ${err.message}`))

    return () => {
      window.removeEventListener('resize', handleResize)
      stream?.getTracks().forEach((t) => t.stop())
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { status }
}
