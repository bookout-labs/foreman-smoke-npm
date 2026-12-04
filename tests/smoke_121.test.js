import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #121: root smoke_121.txt is a regular file containing exactly smoke 121 and one LF', () => {
  const fixture = new URL('../smoke_121.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_121.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 121\n'));
});
