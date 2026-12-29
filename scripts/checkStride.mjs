import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'

const [, , url, clip] = process.argv
assert.ok(url && clip, 'Provide a local preview URL and a running video')
assert.ok(['localhost', '127.0.0.1'].includes(new URL(url).hostname))
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const p=await b.newPage({viewport: { width: 1280, height: 800 }})
  const errors = []
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,130))})
  await p.goto(url)
  p.setDefaultTimeout(20000)
  await p.getByPlaceholder('e.g. John Doe').fill('QA Test')
  await p.getByPlaceholder(/555/).fill('3055550100')
  await p.locator('button[type=submit]').click()
  await p.locator('input[type=file]').setInputFiles(clip)
  await p.getByText(/Calibrate stride/).click()
  console.log('upload ready')
  await p.waitForFunction(()=>document.querySelector('tbody')?.innerText.includes('%'),undefined,{timeout:60000})
  console.log(await p.locator('tbody').first().innerText())
  const v=p.locator('video').first()
  for(const [time,label] of [[1,'Mark start'],[3,'Mark end']]){
  await v.evaluate((v,t)=>{v.pause();v.currentTime=t},time)
  await p.waitForFunction(()=>{let v=document.querySelector('video');return !v.seeking&&v.paused&&v.readyState>=2})
  await p.getByText(new RegExp(label)).click()
  }
  await p.getByLabel('Full strides').fill('3')
  await p.getByLabel(/Distance between marks/).fill('6')
  console.log(await p.locator('output').first().innerText())
  assert.match(await p.locator('output').first().innerText(),/2.00 m\/stride · 180.0 steps/)
  await p.getByLabel('Reference type').selectOption('belt')
  await p.getByLabel(/Verified belt/).fill('10.8')
  assert.match(await p.locator('output').first().innerText(),/2.00 m\/stride · 180.0 steps/)
  await p.getByText('Hide paths').click();await p.getByText('Show paths').click()
  assert.deepEqual(errors, [])
  console.log('PASS')
} finally { await b.close() }
