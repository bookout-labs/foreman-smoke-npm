import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #137: root smoke_137.txt is a regular file containing exactly smoke 137 and one LF', () => {
  const fixture = new URL('../smoke_137.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_137.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 137\n'));
});
