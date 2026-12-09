(function (P) {
  const KEY = 'vp.db.v3';
  const seeds = {};
  const globals = new Set();
  const packs = new Set();
  const afterSeed = [];
  const subscribers = {};
  let saveTimer = null;

  P.db = {};

  const pad = (n, w) => String(n).padStart(w || 2, '0');
  P.now = () => new Date().toISOString();
  P.days = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + (n || 0));
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  };
  P.today = () => P.days(0);
  P.daysBetween = (a, b) => Math.round((new Date(b || P.today()) - new Date(a)) / 864e5);
  P.id = (prefix) => (prefix || 'x') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  P.sum = (rows, fn) => rows.reduce((s, r) => s + (Number(typeof fn === 'string' ? r[fn] : fn(r)) || 0), 0);
  P.groupBy = (rows, fn) => rows.reduce((m, r) => { const k = typeof fn === 'string' ? r[fn] : fn(r); (m[k] = m[k] || []).push(r); return m; }, {});

  P.store = {
    // rows: array or function returning array; seeding the same collection twice appends.
    // pack rows are merged into saved data; a new pack tag also refreshes its rows already saved
    seed(name, rows, opts) {
      const pack = opts && opts.pack ? String(opts.pack) : null;
      (seeds[name] = seeds[name] || []).push({ rows, pack });
      if (pack) packs.add(pack);
      if (opts && opts.global) globals.add(name);
    },
    isGlobal: (name) => globals.has(name),
    // runs after seeding, on fresh and saved data alike
    afterSeed: (fn) => afterSeed.push(fn),
    init() {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        try { P.db = JSON.parse(raw); } catch (e) { P.db = {}; }
      }
      const fresh = !raw;
      const applied = (P.db._packs = P.db._packs || {});
      for (const name in seeds) {
        const saved = !fresh && P.db[name];
        if (!saved) P.db[name] = [];
        const sources = saved ? seeds[name].filter((src) => src.pack) : seeds[name];
        for (const src of sources) addSeedRows(name, src.rows, saved, saved && !applied[src.pack]);
      }
      for (const pack of packs) applied[pack] = true;
      for (const fn of afterSeed) fn();
      P.db._seq = P.db._seq || {};
      P.store.save();
    },
    save() {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        try { localStorage.setItem(KEY, JSON.stringify(P.db)); } catch (e) { /* quota: keep in memory */ }
      }, 50);
    },
    reset() {
      localStorage.removeItem(KEY);
      localStorage.removeItem('vp.session');
      location.hash = '';
      location.reload();
    },
  };

  function prepare(name, r) {
    if (!globals.has(name) && !r.tenantId) r.tenantId = 't1';
    if (!r.createdAt) r.createdAt = P.now();
    if (r.rev == null) r.rev = 1;
    return r;
  }
  function addSeedRows(name, rows, keepSaved, refresh) {
    const list = P.db[name];
    const at = keepSaved ? new Map(list.map((r, i) => [r.id, i])) : null;
    for (const r of typeof rows === 'function' ? rows() : rows) {
      const i = at ? at.get(r.id) : undefined;
      if (i === undefined) list.push(prepare(name, r));
      else if (refresh) list[i] = prepare(name, r);
    }
  }

  const coll = (name) => (P.db[name] = P.db[name] || []);
  const tenantOf = () => (P.session ? P.session.tenantId : 't1');

  // tenant isolation: every read of a tenant-owned collection is filtered by the active tenant
  P.all = (name) => (globals.has(name) ? coll(name) : coll(name).filter((r) => r.tenantId === tenantOf()));
  P.where = (name, fn) => P.all(name).filter(fn);
  P.find = (name, fn) => P.all(name).find(fn);
  P.get = (name, id) => (id == null ? undefined : P.all(name).find((r) => r.id === id));

  P.insert = (name, row) => {
    row.id = row.id || P.id(name.slice(0, 3));
    if (!globals.has(name)) row.tenantId = tenantOf();
    row.createdAt = row.createdAt || P.now();
    row.createdBy = row.createdBy || (P.session && P.session.userId);
    row.rev = 1;
    coll(name).unshift(row);
    P.store.save();
    return row;
  };
  P.update = (name, id, patch) => {
    const row = P.get(name, id);
    if (!row) P.fail('NOT_FOUND');
    Object.assign(row, patch, { updatedAt: P.now(), updatedBy: P.session && P.session.userId, rev: (row.rev || 1) + 1 });
    P.store.save();
    return row;
  };
  P.remove = (name, id) => {
    const list = coll(name);
    const i = list.findIndex((r) => r.id === id && (globals.has(name) || r.tenantId === tenantOf()));
    if (i >= 0) list.splice(i, 1);
    P.store.save();
  };

  // document numbers: SO-2611-0007
  P.nextNo = (prefix) => {
    const d = new Date();
    const k = tenantOf() + ':' + prefix;
    const n = (P.db._seq[k] = (P.db._seq[k] || 100) + 1);
    return prefix + '-' + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + '-' + pad(n, 4);
  };

  // ---- errors -------------------------------------------------------------
  P.fail = (code, params) => { const e = new Error(code); e.code = code; e.params = params; e.domain = true; throw e; };
  P.errText = (e) => (e && e.domain ? P.tAny(['err.' + e.code], e.params) : P.t('err.UNEXPECTED'));

  // ---- audit (append-only) ------------------------------------------------
  P.audit = (action, entityType, entityId, meta) => {
    coll('auditEvents').unshift({
      id: P.id('aud'), tenantId: tenantOf(), actorUserId: P.session && P.session.userId,
      action, entityType, entityId, meta: meta || null, correlationId: P.trace.current(), occurredAt: P.now(),
    });
    P.store.save();
  };

  // ---- tracing (simulated OpenTelemetry) ----------------------------------
  let currentTrace = null;
  const hex = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  P.trace = {
    current: () => (currentTrace ? currentTrace.id : null),
    start(name, attrs) {
      currentTrace = { id: hex(32), name, tenantId: tenantOf(), userId: P.session && P.session.userId, app: P.session && P.session.app, locale: P.locale, startedAt: P.now(), status: 'OK', spans: [], attrs: attrs || {} };
      P.trace.span('http.server ' + name, 4 + Math.random() * 10);
      return currentTrace;
    },
    span(name, ms, attrs) {
      if (currentTrace) currentTrace.spans.push({ id: hex(16), name, ms: Math.round((ms || 1 + Math.random() * 12) * 10) / 10, attrs: attrs || {} });
    },
    end(error) {
      if (!currentTrace) return null;
      const tr = currentTrace;
      if (error) { tr.status = 'ERROR'; tr.error = error.code || 'UNEXPECTED'; }
      tr.durationMs = Math.round(P.sum(tr.spans, 'ms') * 10) / 10;
      const list = coll('traces');
      list.unshift(tr);
      if (list.length > 300) list.length = 300;
      currentTrace = null;
      P.store.save();
      return tr;
    },
  };

  // ---- events through a transactional outbox ------------------------------
  P.on = (type, fn) => { (subscribers[type] = subscribers[type] || []).push(fn); };
  P.emit = (type, payload) => {
    const msg = { id: P.id('evt'), tenantId: tenantOf(), eventType: type, eventVersion: 1, occurredAt: P.now(), correlationId: P.trace.current(), payload: payload || {}, status: 'PUBLISHED' };
    const list = coll('outboxMessages');
    list.unshift(msg);
    if (list.length > 400) list.length = 400;
    P.trace.span('outbox.insert ' + type, 1.2);
    for (const fn of subscribers[type] || []) {
      P.trace.span('worker.consume ' + type, 3 + Math.random() * 8);
      try { fn(payload || {}, msg); } catch (e) { msg.status = 'FAILED'; msg.error = e.code || String(e.message); }
    }
    P.store.save();
    return msg;
  };

  // ---- notifications: stored as key + params, rendered in the recipient's language
  P.notify = ({ to, role, key, params, link }) => {
    let targets = [];
    if (to) targets = [].concat(to);
    else if (role) targets = P.usersWithRole(role).map((u) => u.id);
    for (const userId of new Set(targets)) {
      if (!userId) continue;
      coll('notifications').unshift({ id: P.id('ntf'), tenantId: tenantOf(), userId, key, params: params || {}, link: link || null, read: false, createdAt: P.now() });
    }
    P.trace.span('notification.dispatch ' + key, 2);
    P.store.save();
  };

  // run a user command inside one trace; domain errors become localized toasts with a correlation id
  P.cmd = (name, fn) => {
    const tr = P.trace.start(name);
    try {
      P.trace.span('db.transaction', 3 + Math.random() * 9);
      const result = fn();
      P.trace.end();
      P.store.save();
      if (P.render) P.render();
      return result === undefined ? true : result;
    } catch (e) {
      P.trace.end(e);
      if (!e.domain) console.error(e);
      P.ui.toast(P.errText(e) + '  (' + P.t('c.correlation') + ' ' + tr.id.slice(0, 8) + ')', 'bad');
      if (P.render) P.render();
      return false;
    }
  };
})(window.P);
