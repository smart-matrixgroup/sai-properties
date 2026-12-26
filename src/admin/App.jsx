import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { FIELDS, COUNTS, AWARD_HEAD, checkField, validate, priceLabel } from '../content-rules.js';
import { call, session, SignedOut } from './api.js';
import { makePhoto, dataToUrl } from './photos.js';
import { loadDraft, saveDraft, clearDraft } from './draft.js';

const LISTS = { project: 'projects', update: 'updates', service: 'services', award: 'awards' };
const TABS = [['project', 'Projects'], ['update', 'Updates'], ['service', 'Services'], ['award', 'Awards'], ['settings', 'Contact'], ['history', 'History']];
// the Contact tab shows every setting but the Awards heading and text, which sit at the top of the Awards tab
const CONTACT_FIELDS = FIELDS.settings.filter(f => !AWARD_HEAD.includes(f[0]));
const HEAD_FIELDS = FIELDS.settings.filter(f => AWARD_HEAD.includes(f[0]));
const TITLE = { project: p => p.name, update: u => u.project, service: s => s.title, award: a => a.caption };
const SUB = { project: p => [p.developer, p.location].filter(Boolean).join(' · '), update: u => [u.developer, u.progress != null ? u.progress + '% built' : 'Site video'].filter(Boolean).join(' · '), service: s => s.category, award: a => a.video ? 'Film' : 'Photo' };
const rid = () => Math.random().toString(36).slice(2, 10);
const BLANK = {
  project: d => ({ _id: 'project-' + rid(), name: '', developer: d, location: '', type: 'Apartment', bedrooms: '', area: '', priceFrom: 0, status: 'Off-Plan', handover: '', highlights: '', officialLink: '', image: '', focus: '' }),
  update: d => ({ _id: 'update-' + rid(), project: '', developer: d, location: '', status: 'Under Construction', handover: '', text: '', officialLink: '', image: '', focus: '' }),
  service: () => ({ _id: 'service-' + rid(), title: '', category: '', description: '', badge: '', image: '', focus: '' }),
  award: () => ({ _id: 'award-' + rid(), caption: '', image: '', alt: '', focus: '' })
};
const clone = o => JSON.parse(JSON.stringify(o));
const when = iso => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

/* ---------------- sign in ---------------- */
function Login({ onIn, note }) {
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [busy, setBusy] = useState(false), [err, setErr] = useState(note || '');
  const submit = async e => {
    e.preventDefault(); setBusy(true); setErr('');
    try { const d = await call('/api/login', { email, password }); session.set({ token: d.token, name: d.name, email: d.email }); onIn(); }
    catch (x) { setErr(x.message); } finally { setBusy(false); }
  };
  return (
    <main className="login">
      <form className="login__card" onSubmit={submit}>
        <img src="../assets/img/logo-emblem.webp" alt="" className="login__logo" />
        <h1>SAI Properties</h1>
        <p className="login__sub">Website admin</p>
        <label>Email<input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn btn--main" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </main>
  );
}

