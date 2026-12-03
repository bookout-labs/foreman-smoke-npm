import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #105: root smoke_105.txt is a regular file containing exactly smoke 105 and one LF', () => {
  const fixture = new URL('../smoke_105.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_105.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 105\n'));
});
