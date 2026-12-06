import assert from 'node:assert/strict';
import { test } from 'node:test';
import { multiply } from './multiply.js';

test('multiplies two positive numbers', () => {
  assert.equal(multiply(3, 4), 12);
});

test('multiplies by a negative number', () => {
  assert.equal(multiply(3, -4), -12);
});

test('multiplies by zero', () => {
  assert.equal(multiply(5, 0), 0);
});

test('multiplies two floating-point numbers', () => {
  assert.equal(multiply(1.5, 2.5), 3.75);
});
