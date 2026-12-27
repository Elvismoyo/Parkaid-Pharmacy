import { useEffect, useState, type RefObject } from 'react'
import { canAdvance } from '../data/reviewTiming'

const motionQuery = '(prefers-reduced-motion: reduce)'

export function useReviewRotation({
  track,
  canSlide,
  readingFull,
  first,
  delay,
  move,
}: {
  track: RefObject<HTMLDivElement>
  canSlide: boolean
  readingFull: boolean
  first: number
  delay: number
  move: (position: number) => void
}) {
  const [playing, setPlaying] = useState(() => !matchMedia(motionQuery).matches)
  const [visible, setVisible] = useState(false)
  const [tabActive, setTabActive] = useState(!document.hidden)
  const [over, setOver] = useState(false)
  const [touching, setTouching] = useState(false)
  const [focused, setFocused] = useState(false)
  const rotating = canAdvance({
    playing,
    visible,
    tabActive,
    interacting: over || touching || focused,
    canSlide,
    readingFull,
  })

  useEffect(() => {
    const preference = matchMedia(motionQuery)
    const reduce = () => {
      if (preference.matches) setPlaying(false)
    }
    const visibility = () => setTabActive(!document.hidden)
    const release = () => setTouching(false)
    document.addEventListener('visibilitychange', visibility)
    preference.addEventListener('change', reduce)
    window.addEventListener('pointerup', release)
    window.addEventListener('pointercancel', release)
    return () => {
      document.removeEventListener('visibilitychange', visibility)
      preference.removeEventListener('change', reduce)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', release)
    }
  }, [])
  useEffect(() => {
    const node = track.current
    if (!canSlide || !node) return
    // A landscape phone can have a viewport shorter than a review card.
    const isVisible = (pixels: number, height: number, viewport: number) =>
      setVisible(pixels >= 0.55 * Math.min(height, viewport))
    if (typeof IntersectionObserver === 'undefined') {
      function measure() {
        const box = node!.getBoundingClientRect()
        isVisible(Math.min(box.bottom, innerHeight) - Math.max(box.top, 0), box.height, innerHeight)
      }
      measure()
      window.addEventListener('scroll', measure, { passive: true })
      window.addEventListener('resize', measure)
      return () => {
        window.removeEventListener('scroll', measure)
        window.removeEventListener('resize', measure)
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible(
          entry.intersectionRect.height,
          entry.boundingClientRect.height,
          entry.rootBounds?.height || window.innerHeight,
        )
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [track, canSlide])

  // Restart with a full reading window after a pause, swipe or visibility change.
  useEffect(() => {
    if (!rotating) return
    const timer = window.setTimeout(() => {
      if (!document.hidden) move(first + 1)
    }, delay)
    return () => window.clearTimeout(timer)
  }, [rotating, delay, first, move])

  return { playing, setPlaying, rotating, setOver, setTouching, setFocused }
}
