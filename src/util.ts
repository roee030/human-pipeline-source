import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

const clamp = (n: number) => Math.max(0, Math.min(1, n))
export const a = (hex: string, alpha: number) =>
  hex + Math.round(clamp(alpha) * 255).toString(16).padStart(2, '0')

export function useFit(w: number, h: number, max = 1.7) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      setScale(Math.max(0.3, Math.min(width / w, height / h, max)))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [w, h, max])
  return { ref, scale }
}

export const TOTAL_SECONDS = 15 * 60

export function useCountdown(total = TOTAL_SECONDS) {
  const [remaining, setRemaining] = useState(total)
  const [running, setRunning] = useState(false)
  const endAt = useRef(0)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.round((endAt.current - Date.now()) / 1000))
      setRemaining(left)
      if (left === 0) setRunning(false)
    }, 500)
    return () => window.clearInterval(id)
  }, [running])

  const toggle = useCallback(() => {
    if (running) {
      setRunning(false)
    } else {
      endAt.current = Date.now() + remaining * 1000
      setRunning(true)
    }
  }, [running, remaining])
  const reset = useCallback(() => {
    setRunning(false)
    setRemaining(total)
  }, [total])
  return { remaining, running, toggle, reset }
}

export const fmt = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
