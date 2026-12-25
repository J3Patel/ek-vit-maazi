import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toMarathiDigits, formatINR, totalDonated } from '../js/format.js';

test('toMarathiDigits converts numbers and strings', () => {
  assert.equal(toMarathiDigits(43101), '४३१०१');
  assert.equal(toMarathiDigits('₹1,00'), '₹१,००');
});

test('formatINR uses Indian grouping', () => {
  assert.equal(formatINR(43101), '₹43,101');
  assert.equal(formatINR(100), '₹100');
  assert.equal(formatINR(143101, { marathi: true }), '₹१,४३,१०१');
});

test('totalDonated sums amounts and handles empty', () => {
  assert.equal(totalDonated([{ amount: 100 }, { amount: 250 }]), 350);
  assert.equal(totalDonated([]), 0);
});
