import {test} from 'node:test';
import assert from 'node:assert/strict';
import {projectedIncludedAngle} from '../src/utils/projectedGeometry.ts';
const p=(x,y,w,h,v=1)=>({x:x/w,y:y/h,visibility:v});
test('exact angles invariant to image aspect and mirror',()=>{
 for(const [w,h] of [[1920,1080],[640,480],[720,1280]])for(const deg of [0,45,90,180]){
  const b=p(w/2,h/2,w,h),a=p(w/2+50,h/2,w,h),c=p(w/2+50*Math.cos(deg*Math.PI/180),h/2+50*Math.sin(deg*Math.PI/180),w,h);
  assert(Math.abs(projectedIncludedAngle(a,b,c,w,h)-deg)<1e-8);
  const mirror=q=>({...q,x:1-q.x});assert(Math.abs(projectedIncludedAngle(mirror(a),mirror(b),mirror(c),w,h)-deg)<1e-8);
 }
});
test('degenerate, cropped, invalid and missing confidence fail closed',()=>{
 const a=p(5,5,100,100),b=p(10,10,100,100),c=p(20,10,100,100);
 for(const q of [b,{...a,visibility:.1},{...a,visibility:2},{...a,visibility:undefined},{...a,x:NaN},{...a,y:2}])assert.equal(projectedIncludedAngle(q,b,c,100,100),null);
 assert.equal(projectedIncludedAngle(a,b,c,0,100),null);
});
