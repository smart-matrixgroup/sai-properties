// Before every build: takes the published content from the admin panel (Sanity) and writes content/*.json.
// Without a Sanity project id it keeps the JSON files in the repository as they are.
import fs from 'node:fs';
import { projectId, dataset } from '../studio/studio.env.js';
import { CONTENT_QUERY, shapeContent } from '../src/content-shape.js';

if (!projectId || projectId === 'REPLACE_ME') { console.log('content: no Sanity project yet, using content/*.json'); process.exit(0); }


const url = `https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}?perspective=published&query=${encodeURIComponent(CONTENT_QUERY)}`;
const res = await fetch(url);
if (!res.ok) throw new Error(`content: Sanity answered ${res.status}; the live site keeps its last version`);
const { result: c } = await res.json();

// Every photograph is downloaded into the site itself (public/assets/img/cms), so visitors never load anything from Sanity.
// A photograph that cannot be downloaded, or is not a real WebP picture, stops the build: the live site then keeps its last good version.
const DIR = 'public/assets/img/cms', keep = new Set();
fs.mkdirSync(DIR, { recursive: true });
const wait = ms => new Promise(r => setTimeout(r, ms));
async function download(src, file) {
  for (let attempt = 1; ; attempt++) {
    try {
      const r = await fetch(src, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error('status ' + r.status);
      const b = Buffer.from(await r.arrayBuffer());
      if (b.length < 1000 || b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') throw new Error('not a WebP picture');
      fs.writeFileSync(file, b); return;
    } catch (e) { if (attempt === 3) throw new Error(`content: photo ${src} could not be downloaded (${e.message}); nothing was published`); await wait(2000 * attempt); }
  }
}
const jobs = [];
const pic = (u, w = 1600) => {
  if (!u) return '';
  const name = `${u.split('/').pop().replace(/\.\w+$/, '')}-${w}.webp`, file = `${DIR}/${name}`;
  keep.add(name);
  if (!fs.existsSync(file)) jobs.push(() => download(`${u}?w=${w}&fit=max&fm=webp&q=80`, file));
  return `assets/img/cms/${name}`;
};
const out = shapeContent(c, pic);
// four downloads at a time
for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(j => j()));
for (const f of fs.readdirSync(DIR)) if (!keep.has(f)) fs.rmSync(`${DIR}/${f}`);
for (const [k, v] of Object.entries(out)) fs.writeFileSync(`content/${k}.json`, JSON.stringify(v, null, 2) + '\n');
console.log(`content: ${out.projects.length} projects, ${out.updates.length} updates, ${out.services.length} services from Sanity, ${jobs.length} new photos downloaded, ${keep.size} in use`);
