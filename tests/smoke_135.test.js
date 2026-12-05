import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #135: root smoke_135.txt is a regular file containing exactly smoke 135 and one LF', () => {
  const fixture = new URL('../smoke_135.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_135.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 135\n'));
});
