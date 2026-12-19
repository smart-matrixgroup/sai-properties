// Writes the full page text into dist/index.html, so search engines and link previews can read it without running scripts.
import fs from 'node:fs';
import { render } from '../dist-ssr/entry-server.js';

const file = 'dist/index.html', slot = '<div id="root"></div>';
const page = fs.readFileSync(file, 'utf8');
if (page.split(slot).length !== 2) throw new Error('prerender: the root element was not found once in ' + file);
const html = render();
if (!html.includes('<h1')) throw new Error('prerender: the page came out without its h1');
fs.writeFileSync(file, page.replace(slot, () => `<div id="root">${html}</div>`));
fs.rmSync('dist-ssr', { recursive: true, force: true });
console.log(`prerendered ${(html.length / 1024).toFixed(0)} kB into ${file}`);
