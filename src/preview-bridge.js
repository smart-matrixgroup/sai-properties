// Click-to-edit inside the admin panel's website preview (the page opened with ?sm-preview by /sm-admin).
// Never loaded for visitors. A click on a card, an update, a service or a contact detail tells the admin panel
// which item to open; links and buttons do nothing here, so the preview stays put.
const $$ = s => [...document.querySelectorAll(s)];
const parentOk = window.parent !== window;

// what each part of the page shows: [selector, kind, index or field]
function target(el) {
  const at = (sel) => el.closest(sel);
  let x;
  if ((x = at('.rc[data-i]'))) return { kind: 'project', index: +x.dataset.i };
  if ((x = at('.aw__th[data-i], .aw__film[data-i]'))) return { kind: 'award', index: +x.dataset.i };
  if (at('#awStage')) { const on = document.querySelector('.aw__th[aria-pressed="true"]'); return { kind: 'award', index: on ? +on.dataset.i : 0 }; }
  if (at('#awards .head-split')) return { kind: 'award', index: null };
  if ((x = at('.ocard[data-i]'))) return { kind: 'service', index: +x.dataset.i };
  if (at('#offerCopy')) { const n = document.getElementById('oNum'); return { kind: 'service', index: (+n?.textContent || 1) - 1 }; }
  if ((x = at('.cu__row[data-i]'))) return { kind: 'update', index: +x.dataset.i };
  if (at('.cu__glass') || at('#uSpot')) { const on = document.querySelector('.cu__row[aria-pressed="true"]'); return { kind: 'update', index: on ? +on.dataset.i : 0 }; }
  if (at('a[href^="tel:"]')) return { kind: 'settings', field: 'phoneDisplay' };
  if (at('a[href^="mailto:"]')) return { kind: 'settings', field: 'email' };
  if (at('[data-sm-address]')) return { kind: 'settings', field: 'address' };
  if ((x = el.closest('p, li, span, h3, b')) && window.__smContent) {
    const s = window.__smContent.settings, t = x.textContent.trim();
    if (t && (t === s.address || t === s.address.replace(/,\s*(UAE|United Arab Emirates)\s*$/i, ''))) return { kind: 'settings', field: 'address' };
    if (t && s.area && t.includes(s.area) && t.length < s.area.length + 20) return { kind: 'settings', field: 'area' };
  }
  return null;
}

const style = document.createElement('style');
style.textContent = `.sm-hover{outline:2px solid #2f7bf6!important;outline-offset:3px;cursor:pointer!important}
.sm-tip{position:fixed;z-index:2147483000;pointer-events:none;background:#2f7bf6;color:#fff;font:600 12px/1 system-ui,sans-serif;padding:6px 9px;border-radius:7px;box-shadow:0 6px 18px rgba(12,26,54,.35);transform:translate(-50%,-130%);white-space:nowrap;display:none}`;
document.head.append(style);
const tip = document.createElement('div'); tip.className = 'sm-tip'; document.body.append(tip);
const LABEL = { award: 'Edit awards', project: 'Edit project', service: 'Edit service', update: 'Edit update', settings: 'Edit contact details' };

let hovered = null;
const box = (el, t) => {
  if (t.kind === 'project') return el.closest('.rc');
  if (t.kind === 'service') return el.closest('.ocard, #offerCopy');
  if (t.kind === 'update') return el.closest('.cu__row, .cu__glass');
  if (t.kind === 'award') return el.closest('.aw__th, .aw__film, .aw__stage, .head-split');
  return el.closest('a, p, li, span, h3, b') || el;
};
document.addEventListener('mouseover', e => {
  const t = target(e.target), b = t && box(e.target, t);
  if (hovered && hovered !== b) hovered.classList.remove('sm-hover');
  hovered = b || null;
  if (!b) { tip.style.display = 'none'; return; }
  b.classList.add('sm-hover');
  const r = b.getBoundingClientRect();
  tip.textContent = LABEL[t.kind]; tip.style.display = 'block';
  tip.style.left = Math.min(innerWidth - 70, Math.max(70, r.left + r.width / 2)) + 'px'; tip.style.top = Math.max(30, r.top) + 'px';
}, true);
addEventListener('scroll', () => { tip.style.display = 'none'; }, { passive: true });

document.addEventListener('click', e => {
  const t = target(e.target);
  // inside the admin preview nothing leaves the page
  const link = e.target.closest('a[href]');
  if (t || (link && !link.getAttribute('href').startsWith('#'))) { e.preventDefault(); e.stopPropagation(); }
  if (t && parentOk) window.parent.postMessage({ sm: 'edit', ...t }, location.origin);
}, true);

// the admin panel says which item is open; the page scrolls it into view
// the open project card turns to the front of the ring (also after each preview reload)
function focusItem(kind, index) {
  if (kind === 'award' && index != null && window.__awShow) window.__awShow(index);
  if (kind !== 'project' || index == null) { delete document.body.dataset.smHold; return; }
  document.body.dataset.smHold = '1'; // the cards stop turning on their own while one is open
  const dot = $$('#pDots button')[index]; // one dot per project, in the same order
  if (dot && !dot.classList.contains('is-on')) dot.click();
}
addEventListener('message', e => {
  if (e.origin !== location.origin || !e.data) return;
  if (e.data.sm === 'focus') return focusItem(e.data.kind, e.data.index);
  if (e.data.sm !== 'show') return;
  const sel = { award: '#awards', project: '#projects', service: '#services', update: '#updates', settings: '#contact' }[e.data.kind];
  const el = sel && document.querySelector(sel);
  // on a phone the project cards sit below the heading: bring the cards themselves to the middle
  const ring = e.data.kind === 'project' && innerWidth < 700 && document.getElementById('cflow');
  if (ring) ring.scrollIntoView({ behavior: 'smooth', block: 'center' });
  else if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  focusItem(e.data.kind, e.data.index);
});
{ // after a reload: wait until the page is ready, then bring the open item back to the front
  let sel = null; try { sel = JSON.parse(sessionStorage.getItem('sm-preview-sel') || 'null'); } catch { /* none */ }
  if (sel) { const t0 = Date.now(); const wait = () => document.body.classList.contains('is-ready') ? setTimeout(() => focusItem(sel.kind, sel.index), 60) : Date.now() - t0 < 8000 && setTimeout(wait, 100); wait(); }
}
if (parentOk) window.parent.postMessage({ sm: 'ready' }, location.origin);
