import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { isNumber, inRange } from '../src/validation/numberValidationUtils.js';
import { isEmptyString } from '../src/validation/stringValidationUtils.js';

describe('isNumber', () => {
  test('returns true for integers', () => {
    assert.equal(isNumber(42), true);
  });

  test('returns true for decimals', () => {
    assert.equal(isNumber(3.14), true);
  });

  test('returns true for negative numbers', () => {
    assert.equal(isNumber(-7), true);
  });

  test('returns true for zero', () => {
    assert.equal(isNumber(0), true);
  });

  test('returns false for NaN', () => {
    assert.equal(isNumber(NaN), false);
  });

  test('returns false for a non-numeric string', () => {
    assert.equal(isNumber('abc'), false);
  });

  test('returns false for an empty string', () => {
    assert.equal(isNumber(''), false);
  });

  test('returns false for null and undefined', () => {
    assert.equal(isNumber(null), false);
    assert.equal(isNumber(undefined), false);
  });

  test('returns false for booleans', () => {
    assert.equal(isNumber(true), false);
    assert.equal(isNumber(false), false);
  });

  test('returns false for objects and arrays', () => {
    assert.equal(isNumber({}), false);
    assert.equal(isNumber([]), false);
    assert.equal(isNumber([5]), false);
  });
});

describe('inRange', () => {
  test('returns true for a value inside the range', () => {
    assert.equal(inRange(5, 1, 10), true);
  });

  test('returns false for a value above the range', () => {
    assert.equal(inRange(15, 1, 10), false);
  });

  test('returns false for a value below the range', () => {
    assert.equal(inRange(-1, 1, 10), false);
  });

  test('UNSPECIFIED: lower boundary is inclusive', () => {
    assert.equal(inRange(1, 1, 10), true);
  });

  test('UNSPECIFIED: upper boundary is inclusive', () => {
    assert.equal(inRange(10, 1, 10), true);
  });

  test('works with decimals', () => {
    assert.equal(inRange(0.01, 0.01, 100000), true);
    assert.equal(inRange(0.005, 0.01, 100000), false);
  });

  test('works with negative ranges', () => {
    assert.equal(inRange(-5, -10, -1), true);
    assert.equal(inRange(0, -10, -1), false);
  });

  test('works with a range that includes zero', () => {
    assert.equal(inRange(0, -5, 5), true);
  });

  test('works when min equals max', () => {
    assert.equal(inRange(3, 3, 3), true);
    assert.equal(inRange(4, 3, 3), false);
  });

  test('works with the application range (0.01 to 100000)', () => {
    assert.equal(inRange(12.5, 0.01, 100000), true);
    assert.equal(inRange(0, 0.01, 100000), false);
    assert.equal(inRange(100001, 0.01, 100000), false);
  });
});

describe('isEmptyString', () => {
  test('returns true for an empty string', () => {
    assert.equal(isEmptyString(''), true);
  });

  test('returns true for a string of spaces', () => {
    assert.equal(isEmptyString('   '), true);
  });

  test('returns true for tabs and newlines only', () => {
    assert.equal(isEmptyString('\t\n'), true);
  });

  test('returns false for normal text', () => {
    assert.equal(isEmptyString('Groceries'), false);
  });

  test('returns false for text surrounded by whitespace', () => {
    assert.equal(isEmptyString('  hi  '), false);
  });

  test('returns false for a single character', () => {
    assert.equal(isEmptyString('a'), false);
  });

  test('returns false for the string "0"', () => {
    assert.equal(isEmptyString('0'), false);
  });

  test('returns false for punctuation only', () => {
    assert.equal(isEmptyString('.'), false);
  });
});
