// A stride runs from one foot contact to the next contact of the same foot.
// Reference distance must cover exactly the marked interval.
export function strideReference(start: number, end: number, cycles: number,
  mode: 'distance' | 'belt', reference: number) {
  if (![start,end,cycles,reference].every(Number.isFinite) ||
      start < 0 || end <= start || !Number.isSafeInteger(cycles) || cycles < 1 ||
      reference <= 0) return null
  const seconds = end - start
  const distance = mode === 'belt' ? reference / 3.6 * seconds : reference
  const meters = distance / cycles
  const stepsPerMinute = 120 * cycles / seconds
  if (![meters, stepsPerMinute].every(v => Number.isFinite(v) && v > 0)) return null
  return { meters, stepsPerMinute }
}
