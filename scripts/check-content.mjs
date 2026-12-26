// Before every build: refuses to build when the content would break the page. A failed build leaves the live site on its last good version.
// The rules live in src/content-rules.js, shared with the admin panel and its server.
import fs from 'node:fs';
import { validate } from '../src/content-rules.js';

const read = f => JSON.parse(fs.readFileSync(`content/${f}.json`, 'utf8'));
const c = { settings: read('settings'), projects: read('projects'), updates: read('updates'), services: read('services'), awards: read('awards') };
const errors = validate(c);
// every photo the content names must be in the site
for (const x of [...c.projects, ...c.updates, ...c.services, ...c.awards]) if (x.image && !fs.existsSync('public/' + x.image)) errors.push(`Photo ${x.image} is missing`);
for (const a of c.awards) if (a.video && !fs.existsSync('public/' + a.video)) errors.push(`Film ${a.video} is missing`);
if (errors.length) { console.error('Content check failed, nothing was published:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`content check: ok (${c.projects.length} projects from ${new Set(c.projects.map(p => p.developer)).size} developers, ${c.updates.length} updates, ${c.services.length} services, ${c.awards.length} award photos and films)`);
