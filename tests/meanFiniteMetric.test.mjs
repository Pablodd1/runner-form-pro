import test from 'node:test';
import assert from 'node:assert/strict';
import { meanFiniteMetric } from '../src/utils/meanFiniteMetric.ts';
const mean = rows => meanFiniteMetric(rows, row => row.v, 'angle');
test('preserves measured zero rather than substituting a default', () => assert.equal(mean([{v:0},{v:4}]),2));
test('preserves signed values', () => assert.equal(mean([{v:-4},{v:2}]),-1));
test('valid measurements aggregate', () => assert.equal(mean([{v:1},{v:2},{v:3}]),2));
for (const value of [undefined,null,NaN,Infinity,-Infinity,'2']) {
  test(`rejects ${String(value)} rather than impute`, () => assert.throws(() => mean([{v:3},{v:value}]),/incomplete angle/));
}
test('rejects empty rows', () => assert.throws(() => mean([]),/no angle/));
test('rejects overflow', () => assert.throws(() => mean([{v:Number.MAX_VALUE},{v:Number.MAX_VALUE}]),/invalid angle aggregate/));
