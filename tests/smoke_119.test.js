import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #119: root smoke_119.txt is a regular file containing exactly smoke 119 and one LF', () => {
  const fixture = new URL('../smoke_119.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_119.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 119\n'));
});
