(function (P) {
  const UI = P.ui, h = P.h;
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs, ...kids) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    for (const k of kids.flat()) if (k != null) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k);
    return e;
  };
  P.svgEl = svgEl;

  // ---- motion: numbers ease from their previous value instead of jumping ---
  const last = {};
  let queue = [];
  const reduced = () => !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  P.motion = {
    track(key, to, step) { queue.push({ key, to, step }); },
    run() {
      const items = queue;
      queue = [];
      const animate = window.requestAnimationFrame && !reduced();
      for (const it of items) {
        const from = it.key in last ? last[it.key] : 0;
        last[it.key] = it.to;
        if (!animate || from === it.to) continue;
        it.step(from);
        const t0 = performance.now(), dur = 700;
        const frame = (now) => {
          const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          it.step(p >= 1 ? it.to : from + (it.to - from) * e);
          if (p < 1) window.requestAnimationFrame(frame);
        };
        window.requestAnimationFrame(frame);
      }
    },
  };
  UI.num = (value, fmt, key) => {
    fmt = fmt || ((v) => P.fmt.num(Math.round(v)));
    const el = h('span', { class: 'num' }, fmt(value));
    if (key) P.motion.track('num:' + key, value, (v) => { el.textContent = fmt(v); });
    return el;
  };

  // 0-100 where higher is better; the number and verdict stay readable without colour
  UI.gauge = (score, size, key) => {
    const r = 52, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, score));
    const lvl = v >= 75 ? 'good' : v >= 50 ? 'warn' : 'bad';
    const dash = (x) => (c * x) / 100 + ' ' + c;
    const fill = svgEl('circle', { cx: 60, cy: 60, r, class: 'gauge-fill', 'stroke-dasharray': dash(v), transform: 'rotate(-90 60 60)' });
    const num = svgEl('text', { x: 60, y: 66, 'text-anchor': 'middle', class: 'gauge-num' }, String(Math.round(v)));
    if (key) P.motion.track('gauge:' + key, v, (x) => { fill.setAttribute('stroke-dasharray', dash(x)); num.textContent = String(Math.round(x)); });
    return svgEl('svg', { viewBox: '0 0 120 120', width: size || 132, height: size || 132, class: 'gauge gauge-' + lvl, role: 'img', 'aria-label': Math.round(v) + '/100' },
      svgEl('circle', { cx: 60, cy: 60, r, class: 'gauge-track' }), fill, num,
      svgEl('text', { x: 60, y: 84, 'text-anchor': 'middle', class: 'gauge-max' }, '/ 100'));
  };

  // ---- line chart -----------------------------------------------------------
  const niceMax = (v) => { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); return Math.ceil(v / p / 0.5) * 0.5 * p; };
  UI.lineChart = ({ labels, series, fmt, min, max, target, title }) => {
    fmt = fmt || P.fmt.compact;
    const W = 640, H = 230, L = 52, R = 30, T = 18, B = 30;
    const all = series.flatMap((s) => s.values).filter((v) => v != null);
    const lo = min != null ? min : 0, hi = max != null ? max : niceMax(Math.max(...all, target ? target.value : 0));
    const x = (i) => L + (i * (W - L - R)) / Math.max(1, labels.length - 1);
    const y = (v) => T + (1 - (v - lo) / Math.max(1e-9, hi - lo)) * (H - T - B);
    const grid = [0, 1, 2, 3, 4].map((i) => { const v = lo + ((hi - lo) * i) / 4; return svgEl('g', null, svgEl('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), class: 'ch-grid' }), svgEl('text', { x: L - 8, y: y(v) + 4, 'text-anchor': 'end', class: 'ch-axis' }, fmt(v))); });
    const every = labels.length > 8 ? 2 : 1;
    const xs = labels.map((l, i) => ((i % every && i !== labels.length - 1) || (every > 1 && i === labels.length - 2) ? null : svgEl('text', { x: x(i), y: H - 8, 'text-anchor': i === labels.length - 1 ? 'end' : i === 0 ? 'start' : 'middle', class: 'ch-axis' }, l)));
    const lines = series.map((s, si) => {
      const pts = s.values.map((v, i) => (v == null ? null : [x(i), y(v)])).filter(Boolean);
      if (!pts.length) return null;
      const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      const area = si === 0 && series.length === 1 ? svgEl('path', { d: d + ' L' + pts[pts.length - 1][0] + ' ' + y(lo) + ' L' + pts[0][0] + ' ' + y(lo) + ' Z', class: 'ch-area ch-' + (s.kind || 'brand') }) : null;
      const dots = s.values.map((v, i) => (v == null ? null : svgEl('circle', { cx: x(i), cy: y(v), r: i === s.values.length - 1 ? 5 : 3, class: 'ch-dot ch-' + (s.kind || 'brand') + (i === s.values.length - 1 ? ' ch-last' : '') }, svgEl('title', null, labels[i] + ': ' + fmt(v)))));
      const lastV = s.values[s.values.length - 1];
      const tag = lastV == null ? null : svgEl('text', { x: x(s.values.length - 1) - 8, y: y(lastV) - 12, 'text-anchor': 'end', class: 'ch-val' }, fmt(lastV));
      return svgEl('g', null, area, svgEl('path', { d, class: 'ch-line ch-' + (s.kind || 'brand') + (s.dashed ? ' ch-dashed' : '') }), dots, tag);
    });
    const goal = target ? svgEl('g', null, svgEl('line', { x1: L, x2: W - R, y1: y(target.value), y2: y(target.value), class: 'ch-target' }), svgEl('text', { x: L + 6, y: y(target.value) - 6, class: 'ch-target-label' }, target.label)) : null;
    const summary = series.map((s) => (s.label ? s.label + ': ' : '') + s.values.filter((v) => v != null).map(fmt).join(', ')).join('. ');
    const chart = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'chart', role: 'img', 'aria-label': (title ? title + '. ' : '') + summary, preserveAspectRatio: 'xMidYMid meet' }, grid, xs, goal, lines);
    const legend = series.length > 1 ? h('div', { class: 'ch-legend' }, series.map((s) => h('span', null, h('i', { class: 'ch-key ch-' + (s.kind || 'brand') }), s.label))) : null;
    return h('div', { class: 'chart-wrap' }, chart, legend);
  };

  // ---- stacked horizontal bars: each row splits into coloured parts --------
  UI.stackBars = (rows, opts) => {
    opts = opts || {};
    const fmt = opts.fmt || P.fmt.compact;
    const max = Math.max(1, ...rows.map((r) => P.sum(r.parts, 'value')));
    const kinds = opts.legend || [];
    return h('div', { class: 'sbars' },
      kinds.length ? h('div', { class: 'ch-legend' }, kinds.map((k) => h('span', null, h('i', { class: 'ch-key ch-' + k.kind }), k.label))) : null,
      rows.map((r) => h('div', { class: 'sbar-row' },
        h('div', { class: 'sbar-label' }, r.label),
        h('div', { class: 'sbar-track', role: 'img', 'aria-label': r.parts.map((p) => p.label + ' ' + fmt(p.value)).join(', ') },
          r.parts.map((p) => (p.value > 0 ? h('div', { class: 'sbar-part ch-bg-' + p.kind, style: 'width:' + (p.value / max) * 100 + '%', title: p.label + ': ' + fmt(p.value) }) : null))),
        h('div', { class: 'sbar-val' }, r.value != null ? r.value : fmt(P.sum(r.parts, 'value'))))));
  };

  // ---- people ---------------------------------------------------------------
  const initials = (name) => String(name || '').replace(/^(BSTY|DS|TS|ThS)\.\s*/i, '').split(/\s+/).filter(Boolean).slice(-2).map((w) => w[0]).join('').toUpperCase();
  const tone = (name) => { let n = 0; for (const ch of String(name)) n = (n * 31 + ch.charCodeAt(0)) % 997; return n % 6; };
  P.initials = initials;
  UI.avatar = (name, cls) => h('span', { class: 'avatar av-' + tone(name) + (cls ? ' ' + cls : ''), 'data-i': initials(name), 'aria-hidden': 'true' });
  UI.person = (userId) => { const name = P.userName(userId); return name ? h('span', { class: 'person' }, UI.avatar(name, 'avatar-sm'), h('span', null, name)) : ''; };

  // ---- empty states ----------------------------------------------------------
  UI.empty = (text, action, opts) => {
    opts = opts || {};
    const kind = opts.kind || 'neutral';
    return h('div', { class: 'empty empty-' + kind },
      h('div', { class: 'empty-art', 'aria-hidden': 'true' }, P.icon(opts.icon || (kind === 'good' ? 'check' : 'inbox'))),
      h('p', null, text || P.t('c.empty')), action || null);
  };
  UI.allClear = (text, action) => UI.empty(text, action, { kind: 'good', icon: 'shield' });
})(window.P);
