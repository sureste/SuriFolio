// CRTOverlay.jsx
import { useEffect, useRef } from 'react'

export function CRTOverlay({ scanlineOpacity = 0.12, vignetteStrength = 0.4 }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
      if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const drawNoise = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height)
      const data = imageData.data
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 20 // grain intensity
        data[i] = data[i+1] = data[i+2] = v
        data[i+3] = 18 // alpha — keep this low
      }
      ctx.putImageData(imageData, 0, 0)
      animId = requestAnimationFrame(drawNoise)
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
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      pointerEvents: 'none',
    }}>
      {/* Scanlines */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `repeating-linear-gradient(
          to bottom,
          transparent 0px,
          transparent 3px,
          rgba(0,0,0,${scanlineOpacity}) 3px,
          rgba(0,0,0,${scanlineOpacity}) 4px
        )`,
      }} />

      {/* Vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(
          ellipse at center,
          transparent 55%,
          rgba(0,0,0,${vignetteStrength}) 100%
        )`,
      }} />

      {/* Film grain via canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, opacity: 0.4 }}
      />
    </div>
  )
}