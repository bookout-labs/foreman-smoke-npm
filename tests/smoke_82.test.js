import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('root smoke_82.txt is a regular file containing exactly smoke 82 and one LF', () => {
  const fixture = new URL('../smoke_82.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_82.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 82\n'));
});
