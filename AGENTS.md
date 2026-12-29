# RunnerForm PRO developer handoff · 2026-12-29

Read the [Stride Lab tracker](https://chatgpt.com/space/page_ec939a56bbec8191a27f807e30629bd8) when available. PR #2 introduces stride paths and reference calibration. When reconciling the separate timing and reporting work in PR #1, preserve the single in-flight detector, source-frame timestamps, seek resets, side-specific visibility gates and manual reference controls. Recheck both PRs before editing. The upload clock in this change controls the overlay. It does not validate report timing.

## Regression checks

Run `npm ci`, `npm run build` and `node --test scripts/*.test.mjs`. For the browser check, use a local production preview with Playwright Core and a Chromium executable available to the test runner. Run `node scripts/checkStride.mjs http://localhost:4173 /path/to/runner.webm`. Use a clip with visible feet for at least a second and duration above three seconds. The test uses synthetic intake and reference values. Never upload patient footage as a fixture.

We tested real [KTH action footage](https://www.csc.kth.se/cvap/actions/), running archive, person01 and person02 d2, transcoded to VP8 WebM without changing timing. The component produced ranges on both clips with MediaPipe and Chromium WebGL via SwiftShader. The full production build also passed with person02 d2. Some intervals had only one trackable side. Do not interpolate across missing poses. Short d1 passes can have insufficient coverage. Earlier development hot reload interrupted one run. Use a clean production build for release verification.

## Remaining evidence

Validate on physical mobile GPUs, camera and uploads. Check performance and left/right identity on fixed side views at easy and moderate paces. KTH has no measured stride reference. The UI computes a manual interval mean from measured distance or constant belt speed and same-foot cycles. It does not calibrate the automatic ankle-spread estimate or PDF. Compare against synchronized independent contact and distance measurements before claiming accuracy. Report missing coverage and errors separately. Do not infer meters from pixel trails.
