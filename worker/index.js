// SAI Properties admin server (a Cloudflare Worker, free plan).
// It signs editors in, reads the website content from the GitHub repository and saves their changes there as one commit;
// the commit starts the usual website build. Secrets (GitHub key, passwords, session key) live only here, never in the website.
//
// Settings (wrangler.toml [vars] and secrets):
//   REPO            owner/name of the website repository
//   BRANCH          branch the website is built from (main)
//   ALLOW_ORIGIN    comma-separated origins of the admin page
//   GITHUB_TOKEN    secret: fine-grained token, this repository only: Contents read and write, Actions read
//   USERS           secret: JSON list of editors [{ email, name, salt, hash }] made by worker/add-user.mjs
//   SESSION_SECRET  secret: random text that signs sign-in sessions
//   AUTH            KV store (free): passwords changed in the admin (user:<email>) and recent failed sign-ins (fail:<email>)
import { validate, FIELDS, PHOTO_PATH, priceLabel } from '../src/content-rules.js';

const FILES = ['settings', 'projects', 'updates', 'services', 'awards'];
const HOURS = 12, MAX_PHOTO = 3 * 1024 * 1024;
const MAX_TRIES = 8, LOCK_MIN = 15; // wrong passwords before an email is locked, and for how long

/* ---------- small helpers ---------- */
const enc = new TextEncoder();
const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64url = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
class Fail extends Error { constructor(status, msg) { super(msg); this.status = status; } }

async function pbkdf2(password, saltB64) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: fromB64url(saltB64), iterations: 100000 }, key, 256);
  return b64url(bits);
}
async function hmac(secret, text) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
}
/* ---------- editors: the USERS secret, with passwords changed in the admin kept in KV ---------- */
const kvGet = async (env, k) => { try { return env.AUTH ? await env.AUTH.get(k, 'json') : null; } catch { return null; } };
const kvPut = async (env, k, v, ttl) => { try { if (env.AUTH) await env.AUTH.put(k, JSON.stringify(v), ttl ? { expirationTtl: ttl } : undefined); } catch { /* free write limit reached: skip */ } };
async function findUser(env, email) {
  email = String(email || '').trim().toLowerCase();
  const u = JSON.parse(env.USERS || '[]').find(x => x.email.toLowerCase() === email);
  if (!u) return null;
  const changed = await kvGet(env, 'user:' + email);
  return { ...u, email, ...(changed ? { salt: changed.salt, hash: changed.hash } : {}) };
}
// a session carries a stamp of the password; changing the password signs every other device out
const stamp = u => u.hash.slice(0, 10);
async function makeSession(env, user) {
  const body = b64url(enc.encode(JSON.stringify({ e: user.email, n: user.name, v: stamp(user), x: Date.now() + HOURS * 3600e3 })));
  return body + '.' + await hmac(env.SESSION_SECRET, body);
}
async function readSession(env, req) {
  const t = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
  const [body, sig] = t.split('.');
  if (!body || !sig || !same(sig, await hmac(env.SESSION_SECRET, body))) throw new Fail(401, 'Please sign in again.');
  const s = JSON.parse(new TextDecoder().decode(fromB64url(body)));
  if (s.x < Date.now()) throw new Fail(401, 'Your session ended. Please sign in again.');
  const u = await findUser(env, s.e);
  if (!u || s.v !== stamp(u)) throw new Fail(401, 'The password was changed. Please sign in again.');
  return u;
}

