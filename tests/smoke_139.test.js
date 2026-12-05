import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #139: root smoke_139.txt is a regular file containing exactly smoke 139 and one LF', () => {
  const fixture = new URL('../smoke_139.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_139.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 139\n'));
});
