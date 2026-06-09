// Leerdoel 2 — scroll-triggered animaties via IntersectionObserver

import { useEffect, useRef, useState } from 'react'

export function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const markVisible = () => {
      setIsVisible(true)
      observer.disconnect()
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) markVisible()
      },
      { threshold }
    )

    observer.observe(el)

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      markVisible()
    }

    return () => observer.disconnect()
  }, [threshold])

  return [ref, isVisible]
}
