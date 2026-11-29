# Reference Analysis

## Status: the reference videos were not available

The brief names three files:

| ID | File | Described as |
|---|---|---|
| REF-01 | `v24044gl0000d95a2l7og65qibhlh30g.mp4` | Oakley-inspired experimental brand identity presentation |
| REF-02 | `v14044g50000dbdoljnog65iohhemqr0.mp4` | Holo motion branding |
| REF-03 | `v14044g50000dabpscvog65m0natu9n0.mp4` | Health-focused motion design |

None of them was attached to the session or present in the repository. A search of the whole container found no matching file. So no frames were sampled and no timing, easing, colour or audio was measured. **Nothing below claims to describe what is in those videos.**

This document records the design principles the brief itself asks us to take from each reference, and how the film turns each one into its own system. When the files are supplied, put them in `reference/` (git-ignored; they are third-party material) and redo this analysis with sampled frames. Commands:

```bash
ffprobe -v error -show_streams -show_format reference/REF-01.mp4
ffmpeg -i reference/REF-01.mp4 -vf "fps=2,scale=270:-1,tile=8x6" ref01_sheet.png
npx hyperframes measure cuts reference/REF-01.mp4      # shot boundaries
npx hyperframes measure events reference/REF-01.mp4    # appear/hold timing
```

## Principles from the brief, and how the film applies them

### REF-01: material-led brutalism
| Principle (from the brief) | What the film does with it |
|---|---|
| Sculptural mineral and stone materiality | THE CORE fragments are seeded procedural rock: noise-displaced mass with 2–4 flat saw-cut planes (`src/three/geometry.ts`). Rough surface against machined face is the material signature. |
| Brutalist product presentation | Objects float alone on a flat field with no props or plinths. Data blocks are heavy rounded cubes, not flat chart bars. |
| Macro details | The S01→S02 match cut dives into the rock surface and lands on the face of one data block. |
| High-contrast lighting | One hard key light from the side, a warm rim light, and almost no fill in the dark scenes. |
| Precision typography | Space Grotesk headlines with tight tracking, mono metadata, tabular numerals. |
| Controlled colour blocking | Five palette colours only. Copper appears only where attention or unresolved movement is meant. |

### REF-02: kinetic systems
| Principle | What the film does with it |
|---|---|
| Fluid geometric transformations | The groove carved in 04E rises to become the S05 loop, which unwinds into the S07 alignment axis. It is one curve, `LoopCurve`, through three meanings. |
| Dynamic modular composition | The 10 × 10 grid regroups into the two NIAT / TINDAKAN towers. |
| Kinetic typography | Masked line reveals. Labels are projected from 3D, so they stay attached to their objects. |
| Floating information systems | Loop stage labels with leader lines, counted laps, the region outline on the data grid. |
| Seamless spatial transitions | One persistent 3D world and camera for all 90 seconds. Scene changes are camera and state moves, not cuts, except for one deliberate match cut. |
| Rhythm and pacing | Factor sequences hold to 4-second beats, and the loop laps speed up (150 → 125 → 100 frames). |

### REF-03: humane restraint
| Principle | What the film does with it |
|---|---|
| Restrained editorial openings | S01 opens almost black, with three short lines and no logo. |
| Human-centred storytelling | There is no human imagery; this was decided, not forgotten (see CREATIVE_DIRECTION). Second-person "kita" copy carries the human voice instead of stock faces. |
| Translucent information layers | Thin rules, dashed region outlines and leader lines rather than glass panels. |
| Emotional progression | Dark → ivory journey, motion density falling from S05 to S06. |
| Minimal closing | Two lines, one reference, a still column. No logo and no call to engage. |

## What was deliberately not borrowed
No logos, watermarks, brand marks, product shapes or exact compositions from any reference. All geometry is generated from seeds in this repository.
