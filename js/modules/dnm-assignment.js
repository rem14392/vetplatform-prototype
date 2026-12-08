(function (P) {
  const UI = P.ui, h = P.h;
  P.dnm = P.dnm || {};
  P.i18n.add({
    'ent.salesAssignment': ['Phân công phụ trách', 'Assignment'], 'ent.salesAssignment.pl': ['Phân công phụ trách', 'Sales assignments'],
    'ent.touchpoint': ['Điểm chạm', 'Touchpoint'], 'ent.touchpoint.pl': ['Lịch sử tương tác', 'Interaction history'],
    'ent.commitment': ['Cam kết', 'Commitment'], 'ent.commitment.pl': ['Cam kết với đại lý', 'Commitments to dealers'],
    'ent.salesTask': ['Việc cần làm', 'Task'], 'ent.salesTask.pl': ['Việc cần làm', 'Tasks'],
    'asg.sub': ['Phân công là trách nhiệm vận hành có thời hạn. Mỗi đại lý chỉ có một người phụ trách chính tại một thời điểm; lịch sử phân công không bao giờ bị ghi đè.', 'An assignment is time-bounded operational responsibility. A dealer has one primary at a time, and assignment history is never overwritten.'],
    'asg.assign': ['Phân công', 'Assign'], 'asg.end': ['Kết thúc phân công', 'End assignment'],
    'asg.replace': ['Thay thế người phụ trách chính hiện tại (chuyển giao cam kết và việc đang mở)', 'Replace the current primary (open commitments and tasks move to the new assignee)'],
    'asg.coverage': ['Độ phủ quan hệ', 'Relationship coverage'],
    'asg.required': ['Vai trò cần có theo phân hạng', 'Roles required for this classification'],
    'asg.missing': ['Còn thiếu: {roles}', 'Missing: {roles}'], 'asg.full': ['Đủ các vai trò cần có', 'All required roles are filled'],
    'asg.pendingApproval': ['Thay đổi phân công cho đại lý chiến lược hoặc rủi ro cao cần quản lý phê duyệt. Yêu cầu đã được gửi.', 'Changing the assignment of a strategic or high-risk dealer needs manager approval. The request has been sent.'],
    'asg.current': ['Đang hiệu lực', 'Current'], 'asg.past': ['Lịch sử', 'History'],
    'asg.concentration': ['Tập trung tương tác', 'Interaction concentration'],
    'asg.concentrationText': ['{pct} số lần tương tác trong 12 tháng do {name} thực hiện', '{pct} of interactions in the last 12 months were by {name}'],
    'asg.internalContacts': ['Quan hệ nội bộ với người liên hệ của đại lý', 'Internal relationships with dealer contacts'],
    'tp.sub': ['Mọi tương tác được lưu theo đại lý, không theo cá nhân. Người kế nhiệm luôn xem được lịch sử cần thiết.', 'Every interaction is stored against the dealer, not the person. Successors always see the history they need.'],
    'tp.add': ['Ghi nhận tương tác', 'Record interaction'], 'cm.add': ['Thêm cam kết', 'Add commitment'],
    'cm.sub': ['Lời hứa với đại lý phải được thực hiện hoặc bàn giao. Cam kết đang mở tự động vào danh sách bàn giao khi người phụ trách rời đi.', 'Promises to dealers must be kept or handed over. Open commitments automatically join the handover checklist when the owner leaves.'],
    'apr.type.ASSIGNMENT_CHANGE': ['Thay đổi phân công', 'Assignment change'],
    'cmd.salesAssignment.end': ['Kết thúc', 'End'], 'cmd.commitment.start': ['Bắt đầu thực hiện', 'Start'], 'cmd.commitment.complete': ['Đã thực hiện', 'Mark as kept'], 'cmd.commitment.reassign': ['Chuyển người chịu trách nhiệm', 'Reassign'],
    'cmd.salesTask.complete': ['Hoàn tất', 'Complete'],
    'f.assigneeType': ['Hình thức', 'Engagement'], 'f.assignedBy': ['Người phân công', 'Assigned by'], 'f.occurredAt': ['Thời điểm', 'When'], 'f.channel': ['Kênh', 'Channel'],
    'f.summary': ['Nội dung', 'Summary'], 'f.outcome': ['Kết quả', 'Outcome'], 'f.followUpDate': ['Ngày theo dõi tiếp', 'Follow-up date'], 'f.visibility': ['Phạm vi xem', 'Visibility'],
    'f.contactId': ['Người liên hệ', 'Contact'], 'f.source': ['Nguồn', 'Source'], 'f.strength': ['Độ gắn kết', 'Strength'], 'f.lastInteractionAt': ['Tương tác gần nhất', 'Last interaction'], 'f.internalUserId': ['Người nội bộ', 'Internal person'],
    'f.commitment': ['Cam kết với đại lý (nếu có)', 'Commitment to the dealer, if any'], 'f.commitmentDue': ['Hạn thực hiện cam kết', 'Commitment due date'], 'f.checkIn': ['Vị trí ghi nhận', 'Check-in location'],
    'st.INITIAL': ['Phân công ban đầu', 'Initial assignment'], 'st.RESIGNATION': ['Nghỉ việc', 'Resignation'], 'st.TERRITORY_RESTRUCTURING': ['Tái cơ cấu địa bàn', 'Territory restructuring'], 'st.PERFORMANCE': ['Hiệu quả bán hàng', 'Sales performance'],
    'st.WORKLOAD': ['Cân đối khối lượng', 'Workload balancing'], 'st.DEALER_REQUEST': ['Đại lý đề nghị', 'Dealer request'], 'st.HANDOVER': ['Bàn giao', 'Handover'], 'st.REORGANIZATION': ['Tái cơ cấu tổ chức', 'Organizational restructuring'],
    'st.PHONE_CALL': ['Gọi điện', 'Phone call'], 'st.DEALER_VISIT': ['Viếng thăm', 'Dealer visit'], 'st.MEETING': ['Họp', 'Meeting'], 'st.EMAIL': ['Email', 'Email'], 'st.MESSAGING': ['Nhắn tin', 'Messaging'],
    'st.COMPLAINT': ['Khiếu nại', 'Complaint'], 'st.CONSULTATION': ['Tư vấn kỹ thuật', 'Technical consultation'], 'st.NEGOTIATION': ['Đàm phán', 'Negotiation'],
    'st.IN_PERSON': ['Trực tiếp', 'In person'], 'st.PHONE': ['Điện thoại', 'Phone'], 'st.ZALO': ['Zalo', 'Zalo'], 'st.PORTAL': ['Cổng đại lý', 'Dealer portal'],
    'st.TEAM': ['Nhóm phụ trách', 'Account team'], 'st.MANAGERS': ['Chỉ quản lý', 'Managers only'], 'st.MANUAL': ['Nhập tay', 'Manual'], 'st.MOBILE': ['Ứng dụng di động', 'Mobile app'], 'st.INTEGRATION': ['Tích hợp', 'Integration'],
    'tab.assignments': ['Phân công', 'Assignments'], 'tab.touchpoints': ['Tương tác', 'Interactions'], 'tab.commitments': ['Cam kết', 'Commitments'],
    'ntf.assigned': ['Bạn được phân công {role} cho đại lý {dealer}', 'You are now {role} for dealer {dealer}'],
    'ntf.unassigned': ['Bạn không còn phụ trách đại lý {dealer}', 'You no longer look after dealer {dealer}'],
    'ntf.commitmentOverdue': ['Cam kết quá hạn với {dealer}: {text}', 'Overdue commitment to {dealer}: {text}'],
    'ntf.primaryMissing': ['Đại lý {dealer} không còn người phụ trách chính', 'Dealer {dealer} has no primary assignee'],
  });

  const REQUIRED = { STRATEGIC: ['PRIMARY', 'BACKUP', 'AREA_MANAGER', 'CUSTOMER_CARE'], KEY: ['PRIMARY', 'BACKUP'], STANDARD: ['PRIMARY'] };
  const ROLES = ['PRIMARY', 'BACKUP', 'AREA_MANAGER', 'CUSTOMER_CARE', 'TECHNICAL_SUPPORT'];
  P.dnm.coverage = (dealerId) => {
    const d = P.get('dealerAccounts', dealerId) || (P.db.dealerAccounts || []).find((x) => x.id === dealerId) || {};
    const required = REQUIRED[d.classification] || REQUIRED.STANDARD;
    const filled = new Set(P.svc.dealer.activeAssignments(dealerId).map((a) => a.role));
    const missing = required.filter((r) => !filled.has(r));
    return { required, filled: [...filled], missing, ratio: (required.length - missing.length) / required.length };
  };
  // share of the last 12 months' interactions held by the busiest person
  P.dnm.concentration = (dealerId) => {
    const since = new Date(Date.now() - 365 * 864e5).toISOString();
    const tps = P.where('relationshipTouchpoints', (t) => t.dealerAccountId === dealerId && t.occurredAt >= since);
    const by = P.groupBy(tps, 'performedBy');
    const top = Object.keys(by).sort((a, b) => by[b].length - by[a].length)[0];
    return { total: tps.length, topUserId: top || null, share: tps.length ? by[top].length / tps.length : 0, people: Object.keys(by).length };
  };

  function validateAssignee(userId, dealer, from) {
    const m = P.membership(userId);
    if (!m || m.status !== 'ACTIVE') P.fail('ASSIGNEE_INACTIVE', { name: P.userName(userId) });
    if (m.type !== 'AGENT') return null;
    const ag = P.find('agentAgreements', (a) => a.agentUserId === userId && a.status === 'ACTIVE' && a.effectiveFrom <= from && (!a.effectiveTo || a.effectiveTo >= from));
    if (!ag) P.fail('AGREEMENT_INACTIVE');
    if (!ag.territoryIds.includes(dealer.territoryId)) P.fail('AGREEMENT_SCOPE', { what: P.labelOf('territories', dealer.territoryId) });
    return ag;
  }
  function transferOpenWork(dealerId, fromUser, toUser) {
    for (const c of P.where('relationshipCommitments', (x) => x.dealerAccountId === dealerId && x.responsibleUserId === fromUser && ['OPEN', 'IN_PROGRESS', 'OVERDUE'].includes(x.status))) P.update('relationshipCommitments', c.id, { responsibleUserId: toUser, transferredFrom: fromUser });
    for (const t of P.where('salesTasks', (x) => x.dealerAccountId === dealerId && x.assigneeUserId === fromUser && x.status === 'OPEN')) P.update('salesTasks', t.id, { assigneeUserId: toUser, transferredFrom: fromUser });
  }
  function endRow(a, date, reason) {
    (a.statusHistory = a.statusHistory || []).push({ status: 'ENDED', at: P.now(), by: P.session.userId, cmd: 'end', reason });
    P.update('salesAssignments', a.id, { status: 'ENDED', effectiveTo: date || P.today(), endReason: reason || null });
    P.notify({ to: a.assigneeUserId, key: 'ntf.unassigned', params: { dealer: P.labelOf('dealerAccounts', a.dealerAccountId) } });
  }
  // the single write path for assignments: validates scope, keeps one primary, preserves history
  P.dnm.applyAssignment = ({ dealerAccountId, assigneeUserId, role, effectiveFrom, reason, replace }) => {
    const dealer = P.get('dealerAccounts', dealerAccountId);
    if (!dealer) P.fail('NOT_FOUND');
    const from = effectiveFrom || P.today();
    const ag = validateAssignee(assigneeUserId, dealer, from);
    const same = P.find('salesAssignments', (a) => a.dealerAccountId === dealerAccountId && a.status === 'ACTIVE' && a.role === role && a.assigneeUserId === assigneeUserId);
    if (same) P.fail('DUPLICATE', { what: P.ts(role) + ' ' + P.userName(assigneeUserId) });
    if (role === 'PRIMARY') {
      const cur = P.svc.dealer.primary(dealerAccountId);
      if (cur && !replace) P.fail('PRIMARY_CONFLICT', { name: P.userName(cur.assigneeUserId) });
      if (cur) { endRow(cur, from, reason); transferOpenWork(dealerAccountId, cur.assigneeUserId, assigneeUserId); }
    }
    const row = P.insert('salesAssignments', { dealerAccountId, assigneeUserId, assigneeType: ag ? 'AGENT' : 'EMPLOYEE', agreementId: ag ? ag.id : null, role, status: 'ACTIVE', effectiveFrom: from, effectiveTo: null, assignedBy: P.session.userId, reason: reason || 'INITIAL', statusHistory: [{ status: 'ACTIVE', at: P.now(), by: P.session.userId, cmd: 'create', reason }] });
    P.audit('ASSIGNMENT_CHANGED', 'dealerAccount', dealerAccountId, { role, assignee: assigneeUserId, reason });
    P.notify({ to: assigneeUserId, key: 'ntf.assigned', params: { role: P.ts(role), dealer: dealer.name }, link: P.href('dealerAccount', dealerAccountId) });
    P.emit('DealerAssignmentChanged', { dealerAccountId, role, assigneeUserId });
    return row;
  };
  P.svc.approval.handle('ASSIGNMENT_CHANGE', { approved: (req) => P.dnm.applyAssignment(req.payload) });

  const needsApproval = (dealer, role) => role === 'PRIMARY' && (dealer.classification === 'STRATEGIC' || ['HIGH', 'CRITICAL'].includes(dealer.riskLevel)) && !P.can('assignment.approve');
  P.dnm.assignDialog = (preset) => {
    UI.formModal({
      title: P.t('asg.assign'),
      fields: [
        { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: (d) => P.canSeeDealer(d.id) && !['ARCHIVED'].includes(d.status) },
        { name: 'role', type: 'select', options: ROLES, required: true, default: 'PRIMARY' },
        { name: 'assigneeUserId', type: 'select', required: true, options: () => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m && m.status === 'ACTIVE' && ['EMPLOYEE', 'AGENT'].includes(m.type); }).map((u) => ({ value: u.id, label: u.name + ' — ' + P.membership(u.id).roles.map((r) => P.t('role.' + r)).join(', ') })) },
        { name: 'effectiveFrom', type: 'date', required: true, default: () => P.today() },
        { name: 'reason', type: 'select', options: ['INITIAL', 'TERRITORY_RESTRUCTURING', 'PERFORMANCE', 'WORKLOAD', 'DEALER_REQUEST', 'REORGANIZATION', 'RESIGNATION'], required: true, default: 'INITIAL' },
        { name: 'replace', type: 'bool', checkLabel: P.t('asg.replace'), show: (v) => v.role === 'PRIMARY' && !!v.dealerAccountId && !!P.svc.dealer.primary(v.dealerAccountId), wide: true },
      ],
      values: preset || {},
      onSubmit: (v) => P.cmd('assignment.create', () => {
        P.requireCan('assignment.create');
        const dealer = P.get('dealerAccounts', v.dealerAccountId);
        if (needsApproval(dealer, v.role)) {
          validateAssignee(v.assigneeUserId, dealer, v.effectiveFrom);
          P.svc.approval.request({ type: 'ASSIGNMENT_CHANGE', entityKey: 'dealerAccount', entityId: dealer.id, title: P.ts(v.role) + ': ' + dealer.name + ' → ' + P.userName(v.assigneeUserId), perm: 'assignment.approve', payload: Object.assign({}, v, { replace: true }) });
          UI.toast(P.t('asg.pendingApproval'), 'warn');
          return;
        }
        P.dnm.applyAssignment(v);
        UI.toast(P.t('c.saved'));
      }),
    });
  };

  P.entity({
    key: 'salesAssignment', collection: 'salesAssignments', path: 'assignments', nav: { section: 'dnm', order: 5 }, subtitle: 'asg.sub', detail: false, create: false, edit: false,
    perm: { read: 'assignment.read', create: 'assignment.create' },
    title: (r) => P.labelOf('dealerAccounts', r.dealerAccountId) + ' / ' + P.ts(r.role), statusField: 'status', scope: (r) => P.canSeeDealer(r.dealerAccountId),
    columns: ['dealerAccountId', 'role', 'assigneeUserId', 'assigneeType', 'effectiveFrom', 'effectiveTo', 'reason', 'status', { key: 'x', label: '', render: (r) => (r.status === 'ACTIVE' && P.can('assignment.update') ? UI.btn(P.t('cmd.salesAssignment.end'), () => P.runCommand('salesAssignment', 'end', r), 'ghost') : '') }],
    fields: [
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts' }, { name: 'role', type: 'select', badge: true }, { name: 'assigneeUserId', type: 'user' }, { name: 'assigneeType', type: 'select' },
      { name: 'effectiveFrom', type: 'date' }, { name: 'effectiveTo', type: 'date' }, { name: 'reason', type: 'select' }, { name: 'status', type: 'select' },
    ],
    listActions: [{ label: () => '+ ' + P.t('asg.assign'), perm: 'assignment.create', kind: 'primary', run: () => P.dnm.assignDialog() }],
    commands: [{ name: 'end', from: ['ACTIVE'], perm: 'assignment.update', reason: true, danger: true, run: (r, i) => {
      endRow(r, P.today(), i.reason);
      P.audit('ASSIGNMENT_CHANGED', 'dealerAccount', r.dealerAccountId, { role: r.role, ended: r.assigneeUserId });
      if (r.role === 'PRIMARY') P.notify({ role: 'AREA_MANAGER', key: 'ntf.primaryMissing', params: { dealer: P.labelOf('dealerAccounts', r.dealerAccountId) }, link: P.href('dealerAccount', r.dealerAccountId) });
      P.emit('DealerAssignmentChanged', { dealerAccountId: r.dealerAccountId, role: r.role, assigneeUserId: null });
    } }],
  });
  P.i18n.add({ 'err.ASSIGNEE_INACTIVE': ['{name} không còn hoạt động tại doanh nghiệp này', '{name} is not active in this organization'] });

  // ---- touchpoints --------------------------------------------------------
  const visibleTp = (r) => P.canSeeDealer(r.dealerAccountId) && (r.visibility !== 'MANAGERS' || P.dataScope() !== 'assigned' || r.performedBy === P.session.userId);
  P.dnm.recordTouchpoint = (v) => {
    P.requireCan('activity.create');
    const row = P.insert('relationshipTouchpoints', { dealerAccountId: v.dealerAccountId, type: v.type, channel: v.channel, occurredAt: v.occurredAt ? new Date(v.occurredAt).toISOString() : P.now(), subject: v.subject, summary: v.summary || v.subject, outcome: v.outcome || null, followUpDate: v.followUpDate || null, contactId: v.contactId || null, visibility: v.visibility || 'TEAM', performedBy: P.session.userId, source: v.source || 'MANUAL', checkIn: v.checkIn || null, idempotencyKey: v.idempotencyKey || null });
    const contactId = v.contactId || (P.find('dealerContacts', (c) => c.dealerAccountId === v.dealerAccountId && c.isPrimary) || {}).id;
    const rel = P.find('relationshipContacts', (x) => x.dealerAccountId === v.dealerAccountId && x.internalUserId === P.session.userId && x.contactId === contactId);
    if (rel) P.update('relationshipContacts', rel.id, { lastInteractionAt: P.today(), strength: Math.min(5, (rel.strength || 1) + (rel.strength < 3 ? 1 : 0)) });
    else if (contactId) P.insert('relationshipContacts', { dealerAccountId: v.dealerAccountId, contactId, internalUserId: P.session.userId, strength: 1, lastInteractionAt: P.today() });
    if (v.followUpDate) P.insert('salesTasks', { title: P.t('f.followUpDate') + ': ' + v.subject, dealerAccountId: v.dealerAccountId, dueDate: v.followUpDate, assigneeUserId: P.session.userId, status: 'OPEN', touchpointId: row.id });
    if (v.commitment) P.insert('relationshipCommitments', { dealerAccountId: v.dealerAccountId, description: v.commitment, dueDate: v.commitmentDue || P.days(14), status: 'OPEN', responsibleUserId: P.session.userId, touchpointId: row.id });
    P.audit('TOUCHPOINT_RECORDED', 'dealerAccount', v.dealerAccountId, { type: v.type });
    P.emit('TouchpointRecorded', { dealerAccountId: v.dealerAccountId, type: v.type, touchpointId: row.id });
    return row;
  };
  P.dnm.touchpointFields = () => [
    { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: (d) => P.canSeeDealer(d.id) },
    { name: 'type', type: 'select', options: ['DEALER_VISIT', 'PHONE_CALL', 'MEETING', 'MESSAGING', 'EMAIL', 'CONSULTATION', 'NEGOTIATION', 'COMPLAINT', 'OTHER'], required: true, default: 'DEALER_VISIT' },
    { name: 'channel', type: 'select', options: ['IN_PERSON', 'PHONE', 'ZALO', 'EMAIL', 'PORTAL'], required: true, default: 'IN_PERSON' },
    { name: 'occurredAt', type: 'date', required: true, default: () => P.today() },
    { name: 'contactId', type: 'ref', collection: 'dealerContacts', filter: (c, v) => c.dealerAccountId === v.dealerAccountId, optionLabel: (c) => c.fullName + ' (' + P.ts(c.contactType) + ')' },
    { name: 'visibility', type: 'select', options: ['TEAM', 'MANAGERS'], default: 'TEAM', required: true },
    { name: 'subject', required: true, wide: true }, { name: 'summary', type: 'textarea' }, { name: 'outcome', type: 'textarea' },
    { name: 'followUpDate', type: 'date' }, { name: 'commitment', wide: true }, { name: 'commitmentDue', type: 'date', show: (v) => !!v.commitment },
  ];
  P.dnm.touchpointDialog = (preset) => UI.formModal({ title: P.t('tp.add'), fields: P.dnm.touchpointFields(), values: preset || {}, onSubmit: (v) => P.cmd('touchpoint.create', () => { P.dnm.recordTouchpoint(v); UI.toast(P.t('c.saved')); }) });

  P.entity({
    key: 'touchpoint', collection: 'relationshipTouchpoints', path: 'touchpoints', nav: { section: 'dnm', order: 8 }, subtitle: 'tp.sub', detail: false, create: false, edit: false,
    perm: { read: 'activity.read', create: 'activity.create' }, title: (r) => r.subject, scope: visibleTp,
    columns: ['occurredAt', 'dealerAccountId', 'type', 'subject', 'outcome', 'performedBy', 'followUpDate'],
    fields: [{ name: 'occurredAt', type: 'datetime' }, { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts' }, { name: 'type', type: 'select' }, { name: 'subject' }, { name: 'outcome' }, { name: 'performedBy', type: 'user' }, { name: 'followUpDate', type: 'date' }],
    listActions: [{ label: () => '+ ' + P.t('tp.add'), perm: 'activity.create', kind: 'primary', run: () => P.dnm.touchpointDialog() }],
  });

  // ---- commitments and tasks ----------------------------------------------
  P.entity({
    key: 'commitment', collection: 'relationshipCommitments', path: 'commitments', nav: { section: 'dnm', order: 9 }, subtitle: 'cm.sub', detail: false,
    perm: { read: 'activity.read', create: 'activity.create', update: 'activity.update_own' }, title: (r) => r.description, statusField: 'status', initial: 'OPEN',
    scope: (r) => P.canSeeDealer(r.dealerAccountId), editable: (r) => ['OPEN', 'IN_PROGRESS', 'OVERDUE'].includes(r.status),
    rowClass: (r) => (r.status === 'OVERDUE' ? 'row-bad' : ''),
    columns: ['dealerAccountId', 'description', 'dueDate', 'responsibleUserId', 'status', { key: 'x', label: '', render: (r) => (['OPEN', 'IN_PROGRESS', 'OVERDUE'].includes(r.status) && P.can('activity.update_own') ? h('div', { class: 'actions' }, UI.btn(P.t('cmd.commitment.complete'), () => P.runCommand('commitment', 'complete', r), 'ghost'), P.can('activity.update_team') ? UI.btn(P.t('cmd.commitment.reassign'), () => P.runCommand('commitment', 'reassign', r), 'ghost') : null) : '') }],
    fields: [
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: (d) => P.canSeeDealer(d.id) }, { name: 'description', type: 'textarea', required: true },
      { name: 'dueDate', type: 'date', required: true, default: () => P.days(14) },
      { name: 'responsibleUserId', type: 'select', required: true, default: () => P.session.userId, options: () => P.usersInTenant().filter((u) => (P.membership(u.id) || {}).status === 'ACTIVE' && (P.membership(u.id) || {}).type !== 'DEALER').map((u) => ({ value: u.id, label: u.name })), render: (r) => P.userName(r.responsibleUserId) },
      { name: 'status', type: 'select', auto: true },
    ],
    afterCreate: (r) => P.emit('CommitmentCreated', { id: r.id, dealerAccountId: r.dealerAccountId }),
    commands: [
      { name: 'start', from: ['OPEN', 'OVERDUE'], to: 'IN_PROGRESS', perm: 'activity.update_own' },
      { name: 'complete', from: ['OPEN', 'IN_PROGRESS', 'OVERDUE'], to: 'COMPLETED', perm: 'activity.update_own', confirm: true, run: (r) => { r.completedAt = P.now(); } },
      { name: 'reassign', from: ['OPEN', 'IN_PROGRESS', 'OVERDUE'], perm: 'activity.update_team', form: () => [{ name: 'responsibleUserId', type: 'select', required: true, options: () => P.usersInTenant().filter((u) => (P.membership(u.id) || {}).status === 'ACTIVE').map((u) => ({ value: u.id, label: u.name })) }], run: (r, i) => { r.transferredFrom = r.responsibleUserId; r.responsibleUserId = i.responsibleUserId; } },
      { name: 'cancel', from: ['OPEN', 'IN_PROGRESS', 'OVERDUE'], to: 'CANCELLED', perm: 'activity.update_team', reason: true, danger: true },
    ],
  });
  P.entity({
    key: 'salesTask', collection: 'salesTasks', path: 'tasks', nav: { section: 'dnm', order: 10 }, detail: false,
    perm: { read: 'activity.read', create: 'activity.create', update: 'activity.update_own' }, title: (r) => r.title, statusField: 'status', initial: 'OPEN',
    scope: (r) => P.dataScope() === 'all' || P.teamUserIds().includes(r.assigneeUserId) || r.assigneeUserId === P.session.userId,
    columns: ['title', 'dealerAccountId', 'dueDate', 'assigneeUserId', 'status', { key: 'x', label: '', render: (r) => (r.status === 'OPEN' ? UI.btn(P.t('cmd.salesTask.complete'), () => P.runCommand('salesTask', 'complete', r), 'ghost') : '') }],
    fields: [{ name: 'title', required: true, wide: true }, { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', filter: (d) => P.canSeeDealer(d.id) }, { name: 'dueDate', type: 'date', required: true, default: () => P.days(7) }, { name: 'assigneeUserId', type: 'user', auto: true }, { name: 'status', type: 'select', auto: true }],
    defaults: () => ({ assigneeUserId: P.session.userId }),
    beforeCreate: (v) => { v.assigneeUserId = v.assigneeUserId || P.session.userId; },
    commands: [{ name: 'complete', from: ['OPEN'], to: 'COMPLETED', perm: 'activity.update_own' }],
  });
  P.store.seed('salesTasks', () => [
    { id: 'tk1', title: 'Gọi lại xác nhận lịch hội thảo kỹ thuật', dealerAccountId: 'd2', dueDate: P.days(3), assigneeUserId: 'u_s1', status: 'OPEN' },
    { id: 'tk2', title: 'Thu hồi công nợ đợt 2', dealerAccountId: 'd1', dueDate: P.days(-1), assigneeUserId: 'u_s1', status: 'OPEN' },
    { id: 'tk3', title: 'Gửi bảng giá chương trình tháng 12', dealerAccountId: 'd8', dueDate: P.days(5), assigneeUserId: 'u_s2', status: 'OPEN' },
  ]);
  P.onBoot(() => {
    for (const c of (P.db.relationshipCommitments || []).filter((x) => ['OPEN', 'IN_PROGRESS'].includes(x.status) && x.dueDate < P.today())) c.status = 'OVERDUE';
  });

  // ---- tabs on the dealer page --------------------------------------------
  const dealerTabs = P.entities.dealerAccount.tabs;
  dealerTabs.push({
    key: 'assignments', count: (r) => P.svc.dealer.activeAssignments(r.id).length, show: () => P.can('assignment.read'),
    render: (r) => {
      const cov = P.dnm.coverage(r.id), con = P.dnm.concentration(r.id);
      const all = P.where('salesAssignments', (a) => a.dealerAccountId === r.id);
      const rels = P.where('relationshipContacts', (x) => x.dealerAccountId === r.id);
      return [
        UI.grid(2,
          UI.section(P.t('asg.coverage'), [UI.kv([[P.t('asg.required'), cov.required.map((x) => UI.badge(x, null, cov.missing.includes(x) ? 'bad' : 'good'))]]), UI.note(cov.missing.length ? P.t('asg.missing', { roles: cov.missing.map(P.ts).join(', ') }) : P.t('asg.full'), cov.missing.length ? 'warn' : 'good')]),
          UI.section(P.t('asg.concentration'), con.total ? [UI.score(con.share * 100), h('p', { class: 'muted' }, P.t('asg.concentrationText', { pct: P.fmt.pct(con.share), name: P.userName(con.topUserId) }))] : UI.empty())),
        UI.section(P.t('asg.current'), P.rel('salesAssignment', all.filter((a) => a.status === 'ACTIVE'), ['role', 'assigneeUserId', 'assigneeType', 'effectiveFrom', 'reason', P.cols('salesAssignment', P.entities.salesAssignment.columns).pop()], { search: false }), [P.can('assignment.create') ? UI.btn('+ ' + P.t('asg.assign'), () => P.dnm.assignDialog({ dealerAccountId: r.id }), 'primary') : null]),
        UI.section(P.t('asg.internalContacts'), UI.table({ key: 'rels:' + r.id, search: false, rows: rels, cols: [
          { key: 'internalUserId', label: () => P.t('f.internalUserId'), render: (x) => P.userName(x.internalUserId) },
          { key: 'contactId', label: () => P.t('f.contactId'), render: (x) => (P.get('dealerContacts', x.contactId) || {}).fullName },
          { key: 'strength', label: () => P.t('f.strength'), render: (x) => '●'.repeat(x.strength) + '○'.repeat(5 - x.strength) },
          { key: 'lastInteractionAt', label: () => P.t('f.lastInteractionAt'), render: (x) => P.fmt.date(x.lastInteractionAt) },
        ] })),
        UI.section(P.t('asg.past'), P.rel('salesAssignment', all.filter((a) => a.status !== 'ACTIVE'), ['role', 'assigneeUserId', 'effectiveFrom', 'effectiveTo', 'reason', 'status'], { search: false })),
      ];
    },
  });
  dealerTabs.push({
    key: 'touchpoints', count: (r) => P.where('relationshipTouchpoints', (t) => t.dealerAccountId === r.id && visibleTp(t)).length, show: () => P.can('activity.read'),
    render: (r) => UI.section(null, UI.timeline(P.where('relationshipTouchpoints', (t) => t.dealerAccountId === r.id && visibleTp(t)).sort((a, b) => (a.occurredAt < b.occurredAt ? 1 : -1)).map((t) => ({ at: t.occurredAt, title: [UI.badge(t.type, null, 'neutral'), ' ', t.subject], by: P.userName(t.performedBy), body: t.outcome }))), [P.can('activity.create') ? UI.btn('+ ' + P.t('tp.add'), () => P.dnm.touchpointDialog({ dealerAccountId: r.id }), 'primary') : null]),
  });
  dealerTabs.push({
    key: 'commitments', count: (r) => P.where('relationshipCommitments', (c) => c.dealerAccountId === r.id && ['OPEN', 'IN_PROGRESS', 'OVERDUE'].includes(c.status)).length, show: () => P.can('activity.read'),
    render: (r) => UI.section(null, P.rel('commitment', P.where('relationshipCommitments', (c) => c.dealerAccountId === r.id), ['description', 'dueDate', 'responsibleUserId', 'status', P.cols('commitment', P.entities.commitment.columns).pop()], { search: false }), [P.can('activity.create') ? UI.btn('+ ' + P.t('cm.add'), () => P.createEntity('commitment', { dealerAccountId: r.id }, () => P.render()), 'primary') : null]),
  });
})(window.P);
