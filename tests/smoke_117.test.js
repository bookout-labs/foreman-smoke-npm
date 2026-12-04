import assert from 'node:assert/strict';
import { lstatSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('issue #117: root smoke_117.txt is a regular file containing exactly smoke 117 and one LF', () => {
  const fixture = new URL('../smoke_117.txt', import.meta.url);

  assert.ok(lstatSync(fixture).isFile(), 'smoke_117.txt must be a regular file');
  assert.deepEqual(readFileSync(fixture), Buffer.from('smoke 117\n'));
});
