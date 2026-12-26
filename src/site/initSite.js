/* SAI Properties FZ-LLC — interactions (vanilla JS; Lenis for smooth scroll) */
import Lenis from 'lenis';
import { MAIL_SCRIPT } from '../mail-script.js';
import { settings as site, projects as projectsData, services as servicesData, updates as updatesData, previewMode } from '../content.js';
import { vcard } from '../data.js';
import { initAwards } from './awards.js';

export function initSite() {
if (window.__saiInit) return; window.__saiInit = true;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
if (reduced) document.documentElement.classList.add('reduced');
const WA = 'https://wa.me/' + site.whatsapp;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const img = n => /^(https?:|blob:|data:|assets\/)/.test(n) ? n : `assets/img/${n}.${/^azizi-/.test(n) ? "jpg" : "webp"}`;
const waText = t => `${WA}?text=${encodeURIComponent(t)}`;
const fpos = o => o && o.focus ? ` style="object-position:${o.focus}"` : '';
/* a photo that fails to load (a slow network, a removed YouTube thumbnail) shows the SAI Properties picture instead of a broken image */
const FALLBACK = 'assets/img/fallback.webp';
const rescue = im => {
  if (!im || im.tagName !== 'IMG' || im.dataset.fb || !im.getAttribute('src')) return;
  im.dataset.fb = '1'; im.removeAttribute('srcset'); im.closest('picture')?.querySelectorAll('source').forEach(s => s.remove()); im.src = FALLBACK;
};
document.addEventListener('error', e => rescue(e.target), true);
document.querySelectorAll('img').forEach(im => { if (im.complete && im.getAttribute('src') && !im.naturalWidth) rescue(im); });
const sqft = a => /sq/i.test(a) ? a : `${a} sq ft`;

/* ---------------- data (from the SAI Properties site) ---------------- */
const SERVICES = servicesData.map(s => ({ t: s.title, cat: s.category, d: s.description, tag: s.badge || undefined, img: s.image, focus: s.focus, alt: s.alt }));
const PROJECTS = projectsData.map(p => ({ t: p.name, dev: p.developer, cat: p.category, loc: p.location, type: p.type, beds: p.bedrooms, area: p.area, num: p.priceFrom, price: p.priceLabel, st: p.status, del: p.handover, feat: p.featured ? 1 : 0, hl: p.highlights, img: p.image, local: p.pageSection, link: p.officialLink, focus: p.focus, alt: p.alt }));
const UPDATES = updatesData.map(u => ({ p: u.project, dev: u.developer, loc: u.location, pr: u.progress ?? undefined, st: u.status, stage: u.stage || undefined, del: u.handover, u: u.text, d: u.updated, link: u.officialLink, img: u.image, focus: u.focus, alt: u.alt }));


const AMEN = [
  ['Seasonal Flower Gardens, Zen Gardens & Glow Gardens','Basketball, Tennis & Volleyball Courts, Mini Golf & Skating Park','Walking, Running & Cycling Tracks + Swimming Pools','Kids Play Areas, Restaurants & Cafés, Open Green Spaces','Dancing Fountains & Water Park + Amusement Park','Sculpture Park, Art & Culture Plaza, Outdoor Theatre','Food Trucks, Weekend Market, Yoga Lawn, Outdoor Fitness'],
  ['Dedicated Clubhouse for Men — Gym, Pool, Sauna & Jacuzzi','Dedicated Clubhouse for Women — Gym, Pool, Sauna & Jacuzzi',"Separate Children's Pool in Every Cluster",'Indoor Games & Recreation Room','Landscaped Green Park at the Heart of Every Cluster','BBQ Areas, Jogging Tracks & EV Charging Stations','Cluster Mosque & Community Services'],
  ['700,000 sq. ft. Community Mall','Full Retail Floor — Fashion, Lifestyle & Everyday Stores','Curated Dining + Family Food Hall','Gym, Pools, Steam Room, Sauna, Massage & Jacuzzi','Cinema, Game Room, Escape Room & Adventure Zone','Full Grocery, On-Site Healthcare & Private Members Lounge']
];

/* ---------------- split words ---------------- */
$$('.split-words').forEach(el => {
  let i = 0;
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); return; }
        const w = document.createElement('span'); w.className = 'w';
        const s = document.createElement('span'); s.textContent = part; s.style.transitionDelay = `${(i++) * 45}ms`;
        w.append(s); frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el);
});

/* ---------------- smooth scroll ---------------- */
let lenis = null;
if (!reduced && Lenis) {
  lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.stop();
}
/* the page opens on Level 24 (the villas); scrolling up from there reaches Level G and the film */
const level24Y = () => { const j = $('#home'); return Math.round(j.offsetTop + (j.offsetHeight - innerHeight) / (j.querySelectorAll('.scene').length - 1)); };
let pinnedY = -1;
const pinOpen = () => { pinnedY = level24Y(); if (lenis) lenis.scrollTo(pinnedY, { immediate: true, force: true }); else window.scrollTo(0, pinnedY); };
/* a phone's address bar or a rotated screen changes the height: if nobody has scrolled yet, stay exactly on the first picture */
addEventListener('resize', () => { if (pinnedY >= 0 && Math.abs(scrollY - pinnedY) < 4) requestAnimationFrame(() => { if (lenis) lenis.resize(); pinOpen(); }); });
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const goTo = target => {
  if (target === '#home') { if (lenis) lenis.scrollTo(level24Y(), { duration: 1.6 }); else window.scrollTo({ top: level24Y(), behavior: reduced ? 'auto' : 'smooth' }); return; }
  const el = target === '#home' ? 0 : $(target);
  if (el === null) return;
  if (lenis) lenis.scrollTo(el, { offset: el === 0 ? 0 : -70, duration: 1.6 });
  else window.scrollTo({ top: el === 0 ? 0 : el.getBoundingClientRect().top + scrollY - 70, behavior: reduced ? 'auto' : 'smooth' });
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const h = a.getAttribute('href');
  if (h.length < 2) return;
  e.preventDefault(); closeMenu(); goTo(h);
});

/* ---------------- loader ---------------- */
const loader = $('#loader'), lc = $('#loaderCount'), lbar = $('#loaderBar');
if (previewMode) loader.style.display = 'none'; /* the admin preview reloads after each edit: no opening screen */
const t0 = performance.now();
let loaded = document.readyState === 'complete'; addEventListener('load', () => loaded = true);
setTimeout(() => loaded = true, 3500);
{ const first = $('.scene[data-level="24"] img'); if (first && first.decode) first.decode().then(() => loaded = true, () => {}); }
const minT = reduced || previewMode ? 200 : 1700;
if (previewMode) loaded = true;
(function tick(now) {
  const t = clamp((now - t0) / minT);
  const p = loaded ? t : Math.min(t, .9);
  const e = 1 - Math.pow(1 - p, 3);
  lc.textContent = String(Math.round(e * 131)).padStart(2, '0');
  lbar.style.width = (e * 100) + '%';
  if (p < 1) return requestAnimationFrame(tick);
  loader.classList.add('is-open');
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
  if (lenis) lenis.start();
  /* the admin preview reloads after each edit: it comes back where the editor was */
  const keepY = previewMode && +sessionStorage.getItem('sm-preview-y');
  if (keepY) { if (lenis) lenis.scrollTo(keepY, { immediate: true, force: true }); else scrollTo(0, keepY); }
  else if (!location.hash && scrollY < 5) pinOpen();
  setTimeout(() => loader.classList.add('is-gone'), previewMode ? 300 : 1500);
  /* fetch the remaining pictures two at a time while the browser is idle, so nothing is blank later and scrolling never waits */
  const idle = window.requestIdleCallback || (fn => setTimeout(fn, 120));
  const pending = [...document.querySelectorAll('img[loading=lazy]')].sort((a, b) => !!b.closest('.dv') - !!a.closest('.dv'));
  const feed = () => { pending.splice(0, 2).forEach(im => { im.loading = 'eager'; }); if (pending.length) idle(feed, { timeout: 1500 }); };
  setTimeout(() => idle(feed, { timeout: 1500 }), 1800);
})(t0);

