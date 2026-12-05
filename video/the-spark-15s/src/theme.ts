import {continueRender, delayRender, staticFile} from 'remotion';

export const FPS = 60;
// Timeline is designed in 'units'; S stretches holds/pacing while springs keep real-time snap.
export const S = 2;
export const DURATION = 900 * S; // 30s
export const BEAT = 30; // units: one unit-beat = S beats at 120 BPM

// THE SPARK site tokens (app.css)
export const C = {
  night: '#071622', deep: '#103d66', cobalt: '#087fb7', cream: '#f9e6bb', paper: '#fbf6ea',
  gold: '#ffba48', flame: '#ea8023', teal: '#3999aa', ink: '#0b1a26', line: '#e7dcc6', wa: '#25D366',
};
// MIRI brand book tokens (credit only)
export const M = {ink: '#242A30', ivory: '#F4F4F4', muted: '#A9A4AD', fuchsia: '#EC0B8C'};

export const F = {spark: 'Nostela', body: 'Sprinter', label: 'Pompei'};

const fonts: [string, string][] = [
  ['Nostela', 'Nostela-VF.woff2'], ['Sprinter', 'Sprinter-VF.woff2'], ['Pompei', 'PompeiNarrow-VF.woff2'],
];
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(fonts.map(([fam, file]) => new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight: '100 800'})
    .load().then((f) => (document.fonts as any).add(f))))
    .then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}
