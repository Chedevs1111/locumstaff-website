import test from 'node:test'
import assert from 'node:assert/strict'
import { blockers, claim, credentialState, privacyIssue, type Locum, type Shift } from '../lib/crm-rules.ts'

const locum: Locum = { id: 'l1', name: 'A', role: 'GP', city: 'Pretoria', province: 'Gauteng', council: 'HPCSA', registrationDays: 90, indemnityDays: 90, optedIn: true }
const shift: Shift = { id: 's1', facility: 'F', role: 'GP', city: 'Centurion', province: 'Gauteng', when: 'Tomorrow', hours: '08:00–17:00', status: 'offered' }

test('a verified, opted-in, matching locum has no blockers', () => assert.deepEqual(blockers(locum, shift), []))
test('expired registration blocks an offer, including on the expiry day', () => {
  assert.deepEqual(blockers({ ...locum, registrationDays: 0 }, shift), ['HPCSA registration expired'])
})
test('every blocker is reported', () => {
  assert.equal(blockers({ ...locum, role: 'Dentist', province: 'Limpopo', registrationDays: -1, indemnityDays: -1, optedIn: false }, shift).length, 5)
})
test('only the first YES wins the shift', () => {
  const first = claim(shift, 'l1')
  assert.equal(first.won, true)
  const second = claim(first.shift, 'l2')
  assert.equal(second.won, false)
  assert.equal(second.shift.locumId, 'l1')
})
test('a shift that was never offered cannot be claimed', () => assert.equal(claim({ ...shift, status: 'open' }, 'l1').won, false))
test('ID numbers are blocked, with or without spaces', () => {
  assert.equal(privacyIssue('my id is 0000000000000')?.level, 'block')
  assert.equal(privacyIssue('000000 0000 000')?.level, 'block')
})
test('phone numbers and times are allowed', () => {
  assert.equal(privacyIssue('Call 0800 014 779, shift is 08:00-17:00'), null)
})
test('clinical wording is flagged', () => assert.equal(privacyIssue('The patient in room 4')?.level, 'warn'))
test('credentials warn at 30 days', () => {
  assert.equal(credentialState(31), 'valid'); assert.equal(credentialState(30), 'soon'); assert.equal(credentialState(0), 'expired')
})
