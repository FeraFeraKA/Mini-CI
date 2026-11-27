import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from '../dist/index.js';

test('service-b smoke test', () => {
  assert.equal(calculate(5), 9);
});
