import assert from 'node:assert/strict';
import { test } from 'node:test';
import { add } from './add.js';

test('adds two positive numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('adds a negative number', () => {
  assert.equal(add(-2, 3), 1);
});

test('adds zero', () => {
  assert.equal(add(5, 0), 5);
});
