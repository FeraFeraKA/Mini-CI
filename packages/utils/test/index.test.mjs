import { test } from 'node:test';
import assert from 'node:assert/strict';
import { double } from '../dist/index.js';

test('utils smoke test', () => {
  assert.equal(double(5), 10);
});
