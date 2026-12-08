(function (P) {
  const UI = P.ui, h = P.h;
  P.hr = P.hr || {};
  P.i18n.add({
    'ent.employmentContract': ['Hợp đồng lao động', 'Employment contract'], 'ent.employmentContract.pl': ['Hợp đồng lao động', 'Employment contracts'],
    'ent.leaveRequest': ['Đơn nghỉ phép', 'Leave request'], 'ent.leaveRequest.pl': ['Nghỉ phép', 'Leave requests'],
    'ent.trainingRecord': ['Hồ sơ đào tạo', 'Training record'], 'ent.trainingRecord.pl': ['Đào tạo SOP và GMP', 'SOP and GMP training'],
    'ent.payrollRun': ['Bảng lương', 'Payroll run'], 'ent.payrollRun.pl': ['Bảng lương theo kỳ', 'Payroll runs'],
    'hr.contractSub': ['Hợp đồng đang hiệu lực là căn cứ tính lương. Hợp đồng có thời hạn được cảnh báo trước khi hết hạn.', 'The active contract is the basis for payroll. Fixed-term contracts raise an alert before they end.'],
    'hr.contractExpiring': ['Hợp đồng hết hạn sau {n} ngày. Cần gia hạn hoặc ký hợp đồng mới.', 'The contract ends in {n} days. Renew it or sign a new one.'],
    'hr.leaveSub': ['Nhân viên tự gửi đơn; người gửi không thể tự duyệt. Khi được duyệt, số ngày phép năm bị trừ và bảng chấm công được cập nhật.', 'Employees submit their own requests and cannot approve them. On approval the annual balance is deducted and attendance is updated.'],
    'hr.leaveBalance': ['Phép năm còn lại', 'Annual leave remaining'], 'hr.entitled': ['Số ngày phép năm', 'Annual entitlement'], 'hr.used': ['Đã sử dụng', 'Used'],
    'hr.leaveTitle': ['Nghỉ phép: {name}, {from} – {to} ({days} ngày)', 'Leave: {name}, {from} – {to} ({days} days)'], 'hr.newLeave': ['Tạo đơn nghỉ phép', 'New leave request'],
    'hr.trainingSub': ['Người vận hành chỉ được thực hiện công đoạn sản xuất khi có hồ sơ đào tạo còn hiệu lực cho chủ đề tương ứng.', 'An operator may run a production step only with a valid training record for the matching topic.'],
    'hr.trainingExpired': ['{n} hồ sơ đào tạo đã hết hiệu lực, {m} hồ sơ sắp hết hạn trong 30 ngày', '{n} training records have expired and {m} expire within 30 days'],
    'hr.attendance': ['Chấm công', 'Attendance'], 'hr.attendanceSub': ['Bảng công tháng là đầu vào của bảng lương. Mỗi thay đổi đều được ghi nhật ký.', 'The monthly sheet feeds payroll. Every change is audited.'],
    'hr.month': ['Tháng', 'Month'], 'hr.standardDays': ['Ngày công chuẩn', 'Standard days'], 'hr.paidDays': ['Ngày công hưởng lương', 'Paid days'], 'hr.present': ['Có mặt', 'Present'], 'hr.late': ['Đi trễ', 'Late'],
    'hr.absent': ['Vắng không phép', 'Absent'], 'hr.onLeave': ['Nghỉ phép', 'On leave'], 'hr.unpaid': ['Nghỉ không lương', 'Unpaid leave'], 'hr.overtime': ['Giờ tăng ca', 'Overtime hours'], 'hr.notRecorded': ['Chưa chấm', 'Not recorded'],
    'hr.editDay': ['Sửa ngày công', 'Edit day'], 'hr.sheet': ['Bảng công tháng {month}', 'Attendance sheet, {month}'],
    'pay.sub': ['Dữ liệu lương là dữ liệu nhạy cảm. Người tính lương không được duyệt; người duyệt không được chi.', 'Payroll data is sensitive. The person who calculates cannot approve, and the approver cannot pay.'],
    'pay.new': ['Lập bảng lương', 'New payroll run'], 'pay.lines': ['Chi tiết theo nhân viên', 'Employee lines'], 'pay.noAttendance': ['chưa có chấm công, tính đủ công', 'no attendance, full month assumed'],
    'pay.accrualDesc': ['Trích lương kỳ {period}', 'Payroll accrual for {period}'], 'pay.paymentDesc': ['Chi lương kỳ {period}', 'Payroll payment for {period}'],
    'pay.config': ['Cấu hình tính lương', 'Payroll configuration'],
    'pay.configWarn': ['Các tỷ lệ bảo hiểm, phụ cấp và khấu trừ dưới đây là CẤU HÌNH MẪU của doanh nghiệp, không phải quy định pháp luật. Phải được xác nhận với quy định lao động, bảo hiểm và thuế hiện hành tại nơi triển khai trước khi sử dụng.', 'The insurance, allowance and deduction rates below are SAMPLE tenant configuration, not statements of law. Validate them against current local labor, insurance and tax rules before use.'],
    'pay.insurance': ['Bảo hiểm (tỷ lệ cấu hình)', 'Insurance (configured rates)'], 'pay.allowances': ['Phụ cấp', 'Allowances'], 'pay.deductions': ['Khấu trừ khác', 'Other deductions'], 'pay.editConfig': ['Sửa cấu hình', 'Edit configuration'],
    'pay.validated': ['Đã được xác nhận theo quy định địa phương', 'Validated against local rules'], 'pay.notValidated': ['Chưa được xác nhận theo quy định địa phương', 'Not yet validated against local rules'],
    'pay.snapshot': ['Bảng lương lưu lại cấu hình tại thời điểm tính.', 'The run keeps a snapshot of the configuration used.'],
    'nav.attendance': ['Chấm công', 'Attendance'], 'nav.payrollConfig': ['Cấu hình tính lương', 'Payroll configuration'],
    'tab.contracts': ['Hợp đồng', 'Contracts'], 'tab.attendance': ['Chấm công', 'Attendance'], 'tab.leave': ['Nghỉ phép', 'Leave'], 'tab.training': ['Đào tạo', 'Training'], 'tab.payrollHistory': ['Lịch sử lương', 'Payroll history'], 'tab.payrollJournals': ['Bút toán', 'Journals'],
    'cmd.employmentContract.activate': ['Ký và kích hoạt', 'Sign and activate'], 'cmd.employmentContract.renew': ['Gia hạn', 'Renew'], 'cmd.employmentContract.terminate': ['Chấm dứt hợp đồng', 'Terminate contract'],
    'cmd.leaveRequest.submit': ['Gửi duyệt', 'Submit for approval'], 'cmd.leaveRequest.approve': ['Duyệt đơn', 'Approve'], 'cmd.leaveRequest.reject': ['Từ chối', 'Reject'], 'cmd.leaveRequest.cancel': ['Rút đơn', 'Withdraw'], 'cmd.leaveRequest.revoke': ['Hủy đơn đã duyệt', 'Revoke approved leave'],
    'cmd.payrollRun.calculate': ['Tính lương', 'Calculate'], 'cmd.payrollRun.approve': ['Duyệt và trích lương', 'Approve and accrue'], 'cmd.payrollRun.pay': ['Chi lương', 'Pay'], 'cmd.payrollRun.cancel': ['Hủy bảng lương', 'Cancel run'],
    'apr.type.LEAVE_REQUEST': ['Đơn nghỉ phép', 'Leave request'],
    'f.salary': ['Mức lương', 'Salary'], 'f.days': ['Số ngày', 'Days'], 'f.topic': ['Chủ đề', 'Topic'], 'f.completedDate': ['Ngày hoàn thành', 'Completed on'], 'f.trainer': ['Người đào tạo', 'Trainer'], 'f.result': ['Kết quả', 'Result'],
    'f.validity': ['Hiệu lực', 'Validity'], 'f.period': ['Kỳ', 'Period'], 'f.gross': ['Tổng thu nhập', 'Gross pay'], 'f.net': ['Thực lĩnh', 'Net pay'], 'f.insurance': ['Bảo hiểm người lao động', 'Employee insurance'],
    'f.employerInsurance': ['Bảo hiểm doanh nghiệp đóng', 'Employer insurance'], 'f.otherDeductions': ['Khấu trừ khác', 'Other deductions'], 'f.calculatedBy': ['Người tính', 'Calculated by'], 'f.paidBy': ['Người chi', 'Paid by'],
    'f.basePay': ['Lương theo công', 'Base pay'], 'f.overtimePay': ['Lương tăng ca', 'Overtime pay'], 'f.allowances': ['Phụ cấp', 'Allowances'], 'f.employeePct': ['Người lao động %', 'Employee %'], 'f.employerPct': ['Doanh nghiệp %', 'Employer %'],
    'f.basis': ['Cách tính', 'Basis'], 'f.pct': ['Tỷ lệ %', 'Rate %'], 'f.overtimeMultiplier': ['Hệ số tăng ca', 'Overtime multiplier'], 'f.hours': ['Giờ công', 'Hours'], 'f.overtimeHours': ['Giờ tăng ca', 'Overtime hours'], 'f.validatedLocally': ['Xác nhận theo quy định địa phương', 'Local validation'],
    'st.PROBATION': ['Thử việc', 'Probation'], 'st.FIXED_TERM': ['Xác định thời hạn', 'Fixed term'], 'st.INDEFINITE': ['Không xác định thời hạn', 'Indefinite term'],
    'st.ANNUAL': ['Phép năm', 'Annual leave'], 'st.SICK': ['Nghỉ ốm', 'Sick leave'], 'st.UNPAID': ['Nghỉ không lương', 'Unpaid leave'],
    'st.PRESENT': ['Có mặt', 'Present'], 'st.LATE': ['Đi trễ', 'Late'], 'st.ABSENT': ['Vắng không phép', 'Absent'], 'st.LEAVE': ['Nghỉ phép', 'Leave'], 'st.UNPAID_LEAVE': ['Nghỉ không lương', 'Unpaid leave'],
    'st.PASSED': ['Đạt', 'Passed'], 'st.MONTH': ['Cố định theo tháng', 'Per month'], 'st.DAY': ['Theo ngày công', 'Per paid day'],
    'trn.GMP_BASIC': ['GMP cơ bản', 'GMP basics'], 'trn.GMP_HYGIENE': ['Vệ sinh cá nhân và phòng sạch', 'Personal hygiene and cleanroom'], 'trn.SOP_DISPENSING': ['SOP cân cấp phát', 'Dispensing SOP'], 'trn.SOP_COMPOUNDING': ['SOP pha chế', 'Compounding SOP'],
    'trn.SOP_PACKAGING': ['SOP đóng gói', 'Packaging SOP'], 'trn.SOP_CLEANING': ['SOP vệ sinh thiết bị', 'Equipment cleaning SOP'], 'trn.SAFETY': ['An toàn lao động và hóa chất', 'Workplace and chemical safety'], 'trn.CONTROLLED_SUBSTANCES': ['Quản lý thuốc kiểm soát đặc biệt', 'Controlled substance handling'],
    'err.NOT_EMPLOYEE': ['Tài khoản này chưa gắn với hồ sơ nhân viên', 'This account is not linked to an employee record'],
    'err.LEAVE_NOT_OWN': ['Chỉ chính nhân viên mới được gửi hoặc rút đơn nghỉ phép của mình', 'Only the employee can submit or withdraw their own leave request'],
    'err.LEAVE_DATES': ['Khoảng ngày nghỉ không hợp lệ hoặc không có ngày làm việc nào', 'The leave dates are invalid or contain no working day'],
    'err.LEAVE_BALANCE': ['Không đủ phép năm: còn {left} ngày, xin {days} ngày', 'Not enough annual leave: {left} days left, {days} requested'],
    'err.LEAVE_OVERLAP': ['Trùng với đơn nghỉ phép {no}', 'Overlaps leave request {no}'],
    'err.CONTRACT_OVERLAP': ['Nhân viên đã có hợp đồng đang hiệu lực ({no})', 'The employee already has an active contract ({no})'],
    'err.PAYROLL_EMPTY': ['Bảng lương chưa có dòng nào. Kiểm tra hợp đồng đang hiệu lực trong kỳ.', 'The run has no lines. Check the contracts active in the period.'],
    'ntf.contractExpiring': ['Hợp đồng lao động {no} sắp hết hạn', 'Employment contract {no} is about to end'],
  });

  const INTERNAL = Object.keys(P.roles.all).filter((r) => !['PLATFORM_ADMIN', 'TENANT_OWNER', 'HR_MANAGER', 'INDEPENDENT_AGENT', 'DEALER_OWNER', 'DEALER_STAFF'].includes(r));
  for (const role of INTERNAL) P.roles.grant(role, ['hr.leave.read_own', 'hr.leave.create']);
  for (const role of ['SALES_DIRECTOR', 'AREA_MANAGER', 'FINANCE_CONTROLLER', 'PROCUREMENT_MANAGER', 'WAREHOUSE_MANAGER', 'QA_APPROVER']) P.roles.grant(role, ['hr.leave.approve']);
  P.roles.grant('FINANCE_CONTROLLER', ['payroll.read']);
  for (const code of ['PRESENT', 'PASSED']) UI.setKind(code, 'good');
  for (const code of ['LATE', 'LEAVE', 'UNPAID_LEAVE', 'PROBATION']) UI.setKind(code, 'warn');
  UI.setKind('ABSENT', 'bad');

  const pad = (n) => String(n).padStart(2, '0');
  const r0 = (n) => Math.round(Number(n) || 0);
  const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const at = (date) => new Date(date + 'T00:00:00');
  const monthCode = (offset) => { const d = new Date(); return iso(new Date(d.getFullYear(), d.getMonth() + offset, 1)).slice(0, 7); };
  const monthDays = (code) => { const [y, m] = code.split('-').map(Number); return Array.from({ length: new Date(y, m, 0).getDate() }, (_, i) => code + '-' + pad(i + 1)); };
  const isWorkday = (date) => ![0, 6].includes(at(date).getDay());
  const workdays = (code) => monthDays(code).filter(isWorkday);
  const rangeDays = (from, to) => Array.from({ length: Math.max(0, Math.min(366, P.daysBetween(from, to) + 1)) }, (_, i) => { const d = at(from); d.setDate(d.getDate() + i); return iso(d); }).filter(isWorkday);
  const money = (n) => P.fmt.money(n);
  const empOf = (userId) => P.find('employees', (e) => e.userId === userId);
  const myEmp = () => empOf(P.session.userId);
  const empName = (id) => { const e = P.get('employees', id); return e ? P.userName(e.userId) || e.code : ''; };
  const empCell = (r) => P.linkTo('employee', r.employeeId) || empName(r.employeeId);
  const isOwn = (r) => { const e = myEmp(); return !!e && e.id === r.employeeId; };
  const editCol = (key, perm) => ({ key: 'x', label: '', render: (r) => (P.can(perm) ? UI.btn(P.t('c.edit'), () => P.editEntity(key, r), 'ghost') : '') });
  const amountCol = (key, label) => ({ key, label, align: 'right', render: (r) => money(r[key]) });
  const t1 = (rows) => (rows || []).filter((r) => (r.tenantId || 't1') === 't1');

  // ---- sample data --------------------------------------------------------
  const TERM = { e_s3: ['FIXED_TERM', 28], e_admin: ['FIXED_TERM', 160], e_mt: ['FIXED_TERM', 300] };
  P.store.seed('employmentContracts', () => t1(P.db.employees).map((e) => {
    const term = TERM[e.id] || ['INDEFINITE', null];
    return { id: 'ct_' + e.id, no: 'HĐLĐ-' + e.code.slice(3), employeeId: e.id, type: term[0], startDate: e.hireDate, endDate: term[1] == null ? null : P.days(term[1]), salary: e.baseSalary, currency: 'VND', status: 'ACTIVE', statusHistory: [] };
  }));
  const attendanceStatus = (i, j) => { const k = i * 7 + j * 3; return k % 23 === 0 ? 'ABSENT' : k % 17 === 0 ? 'LATE' : k % 19 === 0 ? 'LEAVE' : 'PRESENT'; };
  const attendanceRow = (e, i, date, j) => { const status = attendanceStatus(i, j); return { id: 'at_' + e.id + '_' + date, employeeId: e.id, date, status, hours: ['PRESENT', 'LATE'].includes(status) ? 8 : 0, overtimeHours: status === 'PRESENT' && e.departmentId === 'dep_prod' && (i + j) % 6 === 0 ? 2 : 0 }; };
  P.store.seed('attendanceRecords', () => { const days = workdays(monthCode(-1)); return t1(P.db.employees).flatMap((e, i) => days.map((date, j) => attendanceRow(e, i + 1, date, j + 1))); });
  P.store.seed('leaveBalances', () => t1(P.db.employees).map((e, i) => ({ id: 'lb_' + e.id, employeeId: e.id, year: P.today().slice(0, 4), entitled: 12 + Math.min(4, Math.floor(P.daysBetween(e.hireDate) / 1825)), used: (i * 3) % 7 })));
  const LV = (id, n, employeeId, type, from, to, status, reason, by) => ({ id, no: 'NP-S-' + String(n).padStart(4, '0'), employeeId, type, startDate: P.days(from), endDate: P.days(to), days: rangeDays(P.days(from), P.days(to)).length, reason, status, approvedBy: by || null, statusHistory: [] });
  P.store.seed('leaveRequests', [
    LV('lv1', 1, 'e_s2', 'ANNUAL', -24, -20, 'APPROVED', 'Về quê có việc gia đình', 'u_am'), LV('lv2', 2, 'e_tech', 'SICK', -1, 3, 'APPROVED', 'Nghỉ ốm theo giấy của bệnh viện', 'u_hr'),
    LV('lv3', 3, 'e_op2', 'ANNUAL', 5, 9, 'PENDING_APPROVAL', 'Nghỉ phép đưa con nhập học'), LV('lv4', 4, 'e_s1', 'UNPAID', 12, 20, 'REJECTED', 'Xin nghỉ không lương dài ngày'), LV('lv5', 5, 'e_acc', 'ANNUAL', 14, 16, 'DRAFT', 'Nghỉ phép năm'),
  ]);
  P.store.seed('approvalRequests', () => [{ id: 'apr_lv3', no: 'APR-S-0001', type: 'LEAVE_REQUEST', entityKey: 'leaveRequest', entityId: 'lv3', title: 'Nghỉ phép: Lưu Thị Kim, ' + P.days(5) + ' – ' + P.days(9), amount: null, note: null, payload: null, perm: 'hr.leave.approve', status: 'PENDING', requestedBy: 'u_op2', requestedAt: P.now(), createdBy: 'u_op2' }]);
  const TR = (id, employeeId, topic, done, validTo, score) => ({ id, employeeId, topic, completedDate: P.days(done), validTo: validTo == null ? null : P.days(validTo), trainer: 'Phòng QA', score, result: score >= 70 ? 'PASSED' : 'FAILED' });
  P.store.seed('trainingRecords', [
    TR('tr1', 'e_op', 'GMP_BASIC', -165, 200, 92), TR('tr2', 'e_op', 'SOP_COMPOUNDING', -215, 150, 88), TR('tr3', 'e_op', 'SAFETY', -100, 265, 95), TR('tr4', 'e_op', 'CONTROLLED_SUBSTANCES', -60, 305, 90),
    TR('tr5', 'e_op2', 'GMP_BASIC', -380, -15, 81), TR('tr6', 'e_op2', 'SOP_PACKAGING', -275, 90, 86), TR('tr7', 'e_qc', 'GMP_BASIC', -120, 245, 94), TR('tr8', 'e_wh', 'GMP_BASIC', -345, 20, 78),
    TR('tr9', 'e_qa', 'GMP_BASIC', -90, 275, 98), TR('tr10', 'e_plan', 'GMP_BASIC', -200, 165, 85), TR('tr11', 'e_mt', 'SAFETY', -300, 65, 80), TR('tr12', 'e_wh', 'SOP_DISPENSING', -150, 215, 64),
  ]);
  const N = (vi, en) => ({ vi, en });
  P.store.seed('payrollConfig', [{ id: 'pcfg1', overtimeMultiplier: 1.5, validatedLocally: false,
    insurance: [{ code: 'SI', name: N('Bảo hiểm xã hội', 'Social insurance'), employeePct: 8, employerPct: 17.5 }, { code: 'HI', name: N('Bảo hiểm y tế', 'Health insurance'), employeePct: 1.5, employerPct: 3 }, { code: 'UI', name: N('Bảo hiểm thất nghiệp', 'Unemployment insurance'), employeePct: 1, employerPct: 1 }],
    allowances: [{ code: 'MEAL', name: N('Phụ cấp ăn trưa', 'Meal allowance'), amount: 35000, basis: 'DAY' }, { code: 'PHONE', name: N('Phụ cấp điện thoại', 'Phone allowance'), amount: 300000, basis: 'MONTH' }],
    deductions: [{ code: 'TAX', name: N('Tạm khấu trừ thuế thu nhập (tỷ lệ mẫu)', 'Income tax withholding (sample rate)'), pct: 5 }, { code: 'UNION', name: N('Đoàn phí', 'Union fee'), pct: 1 }] }]);
  P.store.seed('payrollRuns', []);

  // ---- service used by manufacturing for operator qualification -----------
  const trainingState = (r) => (r.result !== 'PASSED' ? 'FAILED' : !r.validTo ? 'VALID' : r.validTo < P.today() ? 'EXPIRED' : P.daysBetween(P.today(), r.validTo) <= 30 ? 'EXPIRING' : 'VALID');
  const topicMatch = (r, want) => !want || r.topic === want || r.topic.startsWith(want + '_');
  P.svc.hr = {
    employeeOf: empOf,
    trained(userId, topic) {
      const e = empOf(userId), want = topic ? String(topic).toUpperCase() : null;
      return !!e && P.where('trainingRecords', (r) => r.employeeId === e.id && topicMatch(r, want) && ['VALID', 'EXPIRING'].includes(trainingState(r))).length > 0;
    },
    onLeave(userId) { const e = empOf(userId); return !!e && e.status === 'ON_LEAVE'; },
  };

  // ---- employment contracts -----------------------------------------------
  const daysToEnd = (r) => (r.endDate ? P.daysBetween(P.today(), r.endDate) : 9999);
  const expiringSoon = (r) => r.status === 'ACTIVE' && daysToEnd(r) <= 45;
  P.entity({
    key: 'employmentContract', collection: 'employmentContracts', path: 'contracts', nav: { section: 'people', order: 2 }, subtitle: 'hr.contractSub',
    perm: { read: 'hr.read', create: 'hr.contract.create', update: 'hr.contract.update' },
    title: (r) => r.no + ' — ' + empName(r.employeeId), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'ACTIVE'], number: { field: 'no', prefix: 'HĐLĐ' },
    editable: (r) => r.status === 'DRAFT', rowClass: (r) => (expiringSoon(r) ? 'row-warn' : ''),
    columns: ['no', 'employeeId', 'type', 'startDate', 'endDate', 'salary', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'employeeId', type: 'ref', collection: 'employees', required: true, noEdit: true }, { name: 'type', type: 'select', options: ['PROBATION', 'FIXED_TERM', 'INDEFINITE'], required: true, default: 'FIXED_TERM' },
      { name: 'startDate', type: 'date', required: true, default: () => P.today() }, { name: 'endDate', type: 'date', show: (v) => v.type !== 'INDEFINITE' }, { name: 'salary', type: 'money', required: true, min: 1 }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { v.currency = 'VND'; if (v.type === 'INDEFINITE') v.endDate = null; },
    banner: (r) => (expiringSoon(r) ? UI.note(P.t('hr.contractExpiring', { n: daysToEnd(r) }), 'warn') : null),
    commands: [
      { name: 'activate', from: ['DRAFT'], to: 'ACTIVE', perm: 'hr.contract.update', primary: true, guard: (r) => { const cur = P.find('employmentContracts', (c) => c.employeeId === r.employeeId && c.status === 'ACTIVE' && c.id !== r.id && (!c.endDate || c.endDate >= r.startDate)); if (cur) P.fail('CONTRACT_OVERLAP', { no: cur.no }); } },
      { name: 'renew', from: ['ACTIVE'], to: 'ACTIVE', perm: 'hr.contract.update', form: [{ name: 'endDate', type: 'date', required: true, default: () => P.days(365) }, { name: 'salary', type: 'money', required: true, min: 1 }], values: (r) => ({ salary: r.salary, endDate: P.days(365) }),
        run: (r, i) => { r.endDate = i.endDate; r.salary = i.salary; r.type = 'FIXED_TERM'; r.renewals = (r.renewals || 0) + 1; r.renewalNotified = false; } },
      { name: 'terminate', from: ['ACTIVE'], to: 'TERMINATED', perm: 'hr.contract.update', reason: true, danger: true, run: (r) => { r.endDate = P.today(); } },
    ],
  });
  P.onBoot(() => {
    for (const c of (P.db.employmentContracts || []).filter((x) => x.status === 'ACTIVE' && x.endDate)) {
      if (c.endDate < P.today()) c.status = 'EXPIRED';
      else if (!c.renewalNotified && daysToEnd(c) <= 45 && c.tenantId === 't1') {
        c.renewalNotified = true;
        (P.db.notifications = P.db.notifications || []).unshift({ id: P.id('ntf'), tenantId: c.tenantId, userId: 'u_hr', key: 'ntf.contractExpiring', params: { no: c.no }, link: '#/portal/contracts/' + c.id, read: false, createdAt: P.now() });
      }
    }
  });

  // ---- attendance ---------------------------------------------------------
  const PAID = ['PRESENT', 'LATE', 'LEAVE'];
  const STATUSES = ['PRESENT', 'LATE', 'ABSENT', 'LEAVE', 'UNPAID_LEAVE'];
  const months = () => Array.from(new Set(P.all('attendanceRecords').map((a) => a.date.slice(0, 7)).concat([monthCode(-1), monthCode(0)]))).sort().reverse();
  const pickedMonth = () => { const m = P.vs('hr:month', null); return months().includes(m) ? m : monthCode(-1); };
  const monthSelect = () => h('select', { class: 'inp menu', 'aria-label': P.t('hr.month'), onchange: (e) => { P.vsSet('hr:month', e.target.value); P.render(); } }, months().map((m) => h('option', { value: m, selected: m === pickedMonth() }, m)));
  const count = (recs, status) => recs.filter((a) => a.status === status).length;
  const summarize = (recs, standard) => ({ standard, present: count(recs, 'PRESENT'), late: count(recs, 'LATE'), absent: count(recs, 'ABSENT'), leave: count(recs, 'LEAVE'), unpaid: count(recs, 'UNPAID_LEAVE'), overtime: P.sum(recs, 'overtimeHours'), paid: recs.filter((a) => PAID.includes(a.status)).length });
  P.hr.setAttendance = (employeeId, date, patch) => {
    const cur = P.find('attendanceRecords', (a) => a.employeeId === employeeId && a.date === date);
    const row = cur ? P.update('attendanceRecords', cur.id, patch) : P.insert('attendanceRecords', Object.assign({ employeeId, date, hours: 0, overtimeHours: 0 }, patch));
    P.audit('ATTENDANCE_CHANGED', 'employee', employeeId, { date, status: row.status });
    return row;
  };
  const dayDialog = (employeeId, date, rec) => UI.formModal({ title: P.t('hr.editDay') + ': ' + P.fmt.date(date),
    fields: [{ name: 'status', type: 'select', options: STATUSES, required: true }, { name: 'hours', type: 'number', min: 0 }, { name: 'overtimeHours', type: 'number', min: 0 }, { name: 'note', type: 'textarea' }],
    values: rec || { status: 'PRESENT', hours: 8, overtimeHours: 0 },
    onSubmit: (v) => P.cmd('attendance.set', () => { P.requireCan('hr.attendance.update'); P.hr.setAttendance(employeeId, date, { status: v.status, hours: v.hours || 0, overtimeHours: v.overtimeHours || 0, note: v.note || null }); UI.toast(P.t('c.saved')); }) });
  const summaryStats = (s) => UI.stats(UI.stat(P.t('hr.paidDays'), s.paid + ' / ' + s.standard), UI.stat(P.t('hr.present'), s.present), UI.stat(P.t('hr.late'), s.late, null, s.late ? 'warn' : null), UI.stat(P.t('hr.absent'), s.absent, null, s.absent ? 'bad' : null), UI.stat(P.t('hr.onLeave'), s.leave + s.unpaid), UI.stat(P.t('hr.overtime'), P.fmt.num(s.overtime)));
  function sheet(emp) {
    const month = pickedMonth(), recs = P.where('attendanceRecords', (a) => a.employeeId === emp.id && a.date.startsWith(month)), by = {}, days = workdays(month);
    for (const a of recs) by[a.date] = a;
    return [h('div', { class: 'actions', style: 'margin-bottom:12px' }, monthSelect()), summaryStats(summarize(recs, days.length)),
      UI.section(P.t('hr.sheet', { month }), UI.table({ key: 'sheet:' + emp.id + month, search: false, pageSize: 31, rows: days.map((date) => ({ date, rec: by[date] })), cols: [
        { key: 'date', label: () => P.tf('date'), render: (d) => P.fmt.date(d.date) },
        { key: 'status', label: () => P.tf('status'), render: (d) => (d.rec ? UI.badge(d.rec.status) : h('span', { class: 'muted' }, P.t('hr.notRecorded'))) },
        { key: 'hours', label: () => P.t('f.hours'), align: 'right', render: (d) => (d.rec ? P.fmt.num(d.rec.hours) : '') }, { key: 'ot', label: () => P.t('f.overtimeHours'), align: 'right', render: (d) => (d.rec && d.rec.overtimeHours ? P.fmt.num(d.rec.overtimeHours) : '') },
        { key: 'note', label: () => P.tf('note'), render: (d) => (d.rec && d.rec.note) || '' },
        { key: 'x', label: '', render: (d) => (P.can('hr.attendance.update') ? UI.btn(P.t('c.edit'), () => dayDialog(emp.id, d.date, d.rec), 'ghost') : '') },
      ] }))];
  }
  P.page({ path: 'attendance', perm: 'hr.attendance.read', nav: { section: 'people', order: 3, label: 'nav.attendance' }, render: () => {
    const month = pickedMonth(), by = P.groupBy(P.where('attendanceRecords', (a) => a.date.startsWith(month)), 'employeeId'), standard = workdays(month).length;
    const rows = P.where('employees', (e) => e.status !== 'TERMINATED').map((e) => Object.assign({ emp: e }, summarize(by[e.id] || [], standard)));
    const num = (key, label) => ({ key, label, align: 'right' });
    return UI.page({ title: P.t('hr.attendance') + ' ' + month, subtitle: P.t('hr.attendanceSub'), actions: [monthSelect()], body: [
      summaryStats(rows.reduce((s, r) => ({ standard: s.standard + r.standard, paid: s.paid + r.paid, present: s.present + r.present, late: s.late + r.late, absent: s.absent + r.absent, leave: s.leave + r.leave, unpaid: s.unpaid + r.unpaid, overtime: s.overtime + r.overtime }), summarize([], 0))),
      UI.section(null, UI.table({ key: 'att:' + month, pageSize: 30, rows, onRow: (r) => { P.vsSet('tab:employee:' + r.emp.id, 'attendance'); P.go(P.href('employee', r.emp.id)); }, cols: [
        { key: 'code', label: () => P.tf('code'), value: (r) => r.emp.code }, { key: 'name', label: () => P.tf('name'), value: (r) => P.userName(r.emp.userId) }, { key: 'dep', label: () => P.tf('departmentId'), value: (r) => P.labelOf('departments', r.emp.departmentId) },
        num('standard', () => P.t('hr.standardDays')), num('paid', () => P.t('hr.paidDays')), num('present', () => P.t('hr.present')), num('late', () => P.t('hr.late')), num('absent', () => P.t('hr.absent')), num('leave', () => P.t('hr.onLeave')), num('unpaid', () => P.t('hr.unpaid')), num('overtime', () => P.t('hr.overtime')),
      ] })),
    ] });
  } });

  // ---- leave --------------------------------------------------------------
  const balanceRow = (employeeId, year) => P.find('leaveBalances', (b) => b.employeeId === employeeId && b.year === year) || P.insert('leaveBalances', { employeeId, year, entitled: 12, used: 0 });
  const balanceView = (employeeId) => P.find('leaveBalances', (b) => b.employeeId === employeeId && b.year === P.today().slice(0, 4)) || { entitled: 12, used: 0 };
  const canSeeLeave = (r) => P.can('hr.read') || isOwn(r) || P.teamUserIds().includes((P.get('employees', r.employeeId) || {}).userId);
  const checkDates = (v) => { const days = v.startDate && v.endDate && v.endDate >= v.startDate ? rangeDays(v.startDate, v.endDate).length : 0; if (!days) P.fail('LEAVE_DATES'); return days; };
  function syncLeaveStatus() {
    const today = P.today(), away = new Set((P.db.leaveRequests || []).filter((l) => l.status === 'APPROVED' && l.startDate <= today && today <= l.endDate).map((l) => l.employeeId));
    for (const e of P.db.employees || []) {
      if (e.status === 'ACTIVE' && away.has(e.id)) e.status = 'ON_LEAVE';
      else if (e.status === 'ON_LEAVE' && !away.has(e.id)) e.status = 'ACTIVE';
    }
    P.store.save();
  }
  P.onBoot(syncLeaveStatus);
  const markAttendance = (lv) => { for (const date of rangeDays(lv.startDate, lv.endDate)) P.hr.setAttendance(lv.employeeId, date, { status: lv.type === 'UNPAID' ? 'UNPAID_LEAVE' : 'LEAVE', hours: 0, overtimeHours: 0, leaveRequestId: lv.id }); };
  const unmarkAttendance = (lv) => { for (const a of P.where('attendanceRecords', (x) => x.leaveRequestId === lv.id)) P.remove('attendanceRecords', a.id); };
  P.svc.approval.handle('LEAVE_REQUEST', {
    approved(req) {
      const lv = P.get('leaveRequests', req.entityId);
      if (!lv) return;
      if (lv.type === 'ANNUAL') { const b = balanceRow(lv.employeeId, lv.startDate.slice(0, 4)); P.update('leaveBalances', b.id, { used: b.used + lv.days }); }
      lv.approvedBy = P.session.userId;
      markAttendance(lv);
      P.setStatus('leaveRequests', lv.id, 'APPROVED', 'approve');
      syncLeaveStatus();
    },
    rejected(req) { if (P.get('leaveRequests', req.entityId)) P.setStatus('leaveRequests', req.entityId, 'REJECTED', 'reject', req.decisionReason); },
  });
  const decideLeave = (r, decision, reason) => { const a = P.svc.approval.pendingFor(r.id); if (!a) P.fail('NOT_FOUND'); P.svc.approval.decide(a.id, decision, reason); };
  const leaveDef = P.entity({
    key: 'leaveRequest', collection: 'leaveRequests', path: 'leave', nav: { section: 'people', order: 4 }, subtitle: 'hr.leaveSub',
    perm: { read: 'hr.leave.read_own', create: 'hr.leave.create', update: 'hr.leave.create' },
    title: (r) => r.no + ' — ' + empName(r.employeeId), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'PENDING_APPROVAL', 'APPROVED'], number: { field: 'no', prefix: 'NP' },
    scope: canSeeLeave, editable: (r) => r.status === 'DRAFT' && isOwn(r),
    columns: ['no', { key: 'employeeId', label: () => P.tf('employeeId'), render: empCell, text: (r) => empName(r.employeeId) }, 'type', 'startDate', 'endDate', 'days', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'employeeId', auto: true, render: empCell }, { name: 'type', type: 'select', options: ['ANNUAL', 'SICK', 'UNPAID'], required: true, default: 'ANNUAL' },
      { name: 'startDate', type: 'date', required: true, default: () => P.days(7) }, { name: 'endDate', type: 'date', required: true, default: () => P.days(7) }, { name: 'days', type: 'number', auto: true },
      { name: 'reason', type: 'textarea', required: true }, { name: 'approvedBy', type: 'user', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { const e = myEmp(); if (!e) P.fail('NOT_EMPLOYEE'); v.employeeId = e.id; v.days = checkDates(v); },
    beforeUpdate: (v, row) => { if (row.status !== 'DRAFT' || !isOwn(row)) P.fail('LEAVE_NOT_OWN'); checkDates(v); },
    afterUpdate: (row) => { row.days = checkDates(row); },
    extraKv: (r) => { const b = balanceView(r.employeeId); return [[P.t('hr.leaveBalance'), b.entitled - b.used + ' / ' + b.entitled]]; },
    commands: [
      { name: 'submit', from: ['DRAFT'], to: 'PENDING_APPROVAL', perm: 'hr.leave.create', primary: true,
        guard: (r) => {
          if (!isOwn(r)) P.fail('LEAVE_NOT_OWN');
          const b = balanceRow(r.employeeId, r.startDate.slice(0, 4)), clash = P.find('leaveRequests', (l) => l.id !== r.id && l.employeeId === r.employeeId && ['PENDING_APPROVAL', 'APPROVED'].includes(l.status) && l.startDate <= r.endDate && r.startDate <= l.endDate);
          if (r.type === 'ANNUAL' && b.entitled - b.used < r.days) P.fail('LEAVE_BALANCE', { left: b.entitled - b.used, days: r.days });
          if (clash) P.fail('LEAVE_OVERLAP', { no: clash.no });
        },
        run: (r) => { P.svc.approval.request({ type: 'LEAVE_REQUEST', entityKey: 'leaveRequest', entityId: r.id, perm: 'hr.leave.approve', title: P.t('hr.leaveTitle', { name: empName(r.employeeId), from: P.fmt.date(r.startDate), to: P.fmt.date(r.endDate), days: r.days }) }); } },
      { name: 'approve', from: ['PENDING_APPROVAL'], perm: 'hr.leave.approve', primary: true, guard: (r) => { if (isOwn(r)) P.fail('SOD_VIOLATION', { field: P.tf('requestedBy') }); }, run: (r) => decideLeave(r, 'APPROVED') },
      { name: 'reject', from: ['PENDING_APPROVAL'], perm: 'hr.leave.approve', reason: true, danger: true, guard: (r) => { if (isOwn(r)) P.fail('SOD_VIOLATION', { field: P.tf('requestedBy') }); }, run: (r, i) => decideLeave(r, 'REJECTED', i.reason) },
      { name: 'cancel', from: ['DRAFT', 'PENDING_APPROVAL'], to: 'CANCELLED', perm: 'hr.leave.create', danger: true, confirm: true, show: isOwn, guard: (r) => { if (!isOwn(r)) P.fail('LEAVE_NOT_OWN'); },
        run: (r) => { const a = P.svc.approval.pendingFor(r.id); if (a) P.update('approvalRequests', a.id, { status: 'CANCELLED', decidedBy: P.session.userId, decidedAt: P.now() }); } },
      { name: 'revoke', from: ['APPROVED'], to: 'CANCELLED', perm: 'hr.leave.approve', reason: true, danger: true,
        run: (r) => { if (r.type === 'ANNUAL') { const b = balanceRow(r.employeeId, r.startDate.slice(0, 4)); P.update('leaveBalances', b.id, { used: Math.max(0, b.used - r.days) }); } unmarkAttendance(r); r.status = 'CANCELLED'; syncLeaveStatus(); } },
    ],
  });
  P.hr.requestLeave = (vals) => {
    P.requireCan('hr.leave.create');
    const row = Object.assign({}, vals, { status: 'DRAFT', no: P.nextNo('NP') });
    leaveDef.beforeCreate(row);
    const created = P.insert('leaveRequests', row);
    created.statusHistory = [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create', reason: null }];
    P.audit('LEAVEREQUEST.CREATE', 'leaveRequest', created.id);
    return created;
  };

  // ---- training -----------------------------------------------------------
  const TOPICS = ['GMP_BASIC', 'GMP_HYGIENE', 'SOP_DISPENSING', 'SOP_COMPOUNDING', 'SOP_PACKAGING', 'SOP_CLEANING', 'SAFETY', 'CONTROLLED_SUBSTANCES'];
  const validityCell = (r) => UI.badge(trainingState(r));
  P.entity({
    key: 'trainingRecord', collection: 'trainingRecords', path: 'training', nav: { section: 'people', order: 5 }, subtitle: 'hr.trainingSub', detail: false,
    perm: { read: 'training.read', create: 'training.create', update: 'training.update' },
    title: (r) => P.t('trn.' + r.topic) + ' — ' + empName(r.employeeId), rowClass: (r) => (['EXPIRED', 'FAILED'].includes(trainingState(r)) ? 'row-bad' : trainingState(r) === 'EXPIRING' ? 'row-warn' : ''),
    columns: ['employeeId', 'topic', 'completedDate', 'validTo', 'score', 'result', { key: 'validity', label: () => P.t('f.validity'), render: validityCell, value: trainingState }, editCol('trainingRecord', 'training.update')],
    fields: [
      { name: 'employeeId', type: 'ref', collection: 'employees', required: true }, { name: 'topic', type: 'select', options: TOPICS, optPrefix: 'trn.', required: true, render: (r) => P.t('trn.' + r.topic) },
      { name: 'completedDate', type: 'date', required: true, default: () => P.today() }, { name: 'validTo', type: 'date', default: () => P.days(365) }, { name: 'trainer' },
      { name: 'score', type: 'number', min: 0, max: 100 }, { name: 'result', type: 'select', options: ['PASSED', 'FAILED'], required: true, default: 'PASSED', badge: true },
    ],
    listTop: (rows) => { const n = rows.filter((r) => trainingState(r) === 'EXPIRED').length, m = rows.filter((r) => trainingState(r) === 'EXPIRING').length; return n || m ? UI.note(P.t('hr.trainingExpired', { n, m }), n ? 'bad' : 'warn') : null; },
  });

  // ---- payroll ------------------------------------------------------------
  const EXPENSE = { dep_sales: '641', dep_care: '641', dep_wh: '641', dep_prod: '622', dep_qc: '627', dep_qa: '627' };
  const config = () => P.all('payrollConfig')[0] || { overtimeMultiplier: 1.5, insurance: [], allowances: [], deductions: [] };
  const TOTALS = ['gross', 'insurance', 'employerInsurance', 'otherDeductions', 'net'];
  function payLine(emp, contract, standard, recs, c) {
    const paid = recs.length ? Math.min(standard, recs.filter((a) => PAID.includes(a.status)).length) : standard, overtimeHours = P.sum(recs, 'overtimeHours');
    const basePay = r0((contract.salary * paid) / standard), overtimePay = r0((contract.salary / standard / 8) * overtimeHours * (c.overtimeMultiplier || 1));
    const allowances = r0(P.sum(c.allowances, (a) => (a.basis === 'DAY' ? a.amount * paid : a.amount))), gross = basePay + overtimePay + allowances;
    const insurance = r0(P.sum(c.insurance, (x) => (contract.salary * (x.employeePct || 0)) / 100)), employerInsurance = r0(P.sum(c.insurance, (x) => (contract.salary * (x.employerPct || 0)) / 100));
    const otherDeductions = r0(P.sum(c.deductions, (d) => ((gross - insurance) * (d.pct || 0)) / 100));
    return { employeeId: emp.id, departmentId: emp.departmentId, baseSalary: contract.salary, standardDays: standard, paidDays: paid, overtimeHours, basePay, overtimePay, allowances, gross, insurance, employerInsurance, otherDeductions, net: gross - insurance - otherDeductions, noAttendance: !recs.length };
  }
  function calculate(run) {
    const days = monthDays(run.period), first = days[0], last = days[days.length - 1], standard = workdays(run.period).length || 1, c = config();
    const att = P.groupBy(P.where('attendanceRecords', (a) => a.date.startsWith(run.period)), 'employeeId'), emps = {};
    for (const e of P.where('employees', (x) => x.status !== 'TERMINATED')) emps[e.id] = e;
    const contracts = P.where('employmentContracts', (k) => k.status === 'ACTIVE' && emps[k.employeeId] && k.startDate <= last && (!k.endDate || k.endDate >= first));
    run.lines = contracts.map((k) => payLine(emps[k.employeeId], k, standard, att[k.employeeId] || [], c));
    for (const key of TOTALS) run[key] = P.sum(run.lines, key);
    Object.assign(run, { configSnapshot: JSON.parse(JSON.stringify(c)), calculatedBy: P.session.userId, calculatedAt: P.now() });
  }
  P.hr.createRun = (period) => {
    P.requireCan('payroll.calculate');
    return P.find('payrollRuns', (r) => r.period === period && r.status !== 'CANCELLED') || P.insert('payrollRuns', { no: P.nextNo('BL'), period, currency: 'VND', status: 'DRAFT', lines: [], gross: 0, insurance: 0, employerInsurance: 0, otherDeductions: 0, net: 0, statusHistory: [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create', reason: null }] });
  };
  P.hr.postAccrual = (run) => {
    const by = P.groupBy(run.lines, 'departmentId'), end = monthDays(run.period).pop(), taxAccount = P.svc.fin.account('3335') ? '3335' : '338';
    const debits = Object.keys(by).map((dep) => ({ account: EXPENSE[dep] || '642', debit: P.sum(by[dep], (l) => l.gross + l.employerInsurance), costCenter: dep }));
    return P.svc.fin.post({ sourceType: 'payrollRun', sourceId: run.id, purpose: 'ACCRUAL', date: end > P.today() ? P.today() : end, description: P.t('pay.accrualDesc', { period: run.period }),
      lines: debits.concat([{ account: '334', credit: run.net }, { account: '338', credit: run.insurance + run.employerInsurance }, { account: taxAccount, credit: run.otherDeductions }]) });
  };
  P.hr.postPayment = (run) => P.svc.fin.post({ sourceType: 'payrollRun', sourceId: run.id, purpose: 'PAYMENT', description: P.t('pay.paymentDesc', { period: run.period }), lines: [{ account: '334', debit: run.net }, { account: '112', credit: run.net }] });
  const runJournals = (r) => P.where('journalEntries', (j) => j.sourceType === 'payrollRun' && j.sourceId === r.id);
  const newRun = () => UI.formModal({ title: P.t('pay.new'), intro: P.t('pay.sub'), fields: [{ name: 'period', type: 'select', options: () => months().map((m) => ({ value: m, label: m })), required: true }], values: { period: monthCode(-1) },
    onSubmit: (v) => { let run; P.cmd('payroll.create', () => { run = P.hr.createRun(v.period); }); if (run) P.go(P.href('payrollRun', run.id)); } });
  P.entity({
    key: 'payrollRun', collection: 'payrollRuns', path: 'payroll', nav: { section: 'people', order: 6 }, subtitle: 'pay.sub', create: false, edit: false,
    perm: { read: 'payroll.read' }, title: (r) => r.no + ' — ' + r.period, statusField: 'status', states: ['DRAFT', 'CALCULATED', 'APPROVED', 'PAID'],
    columns: ['no', 'period', 'gross', 'insurance', 'otherDeductions', 'net', 'status'],
    fields: [
      { name: 'no' }, { name: 'period' }, { name: 'gross', type: 'money' }, { name: 'insurance', type: 'money' }, { name: 'employerInsurance', type: 'money' }, { name: 'otherDeductions', type: 'money' }, { name: 'net', type: 'money' },
      { name: 'calculatedBy', type: 'user' }, { name: 'approvedBy', type: 'user' }, { name: 'paidBy', type: 'user' }, { name: 'status', type: 'select' },
    ],
    listActions: [{ label: () => '+ ' + P.t('pay.new'), perm: 'payroll.calculate', kind: 'primary', run: newRun }],
    banner: (r) => (r.configSnapshot ? UI.note(P.t('pay.snapshot') + ' ' + P.t(r.configSnapshot.validatedLocally ? 'pay.validated' : 'pay.notValidated'), r.configSnapshot.validatedLocally ? 'info' : 'warn') : null),
    overview: (r) => UI.section(P.t('pay.lines'), UI.table({ key: 'pay:' + r.id, pageSize: 30, rows: r.lines, cols: [
      { key: 'employeeId', label: () => P.tf('employeeId'), render: empCell, text: (l) => empName(l.employeeId) }, { key: 'departmentId', label: () => P.tf('departmentId'), value: (l) => P.labelOf('departments', l.departmentId) },
      { key: 'paidDays', label: () => P.t('hr.paidDays'), align: 'right', render: (l) => [l.paidDays + ' / ' + l.standardDays, l.noAttendance ? h('div', { class: 'hint' }, P.t('pay.noAttendance')) : null] },
      amountCol('basePay', () => P.t('f.basePay')), amountCol('overtimePay', () => P.t('f.overtimePay')), amountCol('allowances', () => P.t('f.allowances')), amountCol('gross', () => P.t('f.gross')),
      amountCol('insurance', () => P.t('f.insurance')), amountCol('otherDeductions', () => P.t('f.otherDeductions')), amountCol('net', () => P.t('f.net')),
    ] })),
    commands: [
      { name: 'calculate', from: ['DRAFT', 'CALCULATED'], to: 'CALCULATED', perm: 'payroll.calculate', primary: true, run: calculate },
      { name: 'approve', from: ['CALCULATED'], to: 'APPROVED', perm: 'payroll.approve', sod: ['calculatedBy'], primary: true, confirm: true, guard: (r) => { if (!r.lines.length) P.fail('PAYROLL_EMPTY'); },
        run: (r) => { P.hr.postAccrual(r); r.approvedBy = P.session.userId; r.approvedAt = P.now(); } },
      { name: 'pay', from: ['APPROVED'], to: 'PAID', perm: 'payroll.pay', sod: ['approvedBy'], primary: true, confirm: true, run: (r) => { P.hr.postPayment(r); r.paidBy = P.session.userId; r.paidAt = P.now(); } },
      { name: 'cancel', from: ['DRAFT', 'CALCULATED'], to: 'CANCELLED', perm: 'payroll.calculate', reason: true, danger: true },
    ],
    tabs: [{ key: 'payrollJournals', show: () => !!P.entities.journalEntry && P.can('finance.read'), count: (r) => runJournals(r).length, render: (r) => UI.section(null, P.rel('journalEntry', runJournals(r), ['no', 'postingDate', 'description', 'total', 'status'])) }],
  });

  const nameCol = { key: 'name', label: () => P.tf('name'), render: (x) => x.code + ' — ' + P.L(x.name) };
  const pctCol = (key) => ({ key, label: () => P.t('f.' + key), align: 'right', render: (x) => P.fmt.num(x[key]) + ' %' });
  const configTable = (key, rows, cols) => UI.table({ key: 'pcfg:' + key, search: false, rows, cols: [nameCol].concat(cols) });
  function editConfig(c) {
    const item = [{ name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }];
    UI.formModal({ title: P.t('pay.editConfig'), intro: P.t('pay.configWarn'), wide: true, values: c, fields: [
      { name: 'overtimeMultiplier', type: 'number', required: true, min: 1 }, { name: 'validatedLocally', type: 'bool', checkLabel: P.t('pay.validated') },
      { name: 'insurance', label: () => P.t('pay.insurance'), type: 'lines', fields: item.concat([{ name: 'employeePct', type: 'number', min: 0 }, { name: 'employerPct', type: 'number', min: 0 }]) },
      { name: 'allowances', label: () => P.t('pay.allowances'), type: 'lines', fields: item.concat([{ name: 'amount', type: 'money', min: 0 }, { name: 'basis', type: 'select', options: ['MONTH', 'DAY'], required: true }]), newLine: () => ({ basis: 'MONTH' }) },
      { name: 'deductions', label: () => P.t('pay.deductions'), type: 'lines', fields: item.concat([{ name: 'pct', type: 'number', min: 0 }]) },
    ], onSubmit: (v) => P.cmd('payroll.configure', () => {
      P.requireCan('payroll.configure');
      const patch = { overtimeMultiplier: v.overtimeMultiplier, validatedLocally: !!v.validatedLocally, insurance: v.insurance, allowances: v.allowances, deductions: v.deductions };
      const row = c.id ? P.update('payrollConfig', c.id, patch) : P.insert('payrollConfig', patch);
      P.audit('PAYROLL_CONFIG_CHANGED', 'payrollConfig', row.id, { validatedLocally: patch.validatedLocally });
      UI.toast(P.t('c.saved'));
    }) });
  }
  P.page({ path: 'payroll-config', perm: 'payroll.configure', nav: { section: 'people', order: 7, label: 'nav.payrollConfig' }, render: () => {
    const c = config();
    return UI.page({ title: P.t('pay.config'), actions: [UI.btn(P.t('pay.editConfig'), () => editConfig(c), 'primary')], body: [
      UI.note(P.t('pay.configWarn'), 'warn'),
      UI.section(null, UI.kv([[P.t('f.overtimeMultiplier'), P.fmt.num(c.overtimeMultiplier)], [P.t('f.validatedLocally'), UI.badge(c.validatedLocally ? 'OK' : 'PENDING', P.t(c.validatedLocally ? 'pay.validated' : 'pay.notValidated'), c.validatedLocally ? 'good' : 'warn')]])),
      UI.section(P.t('pay.insurance'), configTable('ins', c.insurance, [pctCol('employeePct'), pctCol('employerPct')])),
      UI.grid(2, UI.section(P.t('pay.allowances'), configTable('alw', c.allowances, [amountCol('amount', () => P.tf('amount')), { key: 'basis', label: () => P.t('f.basis'), render: (x) => P.ts(x.basis) }])), UI.section(P.t('pay.deductions'), configTable('ded', c.deductions, [pctCol('pct')]))),
    ] });
  } });

  // ---- tabs on the employee page ------------------------------------------
  const own = (r) => r.userId === P.session.userId;
  const addBtn = (key, perm, preset) => (P.can(perm) ? UI.btn('+ ' + P.t('ent.' + key), () => P.createEntity(key, preset, () => P.render()), 'primary') : null);
  const payHistory = (emp) => P.where('payrollRuns', (r) => r.status !== 'CANCELLED').flatMap((run) => run.lines.filter((l) => l.employeeId === emp.id).map((l) => Object.assign({ run }, l)));
  const tabs = P.entities.employee.tabs;
  tabs.push({ key: 'contracts', show: () => P.can('hr.read'), count: (r) => P.where('employmentContracts', (c) => c.employeeId === r.id).length,
    render: (r) => UI.section(null, P.rel('employmentContract', P.where('employmentContracts', (c) => c.employeeId === r.id), ['no', 'type', 'startDate', 'endDate', 'salary', 'status'], { search: false }), [addBtn('employmentContract', 'hr.contract.create', { employeeId: r.id })]) });
  tabs.push({ key: 'attendance', show: (r) => P.can('hr.attendance.read') || own(r), render: sheet });
  tabs.push({ key: 'leave', show: (r) => P.can('hr.read') || own(r), count: (r) => P.where('leaveRequests', (l) => l.employeeId === r.id && l.status === 'PENDING_APPROVAL').length,
    render: (r) => { const b = balanceView(r.id); return [UI.stats(UI.stat(P.t('hr.entitled'), b.entitled), UI.stat(P.t('hr.used'), b.used), UI.stat(P.t('hr.leaveBalance'), b.entitled - b.used, null, b.entitled - b.used <= 2 ? 'warn' : 'info')),
      UI.section(null, P.rel('leaveRequest', P.where('leaveRequests', (l) => l.employeeId === r.id), ['no', 'type', 'startDate', 'endDate', 'days', 'status'], { search: false }), [own(r) && P.can('hr.leave.create') ? UI.btn('+ ' + P.t('hr.newLeave'), () => P.createEntity('leaveRequest'), 'primary') : null])]; } });
  tabs.push({ key: 'training', show: () => P.can('training.read'), count: (r) => P.where('trainingRecords', (t) => t.employeeId === r.id).length,
    render: (r) => UI.section(null, P.rel('trainingRecord', P.where('trainingRecords', (t) => t.employeeId === r.id), ['topic', 'completedDate', 'validTo', 'score', 'result', P.entities.trainingRecord.columns[6]], { search: false }), [addBtn('trainingRecord', 'training.create', { employeeId: r.id })]) });
  tabs.push({ key: 'payrollHistory', show: () => P.can('payroll.read'), render: (r) => UI.section(null, UI.table({ key: 'payh:' + r.id, search: false, rows: payHistory(r), cols: [
    { key: 'period', label: () => P.t('f.period'), render: (l) => UI.link(l.run.period, P.href('payrollRun', l.run.id)) }, { key: 'paidDays', label: () => P.t('hr.paidDays'), align: 'right', render: (l) => l.paidDays + ' / ' + l.standardDays },
    amountCol('gross', () => P.t('f.gross')), amountCol('insurance', () => P.t('f.insurance')), amountCol('otherDeductions', () => P.t('f.otherDeductions')), amountCol('net', () => P.t('f.net')), { key: 'status', label: () => P.tf('status'), render: (l) => UI.badge(l.run.status) },
  ] })) });
})(window.P);
