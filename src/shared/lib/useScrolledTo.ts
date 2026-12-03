import { useEffect, useState } from 'react'

/**
 * Foydalanuvchi elementgacha scroll qilib yetganmi (element ekranda yoki undan yuqorida).
 * IntersectionObserver emas, scroll hodisasi — tez sakrab oʻtilganda ham holat toʻgʻri qoladi.
 */
export function useScrolledTo<T extends Element>() {
  const [element, setElement] = useState<T | null>(null)
  const [reached, setReached] = useState(false)

  useEffect(() => {
    if (!element) return
    const update = () => setReached(element.getBoundingClientRect().top < window.innerHeight)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [element])

  return { ref: setElement, reached }
}
