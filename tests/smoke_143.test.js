import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #143: root smoke_143.txt is a regular file containing exactly smoke 143 and one LF', () => {
  const fixture = new URL('../smoke_143.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_143.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 143\n'));
});
