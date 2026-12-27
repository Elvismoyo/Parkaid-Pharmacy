import { test } from 'node:test'
import assert from 'node:assert/strict'
import { contactConfig, publicEndpoint } from '../src/data/publicConfig.ts'

const endpoint = 'https://api.example/contact'
const productionHosts = ['parkaidpharmacy.com', 'www.parkaidpharmacy.com']

test('Local and preview hosts always use Check form, even with complete settings', () => {
  for (const host of ['localhost', '127.0.0.1', '[::1]', 'preview.example', 'parkaidpharmacy.com.example'])
    assert.equal(contactConfig(host, 'sample', endpoint), undefined)
})

test('Both production hosts need the public site key and a valid endpoint', () => {
  for (const host of productionHosts) {
    assert.equal(contactConfig(host), undefined)
    assert.equal(contactConfig(host, '  ', endpoint), undefined)
    assert.equal(contactConfig(host, 'sample'), undefined)
    assert.equal(contactConfig(host, 'sample', '/contact'), undefined)
    assert.deepEqual(contactConfig(host, ' sample ', endpoint), { siteKey: 'sample', endpoint })
  }
})

test('Incomplete or insecure endpoint settings keep the fallback UI', () => {
  for (const input of [undefined, '', '  ', 'invalid', '/getInfo', 'http://api.example/getInfo', 'https://user@api.example'])
    assert.equal(publicEndpoint(input), undefined)
  assert.equal(publicEndpoint('  https://api.example/getInfo '), 'https://api.example/getInfo')
})
