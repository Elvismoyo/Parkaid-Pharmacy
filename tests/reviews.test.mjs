import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readingTime, reviewIndex, canAdvance } from '../src/data/reviewTiming.ts'
import { barcodeRule, dropOffSubject, SERVICES_DATA } from '../src/data/pharmacyData.ts'

test('Short reviews have at least two seconds, long reviews allow up to eight', () => {
  for (const n of [1, 2, 3]) {
    assert.equal(readingTime('Great', n), 2000)
    assert.ok(readingTime('word '.repeat(70), n) <= 8000)
  }
  const comment = 'word '.repeat(28)
  assert.ok(readingTime(comment, 3) < readingTime(comment, 2))
  assert.ok(readingTime(comment, 2) < readingTime(comment, 1))
  assert.equal(readingTime('word '.repeat(55), 1), 8000)
})
test('Rotation waits for a visible, active, uninterrupted reading window', () => {
  const active = {
    visible: true,
    canSlide: true,
    tabActive: true,
    playing: true,
    readingFull: false,
    interacting: false,
  }
  assert.equal(canAdvance(active), true)
  for (const key of Object.keys(active)) {
    assert.equal(canAdvance({ ...active, [key]: !active[key] }), false, key)
  }
})
test('Carousel wraps without a partial final page at one, two or three visible cards', () => {
  for (const visible of [1, 2, 3]) {
    assert.equal(reviewIndex(-1, 7, visible), 7 - visible)
    assert.equal(reviewIndex(7 - visible, 7, visible), 7 - visible)
    assert.equal(reviewIndex(8 - visible, 7, visible), 0)
    assert.equal(reviewIndex(1, 0, visible), 0)
  }
})
test('The drop-off action opens the correct topic with the printed label requirement', () => {
  const service = SERVICES_DATA.find((s) => s.id === 'access-points')
  assert.equal(
    new URL(service.href, 'https://parkaidpharmacy.com').searchParams.get('subject'),
    dropOffSubject,
  )
  assert.match(barcodeRule, /printed barcoded labels only/i)
})
