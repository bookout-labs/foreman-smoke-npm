import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('root smoke_93.txt is a regular file containing exactly smoke 93 and one LF', () => {
  const fixture = new URL('../smoke_93.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_93.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 93\n'));
});
