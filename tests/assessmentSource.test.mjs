import test from 'node:test';
import assert from 'node:assert/strict';
import { snapshotAssessmentSource, canEmitAssessment } from '../src/utils/assessmentSource.ts';
const camera = { mode: 'camera', preview: false, revision: 1 };
const upload = { mode: 'upload', preview: false, revision: 2 };
const sample = { mode: 'upload', preview: true, revision: 3 };
const demo = { mode: 'demo', preview: true, revision: 4 };
const cases = [
  ['live camera', camera, 'camera', true, '', camera, true],
  ['camera not connected', camera, 'camera', false, '/sample_runner.mp4', camera, false],
  ['user upload', upload, 'upload', false, 'blob:local-video', upload, true],
  ['built-in sample', sample, 'upload', false, '/sample_runner.mp4', sample, false],
  ['old sample URL after selecting upload', upload, 'upload', false, '/sample_runner.mp4', upload, false],
  ['virtual demo', demo, 'demo', false, '', demo, false],
  ['old render loop mode', camera, 'upload', true, 'blob:old', camera, false],
  ['late sample after source switch', sample, 'upload', false, '/sample_runner.mp4', camera, false],
  ['late camera after source switch', camera, 'camera', true, '', upload, false],
  ['preview selection while live result pending', camera, 'camera', true, '', demo, false],
];
for (const [name, source, mode, stream, url, current, expected] of cases) {
  test(name, () => assert.equal(canEmitAssessment(snapshotAssessmentSource(source, mode, stream, url), current), expected));
}
test('unsolicited result rejected', () => assert.equal(canEmitAssessment(null, camera), false));
