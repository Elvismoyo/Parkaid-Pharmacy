import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Pause, Play, ChevronLeft, ChevronRight, Star, X } from 'lucide-react'
import { PHARMACY_INFO } from '../data/pharmacyData'
import { publicEndpoint } from '../data/publicConfig'
import { readingTime, reviewIndex } from '../data/reviewTiming'
import { useReviewRotation } from './useReviewRotation'
import './GoogleReviews.css'

interface GoogleReviewItem {
  reviewId: string
  starRating: 'ONE' | 'TWO' | 'THREE' | 'FOUR' | 'FIVE'
  createTime: string
  comment?: string
  reviewer?: {
    displayName?: string
    profilePhotoUrl?: string
  }
}

const reviewsEndpoint = publicEndpoint(import.meta.env.VITE_REVIEWS_URL)
const googleListing =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(PHARMACY_INFO.name + ', ' + PHARMACY_INFO.address)
const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

function formatRelativeTime(isoDate: string) {
  const seconds = Math.round((Date.parse(isoDate) - Date.now()) / 1000)
  if (!Number.isFinite(seconds)) return ''
  const elapsed = Math.abs(seconds)
  if (elapsed < 3600) return relative.format(Math.round(seconds / 60), 'minute')
  if (elapsed < 86400) return relative.format(Math.round(seconds / 3600), 'hour')
  if (elapsed < 2592000) return relative.format(Math.round(seconds / 86400), 'day')
  if (elapsed < 31536000) return relative.format(Math.round(seconds / 2592000), 'month')
  return relative.format(Math.round(seconds / 31536000), 'year')
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="#4285f4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.07 5.07 0 0 1-2.2 3.32v2.77h3.56c2.08-1.92 3.28-4.74 3.28-8.1Z"
      />
      <path
        fill="#34a853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66L16 17.81c-1.09.7-2.43 1.08-4 1.08-3.07 0-5.68-2.07-6.61-4.84H1.71v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#fbbc05"
        d="M5.84 14.1A6.65 6.65 0 0 1 5.5 12c0-.73.12-1.44.34-2.1V7.06H2.17a11 11 0 0 0 0 9.88l3.67-2.84Z"
      />
      <path
        fill="#ea4335"
        d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.55 10.55 0 0 0 12 1 11 11 0 0 0 2.17 7.06L5.84 9.9A6.57 6.57 0 0 1 12 5.37Z"
      />
    </svg>
  )
}

function Byline({ review }: { review: GoogleReviewItem }) {
  const [imgError, setImgError] = useState(false)
  const photo = review.reviewer?.profilePhotoUrl
  const name = review.reviewer?.displayName?.trim() || 'Google reviewer'
  const when = formatRelativeTime(review.createTime)
  return (
    <div className="pr-byline">
      {photo && !imgError ? (
        <img
          src={photo}
          alt=""
          loading="lazy"
          width={40}
          height={40}
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="pr-initial" aria-hidden="true">
          {Array.from(name)[0].toUpperCase()}
        </span>
      )}
      <div>
        <strong dir="auto">{name}</strong>
        {when && <time dateTime={review.createTime}>{when}</time>}
      </div>
    </div>
  )
}

function Stars({ rating }: { rating: GoogleReviewItem['starRating'] }) {
  const count = rating === 'FOUR' ? 4 : 5
  return (
    <span className="pr-stars" role="img" aria-label={count + ' out of 5 stars'}>
      {Array.from({ length: count }, (_, i) => (
        <Star key={i} size={18} strokeWidth={1.5} fill="currentColor" aria-hidden="true" />
      ))}
    </span>
  )
}