/* ---------------- hero journey ---------------- */
const journey = $('#home');
const scenes = $$('.scene', journey);
const jtexts = $$('.jtext', journey);
const levels = scenes.map(s => +s.dataset.level);
const levelNum = $('#levelNum'), levelName = $('#levelName'), railFill = $('#railFill'), railDot = $('#railDot');
const N = scenes.length - 1;
let curStep = -1;
function setStep(s) {
  if (s === curStep || !scenes[s]) return; // a hidden frame (size 0) gives no step
  curStep = s;
  jtexts.forEach((t, i) => t.classList.toggle('is-on', i === s));
  scenes.forEach((sc, i) => sc.classList.toggle('is-active', i === s));
  levelName.textContent = scenes[s].dataset.name;
  journey.classList.toggle('on-camp', s === 3);
  if (s === 0) tkCount();
}
/* the landing ticket counts up to the number of projects each time the landing text comes on */
function tkCount() {
  const el = document.getElementById('tkN'); if (!el) return;
  const n = PROJECTS.length, pad = v => String(v).padStart(2, '0'), run = (tkCount.run = (tkCount.run || 0) + 1);
  if (reduced) { el.textContent = pad(n); return; }
  el.textContent = pad(0);
  setTimeout(() => { const s = performance.now(); (function f(t) { if (run !== tkCount.run) return; const k = clamp((t - s) / 1100), e = 1 - Math.pow(1 - k, 3); el.textContent = pad(Math.round(n * e)); if (k < 1) requestAnimationFrame(f); })(s); }, 450);
}
const heroVid = $('#heroVid');
if (heroVid) heroVid.muted = true; // React does not write the muted attribute; autoplay needs it
function heroPlay(on) {
  if (!heroVid) return;
  if (on && !reduced && heroVid.paused && !document.body.classList.contains('is-loading')) heroVid.play().catch(() => {});
  else if ((!on || reduced) && !heroVid.paused) heroVid.pause();
}
if (reduced && heroVid) { heroVid.removeAttribute('autoplay'); heroVid.pause(); }
let jTop = 0, jH = 0;
function measureJourney() { const r = journey.getBoundingClientRect(); jTop = r.top + scrollY; jH = journey.offsetHeight; }
measureJourney();
function updateJourney() {
  const top = jTop - scrollY, r = { top, height: jH, bottom: top + jH };
  const total = r.height - innerHeight;
  if (r.bottom < 0 || r.top > innerHeight) { heroPlay(false); return false; }
  const p = clamp(-r.top / total), idx = p * N;
  scenes.forEach((sc, i) => {
    const a = i === 0 ? 1 : clamp((idx - (i - .46)) / .28);
    const life = clamp((idx - (i - .4)) / 1.4);
    const ea = 1 - Math.pow(1 - a, 3), gap = ((1 - ea) * 50).toFixed(2);
    const c = sc._c || (sc._c = {});
    const clip = i > 0 ? (ea >= 1 ? 'none' : `inset(0 ${gap}% 0 ${gap}%)`) : null;
    if (clip !== null && clip !== c.clip) { sc.style.clipPath = clip; c.clip = clip; }
    const vis = (idx > i + 1.05 || a === 0) ? 'hidden' : 'visible';
    if (vis !== c.vis) { sc.style.visibility = vis; c.vis = vis; }
    if (vis === 'visible') { const tf = `scale(${((i === 3 ? 1 : 1.04) + (i === 3 ? .06 : .28) * (i === 0 ? clamp(idx / 1) : life)).toFixed(3)})`; if (tf !== c.tf) { (sc._m || (sc._m = sc.querySelector('img,video'))).style.transform = tf; c.tf = tf; } }
  });
  heroPlay(idx < .84);
  setStep(Math.min(N, Math.floor(idx + .2)));
  const lo = Math.floor(idx), hi = Math.min(N, lo + 1);
  const lv = Math.round(lerp(levels[lo], levels[hi], idx - lo));
  const lt = lv === 0 ? 'G' : String(lv).padStart(2, '0'); if (levelNum.textContent !== lt) levelNum.textContent = lt;
  const pp = p.toFixed(4); if (pp !== railFill._p) { railFill._p = pp; railFill.style.height = (p * 100) + '%'; railDot.style.bottom = (p * 100) + '%'; }
  return true;
}

/* gold dust */
const dust = $('#dust'), dctx = dust.getContext('2d');
let parts = [], dW = 0, dH = 0, dustOn = true;
function sizeDust() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  dW = dust.clientWidth; dH = dust.clientHeight;
  dust.width = dW * dpr; dust.height = dH * dpr; dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = Math.round(Math.min(90, dW / 16));
  parts = Array.from({ length: n }, () => ({ x: Math.random() * dW, y: Math.random() * dH, r: Math.random() * 1.6 + .4, v: Math.random() * .35 + .1, a: Math.random() * .6 + .2, w: Math.random() * 6.28 }));
}
function drawDust() {
  dctx.clearRect(0, 0, dW, dH);
  for (const p of parts) {
    p.y -= p.v; p.w += .01; p.x += Math.sin(p.w) * .2;
    if (p.y < -5) { p.y = dH + 5; p.x = Math.random() * dW; }
    dctx.globalAlpha = p.a * (.6 + .4 * Math.sin(p.w * 2));
    dctx.fillStyle = '#b3dbfd';
    dctx.beginPath(); dctx.arc(p.x, p.y, p.r, 0, 6.283); dctx.fill();
  }
}

/* ---------------- property finder ---------------- */
const fMsg = $('#fMsg');
$('#finder').addEventListener('submit', e => {
  e.preventDefault();
  const loc = $('#fLoc').value, type = $('#fType').value.toLowerCase(), bud = $('#fBud').value;
  const list = PROJECTS.filter(p =>
    (!loc || p.loc.includes(loc)) && (!type || p.type.toLowerCase().includes(type)) &&
    (!bud || p.num && (bud === '1' ? p.num <= 1e6 : bud === '2' ? p.num > 1e6 && p.num <= 3e6 : p.num > 3e6)));
  if (list.length) {
    $$('.chip').forEach(c => c.classList.remove('is-on'));
    setProjects(list);
    fMsg.innerHTML = `Showing ${list.length} matching ${list.length === 1 ? 'project' : 'projects'}. <button type="button" id="fReset">Show all projects</button>`;
    goTo('#projects');
  } else {
    fMsg.innerHTML = `No exact match yet. <a class="link" href="${waText('Hello SAI Properties, I am looking for a property. Can you help me find one?')}" target="_blank" rel="noopener">Ask us on WhatsApp</a> and we'll find one for you.`;
  }
});
fMsg.addEventListener('click', e => {
  if (!e.target.closest('#fReset')) return;
  $$('.chip').forEach(c => c.classList.toggle('is-on', c.dataset.f === 'All'));
  setProjects(PROJECTS); fMsg.textContent = '';
});

/* ---------------- wave cards ---------------- */
const waveEls = $$('.wv__in');
let wavesOn = false;
function waveTick(y) {
  const t = y * .0032;
  waveEls.forEach((w, i) => { w.style.transform = `translateY(${(Math.sin(t + i * 1.25) * 7).toFixed(1)}px)`; });
}
new IntersectionObserver(es => { wavesOn = es[0].isIntersecting; }, { rootMargin: '100px' }).observe($('#waves'));

