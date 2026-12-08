(function (P) {
  const UI = P.ui, h = P.h;
  const L = (vi, en) => ({ vi, en });
  P.i18n.add({
    'ent.equipment': ['Thiết bị', 'Equipment'], 'ent.equipment.pl': ['Thiết bị', 'Equipment'],
    'ent.maintenanceWorkOrder': ['Lệnh bảo trì', 'Maintenance work order'], 'ent.maintenanceWorkOrder.pl': ['Lệnh bảo trì', 'Maintenance work orders'],
    'ent.maintenancePlan': ['Lịch bảo trì định kỳ', 'Preventive maintenance schedule'], 'ent.maintenancePlan.pl': ['Lịch bảo trì định kỳ', 'Preventive maintenance schedules'],
    'eq.sub': ['Thiết bị chỉ được dùng cho sản xuất khi còn hạn hiệu chuẩn, còn hạn thẩm định, đã vệ sinh và không đang bảo trì.', 'Equipment may be used in production only while it is in calibration, qualified, clean and not under maintenance.'],
    'wo.sub': ['Bảo trì định kỳ và sửa chữa. Thời gian dừng máy được ghi nhận theo từng lệnh.', 'Preventive and corrective maintenance. Downtime is recorded on each work order.'],
    'mp.sub': ['Lịch bảo trì phòng ngừa theo chu kỳ. Tạo lệnh bảo trì khi đến hạn.', 'Interval-based preventive maintenance. Generate a work order when a task falls due.'],
    'eq.usable': ['Sẵn sàng cho sản xuất', 'Ready for production'], 'eq.blocked': ['Không được dùng cho sản xuất: {reason}', 'Blocked for production: {reason}'],
    'eq.reason.NOT_FOUND': ['không tìm thấy thiết bị', 'equipment not found'], 'eq.reason.RETIRED': ['thiết bị đã ngừng sử dụng', 'the equipment is retired'],
    'eq.reason.UNDER_MAINTENANCE': ['đang bảo trì', 'it is under maintenance'], 'eq.reason.OUT_OF_CALIBRATION': ['hết hạn hoặc không đạt hiệu chuẩn', 'it is out of calibration'],
    'eq.reason.NOT_QUALIFIED': ['hết hạn thẩm định', 'its qualification has expired'], 'eq.reason.NOT_CLEAN': ['chưa được vệ sinh sau lần sử dụng trước', 'it has not been cleaned since its last use'],
    'eq.reason.IN_USE': ['đang được dùng cho lệnh sản xuất khác', 'it is in use by another production order'],
    'eq.downtime90': ['Dừng máy 90 ngày (giờ)', 'Downtime, 90 days (hours)'], 'eq.openOrders': ['Lệnh bảo trì đang mở', 'Open work orders'], 'eq.inUseBy': ['Đang dùng cho', 'In use by'],
    'eq.takeDown': ['Đưa thiết bị ra khỏi sản xuất trong lúc bảo trì', 'Take the equipment out of production during the work'],
    'eq.cleanAfter': ['Sau bảo trì thiết bị cần được vệ sinh lại trước khi sản xuất.', 'After maintenance the equipment must be cleaned again before production.'],
    'mp.generate': ['Tạo lệnh bảo trì', 'Generate work order'], 'mp.pmTask': ['Bảo trì định kỳ: {task}', 'Preventive maintenance: {task}'],
    'tab.calibrations': ['Hiệu chuẩn và thẩm định', 'Calibration and qualification'], 'tab.cleaning': ['Vệ sinh và dọn quang dây chuyền', 'Cleaning and line clearance'], 'tab.workOrders': ['Bảo trì', 'Maintenance'],
    'cmd.equipment.recordCalibration': ['Ghi nhận hiệu chuẩn', 'Record calibration'], 'cmd.equipment.recordQualification': ['Ghi nhận thẩm định', 'Record qualification'],
    'cmd.equipment.recordCleaning': ['Ghi nhận vệ sinh', 'Record cleaning'], 'cmd.equipment.retire': ['Ngừng sử dụng', 'Retire'],
    'cmd.maintenanceWorkOrder.start': ['Bắt đầu bảo trì', 'Start work'], 'cmd.maintenanceWorkOrder.complete': ['Hoàn tất bảo trì', 'Complete work'], 'cmd.maintenanceWorkOrder.cancel': ['Hủy lệnh', 'Cancel work order'],
    'cmd.equipment.workOrder': ['Theo lệnh bảo trì', 'By maintenance work order'], 'cmd.maintenancePlan.generate': ['Tạo lệnh bảo trì', 'Generate work order'],
    'f.equipmentId': ['Thiết bị', 'Equipment'], 'f.cleanStatus': ['Tình trạng vệ sinh', 'Clean status'], 'f.calibrationDueDate': ['Hạn hiệu chuẩn', 'Calibration due'], 'f.qualificationDueDate': ['Hạn thẩm định', 'Qualification due'],
    'f.calState': ['Hiệu chuẩn', 'Calibration'], 'f.qualState': ['Thẩm định', 'Qualification'], 'f.location': ['Vị trí', 'Location'], 'f.result': ['Kết quả', 'Result'], 'f.certificateNo': ['Số chứng nhận', 'Certificate no.'],
    'f.kind': ['Loại hồ sơ', 'Record type'], 'f.at': ['Thời điểm', 'When'], 'f.by': ['Người thực hiện', 'By'], 'f.plannedDate': ['Ngày dự kiến', 'Planned date'], 'f.startedAt': ['Bắt đầu', 'Started'], 'f.completedAt': ['Hoàn tất', 'Completed'],
    'f.downtimeHours': ['Giờ dừng máy', 'Downtime (hours)'], 'f.assignedTo': ['Người thực hiện', 'Assigned to'], 'f.spareParts': ['Phụ tùng sử dụng', 'Spare parts used'], 'f.findings': ['Kết quả xử lý', 'Findings and work done'],
    'f.task': ['Công việc', 'Task'], 'f.intervalDays': ['Chu kỳ (ngày)', 'Interval (days)'], 'f.lastDoneDate': ['Lần gần nhất', 'Last done'], 'f.nextDueDate': ['Đến hạn', 'Next due'], 'f.lastCleanedAt': ['Vệ sinh gần nhất', 'Last cleaned'],
    'f.cleaningMethod': ['Phương pháp / chất tẩy rửa', 'Method / cleaning agent'], 'f.maintenancePlanId': ['Lịch bảo trì', 'Maintenance schedule'],
    'st.UNDER_MAINTENANCE': ['Đang bảo trì', 'Under maintenance'], 'st.RETIRED': ['Ngừng sử dụng', 'Retired'], 'st.CLEAN': ['Sạch', 'Clean'], 'st.DIRTY': ['Chờ vệ sinh', 'To be cleaned'], 'st.IN_USE': ['Đang sử dụng', 'In use'],
    'st.IN_CALIBRATION': ['Còn hạn', 'In calibration'], 'st.DUE_SOON': ['Sắp đến hạn', 'Due soon'], 'st.OUT_OF_CALIBRATION': ['Hết hạn hiệu chuẩn', 'Out of calibration'],
    'st.PREVENTIVE': ['Định kỳ', 'Preventive'], 'st.CORRECTIVE': ['Sửa chữa', 'Corrective'], 'st.CALIBRATION': ['Hiệu chuẩn', 'Calibration'], 'st.QUALIFICATION': ['Thẩm định', 'Qualification'],
    'st.CLEANING': ['Vệ sinh', 'Cleaning'], 'st.LINE_CLEARANCE': ['Dọn quang dây chuyền', 'Line clearance'],
    'st.BLENDER': ['Máy trộn', 'Blender'], 'st.FILLING_LINE': ['Dây chuyền chiết rót / đóng gói', 'Filling line'], 'st.BALANCE': ['Cân', 'Balance'], 'st.AUTOCLAVE': ['Nồi hấp tiệt trùng', 'Autoclave'], 'st.SENSOR': ['Cảm biến giám sát', 'Monitoring sensor'], 'st.UTILITY': ['Hệ thống phụ trợ', 'Utility'],
    'err.EQUIPMENT_IN_USE': ['Thiết bị {equipment} đang được dùng cho sản xuất', 'Equipment {equipment} is in use for production'],
    'err.WORK_ORDER_OPEN': ['Lịch này đã có lệnh bảo trì đang mở ({no})', 'This schedule already has an open work order ({no})'],
    'ntf.calibrationDue': ['Thiết bị {equipment} đến hạn hiệu chuẩn ngày {date}', 'Equipment {equipment} is due for calibration on {date}'],
    'ntf.workOrder': ['Lệnh bảo trì mới {no}: {equipment}', 'New maintenance work order {no}: {equipment}'],
  });
  P.roles.grant('PRODUCTION_OPERATOR', ['maintenance.clean', 'maintenance.create']);
  P.roles.grant('PRODUCTION_PLANNER', ['maintenance.create']);
  const KINDS = { UNDER_MAINTENANCE: 'warn', RETIRED: 'neutral', CLEAN: 'good', DIRTY: 'bad', IN_USE: 'info', PREVENTIVE: 'info', CORRECTIVE: 'warn', CALIBRATION: 'neutral', QUALIFICATION: 'neutral' };
  for (const code in KINDS) UI.setKind(code, KINDS[code]);

  const eqOf = (id) => P.get('equipment', id);
  const eqName = (id) => { const e = eqOf(id); return e ? e.code + ' ' + P.L(e.name) : id || ''; };
  const calState = (e) => (e.calibrationFailed || !e.calibrationDueDate || e.calibrationDueDate < P.today() ? 'OUT_OF_CALIBRATION' : P.daysBetween(P.today(), e.calibrationDueDate) <= 30 ? 'DUE_SOON' : 'IN_CALIBRATION');
  const qualState = (e) => (!e.qualificationDueDate || e.qualificationDueDate < P.today() ? 'EXPIRED' : P.daysBetween(P.today(), e.qualificationDueDate) <= 30 ? 'EXPIRING' : 'VALID');
  const blockReason = (e, opts) => {
    if (!e) return 'NOT_FOUND';
    if (e.status === 'RETIRED') return 'RETIRED';
    if (e.status === 'UNDER_MAINTENANCE') return 'UNDER_MAINTENANCE';
    if (calState(e) === 'OUT_OF_CALIBRATION') return 'OUT_OF_CALIBRATION';
    if (qualState(e) === 'EXPIRED') return 'NOT_QUALIFIED';
    if (e.cleanStatus === 'DIRTY') return 'NOT_CLEAN';
    if (e.cleanStatus === 'IN_USE' && !(opts && opts.orderId && e.inUseBy === opts.orderId)) return 'IN_USE';
    return null;
  };
  const logClean = (equipmentId, type, note, sourceId) => P.insert('cleaningLogs', { equipmentId, type, at: P.now(), by: P.session.userId, sourceId: sourceId || null, note: note || null });

  P.svc.equip = {
    usable(equipmentId, opts) { const reason = blockReason(eqOf(equipmentId), opts); return { ok: !reason, reason, text: reason ? P.t('eq.reason.' + reason) : '' }; },
    calState, qualState, name: eqName,
    markInUse(equipmentId, orderId) { if (eqOf(equipmentId)) P.update('equipment', equipmentId, { cleanStatus: 'IN_USE', inUseBy: orderId }); },
    logClearance(equipmentId, orderId, note) { if (eqOf(equipmentId)) logClean(equipmentId, 'LINE_CLEARANCE', note, orderId); },
    release(orderId) { for (const e of P.where('equipment', (x) => x.inUseBy === orderId)) P.update('equipment', e.id, { cleanStatus: 'DIRTY', inUseBy: null }); },
  };

  const techs = () => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m && m.status === 'ACTIVE' && P.rolesCan(m.roles, 'maintenance.execute'); }).map((u) => ({ value: u.id, label: u.name }));
  const workOrders = (equipmentId) => P.where('maintenanceWorkOrders', (w) => w.equipmentId === equipmentId);
  const openOrders = (equipmentId) => workOrders(equipmentId).filter((w) => ['OPEN', 'IN_PROGRESS'].includes(w.status));
  const downtime90 = (equipmentId) => P.sum(workOrders(equipmentId).filter((w) => w.completedAt && w.completedAt.slice(0, 10) >= P.days(-90)), 'downtimeHours');

  function recordValidity(e, kind, i) {
    P.insert('calibrationRecords', { equipmentId: e.id, kind, date: i.date, validTo: i.result === 'PASS' ? i.validTo : null, result: i.result, certificateNo: i.certificateNo || null, performedBy: P.session.userId, note: i.note || null });
    if (kind === 'QUALIFICATION') { if (i.result === 'PASS') e.qualificationDueDate = i.validTo; else e.qualificationDueDate = P.days(-1); return; }
    e.calibrationFailed = i.result !== 'PASS';
    if (i.result === 'PASS') e.calibrationDueDate = i.validTo;
  }
  const validityForm = (days) => [
    { name: 'date', type: 'date', required: true, default: () => P.today() }, { name: 'result', type: 'select', options: ['PASS', 'FAIL'], required: true, default: 'PASS' },
    { name: 'validTo', type: 'date', required: true, default: () => P.days(days), show: (v) => v.result === 'PASS' }, { name: 'certificateNo' }, { name: 'note', type: 'textarea' },
  ];

  P.entity({
    key: 'equipment', collection: 'equipment', path: 'equipment', nav: { section: 'people', order: 20 }, subtitle: 'eq.sub',
    perm: { read: 'maintenance.read', create: 'maintenance.create_equipment', update: 'maintenance.update' },
    title: (r) => r.code + ' ' + P.L(r.name), statusField: 'status', initial: 'ACTIVE',
    rowClass: (r) => (r.status !== 'RETIRED' && blockReason(r) ? (calState(r) === 'OUT_OF_CALIBRATION' ? 'row-bad' : 'row-warn') : ''),
    columns: ['code', 'name', 'type', 'location', 'calibrationDueDate', 'calState', 'qualState', 'cleanStatus', 'status'],
    fields: [
      { name: 'code', required: true }, { name: 'name', type: 'i18n', required: true },
      { name: 'type', type: 'select', options: ['BLENDER', 'FILLING_LINE', 'BALANCE', 'AUTOCLAVE', 'SENSOR', 'UTILITY'], required: true },
      { name: 'location' }, { name: 'calibrationDueDate', type: 'date', noEdit: true }, { name: 'qualificationDueDate', type: 'date', noEdit: true },
      { name: 'calState', auto: true, render: (r) => UI.badge(calState(r)) }, { name: 'qualState', auto: true, render: (r) => UI.badge(qualState(r)) },
      { name: 'cleanStatus', type: 'select', options: ['CLEAN', 'DIRTY', 'IN_USE'], badge: true, auto: true }, { name: 'lastCleanedAt', type: 'datetime', auto: true },
      { name: 'status', type: 'select', auto: true },
    ],
    defaults: () => ({ cleanStatus: 'DIRTY' }),
    banner: (r) => { if (r.status === 'RETIRED') return null; const u = P.svc.equip.usable(r.id); return u.ok ? UI.note(P.t('eq.usable'), 'good') : UI.note(P.t('eq.blocked', { reason: u.text }), 'bad'); },
    extraKv: (r) => [[P.t('eq.downtime90'), P.fmt.num(downtime90(r.id))], [P.t('eq.openOrders'), openOrders(r.id).length], r.inUseBy ? [P.t('eq.inUseBy'), P.labelOf('productionOrders', r.inUseBy)] : null],
    commands: [
      { name: 'recordCalibration', from: ['ACTIVE', 'UNDER_MAINTENANCE'], perm: 'maintenance.calibrate', primary: true, esign: 'performed', form: validityForm(365), run: (r, i) => recordValidity(r, 'CALIBRATION', i) },
      { name: 'recordQualification', from: ['ACTIVE', 'UNDER_MAINTENANCE'], perm: 'maintenance.calibrate', esign: 'performed', form: validityForm(730), run: (r, i) => recordValidity(r, 'QUALIFICATION', i) },
      { name: 'recordCleaning', from: ['ACTIVE'], perm: 'maintenance.clean', form: [{ name: 'cleaningMethod' }, { name: 'note', type: 'textarea' }],
        guard: (r) => { if (r.cleanStatus === 'IN_USE') P.fail('EQUIPMENT_IN_USE', { equipment: r.code }); },
        run: (r, i) => { r.cleanStatus = 'CLEAN'; r.lastCleanedAt = P.now(); logClean(r.id, 'CLEANING', [i.cleaningMethod, i.note].filter(Boolean).join(' — ')); } },
      { name: 'retire', from: ['ACTIVE', 'UNDER_MAINTENANCE'], to: 'RETIRED', perm: 'maintenance.update', reason: true, danger: true, guard: (r) => { if (r.cleanStatus === 'IN_USE') P.fail('EQUIPMENT_IN_USE', { equipment: r.code }); } },
    ],
    tabs: [
      { key: 'calibrations', count: (r) => P.where('calibrationRecords', (c) => c.equipmentId === r.id).length, render: (r) => UI.section(null, UI.table({ key: 'cal:' + r.id, search: false, rows: P.where('calibrationRecords', (c) => c.equipmentId === r.id).sort((a, b) => P.collate(b.date, a.date)), cols: [
        { key: 'kind', label: () => P.tf('kind'), render: (c) => UI.badge(c.kind) }, { key: 'date', label: () => P.tf('date'), render: (c) => P.fmt.date(c.date) }, { key: 'validTo', label: () => P.tf('validTo'), render: (c) => P.fmt.date(c.validTo) },
        { key: 'result', label: () => P.tf('result'), render: (c) => UI.badge(c.result) }, { key: 'certificateNo', label: () => P.tf('certificateNo') }, { key: 'performedBy', label: () => P.tf('performedBy'), render: (c) => P.userName(c.performedBy) }, { key: 'note', label: () => P.tf('note') },
      ] })) },
      { key: 'cleaning', render: (r) => UI.section(null, UI.table({ key: 'cln:' + r.id, search: false, rows: P.where('cleaningLogs', (c) => c.equipmentId === r.id).sort((a, b) => P.collate(b.at, a.at)), cols: [
        { key: 'type', label: () => P.tf('type'), render: (c) => UI.badge(c.type, null, 'neutral') }, { key: 'at', label: () => P.tf('at'), render: (c) => P.fmt.datetime(c.at) }, { key: 'by', label: () => P.tf('by'), render: (c) => P.userName(c.by) },
        { key: 'sourceId', label: () => P.t('eq.inUseBy'), render: (c) => (c.sourceId ? P.labelOf('productionOrders', c.sourceId) : '') }, { key: 'note', label: () => P.tf('note') },
      ] })) },
      { key: 'workOrders', count: (r) => openOrders(r.id).length, render: (r) => UI.section(null, P.rel('maintenanceWorkOrder', workOrders(r.id), ['no', 'type', 'description', 'plannedDate', 'downtimeHours', 'status']), [P.can('maintenance.create') ? UI.btn('+ ' + P.t('ent.maintenanceWorkOrder'), () => P.createEntity('maintenanceWorkOrder', { equipmentId: r.id })) : null]) },
    ],
  });

  const takenDown = (equipmentId, exceptId) => workOrders(equipmentId).some((w) => w.id !== exceptId && w.status === 'IN_PROGRESS' && w.takeDown);
  function finishWork(w, i) {
    w.completedAt = P.now(); w.findings = i.findings; w.spareParts = i.spareParts || null; w.downtimeHours = i.downtimeHours || 0;
    const e = eqOf(w.equipmentId);
    if (e && w.takeDown && e.status === 'UNDER_MAINTENANCE' && !takenDown(e.id, w.id)) { e.cleanStatus = 'DIRTY'; P.setStatus('equipment', e.id, 'ACTIVE', 'workOrder', w.no); }
    const plan = P.get('maintenancePlans', w.maintenancePlanId);
    if (plan) P.update('maintenancePlans', plan.id, { lastDoneDate: P.today(), nextDueDate: P.days(plan.intervalDays) });
  }
  const elapsedHours = (w) => (w.startedAt && w.takeDown ? Math.round(((Date.now() - new Date(w.startedAt)) / 36e5) * 10) / 10 : 0);

  P.entity({
    key: 'maintenanceWorkOrder', collection: 'maintenanceWorkOrders', path: 'work-orders', nav: { section: 'people', order: 21 }, subtitle: 'wo.sub', number: { field: 'no', prefix: 'BT' },
    perm: { read: 'maintenance.read', create: 'maintenance.create', update: 'maintenance.update' },
    title: (r) => r.no + ' — ' + eqName(r.equipmentId), statusField: 'status', initial: 'OPEN', states: ['OPEN', 'IN_PROGRESS', 'COMPLETED'],
    editable: (r) => r.status === 'OPEN',
    columns: ['no', 'equipmentId', 'type', 'description', 'priority', 'plannedDate', 'assignedTo', 'downtimeHours', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'equipmentId', type: 'ref', collection: 'equipment', required: true, filter: (e) => e.status !== 'RETIRED' },
      { name: 'type', type: 'select', options: ['CORRECTIVE', 'PREVENTIVE', 'CALIBRATION'], required: true, default: 'CORRECTIVE', badge: true },
      { name: 'description', type: 'textarea', required: true }, { name: 'priority', type: 'select', options: ['LOW', 'MEDIUM', 'HIGH'], default: 'MEDIUM', required: true, badge: true },
      { name: 'plannedDate', type: 'date', default: () => P.today() }, { name: 'assignedTo', type: 'select', options: techs, render: (r) => P.userName(r.assignedTo) },
      { name: 'startedAt', type: 'datetime', auto: true }, { name: 'completedAt', type: 'datetime', auto: true }, { name: 'downtimeHours', type: 'number', auto: true },
      { name: 'findings', auto: true }, { name: 'spareParts', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    afterCreate: (r) => P.notify({ role: 'MAINTENANCE_TECH', key: 'ntf.workOrder', params: { no: r.no, equipment: eqName(r.equipmentId) }, link: P.href('maintenanceWorkOrder', r.id) }),
    commands: [
      { name: 'start', from: ['OPEN'], to: 'IN_PROGRESS', perm: 'maintenance.execute', primary: true,
        form: [{ name: 'takeDown', type: 'bool', default: true, label: () => P.t('eq.takeDown'), wide: true }],
        guard: (r, i) => { const e = eqOf(r.equipmentId); if (i.takeDown && e && e.cleanStatus === 'IN_USE') P.fail('EQUIPMENT_IN_USE', { equipment: e.code }); },
        run: (r, i) => { r.startedAt = P.now(); r.takeDown = !!i.takeDown; r.assignedTo = r.assignedTo || P.session.userId; const e = eqOf(r.equipmentId); if (r.takeDown && e && e.status === 'ACTIVE') P.setStatus('equipment', e.id, 'UNDER_MAINTENANCE', 'workOrder', r.no); } },
      { name: 'complete', from: ['IN_PROGRESS'], to: 'COMPLETED', perm: 'maintenance.execute', primary: true, intro: () => P.t('eq.cleanAfter'),
        form: [{ name: 'findings', type: 'textarea', required: true }, { name: 'spareParts' }, { name: 'downtimeHours', type: 'number', min: 0 }], values: (r) => ({ downtimeHours: elapsedHours(r) }), run: finishWork },
      { name: 'cancel', from: ['OPEN'], to: 'CANCELLED', perm: 'maintenance.update', reason: true, danger: true },
    ],
  });

  const planDue = (r) => (r.nextDueDate < P.today() ? 'OVERDUE' : P.daysBetween(P.today(), r.nextDueDate) <= 14 ? 'DUE_SOON' : 'SCHEDULED');
  P.entity({
    key: 'maintenancePlan', collection: 'maintenancePlans', path: 'maintenance-plans', nav: { section: 'people', order: 22 }, subtitle: 'mp.sub', detail: false,
    perm: { read: 'maintenance.read', create: 'maintenance.update', update: 'maintenance.update' },
    title: (r) => P.L(r.task), rowClass: (r) => (planDue(r) === 'OVERDUE' ? 'row-bad' : planDue(r) === 'DUE_SOON' ? 'row-warn' : ''),
    columns: ['equipmentId', 'task', 'intervalDays', 'lastDoneDate', 'nextDueDate', { key: 'due', label: () => P.tf('status'), render: (r) => UI.badge(planDue(r)) },
      { key: 'x', label: '', render: (r) => (P.can('maintenance.create') ? UI.btn(P.t('mp.generate'), () => P.runCommand('maintenancePlan', 'generate', r), 'ghost') : '') }],
    fields: [
      { name: 'equipmentId', type: 'ref', collection: 'equipment', required: true }, { name: 'task', type: 'i18n', required: true }, { name: 'intervalDays', type: 'number', required: true, min: 1, default: 90 },
      { name: 'lastDoneDate', type: 'date' }, { name: 'nextDueDate', type: 'date', required: true, default: () => P.days(90) },
    ],
    commands: [{ name: 'generate', perm: 'maintenance.create', confirm: true,
      guard: (r) => { const open = P.find('maintenanceWorkOrders', (w) => w.maintenancePlanId === r.id && ['OPEN', 'IN_PROGRESS'].includes(w.status)); if (open) P.fail('WORK_ORDER_OPEN', { no: open.no }); },
      run: (r) => { P.insert('maintenanceWorkOrders', { no: P.nextNo('BT'), equipmentId: r.equipmentId, type: 'PREVENTIVE', description: P.t('mp.pmTask', { task: P.L(r.task) }), priority: 'MEDIUM', plannedDate: r.nextDueDate, maintenancePlanId: r.id, status: 'OPEN', statusHistory: [{ status: 'OPEN', at: P.now(), by: P.session.userId, cmd: 'create' }] }); } }],
  });

  const D = P.days;
  const EQ = (id, code, vi, en, type, location, cal, qual, extra) => Object.assign({ id, code, name: L(vi, en), type, location, status: 'ACTIVE', calibrationDueDate: D(cal), qualificationDueDate: D(qual), cleanStatus: 'CLEAN', lastCleanedAt: new Date(Date.now() - 864e5).toISOString(), statusHistory: [] }, extra || {});
  P.store.seed('equipment', () => [
    EQ('eq_mixer', 'TB-TR01', 'Máy trộn chữ V 500 lít', 'V-blender 500 L', 'BLENDER', 'Phòng pha chế 1', 210, 400),
    EQ('eq_filler', 'TB-DG01', 'Dây chuyền chiết rót và đóng gói', 'Filling and packaging line', 'FILLING_LINE', 'Phòng đóng gói 1', 150, 320),
    EQ('eq_balance', 'TB-CAN02', 'Cân cấp phát 150 kg', 'Dispensing balance 150 kg', 'BALANCE', 'Phòng cân', 9, 260),
    EQ('eq_autoclave', 'TB-HAP01', 'Nồi hấp tiệt trùng 300 lít', 'Autoclave 300 L', 'AUTOCLAVE', 'Phòng tiệt trùng', -12, 180),
    EQ('eq_cold', 'TB-CB03', 'Cảm biến nhiệt độ kho lạnh 2–8 °C', 'Cold-room temperature sensor 2–8 °C', 'SENSOR', 'Kho lạnh', 120, 500),
  ]);
  const CAL = (id, equipmentId, kind, date, validTo, cert) => ({ id, equipmentId, kind, date: D(date), validTo: D(validTo), result: 'PASS', certificateNo: cert, performedBy: 'u_mt' });
  P.store.seed('calibrationRecords', () => [
    CAL('cal1', 'eq_mixer', 'CALIBRATION', -155, 210, 'HC-2606-118'), CAL('cal2', 'eq_mixer', 'QUALIFICATION', -330, 400, 'TĐ-2512-007'), CAL('cal3', 'eq_filler', 'CALIBRATION', -215, 150, 'HC-2604-072'),
    CAL('cal4', 'eq_balance', 'CALIBRATION', -356, 9, 'HC-2512-201'), CAL('cal5', 'eq_autoclave', 'CALIBRATION', -377, -12, 'HC-2511-164'), CAL('cal6', 'eq_cold', 'CALIBRATION', -245, 120, 'HC-2603-033'),
  ]);
  const at = (days) => new Date(Date.now() - days * 864e5).toISOString();
  P.store.seed('cleaningLogs', () => [
    { id: 'cl1', equipmentId: 'eq_mixer', type: 'CLEANING', at: at(1), by: 'u_op', note: 'Vệ sinh loại A sau lô TP2611-004' }, { id: 'cl2', equipmentId: 'eq_filler', type: 'CLEANING', at: at(1), by: 'u_op2', note: 'Vệ sinh loại A, thay túi lọc bụi' },
    { id: 'cl3', equipmentId: 'eq_mixer', type: 'LINE_CLEARANCE', at: at(6), by: 'u_op', note: 'Dọn quang trước lô TP2611-004' }, { id: 'cl4', equipmentId: 'eq_balance', type: 'CLEANING', at: at(1), by: 'u_op', note: 'Lau cồn 70%, kiểm tra quả cân chuẩn' },
  ]);
  P.store.seed('maintenancePlans', () => [
    { id: 'mp1', equipmentId: 'eq_mixer', task: L('Kiểm tra gioăng, bôi trơn ổ trục, siết bu-lông', 'Inspect seals, lubricate bearings, torque bolts'), intervalDays: 90, lastDoneDate: D(-78), nextDueDate: D(12) },
    { id: 'mp2', equipmentId: 'eq_filler', task: L('Vệ sinh đầu chiết, kiểm tra cảm biến đếm', 'Clean filling heads, check counting sensors'), intervalDays: 30, lastDoneDate: D(-33), nextDueDate: D(-3) },
    { id: 'mp3', equipmentId: 'eq_cold', task: L('Đánh giá phân bố nhiệt kho lạnh', 'Cold-room temperature mapping'), intervalDays: 365, lastDoneDate: D(-245), nextDueDate: D(120) },
  ]);
  const WO = (id, no, equipmentId, type, description, status, planned, extra) => Object.assign({ id, no, equipmentId, type, description, status, priority: 'MEDIUM', plannedDate: D(planned), assignedTo: 'u_mt', createdBy: 'u_plan', statusHistory: [] }, extra || {});
  P.store.seed('maintenanceWorkOrders', () => [
    WO('wo1', 'BT-2608-0012', 'eq_mixer', 'PREVENTIVE', 'Bảo trì định kỳ quý III: thay gioăng cửa nạp liệu', 'COMPLETED', -78, { maintenancePlanId: 'mp1', takeDown: true, startedAt: at(78), completedAt: at(77.85), downtimeHours: 3.5, findings: 'Thay gioăng silicon, bôi trơn ổ trục, chạy thử không tải đạt.', spareParts: 'Gioăng silicon DN400 × 1' }),
    WO('wo2', 'BT-2611-0003', 'eq_filler', 'CORRECTIVE', 'Cảm biến đếm gói báo lệch 1–2 gói mỗi thùng', 'OPEN', 1, { priority: 'HIGH', createdBy: 'u_op2' }),
    WO('wo3', 'BT-2611-0004', 'eq_autoclave', 'CALIBRATION', 'Hiệu chuẩn lại đầu dò nhiệt và đồng hồ áp suất (đã quá hạn)', 'OPEN', 0, { priority: 'HIGH' }),
  ]);

  // advance alert for calibrations falling due, raised once per due date
  P.onBoot(() => {
    for (const e of (P.db.equipment || []).filter((x) => x.tenantId === P.session.tenantId && x.status === 'ACTIVE' && calState(x) !== 'IN_CALIBRATION' && x.calibrationAlertFor !== x.calibrationDueDate)) {
      e.calibrationAlertFor = e.calibrationDueDate;
      P.notify({ role: 'MAINTENANCE_TECH', key: 'ntf.calibrationDue', params: { equipment: e.code, date: e.calibrationDueDate }, link: P.href('equipment', e.id) });
    }
  });
})(window.P);
