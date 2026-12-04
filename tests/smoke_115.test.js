import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #115: root smoke_115.txt is a regular file containing exactly smoke 115 and one LF', () => {
  const fixture = new URL('../smoke_115.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_115.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 115\n'));
});
