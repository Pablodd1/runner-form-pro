# RunnerForm PRO — December 25 research-to-code assignment

Source: https://chatgpt.com/space/page_ec939a56bbec8191a27f807e30629bd8 (SL-026, 032, 041–046). Current checked draft PR #1 baseline: 80a23718f0205becdf7197e2febbb96d53e1f2ea; base main 5788aade6b942b9b9da35b6d0407ededb80187c4. Re-fetch before touching code; reconcile concurrent changes. Do not reapply fixes already implemented.

## Implement in order
1. Reproduce current baseline: Node standalone tests, npm ci (locked dependencies), npm run build, npm run lint, and browser camera/import/report/PDF checks. Record exact commands and results. Keep the existing draft until full gates pass.
2. Replace submission-sampled currentTime with source frame PTS and session-scoped identity (rVFC mediaTime/presentedFrames, or decoded offline timestamps normalized once). Separate acquisition, inference, playback and render clocks; reject duplicates, out-of-order data, seek, loop, source switch and stale worker results; require explicit restart when a session is invalidated.
3. Replace silent tracker defaults and invalid geometry with explicit nullable metrics + reason/provenance, never confuse 0 with missing; audit biomechanical angles (pixel aspect, coordinate contract, degenerate/occluded joints, included vs anatomical angle), measured vs modeled cadence/GCT/force/power; preserve raw timestamped landmarks and source dimensions. UI and PDF must agree; no fabricated scores or unsupported clinical conclusions.
4. Benchmark license-cleared candidates only against the current tracker on identical inputs. Evaluate MediaPipe vs authorized RTMPose and event detector candidates (BIKE/Zeni) offline; record consent, pinned code/weights hashes and licenses, baseline and held-out performance; no upgrade if not materially better. SL-042/043 are study-specific and not proof of our accuracy.

## Acceptance
- Test 30/60/120 fps recorded sequences, 0.5x/1x playback, pause/replay/seek, 58s sparse coverage, repeats, new source, camera switch, mirrored/rotated/cropped/letterboxed video, 16:9/4:3/portrait angles of 0/45/90/180 degrees, missing/occluded landmarks, empty/incomplete report and PDF parity. Synthetic planar angle error <0.1°; not a human accuracy claim.
- Test live and import separately; report actual source/unique inference/render FPS, p95 frame age/drops and memory/mobile stress. Targets ≥25 live and ≥50 sprint only where independently demonstrated.
- For human validation, predeclare participant-held-out paired reference protocol, event HS/TO separately, coverage and one-to-one matching at 50 ms with 20/30 ms sensitivity, per-joint/plane/speed bias/RMSE/LoA and repeatability. Do not claim validation until performed.
- Commit genuine improvements, push to authorized feature branch, open/update PR, report base/head SHA, changed files, tests and CI links; no force push, no production deployment or new paid dependency without authorization. Explicitly mark incomplete gates blocked.

## Verified in this dispatch
At 80a23718f0205becdf7197e2febbb96d53e1f2ea, all 27 standalone tests (7 readiness + 11 aggregate + 9 upload clock) passed on Node 24.24.0 using exact source and test files retrieved from GitHub. GitHub reports Vercel status success; no pull_request Actions workflow runs returned. Full checkout failed TLS certificate verification; no full lint/browser/human tests independently run in this dispatch. This assignment is not a claim that new implementation is complete.

## Full checkout verification update
Recovered certificate-verified Git access using the workspace trusted CA. Full checkout at f84954799c1a92441e45467ce49372a7840d2950: all 38 unit tests passed, npm ci and TypeScript/Vite build passed. Lint initially failed on two false-positive generated MediaPipe WASM glue functions misclassified as React hooks. The lint config now excludes only the vendored public/mediapipe directory; first-party source lint rules remain unchanged. App warnings and bundle size remain follow-up items. Browser and real-camera/human validation not performed; no deployment or merge.
