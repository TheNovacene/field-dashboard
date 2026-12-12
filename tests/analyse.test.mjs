// Run with: npm test   (node's built-in test runner, no extra dependencies)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { analyse } from '../src/utils/analyse.js'
import { buildSignature, assertContentFree } from '../src/utils/signature.js'

const corpus = name => readFileSync(new URL(`./corpus/${name}.txt`, import.meta.url), 'utf8')

test('c² is impedance: talking past each other costs more than building on each other', () => {
  const connected = analyse(corpus('connected'))
  const misread = analyse(corpus('misread'))
  assert.ok(misread.connection.value > connected.connection.value)
  assert.ok(misread.impact.display < connected.impact.display)
})

test('I is not capped at 1 and c² has a floor', () => {
  for (const name of ['connected', 'misread', 'session', 'inverse', 'shuffled', 'noise_injected']) {
    const r = analyse(corpus(name))
    assert.ok(r.connection.value >= 0.05)
    assert.equal(r.impact.display, (r.energy.value * r.coherence.value) / Math.max(r.connection.value, 0.05))
  }
})

test('the signature carries measures and a hash, but no words and no names', async () => {
  const text = corpus('session')
  const r = analyse(text)
  const sig = await buildSignature(text, r, new Date('2026-12-12T00:00:00Z'))
  assert.match(sig.input_hash, /^sha256:[0-9a-f]{64}$/)
  assert.deepEqual(Object.keys(sig.metrics), ['E', 's', 'c2', 'I'])
  const flat = JSON.stringify(sig)
  for (const name of r.meta.speakers.filter(s => s !== 'Unknown')) assert.ok(!flat.includes(name), name)
  assert.ok(!flat.includes(text.slice(0, 30)))
})

test('assertContentFree refuses a signature that carries content', () => {
  assert.throws(() => assertContentFree({ metrics: {}, text: 'hello' }))
  assert.throws(() => assertContentFree({ note: 'said by Alice' }, '', ['Alice']))
})

test('known limit: word counting cannot tell a shuffled conversation from the original', () => {
  const a = analyse(corpus('session')), b = analyse(corpus('shuffled'))
  assert.ok(Math.abs(a.impact.display - b.impact.display) < 0.15)
})
