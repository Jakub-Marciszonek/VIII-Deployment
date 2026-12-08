import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { sum, average, max } from '../src/math/statisticsUtils.js';
import { divide } from '../src/math/basicMathUtils.js';
import { roundTo } from '../src/math/roundingUtils.js';

const closeTo = (actual, expected, eps = 1e-9) =>
  assert.ok(Math.abs(actual - expected) < eps, `expected ${actual} to be close to ${expected}`);

describe('sum', () => {
  test('adds positive integers', () => {
    assert.equal(sum([1, 2, 3, 4]), 10);
  });

  test('works with a single element', () => {
    assert.equal(sum([42]), 42);
  });

  test('handles negative numbers', () => {
    assert.equal(sum([-1, -2, -3]), -6);
  });

  test('handles mixed positive and negative numbers that cancel out', () => {
    assert.equal(sum([5, -5]), 0);
  });

  test('handles decimals (with floating point tolerance)', () => {
    closeTo(sum([0.1, 0.2, 0.3]), 0.6);
  });

  test('handles zeros', () => {
    assert.equal(sum([0, 0, 0]), 0);
  });

  test('handles large numbers', () => {
    assert.equal(sum([1e9, 2e9, 3e9]), 6e9);
  });

  test('UNSPECIFIED: empty array throws error', () => {
    let result;
    try {
      result = sum([]);
    } catch {
      return; // throwing is acceptable
    }
    assert.ok(Number.isNaN(result), `expected NaN but got ${result}`);
  });

});

describe('average', () => {
  test('calculates the average of integers', () => {
    assert.equal(average([2, 4, 6]), 4);
  });

  test('returns the element itself for a single-element array', () => {
    assert.equal(average([7]), 7);
  });

  test('can return a non-integer result', () => {
    assert.equal(average([1, 2]), 1.5);
  });

  test('handles negative numbers', () => {
    assert.equal(average([-2, -4, -6]), -4);
  });

  test('handles mixed signs', () => {
    assert.equal(average([-10, 10]), 0);
  });

  test('is not affected by element order', () => {
    assert.equal(average([1, 5, 9]), average([9, 1, 5]));
  });

  test('UNSPECIFIED: empty array throws or returns NaN (never a misleading number)', () => {
    let result;
    try {
      result = average([]);
    } catch {
      return; // throwing is acceptable
    }
    assert.ok(Number.isNaN(result), `expected NaN but got ${result}`);
  });
});

describe('max', () => {
  test('finds the maximum of positive numbers', () => {
    assert.equal(max([1, 5, 3]), 5);
  });

  test('works with a single element', () => {
    assert.equal(max([9]), 9);
  });

  test('finds the maximum when all numbers are negative', () => {
    assert.equal(max([-5, -1, -10]), -1);
  });

  test('works when the maximum is the first element', () => {
    assert.equal(max([10, 2, 3]), 10);
  });

  test('works when the maximum is the last element', () => {
    assert.equal(max([2, 3, 10]), 10);
  });

  test('handles duplicate maximum values', () => {
    assert.equal(max([4, 9, 9, 1]), 9);
  });

  test('handles decimals', () => {
    assert.equal(max([1.5, 1.25, 1.75]), 1.75);
  });

  test('UNSPECIFIED: empty array throws, or returns -Infinity/undefined/NaN', () => {
    let result;
    try {
      result = max([]);
    } catch {
      return;
    }
    assert.ok(
      result === -Infinity || result === undefined || Number.isNaN(result),
      `unexpected result for empty array: ${result}`
    );
  });
});
describe('divide', () => {
  test('divides evenly', () => {
    assert.equal(divide(10, 2), 5);
  });

  test('returns a decimal when not evenly divisible', () => {
    assert.equal(divide(7, 2), 3.5);
  });

  test('dividing by 1 returns the same number', () => {
    assert.equal(divide(9, 1), 9);
  });

  test('zero divided by a non-zero number is 0', () => {
    assert.equal(divide(0, 5), 0);
  });

  test('handles negative numerator', () => {
    assert.equal(divide(-10, 2), -5);
  });

  test('handles negative denominator', () => {
    assert.equal(divide(10, -2), -5);
  });

  test('negative divided by negative is positive', () => {
    assert.equal(divide(-10, -2), 5);
  });

  test('handles decimals', () => {
    assert.equal(divide(1, 4), 0.25);
  });

  test('dividing by a number greater than the numerator gives a value below 1', () => {
    assert.equal(divide(1, 10), 0.1);
  });

  test('UNSPECIFIED: division by zero throws or returns a non-finite number, never a finite one', () => {
    let result;
    try {
      result = divide(1, 0);
    } catch {
      return; // throwing is acceptable
    }
    assert.ok(!Number.isFinite(result), `expected Infinity/NaN but got ${result}`);
  });

  test('UNSPECIFIED: empty array throws or returns NaN (never a misleading number)', () => {
    let result;
    try {
      result = divide([]);
    } catch {
      return; // throwing is acceptable
    }
    assert.ok(Number.isNaN(result), `expected NaN but got ${result}`);
  });
});

describe('roundTo', () => {
  test('rounds down to 2 decimals', () => {
    assert.equal(roundTo(3.14159, 2), 3.14);
  });

  test('rounds up to 2 decimals', () => {
    assert.equal(roundTo(2.678, 2), 2.68);
  });

  test('rounds to 0 decimals (integer)', () => {
    assert.equal(roundTo(1234.5678, 0), 1235);
  });

  test('rounds to 1 decimal', () => {
    assert.equal(roundTo(9.96, 1), 10);
  });

  test('leaves a number unchanged if it already has fewer decimals', () => {
    assert.equal(roundTo(5, 2), 5);
    assert.equal(roundTo(5.5, 3), 5.5);
  });

  test('handles zero', () => {
    assert.equal(roundTo(0, 3), 0);
  });

  test('handles negative numbers', () => {
    assert.equal(roundTo(-2.567, 1), -2.6);
  });

  test('rounds to many decimals', () => {
    assert.equal(roundTo(1.23456789, 5), 1.23457);
  });

  test('rounds a halfway value up (positive)', () => {
    assert.equal(roundTo(2.5, 0), 3);
  });
  test('UNSPECIFIED: empty array throws or returns NaN (never a misleading number)', () => {
    let result;
    try {
      result = roundTo([]);
    } catch {
      return; // throwing is acceptable
    }
    assert.ok(Number.isNaN(result), `expected NaN but got ${result}`);
  });
});
