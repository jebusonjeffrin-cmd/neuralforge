'use client'

import { useEffect, useRef } from 'react'

export interface MousePosition {
  x: number
  y: number
}

// Shared singleton — single event listener across the app
const listeners = new Set<(pos: MousePosition) => void>()
let isListening = false
let current: MousePosition = { x: -1000, y: -1000 }

function startListening() {
  if (isListening || typeof window === 'undefined') return
  isListening = true
  window.addEventListener('mousemove', (e) => {
    current = { x: e.clientX, y: e.clientY }
    listeners.forEach((fn) => fn(current))
  }, { passive: true })
}

export function useMousePosition(
  callback: (pos: MousePosition) => void,
  deps: unknown[] = []
) {
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  useEffect(() => {
    startListening()
    const fn = (pos: MousePosition) => callbackRef.current(pos)
    listeners.add(fn)
    return () => { listeners.delete(fn) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return current
}
