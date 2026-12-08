import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #147: root smoke_147.txt is a regular file containing exactly smoke 147 and one LF', () => {
  const fixture = new URL('../smoke_147.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_147.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 147\n'));
});
