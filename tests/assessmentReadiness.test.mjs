import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hasAssessmentSamples } from '../src/utils/assessmentReadiness.ts';

test('empty runner session cannot generate a report', () => assert.equal(hasAssessmentSamples('runner_form', [], []), false));
test('runner session with finite timestamp passes minimal gate', () => assert.equal(hasAssessmentSamples('runner_form', [{ timestamp: 1 }], []), true));
test('nonfinite timestamp cannot pass', () => assert.equal(hasAssessmentSamples('runner_form', [{ timestamp: NaN }, { timestamp: Infinity }], []), false));
test('jump samples do not authorize runner report', () => assert.equal(hasAssessmentSamples('runner_form', [], [{ jumpHeightCm: 20 }]), false));
test('runner frames do not authorize jump report', () => assert.equal(hasAssessmentSamples('vertical_jump', [{ timestamp: 1 }], []), false));
test('invalid and sub-threshold jumps do not pass', () => assert.equal(hasAssessmentSamples('vertical_jump', [], [{ jumpHeightCm: Infinity }, { jumpHeightCm: 5 }, { jumpHeightCm: NaN }]), false));
test('finite jump above existing threshold passes', () => assert.equal(hasAssessmentSamples('vertical_jump', [], [{ jumpHeightCm: 6 }]), true));
