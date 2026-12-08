/* =====================================================================
   جسرُ أكاديميا — داخل صفحة المساحة (ROADMAP-MCP2 §٤)
   ---------------------------------------------------------------------
   يُحقن أوّلَ شيءٍ في كلّ صفحة مساحة. يعطيها كائنَ ‎academia‎، ويربط
   العلاماتِ الجاهزة (‎data-ac-*‎) بمزايا الموقع بلا سطر برمجة.
   كلُّ نداءٍ رسالةٌ؛ والموقعُ هو من يقرّر وينفّذ.
   ===================================================================== */
(() => {
  'use strict';
  if (window.academia) return;
  const AC = window.__AC__ || {}, ctx = AC.ctx || {};
  const post = m => { try { parent.postMessage(m, '*'); } catch (e) {} };
  let seq = 0; const wait = new Map(), on = {};

  /* نداءٌ ينتظر ردّ الموقع */
  const call = (m, a) => new Promise((res, rej) => {
    const id = 'r' + (++seq); wait.set(id, { res, rej });
    post({ t: 'ac:call', id, m, a: a == null ? null : a });
    setTimeout(() => { if (wait.has(id)) { wait.delete(id); rej(new Error('timeout: ' + m)); } }, 15000);
  });
  const emit = (n, d) => (on[n] || []).forEach(f => { try { f(d); } catch (e) { console.error(e); } });
  const sub = n => cb => { (on[n] || (on[n] = [])).push(cb); };

  window.addEventListener('message', e => {
    if (e.source !== parent) return;
    const d = e.data; if (!d || typeof d !== 'object') return;
    if (d.t === 'ac:res' && wait.has(d.id)) { const w = wait.get(d.id); wait.delete(d.id); d.ok ? w.res(d.data) : w.rej(new Error(d.err || 'error')); }
    else if (d.t === 'ac:ev' && typeof d.n === 'string') {
      if (d.n === 'theme') applyTheme(d.d);
      if (d.n === 'progress') paintDone(d.d);
      if (d.n === 'bank') countQ();
      if (d.n === 'zoom') { ctx.zoom = +d.d || 1; if (!(on.zoom || []).length) applyZoom(ctx.zoom); }
      if (d.n === 'view') ctx.view = d.d;
      /* الحافّةُ الساكنة قبل تغيّر الحجم (فتحُ مساحةٍ بجانبها): الصفحةُ تُبقي ما يراه القارئ مكانه — ‎academia.anchor()‎ */
      if (d.n === 'anchor' && d.d) window.__acAnchor = { side: d.d.side === 'right' ? 'right' : 'left', dw: +d.d.dw || 0, dh: +d.d.dh || 0, at: Date.now() };
      if (d.n === 'folder' && d.d) { const el = document.querySelector('[data-ac-folder="' + String(d.d).replace(/"/g, '') + '"]'); if (el && !(on.folder || []).length) scrollTo({ top: el.getBoundingClientRect().top + scrollY - 8, behavior: 'smooth' }); }   /* لا ‎scrollIntoView‎: يمرّر صفحةَ الموقع من فوقه أيضًا */
      emit(d.n, d.d);
    }
  });

  /* التكبيرُ من شريط المساحة: إن لم تتولَّه الصفحة (‎onZoom‎) يُكبَّر جسمُها */
  function applyZoom(z) { const b = document.body; if (b) b.style.zoom = z === 1 ? '' : String(z); }
  /* موضعُ التمرير يُحفظ عند الموقع فيعود إليه بعد أيّ إعادة رسم */
  let scT = 0; addEventListener('scroll', () => { clearTimeout(scT); scT = setTimeout(() => post({ t: 'ac:scroll', y: scrollY }), 250); }, { passive: true });
  const academia = {
    version: 1,
    page: AC.page, pages: AC.pages || [],
    ready: () => post({ t: 'ac:ready' }),
    theme: () => ctx.theme || 'light', lang: () => ctx.lang || 'ar',
    onTheme: sub('theme'), size: () => ({ w: innerWidth, h: innerHeight }),
    go: page => post({ t: 'ac:nav', page }),
    folders: { set: list => call('folders.set', list), current: () => call('folders.current'), }, onFolder: sub('folder'),
    source: { list: () => call('source.list'), open: (src, page) => call('source.open', { src, page }), text: (src, pages) => call('source.text', { src, pages }) },
    bank: { count: keys => call('bank.count', keys), open: keys => call('bank.open', keys), quiz: keys => call('bank.quiz', keys) },
    progress: { items: (folder, items) => call('progress.items', { folder, items }), done: (key, v = true) => call('progress.done', { key, v: !!v }), get: () => call('progress.get') },
    onProgress: sub('progress'),
    view: () => ctx.view || 'tree', anchor: () => { const a = window.__acAnchor; return a && Date.now() - a.at < 1500 ? a : null; }, onView: sub('view'), zoom: () => ctx.zoom || 1, onZoom: sub('zoom'),
    timer: { start: f => call('timer.start', f), stop: f => call('timer.stop', f) },
    store: { get: k => call('store.get', k), set: (k, v) => call('store.set', { k, v }) },
  };
  Object.freeze(academia.folders); Object.freeze(academia.source); Object.freeze(academia.bank); Object.freeze(academia.progress);
  window.academia = academia;

  /* الوضعُ الداكن واللغة على ‎<html>‎ — فتكفي الصفحةَ قاعدةُ ‎[data-theme="dark"]‎ */
  function applyTheme(t) { const h = document.documentElement; if (h) h.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light'); ctx.theme = t; }
  applyTheme(ctx.theme);

  /* نوافذُ المتصفّح (‎alert‎…) لا تعمل في الغرفة — تُعرض داخل الصفحة بدلها، فلا ينكسر كودٌ يعتمد عليها */
  const toast = msg => {
    const b = document.createElement('div');
    b.textContent = String(msg);
    b.style.cssText = 'position:fixed;inset-inline:16px;bottom:16px;z-index:2147483647;padding:10px 14px;border-radius:10px;background:#14233f;color:#fff;font:14px/1.6 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)';
    (document.body || document.documentElement).appendChild(b); setTimeout(() => b.remove(), 3500);
  };
  window.alert = toast; window.confirm = m => { toast(m); return false; }; window.prompt = m => { toast(m); return null; };

  /* ===== العلاماتُ الجاهزة ===== */
  const doneSet = new Set();
  function paintDone(state) {
    if (state && Array.isArray(state.done)) { doneSet.clear(); state.done.forEach(k => doneSet.add(k)); }
    document.querySelectorAll('[data-ac-done]').forEach(el => {
      const v = doneSet.has(el.getAttribute('data-ac-done'));
      if ('checked' in el) el.checked = v; el.classList.toggle('ac-is-done', v);
    });
  }
  /* شاراتُ الأسئلة (وتُعاد حين يتغيّر البنك) */
  function countQ() {
    const qs = [...document.querySelectorAll('[data-ac-q]')], keys = [...new Set(qs.map(el => el.getAttribute('data-ac-q')))];
    if (keys.length) academia.bank.count(keys).then(n => qs.forEach(el => { const c = n && n[el.getAttribute('data-ac-q')]; if (!el.dataset.acOwn) { if (el.textContent.trim() && !el.dataset.acCnt) { el.dataset.acOwn = 1; return; } el.dataset.acCnt = 1; el.textContent = c ? String(c) : ''; } el.classList.toggle('ac-has-q', !!c); })).catch(() => {});
  }
  function wire() {
    /* المجلداتُ ونقاطُ الاكتمال تُعلن للموقع */
    const fs = [...document.querySelectorAll('[data-ac-folder]')].map((el, i) => ({ key: el.getAttribute('data-ac-folder'), title: el.getAttribute('data-ac-title') || '', num: el.getAttribute('data-ac-num') || String(i + 1) }));
    if (fs.length) academia.folders.set(fs).catch(() => {});
    const byF = {};
    document.querySelectorAll('[data-ac-item]').forEach(el => {
      const f = el.closest('[data-ac-folder]'), fk = f ? f.getAttribute('data-ac-folder') : '';
      (byF[fk] || (byF[fk] = [])).push({ key: el.getAttribute('data-ac-item'), min: +el.getAttribute('data-ac-min') || 0 });
    });
    Object.keys(byF).forEach(fk => academia.progress.items(fk, byF[fk]).catch(() => {}));
    countQ();
    academia.progress.get().then(paintDone).catch(() => {});
  }
  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('[data-ac-page],[data-ac-q],a[href]');
    if (!t) return;
    if (t.hasAttribute('data-ac-page')) { e.preventDefault(); const [src, pg] = t.getAttribute('data-ac-page').split(':'); academia.source.open(src, +pg || 1).catch(() => {}); return; }
    if (t.hasAttribute('data-ac-q')) { e.preventDefault(); academia.bank.open([t.getAttribute('data-ac-q')]).catch(() => {}); return; }
    const h = t.getAttribute('href') || '';
    if (/^#/.test(h)) return;   /* داخل الصفحة نفسِها */
    if (!/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(h)) { if (/\.html?(\?|#|$)/i.test(h)) { e.preventDefault(); academia.go(h); } return; }   /* صفحةٌ أخرى من المساحة */
    if (!t.target) { e.preventDefault(); window.open(t.href, '_blank', 'noopener'); }   /* رابطٌ خارجيّ: تبويبٌ جديد — صفحةُ الموقع لا تتحرّك */
  }, true);
  document.addEventListener('change', e => {
    const el = e.target; if (!el || !el.hasAttribute || !el.hasAttribute('data-ac-done')) return;
    const k = el.getAttribute('data-ac-done'), v = 'checked' in el ? el.checked : !doneSet.has(k);
    v ? doneSet.add(k) : doneSet.delete(k); academia.progress.done(k, v).catch(() => {});
  }, true);
  const boot = () => { wire(); if (ctx.zoom && ctx.zoom !== 1) applyZoom(ctx.zoom); if (ctx.scroll) requestAnimationFrame(() => scrollTo(0, ctx.scroll)); academia.ready(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  /* نبضُ الصفحة: إن انقطع عرف الموقعُ أنّها علّقت */
  setInterval(() => post({ t: 'ac:hb', from: 'page' }), 2000);
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => post({ t: 'ac:hb', from: 'page' }), { once: true }); else post({ t: 'ac:hb', from: 'page' });   /* أوّلُ نبضٍ فورَ رسم الصفحة: تذوب شاشةُ التحميل */
})();
