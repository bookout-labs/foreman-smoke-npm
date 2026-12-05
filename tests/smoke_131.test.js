import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #131: root smoke_131.txt is a regular file containing exactly smoke 131 and one LF', () => {
  const fixture = new URL('../smoke_131.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_131.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 131\n'));
});
