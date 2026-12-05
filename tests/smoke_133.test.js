import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #133: root smoke_133.txt is a regular file containing exactly smoke 133 and one LF', () => {
  const fixture = new URL('../smoke_133.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_133.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 133\n'));
});
