import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #123: root smoke_123.txt is a regular file containing exactly smoke 123 and one LF', () => {
  const fixture = new URL('../smoke_123.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_123.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 123\n'));
});
