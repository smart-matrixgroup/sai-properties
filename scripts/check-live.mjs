// After publishing, and once a day: opens the live page like a visitor would and checks that every picture and file it uses answers.
// node scripts/check-live.mjs https://smart-matrixgroup.github.io/sai-properties/
const site = process.argv[2];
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
for (const list = [...files]; list.length;) await Promise.all(list.splice(0, 6).map(async f => { const r = await get(new URL(f, site).href); if (!r.ok) bad.push(`${f} (${r.status})`); }));
if (bad.length) { console.error(`Live check failed: ${bad.length} of ${files.size} files do not load:\n- ` + bad.join('\n- ')); process.exit(1); }
console.log(`live check: ok, all ${files.size} files load`);
