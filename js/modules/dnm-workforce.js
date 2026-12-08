(function (P) {
  const UI = P.ui, h = P.h;
  P.dnm = P.dnm || {};
  P.i18n.add({
    'ent.employee': ['Nhân viên', 'Employee'], 'ent.employee.pl': ['Nhân viên', 'Employees'],
    'ent.agentAgreement': ['Hợp đồng cộng tác', 'Agent agreement'], 'ent.agentAgreement.pl': ['Cộng tác viên và hợp đồng', 'Agents and agreements'],
    'ent.territory': ['Địa bàn', 'Territory'], 'ent.territory.pl': ['Địa bàn kinh doanh', 'Sales territories'],
    'agent.sub': ['Một cộng tác viên có thể làm việc với nhiều doanh nghiệp bằng cùng một danh tính. Mỗi hợp đồng chỉ có hiệu lực trong phạm vi một doanh nghiệp.', 'An agent can work with several organizations under one identity. Each agreement applies to one organization only.'],
    'agent.invite': ['Mời cộng tác viên', 'Invite agent'],
    'agent.linked': ['Đã liên kết danh tính có sẵn trên nền tảng. Hợp đồng và quyền truy cập ở doanh nghiệp khác không bị ảnh hưởng và không hiển thị tại đây.', 'Linked to an identity that already exists on the platform. Agreements and access at other organizations are unaffected and not visible here.'],
    'agent.expiring': ['Hợp đồng hết hạn sau {n} ngày. Khi hết hạn, quy trình bàn giao đại lý sẽ được khởi tạo.', 'The agreement expires in {n} days. On expiry a dealer handover is started.'],
    'agent.otherTenants': ['Việc chấm dứt chỉ ảnh hưởng đến {tenant}. Hợp đồng của cộng tác viên với doanh nghiệp khác giữ nguyên.', 'Termination affects {tenant} only. The agent’s agreements with other organizations stay as they are.'],
    'agent.portfolio': ['Đại lý đang phụ trách', 'Dealers currently assigned'],
    'cmd.agentAgreement.submit': ['Gửi xem xét', 'Submit for review'], 'cmd.agentAgreement.activate': ['Duyệt và kích hoạt', 'Approve and activate'],
    'cmd.agentAgreement.suspend': ['Tạm ngưng', 'Suspend'], 'cmd.agentAgreement.resume': ['Tiếp tục', 'Resume'],
    'cmd.agentAgreement.renew': ['Gia hạn', 'Renew'], 'cmd.agentAgreement.terminate': ['Chấm dứt hợp đồng', 'Terminate agreement'], 'cmd.agentAgreement.expire': ['Ghi nhận hết hạn', 'Record expiry'],
    'f.agentUserId': ['Cộng tác viên', 'Agent'], 'f.productLineIds': ['Dòng sản phẩm được bán', 'Authorized product lines'], 'f.territoryIds': ['Địa bàn được phép', 'Authorized territories'],
    'f.dealerScope': ['Phạm vi đại lý', 'Dealer scope'], 'f.commissionPct': ['Hoa hồng %', 'Commission %'], 'f.canCreateDealer': ['Được tạo đại lý trực tiếp', 'May create dealers directly'],
    'f.dataAccess': ['Chính sách truy cập dữ liệu', 'Data access policy'], 'f.conflictDeclared': ['Đã khai báo xung đột lợi ích', 'Conflict of interest declared'], 'f.conflictNote': ['Nội dung khai báo', 'Declaration'],
    'f.jobTitle': ['Chức danh', 'Job title'], 'f.hireDate': ['Ngày vào làm', 'Hire date'], 'f.managerUserId': ['Người quản lý', 'Manager'], 'f.baseSalary': ['Lương cơ bản', 'Base salary'],
    'f.dealers': ['Số đại lý', 'Dealers'], 'f.portfolioRevenue': ['Doanh thu danh mục / tháng', 'Portfolio revenue / month'], 'f.roles': ['Vai trò hệ thống', 'System roles'],
    'st.ASSIGNED_ONLY': ['Chỉ đại lý được phân công', 'Assigned dealers only'], 'st.TERRITORY': ['Mọi đại lý trong địa bàn', 'All dealers in territory'], 'st.ASSIGNED_DEALERS': ['Chỉ dữ liệu của đại lý được phân công', 'Assigned dealers’ data only'],
    'err.CONFLICT_NOT_DECLARED': ['Cộng tác viên chưa khai báo xung đột lợi ích', 'The agent has not declared conflicts of interest'],
    'tab.portfolio': ['Danh mục đại lý', 'Dealer portfolio'], 'tab.dealers': ['Đại lý', 'Dealers'],
    'ntf.agreementExpiring': ['Hợp đồng cộng tác {no} sắp hết hạn', 'Agent agreement {no} is about to expire'],
  });

  const empUser = (r) => P.user(r.userId) || {};
  const portfolioTable = (userId) => {
    const rows = P.svc.dealer.portfolio(userId);
    return UI.table({ key: 'pf:' + userId, rows, cols: [
      { key: 'd', label: () => P.tf('dealerAccountId'), render: (a) => P.linkTo('dealerAccount', a.dealerAccountId), text: (a) => P.labelOf('dealerAccounts', a.dealerAccountId) },
      { key: 'role', label: () => P.tf('role'), render: (a) => UI.badge(a.role, null, a.role === 'PRIMARY' ? 'info' : 'neutral') },
      { key: 'risk', label: () => P.tf('riskLevel'), render: (a) => UI.badge((P.get('dealerAccounts', a.dealerAccountId) || {}).riskLevel) },
      { key: 'rev', label: () => P.t('f.portfolioRevenue'), align: 'right', value: (a) => P.svc.rev.avg(a.dealerAccountId, 4), render: (a) => P.fmt.money(P.svc.rev.avg(a.dealerAccountId, 4)) },
      { key: 'effectiveFrom', label: () => P.tf('effectiveFrom'), render: (a) => P.fmt.date(a.effectiveFrom) },
    ] });
  };
  P.dnm.portfolioTable = portfolioTable;
  P.dnm.portfolioRevenue = (userId) => P.sum(P.svc.dealer.portfolio(userId).filter((a) => a.role === 'PRIMARY'), (a) => P.svc.rev.avg(a.dealerAccountId, 4));

  P.entity({
    key: 'employee', collection: 'employees', path: 'employees', nav: { section: 'people', order: 1 },
    perm: { read: 'employee.read', create: 'employee.create', update: 'employee.update' },
    title: (r) => empUser(r).name || r.code, sub: (r) => r.code + '  ' + P.L(r.jobTitle), statusField: 'status', initial: 'ACTIVE',
    columns: ['code', { key: 'userId', label: () => P.tf('name'), render: (r) => UI.link(empUser(r).name, P.href('employee', r.id)), text: (r) => empUser(r).name }, 'jobTitle', 'departmentId', { key: 'dealers', label: () => P.t('f.dealers'), align: 'right', value: (r) => P.svc.dealer.portfolio(r.userId).length }, 'status'],
    fields: [
      { name: 'code', required: true }, { name: 'userId', label: () => P.tf('name'), type: 'select', options: () => P.usersInTenant().filter((u) => (P.membership(u.id) || {}).type === 'EMPLOYEE').map((u) => ({ value: u.id, label: u.name })), required: true, noEdit: true, render: (r) => empUser(r).name },
      { name: 'jobTitle', type: 'i18n', required: true }, { name: 'departmentId', type: 'ref', collection: 'departments', required: true },
      { name: 'hireDate', type: 'date', required: true }, { name: 'legalEntityId', type: 'ref', collection: 'legalEntities' }, { name: 'status', type: 'select', auto: true },
    ],
    extraKv: (r) => [[P.tf('email'), empUser(r).email], [P.t('f.managerUserId'), P.userName(empUser(r).managerId)], [P.t('f.roles'), ((P.membership(r.userId) || {}).roles || []).map((x) => P.t('role.' + x)).join(', ')], [P.t('f.portfolioRevenue'), P.fmt.money(P.dnm.portfolioRevenue(r.userId))]],
    tabs: [{ key: 'portfolio', count: (r) => P.svc.dealer.portfolio(r.userId).length, show: () => P.can('assignment.read'), render: (r) => UI.section(null, portfolioTable(r.userId)) }],
  });

  // ---- agents and agreements ----------------------------------------------
  const daysToExpiry = (r) => (r.effectiveTo ? P.daysBetween(P.today(), r.effectiveTo) : 9999);
  function invite() {
    UI.formModal({
      title: P.t('agent.invite'), intro: P.t('agent.sub'),
      fields: [{ name: 'name', required: true }, { name: 'email', required: true }, { name: 'effectiveFrom', type: 'date', required: true, default: () => P.today() }, { name: 'effectiveTo', type: 'date', required: true, default: () => P.days(365) }, { name: 'commissionPct', type: 'number', default: 3, min: 0 }],
      onSubmit: (v) => {
        let created;
        P.cmd('agent.invite', () => {
          P.requireCan('agent.create');
          let user = P.db.users.find((u) => u.email.toLowerCase() === v.email.toLowerCase());
          const linked = !!user;
          if (!user) { user = { id: P.id('u'), name: v.name, email: v.email, locale: 'vi', memberships: [] }; P.db.users.push(user); }
          if (!P.membership(user.id)) user.memberships.push({ tenantId: P.session.tenantId, type: 'AGENT', roles: ['INDEPENDENT_AGENT'], status: 'INVITED' });
          created = P.insert('agentAgreements', { no: P.nextNo('HĐCT'), agentUserId: user.id, status: 'DRAFT', effectiveFrom: v.effectiveFrom, effectiveTo: v.effectiveTo, productLineIds: [], territoryIds: [], dealerScope: 'ASSIGNED_ONLY', commissionPct: v.commissionPct, canCreateDealer: false, dataAccess: 'ASSIGNED_DEALERS', conflictDeclared: false, identityLinked: linked, statusHistory: [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create' }] });
          P.audit('AGENT_INVITED', 'agentAgreement', created.id, { linked });
        });
        if (created) P.go(P.href('agentAgreement', created.id));
      },
    });
  }
  const setMembership = (userId, status) => { const m = P.membership(userId); if (m) m.status = status; };

  P.entity({
    key: 'agentAgreement', collection: 'agentAgreements', path: 'agent-agreements', nav: { section: 'dnm', order: 6 }, subtitle: 'agent.sub', create: false,
    perm: { read: 'agent.read', create: 'agent.create', update: 'agent.update' },
    title: (r) => P.userName(r.agentUserId) + ' — ' + r.no, statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'IN_REVIEW', 'ACTIVE'],
    editable: (r) => ['DRAFT', 'IN_REVIEW'].includes(r.status),
    columns: ['no', 'agentUserId', 'effectiveFrom', 'effectiveTo', 'territoryIds', 'commissionPct', { key: 'dealers', label: () => P.t('f.dealers'), align: 'right', value: (r) => P.svc.dealer.portfolio(r.agentUserId).length }, 'status'],
    rowClass: (r) => (r.status === 'ACTIVE' && daysToExpiry(r) <= 30 ? 'row-warn' : ''),
    fields: [
      { name: 'no', auto: true }, { name: 'agentUserId', type: 'user', auto: true },
      { name: 'effectiveFrom', type: 'date', required: true }, { name: 'effectiveTo', type: 'date', required: true },
      { name: 'productLineIds', type: 'multi', collection: 'productLines' }, { name: 'territoryIds', type: 'multi', collection: 'territories' },
      { name: 'dealerScope', type: 'select', options: ['ASSIGNED_ONLY', 'TERRITORY'], required: true }, { name: 'dataAccess', type: 'select', options: ['ASSIGNED_DEALERS'], required: true },
      { name: 'commissionPct', type: 'number', min: 0, unit: '%' }, { name: 'canCreateDealer', type: 'bool' },
      { name: 'conflictDeclared', type: 'bool' }, { name: 'conflictNote', type: 'textarea' }, { name: 'status', type: 'select', auto: true },
    ],
    banner: (r) => [
      r.identityLinked ? UI.note(P.t('agent.linked')) : null,
      r.status === 'ACTIVE' && daysToExpiry(r) <= 30 ? UI.note(P.t('agent.expiring', { n: daysToExpiry(r) }), 'warn') : null,
    ],
    listActions: [{ label: () => P.t('agent.invite'), perm: 'agent.create', kind: 'primary', run: invite }],
    commands: [
      { name: 'submit', from: ['DRAFT'], to: 'IN_REVIEW', perm: 'agent.update', guard: (r) => { if (!r.conflictDeclared) P.fail('CONFLICT_NOT_DECLARED'); if (!r.territoryIds.length) P.fail('REQUIRED_FIELD', { field: P.tf('territoryIds') }); } },
      { name: 'activate', from: ['IN_REVIEW'], to: 'ACTIVE', perm: 'agent_agreement.approve', sod: ['createdBy'], primary: true, run: (r) => setMembership(r.agentUserId, 'ACTIVE'), event: 'AgentAgreementActivated' },
      { name: 'suspend', from: ['ACTIVE'], to: 'SUSPENDED', perm: 'agent.suspend', reason: true, run: (r) => { setMembership(r.agentUserId, 'SUSPENDED'); P.dnm.startOffboarding({ userId: r.agentUserId, reason: 'SUSPENSION', mode: 'EMERGENCY', effectiveDate: P.today(), agreementId: r.id, skipRevoke: true }); } },
      { name: 'resume', from: ['SUSPENDED'], to: 'ACTIVE', perm: 'agent_agreement.approve', run: (r) => setMembership(r.agentUserId, 'ACTIVE') },
      { name: 'renew', from: ['ACTIVE'], to: 'ACTIVE', perm: 'agent_agreement.approve', form: [{ name: 'effectiveTo', type: 'date', required: true, default: () => P.days(365) }], run: (r, i) => { r.effectiveTo = i.effectiveTo; } },
      { name: 'terminate', from: ['ACTIVE', 'SUSPENDED'], to: 'TERMINATED', perm: 'agent.terminate', reason: true, danger: true,
        form: () => [{ type: 'note', kind: 'warn', text: P.t('agent.otherTenants', { tenant: P.tenant().name }) }, { name: 'effectiveDate', label: () => P.tf('effectiveTo'), type: 'date', required: true, default: () => P.today() }, { name: 'emergency', type: 'bool', checkLabel: P.t('off.emergency') }],
        run: (r, i) => { r.effectiveTo = i.effectiveDate; P.dnm.startOffboarding({ userId: r.agentUserId, reason: 'AGREEMENT_TERMINATED', mode: i.emergency ? 'EMERGENCY' : 'PLANNED', effectiveDate: i.effectiveDate, agreementId: r.id, note: i.reason }); }, event: 'AgentAgreementTerminated' },
      { name: 'expire', from: ['ACTIVE'], to: 'EXPIRED', perm: 'agent.update', show: (r) => daysToExpiry(r) < 0, run: (r) => P.dnm.startOffboarding({ userId: r.agentUserId, reason: 'AGREEMENT_EXPIRED', mode: 'EMERGENCY', effectiveDate: P.today(), agreementId: r.id }) },
    ],
    tabs: [{ key: 'portfolio', label: () => P.t('agent.portfolio'), count: (r) => P.svc.dealer.portfolio(r.agentUserId).length, render: (r) => UI.section(null, portfolioTable(r.agentUserId)) }],
  });
  P.i18n.add({ 'err.REQUIRED_FIELD': ['Chưa nhập: {field}', 'Missing: {field}'] });
  P.onBoot(() => {
    for (const a of (P.db.agentAgreements || []).filter((x) => x.status === 'ACTIVE' && !x.expiryNotified && daysToExpiry(x) <= 90 && x.tenantId === 't1')) {
      a.expiryNotified = true;
      (P.db.notifications = P.db.notifications || []).unshift({ id: P.id('ntf'), tenantId: a.tenantId, userId: 'u_sd', key: 'ntf.agreementExpiring', params: { no: a.no }, link: '#/portal/agent-agreements/' + a.id, read: false, createdAt: P.now() });
    }
  });

  // ---- territories --------------------------------------------------------
  P.entity({
    key: 'territory', collection: 'territories', path: 'territories', nav: { section: 'dnm', order: 7 },
    perm: { read: 'territory.read', create: 'territory.create', update: 'territory.update' },
    columns: ['code', 'name', 'managerUserId', { key: 'dealers', label: () => P.t('f.dealers'), align: 'right', value: (r) => P.where('dealerAccounts', (d) => d.territoryId === r.id).length }],
    fields: [{ name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'managerUserId', type: 'select', options: () => P.usersInTenant().map((u) => ({ value: u.id, label: u.name })), render: (r) => P.userName(r.managerUserId) }],
    tabs: [{ key: 'dealers', render: (r) => UI.section(null, P.rel('dealerAccount', P.where('dealerAccounts', (d) => d.territoryId === r.id && P.canSeeDealer(d.id)), ['code', 'name', 'classification', 'province', 'riskLevel', 'status'])) }],
  });
})(window.P);
