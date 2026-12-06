// usage: node scripts/stills.mjs outDir frame1,frame2,...  — bundle once, render review stills
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const [, , outDir, list] = process.argv;
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: process.env.COMP || 'SparkPromo', browserExecutable});
fs.mkdirSync(outDir, {recursive: true});
for (const fr of list.split(',').map(Number)) {
  await renderStill({serveUrl, composition, frame: fr, output: `${outDir}/f${String(fr).padStart(3, '0')}.jpg`, imageFormat: 'jpeg', jpegQuality: 85, browserExecutable});
  process.stdout.write(fr + ' ');
}
console.log('done');
