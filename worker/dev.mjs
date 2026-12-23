// Local test of the admin server: node worker/dev.mjs  → http://localhost:8787
// Saves to the admin-test branch of the repository (never main, so the live site is not rebuilt).
// Uses the GitHub sign-in of the gh tool on this computer and one local test editor (local@test / local-test-password).
import http from 'node:http';
import { execSync } from 'node:child_process';
import { webcrypto as crypto } from 'node:crypto';
import worker from './index.js';

const b64url = b => Buffer.from(b).toString('base64url');
const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey('raw', new TextEncoder().encode('local-test-password'), 'PBKDF2', false, ['deriveBits']);
const hash = b64url(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, key, 256));
const env = {
  REPO: 'smart-matrixgroup/sai-properties', BRANCH: process.env.BRANCH || 'admin-test',
  ALLOW_ORIGIN: 'http://localhost:8796,http://127.0.0.1:8796',
  GITHUB_TOKEN: execSync('gh auth token', { encoding: 'utf8' }).trim(),
  USERS: JSON.stringify([{ email: 'local@test', name: 'Local test', salt: b64url(salt), hash }]),
  SESSION_SECRET: b64url(crypto.getRandomValues(new Uint8Array(32))),
  AUTH: memoryKV() // stands in for the Cloudflare KV store; forgets everything when this server stops
};
function memoryKV() {
  const m = new Map();
  const live = k => { const e = m.get(k); if (e && e.until && e.until < Date.now()) { m.delete(k); return null; } return e; };
  return {
    get: async (k, type) => { const e = live(k); return e ? (type === 'json' ? JSON.parse(e.v) : e.v) : null; },
    put: async (k, v, o) => { m.set(k, { v, until: o?.expirationTtl ? Date.now() + o.expirationTtl * 1000 : 0 }); },
    delete: async k => { m.delete(k); }
  };
}
if (env.BRANCH === 'main') throw new Error('the local server never writes to main');
http.createServer(async (req, res) => {
  const chunks = []; for await (const c of req) chunks.push(c);
  const r = new Request('http://localhost:8787' + req.url, { method: req.method, headers: req.headers, body: chunks.length ? Buffer.concat(chunks) : undefined });
  const out = await worker.fetch(r, env);
  res.writeHead(out.status, Object.fromEntries(out.headers)); res.end(Buffer.from(await out.arrayBuffer()));
}).listen(8787, () => console.log('admin server (local) on http://localhost:8787, branch ' + env.BRANCH));
