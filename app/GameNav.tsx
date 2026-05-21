import { motion, AnimatePresence } from 'framer-motion'
import { useGameNav } from './hooks/useGameNav'

export function GameNav() {
  const { cursorIndex, setCursorIndex, select, items } = useGameNav()

  console.log({cursorIndex, items})

  return (
    <nav style={{
      position: 'fixed',
      left: 'var(--game-nav-left)',
      top: '50%',
      transform: 'translateY(-50%)',
      width: 'var(--game-nav-width)',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem',
      boxSizing: 'border-box',
    }}>
      {items.map((item, i) => (
        <div
          key={item.id}
          onMouseEnter={() => setCursorIndex(i)}
          onClick={() => select(i)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            padding: '0.4rem 0',
            fontSize: '1rem',
            letterSpacing: '0.05em',
            color: i === cursorIndex ? '#e8e0c8' : '#555048',
            transform: i === cursorIndex ? 'translateX(0.5rem)' : 'translateX(0)',
            marginRight: i === cursorIndex ? '-0.5rem' : '0',
            transition: 'color 0.1s',
            userSelect: 'none',
          }}
        >
          {/* The animated cursor glyph */}
          <AnimatePresence>
            {i === cursorIndex && (
              <motion.span
                key="cursor"
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: [1, 0, 1], x: 0 }}
                hidden={i !== cursorIndex}
                transition={{ opacity: { repeat: Infinity },  }}
                style={{ 
                  display: 'inline-block', 
                  width: '8px' 
                }}
              >
              {'>'}
              </motion.span>
            )}
            
          </AnimatePresence>

          <span style=
          {{ minWidth: '100px', 
          width: '100%',
          overflowWrap: 'break-word' 
          }}>{item.label}</span>
        </div>
      ))}
    </nav>
  )
}
