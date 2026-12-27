// A card stays in view across multiple advances on wider screens.
// Leave extra time on the first screen and when only one review fits.
export function readingTime(comment: string, visible: number) {
  const words = comment.trim().split(/\s+/u).filter(Boolean).length
  const ms = Math.min(8000, 1200 + words * 225)
  const factor = visible >= 3 ? 2.3 : visible === 2 ? 1.55 : 1
  return Math.max(2000, Math.round(ms / factor))
}
export function reviewIndex(position: number, count: number, visible: number) {
  const end = Math.max(count - visible, 0)
  return position < 0 ? end : position > end ? 0 : position
}
export interface ReviewState {
  canSlide: boolean
  playing: boolean
  visible: boolean
  tabActive: boolean
  interacting: boolean
  readingFull: boolean
}
export function canAdvance(state: ReviewState) {
  return (
    state.canSlide &&
    state.playing &&
    state.visible &&
    state.tabActive &&
    !state.interacting &&
    !state.readingFull
  )
}
