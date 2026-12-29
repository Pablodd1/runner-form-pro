import { useState } from 'react'
import { strideReference } from '../utils/strideReference'

export function StrideCalibration({video}: {video: HTMLVideoElement | null}) {
  const [mode, setMode] = useState<'distance'|'belt'>('distance')
  const [start, setStart] = useState<number>()
  const [end, setEnd] = useState<number>()
  const [count, setCount] = useState('')
  const [reference, setReference] = useState('')
  const [message, setMessage] = useState('')
  const result = strideReference(Number(start), Number(end), Number(count), mode, Number(reference))
  function mark(first: boolean) {
    if (!video || video.seeking || video.readyState < 2 || !video.paused) {
      setMessage('Pause on a contact and wait for the frame to load.')
      return
    }
    if (!first && (start === undefined || video.currentTime <= start)) {
      setMessage('Mark a later contact of the same foot.')
      return
    }
    setMessage('')
    if (first) {
      setStart(video.currentTime)
      setEnd(undefined)
      setCount('')
      if (mode === 'distance') setReference('')
    } else setEnd(video.currentTime)
  }
  const button = 'rounded-lg bg-slate-800 px-3 py-2 text-white'
  return <details className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-slate-300">
    <summary className="cursor-pointer font-bold text-white">Calibrate stride length · video reference</summary>
    <p className="my-2">Pause at a foot contact. Mark the start, then pause at a later contact of that same foot and mark the end. Count full cycles between marks. Three left contacts give two strides.</p>
    <div className="flex flex-wrap gap-2">
      <button type="button" className={button} onClick={() => mark(true)}>Mark start {start?.toFixed(3)}</button>
      <button type="button" className={button} onClick={() => mark(false)}>Mark end {end?.toFixed(3)}</button>
      <select aria-label="Reference type" className={button} value={mode} onChange={e => {
        setMode(e.target.value === 'belt' ? 'belt' : 'distance')
        setReference('')
      }}>
        <option value="distance">Measured distance</option>
        <option value="belt">Constant treadmill speed</option>
      </select>
    </div>
    <div className="my-3 grid grid-cols-2 gap-2">
      <label>Full strides<input type="number" min="1" step="1" className={button+' w-full'} value={count} onChange={e=>setCount(e.target.value)}/></label>
      <label>{mode === 'belt' ? 'Verified belt speed (km/h)' : 'Distance between marks (m)'}
        <input type="number" min="0" step="any" className={button+' w-full'} value={reference} onChange={e=>setReference(e.target.value)}/>
      </label>
    </div>
    <output className="font-semibold text-cyan-300">{message || (result
      ? result.meters.toFixed(2)+' m/stride · '+result.stepsPerMinute.toFixed(1)+' steps/min'
      : 'Mark both contacts and enter a positive reference and whole stride count.')}</output>
    <p className="mt-2">Average for this interval only. Use original recording time and a measured reference. Treadmill estimates assume no drift along the belt. This manual check does not change model estimates or reports.</p>
  </details>
}