/* ---------------- services: queue carousel, the chosen card grows into the stage ---------------- */
const oBg = $('#offerBg'), oTrack = $('#offerTrack'), oCopy = $('#offerCopy'), oBar = $('#oBar'), oPanel = $('.opanel');
oBg.innerHTML = SERVICES.map((s, i) => `<img src="${img(s.img)}" alt=""${fpos(s)}${i ? ' loading="lazy"' : ''}>`).join('');
oTrack.innerHTML = SERVICES.map((s, i) => `<button class="ocard" data-i="${i}" aria-label="Show ${esc(s.t)}"><img src="${img(s.img)}" alt="${esc(s.alt || '')}"${fpos(s)} loading="lazy"><em class="ocard__n">${String(i + 1).padStart(2, "0")}</em><span class="ocard__t"><i></i><b>${esc(s.t)}</b><span>${esc(s.tag || s.cat)}</span></span></button>`).join('');
const oCards = $$('.ocard', oTrack);
let oi = -1, oPaused = false, oHover = false, oVisible = false, oT0 = performance.now(), oProg = 0, oBusy = false;
const OMS = 6500;
function orderQueue(animate) {
  const n = SERVICES.length;
  const first = animate ? new Map(oCards.map(c => [c, c.getBoundingClientRect()])) : null;
  const back = oCards.find(c => c.classList.contains('is-gone') && +c.dataset.i !== oi);
  for (let k = 1; k <= n; k++) oTrack.append(oCards[(oi + k) % n]);
  oCards.forEach(c => c.classList.toggle('is-gone', +c.dataset.i === oi));
  if (back) {
    back.style.transition = 'none'; back.style.transform = 'none'; back.style.opacity = '0';
    requestAnimationFrame(() => requestAnimationFrame(() => { back.style.transition = 'opacity .35s ease'; back.style.opacity = ''; back.style.transform = ''; setTimeout(() => { back.style.transition = ''; }, 380); }));
  }
  if (!animate || reduced) return;
  oCards.forEach(c => {
    if (c === back) return;
    const a = first.get(c), b = c.getBoundingClientRect(), dx = a.left - b.left;
    if (!dx) return;
    c.style.transition = 'none'; c.style.transform = `translateX(${dx}px)`;
    requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = ''; c.style.transform = ''; }));
  });
}
function setOffer(i, fromCard) {
  const n = SERVICES.length; i = (i + n) % n;
  if (i === oi || oBusy) return;
  const s = SERVICES[i], prev = oi; oi = i;
  const bgs = $$('img', oBg);
  const done = () => { bgs.forEach((m, k) => m.classList.toggle('is-on', k === oi)); oBusy = false; };
  if (prev >= 0 && !reduced) {
    // the card the visitor sees grows into the full stage, carrying the same picture
    const card = oCards[i], pr = oPanel.getBoundingClientRect(), cr = card.getBoundingClientRect();
    const m = document.createElement('img'); m.className = 'omorph'; m.src = img(s.img); m.alt = ''; m.style.objectPosition = s.focus || '';
    Object.assign(m.style, { left: cr.left - pr.left + 'px', top: cr.top - pr.top + 'px', width: cr.width + 'px', height: cr.height + 'px' });
    oPanel.append(m); oBusy = true;
    requestAnimationFrame(() => requestAnimationFrame(() => { m.classList.add('go'); Object.assign(m.style, { left: 0, top: 0, width: pr.width + 'px', height: pr.height + 'px' }); }));
    setTimeout(() => { done(); setTimeout(() => m.remove(), 60); }, 240);
  } else done();
  $('#oKick').textContent = s.cat; $('#oTitle').textContent = s.t; $('#oDesc').textContent = s.d;
  $('#oCta').href = waText(`Hello SAI Properties, I would like to know more about ${s.t}.`);
  $('#oNum').textContent = String(oi + 1).padStart(2, '0'); $('#oBig').textContent = String(oi + 1).padStart(2, '0');
  oCopy.classList.remove('swap'); void oCopy.offsetWidth; oCopy.classList.add('swap');
  setTimeout(() => orderQueue(prev >= 0), prev >= 0 ? 200 : 0);
  oT0 = performance.now(); oProg = 0; oBar.style.transform = 'scaleX(0)';
}
oTrack.addEventListener('click', e => { const c = e.target.closest('.ocard'); if (c) setOffer(+c.dataset.i, true); });
$('#oPrev').addEventListener('click', () => setOffer(oi - 1));
$('#oNext').addEventListener('click', () => setOffer(oi + 1));
$('#oPause').addEventListener('click', e => {
  oPaused = !oPaused; e.currentTarget.setAttribute('aria-pressed', oPaused);
  e.currentTarget.setAttribute('aria-label', oPaused ? 'Resume automatic slides' : 'Pause automatic slides');
});
const offerSec = $('#services');
offerSec.addEventListener('pointerenter', () => oHover = true);
offerSec.addEventListener('pointerleave', () => oHover = false);
offerSec.addEventListener('focusin', () => oHover = true);
offerSec.addEventListener('focusout', () => oHover = false);
new IntersectionObserver(es => { oVisible = es[0].isIntersecting; }, { threshold: .35 }).observe(offerSec);
function tickOffer(now) {
  if (reduced || !oVisible || oPaused || oHover || oBusy) { oT0 = now - oProg * OMS; return; }
  oProg = (now - oT0) / OMS;
  oBar.style.transform = `scaleX(${Math.min(1, oProg).toFixed(4)})`;
  if (oProg >= 1) setOffer(oi + 1);
}
setOffer(0);

/* ---------------- projects: five-card ring ---------------- */
const ring = $('#cflow'), dots = $('#pDots');
const P = PROJECTS, PN = P.length;
let pc = 0, match = P.map(() => true);
ring.innerHTML = P.map((p, i) => `
  <article class="rc" data-i="${i}" aria-label="${esc(p.t)}">
    <img src="${img(p.img)}" alt="${esc(p.alt || p.t)}"${fpos(p)} loading="lazy" draggable="false">
    <div class="rc__tags"><span class="pill${p.st === 'Ready' ? ' pill--ready' : ''}">${p.st}</span><span class="pill pill--feat">${p.dev}</span></div>
    <button class="rc__exp" data-act="expand" aria-label="Open details for ${esc(p.t)}"><svg><use href="#i-expand"/></svg></button>
    <div class="rc__mini"><b>${esc(p.t)}</b><span>${esc(p.loc.split(',')[0])}</span></div>
    <div class="rc__glass">
      <h3>${esc(p.t)}</h3><p class="rc__loc"><svg><use href="#i-pin"/></svg>${esc(p.loc)}</p>
      <p class="rc__price">${p.price}</p>
      <div class="rc__meta"><span title="Bedrooms"><svg><use href="#i-bed"/></svg>${p.beds}</span>${p.area ? `<span title="Area"><svg><use href="#i-area"/></svg>${sqft(p.area)}</span>` : ""}<span title="Delivery"><svg><use href="#i-cal"/></svg>${p.del}</span></div>
      <div class="rc__act"><a class="btn btn--petrol" href="${waText(`Hello SAI Properties, I am interested in ${p.t} (${p.loc}).`)}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Enquire</a>
      <a class="btn btn--line" href="${p.link}" target="_blank" rel="noopener">Official site</a></div>
    </div>
  </article>`).join('');
