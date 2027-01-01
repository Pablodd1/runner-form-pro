// Visual reference https://www.threads.com/@luisodlp/post/DhhgctKDwUf
type Point = { x: number; y: number; visibility?: number }
type Sample = { time: number; hip: Point; knee: Point; ankle: Point; heel: Point; toe: Point }
export type Paths = [Sample[], Sample[]]
export const colors = ['#22d3ee', '#ffae43']

// Design thresholds for a rolling image-space preview, not gait event detection.
export function advance(paths: Paths, points: Point[], time: number): Paths {
  return paths.map((history, side) => {
    const leg = [23,25,27,29,31].map(i => points[i + side])
    if (!Number.isFinite(time) || !leg.every(p => p && Number.isFinite(p.visibility) && (p.visibility ?? 0) >= 0.6 && (p.visibility ?? 0) <= 1 &&
      p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1)) return []
    const [hip,knee,ankle,heel,toe] = leg
    const last = history.at(-1)
    if (last && time === last.time) return history
    const keep = last && time > last.time && time - last.time <= 150
    const next = keep ? history.filter(s => time - s.time <= 2000) : []
    next.push({time,hip,knee,ankle,heel,toe})
    return next
  }) as Paths
}

// Share the drawing freshness gate with the numeric preview; never carry an old range forward.
export function expirePaths(paths: Paths, now: number): Paths {
  const next = paths.map(history => {
    const last = history.at(-1)
    return last && (!Number.isFinite(now) || now < last.time || now - last.time > 150)
      ? [] : history
  }) as Paths
  return next[0] === paths[0] && next[1] === paths[1] ? paths : next
}

export function excursion(history: Sample[], key: 'knee'|'heel'|'toe') {
  if (history.length < 12 || history.at(-1)!.time - history[0].time < 1000) return null
  const ys = history.map(s => s[key].y)
  return (Math.max(...ys) - Math.min(...ys)) * 100
}

export function drawPaths(ctx: CanvasRenderingContext2D, paths: Paths, now: number) {
  const {width, height} = ctx.canvas
  ctx.save()
  ctx.lineJoin = ctx.lineCap = 'round'
  paths.forEach((history, side) => {
    const last = history.at(-1)
    if (!last || !Number.isFinite(now) || now < last.time || now - last.time > 150) return
    ctx.strokeStyle = colors[side]
    function line(points: Point[], weight: number, alpha: number) {
      ctx.globalAlpha = alpha
      ctx.lineWidth = Math.max(1, width / 640 * weight)
      ctx.beginPath()
      points.forEach(({x,y}, i) => i ? ctx.lineTo(x*width,y*height) : ctx.moveTo(x*width,y*height))
      ctx.stroke()
    }
    line(history.map(s => s.knee), 1.5, .6)
    line(history.map(s => s.toe), 2, .95)
    ctx.setLineDash([4,4])
    line(history.map(s => s.heel), 1.5, .85)
    ctx.setLineDash([])
    line([last.hip,last.knee,last.ankle,last.heel,last.toe,last.ankle], 3, 1)
  })
  ctx.restore()
}
