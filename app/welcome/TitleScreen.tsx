import { AnimatePresence, motion } from 'framer-motion'
import { type CSSProperties, useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import logo from "/logo.png"
export default function TitleScreen() {
  const navigate = useNavigate()
  const [isExiting, setIsExiting] = useState(false)
  const logoMaskStyle = { '--logo-mask': `url(${logo})` } as CSSProperties & {
    '--logo-mask': string
  }

  const openMenu = useCallback(() => {
    if (isExiting) {
      return
    }

    setIsExiting(true)
  }, [isExiting])

  useEffect(() => {
    if (!isExiting) {
      window.addEventListener('keydown', openMenu)
    }

    return () => window.removeEventListener('keydown', openMenu)
  }, [isExiting, openMenu])

  const handleScreenAnimationComplete = () => {
    if (isExiting) {
      navigate('/start')
    }
  }

  return (
    <motion.div
      className="relative min-h-screen  flex flex-col items-center justify-center overflow-hidden"
      onClick={openMenu}
      animate={
        isExiting
          ? {
              opacity: [1, 1, 0.85, 1, 0.35, 0.75, 0],
              filter: [
                'brightness(1)',
                'brightness(2.2)',
                'brightness(0.35)',
                'brightness(1.7)',
                'brightness(0.15)',
                'brightness(1.1)',
                'brightness(0)',
              ],
            }
          : { opacity: 1, filter: 'brightness(1)' }
      }
      transition={isExiting ? { duration: 1.35, times: [0, 0.08, 0.14, 0.25, 0.34, 0.5, 1] } : undefined}
      onAnimationComplete={handleScreenAnimationComplete}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 bg-[#f5d58a]"
        initial={false}
        animate={isExiting ? { opacity: [0, 0.16, 0, 0.28, 0, 0.08, 0] } : { opacity: 0 }}
        transition={isExiting ? { duration: 1.05, times: [0, 0.08, 0.13, 0.22, 0.3, 0.42, 1] } : undefined}
      />

      <AnimatePresence initial={false}>
          <motion.div
            className="text-[104px] text-[#2e2920] mb-10 tracking-widest"
          >
            <span
              role="img"
              aria-label="logo"
              className="block h-14 w-14 bg-[#c8bc98] mask-(--logo-mask) mask-center mask-no-repeat mask-contain [-webkit-mask-image:var(--logo-mask)] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]"
              style={logoMaskStyle}
            />
          </motion.div>
        
      </AnimatePresence>

      <h1 className="text-[22px] tracking-[0.3em] text-[#c8bc98] mb-1 animate-[fadeup_1.4s_0.9s_both]">
        SURIFOLIO
      </h1>

      <p className="text-[14px] tracking-[0.5em] text-[#3a3428] mb-16 animate-[fadeup_1.2s_1.3s_both]">
        v 1 . 0 . 0
      </p>

      <button
        onClick={openMenu}
        className="text-[16px] tracking-[0.18em] text-[#6a5e44] animate-[blink_1.4s_step-start_infinite] bg-transparent border-none cursor-pointer font-pixel"
      >
        - press any key -
      </button>

      <span className="absolute bottom-4 right-5 text-[6px] text-white tracking-widest font-pixel">
        By Suring
      </span>
    </motion.div>
  )
}