const cards = $$('.rc', ring);
dots.innerHTML = P.map(p => `<button aria-label="Show ${esc(p.t)}"></button>`).join('');
const dotEls = $$('button', dots);
function layoutRing() {
  const cw = cards[0].offsetWidth, mob = ring.clientWidth < 700;
  const X = mob ? [0, cw * .78, cw * 1.45, cw * 2, cw * 2] : [0, cw * .74, cw * 1.36, cw * 1.87, cw * 2.2];
  const S = [1, .86, .72, .6, .5], live = P.map((_, i) => i).filter(i => match[i]), at = Math.max(0, live.indexOf(pc)), far = !mob && live.length > 6 && ring.clientWidth >= cw * 4.3 ? 3 : 2;
  cards.forEach((c, i) => {
    const k = live.indexOf(i), L = live.length; let d = k < 0 ? 9 : ((k - at) % L + L) % L; if (k >= 0 && d > L / 2) d -= L;
    const ad = Math.min(far + 1, Math.abs(d)), sg = Math.sign(d);
    c.style.visibility = k < 0 ? 'hidden' : '';
    c.style.transform = `translateX(${sg * X[ad]}px) scale(${S[ad]})`;
    c.style.opacity = ad > far ? 0 : 1;
    c.style.zIndex = 10 - ad;
    c.style.pointerEvents = ad > far ? 'none' : '';
    c.classList.toggle('is-c', d === 0);
    c.classList.toggle('is-dim', !match[i]);
    c.setAttribute('aria-hidden', ad > far);
    $$('a,button', c).forEach(f => f.tabIndex = d === 0 ? 0 : -1);
  });
  dotEls.forEach((b, i) => { b.classList.toggle('is-on', i === pc); b.hidden = !match[i]; });
  pBack(cards[pc].querySelector('img').currentSrc || cards[pc].querySelector('img').src);
}
function pBack(src) {
  const box = $('#pBg'); if (!box || box.dataset.src === src) return; box.dataset.src = src;
  const imgs = box.children, nx = imgs[0].classList.contains('is-on') ? imgs[1] : imgs[0];
  nx.src = src; nx.classList.add('is-on'); (nx === imgs[0] ? imgs[1] : imgs[0]).classList.remove('is-on');
}
function goP(i) { pc = (i % PN + PN) % PN; layoutRing(); }
function stepP(dir) {
  for (let k = 1; k <= PN; k++) { const j = ((pc + dir * k) % PN + PN) % PN; if (match[j]) return goP(j); }
}
function setProjects(list) {
  match = P.map(p => list.includes(p));
  const first = P.findIndex((p, i) => match[i]);
  goP(match[pc] ? pc : Math.max(0, first));
}
$('#pPrev').addEventListener('click', () => stepP(-1));
$('#pNext').addEventListener('click', () => stepP(1));
/* the cards move on their own every 3.2s while the section is on screen; hover, focus or the details dialog pause them */
const projSec = $('#projects'); let pVis = false, pHold = false;
new IntersectionObserver(es => { pVis = es[0].isIntersecting; }, { threshold: .35 }).observe(projSec);
['pointerenter', 'focusin'].forEach(ev => projSec.addEventListener(ev, () => pHold = true));
['pointerleave', 'focusout'].forEach(ev => projSec.addEventListener(ev, () => pHold = false));
/* (the admin preview holds them still while one card is open for editing: body data-sm-hold) */
if (!reduced) setInterval(() => { if (pVis && !pHold && !document.hidden && !$('#pdlg').open && !document.body.dataset.smHold) stepP(1); }, 3200);
dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) goP(dotEls.indexOf(b)); });
$$('.chip').forEach(c => c.addEventListener('click', () => {
  $$('.chip').forEach(x => x.classList.toggle('is-on', x === c)); fMsg.textContent = '';
  const f = c.dataset.f;
  setProjects(P.filter(p => f === 'All' || p.st === f || p.dev === f));
}));
/* developer panels: the pointer or the keyboard opens one; on touch the first tap opens and the second goes to its projects */
const dvs = $$('.dv'), openDv = b => dvs.forEach(x => x.classList.toggle('is-open', x === b));
dvs.forEach(b => {
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') openDv(b); });
  b.addEventListener('focus', () => { if (b.matches(':focus-visible')) openDv(b); });
});
/* a fully clipped panel never counts as visible, so the row tells them when to rise */
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { dvs.forEach(x => x.classList.add('in')); o.disconnect(); } }, { threshold: .18 }).observe($('.devs__row'));
dvs.forEach(b => b.addEventListener('click', () => { if (!b.classList.contains('is-open')) {
  /* stacked on a phone, the panel closing above pulls this one up: follow it so its top stays on screen */
  const was = dvs.find(x => x.classList.contains('is-open')), stacked = getComputedStyle(b.parentElement).flexDirection === 'column';
  const top = b.getBoundingClientRect().top - (stacked && was && dvs.indexOf(was) < dvs.indexOf(b) ? was.offsetHeight - b.offsetHeight : 0);
  openDv(b);
  if (stacked && top < 90) { const y = scrollY + top - 90; if (lenis) lenis.scrollTo(y, { duration: .85 }); else window.scrollTo(0, y); }
  return; }  const c = $$('.chip').find(x => x.dataset.f === b.dataset.dev); c && c.click(); goTo('#projects'); }));
ring.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); stepP(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); stepP(-1); }
});
let dragX = null, dragged = false;
ring.addEventListener('pointerdown', e => { dragX = e.clientX; dragged = false; });
addEventListener('pointerup', e => {
  if (dragX === null) return;
  const dx = e.clientX - dragX; dragX = null;
  if (Math.abs(dx) > 50) { dragged = true; stepP(dx < 0 ? 1 : -1); setTimeout(() => dragged = false, 60); }
});
ring.addEventListener('click', e => {
  if (dragged) { e.preventDefault(); return; }
  const c = e.target.closest('.rc'); if (!c) return;
  const i = +c.dataset.i;
  if (i !== pc) { e.preventDefault(); goP(i); return; }
  if (e.target.closest('[data-act=expand]') || (!e.target.closest('.rc__glass') && !e.target.closest('a'))) openDlg(P[pc]);
});
const dlg = $('#pdlg');
function openDlg(p) {
  $('#dlgImg').src = img(p.img); $('#dlgImg').alt = p.alt || p.t; $('#dlgImg').style.objectPosition = p.focus || '';
  $('#dlgK').textContent = `${p.st}, delivery ${p.del}`; $('#dlgT').textContent = p.t; $('#dlgL').textContent = p.loc;
  $('#dlgG').innerHTML = [['Starting price', p.price.replace('From ', '')], ['Type', p.type], ['Bedrooms', p.beds], ['Area', p.area ? sqft(p.area) : 'Ask us']].map(([k, v]) => `<div><small>${k}</small><b>${esc(v)}</b></div>`).join('');
  $('#dlgH').textContent = p.hl.replace(/ · /g, ', ');
  $('#dlgWa').href = waText(`Hello SAI Properties, I am interested in ${p.t} (${p.loc}).`);
  $('#dlgSite').href = p.link;
  dlg.showModal(); lenis && lenis.stop();
}
$('#dlgX').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => lenis && lenis.start());
layoutRing();

/* ---------------- florence: three panels, each cycling its renders; a click switches the intro ---------------- */
const FLO = {
  masterplan: { tag: 'Off-Plan · Delivery Q3 2029', kick: "Sharjah's largest masterplan community", h: 'Azizi Florence. <em>A world of its own.</em>',
    p1: "Sharjah's largest master-planned community: a destination where nature, family, architecture and a sense of belonging come together to create a life designed for lasting memories.",
    p2: 'Spanning <b>30 million sq. ft.</b>, the community is anchored by the <b>1.7 million sq. ft. Azizi Bardini Park</b>, along with 100+ world-class amenities and an exceptional collection of apartments, townhouses and villas.',
    wa: 'I am interested in Azizi Florence, Sharjah' },
  villas: { tag: 'Standalone villas · 4 to 6 bedrooms', kick: 'Azizi Florence villas', h: 'Standalone villas. <em>Room for every generation.</em>',
    p1: '4, 5 and 6-bedroom standalone villas along tree-lined streets, each with a covered carport, a planted front garden and floor-to-ceiling glass.',
    p2: 'Villas start <b>from AED 4.29M</b> on the <b>30/70 payment plan</b>, a short walk from the 1.7 million sq. ft. Azizi Bardini Park.',
    wa: 'I am interested in villas at Azizi Florence' },
  townhouses: { tag: 'Townhouses · 3 to 4 bedrooms', kick: 'Azizi Florence townhouses', h: 'Townhouses. <em>Made for family life.</em>',
    p1: '3 and 4-bedroom townhouses in quiet residential clusters, with covered parking, planted terraces and generous glazing.',
    p2: 'Townhouses start <b>from AED 2.12M</b> on the <b>30/70 payment plan</b>, close to the 700,000 sq. ft. community mall and the central park.',
    wa: 'I am interested in townhouses at Azizi Florence' }
};
const floPanels = $$('.flo__panels .panel'), floIntro = $('#floIntro');
function showFlo(k) {
  const d = FLO[k]; if (!d) return;
  floPanels.forEach(p => { const on = p.dataset.k === k; p.classList.toggle('is-active', on); p.setAttribute('aria-pressed', on); });
  $('#flTag').textContent = d.tag; $('#flKick').textContent = d.kick; $('#flo-h').innerHTML = d.h;
  $('#flP1').textContent = d.p1; $('#flP2').innerHTML = d.p2;
  $('#flWa').href = WA + '?text=' + encodeURIComponent(d.wa);
  floIntro.classList.remove('swap'); void floIntro.offsetWidth; floIntro.classList.add('swap');
}
floPanels.forEach(p => p.addEventListener('click', () => showFlo(p.dataset.k)));
let floVisible = false;
new IntersectionObserver(es => { floVisible = es[0].isIntersecting; }).observe($('.flo__panels'));
floPanels.forEach((p, n) => {
  const ims = $$('img', p); if (ims.length < 2 || reduced) return;
  let c = 0;
  setTimeout(() => setInterval(() => {
    if (!floVisible || document.hidden) return;
    ims[c].classList.remove('is-on'); c = (c + 1) % ims.length; ims[c].classList.add('is-on');
  }, 3600), n * 1200);
});