/* ---------------- account: who is signed in, change password, sign out ---------------- */
function Account({ onClose, onSignOut, guard }) {
  const me = session.get() || {};
  const [current, setCurrent] = useState(''), [next, setNext] = useState(''), [again, setAgain] = useState('');
  const [busy, setBusy] = useState(false), [err, setErr] = useState(''), [done, setDone] = useState(false);
  useEffect(() => { const k = e => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [onClose]);
  const submit = async e => {
    e.preventDefault(); setErr(''); setDone(false);
    if (next.length < 10) return setErr('The new password needs at least 10 characters.');
    if (next !== again) return setErr('The two new passwords are not the same.');
    setBusy(true);
    try {
      const d = await guard(() => call('/api/password', { current, next }));
      if (d) { session.set({ ...me, token: d.token }); setCurrent(''); setNext(''); setAgain(''); setDone(true); }
    } catch (x) { setErr(x.message); } finally { setBusy(false); }
  };
  return (
    <div className="modal" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <section className="modal__card" role="dialog" aria-modal="true" aria-labelledby="acc-h">
        <div className="modal__head"><h2 id="acc-h">Account</h2><button className="bar__x" onClick={onClose} aria-label="Close">×</button></div>
        <p className="modal__who"><b>{me.name}</b>{me.email && <span>{me.email}</span>}</p>
        <form className="modal__form" onSubmit={submit}>
          <h3>Change password</h3>
          <input type="email" autoComplete="username" value={me.email || ''} readOnly hidden />
          <label>Current password<input type="password" autoComplete="current-password" value={current} onChange={e => setCurrent(e.target.value)} required /></label>
          <label>New password<input type="password" autoComplete="new-password" minLength={10} value={next} onChange={e => setNext(e.target.value)} required /></label>
          <label>New password again<input type="password" autoComplete="new-password" value={again} onChange={e => setAgain(e.target.value)} required /></label>
          <p className="hint">At least 10 characters. After the change, other computers and phones are signed out.</p>
          {err && <p className="err" role="alert">{err}</p>}
          {done && <p className="ok" role="status">Password changed. Use the new password next time you sign in.</p>}
          <button className="btn btn--main" disabled={busy}>{busy ? 'Saving…' : 'Change password'}</button>
        </form>
        <div className="modal__end"><button className="btn btn--line" onClick={onSignOut}>Sign out</button></div>
      </section>
    </div>);
}

/* ---------------- one field ---------------- */
function Field({ f, value, onChange, devs, photoUrl, onPhoto, focus, onFocus }) {
  const [key, label, kind, max, optional, help] = f;
  const msg = checkField(f, value);
  const [busy, setBusy] = useState(false), [perr, setPerr] = useState('');
  const id = 'f-' + key;
  let input;
  if (kind === 'textarea') input = <textarea id={id} rows={4} maxLength={max} value={value || ''} onChange={e => onChange(e.target.value)} />;
  else if (kind === 'video') input = <select id={id} value={value || ''} onChange={e => onChange(e.target.value || undefined)}><option value="">No film (a photo)</option>{Object.entries(max).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>;
  else if (kind === 'select') input = <select id={id} value={value || ''} onChange={e => onChange(e.target.value)}>{max.map(o => <option key={o}>{o}</option>)}</select>;
  else if (kind === 'number' || kind === 'percent') input = <input id={id} type="number" inputMode="numeric" min="0" max={kind === 'percent' ? 100 : undefined} value={value ?? ''} onChange={e => onChange(e.target.value === '' ? (kind === 'percent' ? undefined : 0) : Number(e.target.value))} />;
  else if (kind === 'developer') input = (
    <select id={id} value={value || ''} onChange={e => { let v = e.target.value; if (v === '+') { v = (prompt('Name of the new developer (up to 12 letters), e.g. "Emaar"') || '').trim().slice(0, 12); if (!v) return; } onChange(v); }}>
      {[...new Set([...devs, value].filter(Boolean))].map(d => <option key={d}>{d}</option>)}
      <option value="+">+ New developer…</option>
    </select>);
  else if (kind === 'image') {
    const pick = async e => { const file = e.target.files[0]; e.target.value = ''; if (!file) return; setBusy(true); setPerr(''); try { await onPhoto(file, max); } catch (x) { setPerr(x.message); } finally { setBusy(false); } };
    const setPoint = e => { const r = e.currentTarget.getBoundingClientRect(); onFocus(`${Math.round((e.clientX - r.left) / r.width * 100)}% ${Math.round((e.clientY - r.top) / r.height * 100)}%`); };
    const [fx, fy] = (focus || '50% 50%').split(' ');
    input = (
      <div className="photo">
        {photoUrl ? <div className="photo__img" onClick={setPoint} title="Click the part of the photo that must always show"><img src={photoUrl} alt="" /><i className="photo__dot" style={{ left: fx, top: fy }} /></div> : <div className="photo__none">No photo yet</div>}
        <div className="photo__row">
          <label className="btn btn--line">{busy ? 'Preparing…' : photoUrl ? 'Change photo' : 'Choose photo'}<input type="file" accept="image/*" hidden onChange={pick} disabled={busy} /></label>
          {photoUrl && <span className="hint">Click the photo to mark the part that must always show.</span>}
        </div>
        {perr && <p className="err">{perr}</p>}
      </div>);
  }
  else input = <input id={id} type={kind === 'email' ? 'email' : kind === 'url' ? 'url' : 'text'} maxLength={typeof max === 'number' ? max : undefined} value={value || ''} onChange={e => onChange(e.target.value)} />;
  const count = typeof max === 'number' && ['text', 'textarea'].includes(kind) && <span className={'count' + ((value || '').length >= max ? ' count--full' : '')}>{(value || '').length}/{max}</span>;
  return (
    <div className={'field' + (msg ? ' field--bad' : '')}>
      <label htmlFor={id}>{label}{optional && <em> optional</em>}{count}</label>
      {input}
      {help && <p className="hint">{help}</p>}
      {msg && value !== undefined && <p className="err">{msg}</p>}
    </div>);
}

/* ---------------- the admin ---------------- */
export default function App() {
  const [phase, setPhase] = useState(session.get() ? 'loading' : 'login');
  const [note, setNote] = useState('');
  const [server, setServer] = useState(null);          // { content, version } as published
  const [content, setContent] = useState(null);        // the editor's working copy
  const [photos, setPhotos] = useState({});            // new photos: path -> { data, url }
  const [tab, setTab] = useState('project'), [sel, setSel] = useState(null);
  const [device, setDevice] = useState('desktop'), [showPreview, setShowPreview] = useState(() => innerWidth > 1000);
  const [pub, setPub] = useState({ phase: 'idle' });
  const [history, setHistory] = useState(null), [stale, setStale] = useState(false), [account, setAccount] = useState(false);
  const frame = useRef(null);

  const signedOut = useCallback(msg => { setNote(msg || 'Please sign in again.'); setPhase('login'); }, []);
  const guard = useCallback(async fn => { try { return await fn(); } catch (x) { if (x instanceof SignedOut) signedOut(x.message); else throw x; } }, [signedOut]);

  // load the published content, then any unpublished changes kept in this browser
  const load = useCallback(async () => {
    setPhase('loading');
    try {
      const d = await call('/api/content');
      if (!Array.isArray(d.content.awards)) d.content.awards = [];
      setServer({ content: d.content, version: d.version });
      const draft = await loadDraft();
      if (draft && draft.content) {
        const p = {}; for (const [k, data] of Object.entries(draft.photos || {})) p[k] = { data, url: dataToUrl(data) };
        if (!Array.isArray(draft.content.awards)) draft.content.awards = clone(d.content.awards);
        setContent(draft.content); setPhotos(p); setStale(draft.base !== d.version);
      } else { setContent(clone(d.content)); setPhotos({}); setStale(false); }
      setPhase('ready');
    } catch (x) { if (x instanceof SignedOut) signedOut(x.message); else { setNote(x.message); setPhase('error'); } }
  }, [signedOut]);
  useEffect(() => { if (phase === 'loading') load(); }, []); // eslint-disable-line

  const changed = useMemo(() => server && content && JSON.stringify(server.content) !== JSON.stringify(content), [server, content]);
  const errors = useMemo(() => content ? validate(content) : [], [content]);
  const devs = useMemo(() => content ? [...new Set(content.projects.map(p => p.developer).concat(content.updates.map(u => u.developer)).filter(Boolean))] : [], [content]);

  // keep unpublished changes in this browser
  useEffect(() => {
    if (!content || !server) return;
    const t = setTimeout(() => {
      if (changed) saveDraft({ base: stale ? 'stale' : server.version, content, photos: Object.fromEntries(Object.entries(photos).map(([k, v]) => [k, v.data])) });
      else clearDraft();
    }, 400);
    return () => clearTimeout(t);
  }, [content, photos, changed, server, stale]);

  // the preview is the real website drawn with the working copy (src/content.js reads it in ?sm-preview mode)
  useEffect(() => {
    if (!content) return;
    const look = x => ({ ...x, image: photos[x.image]?.url || x.image });
    const draft = { settings: content.settings, projects: content.projects.map(p => look({ ...p, priceLabel: priceLabel(p.priceFrom || 0), alt: p.alt || p.name })), updates: content.updates.map(look), services: content.services.map(look), awards: (content.awards || []).map(look) };
    const t = setTimeout(() => {
      sessionStorage.setItem('sm-preview', JSON.stringify(draft));
      const w = frame.current?.contentWindow;
      if (!w) return;
      try { if (w.document.body?.classList.contains('is-ready')) sessionStorage.setItem('sm-preview-y', String(Math.round(w.scrollY || 0))); w.location.reload(); } catch { /* still loading */ } // a page still loading keeps the last place
    }, 700);
    return () => clearTimeout(t);
  }, [content, photos]);

  // a click in the preview opens that item here
  useEffect(() => {
    const on = e => {
      if (e.origin !== location.origin || !e.data || e.data.sm !== 'edit') return;
      setTab(e.data.kind); setSel(e.data.kind === 'settings' ? null : e.data.index); show(e.data.kind, e.data.index ?? null, 'focus'); if (innerWidth <= 1000) setShowPreview(false);
      setTimeout(() => document.getElementById('f-' + (e.data.field || ''))?.focus(), 80);
    };
    addEventListener('message', on); return () => removeEventListener('message', on);
  }, []);
  // tell the preview which item is open: it scrolls there and turns that card to the front
  const show = (kind, index = null, sm = 'show') => { sessionStorage.setItem('sm-preview-sel', JSON.stringify({ kind, index })); frame.current?.contentWindow?.postMessage({ sm, kind, index }, location.origin); };

  // follow the website build until the change is live
  useEffect(() => {
    if (pub.phase !== 'building') return;
    const t = setInterval(async () => {
      try {
        const s = await call('/api/status');
        if (s.sha === pub.sha && s.status === 'completed') setPub(s.conclusion === 'success' ? { phase: 'live' } : { phase: 'failed', msg: 'The website could not be updated, so it stays as it was. Check the changes or ask the developer.' });
        else if (Date.now() - pub.t0 > 12 * 60e3) setPub({ phase: 'failed', msg: 'The website is taking unusually long to update. It will appear when ready.' });
      } catch { /* try again on the next tick */ }
    }, 10000);
    return () => clearInterval(t);
  }, [pub]);

  if (phase === 'login') return <Login note={note} onIn={() => { setNote(''); load(); }} />;
  if (phase === 'error') return <main className="login"><div className="login__card"><h1>Admin</h1><p className="err">{note}</p><button className="btn btn--main" onClick={load}>Try again</button></div></main>;
  if (phase !== 'ready' || !content) return <main className="login"><p className="loading">Loading the website content…</p></main>;

  /* ---- editing ---- */
  const list = LISTS[tab], items = list ? content[list] : null;
  const edit = (fn) => setContent(c => { const n = clone(c); fn(n); return n; });
  const setField = (key, v) => edit(n => { if (tab === 'settings') n.settings[key] = v; else n[list][sel][key] = v; });
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= items.length) return; edit(n => { const a = n[list]; [a[i], a[j]] = [a[j], a[i]]; }); if (sel === i) setSel(j); show(tab, j); };
  const remove = i => { const [min] = COUNTS[list]; if (items.length <= min) return alert(`The website needs at least ${min} ${list}.`); if (!confirm(`Remove "${TITLE[tab](items[i]) || 'this item'}" from the website? You can still undo this before publishing.`)) return; edit(n => { n[list].splice(i, 1); }); setSel(null); };
  const add = () => { const [, max] = COUNTS[list]; if (items.length >= max) return alert(`The website fits at most ${max} ${list}.`); edit(n => { n[list].unshift(BLANK[tab](devs[0] || '')); }); setSel(0); show(tab, 0); };
  const onPhoto = async (file, width) => {
    const item = content[list][sel];
    const p = await makePhoto(file, width, TITLE[tab](item) || tab);
    setPhotos(ph => ({ ...ph, [p.path]: { data: p.data, url: p.url } }));
    edit(n => { n[list][sel].image = p.path; n[list][sel].focus = '50% 50%'; });
  };
  const photoUrl = path => !path ? '' : photos[path]?.url || '../' + path;
  const undoAll = () => { if (confirm('Throw away every change since the last publish?')) { setContent(clone(server.content)); setPhotos({}); setSel(null); setStale(false); clearDraft(); } };

  /* ---- publishing ---- */
  const publish = async () => {
    if (errors.length) { setPub({ phase: 'errors' }); return; }
    if (stale && !confirm('The website was changed by someone else after you started. Publishing will replace those changes with yours. Continue?')) return;
    setPub({ phase: 'sending' });
    try {
      const used = new Set([...content.projects, ...content.updates, ...content.services, ...content.awards].map(x => x.image));
      const send = Object.entries(photos).filter(([k]) => used.has(k)).map(([path, v]) => ({ path, data: v.data.split(',')[1] }));
      const note = describe(server.content, content);
      const d = await guard(() => call('/api/publish', { content, photos: send, version: stale ? undefined : server.version, note }));
      if (!d) return;
      setServer({ content: d.content, version: d.version }); setContent(clone(d.content)); setPhotos({}); setStale(false); clearDraft();
      setPub({ phase: 'building', sha: d.version, t0: Date.now() });
    } catch (x) { setPub({ phase: 'failed', msg: x.message }); }
  };

  const loadHistory = async () => { setHistory(null); try { const d = await guard(() => call('/api/history')); if (d) setHistory(d.versions); } catch (x) { setHistory({ error: x.message }); } };
  const restore = async v => {
    if (changed && !confirm('You have unpublished changes; restoring will throw them away. Continue?')) return;
    if (!confirm(`Put the website back to the version of ${when(v.date)}?`)) return;
    setPub({ phase: 'sending' });
    try {
      const d = await guard(() => call('/api/restore', { sha: v.sha, version: server.version, label: when(v.date) }));
      if (!d) return;
      setServer({ content: d.content, version: d.version }); setContent(clone(d.content)); setPhotos({}); clearDraft();
      setPub({ phase: 'building', sha: d.version, t0: Date.now() }); loadHistory();
    } catch (x) { setPub({ phase: 'failed', msg: x.message }); }
  };

  const item = list && sel != null ? items[sel] : null;
  const fields = tab === 'settings' ? CONTACT_FIELDS : item ? FIELDS[tab] : null;
  const values = tab === 'settings' ? content.settings : item;
  const pubLabel = { sending: 'Saving…', building: 'Updating the website…', live: 'Live on the website ✓' }[pub.phase];

  return (
    <div className={'app app--' + device + (showPreview ? '' : ' app--nopreview')}>
      <header className="top">
        <div className="top__brand"><img src="../assets/img/logo-emblem.webp" alt="" /><b>SAI Properties</b><span>Website admin</span></div>
        <div className="top__mid">
          <button className={'seg' + (device === 'desktop' ? ' seg--on' : '')} onClick={() => setDevice('desktop')}>Desktop</button>
          <button className={'seg' + (device === 'phone' ? ' seg--on' : '')} onClick={() => setDevice('phone')}>Phone</button>
          <button className="seg seg--toggle" onClick={() => setShowPreview(v => !v)}>{showPreview ? 'Hide preview' : 'Show preview'}</button>
        </div>
        <div className="top__end">
          {changed && <button className="btn btn--ghost" onClick={undoAll}>Undo all</button>}
          <button className={'btn btn--main' + (changed ? '' : ' btn--off')} disabled={!changed || pub.phase === 'sending'} onClick={publish}>{changed ? 'Publish changes' : 'Nothing to publish'}</button>
          <button className="btn btn--ghost" onClick={() => setAccount(true)} title={'Signed in as ' + (session.get()?.name || '')}>Account</button>
        </div>
      </header>

      {(pubLabel || pub.phase === 'failed' || pub.phase === 'errors' || stale) && (
        <div className={'bar bar--' + pub.phase}>
          {pub.phase === 'errors' && <><b>Fix these before publishing:</b><ul>{errors.slice(0, 8).map(e => <li key={e}>{e}</li>)}</ul></>}
          {pub.phase === 'failed' && <span>{pub.msg}</span>}
          {pubLabel && <span>{pubLabel}{pub.phase === 'building' && ' It takes about 2 to 3 minutes; you can keep working.'}</span>}
          {stale && pub.phase === 'idle' && <span>These unpublished changes were started before the website's last update.</span>}
          <button className="bar__x" onClick={() => { setPub({ phase: 'idle' }); setStale(false); }} aria-label="Close">×</button>
        </div>)}

      {account && <Account guard={guard} onClose={() => setAccount(false)} onSignOut={() => { setAccount(false); session.clear(); signedOut('Signed out.'); }} />}

      <div className="body">
        <section className="preview" aria-label="Website preview">
          <div className="preview__frame"><iframe ref={frame} title="Website preview" src="../?sm-preview=1" /></div>
          <p className="preview__hint">Click a project, update, service or contact detail to change it. Changes show here first; visitors see them after Publish.</p>
        </section>

        <aside className="side">
          <nav className="tabs">{TABS.map(([k, l]) => <button key={k} className={'tab' + (tab === k ? ' tab--on' : '')} onClick={() => { setTab(k); setSel(null); if (k === 'history') loadHistory(); else show(k); }}>{l}</button>)}</nav>

          {tab === 'history' ? (
            <div className="pane">
              <h2>Published versions</h2>
              <p className="hint">Every publish is kept. Restore puts that version back on the website.</p>
              {!history ? <p className="loading">Loading…</p> : history.error ? <p className="err">{history.error}</p> : (
                <ul className="versions">{history.map((v, i) => <li key={v.sha}><div><b>{when(v.date)}</b><span>{v.note}</span><small>by {v.by}</small></div>{i === 0 ? <em>On the website</em> : <button className="btn btn--line" onClick={() => restore(v)}>Restore</button>}</li>)}</ul>)}
            </div>
          ) : fields ? (
            <div className="pane">
              {tab !== 'settings' && <button className="back" onClick={() => { setSel(null); show(tab, null, 'focus'); }}>← All {list}</button>}
              <h2>{tab === 'settings' ? 'Contact details' : TITLE[tab](item) || 'New ' + tab}</h2>
              {fields.map(f => <Field key={f[0]} f={f} value={values[f[0]]} devs={devs} onChange={v => setField(f[0], v)}
                photoUrl={photoUrl(values.image)} focus={values.focus} onFocus={v => setField('focus', v)} onPhoto={onPhoto} />)}
              {tab !== 'settings' && <div className="pane__end"><button className="btn btn--danger" onClick={() => remove(sel)}>Remove from website</button></div>}
            </div>
          ) : (
            <div className="pane">
              <div className="pane__head"><h2>{TABS.find(t => t[0] === tab)[1]} <small>{items.length} of up to {COUNTS[list][1]}</small></h2><button className="btn btn--main" onClick={add}>+ Add</button></div>
              {tab === 'award' && (
                <div className="pane__headfields">
                  {HEAD_FIELDS.map(f => <Field key={f[0]} f={f} value={content.settings[f[0]]} devs={devs} onChange={v => edit(n => { n.settings[f[0]] = v; })} />)}
                  <p className="hint">The first item with a film plays in the tall frame; the others turn in the viewer beside it.</p>
                </div>)}
              <p className="hint">Order here is the order on the website. Use the arrows to move an item.</p>
              <ul className="items">
                {items.map((x, i) => (
                  <li key={x._id || i} className={FIELDS[tab].some(f => checkField(f, x[f[0]])) ? 'item--bad' : ''}>
                    <button className="item" onClick={() => { setSel(i); show(tab, i); }}>
                      {x.image ? <img src={photoUrl(x.image)} alt="" /> : <span className="item__noimg" />}
                      <span><b>{TITLE[tab](x) || 'Untitled'}</b><small>{SUB[tab](x)}</small></span>
                    </button>
                    <span className="item__move"><button aria-label="Move up" disabled={!i} onClick={() => move(i, -1)}>↑</button><button aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)}>↓</button></span>
                  </li>))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

// a short note for the history: what changed
function describe(a, b) {
  const out = [];
  for (const [kind, list] of Object.entries(LISTS)) {
    const before = new Map(a[list].map(x => [x._id, x])), after = new Map(b[list].map(x => [x._id, x]));
    for (const [id, x] of after) { const o = before.get(id); if (!o) out.push(`added ${TITLE[kind](x)}`); else if (JSON.stringify(o) !== JSON.stringify(x)) out.push(`changed ${TITLE[kind](x)}`); }
    for (const [id, x] of before) if (!after.has(id)) out.push(`removed ${TITLE[kind](x)}`);
    if (out.length === 0 && a[list].map(x => x._id).join() !== b[list].map(x => x._id).join()) out.push(`reordered ${list}`);
  }
  if (JSON.stringify(a.settings) !== JSON.stringify(b.settings)) out.push('contact details');
  return out.slice(0, 4).join(', ') + (out.length > 4 ? ` and ${out.length - 4} more` : '') || 'changes';
}
