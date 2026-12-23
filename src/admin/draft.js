// Unpublished changes are kept in this browser (IndexedDB) until they are published, so a closed tab loses nothing.
const open = () => new Promise((ok, no) => { const r = indexedDB.open('sm-admin', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async (mode, fn) => { const db = await open(); return new Promise((ok, no) => { const t = db.transaction('kv', mode); const r = fn(t.objectStore('kv')); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }); };
export const loadDraft = () => tx('readonly', s => s.get('draft')).catch(() => null);
export const saveDraft = d => tx('readwrite', s => s.put(d, 'draft')).catch(() => {});
export const clearDraft = () => tx('readwrite', s => s.delete('draft')).catch(() => {});
