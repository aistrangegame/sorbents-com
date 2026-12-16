// node build.mjs   (run from this folder; needs esbuild on npx)
// 1. bundles src/engine.js with the vendored three.js into itm-engine.js (only what the engine imports)
// 2. writes embed.html: the section between the ITM marks in index.html
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const banner = '/*! Inside the mat engine. Includes three.js r187, MIT, Copyright 2010-2026 three.js authors. See CREDITS.md and vendor/LICENSE-three.txt */';
execFileSync('npx', ['--yes', 'esbuild@0.28.2', 'src/engine.js', '--bundle', '--format=esm', '--minify', '--target=es2020', '--legal-comments=none', `--banner:js=${banner}`, '--outfile=itm-engine.js'], { stdio: 'inherit' });
const html = readFileSync('index.html', 'utf8');
const frag = html.slice(html.indexOf('<!-- ITM:START'), html.indexOf('<!-- ITM:END -->') + 16);
writeFileSync('embed.html', '<link rel="stylesheet" href="itm.css">\n' + frag + '\n');
console.log('embed.html', frag.length, 'bytes');
