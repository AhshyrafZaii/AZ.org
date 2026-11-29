// Generate CAPTIONS_MS.srt and the voiceover cue table from src/config/copy.ts
// (single source of truth). Usage: node scripts/make_captions.mjs
import {build} from 'esbuild';
import fs from 'node:fs';

const out = await build({entryPoints: ['src/config/copy.ts'], bundle: true, format: 'esm', write: false, platform: 'node'});
const mod = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
const FPS = 30;
const ts = (f) => {
  const ms = Math.round((f / FPS) * 1000);
  const h = String(Math.floor(ms / 3600000)).padStart(2, '0');
  const m = String(Math.floor(ms / 60000) % 60).padStart(2, '0');
  const s = String(Math.floor(ms / 1000) % 60).padStart(2, '0');
  return `${h}:${m}:${s},${String(ms % 1000).padStart(3, '0')}`;
};
const wrap = (t, n = 42) => {
  const words = t.split(' ');
  const lines = [''];
  for (const w of words) {
    if ((lines.at(-1) + ' ' + w).trim().length > n) lines.push(w);
    else lines[lines.length - 1] = (lines.at(-1) + ' ' + w).trim();
  }
  return lines.join('\n');
};
const srt = mod.VO.map((s, i) => `${i + 1}\n${ts(s.from)} --> ${ts(s.to)}\n${wrap(s.text)}\n`).join('\n');
fs.mkdirSync('exports', {recursive: true});
fs.writeFileSync('exports/CAPTIONS_MS.srt', srt);
fs.writeFileSync('qa/vo_cues.json', JSON.stringify(mod.VO.map((s) => ({...s, in: ts(s.from), out: ts(s.to), seconds: +((s.to - s.from) / FPS).toFixed(2), wps: +(s.text.split(' ').length / ((s.to - s.from) / FPS)).toFixed(2)})), null, 1));
console.log(`wrote exports/CAPTIONS_MS.srt (${mod.VO.length} cues)`);
