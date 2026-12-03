import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #107: root smoke_107.txt is a regular file containing exactly smoke 107 and one LF', () => {
  const fixture = new URL('../smoke_107.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_107.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 107\n'));
});
