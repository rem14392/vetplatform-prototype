(function (P) {
  const UI = P.ui, h = P.h;
  P.dnm = P.dnm || {};
  P.i18n.add({
    'ent.offboardingCase': ['Hồ sơ thôi việc', 'Offboarding case'], 'ent.offboardingCase.pl': ['Thôi việc và thu hồi quyền', 'Offboarding and access'],
    'ent.handoverCase': ['Hồ sơ bàn giao', 'Handover case'], 'ent.handoverCase.pl': ['Bàn giao đại lý', 'Dealer handovers'],
    'off.sub': ['Thôi việc là quy trình về con người: quyền truy cập, quyết toán. Thu hồi quyền không bao giờ phải chờ bàn giao xong.', 'Offboarding is the people process: access and settlement. Revoking access never waits for the handover to finish.'],
    'ho.sub': ['Bàn giao là quy trình liên tục kinh doanh: mỗi đại lý có người kế nhiệm chịu trách nhiệm và xác nhận đã tiếp nhận.', 'Handover is the business-continuity process: each dealer gets an accountable successor who confirms acceptance.'],
    'off.record': ['Ghi nhận nghỉ việc', 'Record departure'], 'off.emergency': ['Khẩn cấp: thu hồi quyền truy cập ngay lập tức', 'Emergency: revoke access immediately'],
    'off.snapshot': ['Ảnh chụp danh mục tại thời điểm khởi tạo', 'Portfolio snapshot at initiation'],
    'off.settlement': ['Quyết toán', 'Settlement'], 'off.linkedHandover': ['Hồ sơ bàn giao liên quan', 'Linked handover'],
    'off.accessNow': ['Trạng thái truy cập hiện tại', 'Current access'], 'off.restrictedText': ['Trong thời gian báo trước, người này chỉ còn quyền xem.', 'During the notice period this person has read-only access.'],
    'off.revokedText': ['Mọi phiên đăng nhập, phiên di động và khóa API đã bị thu hồi. Dữ liệu lưu trên thiết bị bị xóa ở lần kết nối kế tiếp.', 'All sessions, mobile sessions and API credentials are revoked. Cached device data is wiped on the next connection.'],
    'off.s.commission': ['Chốt hoa hồng', 'Commission settled'], 'off.s.payroll': ['Chốt lương', 'Payroll settled'], 'off.s.expenses': ['Chi phí tạm ứng', 'Expenses and advances cleared'], 'off.s.assets': ['Thu hồi tài sản công ty', 'Company assets returned'], 'off.s.collections': ['Đối chiếu tiền thu hộ chưa nộp', 'Uncollected dealer payments reconciled'],
    'off.n.dealers': ['Đại lý phụ trách', 'Assigned dealers'], 'off.n.strategic': ['Đại lý chiến lược', 'Strategic dealers'], 'off.n.noBackup': ['Không có người dự phòng', 'Without backup'], 'off.n.orders': ['Đơn hàng đang mở', 'Open orders'],
    'off.n.commitments': ['Cam kết đang mở', 'Open commitments'], 'off.n.tasks': ['Việc đang mở', 'Open tasks'], 'off.n.revenue': ['Doanh thu danh mục / tháng', 'Portfolio revenue / month'], 'off.n.receivable': ['Công nợ danh mục', 'Portfolio receivables'],
    'ho.dealers': ['Đại lý cần bàn giao', 'Dealers to hand over'], 'ho.comms': ['Thông báo tới đại lý', 'Dealer communications'],
    'ho.successor': ['Người kế nhiệm', 'Successor'], 'ho.pickSuccessor': ['Chọn người kế nhiệm', 'Choose successor'], 'ho.checklist': ['Danh mục kiểm tra', 'Checklist'],
    'ho.accept': ['Xác nhận tiếp nhận', 'Confirm acceptance'], 'ho.review': ['Quản lý duyệt', 'Manager review'], 'ho.escalate': ['Chuyển cấp trên', 'Escalate'], 'ho.exception': ['Ngoại lệ', 'Exception'],
    'ho.markException': ['Ghi nhận ngoại lệ', 'Record exception'], 'ho.temporary': ['tạm thời', 'temporary'],
    'ho.revenueAtRisk': ['Doanh thu rủi ro (ước tính)', 'Revenue at risk (estimate)'], 'ho.progress': ['Tiến độ', 'Progress'], 'ho.accepted': ['Đã tiếp nhận', 'Accepted'],
    'ho.notComplete': ['Chỉ đổi người phụ trách thì chưa phải bàn giao xong. Người kế nhiệm phải xác nhận đã tiếp nhận thông tin và trách nhiệm còn dang dở.', 'Changing the assignee is not a finished handover. The successor must confirm they have taken over the information and the open responsibilities.'],
    'ho.msgPreview': ['Nội dung gửi theo ngôn ngữ của từng người liên hệ', 'Message in each contact’s own language'],
    'ho.msg': ['Kính gửi {contact}, từ ngày {date}, {successor} sẽ là người phụ trách đại lý {dealer} thay cho {previous}. Mọi cam kết và đơn hàng đang thực hiện vẫn được {tenant} bảo đảm. Hotline chăm sóc đại lý: 1800 0000.', 'Dear {contact}, from {date} {successor} will look after {dealer} in place of {previous}. Every open commitment and order remains guaranteed by {tenant}. Dealer care hotline: 1800 0000.'],
    'ho.k.profile': ['Đã xem hồ sơ đại lý', 'Dealer profile reviewed'], 'ho.k.contacts': ['Đã xem người liên hệ', 'Contacts reviewed'], 'ho.k.history': ['Đã xem lịch sử tương tác', 'Interaction history reviewed'],
    'ho.k.agreements': ['Đã xem thỏa thuận thương mại', 'Commercial agreements reviewed'], 'ho.k.pricing': ['Đã xem giá hiện hành', 'Current pricing reviewed'], 'ho.k.orders': ['Đã xem đơn hàng đang mở', 'Open orders reviewed'],
    'ho.k.payments': ['Đã xem tình trạng công nợ', 'Payment status reviewed'], 'ho.k.commitments': ['Đã nhận các cam kết còn dang dở', 'Outstanding commitments taken over'], 'ho.k.complaints': ['Đã xem khiếu nại', 'Complaints reviewed'],
    'ho.k.followUp': ['Đã hẹn lần làm việc kế tiếp', 'Next follow-up scheduled'],
    'cmd.offboardingCase.restrict': ['Hạn chế quyền (chỉ xem)', 'Restrict access (read-only)'], 'cmd.offboardingCase.revoke': ['Thu hồi quyền truy cập ngay', 'Revoke access now'],
    'cmd.offboardingCase.settle': ['Chuyển sang quyết toán', 'Start settlement'], 'cmd.offboardingCase.complete': ['Hoàn tất thôi việc', 'Complete offboarding'], 'cmd.offboardingCase.cancel': ['Hủy (rút đơn nghỉ việc)', 'Cancel (resignation withdrawn)'],
    'cmd.handoverCase.assessRisk': ['Đánh giá rủi ro danh mục', 'Assess portfolio risk'], 'cmd.handoverCase.assignSuccessors': ['Sang bước phân công kế nhiệm', 'Move to successor assignment'],
    'cmd.handoverCase.transfer': ['Chuyển giao phân công và công việc', 'Transfer assignments and open work'], 'cmd.handoverCase.communicate': ['Gửi thông báo cho đại lý', 'Notify dealers'],
    'cmd.handoverCase.submit': ['Trình duyệt hoàn tất', 'Submit for completion'], 'cmd.handoverCase.complete': ['Duyệt hoàn tất bàn giao', 'Approve completion'],
    'cmd.handoverCase.approveException': ['Duyệt hoàn tất có ngoại lệ', 'Approve with exception'], 'cmd.handoverCase.reopen': ['Mở lại', 'Reopen'], 'cmd.handoverCase.cancel': ['Hủy hồ sơ', 'Cancel case'],
    'f.mode': ['Hình thức', 'Mode'], 'f.effectiveDate': ['Ngày hiệu lực nghỉ', 'Effective date'], 'f.accountableManagerId': ['Quản lý chịu trách nhiệm', 'Accountable manager'], 'f.departingUserId': ['Người rời đi', 'Departing person'],
    'f.offboardingCaseId': ['Hồ sơ thôi việc', 'Offboarding case'], 'f.handoverCaseId': ['Hồ sơ bàn giao', 'Handover case'], 'f.personType': ['Đối tượng', 'Person type'], 'f.message': ['Nội dung', 'Message'], 'f.locale': ['Ngôn ngữ', 'Language'], 'f.sentAt': ['Đã gửi lúc', 'Sent at'],
    'st.PLANNED_MODE': ['Có kế hoạch', 'Planned'], 'st.EMERGENCY': ['Khẩn cấp', 'Emergency'], 'st.TERMINATION': ['Chấm dứt hợp đồng lao động', 'Termination'], 'st.AGREEMENT_TERMINATED': ['Chấm dứt hợp đồng cộng tác', 'Agreement terminated'],
    'st.AGREEMENT_EXPIRED': ['Hợp đồng cộng tác hết hạn', 'Agreement expired'], 'st.SUSPENSION': ['Tạm đình chỉ', 'Suspension'], 'st.UNAVAILABLE': ['Vắng mặt dài ngày', 'Extended unavailability'], 'st.SENT': ['Đã gửi', 'Sent'], 'st.NO_CONSENT': ['Chưa đồng ý kênh nào', 'No channel consent'],
    'err.SUCCESSOR_MISSING': ['Còn {n} đại lý chưa có người kế nhiệm hoặc ngoại lệ được duyệt', '{n} dealers have neither a successor nor an approved exception'],
    'err.SETTLEMENT_OPEN': ['Còn {n} mục quyết toán chưa xong', '{n} settlement items are still open'],
    'err.SUCCESSOR_IS_DEPARTING': ['Người kế nhiệm không thể là người đang rời đi', 'The successor cannot be the departing person'],
    'err.SUCCESSOR_CANNOT_APPROVE': ['Người kế nhiệm trong hồ sơ không được tự duyệt hoàn tất', 'A successor in this case cannot approve its completion'],
    'err.CHECKLIST_OPEN': ['Còn {n} mục kiểm tra chưa hoàn tất', '{n} checklist items are still open'],
    'err.ALREADY_OFFBOARDING': ['{name} đã có hồ sơ thôi việc đang mở', '{name} already has an open offboarding case'],
    'tab.snapshot': ['Danh mục', 'Portfolio'], 'tab.settlement': ['Quyết toán', 'Settlement'], 'tab.hoDealers': ['Đại lý', 'Dealers'], 'tab.comms': ['Thông báo đại lý', 'Dealer notices'],
    'ntf.handoverStarted': ['Hồ sơ bàn giao {no}: {name} rời đi, {n} đại lý cần người kế nhiệm', 'Handover {no}: {name} is leaving, {n} dealers need a successor'],
    'ntf.successorAssigned': ['Bạn được chọn kế nhiệm đại lý {dealer}. Vui lòng rà soát và xác nhận tiếp nhận.', 'You are the successor for dealer {dealer}. Please review and confirm acceptance.'],
    'ntf.accessRevoked': ['Đã thu hồi quyền truy cập của {name}', 'Access revoked for {name}'],
  });

  const CHECK = ['profile', 'contacts', 'history', 'agreements', 'pricing', 'orders', 'payments', 'commitments', 'complaints', 'followUp'];
  const RISK_FACTOR = { LOW: 0.05, MEDIUM: 0.2, HIGH: 0.45, CRITICAL: 0.7 };
  const RISK_ORDER = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
  const openStatuses = ['OPEN', 'IN_PROGRESS', 'OVERDUE'];

  function snapshot(userId) {
    const pf = P.svc.dealer.portfolio(userId);
    const ids = [...new Set(pf.map((a) => a.dealerAccountId))];
    const primary = pf.filter((a) => a.role === 'PRIMARY');
    const dealers = ids.map((id) => P.get('dealerAccounts', id)).filter(Boolean);
    return {
      takenAt: P.now(), dealers: ids.length, strategic: dealers.filter((d) => d.classification === 'STRATEGIC').length,
      noBackup: primary.filter((a) => !P.svc.dealer.activeAssignments(a.dealerAccountId).some((x) => x.role === 'BACKUP')).length,
      orders: P.where('salesOrders', (o) => o.salesUserId === userId && ['DRAFT', 'PENDING_APPROVAL', 'CONFIRMED', 'ALLOCATED', 'PARTIALLY_DELIVERED'].includes(o.status)).length,
      commitments: P.where('relationshipCommitments', (c) => c.responsibleUserId === userId && openStatuses.includes(c.status)).length,
      tasks: P.where('salesTasks', (t) => t.assigneeUserId === userId && t.status === 'OPEN').length,
      revenue: P.sum(primary, (a) => P.svc.rev.avg(a.dealerAccountId, 4)), receivable: P.sum(ids, (id) => P.svc.fin.exposure(id)),
      assignments: pf.map((a) => ({ assignmentId: a.id, dealerAccountId: a.dealerAccountId, role: a.role })),
    };
  }
  const atRisk = (dealerId) => { const d = P.get('dealerAccounts', dealerId) || {}; return Math.round(P.svc.rev.avg(dealerId, 4) * (RISK_FACTOR[d.riskLevel] || 0.1)); };

  // opens the offboarding case and its handover case together
  P.dnm.startOffboarding = ({ userId, reason, mode, effectiveDate, agreementId, note, skipRevoke }) => {
    const open = P.find('offboardingCases', (c) => c.userId === userId && !['COMPLETED', 'CANCELLED'].includes(c.status));
    if (open) P.fail('ALREADY_OFFBOARDING', { name: P.userName(userId) });
    const m = P.membership(userId) || {};
    const manager = (P.user(userId) || {}).managerId || P.session.userId;
    const snap = snapshot(userId);
    const emergency = mode === 'EMERGENCY';
    const off = P.insert('offboardingCases', { no: P.nextNo('TV'), userId, personType: m.type === 'AGENT' ? 'AGENT' : 'EMPLOYEE', reason, mode: emergency ? 'EMERGENCY' : 'PLANNED_MODE', effectiveDate, agreementId: agreementId || null, note: note || null, accountableManagerId: manager, status: 'INITIATED', snapshot: snap, settlement: ['commission', 'payroll', 'expenses', 'assets', 'collections'].filter((k) => m.type !== 'AGENT' || k === 'commission' || k === 'collections').map((key) => ({ key, done: false })), statusHistory: [{ status: 'INITIATED', at: P.now(), by: P.session.userId, cmd: 'create', reason: note }] });
    const emp = P.find('employees', (e) => e.userId === userId);
    if (emp) P.update('employees', emp.id, { status: reason === 'SUSPENSION' ? 'SUSPENDED' : 'RESIGNING' });
    const ho = P.insert('handoverCases', { no: P.nextNo('BG'), offboardingCaseId: off.id, departingUserId: userId, accountableManagerId: manager, reason, effectiveDate, status: 'INITIATED', statusHistory: [{ status: 'INITIATED', at: P.now(), by: P.session.userId, cmd: 'create' }] });
    off.handoverCaseId = ho.id;
    for (const a of snap.assignments) {
      const d = P.get('dealerAccounts', a.dealerAccountId) || {};
      P.insert('handoverDealers', { handoverCaseId: ho.id, dealerAccountId: a.dealerAccountId, assignmentId: a.assignmentId, previousAssigneeId: userId, role: a.role, riskLevel: d.riskLevel || 'LOW', revenueAtRisk: atRisk(a.dealerAccountId), successorUserId: emergency ? manager : null, temporary: emergency, status: 'PENDING', accepted: false, exception: null, checklist: CHECK.map((key) => ({ key, done: false })) });
    }
    if (emergency && !skipRevoke) revoke(off);
    P.audit('OFFBOARDING_STARTED', 'offboardingCase', off.id, { userId, reason, mode });
    P.notify({ to: [manager].concat(P.usersWithRole('SALES_DIRECTOR').map((u) => u.id)), key: 'ntf.handoverStarted', params: { no: ho.no, name: P.userName(userId), n: snap.assignments.length }, link: P.href('handoverCase', ho.id) });
    P.emit('OffboardingStarted', { offboardingCaseId: off.id, userId, reason });
    P.emit('HandoverInitiated', { handoverCaseId: ho.id, departingUserId: userId, dealerIds: snap.assignments.map((a) => a.dealerAccountId) });
    return off;
  };
  function revoke(off) {
    P.auth.revoke(off.userId, off.reason);
    off.status = 'ACCESS_REVOKED'; off.accessRevokedAt = P.now();
    (off.statusHistory = off.statusHistory || []).push({ status: 'ACCESS_REVOKED', at: P.now(), by: P.session.userId, cmd: 'revoke' });
    const emp = P.find('employees', (e) => e.userId === off.userId);
    if (emp && off.reason !== 'SUSPENSION') P.update('employees', emp.id, { status: 'TERMINATED', terminationDate: off.effectiveDate });
    P.notify({ to: off.accountableManagerId, key: 'ntf.accessRevoked', params: { name: P.userName(off.userId) }, link: P.href('offboardingCase', off.id) });
  }

  function departureDialog(emp) {
    UI.formModal({
      title: P.t('off.record') + ': ' + P.userName(emp.userId), intro: P.t('off.sub'),
      fields: [
        { name: 'reason', type: 'select', options: ['RESIGNATION', 'TERMINATION', 'SUSPENSION', 'UNAVAILABLE'], required: true, default: 'RESIGNATION' },
        { name: 'effectiveDate', type: 'date', required: true, default: () => P.days(30) },
        { name: 'emergency', type: 'bool', checkLabel: P.t('off.emergency'), wide: true }, { name: 'note', type: 'textarea' },
      ],
      onSubmit: (v) => { let off; P.cmd('offboarding.start', () => { P.requireCan('offboarding.create'); off = P.dnm.startOffboarding({ userId: emp.userId, reason: v.reason, mode: v.emergency ? 'EMERGENCY' : 'PLANNED', effectiveDate: v.emergency ? P.today() : v.effectiveDate, note: v.note }); }); if (off) P.go(P.href('offboardingCase', off.id)); },
    });
  }
  const baseBanner = P.entities.employee.banner;
  P.entities.employee.banner = (r) => [baseBanner ? baseBanner(r) : null, ['ACTIVE', 'ON_LEAVE'].includes(r.status) && P.can('offboarding.create') ? h('div', { class: 'actions', style: 'margin-bottom:12px' }, UI.btn(P.t('off.record'), () => departureDialog(r), 'danger')) : null];

  const snapKv = (s) => UI.stats(UI.stat(P.t('off.n.dealers'), s.dealers), UI.stat(P.t('off.n.strategic'), s.strategic, null, 'info'), UI.stat(P.t('off.n.noBackup'), s.noBackup, null, s.noBackup ? 'bad' : null), UI.stat(P.t('off.n.orders'), s.orders), UI.stat(P.t('off.n.commitments'), s.commitments, null, s.commitments ? 'warn' : null), UI.stat(P.t('off.n.tasks'), s.tasks), UI.stat(P.t('off.n.revenue'), P.fmt.compact(s.revenue)), UI.stat(P.t('off.n.receivable'), P.fmt.compact(s.receivable)));

  P.entity({
    key: 'offboardingCase', collection: 'offboardingCases', path: 'offboarding', nav: { section: 'dnm', order: 11 }, subtitle: 'off.sub', create: false, edit: false,
    perm: { read: 'offboarding.read', create: 'offboarding.create' },
    title: (r) => r.no + ' — ' + P.userName(r.userId), statusField: 'status', states: ['INITIATED', 'ACCESS_RESTRICTED', 'ACCESS_REVOKED', 'SETTLEMENT', 'COMPLETED'],
    columns: ['no', 'userId', 'personType', 'reason', 'mode', 'effectiveDate', 'accountableManagerId', 'status'],
    fields: [
      { name: 'no' }, { name: 'userId', label: () => P.t('f.departingUserId'), type: 'user' }, { name: 'personType', type: 'select' }, { name: 'reason', type: 'select' }, { name: 'mode', type: 'select', badge: true },
      { name: 'effectiveDate', type: 'date' }, { name: 'accountableManagerId', type: 'user' }, { name: 'handoverCaseId', type: 'ref', collection: 'handoverCases' }, { name: 'note' }, { name: 'status', type: 'select' },
    ],
    banner: (r) => (r.status === 'ACCESS_RESTRICTED' ? UI.note(P.t('off.restrictedText'), 'warn') : ['ACCESS_REVOKED', 'SETTLEMENT', 'COMPLETED'].includes(r.status) ? UI.note(P.t('off.revokedText'), 'bad') : null),
    overview: (r) => UI.section(P.t('off.snapshot'), [snapKv(r.snapshot), h('p', { class: 'muted' }, P.fmt.datetime(r.snapshot.takenAt))]),
    commands: [
      { name: 'restrict', from: ['INITIATED'], to: 'ACCESS_RESTRICTED', perm: 'offboarding.revoke_access', run: (r) => { const m = P.membership(r.userId); if (m) m.restricted = true; P.audit('ACCESS_RESTRICTED', 'user', r.userId); } },
      { name: 'revoke', from: ['INITIATED', 'ACCESS_RESTRICTED'], perm: 'offboarding.revoke_access', danger: true, confirm: true, run: (r) => revoke(r) },
      { name: 'settle', from: ['ACCESS_REVOKED'], to: 'SETTLEMENT', perm: 'offboarding.create' },
      { name: 'complete', from: ['SETTLEMENT'], to: 'COMPLETED', perm: 'offboarding.create', primary: true, guard: (r) => { const n = r.settlement.filter((s) => !s.done).length; if (n) P.fail('SETTLEMENT_OPEN', { n }); } },
      { name: 'cancel', from: ['INITIATED', 'ACCESS_RESTRICTED'], to: 'CANCELLED', perm: 'offboarding.create', reason: true, danger: true, run: (r) => {
        const m = P.membership(r.userId); if (m) m.restricted = false;
        const emp = P.find('employees', (e) => e.userId === r.userId); if (emp) P.update('employees', emp.id, { status: 'ACTIVE' });
        const ho = P.get('handoverCases', r.handoverCaseId); if (ho && !['COMPLETED', 'EXCEPTION_APPROVED'].includes(ho.status)) P.setStatus('handoverCases', ho.id, 'CANCELLED', 'cancel');
      } },
    ],
    tabs: [
      { key: 'settlement', count: (r) => r.settlement.filter((s) => !s.done).length, render: (r) => UI.section(P.t('off.settlement'), h('div', { class: 'multi' }, r.settlement.map((s) => h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: s.done, disabled: !P.can('offboarding.create') || ['COMPLETED', 'CANCELLED'].includes(r.status), onchange: (e) => P.cmd('offboarding.settleItem', () => { s.done = e.target.checked; s.by = P.session.userId; s.at = P.now(); P.audit('SETTLEMENT_ITEM', 'offboardingCase', r.id, { key: s.key, done: s.done }); }) }), P.t('off.s.' + s.key))))) },
    ],
  });

  // ---- handover -----------------------------------------------------------
  const hds = (caseId) => P.where('handoverDealers', (x) => x.handoverCaseId === caseId).sort((a, b) => RISK_ORDER[a.riskLevel] - RISK_ORDER[b.riskLevel] || b.revenueAtRisk - a.revenueAtRisk);
  const doneCount = (x) => x.checklist.filter((c) => c.done).length;
  const locked = (c) => ['COMPLETED', 'CANCELLED', 'EXCEPTION_APPROVED'].includes(c.status);
  const canManage = (c) => P.can('handover.manage') && !locked(c);

  function successorDialog(c, x) {
    UI.formModal({
      title: P.t('ho.pickSuccessor') + ': ' + P.labelOf('dealerAccounts', x.dealerAccountId),
      fields: [{ name: 'successorUserId', label: () => P.t('ho.successor'), type: 'select', required: true, options: () => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return u.id !== c.departingUserId && m && m.status === 'ACTIVE' && ['EMPLOYEE', 'AGENT'].includes(m.type) && P.rolesCan(m.roles, 'activity.create'); }).map((u) => ({ value: u.id, label: u.name + ' — ' + P.t('off.n.dealers') + ': ' + P.svc.dealer.portfolio(u.id).length })) }],
      values: { successorUserId: x.successorUserId },
      onSubmit: (v) => P.cmd('handover.assignSuccessor', () => {
        P.requireCan('handover.manage');
        if (v.successorUserId === c.departingUserId) P.fail('SUCCESSOR_IS_DEPARTING');
        P.update('handoverDealers', x.id, { successorUserId: v.successorUserId, temporary: false, exception: null });
        P.audit('HANDOVER_SUCCESSOR_ASSIGNED', 'handoverCase', c.id, { dealer: x.dealerAccountId, successor: v.successorUserId });
        P.notify({ to: v.successorUserId, key: 'ntf.successorAssigned', params: { dealer: P.labelOf('dealerAccounts', x.dealerAccountId) }, link: P.href('handoverCase', c.id) });
      }),
    });
  }
  function exceptionDialog(c, x) {
    UI.confirm({ title: P.t('ho.markException'), text: P.labelOf('dealerAccounts', x.dealerAccountId), reason: true, onYes: (reason) => P.cmd('handover.exception', () => { P.requireCan('handover.approve'); P.update('handoverDealers', x.id, { exception: reason, exceptionBy: P.session.userId, successorUserId: null }); P.audit('HANDOVER_EXCEPTION', 'handoverCase', c.id, { dealer: x.dealerAccountId, reason }); }) });
  }
  function checklistDialog(c, x) {
    const mine = x.successorUserId === P.session.userId || P.can('handover.manage');
    const body = h('div', { class: 'multi' }, x.checklist.map((item) => h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: item.done, disabled: !mine || locked(c) || x.status === 'COMPLETED', onchange: (e) => { item.done = e.target.checked; item.by = P.session.userId; item.at = P.now(); P.audit('HANDOVER_CHECKLIST', 'handoverCase', c.id, { dealer: x.dealerAccountId, key: item.key, done: item.done }); P.update('handoverDealers', x.id, { status: x.status === 'PENDING' ? 'IN_PROGRESS' : x.status }); } }), P.t('ho.k.' + item.key))));
    UI.modal({ title: P.t('ho.checklist') + ': ' + P.labelOf('dealerAccounts', x.dealerAccountId), body: [UI.note(P.t('ho.notComplete')), body], footer: [UI.btn(P.t('c.close'), () => { UI.close(); P.render(); }, 'primary')] });
  }
  const accept = (c, x) => P.cmd('handover.accept', () => {
    if (x.successorUserId !== P.session.userId) P.fail('FORBIDDEN', { perm: 'handover.accept' });
    const open = x.checklist.length - doneCount(x);
    if (open) P.fail('CHECKLIST_OPEN', { n: open });
    P.update('handoverDealers', x.id, { accepted: true, acceptedAt: P.now(), status: 'AWAITING_REVIEW' });
    P.audit('HANDOVER_ACCEPTED', 'handoverCase', c.id, { dealer: x.dealerAccountId });
    UI.toast(P.t('c.done', { what: P.t('ho.accept') }));
  });
  const review = (c, x, status) => P.cmd('handover.review', () => {
    P.requireCan('handover.approve');
    if (x.successorUserId === P.session.userId) P.fail('SUCCESSOR_CANNOT_APPROVE');
    P.update('handoverDealers', x.id, { status, reviewedBy: P.session.userId, completedAt: status === 'COMPLETED' ? P.now() : null });
    P.audit('HANDOVER_DEALER_' + status, 'handoverCase', c.id, { dealer: x.dealerAccountId });
  });

  function dealerRows(c) {
    return UI.table({ key: 'hd:' + c.id, search: false, pageSize: 50, rows: hds(c.id), rowClass: (x) => (x.riskLevel === 'CRITICAL' ? 'row-bad' : x.riskLevel === 'HIGH' ? 'row-warn' : ''), cols: [
      { key: 'dealer', label: () => P.tf('dealerAccountId'), render: (x) => P.linkTo('dealerAccount', x.dealerAccountId) || P.labelOf('dealerAccounts', x.dealerAccountId) },
      { key: 'role', label: () => P.tf('role'), render: (x) => UI.badge(x.role, null, 'neutral') },
      { key: 'riskLevel', label: () => P.tf('riskLevel'), render: (x) => UI.badge(x.riskLevel) },
      { key: 'revenueAtRisk', label: () => P.t('ho.revenueAtRisk'), align: 'right', render: (x) => P.fmt.money(x.revenueAtRisk) },
      { key: 'successor', label: () => P.t('ho.successor'), render: (x) => (x.exception ? [UI.badge('EXCEPTION_APPROVED', P.t('ho.exception'), 'warn'), ' ', h('span', { class: 'muted' }, x.exception)] : x.successorUserId ? [P.userName(x.successorUserId), x.temporary ? h('span', { class: 'muted' }, ' (' + P.t('ho.temporary') + ')') : null] : UI.badge('NO', P.t('c.none'), 'bad')) },
      { key: 'progress', label: () => P.t('ho.progress'), render: (x) => doneCount(x) + ' / ' + x.checklist.length },
      { key: 'status', label: () => P.tf('status'), render: (x) => UI.badge(x.status) },
      { key: 'x', label: '', render: (x) => h('div', { class: 'actions' },
        canManage(c) && !['COMPLETED'].includes(x.status) ? UI.btn(P.t('ho.pickSuccessor'), () => successorDialog(c, x), 'ghost') : null,
        canManage(c) && P.can('handover.approve') && !x.successorUserId && !x.exception ? UI.btn(P.t('ho.exception'), () => exceptionDialog(c, x), 'ghost') : null,
        x.successorUserId ? UI.btn(P.t('ho.checklist'), () => checklistDialog(c, x), 'ghost') : null,
        !locked(c) && x.successorUserId === P.session.userId && !x.accepted ? UI.btn(P.t('ho.accept'), () => accept(c, x), 'primary') : null,
        !locked(c) && x.status === 'AWAITING_REVIEW' && P.can('handover.approve') ? UI.btn(P.t('ho.review'), () => review(c, x, 'COMPLETED'), 'primary') : null,
        !locked(c) && ['IN_PROGRESS', 'AWAITING_REVIEW'].includes(x.status) && P.can('handover.manage') ? UI.btn(P.t('ho.escalate'), () => review(c, x, 'ESCALATED'), 'ghost') : null) },
    ] });
  }

  function transfer(c) {
    for (const x of hds(c.id).filter((d) => d.successorUserId)) {
      const old = P.get('salesAssignments', x.assignmentId);
      if (old && old.status === 'ACTIVE') {
        if (x.role === 'PRIMARY') P.dnm.applyAssignment({ dealerAccountId: x.dealerAccountId, assigneeUserId: x.successorUserId, role: 'PRIMARY', reason: 'HANDOVER', replace: true });
        else { P.update('salesAssignments', old.id, { status: 'ENDED', effectiveTo: P.today(), endReason: 'HANDOVER' }); if (!P.find('salesAssignments', (a) => a.dealerAccountId === x.dealerAccountId && a.status === 'ACTIVE' && a.role === x.role && a.assigneeUserId === x.successorUserId)) P.dnm.applyAssignment({ dealerAccountId: x.dealerAccountId, assigneeUserId: x.successorUserId, role: x.role, reason: 'HANDOVER' }); }
      }
      if (x.status === 'PENDING') P.update('handoverDealers', x.id, { status: 'IN_PROGRESS' });
    }
  }
  function communicate(c) {
    for (const x of hds(c.id).filter((d) => d.successorUserId && d.role === 'PRIMARY')) {
      const contact = P.find('dealerContacts', (k) => k.dealerAccountId === x.dealerAccountId && k.isPrimary);
      if (!contact) continue;
      const consent = contact.consent || [];
      const channel = ['zalo', 'sms', 'email'].find((ch) => consent.includes(ch));
      const locale = contact.preferredLocale || 'vi';
      const message = P.t('ho.msg', { contact: contact.fullName, date: new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-US').format(new Date(c.effectiveDate)), successor: P.userName(x.successorUserId), previous: P.userName(c.departingUserId), dealer: P.labelOf('dealerAccounts', x.dealerAccountId), tenant: P.tenant().name }, locale);
      P.insert('handoverCommunications', { handoverCaseId: c.id, dealerAccountId: x.dealerAccountId, contactId: contact.id, channel: channel || null, locale, message, status: channel ? 'SENT' : 'NO_CONSENT', sentAt: channel ? P.now() : null });
    }
  }
  const openMandatory = (c) => P.sum(hds(c.id).filter((x) => !x.exception), (x) => (x.status === 'COMPLETED' ? 0 : 1));

  P.entity({
    key: 'handoverCase', collection: 'handoverCases', path: 'handovers', nav: { section: 'dnm', order: 12 }, subtitle: 'ho.sub', create: false, edit: false,
    perm: { read: 'handover.read', create: 'handover.create' },
    title: (r) => r.no + ' — ' + P.userName(r.departingUserId), statusField: 'status',
    states: ['INITIATED', 'RISK_ASSESSMENT', 'SUCCESSOR_ASSIGNMENT', 'KNOWLEDGE_TRANSFER', 'DEALER_COMMUNICATION', 'PENDING_APPROVAL', 'COMPLETED'],
    scope: (r) => P.dataScope() === 'all' || P.dataScope() === 'team' || r.accountableManagerId === P.session.userId || P.where('handoverDealers', (x) => x.handoverCaseId === r.id && x.successorUserId === P.session.userId).length > 0,
    columns: ['no', 'departingUserId', 'reason', 'effectiveDate', 'accountableManagerId', { key: 'n', label: () => P.t('ho.dealers'), align: 'right', value: (r) => hds(r.id).length }, { key: 'rar', label: () => P.t('ho.revenueAtRisk'), align: 'right', value: (r) => P.sum(hds(r.id), 'revenueAtRisk'), render: (r) => P.fmt.money(P.sum(hds(r.id), 'revenueAtRisk')) }, 'status'],
    fields: [
      { name: 'no' }, { name: 'departingUserId', type: 'user' }, { name: 'reason', type: 'select' }, { name: 'effectiveDate', type: 'date' }, { name: 'accountableManagerId', type: 'user' },
      { name: 'offboardingCaseId', type: 'ref', collection: 'offboardingCases' }, { name: 'status', type: 'select' },
    ],
    banner: (r) => UI.note(P.t('ho.notComplete')),
    extraKv: (r) => [[P.t('ho.revenueAtRisk'), [P.fmt.money(P.sum(hds(r.id), 'revenueAtRisk')), h('div', { class: 'hint' }, P.t('c.estimate'))]], [P.t('ho.accepted'), hds(r.id).filter((x) => x.accepted).length + ' / ' + hds(r.id).length]],
    overview: (r) => UI.section(P.t('ho.dealers'), dealerRows(r)),
    commands: [
      { name: 'assessRisk', from: ['INITIATED'], to: 'RISK_ASSESSMENT', perm: 'handover.manage', primary: true, run: (r) => { for (const x of hds(r.id)) { const d = P.get('dealerAccounts', x.dealerAccountId) || {}; P.update('handoverDealers', x.id, { riskLevel: d.riskLevel || x.riskLevel, revenueAtRisk: atRisk(x.dealerAccountId) }); } } },
      { name: 'assignSuccessors', from: ['RISK_ASSESSMENT'], to: 'SUCCESSOR_ASSIGNMENT', perm: 'handover.manage', primary: true },
      { name: 'transfer', from: ['SUCCESSOR_ASSIGNMENT'], to: 'KNOWLEDGE_TRANSFER', perm: 'handover.manage', primary: true, confirm: true,
        guard: (r) => { const n = hds(r.id).filter((x) => !x.successorUserId && !x.exception).length; if (n) P.fail('SUCCESSOR_MISSING', { n }); }, run: transfer },
      { name: 'communicate', from: ['KNOWLEDGE_TRANSFER'], to: 'DEALER_COMMUNICATION', perm: 'handover.manage', primary: true, confirm: () => P.t('ho.msgPreview'), run: communicate },
      { name: 'submit', from: ['DEALER_COMMUNICATION', 'KNOWLEDGE_TRANSFER'], to: 'PENDING_APPROVAL', perm: 'handover.manage', primary: true },
      { name: 'complete', from: ['PENDING_APPROVAL'], to: 'COMPLETED', perm: 'handover.complete', primary: true, esign: 'approved',
        guard: (r) => { if (hds(r.id).some((x) => x.successorUserId === P.session.userId)) P.fail('SUCCESSOR_CANNOT_APPROVE'); const n = openMandatory(r); if (n) P.fail('OPEN_TASKS', { n }); },
        run: (r) => { r.completedAt = P.now(); P.emit('HandoverCompleted', { handoverCaseId: r.id, departingUserId: r.departingUserId, dealerIds: hds(r.id).map((x) => x.dealerAccountId) }); } },
      { name: 'approveException', from: ['PENDING_APPROVAL'], to: 'EXCEPTION_APPROVED', perm: 'handover.approve', reason: true, danger: true,
        guard: (r) => { if (hds(r.id).some((x) => x.successorUserId === P.session.userId)) P.fail('SUCCESSOR_CANNOT_APPROVE'); },
        run: (r) => { r.completedAt = P.now(); P.emit('HandoverCompleted', { handoverCaseId: r.id, departingUserId: r.departingUserId, dealerIds: hds(r.id).map((x) => x.dealerAccountId), exception: true }); } },
      { name: 'reopen', from: ['COMPLETED', 'EXCEPTION_APPROVED'], to: 'KNOWLEDGE_TRANSFER', perm: 'handover.approve', reason: true },
      { name: 'cancel', from: ['INITIATED', 'RISK_ASSESSMENT', 'SUCCESSOR_ASSIGNMENT'], to: 'CANCELLED', perm: 'handover.manage', reason: true, danger: true },
    ],
    tabs: [
      { key: 'comms', count: (r) => P.where('handoverCommunications', (m) => m.handoverCaseId === r.id).length, render: (r) => UI.section(P.t('ho.msgPreview'), UI.table({ key: 'hc:' + r.id, search: false, rows: P.where('handoverCommunications', (m) => m.handoverCaseId === r.id), cols: [
        { key: 'dealer', label: () => P.tf('dealerAccountId'), render: (m) => P.labelOf('dealerAccounts', m.dealerAccountId) },
        { key: 'contact', label: () => P.t('f.contactId'), render: (m) => (P.get('dealerContacts', m.contactId) || {}).fullName },
        { key: 'channel', label: () => P.t('f.channel'), render: (m) => (m.channel ? m.channel.toUpperCase() : '—') },
        { key: 'locale', label: () => P.t('f.locale'), render: (m) => P.t('loc.' + m.locale) },
        { key: 'message', label: () => P.t('f.message'), render: (m) => h('div', { style: 'max-width:60ch' }, m.message) },
        { key: 'status', label: () => P.tf('status'), render: (m) => UI.badge(m.status) },
      ] })) },
    ],
  });

  for (const name of ['offboardingCases', 'handoverCases', 'handoverCommunications']) P.store.seed(name, []);
})(window.P);
