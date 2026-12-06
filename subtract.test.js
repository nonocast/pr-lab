import assert from 'node:assert/strict';
import { test } from 'node:test';
import { subtract } from './subtract.js';

test('subtracts two positive numbers', () => {
  assert.equal(subtract(5, 2), 3);
});

test('subtracts two floating-point numbers', () => {
  assert.equal(subtract(5.5, 2.5), 3);
});

test('subtracts a negative number', () => {
  assert.equal(subtract(-2, -5), 3);
});

test('subtracts zero', () => {
  assert.equal(subtract(5, 0), 5);
});

test('returns a negative result', () => {
  assert.equal(subtract(2, 5), -3);
});
