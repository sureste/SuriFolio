import { motion, AnimatePresence } from 'framer-motion'
import { useGameNav } from './hooks/useGameNav'

export function GameNav() {
  const { cursorIndex, setCursorIndex, select, items } = useGameNav()

  return (
    <nav style={{
      position: 'fixed',
      left: '2rem',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem',
      fontFamily: '"Press Start 2P", monospace', // or your pixel font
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
            fontSize: '0.65rem',
            letterSpacing: '0.05em',
            color: i === cursorIndex ? '#e8e0c8' : '#555048',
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
                exit={{ opacity: 0 }}
                transition={{ opacity: { repeat: Infinity, duration: 0.8 }, x: { duration: 0.1 } }}
                style={{ display: 'inline-block', width: '8px' }}
              >
                ▶
              </motion.span>
            )}
            {i !== cursorIndex && (
              <span style={{ display: 'inline-block', width: '8px' }} />
            )}
          </AnimatePresence>

          <span>{item.label}</span>

          {/* "New" indicator for unvisited sections */}
          {/* {item.isNew && (
            <span style={{ fontSize: '0.5rem', color: '#a08060', marginLeft: '4px' }}>
              NEW
            </span>
          )} */}
        </div>
      ))}
    </nav>
  )
}