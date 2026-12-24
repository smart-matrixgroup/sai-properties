// After publishing, and once a day: opens the live page like a visitor would and checks that every picture and file it uses answers.
// node scripts/check-live.mjs   (the address comes from site-url.mjs; another one can be given as the first argument)
import { SITE_URL } from '../site-url.mjs';
const site = process.argv[2] || SITE_URL;
if (!site) throw new Error('give the live address');
const wait = ms => new Promise(r => setTimeout(r, ms));
const get = async (url, tries = 4) => { for (let i = 1; ; i++) { try { const r = await fetch(url, { signal: AbortSignal.timeout(30000) }); if (r.ok) return r; if (i >= tries) return r; } catch (e) { if (i >= tries) return { ok: false, status: e.message }; } await wait(5000 * i); } };

const page = await get(site + '?check=' + Date.now());
if (!page.ok) { console.error(`The live page does not open (${page.status})`); process.exit(1); }
const html = await page.text();
if (!html.includes('<h1')) { console.error('The live page opened without its text'); process.exit(1); }
const files = new Set([...html.matchAll(/(?:src|href|poster|srcset|srcSet|data-src)="((?:\.\/)?assets\/[^"?#\s]+)/g)].map(m => m[1].replace(/^\.\//, '')));
for (const m of html.matchAll(/src="(\.?\/?assets\/index-[^"]+\.js)"/g)) { const js = await (await get(new URL(m[1], site).href)).text();
  for (const x of js.matchAll(/["'`](assets\/img\/[^"'`$?\s]+\.(?:webp|jpe?g|png|svg))/g)) files.add(x[1]); }
const bad = [];
// the link-preview image WhatsApp fetches must answer straight away (no redirect) as an image
const og = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
if (!og?.startsWith('https://')) bad.push(`og:image is missing or not https (${og})`);
else { const r = await fetch(og, { redirect: 'manual' }); if (r.status !== 200 || !/^image\//.test(r.headers.get('content-type') || '')) bad.push(`og:image ${og} (${r.status} ${r.headers.get('content-type')})`); }
for (const list = [...files]; list.length;) await Promise.all(list.splice(0, 6).map(async f => { const r = await get(new URL(f, site).href); if (!r.ok) bad.push(`${f} (${r.status})`); }));
if (bad.length) { console.error(`Live check failed: ${bad.length} of ${files.size} files do not load:\n- ` + bad.join('\n- ')); process.exit(1); }
console.log(`live check: ok, all ${files.size} files load`);
