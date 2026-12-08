import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #141: root smoke_141.txt is a regular file containing exactly smoke 141 and one LF', () => {
  const fixture = new URL('../smoke_141.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_141.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 141\n'));
});
