import { useEffect, useMemo, useRef, useState } from 'react'

export function TaglineReveal({ text }) {
  const containerRef = useRef(null)
  const words = useMemo(() => text.split(' '), [text])
  const [activeCount, setActiveCount] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setActiveCount(words.length)
      return
    }

    let rafId = null
    const updateProgress = () => {
      rafId = null
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.85
      const end = vh * 0.28
      const raw = (start - rect.top) / (start - end)
      const clamped = Math.max(0, Math.min(1, raw))
      const count = Math.round(clamped * words.length)
      setActiveCount((prev) => (prev === count ? prev : count))
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateProgress)
    }

    let isVisible = false
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false
        if (isVisible) {
          updateProgress()
          window.addEventListener('scroll', onScroll, { passive: true })
        } else {
          window.removeEventListener('scroll', onScroll)
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [words.length])

  return (
    <p
      ref={containerRef}
      className="max-w-[680px] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-balance leading-[1.12]"
    >
      {words.map((word, index) => {
        const active = index < activeCount
        return (
          <span
            key={`${word}-${index}`}
            style={{
              opacity: active ? 1 : 0.28,
              transition: 'opacity 500ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="inline-block mr-[0.26em] text-[#FFFFFF]"
          >
            {word}
          </span>
        )
      })}
    </p>
  )
}
