/** Minimal empty-sample gate, not a measurement validity certification. */
export function hasAssessmentSamples(
  testType: 'runner_form' | 'vertical_jump',
  frames: readonly { timestamp: number }[],
  jumps: readonly { jumpHeightCm: number }[],
): boolean {
  if (testType === 'vertical_jump') {
    return jumps.some((jump) => Number.isFinite(jump.jumpHeightCm) && jump.jumpHeightCm > 5);
  }
  return frames.some((frame) => Number.isFinite(frame.timestamp));
}
