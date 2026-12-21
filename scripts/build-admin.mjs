// Builds the admin panel (Sanity Studio) into dist/SM-ADMIN, so it opens at <site>/SM-ADMIN.
// GitHub Pages knows only real files, so 404.html sends any deeper admin address back here with ?p=, and the panel restores it.
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const BASE = '/sai-properties/SM-ADMIN', OUT = 'dist/SM-ADMIN';
if (!fs.existsSync('dist/index.html')) throw new Error('build the site first (npm run build)');
execSync(`npx sanity build ../${OUT} -y --no-auto-updates`, { cwd: 'studio', stdio: 'inherit', env: { ...process.env, SANITY_STUDIO_BASE_PATH: BASE } });
const f = `${OUT}/index.html`;
let html = fs.readFileSync(f, 'utf8');
if (!html.includes(BASE)) throw new Error('admin panel: the build does not use ' + BASE);
const restore = `<meta name="robots" content="noindex, nofollow"><script>(function(){var p=new URLSearchParams(location.search).get('p');if(p&&p.charAt(0)==='/')history.replaceState(null,'','${BASE}'+p);})();</script>`;
html = html.replace('<head>', () => '<head>' + restore);
fs.writeFileSync(f, html);
console.log('admin panel: built into ' + OUT);
