import test from 'node:test'
import assert from 'node:assert/strict'
import {strideReference as measure} from '../src/utils/strideReference.ts'
test('same-foot cycles distinguish steps from strides',()=>{
  assert.deepEqual(measure(1,5,6,'distance',12),{meters:2,stepsPerMinute:180})
})
test('belt speed uses source seconds, independent of playback rate',()=>{
  assert.deepEqual(measure(.5,4.5,6,'belt',10.8),measure(1,5,6,'distance',12))
})
test('invalid or missing contact references withhold output',()=>{
  for(const args of [[1,1,1,'belt',10],[2,1,2,'distance',5],[0,2,1.5,'belt',10],
    [0,3,0,'distance',5],[NaN,2,1,'belt',10],[1,2,1,'belt',0],[1,2,1,'distance',Infinity]])
    assert.equal(measure(...args),null)
})
