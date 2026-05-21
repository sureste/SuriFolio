import { useEffect, useRef } from 'react'

interface CRTOverlayProps {
  scanlineOpacity?: number
  vignetteStrength?: number
}

export function CRTOverlay({ scanlineOpacity = 0.12, vignetteStrength = 0.4 }: CRTOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let frame = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const drawNoise = () => {
      animId = requestAnimationFrame(drawNoise)
      if (frame++ % 3 !== 0) return
      const imageData = ctx.createImageData(canvas.width, canvas.height)
      const data = imageData.data
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 20
        data[i] = data[i + 1] = data[i + 2] = v
        data[i + 3] = 18
      }
      ctx.putImageData(imageData, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)
    drawNoise()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `repeating-linear-gradient(
            to bottom,
            transparent 0px,
            transparent 3px,
            rgba(0,0,30,${scanlineOpacity}) 3px,
            rgba(0,0,30,${scanlineOpacity}) 4px
          )`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(
            ellipse at center,
            transparent 55%,
            rgba(0,0,0,${vignetteStrength}) 100%
          )`,
        }}
      />
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.4 }}
      />
    </div>
  )
}