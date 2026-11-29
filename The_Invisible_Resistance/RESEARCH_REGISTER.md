# Research Register

Every factual or religious claim on screen or in the voiceover, the source it rests on, and how it was checked. Checked on 2026-11-29, inside the production session.

**Status key:**
- **VERIFIED**: read in the primary source during production.
- **PENDING**: cited as the brief supplied it, but the source could not be opened from the production environment. Check by hand before publishing.

## Evidence base

| ID | Source | Type | Status | Notes from verification |
|---|---|---|---|---|
| E01 | Pew Research Center (2025), *Spirituality Around the World*, Topline Results, p.10 | Direct prayer survey (self-report) | **VERIFIED** | PDF downloaded (49 pp). Page 10, table "Summary based on all Muslims … Do you pray all five salah every day, or not?", row *Malaysia, Muslim*: **76** = "several times a day, prays all five salah"; **1** = "Never"; **N = 779**. Fieldwork: Spring 2024 Global Attitudes Survey. |
| E02 | *Isu-isu Pengabaian Solat dalam Kalangan Remaja di Negeri Selangor* (2018), i-MAF e-proceedings | Qualitative, adolescents | **PENDING** | Host reachable, but its TLS certificate chain fails verification. Verification was not bypassed. The sample size (27) and themes come from the brief only, so **n is not shown on screen**. |
| E03 | *Jurnal 'Ulwan* 10(1), 2025, pp.76–94 | University students, Johor | **PENDING** | The URL redirects to `unimel.edu.my/journal/JULWAN/...`, which returns **404**. The article ID may have moved. Sample (100, Pagoh) and themes come from the brief, so **n is not shown on screen**. |
| E04 | Sirois, F. & Pychyl, T. (2013). *Procrastination and the Priority of Short-Term Mood Regulation: Consequences for Future Self.* Social and Personality Psychology Compass. doi:10.1111/spc3.12011 | General psychology | **VERIFIED** | Crossref metadata and abstract: procrastination framed as self-regulation failure tied to "short-term mood repair and emotion regulation". |
| E05 | Sirois, F. (2023). *Procrastination and Stress: A Conceptual Review of Why Context Matters.* IJERPH 20(6), 5031. doi:10.3390/ijerph20065031 | General psychology | **VERIFIED** | Abstract: "stressful contexts necessarily increase risk for procrastination because they deplete coping resources and lower the threshold for tolerating negative emotions." |
| E06 | Lally, P., van Jaarsveld, C., Potts, H., Wardle, J. *How are habits formed: Modelling habit formation in the real world.* European Journal of Social Psychology 40(6). doi:10.1002/ejsp.674 | General psychology | **VERIFIED** | Published online 16 Jul 2009, print volume 2010. 96 volunteers repeated a chosen behaviour daily in the same context, and automaticity rose over 84 days. Cited as "2010" (print year). |
| Q1 | Al-Baqarah 2:45 | Quran | **VERIFIED** | Sahih International (quran.com API): "And seek help through patience and prayer; and indeed, it is difficult except for the humbly submissive [to Allāh]". |
| Q2 | An-Nisa' 4:103 | Quran | **VERIFIED** | "…Indeed, prayer has been decreed upon the believers a decree of specified times." |
| Q3 | Taha 20:14 | Quran | **VERIFIED** | "Indeed, I am Allāh. There is no deity except Me, so worship Me and establish prayer for My remembrance." |
| Q4 | Az-Zumar 39:53 | Quran | **VERIFIED** | "Say, 'O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allāh. Indeed, Allāh forgives all sins…'" |
| H1 | Sahih al-Bukhari 6369 | Hadith | **VERIFIED** | sunnah.com refuses automated requests, so this was checked against the open `hadith-api` dataset (Bukhari, Book 80 *Invocations*, hadith 66): "O Allah! I seek refuge with You from worry and grief, from incapacity and laziness, from cowardice and miserliness, from being heavily in debt and from being overpowered by (other) men." Numbering 6369 matches. |

## Claim → evidence map

| Scene | Claim on screen / in VO | Evidence | How it is framed |
|---|---|---|---|
| S01 | "SOLAT ITU WAJIB." + micro-label *An-Nisa' 4:103 · solat difardukan pada waktu yang ditentukan (maksud)* | Q2 | Labelled *maksud* (meaning), not a quotation. |
| S02 | 76% report all five daily prayers | E01 | "Melaporkan", self-reported, with source line: Pew · Data 2024 · 779 responden. |
| S02 | ≈24% do not report all five daily | E01 | Shown with "≈" because it is the **complement of a rounded figure** (100 − 76). The published components in that row add up to 97 because of rounding. |
| S02 | 1% report never praying | E01 | Drawn as **one block inside the outlined ≈24% region**, labelled "Termasuk dalam ≈24%". No separate 1% is added. |
| S02 | "Kekerapan solat yang dilaporkan sendiri. Bukan ukuran kemalasan." | Governance | Stops readers taking the 24% as a laziness figure. |
| S03 | Knowing ≠ doing | Conceptual thesis | Not presented as a finding. |
| S04 header | "FAKTOR YANG MUNGKIN · TIDAK DISUSUN MENGIKUT KEPENTINGAN" | Governance | Possible contributors, not a ranked list. |
| 04A | Immediate gratification pulls attention | E02 (technology theme) | PENDING for E02. |
| 04B | Procrastination to avoid discomfort | E04 | Labelled "Psikologi umum, bukan khusus solat". |
| 04C | Lack of understanding / appreciation | E03 (religious understanding) | PENDING for E03. |
| 04D | Stress and exhaustion make action harder | E05, E03 (academic commitments) | E05 is general psychology. E03 PENDING. |
| 04E | Without routine we rely on mood | E06 | General habit research. |
| 04F | Environment can help or hinder | E02 (peers, family, school, mosque), E03 (facilities, upbringing) | PENDING. |
| S05 | Avoidance loop | E04 | Labelled "Model konseptual" and "Ilustrasi, bukan kitaran yang diuji khusus untuk solat". |
| S06 | "SOLAT UNTUK MENGINGATI ALLAH." | Q3 | "Maksud secara parafrasa, bukan petikan terjemahan langsung." |
| S07 | Patience and prayer as means | Q1 | Labelled *maksud*. |
| S07 | Supplication against incapacity and laziness | H1 | Described, not quoted. |
| S07 | Illness, *uzur syarie* and real barriers have their own rulings | Fiqh principle | Shown on screen, and also in the publication note. |
| S08 | Do not despair of Allah's mercy | Q4 | Labelled *maksud*. |

## Governance checks

- [x] No nationwide causal statistic is invented.
- [x] The six factors are introduced as possible and unranked.
- [x] General psychology is labelled as general, not prayer-specific (04B, S05).
- [x] 24% is never equated with laziness, and the qualifier is on screen.
- [x] "Some prayers missed" is kept separate from "never prays": the 1% is nested, not added.
- [x] Exemptions and real barriers are acknowledged (S07 + publication note).
- [x] No diagnosis of the viewer, and no dopamine, addiction or neuroscience claims.
- [ ] **E02 and E03 need checking by hand before publishing** (see Status above).
