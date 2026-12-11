(function (P) {
  const UI = P.ui, h = P.h;
  P.i18n.add({
    'pr.mode': ['Chế độ trình chiếu', 'Presenter mode'],
    'pr.hint': ['Mở màn hình đăng nhập mang thương hiệu doanh nghiệp để trình chiếu cho khách hàng. Nhấn Alt+Shift+P để bật hoặc tắt.', 'Opens a branded sign-in screen for presenting to customers. Press Alt+Shift+P to switch it on or off.'],
    'si.title': ['Đăng nhập', 'Sign in'],
    'si.sub': ['Chọn một người dùng mẫu để xem nền tảng đúng theo vai trò của họ.', 'Choose a sample user to see the platform exactly as their role does.'],
    'si.tagline': ['Quản lý mạng lưới đại lý, giữ chân khách hàng và sản xuất thuốc thú y trên một nền tảng.', 'Dealer network, customer retention and veterinary-medicine manufacturing on one platform.'],
    'si.p1': ['Không mất khách khi nhân viên kinh doanh nghỉ việc', 'Keep customers when a salesperson leaves'],
    'si.p2': ['Toàn bộ mạng lưới đại lý, lịch sử và cam kết ở một nơi', 'Every dealer, its history and commitments in one place'],
    'si.p3': ['Từ nguyên liệu đến lô thành phẩm đạt GMP', 'From raw material to GMP-released batch'],
    'si.others': ['Người dùng khác', 'Someone else'],
    'si.email': ['Email', 'Email'],
    'si.openIn': ['Mở', 'Open'],
    'si.go': ['Đăng nhập', 'Sign in'],
    'si.noPassword': ['Bản mẫu: không cần mật khẩu. Sản phẩm thật dùng đăng nhập một lần (SSO) của doanh nghiệp.', 'Prototype: no password needed. The product signs in through the company’s single sign-on.'],
    'si.sample': ['Dữ liệu mẫu, mọi tên đều là hư cấu', 'Sample data; every name is fictional'],
    'si.signOut': ['Đăng xuất', 'Sign out'],
    'pr.scope': ['Phạm vi', 'Scope'],
    'pr.scope.all': ['Toàn bộ nền tảng', 'Whole platform'],
    'pr.scope.core': ['Giữ khách khi nhân sự rời đi', 'Keeping customers when people leave'],
  });

  const PKEY = 'vp.presenter';
  const stored = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  P.presenter = {
    on: () => stored(PKEY) === '1',
    toggle() {
      const next = !P.presenter.on();
      try { localStorage.setItem(PKEY, next ? '1' : '0'); } catch (e) { /* storage blocked */ }
      if (next) P.signOut(); else P.render();
    },
  };
  const SKEY = 'vp.scope';
  const CORE_SECTIONS = new Set(['home', 'dnm', 'crp']), CORE_ITEMS = new Set(['#/portal/employees']);
  // the narrow scope only trims menus; every screen stays reachable by link
  P.scope = {
    core: () => stored(SKEY) === 'core',
    set(v) { try { localStorage.setItem(SKEY, v); } catch (e) { /* storage blocked */ } P.render(); },
    shows: (n) => !P.scope.core() || n.app !== 'portal' || CORE_SECTIONS.has(n.section) || CORE_ITEMS.has(n.href),
    apps: () => (P.scope.core() ? ['portal', 'mobile'] : ['portal', 'mobile', 'factory']),
  };
  window.addEventListener('keydown', (e) => { if (e.altKey && e.shiftKey && e.code === 'KeyP') { e.preventDefault(); P.presenter.toggle(); } });

  P.signOut = () => {
    P.audit('SIGNED_OUT', 'user', P.session.userId);
    P.session.signedOut = true;
    P.auth.persist();
    P.vsSet('si.user', P.session.userId);
    P.render();
  };
  P.signIn = (userId, app) => {
    P.session.signedOut = false;
    P.auth.switchUser(userId);
    const m = P.membership();
    if (app && m && app !== P.session.app && (m.type === 'DEALER') === P.dealerApps.includes(app)) P.auth.switchApp(app);
    P.audit('SIGNED_IN', 'user', userId);
  };

  P.brandMark = (cls) => {
    const b = P.brand();
    return b.logo ? h('img', { class: 'brand-logo' + (cls ? ' ' + cls : ''), src: b.logo, alt: '' }) : h('div', { class: 'brand-mark' + (cls ? ' ' + cls : ''), 'aria-hidden': 'true' });
  };

  const APP_ICON = { portal: 'layout', mobile: 'phone', factory: 'factory', dealer: 'layout', store: 'store' };
  // one person per role, from the company being shown
  const FEATURED_ROLES = ['TENANT_OWNER', 'SALES_DIRECTOR', 'AREA_MANAGER', 'SALES_REP', 'HR_MANAGER', 'DEALER_OWNER', 'DEALER_CARE'];
  function featuredFor(tenantId) {
    const people = (P.db.users || []).filter((u) => (u.memberships || []).some((m) => m.tenantId === tenantId && m.status === 'ACTIVE' && m.type !== 'PLATFORM'));
    const holder = (role) => people.find((u) => u.memberships.some((m) => m.tenantId === tenantId && m.roles.includes(role)));
    return [...new Set(FEATURED_ROLES.map(holder).filter(Boolean))].slice(0, 6);
  }
  P.signInPeople = featuredFor;
  const roleOf = (u) => { const m = (u.memberships || [])[0]; return m ? m.roles.map((r) => P.tAny(['role.' + r])).join(', ') : ''; };

  P.signInScreen = () => {
    const tenant = P.tenant();
    const users = (P.db.users || []).filter((u) => (u.memberships || []).some((m) => m.type !== 'PLATFORM'));
    const picked = P.user(P.vs('si.user', P.session.userId)) || users[0];
    const isDealer = (picked.memberships || []).some((m) => m.type === 'DEALER');
    const choices = isDealer ? P.dealerApps : P.scope.apps();
    const app = choices.includes(P.vs('si.app', choices[0])) ? P.vs('si.app', choices[0]) : choices[0];
    const pick = (id) => { P.vsSet('si.user', id); P.render(); };
    const point = (icon, key) => h('li', null, h('span', { class: 'si-ico' }, P.icon(icon)), P.t(key));
    const featured = featuredFor(tenant.id);
    return h('div', { class: 'signin' },
      h('section', { class: 'signin-brand' },
        h('div', { class: 'signin-brand-top' }, P.brandMark('brand-mark-lg'), h('strong', null, tenant.name || '')),
        h('div', { class: 'signin-pitch' },
          h('h1', null, P.t('si.tagline')),
          h('ul', { class: 'signin-points' }, point('shield', 'si.p1'), point('store', 'si.p2'), point('factory', 'si.p3'))),
        h('p', { class: 'signin-foot' }, tenant.demoNotice ? P.L(tenant.demoNotice) : P.t('si.sample'))),
      h('section', { class: 'signin-panel' },
        h('form', { class: 'signin-card', onsubmit: (e) => { e.preventDefault(); P.signIn(picked.id, app); } },
          h('div', { class: 'signin-head' },
            h('h2', null, P.t('si.title')),
            h('div', { class: 'seg seg-light', role: 'group', 'aria-label': P.t('demo.language') }, P.i18n.locales.map((l) => h('button', { type: 'button', class: l === P.locale ? 'on' : '', 'aria-pressed': l === P.locale ? 'true' : 'false', onclick: () => { try { localStorage.setItem('vp.localePinned', '1'); } catch (e) { /* storage blocked */ } P.i18n.set(l); } }, l === 'vi' ? 'Tiếng Việt' : 'English')))),
          h('p', { class: 'muted' }, P.t('si.sub')),
          h('div', { class: 'si-people', role: 'radiogroup', 'aria-label': P.t('demo.persona') }, featured.map((u) => h('button', { type: 'button', role: 'radio', 'aria-checked': u.id === picked.id ? 'true' : 'false', class: 'si-person' + (u.id === picked.id ? ' on' : ''), onclick: () => pick(u.id) },
            UI.avatar(u.name), h('span', null, h('strong', null, u.name), h('small', null, roleOf(u)))))),
          h('label', { class: 'field' }, h('span', { class: 'si-label' }, P.t('si.others')),
            h('select', { class: 'inp', onchange: (e) => pick(e.target.value) }, P.personOptions(users, picked.id, (u) => u.name + ' — ' + roleOf(u)))),
          h('label', { class: 'field' }, h('span', { class: 'si-label' }, P.t('si.email')), h('input', { class: 'inp', type: 'email', value: picked.email || '', readonly: true, autocomplete: 'off' })),
          h('div', { class: 'field' }, h('span', { class: 'si-label' }, P.t('si.openIn')),
            h('div', { class: 'si-apps', role: 'radiogroup', 'aria-label': P.t('si.openIn') }, choices.map((a) => h('button', { type: 'button', role: 'radio', 'aria-checked': a === app ? 'true' : 'false', class: 'si-app' + (a === app ? ' on' : ''), onclick: () => { P.vsSet('si.app', a); P.render(); } }, P.icon(APP_ICON[a]), P.t('app.' + a))))),
          h('button', { type: 'submit', class: 'btn btn-primary btn-big' }, P.t('si.go')),
          P.tour.has(tenant.id) ? h('button', { type: 'button', class: 'btn btn-ghost si-tour', title: P.t('tour.startHint'), onclick: () => P.tour.start(tenant.id) }, P.icon('map'), P.t('tour.start')) : null,
          h('p', { class: 'si-note' }, P.t('si.noPassword')))));
  };
})(window.P);
