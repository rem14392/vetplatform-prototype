(function (P) {
  const LABELS = '.field > label, .form-field > label, label.demo-ctl, label.field, th, dt, .stat-label, .si-label, .sbar-label, .bar-label';
  const CONTROLS = 'button.btn, button.tab, button.demo-btn, button.demo-reset, button.demo-more, .seg > button';
  const cache = { locale: null, size: -1, map: null };

  const clean = (s) => String(s || '').replace(/\s+/g, ' ').replace(/^\+\s*/, '').replace(/[\s*:…]+$/, '').trim().toLowerCase();

  function helpMap() {
    const dict = P.i18n.dict;
    const size = Object.keys(dict.vi).length;
    if (cache.map && cache.locale === P.locale && cache.size === size) return cache.map;
    const map = new Map();
    for (const k in dict.vi) {
      if (!k.startsWith('help.')) continue;
      const label = clean(P.t(k.slice(5)));
      if (label && !map.has(label)) map.set(label, P.t(k));
    }
    Object.assign(cache, { locale: P.locale, size, map });
    return map;
  }

  const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('');
  function labelText(el) {
    const sort = el.querySelector(':scope > .th-sort');
    if (sort) return ownText(sort);
    const own = ownText(el);
    if (own.trim()) return own;
    const first = el.firstElementChild;
    return first && /^(SPAN|STRONG|B)$/.test(first.tagName) && !first.classList.contains('tip-i') ? first.textContent : '';
  }

  P.help = {
    enabled: () => localStorage.getItem('vp.tips') !== '0',
    set(on) { localStorage.setItem('vp.tips', on ? '1' : '0'); document.documentElement.toggleAttribute('data-no-tips', !on); hide(); },
    find: (text) => helpMap().get(clean(text)) || null,
    decorate(root) {
      if (!root || !root.querySelectorAll) return;
      for (const el of root.querySelectorAll(LABELS)) {
        if (el.hasAttribute('data-tipped')) continue;
        el.setAttribute('data-tipped', '');
        const text = P.help.find(labelText(el));
        if (!text) continue;
        el.appendChild(P.h('span', { class: 'tip-i', tabindex: '0', role: 'button', 'aria-label': text, 'data-tip': text }, 'i'));
      }
      for (const el of root.querySelectorAll(CONTROLS)) {
        if (el.hasAttribute('data-tipped')) continue;
        el.setAttribute('data-tipped', '');
        const text = P.help.find(ownText(el) || el.textContent);
        if (text && !el.title) el.setAttribute('data-tip', text);
      }
    },
  };

  let bubble = null, anchor = null, pinned = false;
  function show(target, pin) {
    if (!P.help.enabled()) return;
    if (!bubble) { bubble = P.h('div', { class: 'tip-bubble', role: 'tooltip', id: 'tip-bubble' }); document.body.appendChild(bubble); }
    anchor = target;
    pinned = !!pin;
    bubble.textContent = target.getAttribute('data-tip');
    bubble.style.display = 'block';
    const r = target.getBoundingClientRect(), b = bubble.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - b.width - 8, r.left + r.width / 2 - b.width / 2));
    const below = r.bottom + 8 + b.height < window.innerHeight;
    bubble.style.left = left + 'px';
    bubble.style.top = (below ? r.bottom + 8 : r.top - b.height - 8) + 'px';
    target.setAttribute('aria-describedby', 'tip-bubble');
  }
  function hide() {
    if (anchor) anchor.removeAttribute('aria-describedby');
    anchor = null;
    pinned = false;
    if (bubble) bubble.style.display = 'none';
  }

  P.help.install = () => {
    if (!window.MutationObserver) return;
    document.documentElement.toggleAttribute('data-no-tips', !P.help.enabled());
    const tipOf = (e) => e.target.closest && e.target.closest('[data-tip]');
    document.addEventListener('mouseover', (e) => { const t = tipOf(e); if (t && t !== anchor) show(t); else if (!t && anchor && !pinned) hide(); });
    document.addEventListener('focusin', (e) => { const t = tipOf(e); if (t) show(t); else hide(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && anchor) hide(); });
    document.addEventListener('click', (e) => {
      const icon = e.target.closest && e.target.closest('.tip-i');
      if (!icon) { if (pinned) hide(); return; }
      e.preventDefault();
      e.stopPropagation();
      if (anchor === icon && pinned) hide(); else show(icon, true);
    }, true);
    window.addEventListener('scroll', hide, true);
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; P.help.decorate(document.body); });
    }).observe(document.body, { childList: true, subtree: true });
    P.help.decorate(document.body);
  };
})(window.P);