/* ---------------- featured: one project from each developer ---------------- */
$$('#fDev button').forEach(b => b.addEventListener('click', () => {
  $$('#fDev button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('#florence .wrap>[data-fp]').forEach(p => p.hidden = p.dataset.fp !== b.dataset.fp);
}));
$$('.fp').forEach(p => { const big = $('.fp__big', p), cap = $('figcaption', p), th = $$('.fp__th button', p);
  th.forEach(b => b.addEventListener('click', () => { th.forEach(x => x.setAttribute('aria-pressed', x === b)); big.src = b.firstElementChild.src; big.alt = b.dataset.alt; cap.textContent = b.dataset.cap; })); });

/* ---------------- florence: amenities ---------------- */
const amenList = $('#amenList');
const showAmen = i => { amenList.innerHTML = AMEN[i].map((a, k) => `<li style="animation-delay:${k * 50}ms">${esc(a)}</li>`).join(''); };
showAmen(0);
$$('.amen .tabs button, .tabs[role=tablist] button').forEach(b => b.addEventListener('click', () => {
  $$('.tabs button[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b));
  showAmen(+b.dataset.tab);
}));

/* ---------------- updates: spotlight + list ---------------- */
/* Danube and Object 1 sites, mixed in so every developer shows near the top */

const ub = $('#ub'), urows = $('#urows'), sImg = $('#sImg'), sArc = $('#sArc');
const stClass = s => ({ 'Under Construction': 'uc', 'Advanced Construction': 'adv', 'New Launch': 'new', 'Completed': 'done' })[s];
let uSel = 0, uShown = false, uF = 'All';
const STAGE = { uc: 'Structure', adv: 'Fit-out', new: 'Site prep', done: 'Handed over' };
const uMatch = u => uF === 'All' || u.dev === uF;
function spot(i) {
  uSel = i; const u = UPDATES[i], c = stClass(u.st);
  $$('.cu__row', urows).forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
  sImg.classList.add('is-swap');
  setTimeout(() => { sImg.src = img(u.img); sImg.alt = u.alt || `${u.p} construction progress, ${u.loc}`; sImg.style.objectPosition = u.focus || ''; sImg.classList.remove('is-swap'); }, 110);
  const st = $('#sSt'); st.className = 'cu__st cu__st--' + c; st.textContent = u.st;
  $('#sDate').textContent = u.d ? 'Updated ' + u.d : u.pr ? 'Completed' : 'Site video'; $('#sName').textContent = u.p; $('#sLoc').textContent = u.loc;
  $('#sDel').textContent = u.del; $('#sStage').textContent = u.stage || STAGE[c]; $('#sTxt').textContent = u.u; $('#sLink').href = u.link;
  const g = $('.cu__glass'); g.classList.remove('swap'); void g.offsetWidth; g.classList.add('swap');
  const pct = $('#sPct');
  if (uShown) { sArc.style.strokeDashoffset = 326.73 * (1 - (u.pr || 0) / 100); pct.textContent = u.pr == null ? '' : u.pr; }
  $('.cu__glass').classList.toggle('no-pct', u.pr == null); $('#sLink').firstChild.textContent = u.pr == null ? 'Watch the site video ' : 'Official page ';
}
function renderUpdates(f) {
  uF = f;
  const order = UPDATES.map((u, i) => i).filter(i => uMatch(UPDATES[i]));
  urows.innerHTML = order.map((i, k) => { const u = UPDATES[i], on = uMatch(u), c = stClass(u.st);
    const pill = u.pr === 100 ? 'Handed over' : esc(u.del.replace(/ \(.*\)/, ''));
    return '<button class="cu__row' + (on ? '' : ' is-off') + '" data-i="' + i + '" aria-pressed="false" style="--p:' + (u.pr || 0) + '%;--k:' + k + '"' + (on ? '' : ' tabindex="-1"') + '>'
      + '<img src="' + img(u.img) + '" alt=""' + fpos(u) + ' loading="lazy">'
      + '<span class="cu__nm"><b>' + esc(u.p) + '</b><small>' + esc(u.loc) + '</small></span>'
      + '<span class="cu__pill cu__pill--' + c + '">' + pill + '</span>'
      + '<em>' + (u.pr == null ? 'Video' : u.pr + '%') + '</em><span class="cu__bar"><i></i></span></button>'; }).join('');
  spot(order[0]);
  if (ub.classList.contains('is-in')) { ub.classList.remove('is-in'); void ub.offsetWidth; requestAnimationFrame(() => ub.classList.add('is-in')); }
}
urows.addEventListener('click', e => { const b = e.target.closest('.cu__row'); if (b && !b.classList.contains('is-off')) spot(+b.dataset.i); });
$('#uTabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#uTabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  renderUpdates(b.dataset.f);
});
new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; uShown = true; spot(uSel); o.disconnect(); }, { threshold: .3 }).observe($('#uSpot'));
renderUpdates('All');

/* ---------------- where: centre stage, chosen location slides to the middle ---------------- */
const xpBox = $('#xp'), xps = $$('.xp__p'), XN = xps.length;
let xc = 0, xSlot = xps.map((_, i) => i);
function layoutXp() {
  const vert = innerWidth <= 900, g = 8;
  const W = vert ? 0 : xpBox.clientWidth - 16;
  const small = vert ? 64 : (W - g * (XN - 1)) / (XN - 1 + 3.4), big = vert ? 300 : small * 3.4;
  let pos = 0; const at = [];
  for (let k = 0; k < XN; k++) { const sz = k === 2 ? big : small; at.push([pos, sz]); pos += sz + g; }
  if (vert) xpBox.style.height = (pos - g + 16) + 'px'; else xpBox.style.height = '';
  xps.forEach((p, i) => {
    const k = ((i - xc + 2) % XN + XN) % XN, [o, sz] = at[k];
    p.classList.toggle('is-far', Math.abs(k - xSlot[i]) > 2); xSlot[i] = k;
    p.style.cssText = vert ? `top:${o + 8}px;height:${sz}px;left:8px;right:8px` : `left:${o + 8}px;width:${sz}px;top:8px;bottom:8px`;
    p.classList.toggle('is-open', i === xc);
    p.setAttribute('aria-current', i === xc ? 'true' : 'false');
  });
  clearTimeout(layoutXp.t); layoutXp.t = setTimeout(() => xps.forEach(p => p.classList.remove('is-far')), 220);
}
xps.forEach((p, i) => p.addEventListener('click', e => { if (i !== xc) { e.preventDefault(); e.stopPropagation(); xc = i; layoutXp(); } }, true));
xpBox.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { xc = (xc + (e.key === 'ArrowRight' ? 1 : -1) + XN) % XN; layoutXp(); xps[xc].focus(); } });
layoutXp(); addEventListener('resize', layoutXp);

/* ---------------- florence: tabbed explorer ---------------- */
const ftabs = $$('#ftabs [role=tab]');
function selFt(b, focus) {
  ftabs.forEach(t => { const on = t === b; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
  if (focus) b.focus();
  if (b.id === 'ft0') { const d = $('#pbar'); d.classList.remove('in'); void d.offsetWidth; d.classList.add('in'); }
}
ftabs.forEach((b, i) => {
  b.addEventListener('click', () => selFt(b));
  b.addEventListener('keydown', e => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); selFt(ftabs[(i + k + ftabs.length) % ftabs.length], true); }
  });
});

