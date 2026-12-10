(function (P) {
  const UI = P.ui, h = P.h;
  const APPS = ['portal', 'mobile', 'factory', 'dealer', 'store'];
  const DEALER_APPS = ['dealer', 'store'];
  const SECTIONS = ['home', 'dnm', 'crp', 'sales', 'logistics', 'supply', 'mfg', 'quality', 'fin', 'people', 'admin'];
  const bootHooks = [];
  P.onBoot = (fn) => bootHooks.push(fn);
  P.apps = APPS;
  P.dealerApps = DEALER_APPS;

  function parse() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    const app = APPS.includes(parts[0]) ? parts.shift() : P.session.app;
    return { app, parts };
  }
  function match(app, parts) {
    for (const r of P.routes) {
      if (r.app !== app || r.parts.length !== parts.length) continue;
      const params = {};
      if (r.parts.every((seg, i) => (seg[0] === ':' ? ((params[seg.slice(1)] = parts[i]), true) : seg === parts[i]))) return { route: r, params };
    }
    return null;
  }
  const navFor = (app) => P.navItems.filter((n) => n.app === app && P.can(n.perm) && P.scope.shows(n) && (!n.show || n.show())).sort((a, b) => (a.order || 50) - (b.order || 50));
  const navLabel = (n) => (typeof n.label === 'function' ? n.label() : P.t(n.label));
  const isCurrent = (n) => { const cur = '#/' + parse().app + '/' + parse().parts.join('/'); return cur === n.href || cur.startsWith(n.href + '/'); };

  // ---- demo bar: switch app, persona, tenant and language -----------------
  const PLATFORM_GROUP = '_platform';
  const groupOf = (u) => { const m = (u.memberships || [])[0]; return !m || m.type === 'PLATFORM' ? PLATFORM_GROUP : m.tenantId; };
  P.personOptions = (users, selected, label) => {
    // prospect demos first, so the company being shown is at the top
    const tenants = [...(P.db.tenants || [])].sort((x, y) => !!y.demoNotice - !!x.demoNotice);
    const groups = new Map(tenants.map((t) => [t.id, []]));
    groups.set(PLATFORM_GROUP, []);
    for (const u of users) (groups.get(groupOf(u)) || groups.get(PLATFORM_GROUP)).push(u);
    const option = (u) => h('option', { value: u.id, selected: u.id === selected }, label(u));
    const title = (id) => (id === PLATFORM_GROUP ? P.t('demo.platform') : (P.db.tenants.find((t) => t.id === id) || {}).name);
    return [...groups].filter(([, list]) => list.length).map(([id, list]) => h('optgroup', { label: title(id) }, list.map(option)));
  };
  const roleNames = (u) => { const m = (u.memberships || [])[0]; return m ? m.roles.map((r) => P.tAny(['role.' + r])).join(', ') : ''; };
  function demoBar() {
    const me = P.me();
    const tenants = (me.memberships || []).map((m) => (P.db.tenants || []).find((t) => t.id === m.tenantId)).filter(Boolean);
    const sel = (label, value, options, onchange) => h('label', { class: 'demo-ctl' }, h('span', null, label), h('select', { onchange: (e) => onchange(e.target.value) }, options.map((o) => h('option', { value: o.value, selected: o.value === value }, o.label))));
    const open = P.vs('demo.open', false);
    const toggle = () => { P.vsSet('demo.open', !open); P.render(); };
    return h('div', { class: 'demo-inner' + (open ? ' open' : '') },
      h('strong', { class: 'demo-title' }, P.t('demo.title')),
      P.tenant().demoNotice ? h('span', { class: 'demo-notice', role: 'note' }, P.L(P.tenant().demoNotice)) : null,
      h('button', { type: 'button', class: 'demo-more', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': 'demo-ctls', onclick: toggle }, P.icon(open ? 'close' : 'sliders'), P.t(open ? 'demo.less' : 'demo.more')),
      h('div', { class: 'demo-ctls', id: 'demo-ctls' },
      sel(P.t('demo.app'), P.session.app, APPS.map((a) => ({ value: a, label: P.t('app.' + a) })), P.auth.switchApp),
      h('label', { class: 'demo-ctl' }, h('span', null, P.t('demo.persona')), h('select', { onchange: (e) => P.auth.switchUser(e.target.value) },
        P.personOptions(P.db.users || [], P.session.userId, (u) => u.name + ' (' + roleNames(u) + ')'))),
      tenants.length > 1 ? sel(P.t('demo.tenant'), P.session.tenantId, tenants.map((t) => ({ value: t.id, label: t.name })), P.auth.switchTenant) : null,
      h('div', { class: 'seg', role: 'group', 'aria-label': P.t('demo.language') }, P.i18n.locales.map((l) => h('button', { type: 'button', class: l === P.locale ? 'on' : '', onclick: () => { localStorage.setItem('vp.localePinned', '1'); P.i18n.set(l); } }, l === 'vi' ? 'Tiếng Việt' : 'English'))),
      h('label', { class: 'demo-ctl chk' }, h('input', { type: 'checkbox', checked: !!P.session.offline, onchange: (e) => P.auth.setOffline(e.target.checked) }), P.t('demo.offline')),
      h('label', { class: 'demo-ctl chk' }, h('input', { type: 'checkbox', checked: P.help.enabled(), onchange: (e) => P.help.set(e.target.checked) }), P.t('demo.tips')),
      sel(P.t('pr.scope'), P.scope.core() ? 'core' : 'all', ['all', 'core'].map((v) => ({ value: v, label: P.t('pr.scope.' + v) })), P.scope.set),
      h('button', { type: 'button', class: 'demo-btn', onclick: P.feedback.review }, P.icon('message'), P.t('fb.listBtn', { n: P.feedback.all().length })),
      P.tour.has(P.session.tenantId) ? h('button', { type: 'button', class: 'demo-btn' + (P.tour.active() ? ' on' : ''), title: P.t('tour.startHint'), onclick: () => P.tour.start(P.session.tenantId) }, P.icon('map'), P.t('tour.start')) : null,
      h('button', { type: 'button', class: 'demo-btn' + (P.presenter.on() ? ' on' : ''), title: P.t('pr.hint'), 'aria-pressed': P.presenter.on() ? 'true' : 'false', onclick: P.presenter.toggle }, P.icon('play'), P.t('pr.mode')),
      h('button', { type: 'button', class: 'demo-reset', onclick: () => UI.confirm({ text: P.t('demo.resetConfirm'), danger: true, onYes: P.store.reset }) }, P.t('demo.reset'))));
  }
  const themeButton = () => {
    const dark = P.theme.get() === 'dark';
    return h('button', { type: 'button', class: 'top-icon', title: P.t(dark ? 'c.lightMode' : 'c.darkMode'), 'aria-label': P.t(dark ? 'c.lightMode' : 'c.darkMode'), onclick: P.theme.toggle }, P.icon(dark ? 'sun' : 'moon'));
  };
  const signOutButton = () => h('button', { type: 'button', class: 'top-icon', title: P.t('si.signOut'), 'aria-label': P.t('si.signOut'), onclick: P.signOut }, P.icon('logout'));

  function unread() { return P.where('notifications', (n) => n.userId === P.session.userId && !n.read).length; }

  // ---- layouts ------------------------------------------------------------
  const SECTION_ICON = { dnm: 'store', crp: 'heart', sales: 'cart', logistics: 'truck', supply: 'box', mfg: 'factory', quality: 'flask', fin: 'wallet', people: 'users', admin: 'sliders' };
  const ITEM_ICON = { continuity: 'shield', assistant: 'sparkles', '': 'layout', approvals: 'check', notifications: 'bell', reports: 'chart', 'dealer-map': 'map' };
  const itemIcon = (n) => { const k = n.href.replace(/^#\/portal\/?/, ''); return ITEM_ICON[k] || (n.section === 'home' && k.startsWith('reports') ? 'chart' : null); };
  const TAB_ICON = { mobile: ['home', 'store', 'cart', 'check', 'more'], factory: ['scan', 'box', 'send', 'cart', 'list', 'factory', 'flask', 'sliders'], store: ['home', 'cart', 'box', 'wallet', 'users', 'chart'] };
  const tabIcon = (app, n) => { const paths = { mobile: ['', 'dealers', 'orders', 'tasks', 'more'], factory: ['', 'receive', 'transfer', 'pick', 'count', 'production', 'qc', 'equipment'], store: ['', 'sell', 'stock', 'credit', 'farmers', 'reports'] }[app] || []; const i = paths.indexOf(n.href.split('/')[2] || ''); return i >= 0 ? TAB_ICON[app][i] : 'layout'; };

  function navLink(n) {
    const icon = itemIcon(n);
    const key = n.href.replace(/^#\/portal\/?/, '') || 'home';
    return h('a', { href: n.href, class: 'nav-item nav-' + key + (isCurrent(n) ? ' on' : ''), 'aria-current': isCurrent(n) ? 'page' : null }, icon ? P.icon(icon) : null, h('span', null, navLabel(n)));
  }

  function navGroup(s, group, query) {
    if (s === 'home') return h('div', { class: 'nav-group nav-home' }, group.map(navLink));
    const pref = P.vs('nav.open:' + s, null);
    const current = group.some(isCurrent);
    // The current page's group reopens on each navigation, but a click on this page still wins.
    const chosen = pref && (!current || pref.hash === location.hash);
    const open = !!query || (chosen ? pref.open : current);
    const toggle = () => { P.vsSet('nav.open:' + s, { open: !open, hash: location.hash }); P.render(); };
    return h('div', { class: 'nav-group' + (open ? ' open' : '') },
      h('button', { type: 'button', class: 'nav-title', 'aria-expanded': open ? 'true' : 'false', onclick: toggle },
        P.icon(SECTION_ICON[s]), h('span', null, P.t('nav.' + s)), h('span', { class: 'nav-n' }, String(group.length)), P.icon('chevron', 'nav-chev')),
      open ? h('div', { class: 'nav-items' }, group.map(navLink)) : null);
  }

  function portalLayout(content) {
    const query = P.vs('nav.q', '');
    const q = P.norm(query);
    const items = navFor('portal').filter((n) => !q || P.norm(navLabel(n)).includes(q));
    const tenant = P.tenant();
    const me = P.me();
    const drawer = P.vs('nav.drawer', false);
    const setDrawer = (v) => { P.vsSet('nav.drawer', v); P.render(); };
    return h('div', { class: 'portal' + (drawer ? ' drawer-open' : '') },
      h('div', { class: 'scrim', onclick: () => setDrawer(false), 'aria-hidden': 'true' }),
      h('nav', { class: 'side', id: 'side-nav', 'aria-label': P.t('c.navigation'), onclick: (e) => { if (drawer && e.target.closest('a')) P.vsSet('nav.drawer', false); } },
        h('div', { class: 'brand' }, P.brandMark(), h('div', null, h('div', { class: 'brand-name' }, tenant.name || ''), h('div', { class: 'brand-sub' }, P.industry.summary(tenant)))),
        h('label', { class: 'nav-search' }, P.icon('search'),
          h('input', { type: 'search', placeholder: P.t('nav.find'), 'aria-label': P.t('nav.find'), value: query, 'data-focus': 'nav.q', oninput: (e) => { P.vsSet('nav.q', e.target.value); P.keepFocus('nav.q', e.target); P.render(); } })),
        SECTIONS.map((s) => {
          const group = items.filter((n) => n.section === s);
          return group.length ? navGroup(s, group, !!q) : null;
        }),
        q && !items.length ? h('p', { class: 'nav-none' }, P.t('nav.noMatch')) : null),
      h('div', { class: 'main' },
        h('div', { class: 'topbar' },
          h('button', { type: 'button', class: 'top-icon menu-btn', 'aria-label': P.t('c.navigation'), 'aria-controls': 'side-nav', 'aria-expanded': drawer ? 'true' : 'false', onclick: () => setDrawer(!drawer) }, P.icon('menu')),
          h('div', { class: 'top-tenant' }, h('span', { class: 'muted' }, P.t('c.activeTenant')), h('strong', null, tenant.name || '')),
          h('div', { class: 'top-right' },
            P.can('approval.act') ? h('a', { class: 'top-icon', href: '#/portal/approvals', title: P.t('nav.approvals'), 'aria-label': P.t('nav.approvals') }, P.icon('check'), badgeCount(P.where('approvalRequests', (a) => a.status === 'PENDING').length)) : null,
            h('a', { class: 'top-icon', href: '#/portal/notifications', title: P.t('nav.notifications'), 'aria-label': P.t('nav.notifications') }, P.icon('bell'), badgeCount(unread())),
            P.feedback.button(),
            themeButton(),
            h('span', { class: 'top-user' }, UI.avatar(me.name), h('span', null, me.name)),
            signOutButton())),
        h('main', { id: 'content' }, content)),
      (P.portalExtras || []).map((fn) => fn()));
  }
  const badgeCount = (n) => (n ? h('span', { class: 'pill' }, String(n)) : null);

  const clock = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  function deviceLayout(app, content) {
    const tabs = navFor(app);
    const phone = app === 'mobile';
    const on = (n) => isCurrent(n) || (n.home && !parse().parts.length);
    return h('div', { class: 'stage' },
      h('div', { class: 'device ' + (phone ? 'phone' : 'tablet') },
        h('div', { class: 'device-status', 'aria-hidden': 'true' }, h('span', null, clock()), phone ? h('span', { class: 'notch' }) : null, h('span', { class: 'status-icons' }, P.icon('signal'), P.session.offline ? null : P.icon('wifi'), P.icon('battery'))),
        h('div', { class: 'device-top' }, h('span', { class: 'device-brand' }, P.brandMark('brand-mark-sm'), app === 'store' && P.shop && P.shop() ? P.shop().name : P.tenant().name || ''), h('span', { class: 'device-right' }, h('span', { class: 'device-fb' }, P.feedback.button()), P.session.offline ? h('span', { class: 'tag tag-warn' }, P.t('demo.offlineOn')) : h('span', { class: 'device-user' }, UI.avatar(P.me().name, 'avatar-sm')))),
        h('main', { id: 'content', class: 'device-body' }, content),
        h('nav', { class: 'device-tabs', 'aria-label': P.t('c.navigation') }, tabs.map((n) => h('a', { href: n.href, class: on(n) ? 'on' : '', 'aria-current': on(n) ? 'page' : null }, P.icon(tabIcon(app, n)), h('span', null, navLabel(n))))),
        phone ? h('div', { class: 'home-bar', 'aria-hidden': 'true' }) : null),
      h('aside', { class: 'stage-note' }, h('h2', null, P.t('app.' + app)), h('p', null, P.t('app.' + app + '.about')), h('div', null, P.feedback.button('fb-btn-outline'))));
  }

  function dealerLayout(content) {
    const items = navFor('dealer');
    const m = P.membership();
    const dealer = m && m.dealerAccountId ? P.get('dealerAccounts', m.dealerAccountId) : null;
    return h('div', { class: 'dealer-app' },
      h('header', { class: 'dealer-head' },
        h('div', { class: 'dealer-brand' }, P.brandMark(), h('div', null, h('strong', null, P.tenant().name || ''), h('div', { class: 'brand-sub' }, P.t('app.dealer')))),
        h('nav', { 'aria-label': P.t('c.navigation') }, items.map((n) => h('a', { href: n.href, class: isCurrent(n) || (n.home && !parse().parts.length) ? 'on' : '', 'aria-current': isCurrent(n) ? 'page' : null }, navLabel(n)))),
        h('div', { class: 'dealer-who' }, P.shop && P.shop() && P.can('store.read') ? h('a', { class: 'btn btn-ghost', href: '#/store' }, P.icon('store'), P.t('app.store')) : null, UI.avatar(P.me().name), h('span', { class: 'dealer-id' }, h('strong', null, dealer ? dealer.name : ''), h('small', { class: 'muted' }, P.me().name)), P.feedback.button(), themeButton(), signOutButton())),
      h('main', { id: 'content', class: 'dealer-body' }, content));
  }

  const message = (title, text) => UI.page({ title, body: UI.section(null, UI.empty(text)) });

  function view() {
    const { app, parts } = parse();
    if (app !== P.session.app) { P.session.app = app; P.auth.persist(); }
    const me = P.me();
    if (P.session.signedOut) return P.signInScreen();
    if (P.hasPlatformOnly()) return portalLayout(match('portal', ['platform']) ? match('portal', ['platform']).route.render({}) : message(P.t('platform.title'), P.t('platform.noBusiness')));
    if (!P.activeMembership()) return h('div', { class: 'gate' }, h('h1', null, P.t('gate.revokedTitle')), h('p', null, P.t('gate.revokedText', { name: me.name || '', tenant: P.tenant().name || '' })), h('p', { class: 'muted' }, P.t('gate.revokedHint')));
    const type = P.membership().type;
    if (type === 'DEALER' && !DEALER_APPS.includes(app)) return h('div', { class: 'gate' }, h('h1', null, P.t('gate.dealerOnlyTitle')), h('p', null, P.t('gate.dealerOnlyText')), UI.btn(P.t('app.dealer'), () => P.auth.switchApp('dealer'), 'primary'));
    if (type !== 'DEALER' && DEALER_APPS.includes(app)) {
      const dealerUser = (P.db.users || []).find((u) => (u.memberships || []).some((x) => x.tenantId === P.session.tenantId && x.type === 'DEALER' && x.status === 'ACTIVE'));
      const store = app === 'store';
      return h('div', { class: 'gate gate-info' }, h('h1', null, P.t(store ? 'gate.notShopTitle' : 'gate.notDealerTitle')), h('p', null, P.t(store ? 'gate.notShopText' : 'gate.notDealerText')),
        dealerUser ? h('div', null, UI.btn(P.t('gate.openAs', { name: dealerUser.name }), () => P.auth.switchUser(dealerUser.id), 'primary')) : null);
    }
    const m = match(app, parts);
    let content;
    if (!m) content = message(P.t('err.NOT_FOUND'), P.t('c.notFoundHint'));
    else if (m.route.perm && !P.can(m.route.perm)) content = message(P.t('err.FORBIDDEN_TITLE'), P.t('err.FORBIDDEN', { perm: m.route.perm }));
    else {
      try { content = m.route.render(m.params); } catch (e) { console.error(e); content = message(P.t('err.UNEXPECTED'), String(e && e.message)); P.renderErrors = (P.renderErrors || 0) + 1; }
    }
    return app === 'portal' ? portalLayout(content) : app === 'dealer' ? dealerLayout(content) : deviceLayout(app, content);
  }
  P.hasPlatformOnly = () => { const m = P.me().memberships || []; return m.length === 1 && m[0].roles.includes('PLATFORM_ADMIN'); };

  let lastHash = null;
  P.render = () => {
    P.theme.apply();
    const html = document.documentElement;
    html.setAttribute('data-presenter', P.presenter.on() ? 'on' : 'off');
    const root = document.getElementById('app');
    const scroller = document.getElementById('content');
    const samePage = lastHash === location.hash;
    const keep = scroller && samePage ? scroller.scrollTop : 0;
    const bar = document.getElementById('demobar');
    bar.textContent = '';
    bar.appendChild(demoBar());
    root.textContent = '';
    root.appendChild(view());
    const tour = P.tour.panel();
    if (tour) root.appendChild(tour);
    const next = document.getElementById('content');
    if (next) { next.scrollTop = keep; next.setAttribute('tabindex', '-1'); if (!samePage) next.setAttribute('data-enter', ''); }
    document.getElementById('skip').textContent = P.t('c.skip');
    lastHash = location.hash;
    document.title = P.session.signedOut ? P.t('si.title') + ' — ' + (P.tenant().name || '') : (P.tenant().name || '') + ' — ' + P.t('app.' + P.session.app);
    P.restoreFocus();
    P.motion.run();
  };

  P.boot = () => {
    P.store.init();
    document.documentElement.lang = P.locale;
    for (const fn of bootHooks) { try { fn(); } catch (e) { console.error('boot hook failed', e); } }
    window.addEventListener('hashchange', () => { const r = document.getElementById('modal-root'); r.textContent = ''; P.render(); });
    document.getElementById('skip').addEventListener('click', () => { const c = document.getElementById('content'); if (c) c.focus(); });
    P.render();
    P.help.install();
  };
})(window.P);
