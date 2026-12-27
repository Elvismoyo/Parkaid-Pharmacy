import { PHARMACY_INFO as info } from './pharmacyData.ts'

// Use the same published hours as the contact page, even when a visitor
// is outside Eastern time. These are regular hours without holiday overrides.
const localTime = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  timeZone: 'America/New_York',
  hour: 'numeric',
  minute: '2-digit',
  hourCycle: 'h23',
})
const minutes = (stamp: string) => {
  const match = stamp.match(/^(\d+):(\d{2}) (AM|PM)$/)
  if (!match) throw new Error('Expected a store hour formatted as h:mm AM or h:mm PM')
  return ((Number(match[1]) % 12) + (match[3] === 'PM' ? 12 : 0)) * 60 + Number(match[2])
}
export function brooklynHours(date: Date) {
  const parts = localTime.formatToParts(date)
  const get = (key: string) => parts.find((p) => p.type === key)?.value
  const now = Number(get('hour')) * 60 + Number(get('minute'))
  const index = info.hours.findIndex((row) => row.day === get('weekday'))
  const today = info.hours[index]
  const [start, end] = today.time.split(' – ')
  const open = !!end && minutes(start) <= now && now < minutes(end)
  const short = (time: string) => time.replace(':00', '')
  let next = ''
  if (open) next = 'Open until ' + short(end)
  else if (end && now < minutes(start)) next = 'Opens at ' + short(start)
  else {
    for (let skip = 1; skip <= 7; skip++) {
      const day = info.hours[(index + skip) % 7]
      if (day.time === 'Closed') continue
      next =
        'Opens ' + (skip === 1 ? 'tomorrow' : day.day) + ' at ' + short(day.time.split(' – ')[0])
      break
    }
  }
  return { today, open, next }
}
