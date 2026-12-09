(function (P) {
  const UI = (P.ui = {});
  const viewState = {};
  P.vs = (key, init) => (viewState[key] = viewState[key] === undefined ? init : viewState[key]);
  P.vsSet = (key, v) => { viewState[key] = v; };

  // ---- hyperscript --------------------------------------------------------
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'style') el.setAttribute('style', v);
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'selected') el[k] = v;
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    append(el, kids);
    return el;
  }
  function append(el, kids) {
    for (const k of kids) {
      if (k == null || k === false) continue;
      if (Array.isArray(k)) append(el, k);
      else el.appendChild(k.nodeType ? k : document.createTextNode(String(k)));
    }
  }
  P.h = h;

  // ---- status tags, styled after GMP material status labels ---------------
  const KINDS = {
    good: ['ACTIVE', 'RELEASED', 'APPROVED', 'COMPLETED', 'CONFIRMED', 'PAID', 'POSTED', 'DELIVERED', 'RETAINED', 'PASSED', 'PASS', 'QUALIFIED', 'VALID', 'CLOSED', 'RESOLVED', 'RECEIVED', 'OPEN_PERIOD', 'LOW', 'DONE', 'PUBLISHED', 'OK', 'IN_CALIBRATION', 'INVOICED', 'MATCHED', 'ISSUED', 'ACCEPTED', 'WON', 'YES', 'HEALTHY', 'SIGNED', 'REACTIVATED', 'EFFECTIVE'],
    warn: ['QUARANTINE', 'PENDING', 'PENDING_APPROVAL', 'PENDING_QC', 'PENDING_QA', 'IN_REVIEW', 'AWAITING_REVIEW', 'RESIGNING', 'ON_LEAVE', 'AT_RISK', 'MEDIUM', 'EXPIRING', 'SUBMITTED', 'SCHEDULED', 'PLANNED', 'PARTIALLY_DELIVERED', 'PARTIALLY_RECEIVED', 'PARTIALLY_PAID', 'ACCESS_RESTRICTED', 'VERIFYING', 'ON_HOLD', 'DUE_SOON', 'UNVERIFIED', 'INACTIVE', 'CALCULATED', 'PAYABLE', 'IN_PROCESS', 'INVESTIGATING', 'WATCH', 'SOFT_BLOCK', 'DEGRADED', 'RETRYING'],
    bad: ['REJECTED', 'BLOCKED', 'EXPIRED', 'RECALLED', 'CANCELLED', 'TERMINATED', 'SUSPENDED', 'CHURNED', 'CRITICAL', 'HIGH', 'OVERDUE', 'FAILED', 'FAIL', 'REVOKED', 'ACCESS_REVOKED', 'ESCALATED', 'ERROR', 'LOST', 'OUT_OF_CALIBRATION', 'DISQUALIFIED', 'REVERSED', 'OOS', 'NO', 'DOWN', 'DEAD_LETTER', 'OBSOLETE'],
    info: ['DRAFT', 'INITIATED', 'IN_PROGRESS', 'OPEN', 'NEW', 'LEAD', 'RISK_ASSESSMENT', 'SUCCESSOR_ASSIGNMENT', 'KNOWLEDGE_TRANSFER', 'DEALER_COMMUNICATION', 'ALLOCATED', 'SETTLEMENT', 'QUALIFYING', 'PROPOSAL', 'NEGOTIATION', 'SENT', 'IN_EXECUTION', 'RECONCILING', 'EXCEPTION_APPROVED', 'IN_TRANSIT', 'DISPATCHED', 'PICKING'],
  };
  const kindOf = {};
  for (const k in KINDS) for (const c of KINDS[k]) kindOf[c] = k;
  UI.kind = (code) => kindOf[code] || 'neutral';
  UI.setKind = (code, kind) => { kindOf[code] = kind; };
  UI.badge = (code, label, kind) => (code == null || code === '' ? '' : h('span', { class: 'tag tag-' + (kind || UI.kind(code)) }, label || P.ts(code)));
  UI.yesno = (v) => UI.badge(v ? 'YES' : 'NO', P.t(v ? 'c.yes' : 'c.no'), v ? 'good' : 'neutral');

  // ---- layout helpers -----------------------------------------------------
  UI.btn = (label, onclick, kind, attrs) => h('button', Object.assign({ class: 'btn ' + (kind ? 'btn-' + kind : ''), type: 'button', onclick }, attrs || {}), label);
  UI.link = (label, href) => h('a', { href, class: 'lnk' }, label);
  UI.page = ({ title, subtitle, actions, body, back }) =>
    h('div', { class: 'page' },
      h('header', { class: 'page-head' },
        h('div', null,
          back ? h('a', { class: 'back', href: back.href }, '‹ ' + back.label) : null,
          h('h1', null, title),
          subtitle ? h('p', { class: 'sub' }, subtitle) : null),
        actions && actions.length ? h('div', { class: 'actions' }, actions) : null),
      body);
  UI.section = (title, body, actions) =>
    h('section', { class: 'panel' },
      title || actions ? h('div', { class: 'panel-head' }, h('h2', null, title || ''), actions ? h('div', { class: 'actions' }, actions) : null) : null,
      h('div', { class: 'panel-body' }, body));
  UI.grid = (cols, ...kids) => h('div', { class: 'grid g' + cols }, kids);
  UI.kv = (pairs) => h('dl', { class: 'kv' }, pairs.filter(Boolean).map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v == null || v === '' ? '—' : v))));
  UI.note = (text, kind) => h('div', { class: 'note note-' + (kind || 'info') }, text);
  UI.stat = (label, value, hint, kind) => h('div', { class: 'stat' + (kind ? ' stat-' + kind : '') }, h('div', { class: 'stat-label' }, label), h('div', { class: 'stat-value' }, value), hint ? h('div', { class: 'stat-hint' }, hint) : null);

  // ---- icons: 24px stroke paths in the Lucide style -----------------------
  const SVG = 'http://www.w3.org/2000/svg';
  const ICONS = {
    home: ['M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'],
    truck: ['M2 6h12v10H2z', 'M14 9h4l3 3.5V16h-7z', 'M6.5 19.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z', 'M17.5 19.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z'],
    shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'm9 12 2 2 4-4'],
    sparkles: ['M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z', 'M19 15l.8 1.9 1.9.8-1.9.8L19 20.4l-.8-1.9-1.9-.8 1.9-.8z'],
    layout: ['M3 3h7v9H3z', 'M14 3h7v5h-7z', 'M14 12h7v9h-7z', 'M3 16h7v5H3z'],
    check: ['M9 11l3 3L22 4', 'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'],
    message: ['M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', 'M8 9h8', 'M8 13h5'],
    bell: ['M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9', 'M10.3 21a1.9 1.9 0 0 0 3.4 0'],
    chart: ['M3 3v18h18', 'm7 15 4-4 3 3 5-6'],
    store: ['M3 9l1.5-5h15L21 9', 'M4 9v11h16V9', 'M3 9h18', 'M9 20v-6h6v6'],
    heart: ['M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z'],
    cart: ['M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 7H6', 'M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z', 'M18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z'],
    box: ['M21 8 12 3 3 8v8l9 5 9-5z', 'M3 8l9 5 9-5', 'M12 13v8'],
    factory: ['M2 21h20', 'M3 21V10l6 4v-4l6 4V4h5v17', 'M7 17h2', 'M12 17h2'],
    flask: ['M9 3h6', 'M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3', 'M7 15h10'],
    wallet: ['M3 7a2 2 0 0 1 2-2h14v4', 'M3 7v11a2 2 0 0 0 2 2h16V9H5a2 2 0 0 1-2-2z', 'M17 14.5h.01'],
    users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M22 21v-2a4 4 0 0 0-3-3.9', 'M16 3.1a4 4 0 0 1 0 7.8'],
    sliders: ['M4 21v-7', 'M4 10V3', 'M12 21v-9', 'M12 8V3', 'M20 21v-5', 'M20 12V3', 'M1 14h6', 'M9 8h6', 'M17 16h6'],
    search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'm21 21-4.3-4.3'],
    chevron: ['m9 18 6-6-6-6'],
    send: ['m22 2-7 20-4-9-9-4z', 'M22 2 11 13'],
    close: ['M18 6 6 18', 'M6 6l12 12'],
    inbox: ['M22 12h-6l-2 3h-4l-2-3H2', 'M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z'],
    map: ['M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z', 'M9 4v14', 'M15 6v14'],
    moon: ['M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z'],
    sun: ['M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z', 'M12 1v2', 'M12 21v2', 'M4.2 4.2l1.4 1.4', 'M18.4 18.4l1.4 1.4', 'M1 12h2', 'M21 12h2', 'M4.2 19.8l1.4-1.4', 'M18.4 5.6l1.4-1.4'],
    menu: ['M3 6h18', 'M3 12h18', 'M3 18h18'],
    logout: ['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', 'm16 17 5-5-5-5', 'M21 12H9'],
    phone: ['M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z'],
    pin: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z', 'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
    calendar: ['M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M16 2v4', 'M8 2v4', 'M3 10h18'],
    more: ['M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z', 'M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z', 'M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z'],
    list: ['M8 6h13', 'M8 12h13', 'M8 18h13', 'M3 6h.01', 'M3 12h.01', 'M3 18h.01'],
    scan: ['M3 7V5a2 2 0 0 1 2-2h2', 'M17 3h2a2 2 0 0 1 2 2v2', 'M21 17v2a2 2 0 0 1-2 2h-2', 'M7 21H5a2 2 0 0 1-2-2v-2', 'M7 12h10'],
    play: ['M5 3l14 9-14 9z'],
    palette: ['M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A1.6 1.6 0 0 1 12 22z', 'M7.5 10.5h.01', 'M12 7.5h.01', 'M16.5 10.5h.01'],
    trend: ['m22 7-8.5 8.5-5-5L2 17', 'M16 7h6v6'],
    signal: ['M2 20h.01', 'M7 20v-4', 'M12 20v-8', 'M17 20V8', 'M22 4v16'],
    battery: ['M2 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z', 'M22 11v2', 'M6 10v4', 'M10 10v4'],
    wifi: ['M5 12.5a10 10 0 0 1 14 0', 'M8.5 16a5 5 0 0 1 7 0', 'M2 9a15 15 0 0 1 20 0', 'M12 20h.01'],
  };
  P.icon = (name, cls) => {
    const svg = document.createElementNS(SVG, 'svg');
    const attrs = { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', class: 'ico' + (cls ? ' ' + cls : '') };
    for (const k in attrs) svg.setAttribute(k, attrs[k]);
    for (const d of ICONS[name] || []) { const p = document.createElementNS(SVG, 'path'); p.setAttribute('d', d); svg.appendChild(p); }
    return svg;
  };

  UI.stats = (...items) => h('div', { class: 'stats' }, items);

  UI.bars = (data, opts) => {
    opts = opts || {};
    const max = Math.max(1, ...data.map((d) => Math.abs(d.value)));
    return h('div', { class: 'bars' }, data.map((d) =>
      h('div', { class: 'bar-row' },
        h('div', { class: 'bar-label' }, d.label),
        h('div', { class: 'bar-track' }, h('div', { class: 'bar-fill bar-' + (d.kind || 'base'), style: 'width:' + Math.max(1, (Math.abs(d.value) / max) * 100) + '%' })),
        h('div', { class: 'bar-val' }, opts.fmt ? opts.fmt(d.value) : P.fmt.num(d.value)))));
  };
  UI.spark = (values, w, hgt) => {
    w = w || 120; hgt = hgt || 28;
    const max = Math.max(...values, 1), min = Math.min(...values, 0);
    const pts = values.map((v, i) => (i / Math.max(1, values.length - 1)) * w + ',' + (hgt - ((v - min) / Math.max(1, max - min)) * hgt)).join(' ');
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + hgt); svg.setAttribute('class', 'spark'); svg.setAttribute('width', w); svg.setAttribute('height', hgt);
    const pl = document.createElementNS(ns, 'polyline');
    pl.setAttribute('points', pts); pl.setAttribute('fill', 'none');
    svg.appendChild(pl);
    return svg;
  };
  // 0-100 score, higher is riskier
  UI.score = (score) => {
    const lvl = score >= 80 ? 'bad' : score >= 60 ? 'bad' : score >= 40 ? 'warn' : 'good';
    return h('div', { class: 'score' }, h('div', { class: 'score-track' }, h('div', { class: 'score-fill bar-' + lvl, style: 'width:' + Math.min(100, score) + '%' })), h('span', { class: 'score-num' }, String(Math.round(score))));
  };
  UI.stepper = (states, current) => {
    const idx = states.indexOf(current);
    return h('ol', { class: 'stepper' }, states.map((s, i) => h('li', { class: i < idx ? 'done' : i === idx ? 'now' : '' }, P.ts(s))));
  };
  UI.timeline = (items) => (items.length ? h('ul', { class: 'timeline' }, items.map((it) => h('li', null, h('div', { class: 'tl-when' }, P.fmt.datetime(it.at)), h('div', { class: 'tl-what' }, it.title, it.by ? h('span', { class: 'muted' }, '  ' + it.by) : null), it.body ? h('div', { class: 'tl-body' }, it.body) : null))) : UI.empty());

  UI.tabs = (tabs, key) => {
    tabs = tabs.filter(Boolean);
    const cur = P.vs('tab:' + key, tabs[0] && tabs[0].key);
    const active = tabs.find((t) => t.key === cur) || tabs[0];
    return h('div', { class: 'tabs' },
      h('div', { class: 'tab-bar', role: 'tablist' }, tabs.map((t) => h('button', { type: 'button', role: 'tab', 'aria-selected': t === active ? 'true' : 'false', class: 'tab' + (t === active ? ' on' : ''), onclick: () => { P.vsSet('tab:' + key, t.key); P.render(); } }, t.label, t.count != null ? h('span', { class: 'count' }, String(t.count)) : null))),
      h('div', { class: 'tab-body', role: 'tabpanel' }, active ? active.render() : null));
  };

  // ---- table with search, sort and paging ---------------------------------
  UI.table = ({ cols, rows, onRow, empty, key, search, pageSize, rowClass }) => {
    key = 'tbl:' + (key || location.hash);
    const st = P.vs(key, { q: '', sort: null, dir: 1, page: 0 });
    cols = cols.filter(Boolean);
    const val = (c, r) => (c.value ? c.value(r) : r[c.key]);
    let view = rows;
    if (st.q) {
      const q = P.norm(st.q);
      view = view.filter((r) => cols.some((c) => { const v = c.text ? c.text(r) : val(c, r); return v != null && typeof v !== 'object' && P.norm(v).includes(q); }));
    }
    if (st.sort != null && cols[st.sort]) {
      const c = cols[st.sort];
      view = view.slice().sort((a, b) => { const x = val(c, a), y = val(c, b); return (typeof x === 'number' && typeof y === 'number' ? x - y : P.collate(x == null ? '' : x, y == null ? '' : y)) * st.dir; });
    }
    const size = pageSize || 12;
    const pages = Math.max(1, Math.ceil(view.length / size));
    if (st.page >= pages) st.page = 0;
    const slice = view.slice(st.page * size, st.page * size + size);
    const redraw = () => P.render();
    const showSearch = search !== false && rows.length > 6;
    return h('div', { class: 'tbl-wrap' },
      showSearch ? h('div', { class: 'tbl-tools' }, h('input', { class: 'inp search', type: 'search', placeholder: P.t('c.search'), value: st.q, 'data-focus': key, oninput: (e) => { st.q = e.target.value; st.page = 0; P.keepFocus(key, e.target); redraw(); } }), h('span', { class: 'muted' }, P.t('c.rows', { n: view.length }))) : null,
      h('div', { class: 'tbl-scroll' },
        h('table', { class: 'tbl' },
          h('thead', null, h('tr', null, cols.map((c, i) => {
            const label = P.lbl(c.label);
            const sort = () => { st.dir = st.sort === i ? -st.dir : 1; st.sort = i; redraw(); };
            return h('th', { scope: 'col', class: c.align === 'right' ? 'r' : null, 'aria-sort': st.sort === i ? (st.dir > 0 ? 'ascending' : 'descending') : null },
              label ? h('button', { type: 'button', class: 'th-sort', onclick: sort }, label, st.sort === i ? h('span', { 'aria-hidden': 'true' }, st.dir > 0 ? ' ▲' : ' ▼') : null) : '');
          }))),
          h('tbody', null, slice.length ? slice.map((r) => h('tr', { class: (onRow ? 'click ' : '') + (rowClass ? rowClass(r) || '' : ''), onclick: onRow ? (e) => { if (!e.target.closest('a,button,input,select')) onRow(r); } : null }, cols.map((c) => h('td', { class: (c.align === 'right' ? 'r' : '') + (c.key === 'code' ? ' nw' : '') }, c.render ? c.render(r) : val(c, r))))) : h('tr', null, h('td', { colspan: cols.length }, st.q ? UI.empty(P.t('c.noMatch'), null, { icon: 'search' }) : empty && empty.nodeType ? empty : UI.empty(empty)))))),
      pages > 1 ? h('div', { class: 'pager' }, UI.btn('‹', () => { st.page = Math.max(0, st.page - 1); redraw(); }, 'ghost'), h('span', null, st.page + 1 + ' / ' + pages), UI.btn('›', () => { st.page = Math.min(pages - 1, st.page + 1); redraw(); }, 'ghost')) : null);
  };
  // keep the caret in a search box across full re-renders
  let focusKey = null, focusPos = 0;
  P.keepFocus = (key, el) => { focusKey = key; focusPos = el.selectionStart; };
  P.restoreFocus = () => {
    if (!focusKey) return;
    const el = document.querySelector('[data-focus="' + focusKey + '"]');
    if (el) { el.focus(); try { el.setSelectionRange(focusPos, focusPos); } catch (e) { /* not a text input */ } }
    focusKey = null;
  };

  // ---- modal --------------------------------------------------------------
  UI.modal = ({ title, body, footer, wide }) => {
    const root = document.getElementById('modal-root');
    const titleId = 'm' + Math.random().toString(36).slice(2, 8);
    const opener = document.activeElement;
    const overlay = h('div', { class: 'overlay', onmousedown: (e) => { if (e.target === overlay) UI.close(); }, onkeydown: trapKeys },
      h('div', { class: 'modal' + (wide ? ' wide' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId },
        h('header', null, h('h2', { id: titleId }, title), h('button', { class: 'x', type: 'button', 'aria-label': P.t('c.close'), onclick: () => UI.close() }, P.icon('close'))),
        h('div', { class: 'modal-body' }, body),
        footer ? h('footer', null, footer) : null));
    overlay.opener = opener;
    root.appendChild(overlay);
    const first = overlay.querySelector('input,select,textarea') || overlay.querySelector('footer .btn-primary, footer .btn-danger, .x');
    if (first && first.focus) first.focus();
    return overlay;
  };
  // Escape closes; Tab stays inside the dialog
  function trapKeys(e) {
    if (e.key === 'Escape') { e.preventDefault(); UI.close(); return; }
    if (e.key !== 'Tab') return;
    const items = [...e.currentTarget.querySelectorAll('button,input,select,textarea,a[href]')].filter((x) => !x.disabled && x.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], end = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
    else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
  }
  UI.close = () => {
    const root = document.getElementById('modal-root');
    const top = root.lastChild;
    if (!top) return;
    root.removeChild(top);
    if (top.opener && top.opener.focus && top.opener.isConnected) top.opener.focus();
  };
  UI.toast = (text, kind) => {
    const root = document.getElementById('toast-root');
    const el = h('div', { class: 'toast toast-' + (kind || 'good') }, text);
    root.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, kind === 'bad' ? 7000 : 3200);
  };

  // ---- forms --------------------------------------------------------------
  const isEmpty = (v) => v == null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && !v.vi);
  function optionList(f, vals, line) {
    let opts = typeof f.options === 'function' ? f.options(vals, line) : f.options;
    if (f.collection) {
      let rows = P.all(f.collection);
      if (f.filter) rows = rows.filter((r) => f.filter(r, vals, line));
      const lab = f.optionLabel || P.label;
      opts = rows.map((r) => ({ value: r.id, label: lab(r, f.collection) }));
    }
    return (opts || []).map((o) => (typeof o === 'object' ? o : { value: o, label: f.optPrefix ? P.t(f.optPrefix + o) : P.ts(o) }));
  }
  function control(f, obj, redraw, vals, line) {
    const set = (v) => { obj[f.name] = v; };
    const ro = f.readonly ? { disabled: true } : {};
    switch (f.type) {
      case 'textarea': return h('textarea', Object.assign({ class: 'inp', rows: f.rows || 3, oninput: (e) => set(e.target.value) }, ro), obj[f.name] || '');
      case 'number': case 'money':
        return h('input', Object.assign({ class: 'inp num', type: 'number', step: f.step || 'any', min: f.min, max: f.max, value: obj[f.name] == null ? '' : obj[f.name], oninput: (e) => set(e.target.value === '' ? null : Number(e.target.value)), onchange: () => { if (line || f.redraw) redraw(); } }, ro));
      case 'date': return h('input', Object.assign({ class: 'inp', type: 'date', value: obj[f.name] || '', oninput: (e) => set(e.target.value) }, ro));
      case 'bool': return h('label', { class: 'chk' }, h('input', Object.assign({ type: 'checkbox', checked: !!obj[f.name], onchange: (e) => { set(e.target.checked); redraw(); } }, ro)), f.checkLabel || '');
      case 'user': case 'select': case 'ref': {
        const opts = f.type === 'user' ? activeUsers() : optionList(f, vals, line);
        return h('select', Object.assign({ class: 'inp', onchange: (e) => { set(e.target.value === '' ? null : e.target.value); if (f.onChange) f.onChange(obj, vals); redraw(); } }, ro),
          h('option', { value: '' }, f.placeholder || P.t('c.choose')),
          opts.map((o) => h('option', { value: o.value, selected: String(obj[f.name]) === String(o.value) }, o.label)));
      }
      case 'i18n': {
        const cur = (obj[f.name] = obj[f.name] && typeof obj[f.name] === 'object' ? obj[f.name] : { vi: obj[f.name] || '', en: '' });
        return h('div', { class: 'i18n-pair' },
          h('label', null, h('span', { class: 'loc' }, 'VI'), h('input', { class: 'inp', value: cur.vi || '', oninput: (e) => { cur.vi = e.target.value; } })),
          h('label', null, h('span', { class: 'loc' }, 'EN'), h('input', { class: 'inp', value: cur.en || '', placeholder: P.t('c.fallbackVi'), oninput: (e) => { cur.en = e.target.value; } })));
      }
      case 'multi': {
        const cur = (obj[f.name] = Array.isArray(obj[f.name]) ? obj[f.name] : []);
        const toggle = (v, on) => { const i = cur.indexOf(v); if (on && i < 0) cur.push(v); if (!on && i >= 0) cur.splice(i, 1); };
        return h('div', { class: 'multi' }, optionList(f, vals, line).map((o) => h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: cur.includes(o.value), onchange: (e) => toggle(o.value, e.target.checked) }), o.label)));
      }
      case 'computed': return h('span', { class: 'computed' }, f.value(line || vals, vals));
      default: return h('input', Object.assign({ class: 'inp', type: f.type === 'password' ? 'password' : 'text', value: obj[f.name] == null ? '' : obj[f.name], placeholder: f.placeholder, oninput: (e) => set(e.target.value) }, ro));
    }
  }
  const activeUsers = () => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m && m.status === 'ACTIVE' && m.type !== 'DEALER' && m.type !== 'PLATFORM'; }).map((u) => ({ value: u.id, label: u.name }));
  const fieldLabel = (f) => P.lbl(f.label) || P.tf(f.name);

  let formSeq = 0;
  UI.form = ({ fields, values, onSubmit, submitLabel, onCancel, inline }) => {
    const vals = Object.assign({}, values || {});
    const errors = {};
    const formId = (formSeq = (formSeq + 1) % 1e6);
    for (const f of fields) {
      if (vals[f.name] === undefined && f.default !== undefined) vals[f.name] = typeof f.default === 'function' ? f.default() : f.default;
      if (f.type === 'lines') vals[f.name] = (vals[f.name] || []).map((l) => Object.assign({}, l));
    }
    const body = h('div', { class: 'form-grid' });
    const visible = (f) => !f.show || f.show(vals);
    function draw() {
      body.textContent = '';
      for (const f of fields) {
        if (!visible(f)) continue;
        if (f.type === 'heading') { body.appendChild(h('h3', { class: 'form-heading' }, P.lbl(f.label))); continue; }
        if (f.type === 'note') { body.appendChild(h('div', { class: 'span2' }, UI.note(typeof f.text === 'function' ? f.text(vals) : f.text, f.kind))); continue; }
        if (f.type === 'lines') { body.appendChild(drawLines(f)); continue; }
        const ctl = control(f, vals, draw, vals);
        const target = /^(INPUT|SELECT|TEXTAREA)$/.test(ctl.tagName) ? ctl : ctl.querySelector && ctl.querySelector('input,select,textarea');
        const id = target ? 'fld-' + formId + '-' + f.name : null;
        if (target) { target.id = id; if (f.type === 'bool') target.setAttribute('aria-label', fieldLabel(f)); }
        body.appendChild(h('div', { class: 'field' + (f.wide || f.type === 'textarea' || f.type === 'i18n' || f.type === 'multi' ? ' span2' : '') },
          h('label', { for: id }, fieldLabel(f), f.required ? h('span', { class: 'req' }, ' *') : null),
          ctl,
          f.hint ? h('div', { class: 'hint' }, typeof f.hint === 'function' ? f.hint(vals) : f.hint) : null,
          errors[f.name] ? h('div', { class: 'err' }, errors[f.name]) : null));
      }
    }
    function drawLines(f) {
      const lines = vals[f.name];
      const sub = f.fields;
      return h('div', { class: 'field span2' },
        h('label', null, fieldLabel(f), f.required ? h('span', { class: 'req' }, ' *') : null),
        h('table', { class: 'tbl lines' },
          h('thead', null, h('tr', null, sub.map((s) => h('th', { class: s.type === 'number' || s.type === 'money' || s.align === 'right' ? 'r' : '' }, fieldLabel(s))), h('th', null, ''))),
          h('tbody', null, lines.map((line, i) => h('tr', null, sub.map((s) => h('td', { class: s.type === 'computed' ? 'r' : '' }, control(s, line, draw, vals, line))), h('td', null, h('button', { type: 'button', class: 'x', 'aria-label': P.t('c.remove'), onclick: () => { lines.splice(i, 1); draw(); } }, '×')))))),
        f.footer ? h('div', { class: 'lines-foot' }, f.footer(vals)) : null,
        UI.btn('+ ' + P.t('c.addLine'), () => { lines.push(f.newLine ? f.newLine(vals) : {}); draw(); }, 'ghost'),
        errors[f.name] ? h('div', { class: 'err' }, errors[f.name]) : null);
    }
    function validate() {
      for (const k in errors) delete errors[k];
      for (const f of fields) {
        if (!visible(f) || !f.name) continue;
        const v = vals[f.name];
        if (f.required && isEmpty(v)) errors[f.name] = P.t('err.REQUIRED');
        else if (f.type === 'lines' && f.required && v.some((l) => f.fields.some((s) => s.required && isEmpty(l[s.name])))) errors[f.name] = P.t('err.LINE_INCOMPLETE');
        else if ((f.type === 'number' || f.type === 'money') && v != null && f.min != null && v < f.min) errors[f.name] = P.t('err.MIN', { min: f.min });
        else if (f.validate) { const code = f.validate(v, vals); if (code) errors[f.name] = P.tAny(['err.' + code]); }
      }
      draw();
      return !Object.keys(errors).length;
    }
    draw();
    const submit = () => { if (validate()) onSubmit(vals); };
    const node = h('form', { class: 'form', onsubmit: (e) => { e.preventDefault(); submit(); } }, body,
      inline ? h('div', { class: 'form-actions' }, onCancel ? UI.btn(P.t('c.cancel'), onCancel, 'ghost') : null, h('button', { class: 'btn btn-primary', type: 'submit' }, submitLabel || P.t('c.save'))) : null);
    return { node, submit, values: vals };
  };
  UI.formModal = ({ title, fields, values, onSubmit, submitLabel, wide, intro }) => {
    const f = UI.form({ fields, values, onSubmit: (v) => { UI.close(); onSubmit(v); } });
    UI.modal({ title, wide: wide || fields.some((x) => x.type === 'lines'), body: [intro ? UI.note(intro) : null, f.node], footer: [UI.btn(P.t('c.cancel'), () => UI.close(), 'ghost'), UI.btn(submitLabel || P.t('c.save'), () => f.submit(), 'primary')] });
  };
  UI.confirm = ({ title, text, onYes, reason, danger, yesLabel }) => {
    const fields = reason ? [{ name: 'reason', type: 'textarea', label: P.t('f.reason'), required: true, wide: true }] : [];
    const f = UI.form({ fields, onSubmit: (v) => { UI.close(); onYes(v.reason); } });
    UI.modal({ title: title || P.t('c.confirm'), body: [text ? h('p', null, text) : null, reason ? f.node : null], footer: [UI.btn(P.t('c.cancel'), () => UI.close(), 'ghost'), UI.btn(yesLabel || P.t('c.confirm'), () => f.submit(), danger ? 'danger' : 'primary')] });
  };
  // electronic signature: re-authentication + meaning + timestamp (demo PIN 1234)
  UI.esign = ({ meaning, entityType, entityId, onSigned }) => {
    const f = UI.form({
      fields: [{ name: 'pin', type: 'password', label: P.t('esign.pin'), required: true, hint: P.t('esign.hint'), validate: (v) => (v === '1234' ? null : 'ESIGN_INVALID') }],
      onSubmit: () => {
        UI.close();
        const sig = P.insert('electronicSignatures', { userId: P.session.userId, meaning, entityType, entityId, signedAt: P.now() });
        P.audit('ELECTRONIC_SIGNATURE', entityType, entityId, { meaning });
        onSigned(sig);
      },
    });
    UI.modal({ title: P.t('esign.title'), body: [UI.note(P.t('esign.text', { name: P.me().name, meaning: P.t('esign.m.' + meaning) }), 'warn'), f.node], footer: [UI.btn(P.t('c.cancel'), () => UI.close(), 'ghost'), UI.btn(P.t('esign.sign'), () => f.submit(), 'primary')] });
  };
  UI.menu = (label, items) => {
    items = items.filter(Boolean);
    if (!items.length) return null;
    const sel = h('select', { class: 'inp menu', 'aria-label': label, onchange: (e) => { const it = items[Number(e.target.value)]; e.target.value = ''; if (it) it.run(); } }, h('option', { value: '' }, label), items.map((it, i) => h('option', { value: i }, it.label)));
    return sel;
  };
})(window.P);
