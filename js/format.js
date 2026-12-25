// Small pure helpers used by the page (and unit-tested in tests/format.test.mjs).

const MR_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

/** Replace ASCII digits with Devanagari (Marathi) digits. */
export function toMarathiDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => MR_DIGITS[Number(d)]);
}

/** ₹ with Indian grouping (1,43,101). Pass { marathi: true } for Marathi digits. */
export function formatINR(n, { marathi = false } = {}) {
  const s = '₹' + Math.round(n).toLocaleString('en-IN');
  return marathi ? toMarathiDigits(s) : s;
}

/** Sum of the `amount` field across donation entries. */
export function totalDonated(entries) {
  return entries.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
}
