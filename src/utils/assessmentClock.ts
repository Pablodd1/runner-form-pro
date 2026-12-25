export type ClockFrame = { sourceTimeMs?: number; sourceRevision?: number; gaitPaceCategory?: string };
/** Engineering gate: observed coverage, not proof of human measurement accuracy. */
export function assessmentClock(frames: readonly ClockFrame[]) {
  if (frames.length < 2) return null;
  const revision = frames[0].sourceRevision;
  if (!Number.isSafeInteger(revision) || frames.some(f => f.sourceRevision !== revision ||
      typeof f.sourceTimeMs !== 'number' || !Number.isFinite(f.sourceTimeMs) || f.sourceTimeMs < 0)) return null;
  let coveredMs = 0;
  const pace = { recoverySeconds: 0, jogSeconds: 0, tempoSeconds: 0, sprintSeconds: 0 };
  for (let i = 1; i < frames.length; i++) {
    const dt = frames[i].sourceTimeMs! - frames[i-1].sourceTimeMs!;
    if (!(dt > 0)) return null;
    if (dt > 500) continue;
    coveredMs += dt;
    const category = frames[i-1].gaitPaceCategory;
    if (category === 'recovery') pace.recoverySeconds += dt / 1000;
    else if (category === 'aerobic_jog') pace.jogSeconds += dt / 1000;
    else if (category === 'tempo') pace.tempoSeconds += dt / 1000;
    else if (category === 'fast_run' || category === 'sprint') pace.sprintSeconds += dt / 1000;
  }
  const spanMs = frames.at(-1)!.sourceTimeMs! - frames[0].sourceTimeMs!;
  if (spanMs < 5000 || coveredMs / spanMs < .8) return null;
  return { durationSeconds: Math.round(spanMs / 100) / 10, coveredSeconds: coveredMs / 1000,
    speedPaceBreakdown: Object.fromEntries(Object.entries(pace).map(([key,value]) => [key,Math.round(value*10)/10])) as typeof pace };
}
