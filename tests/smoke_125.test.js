import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #125: root smoke_125.txt is a regular file containing exactly smoke 125 and one LF', () => {
  const fixture = new URL('../smoke_125.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_125.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 125\n'));
});
