export type CaptureMode = 'camera' | 'upload' | 'demo';
export type CaptureSource = { mode: CaptureMode; preview: boolean; revision: number };
export type SubmittedSource = { preview: boolean; revision: number };

/** Provenance gate only; not proof that an athlete measurement is valid. */
export function snapshotAssessmentSource(
  source: CaptureSource, mode: CaptureMode, hasStream: boolean, currentSrc: string
): SubmittedSource {
  return {
    revision: source.revision,
    preview: source.preview || source.mode !== mode || mode === 'demo' ||
      (mode === 'camera' && !hasStream) || (mode === 'upload' && !currentSrc.startsWith('blob:')),
  };
}

export function canEmitAssessment(
  submitted: SubmittedSource | null, current: CaptureSource
): boolean {
  return !!submitted && submitted.revision === current.revision && !submitted.preview && !current.preview;
}
