import { useEffect, useState } from 'react'

/**
 * Element ekranda koʻrinib turganini kuzatadi (IntersectionObserver).
 * Callback-ref qaytaradi — element keyinroq (yuklanishdan soʻng) paydo boʻlsa ham ulanadi.
 */
export function useInView<T extends Element>(rootMargin = '0px') {
  const [element, setElement] = useState<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin })
    observer.observe(element)
    return () => observer.disconnect()
  }, [element, rootMargin])

  return { ref: setElement, element, inView }
}