/* ---------------- reveal / counters ---------------- */
const fmt = (v, dec) => dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
function countUp(el) {
  const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
  if (reduced) { el.textContent = fmt(end, dec); return; }
  const s = performance.now(), dur = 1800;
  (function f(n) { const t = clamp((n - s) / dur), e = 1 - Math.pow(1 - t, 4); el.textContent = fmt(end * e, dec); if (t < 1) requestAnimationFrame(f); })(s);
}
let ovalStarted = false;
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target;
  el.classList.add('in');
  if (el.dataset.count) countUp(el);
  if (el.id === 'donut' || el.id === 'ub') el.classList.add('is-in');
  if (el.id === 'oval' && !ovalStarted) { ovalStarted = true; startOval(); }
}), { threshold: .2, rootMargin: '0px 0px -8% 0px' });
/* once an element is fully off screen it resets, so it animates again on the way back */
const ioOut = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) return;
  const el = en.target;
  if (!el.classList.contains('in')) return;
  el.classList.remove('in');
  if (el.dataset.count) el.textContent = fmt(0, +(el.dataset.dec || 0));
  if (el.id === 'donut' || el.id === 'ub') el.classList.remove('is-in');
}), { threshold: 0 });
$$('.reveal,.reveal-clip,.split-words,[data-count],.wv,.mosaic,#pbar,#ub,#oval').forEach(el => { io.observe(el); if (el.id !== 'oval') ioOut.observe(el); });

/* ---------------- florence: payment plan calculator ---------------- */
const aed = v => 'AED ' + Math.round(v).toLocaleString('en-US');
function tweenNum(el, to) {
  const from = +(el.dataset.v || to); el.dataset.v = to;
  if (reduced || from === to) { el.textContent = aed(to); return; }
  const s = performance.now();
  (function f(n) { const t = clamp((n - s) / 700), e = 1 - Math.pow(1 - t, 3); el.textContent = aed(from + (to - from) * e); if (t < 1) requestAnimationFrame(f); })(s);
}
const PIMG = { 2120000: ['florence-2', 'Townhouse', 'AED 2.12M'], 4290000: ['florence-villa5', 'Villa', 'AED 4.29M'] };
$$('.seg button').forEach(b => b.addEventListener('click', () => {
  $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const p = +b.dataset.p, [im, nm, fr] = PIMG[p];
  tweenNum($('#pT'), p); tweenNum($('#pA'), p * .3); tweenNum($('#pB'), p * .7);
  const pi = $('#pImg'); pi.classList.add('is-swap');
  setTimeout(() => { pi.src = img(im); pi.alt = `Azizi Florence ${nm.toLowerCase()}`; pi.classList.remove('is-swap'); }, 110);
  $('#pChip').textContent = nm; $('#pFrom').textContent = fr;
}));
['pT', 'pA', 'pB'].forEach((id, k) => $('#' + id).dataset.v = [2120000, 636000, 1484000][k]);

/* ---------------- one living background: the page colour drifts from section to section ---------------- */
const TONES = { start: '#ffffff', about: '#ffffff', where: '#ffffff', services: '#ffffff', projects: '#ffffff', florence: '#ffffff', updates: '#ffffff', videos: '#ffffff', contact: '#ffffff' };
/* every section uses the same white tone, so it is set once at load instead of while scrolling */
document.body.style.setProperty('--tone', TONES.start);

/* ---------------- big organic wave edges on the colour sections ---------------- */
{
  const TOP = ['M0 0H1440V38C1210 96 980 18 700 54S190 92 0 26Z', 'M0 0H1440V58C1260 8 1010 82 760 44S260 6 0 60Z', 'M0 0H1440V22C1150 90 880 70 600 40S160 30 0 76Z'];
  const BOT = ['M0 100V58C250 6 560 92 830 52S1250 8 1440 66V100Z', 'M0 100V34C300 92 620 18 900 54S1290 94 1440 38V100Z', 'M0 100V72C330 22 640 30 940 60S1300 70 1440 24V100Z'];
  ['about', 'services', 'florence', 'updates', 'contact'].forEach((id, k) => {
    const s = $('#' + id); if (!s) return;
    s.classList.add('gsec');
    s.insertAdjacentHTML('afterbegin', `<svg class="gedge gedge--t" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="${TOP[k % 3]}"/></svg><svg class="gedge gedge--b" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="${BOT[k % 3]}"/></svg>`);
  });
}

/* ---------------- glass layer: drifting light, cursor glow on glass cards ---------------- */
['start', 'about', 'projects', 'videos', 'contact', 'florence', 'where'].forEach(id => { const s = $('#' + id); s && s.insertAdjacentHTML('afterbegin', '<div class="aura" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'); });
$$('.wv__in,.director,.gw,.mo--card').forEach(g => {
  g.classList.add('glass');
  g.addEventListener('pointermove', e => { const r = g.getBoundingClientRect(); g.style.setProperty('--mx', (e.clientX - r.left) + 'px'); g.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
});

/* ---------------- scroll reveals: blocks rise in sequence inside each group ---------------- */
const RV = '.aw__film,.aw__view,.aw__partners li,.dv,.finder,.why__img,.wv,.director,.minis>div,.mo,.xp__p,.opanel,.ring,.dockrow,.flo__panels,.flo__stats>div,.ftabs,.spot,.ulist,.vmain,.vitem,.ct__card,.form,.map,.usum>div';
$$(RV).forEach(el => {
  if (el.classList.contains('wv')) return;
  el.classList.add('rv');
  const sib = [...el.parentElement.children].filter(x => x.matches(RV));
  el.style.setProperty('--rd', `${Math.min(6, sib.indexOf(el)) * 90}ms`);
  io.observe(el);
});



/* ---------------- nav ---------------- */
const mast = $('#nav'), toggle = $('#navToggle'), menu = $('#menu');
let lastY = 0, navAcc = 0;
function updateNav(y) {
  mast.classList.toggle('is-solid', y > 60);
  mast.classList.toggle('is-light', y > jH - innerHeight - 40);
  const menuOpen = menu.classList.contains('is-open');
  const dy = y - lastY; lastY = y;
  if (menuOpen || y < jH - innerHeight + 200) { mast.classList.remove('is-hidden'); navAcc = 0; return; }
  if (!dy) return;
  navAcc = Math.sign(dy) === Math.sign(navAcc) ? navAcc + dy : dy;
  if (navAcc > 60) mast.classList.add('is-hidden');
  else if (navAcc < -30) mast.classList.remove('is-hidden');
}
function closeMenu() {
  menu.classList.remove('is-open'); document.body.classList.remove('has-menu');
  toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); menu.setAttribute('aria-hidden', 'true');
}
toggle.addEventListener('click', () => {
  const open = !menu.classList.contains('is-open');
  menu.classList.toggle('is-open', open); document.body.classList.toggle('has-menu', open);
  toggle.setAttribute('aria-expanded', open); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.setAttribute('aria-hidden', !open);
});
addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); closeLb(); } });
/* if the menus and the centre name cannot sit side by side (narrow window, zoom, large text, fonts still loading), use the menu button */
const navIn = $('.mast .nav__in'), navL = $('.nav__links--l'), navR = $('.mast .nav__r'), navB = $('.mast .nav__logo');
function fitNav() {
  if (!navIn || !navL || !navR || !navB) return;
  if (innerWidth <= 1180) { mast.classList.remove('is-tight'); return; }
  /* measure with the menus showing; only un-hide them first if they are hidden now */
  if (mast.classList.contains('is-tight')) mast.classList.remove('is-tight');
  const cs = getComputedStyle(navIn), gap = parseFloat(cs.columnGap) || 0;
  const need = 2 * Math.max(navL.scrollWidth, navR.scrollWidth) + navB.offsetWidth + 2 * gap + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
  mast.classList.toggle('is-tight', need > navIn.clientWidth);
}
/* measured from a ResizeObserver, which runs after layout, so the first paint is not held up by a forced reflow */
if (navIn && 'ResizeObserver' in window) new ResizeObserver(() => fitNav()).observe(navIn);
else { addEventListener('resize', fitNav); fitNav(); }
document.fonts && document.fonts.ready.then(() => requestAnimationFrame(fitNav));
const secIO = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const map = { start: 'about', where: 'about', florence: 'projects', videos: 'updates' };
  const id = map[en.target.id] || en.target.id;
  $$('.nav__links a,.bnav a').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
}), { rootMargin: '-45% 0px -50% 0px' });
['home', 'start', 'about', 'where', 'services', 'projects', 'florence', 'updates', 'videos', 'contact'].forEach(id => { const el = $('#' + id); el && secIO.observe(el); });

