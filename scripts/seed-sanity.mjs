// One-time: turns content/*.json into studio/seed.ndjson for `sanity dataset import`, with the original photographs attached.
import fs from 'node:fs';
import path from 'node:path';

const read = f => JSON.parse(fs.readFileSync(`content/${f}.json`, 'utf8'));
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const rank = i => `0|${(100000 + i * 4000).toString(36).padStart(6, '0')}:`;
// the untouched originals sit in the old static site; the published folder has lighter copies
const photo = (p, alt) => { const orig = path.resolve('..', p), pub = path.resolve('public', p), f = fs.existsSync(orig) ? orig : pub;
  if (!fs.existsSync(f)) throw new Error('missing photo ' + p);
  return { _type: 'image', _sanityAsset: 'image@file:///' + f.replace(/\\/g, '/'), alt }; };

const developers = [['Azizi', 'https://www.azizidevelopments.com/'], ['Danube', 'https://danubeproperties.com/'], ['Object 1', 'https://object-1.com/']];
const dev = name => { if (!developers.some(d => d[0] === name)) throw new Error('unknown developer ' + name); return { _type: 'reference', _ref: 'developer-' + slug(name) }; };
const s = read('settings');
const docs = [
  { _id: 'settings', _type: 'settings', ...s },
  ...developers.map(([name, website]) => ({ _id: 'developer-' + slug(name), _type: 'developer', name, website })),
  ...read('projects').map((p, i) => ({ _id: 'project-' + slug(p.name), _type: 'project', orderRank: rank(i), name: p.name, developer: dev(p.developer), location: p.location, type: p.type, bedrooms: p.bedrooms, ...(p.area ? { area: p.area } : {}), priceFrom: p.priceFrom, status: p.status, handover: p.handover, highlights: p.highlights, image: photo(p.image, p.name), officialLink: p.officialLink })),
  ...read('updates').map((u, i) => ({ _id: 'update-' + slug(u.project), _type: 'update', orderRank: rank(i), project: u.project, developer: dev(u.developer), location: u.location, status: u.status, ...(u.progress == null ? {} : { progress: u.progress }), ...(u.stage ? { stage: u.stage } : {}), handover: u.handover, text: u.text, ...(u.updated ? { updated: u.updated } : {}), officialLink: u.officialLink, image: photo(u.image, u.project) })),
  ...read('services').map((v, i) => ({ _id: 'service-' + slug(v.title), _type: 'service', orderRank: rank(i), title: v.title, category: v.category, description: v.description, ...(v.badge ? { badge: v.badge } : {}), image: photo(v.image, v.title) }))
];
const ids = docs.map(d => d._id); if (new Set(ids).size !== ids.length) throw new Error('two documents share an id');
fs.writeFileSync('studio/seed.ndjson', docs.map(d => JSON.stringify(d)).join('\n') + '\n');
console.log(`seed.ndjson: ${docs.length} documents, ${new Set(docs.flatMap(d => d.image ? [d.image._sanityAsset] : [])).size} photos`);
