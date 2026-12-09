(function (P) {
  const UI = P.ui, h = P.h;
  P.i18n.add({
    'home.title': ['Xin chào, {name}', 'Hello, {name}'],
    'home.sub': ['Việc cần chú ý hôm nay tại {tenant}', 'What needs attention today at {tenant}'],
    'home.myDealers': ['Đại lý tôi phụ trách', 'Dealers I look after'],
    'home.noPrimary': ['Đại lý chưa có người phụ trách chính', 'Dealers without a primary assignee'],
    'home.noBackup': ['Đại lý chiến lược thiếu người dự phòng', 'Strategic dealers without a backup'],
    'home.highRisk': ['Đại lý rủi ro cao', 'High-risk dealers'],
    'home.overdueCommit': ['Cam kết quá hạn', 'Overdue commitments'],
    'home.pendingApprovals': ['Chờ tôi phê duyệt', 'Waiting for my approval'],
    'home.openHandovers': ['Hồ sơ bàn giao đang mở', 'Open handover cases'],
    'home.quarantine': ['Lô đang biệt trữ', 'Lots in quarantine'],
    'home.expiring': ['Lô hết hạn trong 60 ngày', 'Lots expiring within 60 days'],
    'home.regExpiring': ['Số đăng ký sắp hết hạn', 'Registrations expiring soon'],
    'home.overdueAr': ['Công nợ quá hạn', 'Overdue receivables'],
    'home.attention': ['Cần xử lý', 'Needs action'],
    'home.recent': ['Hoạt động gần đây', 'Recent activity'],
    'home.shortcuts': ['Lối tắt', 'Shortcuts'],
    'home.nothing': ['Không có việc tồn đọng. Mọi thứ đang ổn.', 'Nothing is waiting. All clear.'],
    'home.salesTrend': ['Doanh số 6 tháng gần nhất', 'Sales over the last 6 months'],
    'home.byRegion': ['Doanh số bình quân tháng theo khu vực', 'Average monthly sales by region'],
    'apr.title': ['Phê duyệt', 'Approvals'],
    'apr.sub': ['Người yêu cầu không thể tự duyệt yêu cầu của mình.', 'Requesters cannot approve their own requests.'],
    'apr.pending': ['Đang chờ', 'Pending'], 'apr.decided': ['Đã xử lý', 'Decided'],
    'apr.reject': ['Từ chối', 'Reject'], 'apr.approve': ['Phê duyệt', 'Approve'],
    'apr.type': ['Loại yêu cầu', 'Request type'],
    'ntf.title': ['Thông báo', 'Notifications'], 'ntf.markAll': ['Đánh dấu đã đọc tất cả', 'Mark all as read'],
    'ntf.sub': ['Thông báo hiển thị theo ngôn ngữ của người nhận, không theo ngôn ngữ của người gửi.', 'Notifications appear in the recipient’s language, not the sender’s.'],
    'ntf.empty': ['Bạn chưa có thông báo nào', 'You have no notifications'],
    'platform.tenants': ['Doanh nghiệp trên nền tảng', 'Tenants on the platform'],
    'platform.grant': ['Quyền hỗ trợ có thời hạn', 'Time-limited support access'],
    'platform.grantText': ['Mọi lần truy cập dữ liệu doanh nghiệp để hỗ trợ đều phải được doanh nghiệp cấp quyền, có thời hạn và được ghi nhật ký.', 'Any access to tenant data for support must be granted by the tenant, time-limited and audited.'],
    'platform.users': ['Người dùng', 'Users'], 'platform.profile': ['Ngành', 'Industry profile'],
    'f.requestedAt': ['Thời điểm yêu cầu', 'Requested at'], 'f.decisionReason': ['Lý do quyết định', 'Decision reason'],
  });

  const stat = (label, value, href, kind) => h('a', { href, class: 'stat-link' }, UI.stat(label, typeof value === 'number' ? UI.num(value, null, 'home:' + label) : value, null, kind));

  function salesCharts(dealers) {
    const months = {}, byTerritory = {};
    for (const d of dealers) {
      const m = P.svc.rev.monthly(d.id, 7).slice(0, -1);
      for (const x of m) months[x.month] = (months[x.month] || 0) + x.revenue;
      byTerritory[d.territoryId] = (byTerritory[d.territoryId] || 0) + P.sum(m, 'revenue') / Math.max(1, m.length);
    }
    const keys = Object.keys(months).sort();
    if (!keys.length) return null;
    const regions = Object.keys(byTerritory).map((id) => ({ label: P.labelOf('territories', id), value: byTerritory[id] })).sort((a, b) => b.value - a.value);
    return UI.grid(2,
      UI.section(P.t('home.salesTrend'), UI.lineChart({ title: P.t('home.salesTrend'), labels: keys.map(P.fmt.month), series: [{ label: P.t('home.salesTrend'), values: keys.map((k) => months[k]) }] })),
      UI.section(P.t('home.byRegion'), UI.bars(regions, { fmt: P.fmt.vnd })));
  }

  function dashboard() {
    const tiles = [], key = [];
    const visible = P.visibleDealerIds();
    const dealers = P.where('dealerAccounts', (d) => visible.has(d.id));
    const active = dealers.filter((d) => d.status === 'ACTIVE');
    if (P.can('dealer.read')) {
      tiles.push(stat(P.t('home.myDealers'), active.length, '#/portal/dealers'));
      const noPrimary = active.filter((d) => !P.svc.dealer.primary(d.id)).length;
      const noBackup = active.filter((d) => d.classification === 'STRATEGIC' && !P.svc.dealer.activeAssignments(d.id).some((a) => a.role === 'BACKUP')).length;
      tiles.push(stat(P.t('home.noPrimary'), noPrimary, '#/portal/dealers', noPrimary ? 'bad' : null));
      key.push(stat(P.t('home.noBackup'), noBackup, '#/portal/risk', noBackup ? 'warn' : null));
      key.push(stat(P.t('home.highRisk'), active.filter((d) => ['HIGH', 'CRITICAL'].includes(d.riskLevel)).length, '#/portal/risk', 'bad'));
    }
    if (P.can('activity.read')) {
      const overdue = P.where('relationshipCommitments', (c) => visible.has(c.dealerAccountId) && (c.status === 'OVERDUE' || (['OPEN', 'IN_PROGRESS'].includes(c.status) && c.dueDate < P.today()))).length;
      tiles.push(stat(P.t('home.overdueCommit'), overdue, '#/portal/commitments', overdue ? 'warn' : null));
    }
    if (P.can('handover.read')) tiles.push(stat(P.t('home.openHandovers'), P.where('handoverCases', (c) => !['COMPLETED', 'CANCELLED', 'EXCEPTION_APPROVED'].includes(c.status)).length, '#/portal/handovers', 'info'));
    if (P.can('inventory.read')) {
      tiles.push(stat(P.t('home.quarantine'), P.where('inventoryLots', (l) => l.status === 'QUARANTINE').length, '#/portal/lots', 'warn'));
      tiles.push(stat(P.t('home.expiring'), P.where('inventoryLots', (l) => l.qty > 0 && l.status === 'RELEASED' && P.daysBetween(P.today(), l.expiryDate) <= 60).length, '#/portal/lots', 'warn'));
    }
    if (P.can('product.read')) tiles.push(stat(P.t('home.regExpiring'), P.where('productRegistrations', (r) => P.daysBetween(P.today(), r.validTo) <= 60).length, '#/portal/registrations', 'bad'));
    if (P.canAny(['finance.read', 'finance.read_ar'])) key.push(stat(P.t('home.overdueAr'), P.fmt.compact(P.svc.fin.overdue()), '#/portal/invoices', 'bad'));
    if (P.can('approval.act')) tiles.push(stat(P.t('home.pendingApprovals'), P.where('approvalRequests', (a) => a.status === 'PENDING' && a.requestedBy !== P.session.userId && P.can(a.perm)).length, '#/portal/approvals', 'info'));

    const mine = P.where('notifications', (n) => n.userId === P.session.userId).slice(0, 6);
    const recent = P.all('auditEvents').slice(0, 8);
    return UI.page({
      title: P.t('home.title', { name: P.me().name }),
      subtitle: P.t('home.sub', { tenant: P.tenant().name }),
      body: [
        key.length ? h('div', { class: 'stats stats-key' }, key) : null,
        tiles.length ? UI.stats(tiles) : null,
        P.can('dealer.read') ? salesCharts(active) : null,
        UI.grid(2,
          UI.section(P.t('nav.notifications'), mine.length ? notificationList(mine) : UI.allClear(P.t('home.nothing')), [UI.link(P.t('c.view'), '#/portal/notifications')]),
          P.can('audit.read') || P.can('report.read') ? UI.section(P.t('home.recent'), UI.timeline(recent.map((a) => ({ at: a.occurredAt, title: P.auditLabel(a.action), by: P.userName(a.actorUserId) })))) : null),
      ],
    });
  }
  const notificationList = (rows) => h('ul', { class: 'timeline' }, rows.map((n) => h('li', null, h('div', { class: 'tl-when' }, P.fmt.datetime(n.createdAt)), h('div', { class: 'tl-what', style: n.read ? '' : 'font-weight:600' }, n.link ? UI.link(P.t(n.key, n.params), n.link) : P.t(n.key, n.params)))));

  function notifications() {
    const rows = P.where('notifications', (n) => n.userId === P.session.userId);
    for (const n of rows) n.read = true;
    P.store.save();
    return UI.page({ title: P.t('ntf.title'), subtitle: P.t('ntf.sub'), body: UI.section(null, rows.length ? notificationList(rows) : UI.empty(P.t('ntf.empty'), null, { icon: 'bell' })) });
  }

  function approvals() {
    const all = P.all('approvalRequests');
    const decide = (row, decision) => UI.confirm({ title: P.t(decision === 'APPROVED' ? 'apr.approve' : 'apr.reject'), text: row.title, reason: decision === 'REJECTED', danger: decision === 'REJECTED', onYes: (reason) => P.cmd('approval.' + decision.toLowerCase(), () => { P.svc.approval.decide(row.id, decision, reason); UI.toast(P.t('c.saved')); }) });
    const cols = (pending) => [
      { key: 'no', label: P.tf('no') },
      { key: 'type', label: P.t('apr.type'), render: (r) => P.tAny(['apr.type.' + r.type]) },
      { key: 'title', label: P.tf('title'), render: (r) => (r.entityKey && P.entities[r.entityKey] ? UI.link(r.title, P.href(r.entityKey, r.entityId)) : r.title) },
      { key: 'amount', label: P.tf('amount'), align: 'right', render: (r) => (r.amount ? P.fmt.money(r.amount) : '') },
      { key: 'requestedBy', label: P.tf('requestedBy'), render: (r) => P.userName(r.requestedBy) },
      { key: 'requestedAt', label: P.t('f.requestedAt'), render: (r) => P.fmt.datetime(r.requestedAt) },
      pending ? { key: 'x', label: '', render: (r) => (P.can(r.perm) ? h('div', { class: 'actions' }, UI.btn(P.t('apr.approve'), () => decide(r, 'APPROVED'), 'primary'), UI.btn(P.t('apr.reject'), () => decide(r, 'REJECTED'), 'danger')) : UI.badge('PENDING')) }
        : { key: 'status', label: P.tf('status'), render: (r) => [UI.badge(r.status), ' ', h('span', { class: 'muted' }, P.userName(r.decidedBy) + (r.decisionReason ? ' — ' + r.decisionReason : ''))] },
    ];
    const pending = all.filter((a) => a.status === 'PENDING'), decided = all.filter((a) => a.status !== 'PENDING');
    return UI.page({ title: P.t('apr.title'), subtitle: P.t('apr.sub'), body: UI.tabs([
      { key: 'p', label: P.t('apr.pending'), count: pending.length, render: () => UI.section(null, UI.table({ key: 'apr-p', cols: cols(true), rows: pending, empty: UI.allClear(P.t('apr.none')) })) },
      { key: 'd', label: P.t('apr.decided'), count: decided.length, render: () => UI.section(null, UI.table({ key: 'apr-d', cols: cols(false), rows: decided })) },
    ], 'approvals') });
  }

  function platform() {
    return UI.page({ title: P.t('platform.title'), subtitle: P.t('platform.noBusiness'), body: [
      UI.section(P.t('platform.tenants'), UI.table({ key: 'plat', search: false, rows: P.db.tenants, cols: [
        { key: 'code', label: P.tf('code') }, { key: 'name', label: P.tf('name') },
        { key: 'p', label: P.t('platform.profile'), render: (t) => P.industry.summary(t) },
        { key: 'u', label: P.t('platform.users'), align: 'right', render: (t) => P.db.users.filter((u) => u.memberships.some((m) => m.tenantId === t.id)).length },
        { key: 'status', label: P.tf('status'), render: (t) => UI.badge(t.status) },
      ] })),
      UI.section(P.t('platform.grant'), UI.note(P.t('platform.grantText'), 'warn')),
    ] });
  }

  P.page({ path: '', render: dashboard, nav: { section: 'home', order: 1, label: 'nav.dashboard' } });
  P.page({ path: 'approvals', render: approvals, perm: 'approval.act', nav: { section: 'home', order: 2, label: 'nav.approvals' } });
  P.page({ path: 'notifications', render: notifications, nav: { section: 'home', order: 3, label: 'nav.notifications' } });
  P.page({ path: 'platform', render: platform });
})(window.P);
