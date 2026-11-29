// Render a list of frames as PNG stills from one bundle.
// Usage: node scripts/stills.mjs <outDir> <frame> [frame...]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const [outDir, ...frames] = process.argv.slice(2);
const BROWSER = process.env.REMOTION_BROWSER ?? '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const inputProps = {captions: process.env.CAPTIONS !== '0', audio: false};
const chromiumOptions = {gl: 'swangle'};
const composition = await selectComposition({serveUrl, id: 'InvisibleResistance', inputProps, browserExecutable: BROWSER, chromiumOptions});
for (const fr of frames.map(Number)) {
  const out = path.join(outDir, `f${String(fr).padStart(4, '0')}.png`);
  const t = Date.now();
  await renderStill({serveUrl, composition, frame: fr, output: out, inputProps, browserExecutable: BROWSER, chromiumOptions, scale: Number(process.env.SCALE ?? 1)});
  console.log(out, `${Date.now() - t}ms`);
}
