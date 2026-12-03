import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #103: root smoke_103.txt is a regular file containing exactly smoke 103 and one LF', () => {
  const fixture = new URL('../smoke_103.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_103.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 103\n'));
});
