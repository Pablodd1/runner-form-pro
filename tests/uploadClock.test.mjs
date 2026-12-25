import test from 'node:test';
import assert from 'node:assert/strict';
import { acceptUploadClock } from '../src/utils/uploadClock.ts';
const sample = (mediaTimeMs, revision = 1) => ({revision, mediaTimeMs});
test('first zero timestamp is valid', () => assert.equal(acceptUploadClock(null, sample(0)), true));
test('advancing media clock', () => assert.equal(acceptUploadClock(sample(0), sample(16.7)), true));
test('paused or repeated timestamp rejected', () => assert.equal(acceptUploadClock(sample(100), sample(100)), false));
test('rewind rejected within revision', () => assert.equal(acceptUploadClock(sample(100), sample(0)), false));
test('new revision may restart at zero', () => assert.equal(acceptUploadClock(sample(100), sample(0, 2)), true));
test('older revision rejected', () => assert.equal(acceptUploadClock(sample(100, 2), sample(200, 1)), false));
test('invalid timestamps rejected', () => { for (const t of [NaN, Infinity, -1]) assert.equal(acceptUploadClock(null, sample(t)), false); });
test('invalid revisions rejected', () => { for (const r of [NaN, Infinity, -1, 1.5]) assert.equal(acceptUploadClock(null, sample(0, r)), false); });
test('slow playback repeated render ticks do not add samples', () => {
  let last = null; let accepted = 0;
  for (const t of [0,0,0,33.3,33.3,66.6,66.6,33.3,100]) {
    const candidate = sample(t);
    if (acceptUploadClock(last, candidate)) {last = candidate; accepted++;}
  }
  assert.equal(accepted,4);
});
