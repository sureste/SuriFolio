// app/StarField.tsx
import { useEffect, useRef, useState } from 'react'
import { Howl } from 'howler'
interface Layer {
  count: number
  speed: number
  minSize: 1 | 2
  maxSize: 1 | 2
  minOp: number
  maxOp: number
  twinkle: number
}



const LAYERS: Layer[] = [
  // distant — tiny, slow, dim
  { count: 120, speed: 0.08, minSize: 1, maxSize: 1, minOp: 0.08, maxOp: 0.22, twinkle: 0.0008 },
  // mid — medium speed and brightness
  { count: 60,  speed: 0.22, minSize: 1, maxSize: 1, minOp: 0.18, maxOp: 0.45, twinkle: 0.0015 },
  // close — fast, bright, 2px squares
  { count: 25,  speed: 0.55, minSize: 2, maxSize: 2, minOp: 0.35, maxOp: 0.75, twinkle: 0.003  },
]

interface Star {
  x: number
  y: number
  size: 1 | 2
  baseOp: number
  op: number
  speed: number
  twinkle: number
  phase: number
}

interface Shooter {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  decay: number
  tail: Array<{ x: number; y: number }>
}

function rand(a: number, b: number) {
  return a + Math.random() * (b - a)
}

interface StarFieldProps {
  shootingStars?: boolean   // enable shooting star easter egg
  direction?: 'drift' | 'scroll'  // drift = downward, scroll = rightward
}

export function StarField({ shootingStars = true, direction = 'drift' }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const bgMusicRef = useRef<Howl | null>(null)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const bgMusic = new Howl({
      src: ['/lux-aeterna-voidloop.mp3'],
      volume: 0.1,
      loop: true,
      mute: isMuted,
    })

    bgMusicRef.current = bgMusic
    bgMusic.play()

    return () => {
      bgMusic.stop()
      bgMusic.unload()
      bgMusicRef.current = null
    }
  }, [])

  useEffect(() => {
    bgMusicRef.current?.mute(isMuted)
  }, [isMuted])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let frame = 0
    let stars: Star[] = []
    let shooters: Shooter[] = []

    const W = () => canvas.width
    const H = () => canvas.height

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars()
    }

    const makeStar = (layer: Layer, randomY = true): Star => ({
      x: Math.random() * W(),
      y: randomY ? Math.random() * H() : -4,
      size: (layer.minSize + Math.round(Math.random()) * (layer.maxSize - layer.minSize)) as 1 | 2,
      baseOp: rand(layer.minOp, layer.maxOp),
      op: rand(layer.minOp, layer.maxOp),
      speed: layer.speed * rand(0.7, 1.3),
      twinkle: layer.twinkle * rand(0.5, 1.5),
      phase: Math.random() * Math.PI * 2,
    })

    const makeShooter = (): Shooter => ({
      x: Math.random() * W() * 0.6,
      y: Math.random() * H() * 0.4,
      vx: rand(3, 6),
      vy: rand(1.5, 3.5),
      life: 1,
      decay: rand(0.012, 0.022),
      tail: [],
    })

    const initStars = () => {
      stars = LAYERS.flatMap(layer =>
        Array.from({ length: layer.count }, () => makeStar(layer, true))
      )
    }

    const draw = () => {
      animId = requestAnimationFrame(draw)
      frame++
      ctx.clearRect(0, 0, W(), H())

      // update + draw stars
      for (const star of stars) {
        star.phase += star.twinkle
        star.op = star.baseOp + Math.sin(star.phase) * star.baseOp * 0.5

        if (direction === 'drift') {
          star.y += star.speed
          if (star.y > H() + 2) { star.y = -2; star.x = Math.random() * W() }
        } else {
          star.x -= star.speed * 1.6
          if (star.x < -2) { star.x = W() + 2; star.y = Math.random() * H() }
        }

        ctx.fillStyle = `rgba(210,200,175,${Math.min(1, star.op)})`
        ctx.fillRect(Math.round(star.x), Math.round(star.y), star.size, star.size)
      }

      // shooting stars — fire roughly every 6 seconds
      if (shootingStars) {
        if (frame % 360 === 0) shooters.push(makeShooter())

        for (const sh of shooters) {
          sh.tail.unshift({ x: sh.x, y: sh.y })
          if (sh.tail.length > 18) sh.tail.pop()
          sh.x += sh.vx
          sh.y += sh.vy
          sh.life -= sh.decay

          sh.tail.forEach((pt, i) => {
            const a = sh.life * (1 - i / sh.tail.length) * 0.7
            ctx.fillStyle = `rgba(220,210,180,${a})`
            ctx.fillRect(Math.round(pt.x), Math.round(pt.y), i < 3 ? 2 : 1, i < 3 ? 2 : 1)
          })
        }

        shooters = shooters.filter(
          sh => sh.life > 0 && sh.x < W() + 20 && sh.y < H() + 20
        )
      }
    }

    resize()
    window.addEventListener('resize', resize)
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [direction, shootingStars])

  const toggleMute = () => {
    const bgMusic = bgMusicRef.current

    if (bgMusic && !bgMusic.playing()) {
      bgMusic.play()
    }

    setIsMuted(muted => !muted)
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          width: '100%',
          height: '100%',
        }}
      />
      <button
        type="button"
        onClick={toggleMute}
        aria-pressed={isMuted}
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
        title={isMuted ? 'Unmute music' : 'Mute music'}
        style={{
          position: 'fixed',
          right: '1rem',
          bottom: '1rem',
          zIndex: 10000,
          pointerEvents: 'auto',
          border: '4px solid white',
          background: isMuted ? '#000' : '#fff',
          color: isMuted ? '#fff' : '#000',
          boxShadow: 'var(--shadow-pixel-frame-sm)',
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontSize: '0.65rem',
          lineHeight: 1,
          padding: '0.65rem 0.75rem',
          textTransform: 'uppercase',
          userSelect: 'none',
        }}
      >
        {isMuted ? 'Music off' : 'Music on'}
      </button>
    </>
  )
}
