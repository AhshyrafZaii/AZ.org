# Asset & Licence Register

Every asset in the rendered film and every tool that produced it. Licence fields were read from the installed packages on 2026-11-29.

## Assets in the film

| Asset | Origin | Licence / rights | Notes |
|---|---|---|---|
| Mineral fragments, data blocks, loop/groove, pillars | Procedural, generated from seeds in `src/three/geometry.ts` | Original work of this project | No scans, models or textures were imported. |
| Copper core, lighting, materials | Three.js standard materials + `RoomEnvironment` (procedural) | Three.js MIT | No HDRI files. |
| Sound design (`public/audio/sound_design.wav`) | Synthesised by `scripts/sound_design.py` (numpy, seeded) | Original work of this project | No samples or music. **No azan or Quranic recitation.** |
| Music | None | n/a | The default deliverable is music-free (brief §14). No track was proposed, so no shortlist was made. If music is wanted later, prepare a 3–5 track shortlist with verified commercial licences for founder approval first. |
| Voiceover | Not recorded | n/a | Script only. No cloned or synthetic voice. The narration is shown on screen instead. |
| Space Grotesk 400–700 | `@fontsource/space-grotesk` 5.3.0 | SIL OFL 1.1 | Bundled locally. |
| Inter 400–500 | `@fontsource/inter` 5.3.0 | SIL OFL 1.1 | Bundled locally. |
| IBM Plex Mono 400–500 | `@fontsource/ibm-plex-mono` 5.3.0 | SIL OFL 1.1 | Bundled locally. |
| Quranic meanings, hadith description | Paraphrased in Malay by the production | Scripture, labelled *maksud* or paraphrase | Checked against Sahih International (quran.com API) and the Bukhari 6369 English text. See RESEARCH_REGISTER. |
| Reference videos REF-01/02/03 | Not supplied | Third party | None of their material is in the film. |

## Tools

| Tool | Version | Licence | Obligation |
|---|---|---|---|
| Remotion (`remotion`, `@remotion/cli`, `@remotion/renderer`, `@remotion/bundler`) | 4.0.547 | **Remotion License** | Free for individuals, for-profit organisations with **up to 3 employees**, and non-profits. **Larger for-profit organisations need a Remotion Company License.** Confirm eligibility before commercial use. |
| `@remotion/three` | 4.0.547 | MIT | n/a |
| three | 0.187.0 | MIT | n/a |
| @react-three/fiber | 9.8.2 | MIT | n/a |
| React / React DOM | 19.3.1 | MIT | n/a |
| esbuild (caption generator) | 0.28.x | MIT | n/a |
| HyperFrames CLI (QA analysis only, not bundled) | 0.9.106 | Apache-2.0 | Telemetry turned off for the session. |
| FFmpeg | 6.1.1 (system) | LGPL/GPL build | Used as an external tool for encoding and probing, not redistributed. |
| Chromium headless shell | Playwright build 1243 | BSD-style (Chromium) | Render runtime only. |
