import {test} from 'node:test';
import assert from 'node:assert/strict';
import {assessmentClock} from '../src/utils/assessmentClock.ts';
import {reportValue} from '../src/utils/reportValue.ts';
const frames=(rate,seconds,wallRate=1)=>Array.from({length:rate*seconds+1},(_,i)=>({sourceTimeMs:1000*i/rate,sourceRevision:4,gaitPaceCategory:'tempo',timestamp:i/wallRate}));
test('30/60/120 source fps and playback speeds produce the same source duration',()=>{for(const fps of [30,60,120])for(const speed of [.5,1,2]){const r=assessmentClock(frames(fps,10,speed));assert.equal(r.durationSeconds,10);assert.equal(r.speedPaceBreakdown.tempoSeconds,10)}});
test('long gaps, repeated timestamps, mixed revisions and short capture fail',()=>{const rows=frames(30,10);assert.equal(assessmentClock(rows.map((r,i)=>i>150?{...r,sourceTimeMs:r.sourceTimeMs+58000}:r)),null);assert.equal(assessmentClock([...rows.slice(0,10),rows[9],...rows.slice(10)]),null);assert.equal(assessmentClock(rows.map((r,i)=>i>150?{...r,sourceRevision:5}:r)),null);assert.equal(assessmentClock(frames(30,2)),null)});
test('zero is preserved; missing or nonfinite report values are unavailable',()=>{assert.equal(reportValue(0),0);for(const v of [undefined,null,NaN,Infinity,'0'])assert.equal(reportValue(v),'Unavailable')});
