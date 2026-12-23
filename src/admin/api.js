// Talks to the admin server (worker/). Locally: the test server on port 8787 (node worker/dev.mjs).
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
export const API = LOCAL ? 'http://localhost:8787' : 'https://sai-properties-admin.matrixgroup-smart.workers.dev';
const KEY = 'sm-admin-session';

export const session = {
  get: () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } },
  set: s => localStorage.setItem(KEY, JSON.stringify(s)),
  clear: () => localStorage.removeItem(KEY)
};

export class SignedOut extends Error {}

export async function call(path, body) {
  const s = session.get();
  let r;
  try {
    r = await fetch(API + path, {
      method: body ? 'POST' : 'GET',
      headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(s ? { Authorization: 'Bearer ' + s.token } : {}) },
      body: body ? JSON.stringify(body) : undefined
    });
  } catch { throw new Error('The admin server cannot be reached. Check the internet connection; your changes stay saved in this browser.'); }
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && path !== '/api/login') { session.clear(); throw new SignedOut(d.error || 'Please sign in again.'); }
  if (!r.ok) throw Object.assign(new Error(d.error || 'The admin server answered ' + r.status), { status: r.status });
  return d;
}