/* ---------------- cursor + magnetic ---------------- */
if (fine && !reduced) {
  const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring');
  if (cur && dot && ring) {
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; }, { passive: true });
    (function loop() { const dx = mx - rx, dy = my - ry; if (dx * dx + dy * dy > .01) { rx += dx * .16; ry += dy * .16; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; } requestAnimationFrame(loop); })();
    document.addEventListener('pointerover', e => cur.classList.toggle('is-hover', !!e.target.closest('a,button,.rc,.ocard,.vcard,summary,select,input,textarea')));
  }
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .28}px)`; });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  });
}

/* ---------------- visiting card ---------------- */
const vcard = $('#vcard'), vin = $('.vcard__inner', vcard);
let flipped = false, vrx = 0, vry = 0;
const setCard = () => { vin.style.transform = `rotateY(${(flipped ? 180 : 0) + vry}deg) rotateX(${vrx}deg)`; };
const flip = () => { flipped = !flipped; vcard.classList.toggle('is-flipped', flipped); setCard(); };
let turned = false;
vcard.addEventListener('click', () => { turned = true; flip(); });
new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); setTimeout(() => { if (!turned) { turned = true; flip(); } }, reduced ? 0 : 1300); }, { threshold: .75 }).observe(vcard);
vcard.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turned = true; flip(); } });
if (fine && !reduced) {
  vcard.addEventListener('pointermove', e => {
    const b = vcard.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    vry = x * 16; vrx = -y * 12; vin.style.transition = 'transform .2s ease-out'; setCard();
    $$('.vcard__shine', vcard).forEach(s => s.style.setProperty('--sx', `${x * 60}%`));
  });
  vcard.addEventListener('pointerleave', () => { vrx = vry = 0; vin.style.transition = ''; setCard(); });
  vcard.addEventListener('pointerdown', () => vin.style.transition = '');
}
$('#saveContact').addEventListener('click', e => {
  e.preventDefault();
  const v = vcard();
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard' })); a.download = 'K-Vaikunthan-SAI-Properties.vcf'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

/* ---------------- call and email: phones open their own apps; computers get options that always work ---------------- */
const MAIL = site.email, TEL = site.phoneDisplay;
const onPhone = () => matchMedia('(pointer:coarse)').matches;
const gmail = (su, body) => `https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`;
const reach = $('#reach');
function openReach(kind) {
  const call = kind === 'call', val = call ? TEL : MAIL, a = $('#reachA'), b = $('#reachB'), cp = $('#reachC');
  $('#reachL').textContent = call ? 'Call or message us' : 'Email us'; $('#reachT').textContent = val;
  a.textContent = call ? 'Message on WhatsApp' : 'Write in Gmail'; a.href = call ? waText('Hello SAI Properties, please call me back.') : gmail('Property enquiry', 'Hello SAI Properties,\n\n');
  b.textContent = call ? 'Call from this computer' : 'Use my email app'; b.href = call ? 'tel:' + site.phone : 'mailto:' + MAIL;
  cp.textContent = call ? 'Copy number' : 'Copy email address';
  cp.onclick = async () => { try { await navigator.clipboard.writeText(val); } catch { const t = document.createElement('textarea'); t.value = val; reach.append(t); t.select(); document.execCommand('copy'); t.remove(); } cp.textContent = 'Copied'; };
  reach.showModal();
}
addEventListener('click', e => {
  const l = e.target.closest && e.target.closest('a[href^="tel:"],a[href^="mailto:"]'); if (!l || l.id === 'reachB' || l.closest('#fStatus') || onPhone()) return;
  e.preventDefault(); e.stopPropagation(); openReach(l.href.startsWith('tel:') ? 'call' : 'mail');
}, true);
reach.addEventListener('click', e => { if (e.target === reach || e.target.closest('.reach__x')) reach.close(); });

/* ---------------- form ---------------- */
const form = $('#ctForm'), fStatus = $('#fStatus');
function check() {
  let ok = true, first = null;
  [['f-name', v => v.trim().length > 1], ['f-email', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)], ['f-msg', v => v.trim().length > 2]].forEach(([id, fn]) => {
    const el = $('#' + id), bad = !fn(el.value), err = el.parentElement.querySelector('.err');
    el.setAttribute('aria-invalid', bad); if (err) err.hidden = !bad;
    if (bad) { ok = false; first = first || el; }
  });
  if (first) first.focus();
  return ok;
}
const compose = () => {
  const g = id => $('#' + id).value.trim();
  return `Hello SAI Properties,\n\nName: ${g('f-name')}\nEmail: ${g('f-email')}${g('f-phone') ? `\nPhone: ${g('f-phone')}` : ''}${g('f-int') ? `\nInterested in: ${g('f-int')}` : ''}\n\n${g('f-msg')}`;
};
/* the form goes to the client through the Google script, or through Web3Forms (key from the admin panel) when that fails; if neither works, the visitor still gets a way to send it */
const sendBtn = $('#sendMail'), sendLbl = $('span', sendBtn);
/* the buttons stay off until now, so a message sent before this script is ready cannot get lost */
[sendBtn, $('#sendWa')].forEach(b => { b.disabled = false; b.removeAttribute('data-wait'); }); sendLbl.textContent = 'Send message';
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (sendBtn.disabled) return;
  if (!check()) { fStatus.textContent = 'Please fix the highlighted fields.'; return; }
  const g = id => $('#' + id).value.trim(), su = 'Property enquiry from ' + g('f-name');
  sendBtn.disabled = true; sendLbl.textContent = 'Sending'; fStatus.textContent = '';
  const data = { name: g('f-name'), email: g('f-email'), phone: g('f-phone') || 'Not given', interest: g('f-int') || 'Not given', message: g('f-msg'), page: location.origin + location.pathname };
  let sent = false, why = '';
  /* one service: true when it says the message went out; otherwise the reason is kept in why */
  const post = async (who, url, headers, body) => {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch(url, { method: 'POST', signal: stop.signal, headers, body: JSON.stringify(body) }), d = await r.json();
      if (r.ok && d.success === true) return true;
      why = d.message || d.body?.message || 'Error ' + r.status;
    } catch (x) { why = x.name === 'AbortError' ? `No answer from ${who} in 20 seconds.` : `${who} could not be reached.`; }
    finally { clearTimeout(t); }
    return false;
  };
  if ($('#f-hp').value) sent = true; /* a bot filled the hidden field: drop it quietly */
  else {
    /* text/plain, because a Google script cannot answer the browser's permission check for JSON */
    if (MAIL_SCRIPT) sent = await post('The Google script', MAIL_SCRIPT, { 'Content-Type': 'text/plain;charset=utf-8' }, data);
    if (!sent && site.formKey) sent = await post('Web3Forms', 'https://api.web3forms.com/submit', { 'Content-Type': 'application/json', Accept: 'application/json' }, { access_key: site.formKey, subject: su, from_name: 'SAI Properties website', replyto: data.email, ...data });
    else if (!sent && !why) why = 'No contact form key in the admin panel.';
  }
  sendBtn.disabled = false; sendLbl.textContent = 'Send message';
  if (sent) { form.reset(); fStatus.textContent = 'Thank you. Your message has reached us, and we will reply within 24 hours.'; return; }
  const l = document.createElement('a'); l.className = 'link'; l.target = '_blank'; l.rel = 'noopener'; l.textContent = 'Send it from your own email';
  l.href = onPhone() ? `mailto:${MAIL}?subject=${encodeURIComponent(su)}&body=${encodeURIComponent(compose())}` : gmail(su, compose());
  fStatus.replaceChildren('Your message did not go out. ', l, ' or use the WhatsApp button.');
  if (['localhost', '127.0.0.1'].includes(location.hostname)) { const n = document.createElement('small'); n.style.cssText = 'display:block;margin-top:8px;font-size:13px'; n.textContent = 'Test note, hidden on the live site: ' + why; fStatus.append(n); }
});
$('#sendWa').addEventListener('click', () => {
  if (!check()) { fStatus.textContent = 'Please fix the highlighted fields.'; return; }
  window.open(waText(compose()), '_blank', 'noopener');
  fStatus.textContent = 'WhatsApp is opening with your message. Press send there to reach us.';
});

/* ---------------- video lightbox + oval ---------------- */
const lb = $('#lightbox'), lbIn = $('#lbIn');
function closeLb() { if (lb.hidden) return; lb.hidden = true; lbIn.innerHTML = ''; lenis && lenis.start(); }
const ytFrame = () => { const f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/_Zob0a89-Ew?autoplay=1&rel=0&modestbranding=1&playsinline=1'; f.title = 'Azizi Venice, Dubai: video tour'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; return f; };
/* the tour plays inside its own frame on the page */
const vmainEl = $('#vmain');
const tour = { id: '_Zob0a89-Ew', t: 'Azizi Venice video tour' };
/* put another film in the main frame; play it at once when the visitor picked that film */
function setTour(id, t, im, play) {
  tour.id = id; tour.t = t; const f = vmainEl.querySelector('iframe'); f && f.remove(); vmainEl.classList.remove('is-playing');
  const pic = vmainEl.querySelector('img'); pic.src = im; pic.alt = t; $('#vTag').textContent = t; $('#vPlay').setAttribute('aria-label', 'Play ' + t);
  if (play) playTour(false);
}
$$('#vDev button').forEach(b => b.addEventListener('click', () => {
  $$('#vDev button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.vlist').forEach(l => l.hidden = l.dataset.v !== b.dataset.v);
  setTour(b.dataset.yt, b.dataset.t, b.dataset.im, false);
}));
$$('.vy').forEach(b => b.addEventListener('click', () => { setTour(b.dataset.yt, b.dataset.t, b.querySelector('img').src, true); vmainEl.getBoundingClientRect().top < 70 && goTo('#vmain'); }));
function playTour(muted) {
  if (vmainEl.classList.contains('is-playing')) return;
  const f = ytFrame(); f.title = tour.t;
  f.src = `https://www.youtube-nocookie.com/embed/${tour.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1` + (muted ? `&mute=1&loop=1&playlist=${tour.id}&enablejsapi=1` : '');
  f.addEventListener('load', () => setTimeout(() => f.classList.add('is-live'), 700));
  vmainEl.classList.add('is-playing'); vmainEl.append(f);
}
$('#vPlay').addEventListener('click', () => playTour(false));
/* the tour starts by itself, muted, once it is on screen; the cover stays underneath until the player is ready */
let vVis = false, tourAsked = false;
function tourGo() { if (tourAsked) return; tourAsked = true; settled(() => { tourAsked = false; if (vVis) playTour(true); }); }
if (!reduced) new IntersectionObserver(es => { if (es[0].intersectionRatio >= .4 && !vmainEl.classList.contains('is-playing')) tourGo(); }, { threshold: .4 }).observe(vmainEl);
/* the muted tour only plays while it is on screen */
new IntersectionObserver(es => {
  vVis = es[0].isIntersecting;
  const f = vmainEl.querySelector('iframe[src*="enablejsapi"]');
  if (f && f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: vVis ? 'playVideo' : 'pauseVideo', args: [] }), '*');
}).observe(vmainEl);
/* each Facebook player fades in over its real cover once it has loaded */
const reelFs = $$('.vreel iframe[data-src]');
let vidNear = false, reelBusy = false;
const loadReel = f => new Promise(res => {
  if (f.src) return res();
  const t = setTimeout(res, 2500);
  f.addEventListener('load', () => { clearTimeout(t); setTimeout(() => f.classList.add('is-live'), 900); res(); }, { once: true });
  f.src = f.dataset.src;
});
function pumpReels() {
  if (reelBusy || !vidNear) return;
  const f = reelFs.find(x => !x.src); if (!f) return;
  reelBusy = true;
  settled(() => { if (!vidNear) { reelBusy = false; return; } loadReel(f).then(() => { reelBusy = false; pumpReels(); }); });
}
const vidSec = $('#videos');
if (vidSec && reelFs.length) new IntersectionObserver(es => { vidNear = es[0].isIntersecting; pumpReels(); }).observe(vidSec);
/* a tap on a cover that has not loaded yet loads that player straight away */
$$('.vreel').forEach(v => v.addEventListener('click', () => { const f = v.querySelector('iframe[data-src]'); if (f && !f.src) loadReel(f); }));
/* links on the visiting card open without flipping it */
$$('#vcard a').forEach(a => { a.addEventListener('click', e => e.stopPropagation()); a.addEventListener('keydown', e => e.stopPropagation()); });
/* "Watch the film" in About opens the same tour full screen */
function openFilm() { lbIn.innerHTML = ''; lbIn.append(ytFrame()); lb.hidden = false; lenis && lenis.stop(); $('.lightbox__x').focus(); }
$('.lightbox__x').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
const vimg = $('#vmain img');
vimg && vimg.addEventListener('error', function () { this.src = 'https://img.youtube.com/vi/_Zob0a89-Ew/hqdefault.jpg'; }, { once: true });
const ovalVid = $('#ovalVid');
if (ovalVid) ovalVid.muted = true;
function startOval() { if (!reduced && ovalVid) ovalVid.play().catch(() => {}); }
ovalVid && new IntersectionObserver(es => { if (!ovalStarted) return; es[0].isIntersecting ? startOval() : ovalVid.pause(); }).observe(ovalVid);
$('#ovalPlay').addEventListener('click', openFilm);

