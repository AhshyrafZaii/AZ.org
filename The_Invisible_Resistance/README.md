# THE INVISIBLE RESISTANCE

**KENAPA KITA RASA MALAS UNTUK SOLAT?** *Antara hati, minda dan kebiasaan.*

A 90-second vertical motion essay (1080 × 1920, 30 fps, Bahasa Melayu) about the gap between knowing that solat is obligatory and actually doing it. Built with Remotion, React Three Fiber and Three.js. Every frame is generated from code and seeds.

> **Before publishing:** two qualitative sources (E02, E03) could not be opened from the production environment. See `RESEARCH_REGISTER.md`. The Pew figures, all Quran verses, the hadith and the psychology papers were verified.

## Deliverables

| File | What |
|---|---|
| `exports/THE_INVISIBLE_RESISTANCE_MASTER.mp4` | Full-resolution master, H.264 + AAC, narration burned in |
| `exports/THE_INVISIBLE_RESISTANCE_PREVIEW.mp4` | 540 × 960 review copy |
| `exports/stills/STYLEFRAME_0{1,2,3}_*.png` | Three style frames (opening, loop, resolution) |
| `exports/CAPTIONS_MS.srt` | Subtitles for all 20 VO lines |
| `REFERENCE_ANALYSIS.md` | Reference principles (the videos themselves were not supplied) |
| `CREATIVE_DIRECTION.md` | Concept, motion grammar, palette, type, scene plan |
| `RESEARCH_REGISTER.md` | Every claim → source → verification status |
| `VOICEOVER_SCRIPT_MS.md` | Timed VO script with delivery notes + publication note |
| `ASSET_LICENSE_REGISTER.md` | Assets, fonts, tools, licences |
| `RENDER_QA_REPORT.md` | What was checked, what was fixed, what remains |
| `docs/ARCHITECTURE.md` | Technical decisions, including the HyperFrames evaluation |

## Requirements
- Node.js ≥ 22, npm
- FFmpeg + ffprobe on `PATH`
- Python 3 with numpy (sound design only)
- A Chromium build. Without a GPU, use the headless shell with software GL (`--gl=swangle`).

## Setup
```bash
cd The_Invisible_Resistance
npm install
```

## Preview interactively
```bash
npx remotion studio src/index.ts
```
Open the URL it prints and pick **InvisibleResistance**. Props: `captions` (burned narration line) and `audio` (sound design track).

## Render
```bash
python3 -I scripts/sound_design.py public/audio/sound_design.wav   # regenerate audio (deterministic)
node scripts/make_captions.mjs                                      # regenerate the SRT from copy.ts
scripts/render.sh master      # 1080×1920 → exports/THE_INVISIBLE_RESISTANCE_MASTER.mp4 (~10 min here)
scripts/render.sh preview     # 540×960 review copy, downscaled from the master
                              # (renders its own half-res pass if no master exists)
```
`render.sh` uses the Playwright headless shell at `/opt/pw-browsers/...` by default. Set `REMOTION_BROWSER=/path/to/chrome` on another machine, or delete the `--browser-executable` flag to let Remotion download its own. On a machine with a GPU, `--gl=angle` is much faster.

Single frames for review:
```bash
node scripts/stills.mjs qa/check 0 400 1600 2690     # PNGs
scripts/sheet.sh qa/check qa/check_sheet.png 4        # contact sheet
```

## Changing the film
- **Text, VO lines, timings:** `src/config/copy.ts`
- **Statistics:** `src/research/sources.ts` (`PRAYER_DATA`). The grid, the counter and the copy all read from it.
- **Scene boundaries:** `src/config/timeline.json` (also drives the audio script)
- **3D motion and camera:** `src/three/choreography.ts`
- **Palette and type scale:** `src/design/tokens.ts`

## Licences
Fonts are SIL OFL 1.1. Code dependencies are MIT, except **Remotion, whose licence is free only for individuals, non-profits and companies with up to 3 employees**. See `ASSET_LICENSE_REGISTER.md`.
