/* =====================================================================
   مكوّناتُ أكاديميا الجاهزة (ROADMAP-MCP2 م٣) — تُحقن في كلّ صفحة مساحة
   ---------------------------------------------------------------------
   ليكتب المساعدُ أقلّ ويبقى الشكلُ موحّدًا مع الموقع، بالوضعين الفاتح والداكن:
     <ac-formula> · <ac-steps> · <ac-tree> · <ac-card> · <ac-youtube> · <ac-q> · <ac-page>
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
.ac-is-done{opacity:.6}`;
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
  customElements.define('ac-q', class extends HTMLElement {
    connectedCallback() { const k = this.getAttribute('key'); if (k && !this.hasAttribute('data-ac-q')) this.setAttribute('data-ac-q', k); }
  });
  customElements.define('ac-page', class extends HTMLElement {
    connectedCallback() { const s = this.getAttribute('src') || 'book', p = this.getAttribute('page') || '1'; if (!this.hasAttribute('data-ac-page')) this.setAttribute('data-ac-page', s + ':' + p); }
  });
})();
