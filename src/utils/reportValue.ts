/** A real zero is distinct from an absent or invalid measurement. */
export const reportValue = (value: unknown): string | number =>
  typeof value === 'number' && Number.isFinite(value) ? value : 'Unavailable';