/* ---------- GitHub ---------- */
function github(env) {
  const base = `https://api.github.com/repos/${env.REPO}`;
  const call = async (method, path, body, accept = 'application/vnd.github+json') => {
    const r = await fetch(base + path, { method, headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: accept, 'User-Agent': 'sai-properties-admin', 'X-GitHub-Api-Version': '2022-11-28', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) throw new Fail(r.status === 409 || r.status === 422 ? 409 : 502, `GitHub answered ${r.status} for ${method} ${path.split('?')[0]}`);
    return accept.includes('raw') ? r.text() : r.json();
  };
  return {
    call,
    head: async () => (await call('GET', `/git/ref/heads/${env.BRANCH}`)).object.sha,
    lastContentCommit: async () => (await call('GET', `/commits?sha=${env.BRANCH}&path=content&per_page=1`))[0],
    file: (path, ref) => call('GET', `/contents/${path}?ref=${ref}`, null, 'application/vnd.github.raw+json'),
    tree: async commitSha => { const c = await call('GET', `/git/commits/${commitSha}`); const t = await call('GET', `/git/trees/${c.tree.sha}?recursive=1`); return { sha: c.tree.sha, entries: t.tree }; }
  };
}

// a version saved before a file existed (awards came later) takes that file from the fallback content
async function readContent(gh, ref, fallback) {
  const out = {};
  for (const f of FILES) {
    try { out[f] = JSON.parse(await gh.file(`content/${f}.json`, ref)); }
    catch (e) { if (fallback && fallback[f]) out[f] = fallback[f]; else throw e; }
  }
  return out;
}

// keeps only the fields the page uses, fills what the page derives
function clean(c) {
  const pick = (type, o) => {
    const x = { _id: String(o._id || '') };
    for (const [k] of FIELDS[type]) if (o[k] !== undefined && o[k] !== null && o[k] !== '') x[k] = typeof o[k] === 'string' ? o[k].trim() : o[k];
    if (type !== 'settings') { x.alt = String(o.alt || x.name || x.project || x.title || x.caption || '').trim().slice(0, 125); x.focus = /^\d{1,3}% \d{1,3}%$/.test(o.focus || '') ? o.focus : ''; }
    return x;
  };
  // keys in a fixed (alphabetical) order, like the files already in the repository: small, readable history
  const sorted = o => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a < b ? -1 : 1));
  const projects = c.projects.map(p => { const x = pick('project', p); return { ...sorted({ ...x, area: x.area || '' }), priceLabel: priceLabel(x.priceFrom || 0) }; });
  const updates = c.updates.map(u => { const x = pick('update', u); if (!Number.isFinite(u.progress)) delete x.progress; return sorted(x); });
  const services = c.services.map(s => sorted({ ...pick('service', s), badge: s.badge || '' }));
  const awards = (c.awards || []).map(a => sorted(pick('award', a)));
  return { settings: sorted(pick('settings', c.settings)), projects, updates, services, awards };
}

// one commit: the four content files, new photos, photos no longer used removed
async function commit(env, gh, content, photos, message, user, baseVersion) {
  const last = await gh.lastContentCommit();
  if (baseVersion && last && last.sha !== baseVersion) throw new Fail(409, 'Someone published other changes while you were editing. Reload to see them; your changes stay saved in this browser.');
  const head = await gh.head();
  const tree = await gh.tree(head);
  const used = new Set([...content.projects, ...content.updates, ...content.services, ...content.awards].map(x => x.image));
  const entries = FILES.map(f => ({ path: `content/${f}.json`, mode: '100644', type: 'blob', content: JSON.stringify(content[f], null, 2) + '\n' }));
  for (const p of photos) {
    if (!PHOTO_PATH.test(p.path) || !used.has(p.path)) continue;
    let sha = p.sha;
    if (!sha) {
      const bytes = atob(p.data);
      const webp = bytes.slice(0, 4) === 'RIFF' && bytes.slice(8, 12) === 'WEBP', jpeg = bytes.charCodeAt(0) === 0xff && bytes.charCodeAt(1) === 0xd8;
      if (bytes.length > MAX_PHOTO || !(p.path.endsWith('.webp') ? webp : jpeg)) throw new Fail(400, 'A photo is not a picture under 3 MB. Choose it again.');
      sha = (await gh.call('POST', '/git/blobs', { content: p.data, encoding: 'base64' })).sha;
    }
    entries.push({ path: 'public/' + p.path, mode: '100644', type: 'blob', sha });
  }
  const have = new Set(tree.entries.map(e => e.path));
  for (const x of used) if (!have.has('public/' + x) && !entries.some(e => e.path === 'public/' + x)) throw new Fail(400, `The photo ${x} was not uploaded. Choose it again.`);
  for (const e of tree.entries) if (e.type === 'blob' && e.path.startsWith('public/assets/img/cms/') && !used.has(e.path.slice(7))) entries.push({ path: e.path, mode: '100644', type: 'blob', sha: null });
  const newTree = await gh.call('POST', '/git/trees', { base_tree: tree.sha, tree: entries });
  const author = { name: `${user.name} (website admin)`, email: '41898282+github-actions[bot]@users.noreply.github.com', date: new Date().toISOString() };
  const c = await gh.call('POST', '/git/commits', { message, tree: newTree.sha, parents: [head], author });
  await gh.call('PATCH', `/git/refs/heads/${env.BRANCH}`, { sha: c.sha, force: false });
  return c.sha;
}

