/**
 * Evidence register (machine-readable). Human-readable version and
 * verification status live in docs/RESEARCH_REGISTER.md. Every on-screen
 * factual claim references one of these ids.
 */
export type EvidenceId = 'E01' | 'E02' | 'E03' | 'E04' | 'E05' | 'E06' | 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'H1';

export interface Evidence {
  id: EvidenceId;
  kind: 'prayer-survey' | 'prayer-qualitative' | 'psychology-general' | 'quran' | 'hadith';
  short: string; // compact on-screen citation
  full: string;
  url: string;
}

export const EVIDENCE: Record<EvidenceId, Evidence> = {
  E01: {
    id: 'E01',
    kind: 'prayer-survey',
    short: 'Pew Research Center · Data 2024 · 779 responden Muslim Malaysia',
    full: 'Pew Research Center (2025). Spirituality Around the World, Topline Results, p.10. Survey fieldwork 2024.',
    url: 'https://www.pewresearch.org/wp-content/uploads/sites/20/2025/05/PR_2025.05.06_spirituality-around-the-world_topline.pdf',
  },
  E02: {
    id: 'E02',
    kind: 'prayer-qualitative',
    short: 'Kajian kualitatif remaja Selangor, 2018',
    full: 'Isu-isu Pengabaian Solat dalam Kalangan Remaja di Negeri Selangor (2018), i-MAF e-proceedings.',
    url: 'https://conference.uis.edu.my/i-maf/eproceedings/images/eproceedings/2018/PAPER-9-SUHAILA-NADZRI.pdf',
  },
  E03: {
    id: 'E03',
    kind: 'prayer-qualitative',
    short: 'Kajian pelajar universiti, Johor, 2025',
    full: "Jurnal 'Ulwan 10(1), 2025, pp.76–94.",
    url: 'https://www.unimel.edu.my/journal/index.php/JULWAN/article/viewFile/2002/1551',
  },
  E04: {
    id: 'E04',
    kind: 'psychology-general',
    short: 'Sirois & Pychyl, 2013',
    full: 'Sirois, F. & Pychyl, T. (2013). Social and Personality Psychology Compass. DOI 10.1111/spc3.12011',
    url: 'https://doi.org/10.1111/spc3.12011',
  },
  E05: {
    id: 'E05',
    kind: 'psychology-general',
    short: 'Sirois, 2023',
    full: 'Sirois, F. (2023). IJERPH 20(6), 5031. DOI 10.3390/ijerph20065031',
    url: 'https://doi.org/10.3390/ijerph20065031',
  },
  E06: {
    id: 'E06',
    kind: 'psychology-general',
    short: 'Lally et al., 2010',
    full: 'Lally, P. et al. (2010). European Journal of Social Psychology 40(6). DOI 10.1002/ejsp.674',
    url: 'https://doi.org/10.1002/ejsp.674',
  },
  Q1: {id: 'Q1', kind: 'quran', short: 'Al-Baqarah 2:45', full: 'Al-Quran, Surah Al-Baqarah 2:45', url: 'https://quran.com/2/45'},
  Q2: {id: 'Q2', kind: 'quran', short: "An-Nisa' 4:103", full: "Al-Quran, Surah An-Nisa' 4:103", url: 'https://quran.com/4/103'},
  Q3: {id: 'Q3', kind: 'quran', short: 'Taha 20:14', full: 'Al-Quran, Surah Taha 20:14', url: 'https://quran.com/20/14'},
  Q4: {id: 'Q4', kind: 'quran', short: 'Az-Zumar 39:53', full: 'Al-Quran, Surah Az-Zumar 39:53', url: 'https://quran.com/39/53'},
  H1: {id: 'H1', kind: 'hadith', short: 'Sahih al-Bukhari 6369', full: 'Sahih al-Bukhari, no. 6369 (sunnah.com numbering)', url: 'https://sunnah.com/bukhari:6369'},
};

/** Prayer-frequency figures. Single source of truth for the data grid. */
export const PRAYER_DATA = {
  sampleSize: 779,
  dataYear: 2024,
  allFiveDailyPct: 76, // reported performing all five daily prayers
  neverPct: 1, // reported never praying (nested inside the remainder)
  get remainderPct() {
    return 100 - this.allFiveDailyPct; // ≈24, complement of a rounded figure
  },
};
