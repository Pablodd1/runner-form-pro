export type UploadClockSample = { revision: number; mediaTimeMs: number };

/** A conservative media-clock gate, not proof of unique decoded frames. */
export function acceptUploadClock(previous: UploadClockSample | null, candidate: UploadClockSample): boolean {
  if (!Number.isSafeInteger(candidate.revision) || candidate.revision < 0 ||
      !Number.isFinite(candidate.mediaTimeMs) || candidate.mediaTimeMs < 0) return false;
  if (!previous) return true;
  if (candidate.revision < previous.revision) return false;
  if (candidate.revision > previous.revision) return true;
  return candidate.mediaTimeMs > previous.mediaTimeMs;
}
