import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #145: root smoke_145.txt is a regular file containing exactly smoke 145 and one LF', () => {
  const fixture = new URL('../smoke_145.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_145.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 145\n'));
});
