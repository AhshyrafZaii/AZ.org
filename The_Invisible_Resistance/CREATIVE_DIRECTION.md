# Creative Direction: THE INVISIBLE RESISTANCE

**Public title:** KENAPA KITA RASA MALAS UNTUK SOLAT?
**Subtitle:** Antara hati, minda dan kebiasaan.
**Format:** 90 s · 1080 × 1920 · 30 fps · Bahasa Melayu · mobile-first, readable without sound.

## Thesis
The distance between knowing and doing is real and physical. It is shaped by attention, emotion, habit and surroundings. The film makes that distance something you can see, then closes it, one prayer at a time.

## THE CORE
A warm copper sphere held between irregular mineral fragments. It is a metaphor for behaviour, **not** a picture of the soul, of faith or of Allah. It is the only copper object in the film, apart from accents that point at it.

| Physical state | Meaning | Where |
|---|---|---|
| Separation | gap between intention and action | S01, S03 |
| External attraction | distraction | 04A |
| Repeated advance and reset | habitual postponement | 04B |
| Fragmentation | disconnection from meaning | 04C |
| Compression | exhaustion | 04D |
| Repetition carving a groove | habit without intention | 04E → S05 |
| Gradual alignment | renewed intention, consistent action | S07 → S08 |

**Continuity:** the core is on screen in every scene except S02, where it stays out of the data on purpose: a statistic must not stand in for a person's inner state. It comes back out of the grid at the start of S03. The groove carved in 04E is the same curve that rises into the S05 loop, unwinds in S06, and becomes the alignment axis of S07–S08. The two large fragments that frame the opening are the two that press down in 04D and that anchor the final column.

**Quiet symbol:** five fragments align around the core in the ending. It is never stated on screen. A viewer may read the five daily prayers in it; the film doesn't insist.

## Motion grammar
| Behaviour | Implementation | Used in |
|---|---|---|
| ATTRACTION | Core accelerates toward the stream (ease-in), micro-jitter grows with pull, released by an underdamped spring | 04A |
| RESISTANCE | Core decelerates into a field of tensioned lines that bulge (Gaussian displacement), then is pushed back | S03, 04F (blocker) |
| DELAY | 60-tick ring fills to 74% with ease-out (slowing as it nears completion), then snaps back. Three times | 04B |
| COMPRESSION | Two fragments close in with an accelerating curve. Core squashes by volume. The lens narrows from 30° to 25° | 04D |
| REPETITION | Constant-speed laps. The groove deepens each pass. S05 laps shorten 150 → 125 → 100 frames | 04E, S05 |
| ALIGNMENT | Critically-damped springs with staggered arrivals. Spacing tightens from 1.18× to 1.0×. Rotation settles to zero | S07, S08 |

Rules: every movement is an analytic function of the frame (`src/motion/ease.ts`, `src/three/choreography.ts`). No idle spinning, no bounce for its own sake, no particles, no glow beyond a faint emissive on active stage markers.

## Colour
| Token | Hex | Role |
|---|---|---|
| Void Black | `#151513` | internal tension: background for S01–S05 |
| Graphite | `#393B37` | the ≈24% blocks, the groove, inactive states |
| Mineral Grey | `#D8D3C9` | material, tactile structure |
| Burnt Copper | `#B76841` | the core, active states, the single word of emphasis per scene |
| Warm Ivory | `#F3EFE6` | text in the dark, then the background of resolution (S06–S08) |

**Journey:** void until 01:06, then a 4.5-second dissolve to ivory as the loop opens. The light arrives with the purpose, not before it.

## Typography
- **Space Grotesk** 500–700: headlines, tracking −0.025 to −0.045 em, leading 0.98.
- **Inter** 400–500: narration line and body copy.
- **IBM Plex Mono** 400: source metadata, indices, references.
- Masked line reveals (text slides inside its own line box), with mono labels typed on by clip.
- Platform-safe area: x 72–940, y 220–1580. The narration line sits at y 1488.
- Minimum on-screen sizes: micro 21 px, narration 33 px, headline 76–132 px.

## Style frames (`exports/stills/`)
1. **STYLEFRAME_01_OPENING:** two fragments and the core in near-darkness, three-line question. *Rationale:* sets up tension without accusation, and shows material credibility first.
2. **STYLEFRAME_02_LOOP:** the copper core on the loop, stage labels lighting up as it passes, lap counter. *Rationale:* the film's most explanatory frame. Behaviour becomes geometry you can read.
3. **STYLEFRAME_03_RESOLUTION:** the aligned column on ivory, two closing lines. *Rationale:* the quietest frame of the film, ending on calm rather than triumph.

## Scene plan (frames @30fps)
| Scene | Frames | Purpose | Key transition |
|---|---|---|---|
| S01 Question | 0–180 | Name the tension | Camera dives into the rock surface → match cut |
| S02 Reality | 180–540 | Honest data: 76 / ≈24 / nested 1 | Grid grows outward from the block the cut lands on |
| S03 Gap | 540–780 | Knowing ≠ doing | Blocks regroup into NIAT / TINDAKAN towers; core emerges |
| S04 Factors | 780–1500 | Six possible, unranked contributors | Each metaphor hands the core to the next |
| S05 Loop | 1500–1920 | Avoidance reinforcement (conceptual) | Groove rises into a standing loop |
| S06 Purpose | 1920–2220 | Remember why: Taha 20:14 | Loop unwinds into a straight path; dark → ivory |
| S07 Breaking | 2220–2550 | Three achievable actions + exemptions | Fragments return and align on the axis |
| S08 Return | 2550–2700 | "Mulakan dengan solat seterusnya." | Alignment completes; stillness |

## Deliberate omissions
No mosque silhouettes, no green-and-gold, no calligraphy, no human faces, no brain imagery, no glassmorphism, no particles, no logo reveal, no engagement prompt. The absence of human imagery is intentional: the material metaphor lets every viewer place themselves in it without being cast as someone else.
