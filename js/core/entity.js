(function (P) {
  const UI = P.ui, h = P.h;
  P.entities = {};
  const byCollection = {};
  P.routes = [];
  P.navItems = [];

  P.route = (app, pattern, render, perm) => P.routes.push({ app, parts: pattern.split('/').filter(Boolean), render, perm });
  P.nav = { add: (item) => P.navItems.push(item) };
  // custom page: P.page({ app, path, nav: { section, order, label }, perm, render(params) })
  P.page = (def) => {
    const app = def.app || 'portal';
    P.route(app, def.path, def.render, def.perm);
    if (def.nav) P.nav.add({ app, section: def.nav.section, order: def.nav.order || 50, label: def.nav.label, href: '#/' + app + '/' + def.path, perm: def.perm });
  };
  P.go = (href) => { location.hash = href; };

  P.href = (key, id) => { const d = P.entities[key]; return d ? '#/' + d.app + '/' + d.path + (id ? '/' + id : '') : '#'; };
  P.label = (row, collection) => {
    if (!row) return '';
    const d = byCollection[collection];
    if (d && d.title) return d.title(row);
    return P.L(row.name) || row.no || row.code || row.title || row.id;
  };
  P.labelOf = (collection, id) => (id ? P.label(P.get(collection, id) || (P.db[collection] || []).find((r) => r.id === id), collection) || id : '');
  P.linkTo = (key, id, text) => {
    const d = P.entities[key];
    if (!d || !id) return text || '';
    const row = P.get(d.collection, id);
    return row ? UI.link(text || d.title(row), P.href(key, id)) : text || id;
  };

  const fieldOf = (def, name) => (def.fields || []).find((f) => f.name === name) || { name };
  // display a field value according to its type
  P.show = (f, row, def) => {
    const v = row[f.name];
    if (f.render) return f.render(row);
    if (v == null || v === '') return '';
    if (f.type === 'multi') return v.map((x) => (f.collection ? P.labelOf(f.collection, x) : f.optPrefix ? P.t(f.optPrefix + x) : P.ts(x))).join(', ');
    if (f.collection) {
      const target = byCollection[f.collection];
      const label = f.optionLabel ? (P.get(f.collection, v) ? f.optionLabel(P.get(f.collection, v)) : v) : P.labelOf(f.collection, v);
      return target && target.detail !== false && P.get(f.collection, v) ? UI.link(label, P.href(target.key, v)) : label;
    }
    switch (f.type) {
      case 'select': return (def && def.statusField === f.name) || f.badge ? UI.badge(v, f.optPrefix ? P.t(f.optPrefix + v) : null) : f.optPrefix ? P.t(f.optPrefix + v) : optLabel(f, v, row);
      case 'money': return P.fmt.money(v, row.currency || f.currency);
      case 'number': return P.fmt.num(v) + (f.unit ? ' ' + f.unit : '');
      case 'date': return P.fmt.date(v);
      case 'datetime': return P.fmt.datetime(v);
      case 'bool': return UI.yesno(v);
      case 'i18n': return P.L(v);
      case 'user': return UI.person(v);
      case 'lines': return P.t('c.rows', { n: v.length });
      default: return String(v);
    }
  };
  function optLabel(f, v, row) {
    if (Array.isArray(f.options)) { const o = f.options.find((x) => typeof x === 'object' && x.value === v); if (o) return o.label; }
    return P.ts(v);
  }
  P.cols = (key, names) => {
    const def = P.entities[key];
    return names.map((n) => {
      if (typeof n === 'object') return n;
      const f = fieldOf(def, n);
      const numeric = f.type === 'money' || f.type === 'number';
      return { key: n, label: () => P.lbl(f.label) || P.tf(n), align: numeric ? 'right' : null, render: (r) => P.show(f, r, def), text: (r) => (f.collection ? P.labelOf(f.collection, r[n]) : f.type === 'i18n' ? P.L(r[n]) : f.type === 'select' ? (r[n] == null ? '' : f.optPrefix ? P.t(f.optPrefix + r[n]) : P.ts(r[n])) : f.type === 'user' ? P.userName(r[n]) : r[n]) };
    });
  };
  // related list linking to an entity's detail page
  P.rel = (key, rows, names, opts) => {
    const def = P.entities[key];
    return UI.table(Object.assign({ key: 'rel:' + key + ':' + location.hash, cols: P.cols(key, names || def.columns), rows, onRow: def.detail === false ? null : (r) => P.go(P.href(key, r.id)) }, opts || {}));
  };

  const history = (row, status, cmd, reason) => { (row.statusHistory = row.statusHistory || []).push({ status, at: P.now(), by: P.session.userId, cmd, reason: reason || null }); };
  P.setStatus = (collection, id, status, cmd, reason) => { const row = P.get(collection, id); const d = byCollection[collection]; row[(d && d.statusField) || 'status'] = status; history(row, status, cmd, reason); P.update(collection, id, {}); return row; };

  function execute(def, c, row, input) {
    return P.cmd(def.key + '.' + c.name, () => {
      const fresh = P.get(def.collection, row.id);
      if (!fresh) P.fail('NOT_FOUND');
      if (c.perm) P.requireCan(c.perm);
      const sf = def.statusField;
      if (c.from && sf && !c.from.includes(fresh[sf])) P.fail('INVALID_TRANSITION', { from: P.ts(fresh[sf]), cmd: cmdLabel(def, c) });
      if (c.sod) P.sod(fresh, c.sod);
      if (c.guard) c.guard(fresh, input || {});
      const before = sf ? fresh[sf] : null;
      if (c.run) c.run(fresh, input || {});
      const to = typeof c.to === 'function' ? c.to(fresh, input || {}) : c.to;
      if (to && sf) { fresh[sf] = to; history(fresh, to, c.name, input && input.reason); }
      P.update(def.collection, fresh.id, {});
      P.audit((def.key + '.' + c.name).toUpperCase(), def.key, fresh.id, { from: before, to: to || before, reason: input && input.reason });
      if (c.event) P.emit(c.event, { id: fresh.id, entity: def.key, status: fresh[sf] });
      UI.toast(P.t('c.done', { what: cmdLabel(def, c) }));
    });
  }
  const cmdLabel = (def, c) => c.label || P.tAny(['cmd.' + def.key + '.' + c.name, 'cmd.' + c.name]);

  // run a command directly, without dialogs (device apps and smoke tests)
  P.exec = (key, name, row, input) => { const def = P.entities[key]; return execute(def, def.commands.find((x) => x.name === name), row, input); };
  P.runCommand = (key, name, row) => { const def = P.entities[key]; const c = def.commands.find((x) => x.name === name); return start(def, c, row); };
  function start(def, c, row) {
    try {
      if (c.perm) P.requireCan(c.perm);
      if (c.sod) P.sod(row, c.sod);
      if (c.guard && !c.form) c.guard(row, {});
    } catch (e) { UI.toast(P.errText(e), 'bad'); return; }
    const title = cmdLabel(def, c);
    const sign = (input) => (c.esign ? UI.esign({ meaning: c.esign, entityType: def.key, entityId: row.id, onSigned: () => execute(def, c, row, input) }) : execute(def, c, row, input));
    if (c.form) {
      const fields = typeof c.form === 'function' ? c.form(row) : c.form;
      UI.formModal({ title, fields: c.reason ? fields.concat([{ name: 'reason', type: 'textarea', required: true }]) : fields, values: c.values ? c.values(row) : {}, intro: c.intro ? (typeof c.intro === 'function' ? c.intro(row) : c.intro) : null, submitLabel: title, onSubmit: sign });
    } else if (c.reason || c.confirm || c.danger) {
      UI.confirm({ title, text: c.confirm && c.confirm !== true ? (typeof c.confirm === 'function' ? c.confirm(row) : c.confirm) : P.t('c.confirmCmd', { what: title }), reason: c.reason, danger: c.danger, yesLabel: title, onYes: (reason) => sign({ reason }) });
    } else sign({});
  }

  // an empty list of problems is good news and reads that way
  const GOOD_WHEN_EMPTY = ['handoverCase', 'offboardingCase', 'retentionCase', 'deviation', 'recall'];
  const emptyFor = (key) => (!P.i18n.has('empty.' + key) ? null : GOOD_WHEN_EMPTY.includes(key) ? UI.allClear(P.t('empty.' + key)) : UI.empty(P.t('empty.' + key)));
  function listPage(def) {
    let rows = P.all(def.collection);
    if (def.scope) rows = rows.filter(def.scope);
    const sf = def.statusField;
    const fkey = 'flt:' + def.key;
    const flt = P.vs(fkey, '');
    const statuses = sf ? Array.from(new Set(rows.map((r) => r[sf]))).filter(Boolean) : [];
    const view = flt ? rows.filter((r) => r[sf] === flt) : rows;
    const actions = [];
    if (statuses.length > 1) actions.push(h('select', { class: 'inp menu', 'aria-label': P.tf(sf), onchange: (e) => { P.vsSet(fkey, e.target.value); P.render(); } }, h('option', { value: '' }, P.t('c.allStatuses')), statuses.map((s) => h('option', { value: s, selected: s === flt }, P.ts(s) + ' (' + rows.filter((r) => r[sf] === s).length + ')'))));
    for (const a of def.listActions || []) if (P.can(a.perm) && (!a.show || a.show())) actions.push(UI.btn(a.label(), a.run, a.kind));
    if (def.create !== false && P.can(def.perm && def.perm.create)) actions.push(UI.btn('+ ' + P.t('c.new', { what: P.t('ent.' + def.key).toLowerCase() }), () => P.createEntity(def.key), 'primary'));
    return UI.page({
      title: P.tAny(['ent.' + def.key + '.pl', 'ent.' + def.key]),
      subtitle: def.subtitle ? P.t(def.subtitle) : null,
      actions,
      body: [def.listTop ? def.listTop(rows) : null, UI.section(null, UI.table({ key: 'list:' + def.key, cols: P.cols(def.key, def.columns), rows: view, onRow: def.detail === false ? null : (r) => P.go(P.href(def.key, r.id)), rowClass: def.rowClass, empty: emptyFor(def.key) }))],
    });
  }

  P.createEntity = (key, preset, after) => {
    const def = P.entities[key];
    const fields = (def.fields || []).filter((f) => !f.noCreate && !f.auto);
    UI.formModal({
      title: P.t('c.new', { what: P.t('ent.' + key).toLowerCase() }), fields, wide: def.wide, values: Object.assign({}, def.defaults ? def.defaults() : {}, preset || {}),
      onSubmit: (vals) => {
        let created;
        const ok = P.cmd(key + '.create', () => {
          P.requireCan(def.perm && def.perm.create);
          if (def.beforeCreate) def.beforeCreate(vals);
          const row = Object.assign({}, vals);
          if (def.statusField && !row[def.statusField]) row[def.statusField] = def.initial || (def.states && def.states[0]);
          if (def.number && !row[def.number.field]) row[def.number.field] = P.nextNo(def.number.prefix);
          created = P.insert(def.collection, row);
          if (def.statusField) history(created, created[def.statusField], 'create');
          P.audit((key + '.create').toUpperCase(), key, created.id);
          if (def.afterCreate) def.afterCreate(created);
          UI.toast(P.t('c.created', { what: P.t('ent.' + key) }));
        });
        if (ok && created) { if (after) after(created); else if (def.detail !== false) P.go(P.href(key, created.id)); }
      },
    });
  };
  P.editEntity = (key, row) => {
    const def = P.entities[key];
    const fields = (def.fields || []).filter((f) => !f.noEdit && !f.auto && f.name !== def.statusField);
    UI.formModal({
      title: P.t('c.edit') + ' ' + def.title(row), fields, wide: def.wide, values: row,
      onSubmit: (vals) => P.cmd(key + '.update', () => {
        P.requireCan(def.perm && def.perm.update);
        if (def.beforeUpdate) def.beforeUpdate(vals, row);
        const patch = {};
        for (const f of fields) if (f.name) patch[f.name] = vals[f.name];
        P.update(def.collection, row.id, patch);
        P.audit((key + '.update').toUpperCase(), key, row.id);
        if (def.afterUpdate) def.afterUpdate(P.get(def.collection, row.id));
        UI.toast(P.t('c.saved'));
      }),
    });
  };

  function linesTable(f, row) {
    const lines = row[f.name] || [];
    const cols = f.fields.map((s) => ({ key: s.name, label: () => P.lbl(s.label) || P.tf(s.name), align: s.type === 'number' || s.type === 'money' || s.type === 'computed' ? 'right' : null, render: (l) => (s.type === 'computed' ? s.value(l, row) : P.show(s, Object.assign({ currency: row.currency }, l))) }));
    return UI.section(P.lbl(f.label) || P.tf(f.name), [UI.table({ key: 'lines:' + f.name + row.id, cols, rows: lines, search: false, pageSize: 50 }), f.footer ? h('div', { class: 'lines-foot' }, f.footer(row)) : null]);
  }

  function detailPage(def, id) {
    const row = P.get(def.collection, id);
    if (!row || (def.scope && !def.scope(row))) return UI.page({ title: P.t('err.NOT_FOUND'), body: UI.empty(P.t('c.notFoundHint')), back: { href: P.href(def.key), label: P.tAny(['ent.' + def.key + '.pl', 'ent.' + def.key]) } });
    const sf = def.statusField;
    const actions = [];
    for (const c of def.commands || []) {
      if (c.from && sf && !c.from.includes(row[sf])) continue;
      if (c.perm && !P.can(c.perm)) continue;
      if (c.show && !c.show(row)) continue;
      actions.push(UI.btn(cmdLabel(def, c), () => start(def, c, row), c.danger ? 'danger' : c.primary ? 'primary' : ''));
    }
    const editable = def.edit !== false && P.can(def.perm && def.perm.update) && (!def.editable || def.editable(row));
    if (editable) actions.push(UI.btn(P.t('c.edit'), () => P.editEntity(def.key, row), 'ghost'));
    const plain = (def.fields || []).filter((f) => f.name && f.type !== 'lines' && f.type !== 'heading' && f.type !== 'note' && !f.hidden && (!f.show || f.show(row)));
    const overview = () => [
      def.banner ? def.banner(row) : null,
      UI.section(null, UI.kv(plain.map((f) => [P.lbl(f.label) || P.tf(f.name), P.show(f, row, def)]).concat(def.extraKv ? def.extraKv(row) : []))),
      (def.fields || []).filter((f) => f.type === 'lines').map((f) => linesTable(f, row)),
      def.overview ? def.overview(row) : null,
    ];
    const audits = () => {
      const items = (row.statusHistory || []).map((s) => ({ at: s.at, title: [UI.badge(s.status), ' ', s.cmd && s.cmd !== 'create' ? P.tAny(['cmd.' + def.key + '.' + s.cmd, 'cmd.' + s.cmd]) : P.t('c.createdShort')], by: P.userName(s.by), body: s.reason }));
      for (const a of (P.db.auditEvents || []).filter((a) => a.entityId === row.id && !/\.(CREATE)$/.test(a.action) && !(row.statusHistory || []).some((s) => s.at === a.occurredAt))) if (!a.meta || a.meta.to === a.meta.from) items.push({ at: a.occurredAt, title: a.action, by: P.userName(a.actorUserId) });
      return UI.section(null, UI.timeline(items.sort((a, b) => (a.at < b.at ? 1 : -1))));
    };
    const tabs = [{ key: 'overview', label: P.t('c.overview'), render: overview }]
      .concat((def.tabs || []).filter((t) => !t.show || t.show(row)).map((t) => ({ key: t.key, label: t.label ? (typeof t.label === 'function' ? t.label() : t.label) : P.t('tab.' + t.key), count: t.count ? t.count(row) : null, render: () => t.render(row) })))
      .concat([{ key: 'history', label: P.t('c.history'), render: audits }]);
    return UI.page({
      back: { href: P.href(def.key), label: P.tAny(['ent.' + def.key + '.pl', 'ent.' + def.key]) },
      title: [def.title(row), sf ? h('span', { class: 'head-tag' }, UI.badge(row[sf])) : null],
      subtitle: def.sub ? def.sub(row) : null,
      actions,
      body: [def.states && sf && def.states.includes(row[sf]) ? UI.stepper(def.states, row[sf]) : null, UI.tabs(tabs, def.key + ':' + id)],
    });
  }

  // declarative business object: list, detail, create/edit form and a guarded state machine
  P.entity = (def) => {
    def.app = def.app || 'portal';
    def.title = def.title || ((r) => P.L(r.name) || r.no || r.code || r.id);
    def.columns = def.columns || (def.fields || []).slice(0, 6).map((f) => f.name);
    def.commands = def.commands || [];
    P.entities[def.key] = def;
    byCollection[def.collection] = byCollection[def.collection] || def;
    const perm = def.perm && def.perm.read;
    P.route(def.app, def.path, () => listPage(def), perm);
    if (def.detail !== false) P.route(def.app, def.path + '/:id', (p) => detailPage(def, p.id), perm);
    if (def.nav) P.nav.add({ app: def.app, section: def.nav.section, order: def.nav.order || 50, label: () => P.tAny(['ent.' + def.key + '.pl', 'ent.' + def.key]), href: '#/' + def.app + '/' + def.path, perm });
    return def;
  };
})(window.P);
