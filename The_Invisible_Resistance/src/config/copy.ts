/**
 * All narrative copy lives here: on-screen typography, voiceover segments
 * and micro-labels. Scene files read from this module only.
 * Frames are absolute timeline frames (30 fps).
 */
import {EVIDENCE, PRAYER_DATA} from '../research/sources';

export const TITLE = 'KENAPA KITA RASA MALAS UNTUK SOLAT?';
export const SUBTITLE = 'Antara hati, minda dan kebiasaan.';

/**
 * Voiceover segments. `burn` = also shown as an on-screen narration line in
 * the master (the master ships without a recorded voice, so lines that add
 * meaning beyond the headline typography are burned in for sound-off viewing).
 */
export interface VoSegment {
  scene: string;
  from: number;
  to: number;
  text: string;
  burn: boolean;
}

export const VO: VoSegment[] = [
  {scene: 'S01', from: 18, to: 92, text: 'Kita tahu solat itu wajib.', burn: false},
  {scene: 'S01', from: 96, to: 176, text: 'Tapi kenapa kadang-kadang, ia terasa begitu berat?', burn: false},
  {scene: 'S02', from: 200, to: 380, text: `Dalam kajian Pew, ${PRAYER_DATA.allFiveDailyPct} peratus Muslim dewasa di Malaysia melaporkan solat lima waktu setiap hari.`, burn: true},
  {scene: 'S02', from: 386, to: 532, text: 'Namun, angka ini tidak menjelaskan sebab yang lain tidak melakukannya.', burn: true},
  {scene: 'S03', from: 580, to: 770, text: 'Mengetahui sesuatu itu penting tidak semestinya membuatkan kita terus melakukannya.', burn: true},
  {scene: 'S04A', from: 794, to: 894, text: 'Perhatian kita ditarik oleh keseronokan segera.', burn: true},
  {scene: 'S04B', from: 912, to: 1014, text: 'Kita bertangguh untuk mengelakkan rasa tidak selesa.', burn: true},
  {scene: 'S04C', from: 1032, to: 1134, text: 'Kadangkala, kita kurang menghayati makna solat.', burn: true},
  {scene: 'S04D', from: 1152, to: 1254, text: 'Tekanan dan keletihan menjadikan tindakan lebih sukar.', burn: true},
  {scene: 'S04E', from: 1272, to: 1374, text: 'Tanpa rutin, kita mudah bergantung pada mood.', burn: true},
  {scene: 'S04F', from: 1392, to: 1494, text: 'Persekitaran juga boleh membantu atau menghalang kita.', burn: true},
  {scene: 'S05', from: 1530, to: 1724, text: 'Apabila bertangguh memberikan kelegaan sementara, kita mungkin mengulanginya.', burn: true},
  {scene: 'S05', from: 1730, to: 1910, text: 'Lama-kelamaan, penangguhan boleh menjadi kebiasaan.', burn: true},
  {scene: 'S06', from: 1975, to: 2075, text: 'Namun, solat bukan sekadar rutin.', burn: true},
  {scene: 'S06', from: 2080, to: 2212, text: 'Allah memerintahkan kita mendirikan solat untuk mengingati-Nya.', burn: true},
  {scene: 'S07', from: 2262, to: 2340, text: 'Kurangkan gangguan.', burn: false},
  {scene: 'S07', from: 2346, to: 2430, text: 'Bersiap apabila masuk waktu.', burn: false},
  {scene: 'S07', from: 2436, to: 2544, text: 'Bina kebiasaan, dan fahami apa yang kita baca.', burn: false},
  {scene: 'S08', from: 2556, to: 2596, text: 'Jangan tunggu rasa rajin.', burn: false},
  {scene: 'S08', from: 2598, to: 2688, text: 'Kembalilah kepada Allah, bermula dengan solat seterusnya.', burn: true},
];

export const S01 = {
  lineA: 'KITA TAHU.',
  lineB: 'SOLAT ITU WAJIB.',
  lineC: ['TAPI KENAPA', 'MASIH TERASA', 'BERAT?'],
  ref: `${EVIDENCE.Q2.short} · solat difardukan pada waktu yang ditentukan (maksud)`,
};

