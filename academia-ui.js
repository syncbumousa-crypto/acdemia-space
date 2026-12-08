/* =====================================================================
   مكوّناتُ أكاديميا الجاهزة (ROADMAP-MCP2 م٣) — تُحقن في كلّ صفحة مساحة
   ---------------------------------------------------------------------
   ليكتب المساعدُ أقلّ ويبقى الشكلُ موحّدًا مع الموقع، بالوضعين الفاتح والداكن:
     <ac-formula> · <ac-steps> · <ac-tree> · <ac-card> · <ac-youtube> · <ac-q> · <ac-page> · <ac-canvas>
   ===================================================================== */
(() => {
  'use strict';
  if (window.customElements == null || customElements.get('ac-formula')) return;
  const CSS = `
:root{--ac-ink:#17203a;--ac-faint:#6b7486;--ac-box:#fff;--ac-line:#17203a;--ac-blue:#1d4fc4;--ac-green:#16784a;--ac-red:#c23a25;--ac-gold:#a87a12;--ac-gold-bg:#f6ecd0;--ac-purple:#7a3fb0;--ac-teal:#2c5e65}
[data-theme="dark"]{--ac-ink:#f1f4ee;--ac-faint:#a9b8ae;--ac-box:#202b26;--ac-line:#cfd8d2;--ac-blue:#93bbff;--ac-green:#8ee3ab;--ac-red:#ff9d88;--ac-gold:#f0c95a;--ac-gold-bg:#3a3420;--ac-purple:#d0a8f5;--ac-teal:#8fd0d8}
[data-theme="dark"]{color-scheme:dark}
:where(html[data-theme="dark"]) :where(body){background:#1f2427;color:#e7ecee}
ac-formula{display:inline-flex;align-items:center;flex-wrap:wrap;gap:3px 5px;direction:ltr;font-size:1.05em;line-height:1.2;color:var(--ac-ink);border:1.4px solid var(--ac-blue);border-radius:10px;padding:6px 10px;background:var(--ac-box)}
ac-formula .acf-s{display:inline-flex;flex-direction:column;align-items:center;vertical-align:top}
ac-formula .acf-s i{font-style:normal;font-weight:600}
ac-formula .acf-s small{font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;font-size:.5em;color:var(--ac-faint);direction:rtl;max-width:9em;text-align:center;line-height:1.2;margin-top:2px}
ac-formula .acf-op{color:var(--ac-faint)}
ac-formula .acf-fr{display:inline-flex;flex-direction:column;align-items:center}
ac-formula .acf-fr>span:first-child{border-bottom:1.4px solid currentColor;padding:0 4px 2px}
ac-formula .acf-fr>span:last-child{padding:2px 4px 0}
ac-formula .acf-fr>span{display:inline-flex;align-items:flex-start;gap:3px}
.acf-blue{color:var(--ac-blue)}.acf-green{color:var(--ac-green)}.acf-red{color:var(--ac-red)}.acf-gold{color:var(--ac-gold)}.acf-purple{color:var(--ac-purple)}.acf-ink{color:var(--ac-ink)}.acf-teal{color:var(--ac-teal)}
ac-steps{display:block}
ac-steps ol,ac-steps ul{list-style:none;margin:0;padding:0;counter-reset:acs;display:grid;gap:8px}
ac-steps li{counter-increment:acs;display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start}
ac-steps li::before{content:counter(acs);display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1.4px solid var(--ac-blue);color:var(--ac-blue);font-size:13px}
ac-tree{display:block;overflow-x:auto;padding:8px 0}
ac-tree ul{display:flex;justify-content:center;gap:14px;margin:0;padding:18px 0 0;position:relative;list-style:none}
ac-tree>ul{padding-top:0}
ac-tree li{display:flex;flex-direction:column;align-items:center;position:relative;padding:18px 4px 0}
ac-tree>ul>li{padding-top:0}
ac-tree li::before,ac-tree li::after{content:"";position:absolute;top:0;width:50%;height:18px;border-top:1.6px solid var(--ac-line)}
ac-tree li::before{right:50%}ac-tree li::after{left:50%;border-left:1.6px solid var(--ac-line)}
ac-tree li:first-child::before,ac-tree li:last-child::after{border-top:0}
ac-tree li:only-child::before{display:none}ac-tree li:only-child::after{border-top:0}
ac-tree>ul>li::before,ac-tree>ul>li::after{display:none}
ac-tree ul ul::before{content:"";position:absolute;top:0;left:50%;height:18px;border-left:1.6px solid var(--ac-line)}
ac-tree li>:first-child:not(ul){color:var(--ac-ink);border:1.6px solid var(--ac-line);border-radius:10px;padding:5px 12px;background:var(--ac-box);text-align:center;white-space:nowrap}
ac-card{display:inline-grid;perspective:900px;cursor:pointer;min-width:180px}
ac-card .acc-i{display:grid;transition:transform .45s;transform-style:preserve-3d}
ac-card.is-flip .acc-i{transform:rotateY(180deg)}
ac-card .acc-f,ac-card .acc-b{grid-area:1/1;color:var(--ac-ink);backface-visibility:hidden;border:1.6px solid var(--ac-line);border-radius:12px;padding:12px 14px;background:var(--ac-box)}
ac-card .acc-f{font-weight:600}ac-card .acc-b{transform:rotateY(180deg)}
ac-youtube{display:block;position:relative;aspect-ratio:16/9;max-width:720px;border-radius:12px;overflow:hidden;background:#000 center/cover no-repeat}
ac-youtube iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
ac-q,[data-ac-q]{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 5px;border-radius:999px;font-size:11px;cursor:pointer;color:var(--ac-red);border:1.3px solid var(--ac-red);background:color-mix(in srgb,var(--ac-red) 12%,var(--ac-box));box-sizing:border-box;vertical-align:middle}
ac-q:empty,[data-ac-q]:empty{display:none}
ac-page,[data-ac-page]{cursor:pointer;color:var(--ac-teal);text-decoration:underline;text-underline-offset:3px}
.ac-is-done{opacity:.6}
ac-canvas{display:block;position:fixed;inset:0;overflow:hidden;touch-action:none;contain:strict;cursor:grab;user-select:none;-webkit-user-select:none}
ac-canvas.is-pan{cursor:grabbing}
ac-canvas>.acv-grid{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
ac-canvas>.acv-sheet{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;cursor:auto;user-select:text;-webkit-user-select:text}
ac-canvas.is-sharp>.acv-sheet{will-change:auto}`;
  const st = document.createElement('style'); st.id = 'ac-ui'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  /* المكوّنُ يُعرَّف قبل تحليل الصفحة، فـ‎connectedCallback‎ يأتي قبل أبنائه: يُؤجَّل حتى تكتمل */
  const later = f => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f, { once: true }) : queueMicrotask(f);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* ‏{رمز|معنى|لون} · ((بسط)/(مقام)) · x^n · والمعاملات تُبهت */
  function formula(src) {
    const sym = s => s.replace(/\{([^|{}]+)\|([^|{}]*)(?:\|([a-z]+))?\}/g, (a, x, m, c) =>
      `<span class="acf-s"><i class="acf-${esc(c || 'blue')}">${esc(x).replace(/_(\w+)/, '<sub>$1</sub>').replace(/\^(\w+)/, '<sup>$1</sup>')}</i>${m ? `<small>${esc(m)}</small>` : ''}</span>`);
    let h = src.replace(/\(\(\s*([\s\S]*?)\s*\)\/\(\s*([\s\S]*?)\s*\)\)/g, (a, n, d) => `<span class="acf-fr"><span>${n}</span><span>${d}</span></span>`);
    h = sym(h);
    h = h.replace(/(^|>|\s)([=×÷+\-−≈·])(?=\s|<|$)/g, '$1<span class="acf-op">$2</span>');
    h = h.replace(/\)\^(\w+)/g, ')<sup>$1</sup>');
    return h;
  }
  customElements.define('ac-formula', class extends HTMLElement {
    connectedCallback() { if (this._r) return; this._r = 1; later(() => { this.innerHTML = formula(this.textContent.trim()); }); }
  });
  customElements.define('ac-steps', class extends HTMLElement {});
  customElements.define('ac-tree', class extends HTMLElement {});
  customElements.define('ac-card', class extends HTMLElement {
    connectedCallback() {
      if (this._r) return; this._r = 1; later(() => this.build());
    }
    build() {
      const back = this.innerHTML;
      this.innerHTML = `<div class="acc-i"><div class="acc-f">${esc(this.getAttribute('front') || '')}</div><div class="acc-b">${back}</div></div>`;
      this.tabIndex = 0; this.setAttribute('role', 'button');
      const t = () => this.classList.toggle('is-flip');
      this.addEventListener('click', t); this.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } });
    }
  });
  /* يوتيوب: صورتُه فورًا، والمشغّلُ حين يقترب من النظر — بلا زرّ */
  customElements.define('ac-youtube', class extends HTMLElement {
    connectedCallback() {
      if (this._r) return; this._r = 1;
      const id = (this.getAttribute('id') || this.getAttribute('video') || '').replace(/[^\w-]/g, ''); if (!id) return;
      this.removeAttribute('id'); this.dataset.video = id;
      this.style.backgroundImage = `url("https://i.ytimg.com/vi/${id}/hqdefault.jpg")`;
      const go = () => { if (this.querySelector('iframe')) return; const s = +this.getAttribute('start') || 0;
        this.insertAdjacentHTML('beforeend', `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0${s ? '&start=' + s : ''}" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`); };
      if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '400px' }); io.observe(this); } else go();
    }
  });
  /* ===== لوحٌ يُسحب ويُكبَّر — خفيف =====
     ‏<ac-canvas width="3600"> … </ac-canvas>: يملأ المساحة، والمحتوى ورقةٌ بالعرض المعطى.
     لماذا هو أخفّ من لوحٍ يكتبه كلُّ مساعدٍ بنفسه (قيس على صفحةٍ حقيقيّة):
       · الورقةُ طبقةٌ مركّبة (‎will-change: transform‎): السحبُ تحريكُ طبقةٍ لا إعادةُ رسم — مهما كثرت الظلالُ والتدرّجات
       · كلُّ الحركات تُجمع في إطار رسمٍ واحد (‎requestAnimationFrame‎) لا مع كلّ حدث عجلة
       · النقاطُ تُرسم على ‎<canvas>‎ بقدر الشاشة — لا خلفيةٌ تتغيّر ‎background-size‎ معها (تعيد رسمَ الصفحة كلّها)
       · بعد سكون التكبير تُعاد الطبقةُ حادّةً مرّةً واحدة
       · تغيّرُ حجم المساحة (فتحُ الكتاب أو البنك بجانبها) لا يُعيد «الملاءمة» ولا يرمي موضعَ القارئ — يُبقي مركزَ نظره
     والتكبيرُ من شريط أكاديميا (‎academia.onZoom‎) يُكبّر الورقةَ نفسَها حول المركز */
  customElements.define('ac-canvas', class extends HTMLElement {
    connectedCallback() { if (this._r) return; this._r = 1; later(() => this.build()); }
    build() {
      const W = Math.max(200, +this.getAttribute('width') || 1600), GAP = Math.max(8, +this.getAttribute('grid') || 28);
      const sheet = document.createElement('div'); sheet.className = 'acv-sheet'; sheet.style.width = W + 'px';
      while (this.firstChild) sheet.appendChild(this.firstChild);
      const grid = document.createElement('canvas'); grid.className = 'acv-grid';
      this.append(grid, sheet);
      let s = 1, x = 0, y = 0, base = 1, touched = false, raf = 0, sharpT = 0, vw = 0, vh = 0;
      const g = grid.getContext('2d');
      const drawGrid = () => {
        const dpr = Math.min(2, devicePixelRatio || 1);
        if (grid.width !== Math.round(vw * dpr) || grid.height !== Math.round(vh * dpr)) { grid.width = Math.round(vw * dpr); grid.height = Math.round(vh * dpr); }
        g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, vw, vh);
        let step = GAP * s; while (step < 10) step *= 2;
        const dark = document.documentElement.getAttribute('data-theme') === 'dark';
        g.fillStyle = dark ? 'rgba(207,216,210,.22)' : 'rgba(44,94,101,.32)';
        const r = Math.max(.6, Math.min(1.4, s)), ox = ((x % step) + step) % step, oy = ((y % step) + step) % step;
        for (let a = ox; a < vw; a += step) for (let b = oy; b < vh; b += step) g.fillRect(a - r / 2, b - r / 2, r, r);
      };
      const paint = () => { raf = 0; sheet.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`; drawGrid(); };
      const req = () => { if (!raf) raf = requestAnimationFrame(paint); };
      const sharp = () => { this.classList.remove('is-sharp'); clearTimeout(sharpT);
        sharpT = setTimeout(() => { this.classList.add('is-sharp'); requestAnimationFrame(() => this.classList.remove('is-sharp')); }, 220); };
      const fit = () => { base = Math.min(1.5, (vw - 32) / W) || 1; s = base; x = (vw - W * s) / 2; y = 16; req(); };
      const zoomAt = (n, cx, cy) => { n = Math.min(4, Math.max(.12, n)); const f = n / s; x = cx - (cx - x) * f; y = cy - (cy - y) * f; s = n; req(); sharp(); };
      this.fit = () => { touched = false; fit(); sharp(); };
      this.zoomTo = z => zoomAt(base * z, vw / 2, vh / 2);
      new ResizeObserver(() => {
        const nw = this.clientWidth, nh = this.clientHeight; if (!nw || !nh) return;
        const A = window.academia && academia.anchor && academia.anchor();
        if (!vw || (!touched && !A)) { vw = nw; vh = nh; fit(); return; }
        /* بعد حركة مساحةٍ مجاورة: الحافّةُ الساكنةُ تبقى ساكنة — ما يراه القارئ لا يتحرّك. وإلّا: يبقى المركز */
        if (A) { if (A.side === 'right') x += nw - vw; } else { x += (nw - vw) / 2; y += (nh - vh) / 2; }
        vw = nw; vh = nh; req();
      }).observe(this);
      this.addEventListener('wheel', e => {
        e.preventDefault(); touched = true;
        if (e.ctrlKey || e.metaKey) zoomAt(s * Math.exp(-e.deltaY * .01), e.clientX, e.clientY);
        else { x -= e.deltaX; y -= e.deltaY; req(); }
      }, { passive: false });
      let gs = 1; this.addEventListener('gesturestart', e => { e.preventDefault(); gs = 1; });
      this.addEventListener('gesturechange', e => { e.preventDefault(); touched = true; zoomAt(s * e.scale / gs, e.clientX, e.clientY); gs = e.scale; });
      const pts = new Map(); let pinch = 0;
      const skip = t => t.closest('input,textarea,select,button,a,iframe,video,[contenteditable],ac-card,ac-youtube,[data-ac-q],[data-ac-page],[data-ac-done]');
      this.addEventListener('pointerdown', e => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        if (pts.size === 0 && skip(e.target)) return;
        if (e.pointerType === 'mouse' && e.target !== this && e.target !== sheet && getSelection().toString()) return;
        pts.set(e.pointerId, [e.clientX, e.clientY]); touched = true; this._moved = false;
        if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); }
      });
      this.addEventListener('pointermove', e => {
        const p = pts.get(e.pointerId); if (!p) return;
        if (pts.size === 1) {
          const dx = e.clientX - p[0], dy = e.clientY - p[1];
          if (!this.classList.contains('is-pan')) { if (Math.abs(dx) + Math.abs(dy) < 4) return; this.classList.add('is-pan'); this._moved = true; try { this.setPointerCapture(e.pointerId); } catch (er) {} }
          x += dx; y += dy; pts.set(e.pointerId, [e.clientX, e.clientY]); req();
        } else if (pts.size === 2) {
          pts.set(e.pointerId, [e.clientX, e.clientY]); const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
          if (pinch) zoomAt(s * d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d;
        }
      });
      const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = 0; if (!pts.size) this.classList.remove('is-pan'); };
      this.addEventListener('pointerup', up); this.addEventListener('pointercancel', up);
      /* نقرُ الأرضيّة لا يُعدّ نقرًا على محتوى بعد السحب */
      this.addEventListener('click', e => { if (this._moved) { e.stopPropagation(); e.preventDefault(); } }, true);
      this.addEventListener('dblclick', e => { if (e.target === this || e.target === grid) this.fit(); });
      new MutationObserver(drawGrid).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      if (window.academia && academia.onZoom) {
        academia.onZoom(z => { touched = true; this.zoomTo(+z || 1); });
        /* إن سبق الجسرُ فكبّر الجسمَ (تكبيرٌ محفوظ): يُعاد إلى اللوح */
        const z0 = +academia.zoom() || 1; if (document.body) document.body.style.zoom = '';
        if (z0 !== 1) setTimeout(() => { touched = true; this.zoomTo(z0); }, 80);
      }
    }
  });
  customElements.define('ac-q', class extends HTMLElement {
    connectedCallback() { const k = this.getAttribute('key'); if (k && !this.hasAttribute('data-ac-q')) this.setAttribute('data-ac-q', k); }
  });
  customElements.define('ac-page', class extends HTMLElement {
    connectedCallback() { const s = this.getAttribute('src') || 'book', p = this.getAttribute('page') || '1'; if (!this.hasAttribute('data-ac-page')) this.setAttribute('data-ac-page', s + ':' + p); }
  });
})();