function ReviewCard({ review, open }: { review: GoogleReviewItem; open: () => void }) {
  const text = useRef<HTMLParagraphElement>(null)
  const [clipped, setClipped] = useState(false)
  useEffect(() => {
    const el = text.current
    if (!el) return
    const measure = () => setClipped(el.scrollHeight > el.clientHeight + 1)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [review.comment])
  return (
    <article className="pr-card">
      <Stars rating={review.starRating} />
      <p className="pr-text" dir="auto" ref={text}>
        {review.comment?.trim()}
      </p>
      {clipped && (
        <button type="button" className="pr-more" aria-haspopup="dialog" onClick={open}>
          Read full review
        </button>
      )}
      <Byline review={review} />
    </article>
  )
}

export function GoogleReviews() {
  const [reviews, setReviews] = useState<GoogleReviewItem[]>([])
  const [loading, setLoading] = useState(Boolean(reviewsEndpoint))
  const [selected, setSelected] = useState<GoogleReviewItem | null>(null)
  const [slides, setSlides] = useState({ first: 0, visible: 3 })
  const track = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const canSlide = reviews.length > slides.visible

  useEffect(() => {
    if (!reviewsEndpoint) return
    const abort = new AbortController()
    const timeout = window.setTimeout(() => {
      abort.abort()
      setLoading(false)
    }, 12000)
    fetch(reviewsEndpoint, { signal: abort.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GoogleReviewItem[]) => {
        if (abort.signal.aborted || !Array.isArray(data)) return
        const topReviews = data
          .filter((r) => r.starRating === 'FOUR' || r.starRating === 'FIVE')
          .filter((r) => typeof r.comment === 'string' && r.comment.trim())
          .sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime())
        setReviews(topReviews)
      })
      .catch(() => {
        /* The Google listing remains available even without the feed. */
      })
      .finally(() => {
        clearTimeout(timeout)
        if (!abort.signal.aborted) setLoading(false)
      })
    return () => {
      clearTimeout(timeout)
      abort.abort()
    }
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el || !el.firstElementChild) return
    const measure = () => {
      const width = el.firstElementChild!.getBoundingClientRect().width
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0
      if (!width) return
      const position = Math.round(el.scrollLeft / (width + gap))
      const visible = Math.max(1, Math.round((el.clientWidth + gap) / (width + gap)))
      const first = Math.max(0, Math.min(reviews.length - visible, position))
      setSlides((prev) =>
        prev.first === first && prev.visible === visible ? prev : { first, visible },
      )
    }
    measure()
    const watcher = new ResizeObserver(measure)
    watcher.observe(el)
    watcher.observe(el.firstElementChild)
    el.addEventListener('scroll', measure, { passive: true })
    return () => {
      watcher.disconnect()
      el.removeEventListener('scroll', measure)
    }
  }, [reviews])

  useEffect(() => {
    if (selected) dialog.current?.showModal()
  }, [selected])

  const last = Math.max(0, reviews.length - slides.visible)
  const move = useCallback(
    (position: number) => {
      const el = track.current
      if (!el) return
      const index = reviewIndex(position, reviews.length, slides.visible)
      const card = el.children[index] as HTMLElement | undefined
      if (!card) return
      const wrap = position !== index
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      // Never scroll all the way back through the entire feed at the seam.
      el.scrollTo({ left: card.offsetLeft, behavior: wrap || reduced ? 'instant' : 'smooth' })
      if (wrap && !reduced)
        el.animate?.([{ opacity: 0.48 }, { opacity: 1 }], { duration: 330, easing: 'ease-out' })
    },
    [reviews.length, slides.visible],
  )
  const delay = readingTime(reviews[slides.first]?.comment ?? '', slides.visible)
  const rotation = useReviewRotation({
    track,
    canSlide,
    readingFull: !!selected,
    first: slides.first,
    delay,
    move,
  })
  function browse(position: number) {
    rotation.setPlaying(false)
    move(position)
  }
  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!canSlide || event.altKey || event.metaKey || event.ctrlKey) return
    const direction: Record<string, number> = {
      ArrowLeft: slides.first - 1,
      ArrowRight: slides.first + 1,
      Home: 0,
      End: last,
    }
    if (Object.prototype.hasOwnProperty.call(direction, event.key)) {
      event.preventDefault()
      browse(direction[event.key])
    }
  }

  return (
    <section className="pr" id="reviews" aria-labelledby="pr-title" tabIndex={-1}>
      <div className="wrap">
        <div className="pr-head">
          <div>
            <p className="eyebrow">
              <GoogleMark /> Google reviews
            </p>
            <h2 id="pr-title">What our neighbors say</h2>
          </div>
          <a className="btn btn-outline" href={googleListing} target="_blank" rel="noreferrer">
            {reviews.length ? 'All reviews on Google' : 'Read reviews on Google'}
          </a>
        </div>
        {reviews.length > 0 ? (
          <>
            <div
              id="pr-track"
              className="pr-track"
              ref={track}
              onKeyDown={handleKeys}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') rotation.setOver(true)
              }}
              onPointerLeave={() => rotation.setOver(false)}
              onPointerDown={() => rotation.setTouching(true)}
              onFocus={(event) =>
                rotation.setFocused(
                  event.target.matches(':focus-visible') || event.currentTarget !== event.target,
                )
              }
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) rotation.setFocused(false)
              }}
              tabIndex={canSlide ? 0 : undefined}
              role="group"
              aria-roledescription="carousel"
              aria-label="Selected Google reviews"
            >
              {reviews.map((review, i) => (
                <ReviewCard
                  key={review.reviewId || i}
                  review={review}
                  open={() => setSelected(review)}
                />
              ))}
            </div>
            <div className="pr-foot">
              <span>Selected 4- and 5-star reviews</span>
              {canSlide && (
                <div className="pr-nav">
                  <span aria-live={rotation.playing ? 'off' : 'polite'} className="pr-sr">
                    {'Reviews ' +
                      (slides.first + 1) +
                      ' to ' +
                      Math.min(slides.first + slides.visible, reviews.length) +
                      ' of ' +
                      reviews.length}
                  </span>
                  <button
                    type="button"
                    aria-label={
                      rotation.playing ? 'Pause automatic reviews' : 'Play automatic reviews'
                    }
                    title={rotation.playing ? 'Pause automatic reviews' : 'Play automatic reviews'}
                    className="pr-auto"
                    aria-controls="pr-track"
                    onClick={() => rotation.setPlaying(!rotation.playing)}
                  >
                    {rotation.rotating && (
                      <svg
                        key={slides.first + '-' + delay}
                        className="pr-timer"
                        aria-hidden="true"
                        viewBox="0 0 44 44"
                      >
                        <circle
                          style={{ animationDuration: delay + 'ms' }}
                          cx="22"
                          cy="22"
                          r="20.5"
                          pathLength="100"
                        />
                      </svg>
                    )}
                    {rotation.playing ? (
                      <Pause aria-hidden="true" size={16} fill="currentColor" />
                    ) : (
                      <Play aria-hidden="true" size={16} fill="currentColor" />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Previous review"
                    aria-controls="pr-track"
                    onClick={() => browse(slides.first - 1)}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    aria-controls="pr-track"
                    onClick={() => browse(slides.first + 1)}
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </div>
          </>
        ) : loading ? (
          <p className="pr-loading" role="status">
            Loading reviews…
          </p>
        ) : null}
        <dialog
          ref={dialog}
          className="popup pr-dialog"
          aria-label="Full Google review"
          onClose={() => setSelected(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close()
          }}
        >
          <div className="pop-inside">
            <button
              type="button"
              className="close"
              aria-label="Close review"
              onClick={() => dialog.current?.close()}
            >
              <X size={22} />
            </button>
            {selected && (
              <>
                <Stars rating={selected.starRating} />
                <p dir="auto">{selected.comment?.trim()}</p>
                <Byline review={selected} />
              </>
            )}
          </div>
        </dialog>
      </div>
    </section>
  )
}