export const S02 = {
  main: {value: `${PRAYER_DATA.allFiveDailyPct}%`, label: 'Melaporkan solat lima waktu setiap hari.'},
  rest: {value: `≈${PRAYER_DATA.remainderPct}%`, label: 'Tidak melaporkan solat lima waktu setiap hari.'},
  never: {value: `${PRAYER_DATA.neverPct}%`, label: 'Melaporkan tidak pernah solat.', nest: `Termasuk dalam ≈${PRAYER_DATA.remainderPct}%`},
  source: EVIDENCE.E01.short,
  qualifier: 'Kekerapan solat yang dilaporkan sendiri. Bukan ukuran kemalasan.',
  gridNote: '1 blok = 1%',
};

export const S03 = {
  left: 'NIAT',
  right: 'TINDAKAN',
  headline: ['TAHU', '≠', 'MELAKUKAN'],
};

export interface Factor {
  id: 'S04A' | 'S04B' | 'S04C' | 'S04D' | 'S04E' | 'S04F';
  index: string;
  title: string[];
  behaviour: string; // motion grammar behaviour used
  evidence: string;
}

export const FACTORS_HEADER = 'FAKTOR YANG MUNGKIN · TIDAK DISUSUN MENGIKUT KEPENTINGAN';

export const FACTORS: Factor[] = [
  {id: 'S04A', index: '01/06', title: ['KEPUASAN', 'SEGERA'], behaviour: 'ATTRACTION',
    evidence: `Tema teknologi: ${EVIDENCE.E02.short}`},
  {id: 'S04B', index: '02/06', title: ['SIKAP', 'BERTANGGUH'], behaviour: 'DELAY',
    evidence: `Psikologi umum, bukan khusus solat: ${EVIDENCE.E04.short}`},
  {id: 'S04C', index: '03/06', title: ['KURANG', 'PENGHAYATAN'], behaviour: 'FRAGMENTATION',
    evidence: `Tema kefahaman agama: ${EVIDENCE.E03.short}`},
  {id: 'S04D', index: '04/06', title: ['KELETIHAN'], behaviour: 'COMPRESSION',
    evidence: `Tekanan & penangguhan: ${EVIDENCE.E05.short} · komitmen akademik: E03`},
  {id: 'S04E', index: '05/06', title: ['KEBIASAAN'], behaviour: 'REPETITION',
    evidence: `Pembentukan tabiat: ${EVIDENCE.E06.short}`},
  {id: 'S04F', index: '06/06', title: ['PERSEKITARAN'], behaviour: 'RESISTANCE',
    evidence: 'Rakan, keluarga, sekolah, masjid: E02 · kemudahan & didikan: E03'},
];

export const NANTI = ['Nanti.', 'Nanti.', 'Nanti.'];

export const S05 = {
  stages: ['WAKTU SOLAT\nTIBA', 'RASA BERAT', 'BERTANGGUH', 'LEGA\nSEMENTARA', 'TERLEPAS\nSOLAT'],
  label: 'Model konseptual penangguhan.',
  ref: `Rujukan: ${EVIDENCE.E04.short}. Ilustrasi, bukan kitaran yang diuji khusus untuk solat.`,
};

export const S06 = {
  line: ['SOLAT UNTUK', 'MENGINGATI', 'ALLAH.'],
  ref: `Rujukan: Surah ${EVIDENCE.Q3.short}`,
  note: 'Maksud secara parafrasa, bukan petikan terjemahan langsung.',
};

export const S07 = {
  actions: [
    {n: '01', text: ['HENTIKAN', 'GANGGUAN.']},
    {n: '02', text: ['BERSIAP APABILA', 'MASUK WAKTU.']},
    {n: '03', text: ['BINA RUTIN DAN', 'FAHAMI SOLAT.']},
  ],
  refs: [
    `${EVIDENCE.Q1.short} · mohon pertolongan dengan sabar dan solat (maksud)`,
    `${EVIDENCE.H1.short} · doa berlindung daripada lemah dan malas`,
  ],
  exemption: 'Sakit, uzur syarie dan halangan sebenar mempunyai hukum dan keringanannya sendiri.',
};

export const S08 = {
  lineA: ['JANGAN TUNGGU', 'RASA RAJIN.'],
  lineB: ['MULAKAN DENGAN', 'SOLAT SETERUSNYA.'],
  ref: `${EVIDENCE.Q4.short} · jangan berputus asa daripada rahmat Allah (maksud)`,
};
