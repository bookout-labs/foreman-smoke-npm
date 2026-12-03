import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #101: root smoke_101.txt is a regular file containing exactly smoke 101 and one LF', () => {
  const fixture = new URL('../smoke_101.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_101.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 101\n'));
});
