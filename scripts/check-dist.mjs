// After the build: every picture, video and file the page or its content points to must be in dist and must not be empty.
import fs from 'node:fs';

const html = fs.readFileSync('dist/index.html', 'utf8');
const content = ['projects', 'updates', 'services'].flatMap(f => JSON.parse(fs.readFileSync(`content/${f}.json`, 'utf8')).map(x => x.image));
const script = fs.readdirSync('dist/assets').filter(f => f.endsWith('.js')).map(f => fs.readFileSync(`dist/assets/${f}`, 'utf8')).join('\n');
const refs = new Set([...content,
  ...[...html.matchAll(/(?:src|href|poster|srcset|srcSet|data-src|content)="((?:\.\/)?assets\/[^"?#\s]+)/g)].map(m => m[1]),
  ...[...script.matchAll(/["'`](assets\/img\/[^"'`$?\s]+\.(?:webp|jpe?g|png|svg))/g)].map(m => m[1])]);
const missing = [...refs].map(r => r.replace(/^\.\//, '')).filter(r => { const f = `dist/${r}`; return !fs.existsSync(f) || fs.statSync(f).size === 0; });
if (!fs.existsSync('dist/assets/img/fallback.webp')) missing.push('assets/img/fallback.webp');
if (missing.length) { console.error('Build check failed, nothing was published. Missing or empty files:\n- ' + missing.join('\n- ')); process.exit(1); }
console.log(`build check: ok (${refs.size} files the page uses are all there)`);
