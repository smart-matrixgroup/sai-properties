// Before every build: takes the published content from the admin panel (Sanity) and writes content/*.json.
// Without a Sanity project id it keeps the JSON files in the repository as they are.
import fs from 'node:fs';
import { projectId, dataset } from '../studio/studio.env.js';

if (!projectId || projectId === 'REPLACE_ME') { console.log('content: no Sanity project yet, using content/*.json'); process.exit(0); }

const query = `{
  "settings": *[_type == "settings" && _id == "settings"][0]{company, phone, phoneDisplay, whatsapp, email, formEmail, address, mapsSearch, reviewLink},
  "projects": *[_type == "project" && !(_id in path("drafts.**"))] | order(orderRank){name, "developer": developer->name, location, type, bedrooms, area, priceFrom, status, handover, highlights, officialLink, "image": image.asset->url, "alt": image.alt, "focus": image.hotspot},
  "updates": *[_type == "update" && !(_id in path("drafts.**"))] | order(orderRank){project, "developer": developer->name, location, progress, status, stage, handover, text, updated, officialLink, "image": image.asset->url, "alt": image.alt, "focus": image.hotspot},
  "services": *[_type == "service" && !(_id in path("drafts.**"))] | order(orderRank){title, category, description, badge, "image": image.asset->url, "alt": image.alt, "focus": image.hotspot}
}`;
const url = `https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}?query=${encodeURIComponent(query)}`;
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
const focus = h => h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : '';
const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined));
const out = {
  settings: clean(c.settings || {}),
  projects: c.projects.map(p => clean({ ...p, area: p.area || '', priceLabel: p.priceFrom > 0 ? `From AED ${p.priceFrom.toLocaleString('en-US')}` : 'Price on request', image: pic(p.image, 1200), focus: focus(p.focus) })),
  updates: c.updates.map(u => clean({ ...u, progress: u.progress ?? null, image: pic(u.image, 1400), focus: focus(u.focus) })),
  services: c.services.map(s => clean({ ...s, badge: s.badge || '', image: pic(s.image, 1920), focus: focus(s.focus) }))
};
// four downloads at a time
for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(j => j()));
for (const f of fs.readdirSync(DIR)) if (!keep.has(f)) fs.rmSync(`${DIR}/${f}`);
for (const [k, v] of Object.entries(out)) fs.writeFileSync(`content/${k}.json`, JSON.stringify(v, null, 2) + '\n');
console.log(`content: ${out.projects.length} projects, ${out.updates.length} updates, ${out.services.length} services from Sanity, ${jobs.length} new photos downloaded, ${keep.size} in use`);
