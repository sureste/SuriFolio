import { useState, useEffect, useCallback } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import {Howl, Howler} from 'howler';
import { useLocation, useNavigate } from 'react-router'
import { MENU_ITEMS } from '../data/menuItems'
import type { MenuItem } from '../data/menuItems'

type UseGameNavResult = {
  cursorIndex: number
  setCursorIndex: Dispatch<SetStateAction<number>>
  select: (index: number) => void
  items: readonly MenuItem[]
}

const DEFAULT_INDEX = 0

function getValidIndex(index: number, total: number): number {
  if (total === 0) {
    return DEFAULT_INDEX
  }

  return ((index % total) + total) % total
}

export function useGameNav(): UseGameNavResult {
  const navigate = useNavigate()
  const location = useLocation()
  const itemCount: number = MENU_ITEMS.length
  const selectSound = new Howl({
    src: ['/soundEffect.mp3'],
    volume: 0.1,
  })
  const currentIndex = MENU_ITEMS.findIndex(i => i.path === location.pathname)
  const [cursorIndex, setCursorIndex] = useState<number>(
    currentIndex === -1 ? DEFAULT_INDEX : currentIndex
  )

  useEffect(() => {
    setCursorIndex(currentIndex === -1 ? DEFAULT_INDEX : currentIndex)
  }, [currentIndex])

  const select = useCallback((index: number) => {
    if (itemCount === 0) {
      return
    }

    const nextIndex = getValidIndex(index, itemCount)
    const nextItem = MENU_ITEMS[nextIndex]

    if (!nextItem) {
      return
    }

    setCursorIndex(nextIndex)
    navigate(nextItem.path)
    selectSound.play()
  }, [itemCount, navigate])

  useEffect(() => {
    if (itemCount === 0) {
      return
    }

    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        setCursorIndex(i => getValidIndex(i - 1, itemCount))
    selectSound.play()
      }
      if (e.key === 'ArrowDown') {
        setCursorIndex(i => getValidIndex(i + 1, itemCount))
    selectSound.play()
      }
      if (e.key === 'Enter') {
        select(cursorIndex)
      }
    }

    window.addEventListener('keydown', handler)

    return () => window.removeEventListener('keydown', handler)
  }, [cursorIndex, itemCount, select])

  return { cursorIndex, setCursorIndex, select, items: MENU_ITEMS }
}
