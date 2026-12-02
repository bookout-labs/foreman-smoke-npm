import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('root smoke_89.txt is a regular file containing exactly smoke 89 and one LF', () => {
  const fixture = new URL('../smoke_89.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_89.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 89\n'));
});
