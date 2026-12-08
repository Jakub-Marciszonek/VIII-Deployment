import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { groupBy } from '../src/collections/groupCollectionUtils.js';

const expenses = [
  { id: 1, category: 'food', amount: 10 },
  { id: 2, category: 'travel', amount: 50 },
  { id: 3, category: 'food', amount: 5 },
  { id: 4, category: 'fun', amount: 20 },
  { id: 5, category: 'food', amount: 7 },
];

describe('groupBy', () => {
  test('groups objects by a string key', () => {
    const result = groupBy(expenses, 'category');
    assert.deepEqual(Object.keys(result).sort(), ['food', 'fun', 'travel']);
    assert.equal(result.food.length, 3);
    assert.equal(result.travel.length, 1);
    assert.equal(result.fun.length, 1);
  });

  test('puts the correct items in each group', () => {
    const result = groupBy(expenses, 'category');
    assert.deepEqual(result.travel, [{ id: 2, category: 'travel', amount: 50 }]);
  });

  test('preserves the original order inside each group', () => {
    const result = groupBy(expenses, 'category');
    assert.deepEqual(result.food.map((e) => e.id), [1, 3, 5]);
  });

  test('returns an empty object for an empty array', () => {
    assert.deepEqual(groupBy([], 'category'), {});
  });

  test('puts everything in one group when all items share the key value', () => {
    const items = [{ type: 'a' }, { type: 'a' }, { type: 'a' }];
    const result = groupBy(items, 'type');
    assert.deepEqual(Object.keys(result), ['a']);
    assert.equal(result.a.length, 3);
  });

  test('creates one group per item when every value is unique', () => {
    const items = [{ k: 'a' }, { k: 'b' }, { k: 'c' }];
    const result = groupBy(items, 'k');
    assert.equal(Object.keys(result).length, 3);
  });

  test('no items are lost or duplicated', () => {
    const result = groupBy(expenses, 'category');
    const total = Object.values(result).reduce((n, group) => n + group.length, 0);
    assert.equal(total, expenses.length);
  });

  test('groups by a numeric property (keys become strings)', () => {
    const items = [{ year: 2024 }, { year: 2025 }, { year: 2024 }];
    const result = groupBy(items, 'year');
    assert.equal(result['2024'].length, 2);
    assert.equal(result['2025'].length, 1);
  });

  test('keeps the same object references (shallow grouping)', () => {
    const result = groupBy(expenses, 'category');
    assert.equal(result.travel[0], expenses[1]);
  });

  test('does not mutate the input array', () => {
    const copy = expenses.map((e) => ({ ...e }));
    groupBy(expenses, 'category');
    assert.deepEqual(expenses, copy);
  });

  test('group keys are case-sensitive', () => {
    const items = [{ c: 'Food' }, { c: 'food' }];
    const result = groupBy(items, 'c');
    assert.equal(Object.keys(result).length, 2);
  });
});