/* ---------------- the map loads once the visitor is getting close to it ---------------- */
const mapF = document.querySelector('.map iframe[data-src]');
if (mapF) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); settled(() => { mapF.src = mapF.dataset.src; }); }, { rootMargin: '900px 0px' }).observe(mapF);

/* ---------------- sections off screen pause their CSS animations ---------------- */
const idleIO = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle('is-idle', !en.isIntersecting)), { rootMargin: '200px 0px' });
document.querySelectorAll('main > section, main > div[id], footer').forEach(s => idleIO.observe(s));

/* ---------------- main loop ---------------- */
let lastScroll = -1, needs = true, lastMove = 0, waveY = -1, moving = false;
/* heavy embeds start only once the page has stopped moving for a moment, so they never cut into a scroll */
function settled(fn) { const chk = () => (performance.now() - lastMove > 350 && !document.hidden) ? fn() : setTimeout(chk, 200); setTimeout(chk, 200); }
function frame(t) {
  if (lenis) lenis.raf(t);
  const y = scrollY;
  if (y !== lastScroll || needs) {
    dustOn = updateJourney() !== false;
    updateNav(y);
    if (y !== lastScroll) { lastMove = performance.now(); if (!moving) { moving = true; document.body.classList.add('is-scrolling'); } }
    lastScroll = y; needs = false;
  }
  if (moving && y === lastScroll && performance.now() - lastMove > 180) { moving = false; document.body.classList.remove('is-scrolling'); }
  if (dustOn && !reduced) drawDust();
  if (wavesOn && !reduced && y !== waveY) { waveTick(y); waveY = y; }
  tickOffer(t);
  requestAnimationFrame(frame);
}
let rT;
addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { measureJourney(); sizeDust(); layoutRing(); needs = true; }, 120); });
sizeDust();
requestAnimationFrame(frame);

/* awards: film, photo viewer and the larger view */
initAwards({ reduced, lenis });

/* WhatsApp float: only shows once the footer is on screen */
const waFloat = document.querySelector('.wa-float'), waFoot = document.querySelector('.footer');
if (waFloat && waFoot && 'IntersectionObserver' in window) {
  new IntersectionObserver(es => es.forEach(e => waFloat.classList.toggle('is-on', e.isIntersecting)), { rootMargin: '0px 0px -8% 0px' }).observe(waFoot);
} else if (waFloat) waFloat.classList.add('is-on');
}
