import assert from 'node:assert/strict'
import test from 'node:test'
import { profile, starters, steps } from '../lib/wa.ts'

test('the profile fits WhatsApp’s limits', () => {
  assert.ok(profile.about.length <= 139)
  assert.ok(profile.description.length <= 512, `description is ${profile.description.length}`)
  assert.ok(profile.address.length <= 256)
})
test('starters fit WhatsApp’s limits: four, 80 characters, no emoji', () => {
  assert.ok(starters.length <= 4)
  for (const [label] of starters) assert.ok(label.length <= 80 && !/\p{Extended_Pictographic}/u.test(label))
})
test('menus fit WhatsApp’s limits and every choice leads somewhere', () => {
  for (const [label, next] of starters) assert.ok(steps[next], label)
  for (const { options = [] } of Object.values(steps)) {
    assert.ok(options.length <= 10)
    // Up to three choices are sent as buttons (20 characters), more as a list (24).
    for (const [label, next] of options) { assert.ok(steps[next], next); if (!['held', 'declined'].includes(next)) assert.ok(!/^(yes|no)$/i.test(label), 'plain Yes and No are only for shift offers'); assert.ok(label.length <= (options.length <= 3 ? 20 : 24), label) }
  }
})