/* ---------- routes ---------- */
async function route(req, env, path) {
  const gh = github(env);
  const body = req.method === 'POST' ? await req.json().catch(() => { throw new Fail(400, 'Bad request'); }) : null;

  if (path === '/api/login' && req.method === 'POST') {
    const email = String(body.email || '').trim().toLowerCase().slice(0, 80);
    const tries = (await kvGet(env, 'fail:' + email)) || 0;
    if (tries >= MAX_TRIES) throw new Fail(429, `Too many wrong passwords. Wait ${LOCK_MIN} minutes and try again.`);
    const u = await findUser(env, email);
    const hash = await pbkdf2(String(body.password || ''), u ? u.salt : 'c2FsdA');
    if (!u || !same(hash, u.hash)) {
      await kvPut(env, 'fail:' + email, tries + 1, LOCK_MIN * 60);
      await new Promise(r => setTimeout(r, 800));
      throw new Fail(401, tries + 1 >= MAX_TRIES ? `Too many wrong passwords. Wait ${LOCK_MIN} minutes and try again.` : 'The email or password is not right.');
    }
    if (tries && env.AUTH) await env.AUTH.delete('fail:' + email).catch(() => {});
    return { token: await makeSession(env, u), name: u.name, email: u.email, hours: HOURS };
  }

  const user = await readSession(env, req);

  if (path === '/api/password' && req.method === 'POST') {
    if (!env.AUTH) throw new Fail(500, 'Changing the password is not set up on the admin server yet.');
    const now = String(body.current || ''), next = String(body.next || '');
    if (!same(await pbkdf2(now, user.salt), user.hash)) throw new Fail(400, 'The current password is not right.');
    if (next.length < 10) throw new Fail(400, 'The new password needs at least 10 characters.');
    if (next === now) throw new Fail(400, 'The new password must be different from the current one.');
    const salt = b64url(crypto.getRandomValues(new Uint8Array(16)));
    const fresh = { ...user, salt, hash: await pbkdf2(next, salt) };
    await env.AUTH.put('user:' + user.email, JSON.stringify({ salt, hash: fresh.hash, at: new Date().toISOString() }));
    return { token: await makeSession(env, fresh), name: user.name, email: user.email, hours: HOURS };
  }

  if (path === '/api/content' && req.method === 'GET') {
    const last = await gh.lastContentCommit();
    return { content: await readContent(gh, last ? last.sha : env.BRANCH), version: last ? last.sha : '', user: { email: user.email, name: user.name } };
  }
  if (path === '/api/publish' && req.method === 'POST') {
    const content = clean(body.content || {});
    const errors = validate(content);
    if (errors.length) throw new Fail(400, 'Fix these first: ' + errors.slice(0, 6).join('; '));
    const sha = await commit(env, gh, content, Array.isArray(body.photos) ? body.photos : [], `Website content: ${String(body.note || 'changes').slice(0, 80)}`, user, body.version);
    return { version: sha, content };
  }
  if (path === '/api/history' && req.method === 'GET') {
    const list = await gh.call('GET', `/commits?sha=${env.BRANCH}&path=content&per_page=30`);
    return { versions: list.map(c => ({ sha: c.sha, date: c.commit.author.date, by: c.commit.author.name.replace(/ \(website admin\)$/, ''), note: c.commit.message.split('\n')[0].replace(/^Website content: /, '') })) };
  }
  if (path === '/api/restore' && req.method === 'POST') {
    if (!/^[0-9a-f]{40}$/.test(body.sha || '')) throw new Fail(400, 'Pick a version from the list.');
    const old = await readContent(gh, body.sha, await readContent(gh, env.BRANCH));
    const oldTree = await gh.tree(body.sha);
    const photos = oldTree.entries.filter(e => e.path.startsWith('public/assets/img/cms/')).map(e => ({ path: e.path.slice(7), sha: e.sha }));
    const content = clean(old);
    // the editor's browser sends the date as it showed it (its own time zone); else Dubai time
    const when = String(body.label || '').replace(/[^\w ,:.-]/g, '').slice(0, 40) ||
      new Date((await gh.call('GET', `/git/commits/${body.sha}`)).author.date).toLocaleString('en-GB', { timeZone: 'Asia/Dubai', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const sha = await commit(env, gh, content, photos, `Website content: restored the version of ${when}`, user, body.version);
    return { version: sha, content };
  }
  if (path === '/api/status' && req.method === 'GET') {
    const runs = await gh.call('GET', `/actions/runs?branch=${env.BRANCH}&per_page=1`);
    const r = runs.workflow_runs[0];
    return r ? { sha: r.head_sha, status: r.status, conclusion: r.conclusion, started: r.created_at } : {};
  }
  throw new Fail(404, 'Not found');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), origin = req.headers.get('Origin') || '';
    const allowed = String(env.ALLOW_ORIGIN || '').split(',').map(s => s.trim()).includes(origin);
    const cors = allowed ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Max-Age': '600', Vary: 'Origin' } : {};
    if (req.method === 'OPTIONS') return new Response(null, { status: allowed ? 204 : 403, headers: cors });
    if (!allowed) return new Response('Forbidden', { status: 403 });
    try {
      const out = await route(req, env, url.pathname);
      return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...cors } });
    } catch (e) {
      const status = e instanceof Fail ? e.status : 500;
      return new Response(JSON.stringify({ error: e instanceof Fail ? e.message : 'Something went wrong on the admin server. Your changes stay saved in this browser.' }), { status, headers: { 'Content-Type': 'application/json', ...cors } });
    }
  }
};
