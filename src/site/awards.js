/* Awards section: the film plays muted while on screen, the viewer turns through the photos, any item opens larger. */
export function initAwards({ reduced, lenis }) {
  const sec = document.getElementById('awards');
  if (!sec) return;
  const $ = s => sec.querySelector(s), $$ = s => [...sec.querySelectorAll(s)];

  /* the film: muted, only while it is on screen */
  const film = $('#awFilm');
  if (film) {
    film.muted = true;
    if (!reduced) new IntersectionObserver(es => { es[0].isIntersecting ? film.play().catch(() => {}) : film.pause(); }, { threshold: .35 }).observe(film);
  }

  /* the larger view */
  const dlg = $('#awDlg'), dlgIn = $('#awDlgIn'), dlgCap = $('#awDlgCap');
  const open = (src, video, cap, alt) => {
    dlgIn.replaceChildren();
    if (video) {
      const v = document.createElement('video');
      Object.assign(v, { src: video, poster: src, controls: true, autoplay: true, playsInline: true });
      v.setAttribute('aria-label', alt || cap);
      dlgIn.append(v); film && film.pause();
    } else {
      const im = document.createElement('img'); im.src = src; im.alt = alt || cap; dlgIn.append(im);
    }
    dlgCap.textContent = cap || '';
    dlg.showModal(); lenis && lenis.stop();
  };
  const close = () => dlg.open && dlg.close();
  dlg.addEventListener('close', () => { dlgIn.replaceChildren(); lenis && lenis.start(); });
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.awdlg__x')) close(); });
  const sound = $('#awSound');
  sound && sound.addEventListener('click', () => open(film.poster, sound.dataset.src, sound.dataset.cap, film.getAttribute('aria-label')));

  /* the viewer */
  const ths = $$('.aw__th'), main = $('#awMain'), blur = $('#awBlur'), stage = $('#awStage'), bar = $('#awBar');
  if (!ths.length || !main) return;
  const N = ths.length, pad = n => String(n).padStart(2, '0');
  let cur = 0, t0 = performance.now(), hold = false, seen = false, playing = null;
  const stopClip = () => { if (playing) { playing.remove(); playing = null; stage.classList.remove('is-video'); } };
  function show(k, user) {
    cur = (k + N) % N; t0 = performance.now(); stopClip();
    const b = ths[cur], d = b.dataset;
    ths.forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    main.classList.add('is-swap');
    setTimeout(() => {
      main.src = d.src; main.alt = d.alt; main.style.objectPosition = d.focus || ''; blur.src = d.src;
      main.classList.remove('is-swap');
    }, 160);
    $('#awCap').textContent = d.cap; $('#awNum').textContent = `${pad(cur + 1)} / ${pad(N)}`;
    stage.classList.toggle('has-video', !!d.video);
    /* keep the chosen thumbnail in view inside its own row, without moving the page */
    const row = b.parentElement; row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
    if (user && d.video) playClip(d);
  }
  function playClip(d) {
    stopClip();
    const v = document.createElement('video');
    Object.assign(v, { src: d.video, poster: d.src, controls: true, autoplay: true, playsInline: true });
    v.className = 'aw__clip'; v.setAttribute('aria-label', d.alt);
    stage.append(v); stage.classList.add('is-video'); playing = v; film && film.pause();
  }
  ths.forEach((b, k) => b.addEventListener('click', () => show(k, true)));
  $('#awPrev').addEventListener('click', () => show(cur - 1));
  $('#awNext').addEventListener('click', () => show(cur + 1));
  $('#awOpen').addEventListener('click', () => { const d = ths[cur].dataset; open(d.src, d.video, d.cap, d.alt); });
  main.addEventListener('click', () => { const d = ths[cur].dataset; d.video ? playClip(d) : open(d.src, '', d.cap, d.alt); });
  $('#awThumbs').addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault(); show(cur + (e.key === 'ArrowRight' ? 1 : -1)); ths[cur].focus();
  });
  /* swipe on the photo */
  let sx = null;
  stage.addEventListener('pointerdown', e => { sx = e.clientX; });
  stage.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) show(cur + (e.clientX < sx ? 1 : -1)); sx = null; });

  /* turns on its own every 5 s while on screen; a pointer, focus, a playing film or the larger view pause it */
  ['pointerenter', 'focusin'].forEach(ev => sec.querySelector('.aw__view').addEventListener(ev, () => hold = true));
  ['pointerleave', 'focusout'].forEach(ev => sec.querySelector('.aw__view').addEventListener(ev, () => hold = false));
  new IntersectionObserver(es => { seen = es[0].isIntersecting; t0 = performance.now(); }, { threshold: .3 }).observe(stage);
  const DUR = 5000;
  (function tick(now) {
    if (seen && !hold && !playing && !dlg.open && !document.hidden && !reduced && !document.body.dataset.smHold) {
      const p = Math.min(1, (now - t0) / DUR);
      bar.style.transform = `scaleX(${p})`;
      if (p >= 1) show(cur + 1);
    } else t0 = now - (parseFloat(bar.style.transform.slice(7)) || 0) * DUR;
    requestAnimationFrame(tick);
  })(performance.now());

  /* the partner band filters the projects by that developer */
  $$('.aw__partners a[data-dev]').forEach(a => a.addEventListener('click', () => {
    const c = [...document.querySelectorAll('#projects .chip')].find(x => x.dataset.f === a.dataset.dev); c && c.click();
  }));

  /* the admin preview asks for one item: bring it into the viewer */
  window.__awShow = i => { const k = ths.findIndex(b => +b.dataset.i === i); if (k >= 0) show(k); };
}
