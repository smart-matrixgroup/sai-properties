// After the build: every picture, video and file the page or its content points to must be in dist and must not be empty.
import fs from 'node:fs';
import { SITE_URL } from '../site-url.mjs';

const html = fs.readFileSync('dist/index.html', 'utf8');
const content = ['projects', 'updates', 'services', 'awards'].flatMap(f => JSON.parse(fs.readFileSync(`content/${f}.json`, 'utf8')).flatMap(x => [x.image, x.video].filter(Boolean)));
const script = fs.readdirSync('dist/assets').filter(f => f.endsWith('.js')).map(f => fs.readFileSync(`dist/assets/${f}`, 'utf8')).join('\n');
const refs = new Set([...content,
  ...[...html.matchAll(/(?:src|href|poster|srcset|srcSet|data-src|content)="((?:\.\/)?assets\/[^"?#\s]+)/g)].map(m => m[1]),
  ...[...script.matchAll(/["'`](assets\/img\/[^"'`$?\s]+\.(?:webp|jpe?g|png|svg))/g)].map(m => m[1])]);
const missing = [...refs].map(r => r.replace(/^\.\//, '')).filter(r => { const f = `dist/${r}`; return !fs.existsSync(f) || fs.statSync(f).size === 0; });
// link previews (WhatsApp, Facebook): og:image must be an absolute https address of a file in dist, a JPG under 300 KB
const og = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] || '';
const ogFile = og.startsWith(SITE_URL) ? 'dist/' + og.slice(SITE_URL.length) : '';
if (!ogFile || !fs.existsSync(ogFile) || fs.statSync(ogFile).size > 300 * 1024) missing.push(`og:image ${og || '(none)'} must be under ${SITE_URL}, in dist and under 300 KB`);
if (!fs.existsSync('dist/assets/img/fallback.webp')) missing.push('assets/img/fallback.webp');
if (missing.length) { console.error('Build check failed, nothing was published. Missing or empty files:\n- ' + missing.join('\n- ')); process.exit(1); }
console.log(`build check: ok (${refs.size} files the page uses are all there)`);
