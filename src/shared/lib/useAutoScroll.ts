import { useEffect, useRef, useState } from 'react'

interface AutoScrollOptions {
  /** Asl elementlar soni (nusxalarsiz) */
  count: number
  /** O'zgarsa (ro'yxat qayta yuklansa) hook elementga qaytadan ulanadi */
  resetKey: unknown
  interval?: number
}

/**
 * Gorizontal ro'yxatni har `interval` ms da bitta kartochkaga suradi va cheksiz aylantiradi.
 *
 * `loop` true bo'lsa, komponent ro'yxatni ikkinchi marta (nusxa, `inert`) chizishi kerak. Nusxa boshiga yetganda
 * scroll ko'rinmas tarzda asl boshiga sakraydi — ikkala joy bir xil ko'rinadi, shuning uchun aylanish uzilmaydi.
 * Ro'yxat ekranga sig'sa `loop` false — nusxa chizilmaydi va hech narsa aylanmaydi.
 *
 * Foydalanuvchi ustiga kelsa, bossa yoki fokus qilsa to'xtaydi. `prefers-reduced-motion` da aylanmaydi.
 */
export function useAutoScroll<T extends HTMLElement>({ count, resetKey, interval = 3500 }: AutoScrollOptions) {
  const ref = useRef<T>(null)
  const [loop, setLoop] = useState(false)

  // Asl elementlar ekranga sig'adimi — o'lcham o'zgarganda qayta tekshiramiz
  useEffect(() => {
    const element = ref.current
    if (!element || count === 0) return

    const measure = () => {
      const first = element.children[0] as HTMLElement | undefined
      const last = element.children[count - 1] as HTMLElement | undefined
      if (!first || !last) return
      const contentWidth = last.offsetLeft + last.offsetWidth - first.offsetLeft
      setLoop(contentWidth > element.clientWidth + 1)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [count, resetKey])

  useEffect(() => {
    const element = ref.current
    if (!element || !loop || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let paused = false
    const pause = () => (paused = true)
    const resume = () => (paused = false)

    const timer = window.setInterval(() => {
      if (paused || document.hidden) return
      const first = element.children[0] as HTMLElement | undefined
      const clone = element.children[count] as HTMLElement | undefined
      if (!first || !clone) return

      // Bitta to'liq to'plam kengligi (gap bilan) — nusxa aynan shuncha o'ngda boshlanadi
      const setWidth = clone.offsetLeft - first.offsetLeft
      const gap = parseFloat(getComputedStyle(element).columnGap) || 0
      const step = first.offsetWidth + gap

      if (element.scrollLeft >= setWidth - 1) {
        element.scrollTo({ left: element.scrollLeft - setWidth, behavior: 'instant' })
      }
      element.scrollTo({ left: element.scrollLeft + step, behavior: 'smooth' })
    }, interval)

    const events: [string, () => void][] = [
      ['pointerenter', pause],
      ['pointerleave', resume],
      ['touchstart', pause],
      ['touchend', resume],
      ['focusin', pause],
      ['focusout', resume],
    ]
    events.forEach(([name, handler]) => element.addEventListener(name, handler, { passive: true }))

    return () => {
      window.clearInterval(timer)
      events.forEach(([name, handler]) => element.removeEventListener(name, handler))
    }
  }, [loop, count, interval, resetKey])

  return { ref, loop }
}
