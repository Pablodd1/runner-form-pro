/** Strict report aggregation: no normative replacement for missing values.
 * This checks numeric completeness, not measurement validity or calibration.
 */
export function meanFiniteMetric<T>(rows: readonly T[], read: (row: T) => unknown, label: string): number {
  if (rows.length === 0) throw new Error(`Report unavailable: no ${label} samples.`);
  let sum = 0;
  for (const row of rows) {
    const value = read(row);
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new Error(`Report unavailable: incomplete ${label} samples. Repeat the assessment.`);
    }
    sum += value;
  }
  const mean = sum / rows.length;
  if (!Number.isFinite(mean)) throw new Error(`Report unavailable: invalid ${label} aggregate.`);
  return mean;
}
