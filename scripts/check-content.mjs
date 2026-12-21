// Before every build: refuses to build when the content would break the page. A failed build leaves the live site on its last good version.
import fs from 'node:fs';

const read = f => JSON.parse(fs.readFileSync(`content/${f}.json`, 'utf8'));
const errors = [];
const need = (where, o, rules) => { for (const [k, max, optional] of rules) { const v = o[k];
  if (v === undefined || v === null || v === '') { if (!optional) errors.push(`${where}: "${k}" is empty`); continue; }
  if (max && typeof v === 'string' && v.length > max) errors.push(`${where}: "${k}" is ${v.length} characters, the most that fits is ${max}`); } };
const url = (where, v) => { if (v && !/^https?:\/\//.test(v)) errors.push(`${where}: "${v}" is not a full link`); };
const many = (name, list, min, max) => { if (!Array.isArray(list) || list.length < min) errors.push(`${name}: at least ${min} needed, found ${list?.length || 0}`); else if (list.length > max) errors.push(`${name}: at most ${max} fit, found ${list.length}`); };

const s = read('settings');
need('Contact details', s, [['company', 40], ['phone', 16], ['phoneDisplay', 20], ['whatsapp', 15], ['email', 60], ['address', 110], ['mapsSearch', 110], ['reviewLink']]);
if (s.phone && !/^\+\d{8,15}$/.test(s.phone)) errors.push('Contact details: phone must be + and digits');
if (s.whatsapp && !/^\d{8,15}$/.test(s.whatsapp)) errors.push('Contact details: WhatsApp must be digits only');
url('Contact details', s.reviewLink);
if (s.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email)) errors.push(`Contact details: "${s.email}" is not an email address`);
if (s.formKey && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s.formKey)) errors.push('Contact details: the contact form key is not a whole Web3Forms key');

const projects = read('projects'), updates = read('updates'), services = read('services');
many('Projects', projects, 3, 60); many('Construction updates', updates, 1, 40); many('Services', services, 3, 8);
const devs = new Set(projects.map(p => p.developer));
projects.forEach(p => { const w = `Project "${p.name || '?'}"`; need(w, p, [['name', 24], ['developer', 12], ['location', 36], ['type', 32], ['bedrooms', 10], ['area', 12, true], ['priceLabel', 24], ['status'], ['handover', 12], ['highlights', 90], ['image'], ['officialLink']]);
  if (!['Off-Plan', 'Ready'].includes(p.status)) errors.push(`${w}: status must be Off-Plan or Ready`); url(w, p.officialLink); });
updates.forEach(u => { const w = `Update "${u.project || '?'}"`; need(w, u, [['project', 28], ['developer', 12], ['location', 36], ['status'], ['stage', 14, true], ['handover', 24], ['text', 210], ['updated', 12, true], ['image'], ['officialLink']]);
  if (u.progress != null && !(u.progress >= 0 && u.progress <= 100)) errors.push(`${w}: progress must be 0 to 100`); url(w, u.officialLink); });
services.forEach(v => need(`Service "${v.title || '?'}"`, v, [['title', 24], ['category', 20], ['description', 130], ['badge', 14, true], ['image']]));
const dupes = projects.map(p => p.name).filter((n, i, a) => a.indexOf(n) !== i); if (dupes.length) errors.push('Two projects share the name ' + dupes.join(', '));

if (errors.length) { console.error('Content check failed, nothing was published:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`content check: ok (${projects.length} projects from ${devs.size} developers, ${updates.length} updates, ${services.length} services)`);
