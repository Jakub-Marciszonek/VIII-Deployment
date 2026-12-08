import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDate } from '../src/dates/formatDateUtils.js';

// Dates are created at noon LOCAL time so the result does not depend on the
// machine's timezone (whether the function uses local time or UTC).
// Note: months in the Date constructor are 0-based (0 = January).

describe('formatDate', () => {
  test('formats a normal date as YYYY-MM-DD', () => {
    assert.equal(formatDate(new Date(2024, 5, 15, 12)), '2024-06-15');
  });

  test('zero-pads single-digit months and days', () => {
    assert.equal(formatDate(new Date(2024, 0, 5, 12)), '2024-01-05');
  });

  test('does not pad two-digit months and days', () => {
    assert.equal(formatDate(new Date(2024, 10, 23, 12)), '2024-11-23');
  });

  test('handles the first day of the year', () => {
    assert.equal(formatDate(new Date(2025, 0, 1, 12)), '2025-01-01');
  });

  test('handles the last day of the year', () => {
    assert.equal(formatDate(new Date(2024, 11, 31, 12)), '2024-12-31');
  });

  test('handles a leap day', () => {
    assert.equal(formatDate(new Date(2024, 1, 29, 12)), '2024-02-29');
  });

  test('handles the last day of February in a non-leap year', () => {
    assert.equal(formatDate(new Date(2023, 1, 28, 12)), '2023-02-28');
  });

  test('UNSPECIFIED: an Invalid Date throws or does not return a valid-looking date', () => {
    const invalid = new Date(NaN);
    assert.ok(Number.isNaN(invalid.getTime())); // sanity check: it is invalid

    let result;
    try {
      result = formatDate(invalid);
    } catch {
      return; // throwing is acceptable
    }
    assert.doesNotMatch(String(result), /^\d{4}-\d{2}-\d{2}$/);
  });

  test('Handling 29th February in non-leap year', () => {
      assert.equal(formatDate(new Date(2023, 1, 29, 12)), '2023-03-01');
    });

  test('uses a 1-based month in the output (January is 01, not 00)', () => {
    assert.ok(formatDate(new Date(2024, 0, 10, 12)).startsWith('2024-01-'));
  });

  test('different times on the same day give the same output', () => {
    const morning = formatDate(new Date(2024, 7, 9, 10, 0, 0));
    const afternoon = formatDate(new Date(2024, 7, 9, 14, 30, 0));
    assert.equal(morning, afternoon);
  });

  test('works with a Date created from an ISO string at midday UTC', () => {
    assert.equal(formatDate(new Date('2024-06-15T12:00:00Z')), '2024-06-15');
  });

  test('does not mutate the input date', () => {
    const date = new Date(2024, 5, 15, 12);
    const before = date.getTime();
    formatDate(date);
    assert.equal(date.getTime(), before);
  });
});