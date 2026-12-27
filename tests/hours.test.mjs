import { test } from 'node:test'
import assert from 'node:assert/strict'
import { brooklynHours } from '../src/data/hours.ts'
import { PHARMACY_INFO, deliveryPath, SERVICES_DATA } from '../src/data/pharmacyData.ts'
for (const [stamp, weekday, open, next] of [
  ['2026-12-21T14:59:00Z', 'Monday', false, 'Opens at 10 AM'],
  ['2026-12-21T15:00:00Z', 'Monday', true, 'Open until 7 PM'],
  ['2026-12-22T00:00:00Z', 'Monday', false, 'Opens tomorrow at 10 AM'],
  ['2026-12-18T18:59:00Z', 'Friday', true, 'Open until 2 PM'],
  ['2026-12-18T19:00:00Z', 'Friday', false, 'Opens Sunday at 11 AM'],
  ['2026-12-19T15:00:00Z', 'Saturday', false, 'Opens tomorrow at 11 AM'],
  ['2026-12-20T16:00:00Z', 'Sunday', true, 'Open until 5 PM'],
  ['2026-12-20T22:00:00Z', 'Sunday', false, 'Opens tomorrow at 10 AM'],
  ['2026-07-13T14:00:00Z', 'Monday', true, 'Open until 7 PM'],
  ['2026-07-13T04:00:00Z', 'Monday', false, 'Opens at 10 AM'],
]) {
  test('New York hours at ' + stamp, () => {
    const hour = brooklynHours(new Date(stamp))
    assert.equal(hour.today.day, weekday)
    assert.equal(hour.open, open)
    assert.equal(hour.next, next)
  })
}

test('Service paths keep the original OTC subject and use only the contact page or the store phone', () => {
  const order = SERVICES_DATA.find((service) => service.id === 'otc-delivery')
  assert.equal(order.href, deliveryPath)
  assert.equal(
    new URL(deliveryPath, 'https://parkaidpharmacy.com').searchParams.get('subject'),
    'OTC Delivery Order',
  )
  for (const service of SERVICES_DATA)
    assert.ok(
      service.href === PHARMACY_INFO.phoneHref || service.href.startsWith('/contact?subject='),
    )
})
