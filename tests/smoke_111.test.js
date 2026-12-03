import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #111: root smoke_111.txt is a regular file containing exactly smoke 111 and one LF', () => {
  const fixture = new URL('../smoke_111.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_111.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 111\n'));
});
