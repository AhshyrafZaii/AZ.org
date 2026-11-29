/**
 * Fonts are bundled locally from @fontsource (SIL OFL 1.1) — no network at
 * render time. Three families maximum: Space Grotesk, Inter, IBM Plex Mono.
 */
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import {continueRender, delayRender} from 'remotion';

const FACES = [
  '400 40px "Space Grotesk"', '500 40px "Space Grotesk"', '600 40px "Space Grotesk"', '700 40px "Space Grotesk"',
  '400 40px "Inter"', '500 40px "Inter"',
  '400 40px "IBM Plex Mono"', '500 40px "IBM Plex Mono"',
];

let started = false;
export const ensureFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const h = delayRender('Loading local fonts');
  Promise.all(FACES.map((f) => document.fonts.load(f, 'AaBb0123≈≠%')))
    .then(() => continueRender(h))
    .catch((e) => {
      console.error(e);
      continueRender(h);
    });
};
