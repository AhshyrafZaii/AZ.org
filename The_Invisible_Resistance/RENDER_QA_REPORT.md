# Render QA Report

Date: 2026-11-29 · Composition `InvisibleResistance` · Remotion 4.0.547 · Three.js r187 · Chromium headless shell (SwiftShader/ANGLE)

## Process
1. **Phase 02 technical proof:** single stills at frames 30–420 (S01–S02). Proved deterministic WebGL rendering, materials, fonts, data grid and match cut.
2. **Iterations 1–7:** batches of stills across every scene, reviewed on contact sheets (`scripts/stills.mjs`, `scripts/sheet.sh`).
3. **Preview render** (540×960, 2700 frames). 52 frames sampled at every scene and every transition boundary (`qa/sheet_preview.png`).
4. **Independent cut detection:** `hyperframes measure cuts` on the preview.
5. **Master render** (1080×1920) → ffprobe validation + resampled frames (see Final validation).

## Issues found and fixed

| # | Where | Problem | Fix |
|---|---|---|---|
| 1 | S01 | Sculpture too large, crowding the headline; flat lighting | Rescaled and recomposed into the upper two-thirds; side-raking key light, lower fill |
| 2 | S01 | A far fragment sat behind the title and micro-label | Moved the background fragments to clear zones |
| 3 | S02 | 1% outline drawn half a cell off its block | Projected from cell **edges**, not centres |
| 4 | S02 | Grid bottom collided with the ≈24% row; "1 blok = 1%" sat on the grid | Grid spacing 0.30 → 0.28 and raised; label projected above the grid's top-right corner |
| 5 | 04A | Stream slabs too big and bright, running over the caption | Smaller, mineral-toned, deeper in z; slabs grow in above the caption band |
| 6 | 04D | Compression fragments ran through the title and the caption | Start gap 1.9 → 0.85, flatter slabs, growth delayed until after travel |
| 7 | 04D→04E | **Unintended hard cut at frame 1260** (found by `hyperframes measure cuts`): the stone plane popped into view | Plane rises from 6 units below frame with a cubic ease |
| 8 | 04E | Ivory caption over the light stone plane while the camera tilted | Caption starts at 1298, once the camera is top-down |
| 9 | S05 | Stage labels collided with the tube near the top of the loop | Labels offset along the vector toward the loop centre; 2-line labels; loop and orbit reduced |
| 10 | S05 | Active marker glowed salmon (over-emissive) | Emissive 1.6 → 0.45 |
| 11 | S06 | **Caption at mid-grey contrast** during the dark→ivory dissolve | Dissolve moved to 2030–2140. Text switches ivory→void in the gap between narration lines (frame 2078), so it never sits on mid-grey |
| 12 | S07/S08 | Fragments flattened into discs, low contrast on ivory; column and axis intruding on the action list | Less flattening, reduced fill and environment light on ivory, column raised, axis trimmed |
| 13 | Copy | Reference micro-labels at 19–20 px too small on a phone | Minimum 21 px |
| 14 | Final VO line | 3.0 words/s, too fast to read | Window widened to 2598–2688 (2.3 words/s) |
| 15 | Research | E02/E03 sample sizes could not be verified | Removed from screen (see RESEARCH_REGISTER) |
| 16 | Build | `render.sh` was edited while bash was executing it, so its final ffprobe line failed (the video was fine) | Never edit a running script. The preview is now derived from the master |
| 17 | S05 start | **Second unintended cut at frame 1533** (found by `measure cuts` on master v1): the stone plane was unmounted while still partly in view | Plane falls 9 units with an accelerating ease and is unmounted only at 1546, fully below frame |
| 18 | S02 | **Qualifier line overlapped "Termasuk dalam ≈24%"** at full resolution (hidden at contact-sheet scale) | Lower block re-laid out: 64/44 px values, 1% label on one line, qualifier on its own row at y 1428 above the caption |
| 19 | Encode | Remotion's JPEG frame pipeline produced full-range `yuvj420p`, which some phone players mis-render; AAC ran 0.1 s past the picture | Final pass converts to broadcast-range `yuv420p` (BT.709 tagged, CRF 14) and trims audio to 90.000 s |
| 20 | S01 | Style-frame review: the large fragment covered part of the subtitle "Antara hati, minda dan kebiasaan." through S01 | Fragment lowered and rescaled; the camera's dive target moved with it so the match cut still lands on rock |

## Checks against acceptance criteria

| Criterion | Result |
|---|---|
| 1080 × 1920, 30 fps, 2700 frames, 90.0 s | See Final validation |
| Frame-accurate, reproducible | All motion is closed-form f(frame); geometry and audio seeded. Frames render independently, in any order, on any worker |
| Local assets and fonts | Fonts bundled from @fontsource; audio from `public/`; no network at render time |
| No flicker or unintended cuts | `measure cuts` on the preview: 1 cut found (#7), fixed. Re-run on the master: see Final validation |
| Safe areas | Content kept within x 72–940, y 220–1584 (checked on every sampled frame) |
| Readable type | Headlines 76–170 px, narration 33 px, micro-labels ≥ 21 px; burned narration ≤ 2.6 words/s |
| Sound off | Every scene carries its meaning through headline + narration line |
| Console | Only Three.js deprecation notices (`THREE.Clock`, inside R3F) — no errors |
| No unapproved music or reference material | Original synthesised sound design only |

## Known limitations
- No motion blur (cost under software GL; see docs/ARCHITECTURE.md).
- No recorded voiceover. Narration is burned in, and the SRT is supplied.
- E02 and E03 remain PENDING verification by hand.
- The reference videos were never supplied, so no shot-by-shot reference comparison was possible.

## Final validation (master)
All checks below were run on the delivered file `exports/THE_INVISIBLE_RESISTANCE_MASTER.mp4`.

| Check | Result |
|---|---|
| Container / codecs | MP4, H.264 High + AAC-LC 48 kHz stereo, `+faststart` |
| Resolution / rate | **1080 × 1920**, **30/1 fps** |
| Frames / duration | **2700 frames**, video **90.000 s**, audio **90.000 s** |
| Pixel format | `yuv420p`, `color_range=tv`, BT.709 tagged |
| Size / bitrate | 20.5 MB · ~1.82 Mb/s |
| Full decode (`ffmpeg -v error -f null`) | **0 errors** (master and preview) |
| Loudness (EBU R128) | **−18.9 LUFS** integrated, LRA 9.4 LU, peak **−1.5 dBFS** |
| Unintended cuts (`hyperframes measure cuts`) | **0 cuts, 0 flashes, 1 continuous shot**. The designed S01→S02 match cut reads as continuous because of the tonal bridge |
| Sampled frames | 28 frames across every scene and boundary (`qa/sheet_master.png`), all clean |
| Preview | 540 × 960, 2700 frames, 90.000 s, derived from the master |
| Render time | ~10 min master render + finishing pass (4 vCPU, software GL) |

SHA-256 checksums are in `qa/sha256.txt`. The raw ffprobe output is in `qa/ffprobe_master.txt`.

**Verdict:** meets the technical acceptance criteria. **Publication is gated on** checking E02 and E03 by hand (RESEARCH_REGISTER) and on Remotion licence eligibility (ASSET_LICENSE_REGISTER).
