// The admin panel's click-to-edit layer. The website loads it only inside the admin preview (?sm-preview);
// visitors never get it. Built by scripts/build-admin.mjs into dist/sm-preview/preview.js.
//
// 1. Live content: the admin panel sends the editor's unpublished changes; the page keeps them in this tab
//    (sessionStorage) and reloads, so the preview is the real website drawn with the new content.
// 2. Click to edit: every project card, update, service and contact detail is linked to its document,
//    so a click opens it in the panel beside the preview.
import { createClient } from '@sanity/client';
import { createQueryStore } from '@sanity/core-loader';
import { enableVisualEditing, createDataAttribute } from '@sanity/visual-editing';
import { projectId, dataset } from '../studio.env.js';
import { CONTENT_QUERY, shapeContent } from '../../src/content-shape.js';

const KEY = 'sm-preview', KEY_Y = 'sm-preview-y';
const client = createClient({ projectId, dataset, apiVersion: '2024-01-01', useCdn: false, perspective: 'published', stega: false });

/* ---- 1. live content ---- */
const cdn = (u, w) => u ? `${u}?w=${w}&fit=max&fm=webp&q=80` : '';
const { createFetcherStore, enableLiveMode } = createQueryStore({ client, ssr: false });
enableLiveMode({ client });
let shown = sessionStorage.getItem(KEY), timer = 0;
createFetcherStore(CONTENT_QUERY).subscribe(({ data }) => {
  if (!data || !data.settings) return;
  const next = JSON.stringify(shapeContent(data, cdn));
  if (next === shown) return;
  // typing sends a change per key: wait for a pause, then redraw once
  clearTimeout(timer);
  timer = setTimeout(() => {
    shown = next;
    sessionStorage.setItem(KEY, next);
    sessionStorage.setItem(KEY_Y, String(Math.round(scrollY)));
    location.reload();
  }, 900);
});

/* ---- 2. click to edit ---- */
const studioBase = location.hostname.endsWith('github.io') ? '/sai-properties/SM-ADMIN' : '/';
const attr = (doc, type, path) => doc && doc._id
  ? createDataAttribute({ baseUrl: studioBase, projectId, dataset, id: doc._id, type, path }).toString() : null;
const set = (el, value) => { if (el && value && el.getAttribute('data-sanity') !== value) el.setAttribute('data-sanity', value); };
const $$ = s => [...document.querySelectorAll(s)];

function tag() {
  const C = window.__smContent;
  if (!C) return;
  const settings = C.settings;
  $$('.rc[data-i]').forEach(el => set(el, attr(C.projects[+el.dataset.i], 'project', 'name')));
  $$('.ocard[data-i]').forEach(el => set(el, attr(C.services[+el.dataset.i], 'service', 'title')));
  const oNum = document.getElementById('oNum');
  if (oNum) set(document.getElementById('offerCopy'), attr(C.services[+oNum.textContent - 1], 'service', 'description'));
  $$('.cu__row[data-i]').forEach(el => set(el, attr(C.updates[+el.dataset.i], 'update', 'project')));
  const on = document.querySelector('.cu__row[aria-pressed="true"]');
  if (on) set(document.querySelector('.cu__glass'), attr(C.updates[+on.dataset.i], 'update', 'text'));
  $$('a[href^="tel:"]').forEach(el => set(el, attr(settings, 'settings', 'phoneDisplay')));
  $$('a[href^="mailto:"]').forEach(el => set(el, attr(settings, 'settings', 'email')));
  $$('p').filter(p => p.children.length === 0 && p.textContent.trim() === settings.address)
    .forEach(el => set(el, attr(settings, 'settings', 'address')));
}

let queued = false;
const retag = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; tag(); }); };
new MutationObserver(retag).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'] });
tag();

enableVisualEditing({ zIndex: 2147483000, refresh: () => false });
