import test from 'node:test'
import assert from 'node:assert/strict'
import { advance, drawPaths, excursion } from '../src/utils/stridePaths.ts'

function frame(i) {
  return Array.from({length:33}, (_, j) => ({
    x: j / 40, y: j === 31 ? .5 + .1 * Math.sin(i * Math.PI / 10) : .5, visibility: .95
  }))
}
let paths = [[],[]]
for (let i=0; i<=75; i++) paths = advance(paths,frame(i),40*i)

test('rolling range distinguishes sides and joints', () => {
  assert.equal(paths[0].length,51)
  assert.ok(Math.abs(excursion(paths[0],'toe') - 20) < 1e-6)
  assert.equal(excursion(paths[1],'toe'),0)
  assert.equal(excursion(paths[0],'heel'),0)
})
test('paused, rewound or interrupted media cannot create a new stride', () => {
  assert.equal(advance(paths,frame(0),3000)[0],paths[0])
  for (const time of [0,3200]) {
    const [left] = advance(paths,frame(0),time)
    assert.equal(left.length,1)
    assert.equal(excursion(left,'toe'),null)
  }
})
test('missing, occluded or clipped foot breaks its own trail', () => {
  for (const point of [undefined,{x:1.1,y:.3,visibility:1},{x:.1,y:.2,visibility:.3}]) {
    const points = frame(0)
    points[29] = point
    const [left,right] = advance(paths,points,3040)
    assert.equal(left.length,0)
    assert.equal(right.length,51)
  }
  assert.deepEqual(advance(paths,[],3040),[[],[]])
})
test('draws three paths and one leg per side, suppresses stale overlays', () => {
  let strokes=0
  const ctx = new Proxy({canvas:{width:640,height:360},stroke(){strokes++}}, {
    get: (o,k) => o[k] ?? (()=>{})
  })
  drawPaths(ctx,paths,3000)
  assert.equal(strokes,8)
  drawPaths(ctx,paths,3200)
  assert.equal(strokes,8)
})
