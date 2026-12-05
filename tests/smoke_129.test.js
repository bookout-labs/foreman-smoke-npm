import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #129: root smoke_129.txt is a regular file containing exactly smoke 129 and one LF', () => {
  const fixture = new URL('../smoke_129.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_129.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 129\n'));
});
