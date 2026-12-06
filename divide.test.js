import assert from 'node:assert/strict';
import { test } from 'node:test';
import { divide } from './divide.js';

test('divides two numbers', () => {
  assert.equal(divide(6, 2), 3);
});
