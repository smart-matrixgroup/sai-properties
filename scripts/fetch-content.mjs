// Before every build: takes the published content from the admin panel (Sanity) and writes content/*.json.
// Without a Sanity project id it keeps the JSON files in the repository as they are.
import fs from 'node:fs';
import { projectId, dataset } from '../studio/studio.env.js';

if (!projectId || projectId === 'REPLACE_ME') { console.log('content: no Sanity project yet, using content/*.json'); process.exit(0); }

const query = `{
  "settings": *[_type == "settings" && _id == "settings"][0]{company, phone, phoneDisplay, whatsapp, email, address, mapsSearch, reviewLink},
  "projects": *[_type == "project" && !(_id in path("drafts.**"))] | order(orderRank){name, "developer": developer->name, location, type, bedrooms, area, priceFrom, status, handover, highlights, officialLink, "image": image.asset->url, "alt": image.alt, "focus": image.hotspot},
  "updates": *[_type == "update" && !(_id in path("drafts.**"))] | order(orderRank){project, "developer": developer->name, location, progress, status, stage, handover, text, updated, officialLink, "image": image.asset->url, "alt": image.alt, "focus": image.hotspot},
  "services": *[_type == "service" && !(_id in path("drafts.**"))] | order(orderRank){title, category, description, badge, "image": image.asset->url, "alt": image.alt, "focus": image.hotspot}
}`;
const url = `https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}?query=${encodeURIComponent(query)}`;
const res = await fetch(url);
if (!res.ok) throw new Error(`content: Sanity answered ${res.status}; the live site keeps its last version`);
const { result: c } = await res.json();

// pictures come from Sanity's image service at the size the page needs, in a modern format
const pic = (u, w = 1600) => u ? `${u}?w=${w}&fit=max&auto=format&q=78` : '';
const focus = h => h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : '';
const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined));
const out = {
  settings: clean(c.settings || {}),
  projects: c.projects.map(p => clean({ ...p, area: p.area || '', priceLabel: p.priceFrom > 0 ? `From AED ${p.priceFrom.toLocaleString('en-US')}` : 'Price on request', image: pic(p.image), focus: focus(p.focus) })),
  updates: c.updates.map(u => clean({ ...u, progress: u.progress ?? null, image: pic(u.image), focus: focus(u.focus) })),
  services: c.services.map(s => clean({ ...s, badge: s.badge || '', image: pic(s.image, 1920), focus: focus(s.focus) }))
};
for (const [k, v] of Object.entries(out)) fs.writeFileSync(`content/${k}.json`, JSON.stringify(v, null, 2) + '\n');
console.log(`content: ${out.projects.length} projects, ${out.updates.length} updates, ${out.services.length} services from Sanity`);
