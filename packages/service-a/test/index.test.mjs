import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from '../dist/index.js';

test('service-a smoke test', () => {
  assert.equal(calculate(5), 11);
});
