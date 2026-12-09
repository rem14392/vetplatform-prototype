// An Khang Vet (t1) rows for portal screens that otherwise open empty.
(function (P) {
  const PACK = { pack: 'gaps-1' };
  const D = P.days, ago = (n) => new Date(Date.now() - n * 864e5).toISOString();
  const r0 = (n) => Math.round(Number(n) || 0);
  const t1 = (rows) => (rows || []).filter((r) => (r.tenantId || 't1') === 't1');
  const hist = (...steps) => steps.map(([status, daysAgo, by, cmd]) => ({ status, at: ago(daysAgo), by, cmd }));
  const ym = (date) => date.slice(2, 4) + date.slice(5, 7);
  const docNo = (prefix, date, n) => prefix + '-' + ym(date) + '-' + String(n).padStart(4, '0');

  const periodId = (date) => (t1(P.db.accountingPeriods).find((p) => p.startDate <= date && date <= p.endDate) || {}).id || null;
  const journal = (id, n, date, source, description, lines) => {
    const clean = lines.filter((l) => l.debit || l.credit).map((l) => ({ account: l.account, debit: l.debit || 0, credit: l.credit || 0, costCenter: l.costCenter || null, partnerId: l.partnerId || null, memo: null }));
    return { id, no: docNo('JE', date, n), legalEntityId: 'le1', periodId: periodId(date), postingDate: date, sourceType: source[0], sourceId: source[1], purpose: source[2] || 'MAIN', description, currency: 'VND', total: P.sum(clean, 'debit'), status: 'POSTED', postedAt: ago(0), postedBy: 'system', createdBy: 'system', lines: clean };
  };

  // ---- departure of Trương Văn Khoa, whose dealers are already under retention monitoring
  const OFF = 'off_khoa', HO = 'ho_khoa';
  P.store.seed('offboardingCases', () => [{
    id: OFF, no: 'TV-2610-0041', userId: 'u_khoa', personType: 'EMPLOYEE', reason: 'RESIGNATION', mode: 'PLANNED_MODE', effectiveDate: D(-38), agreementId: null,
    note: 'Nghỉ việc để chuyển về quê; bàn giao đầy đủ trước ngày hiệu lực.', accountableManagerId: 'u_am', handoverCaseId: HO, status: 'COMPLETED',
    snapshot: { takenAt: ago(50), dealers: 2, strategic: 0, noBackup: 2, orders: 1, commitments: 1, tasks: 3 },
    settlement: ['commission', 'payroll', 'expenses', 'assets', 'collections'].map((key) => ({ key, done: true })),
    revokedAt: ago(38), completedAt: ago(30),
    statusHistory: hist(['INITIATED', 50, 'u_hr', 'create'], ['ACCESS_RESTRICTED', 45, 'u_hr', 'restrict'], ['ACCESS_REVOKED', 38, 'u_hr', 'revoke'], ['SETTLEMENT', 36, 'u_hr', 'settle'], ['COMPLETED', 30, 'u_hr', 'complete']),
  }], PACK);
  P.store.seed('handoverCases', () => [{
    id: HO, no: 'BG-2610-0098', offboardingCaseId: OFF, departingUserId: 'u_khoa', accountableManagerId: 'u_am', reason: 'RESIGNATION', effectiveDate: D(-38), status: 'COMPLETED', completedAt: ago(35),
    statusHistory: hist(['INITIATED', 50, 'u_hr', 'create'], ['RISK_ASSESSMENT', 49, 'u_am', 'assessRisk'], ['SUCCESSOR_ASSIGNMENT', 48, 'u_am', 'assignSuccessors'], ['KNOWLEDGE_TRANSFER', 47, 'u_am', 'transfer'],
      ['DEALER_COMMUNICATION', 42, 'u_am', 'communicate'], ['PENDING_APPROVAL', 37, 'u_am', 'submit'], ['COMPLETED', 35, 'u_sd', 'complete']),
  }], PACK);
  const CHECK = ['profile', 'contacts', 'history', 'agreements', 'pricing', 'orders', 'payments', 'commitments', 'complaints', 'followUp'];
  const handed = (id, dealerAccountId, riskLevel, revenueAtRisk) => ({ id, handoverCaseId: HO, dealerAccountId, assignmentId: null, previousAssigneeId: 'u_khoa', role: 'PRIMARY', riskLevel, revenueAtRisk, successorUserId: 'u_s2', temporary: false,
    status: 'COMPLETED', accepted: true, acceptedAt: ago(39), reviewedBy: 'u_am', completedAt: ago(36), exception: null, checklist: CHECK.map((key) => ({ key, done: true })) });
  P.store.seed('handoverDealers', () => [handed('hd_khoa_d10', 'd10', 'CRITICAL', 23e6), handed('hd_khoa_d9', 'd9', 'MEDIUM', 11e6)], PACK);

  // ---- procurement returns
  P.store.seed('supplierReturns', () => [
    { id: 'ret_g1', no: 'TH-2611-0007', lotId: 'lm_lact_r', productId: 'm_lact', qty: 600, returnReason: 'Lô lactose không đạt độ ẩm khi kiểm nghiệm đầu vào (6,1% > 5%).', supplierId: 's3', creditNoteNo: null, createdBy: 'u_proc', status: 'DRAFT',
      statusHistory: hist(['DRAFT', 6, 'u_proc', 'create']) },
    { id: 'ret_g2', no: 'TH-2611-0003', lotId: 'lm_lact_r', productId: 'm_lact', qty: 50, returnReason: 'Bao bì rách khi nhận hàng — nhà cung cấp đã đồng ý bù hàng thay vì nhận lại.', supplierId: 's3', creditNoteNo: null, createdBy: 'u_proc', status: 'CANCELLED',
      statusHistory: hist(['DRAFT', 18, 'u_proc', 'create'], ['CANCELLED', 16, 'u_procm', 'cancel']) },
  ], PACK);

  // ---- payables: bills, payments and the ledger lines behind them, so AP aging agrees with account 331
  const BILLS = [
    { id: 'bill_g1', supplierBillNo: 'ZM-INV-87950', supplierId: 's2', purchaseOrderId: null, goodsReceiptId: null, date: D(-20), dueDate: D(10), subtotal: 214e6, tax: 10.7e6, paid: 150e6, n: 1 },
    { id: 'bill_g2', supplierBillNo: 'TP-0004512', supplierId: 's4', purchaseOrderId: null, goodsReceiptId: null, date: D(-38), dueDate: D(-8), subtotal: 42e6, tax: 4.2e6, paid: 0, n: 2 },
    { id: 'bill_g3', supplierBillNo: 'TDMN-2611-077', supplierId: 's3', purchaseOrderId: null, goodsReceiptId: null, date: D(-34), dueDate: D(-4), subtotal: 80e6, tax: 4e6, paid: 84e6, n: 3 },
  ].map((b) => Object.assign(b, { no: docNo('HDM', b.date, b.n), total: b.subtotal + b.tax, currency: 'VND', matchStatus: 'MATCHED', status: b.paid >= b.subtotal + b.tax ? 'PAID' : b.paid ? 'PARTIALLY_PAID' : 'POSTED', createdBy: 'u_acc' }));
  const PAYS = [
    { id: 'pay_g1', billId: 'bill_g1', supplierId: 's2', amount: 150e6, method: 'BANK', date: D(-6), n: 1 },
    { id: 'pay_g3', billId: 'bill_g3', supplierId: 's3', amount: 84e6, method: 'BANK', date: D(-5), n: 2 },
  ].map((p) => Object.assign(p, { no: docNo('PC', p.date, p.n), status: 'POSTED', createdBy: 'u_fin' }));
  P.store.seed('supplierBills', () => BILLS.map(({ n, ...b }) => b), PACK);
  P.store.seed('supplierPayments', () => PAYS.map(({ n, ...p }) => p), PACK);
  P.store.seed('paymentRequests', () => [
    { id: 'dnc_g1', no: docNo('DNC', D(-7), 1), billId: 'bill_g1', supplierId: 's2', amount: 150e6, currency: 'VND', method: 'BANK', date: D(-6), status: 'PAID', requestedBy: 'u_acc', approvedBy: 'u_fin', paymentId: 'pay_g1', paidAt: ago(6),
      statusHistory: hist(['PENDING_APPROVAL', 7, 'u_acc', 'create'], ['PAID', 6, 'u_fin', 'approve']) },
    { id: 'dnc_g3', no: docNo('DNC', D(-6), 2), billId: 'bill_g3', supplierId: 's3', amount: 84e6, currency: 'VND', method: 'BANK', date: D(-5), status: 'PAID', requestedBy: 'u_acc', approvedBy: 'u_fin', paymentId: 'pay_g3', paidAt: ago(5),
      statusHistory: hist(['PENDING_APPROVAL', 6, 'u_acc', 'create'], ['PAID', 5, 'u_fin', 'approve']) },
    { id: 'dnc_g2', no: docNo('DNC', D(-1), 3), billId: 'bill_g2', supplierId: 's4', amount: 46.2e6, currency: 'VND', method: 'BANK', date: P.today(), status: 'PENDING_APPROVAL', requestedBy: 'u_acc',
      statusHistory: hist(['PENDING_APPROVAL', 1, 'u_acc', 'create']) },
  ], PACK);
  P.store.seed('approvalRequests', () => [{ id: 'apr_dnc_g2', no: 'APR-2612-0007', type: 'SUPPLIER_PAYMENT', entityKey: 'paymentRequest', entityId: 'dnc_g2', title: docNo('DNC', D(-1), 3) + ' — Bao Bì Tân Phát (mẫu)',
    amount: 46.2e6, note: null, payload: null, perm: 'payment.approve', status: 'PENDING', requestedBy: 'u_acc', requestedAt: ago(1) }], PACK);
  const billJournal = (b) => journal('je_' + b.id, 500 + b.n, b.date, ['supplierBill', b.id], b.no + ' ' + P.labelOf('suppliers', b.supplierId), [{ account: '152', debit: b.subtotal }, { account: '133', debit: b.tax }, { account: '331', credit: b.total, partnerId: b.supplierId }]);
  const payJournal = (p) => journal('je_' + p.id, 520 + p.n, p.date, ['supplierPayment', p.id], p.no, [{ account: '331', debit: p.amount, partnerId: p.supplierId }, { account: '112', credit: p.amount }]);

  // ---- payroll: October paid; November is left for the demo to calculate
  const EXPENSE = { dep_sales: '641', dep_care: '641', dep_wh: '641', dep_prod: '622', dep_qc: '627', dep_qa: '627' };
  const workdays = (code) => { const [y, m] = code.split('-').map(Number); let n = 0; for (let d = 1; d <= new Date(y, m, 0).getDate(); d++) if (![0, 6].includes(new Date(y, m - 1, d).getDay())) n++; return n; };
  function payLine(emp, contract, standard, c) {
    const basePay = contract.salary, allowances = r0(P.sum(c.allowances, (a) => (a.basis === 'DAY' ? a.amount * standard : a.amount))), gross = basePay + allowances;
    const insurance = r0(P.sum(c.insurance, (x) => (contract.salary * (x.employeePct || 0)) / 100)), employerInsurance = r0(P.sum(c.insurance, (x) => (contract.salary * (x.employerPct || 0)) / 100));
    const otherDeductions = r0(P.sum(c.deductions, (d) => ((gross - insurance) * (d.pct || 0)) / 100));
    return { employeeId: emp.id, departmentId: emp.departmentId, baseSalary: contract.salary, standardDays: standard, paidDays: standard, overtimeHours: 0, basePay, overtimePay: 0, allowances, gross, insurance, employerInsurance, otherDeductions, net: gross - insurance - otherDeductions, noAttendance: true };
  }
  const RUNS = [['pay_g10', '2026-10', 'PAID', [42, 40, 36]]];
  const runRow = ([id, period, status, steps]) => ({ id, no: 'BL-' + period.slice(2, 4) + period.slice(5, 7) + '-0001', period, currency: 'VND', status, lines: [], gross: 0, insurance: 0, employerInsurance: 0, otherDeductions: 0, net: 0,
    calculatedBy: 'u_hr', calculatedAt: ago(steps[0]), approvedBy: 'u_fin', paidBy: status === 'PAID' ? 'u_fin' : null,
    statusHistory: hist(['DRAFT', steps[0] + 1, 'u_hr', 'create'], ['CALCULATED', steps[0], 'u_hr', 'calculate'], ['APPROVED', steps[1], 'u_fin', 'approve']).concat(status === 'PAID' ? hist(['PAID', steps[2], 'u_fin', 'pay']) : []) });
  P.store.seed('payrollRuns', () => RUNS.map(runRow), PACK);
  // contracts are seeded after payroll runs, so the lines are filled once everything is loaded
  function fillRun(run) {
    const mine = (r) => (r.tenantId || 't1') === run.tenantId, c = (P.db.payrollConfig || []).filter(mine)[0] || { insurance: [], allowances: [], deductions: [] }, standard = workdays(run.period), emps = {};
    for (const e of (P.db.employees || []).filter(mine)) emps[e.id] = e;
    run.lines = (P.db.employmentContracts || []).filter((k) => mine(k) && k.status === 'ACTIVE' && emps[k.employeeId]).map((k) => payLine(emps[k.employeeId], k, standard, c));
    for (const key of ['gross', 'insurance', 'employerInsurance', 'otherDeductions', 'net']) run[key] = P.sum(run.lines, key);
    run.configSnapshot = JSON.parse(JSON.stringify(c));
  }
  const openDate = (date) => { const open = t1(P.db.accountingPeriods).filter((p) => p.status === 'OPEN').map((p) => p.startDate).sort()[0]; return open && date < open ? open : date; };
  const lastDay = (period) => { const [y, m] = period.split('-').map(Number); return period + '-' + String(new Date(y, m, 0).getDate()).padStart(2, '0'); };
  function runJournals(run, i) {
    const byDep = P.groupBy(run.lines, 'departmentId'), end = lastDay(run.period);
    const debits = Object.keys(byDep).map((dep) => ({ account: EXPENSE[dep] || '642', debit: P.sum(byDep[dep], (l) => l.gross + l.employerInsurance), costCenter: dep }));
    const out = [journal('je_' + run.id + '_acc', 540 + i * 2, openDate(end), ['payrollRun', run.id, 'ACCRUAL'], 'Trích lương kỳ ' + run.period,
      debits.concat([{ account: '334', credit: run.net }, { account: '338', credit: run.insurance + run.employerInsurance }, { account: '3335', credit: run.otherDeductions }]))];
    if (run.status === 'PAID') out.push(journal('je_' + run.id + '_pay', 541 + i * 2, D(-36), ['payrollRun', run.id, 'PAYMENT'], 'Chi lương kỳ ' + run.period, [{ account: '334', debit: run.net }, { account: '112', credit: run.net }]));
    return out;
  }
  const RUN_ID = /(^|_)pay_g10$/;
  P.store.afterSeed(() => {
    const runs = P.db.payrollRuns || [];
    for (const run of runs.filter((r) => RUN_ID.test(r.id) && !r.lines.length)) fillRun(run);
    if (!P.db.journalEntries) return;
    const have = new Set(P.db.journalEntries.map((j) => j.id));
    const ledger = runs.filter((r) => r.tenantId === 't1' && RUN_ID.test(r.id) && r.lines.length).flatMap(runJournals).filter((j) => !have.has(j.id));
    for (const j of ledger) P.db.journalEntries.push(Object.assign(j, { tenantId: 't1', createdAt: ago(0), rev: 1 }));
  });
  P.store.seed('journalEntries', () => BILLS.map(billJournal).concat(PAYS.map(payJournal)), PACK);

  // ---- data exports and support access history
  P.store.seed('dataExports', () => [
    { id: 'exp_g1', name: 'PRICE_LISTS', sensitive: true, masked: true, reason: 'Gửi bảng giá cho kiểm toán nội bộ quý 4.', rows: 4, locale: 'vi', requestedBy: 'u_sd', status: 'APPROVED', decidedBy: 'u_owner', decidedAt: ago(9), decisionReason: null, expiresAt: ago(8), createdAt: ago(9) },
    { id: 'exp_g2', name: 'DEALER_CONTACTS_PII', sensitive: true, masked: false, reason: 'Gửi danh bạ đại lý cho đơn vị in thiệp Tết.', rows: 18, locale: 'vi', requestedBy: 'u_care', status: 'REJECTED', decidedBy: 'u_admin', decidedAt: ago(4), decisionReason: 'Không gửi thông tin cá nhân ra bên ngoài; dùng danh sách đã che.', expiresAt: null, createdAt: ago(5) },
    { id: 'exp_g3', name: 'COMMISSION', sensitive: true, masked: true, reason: 'Đối chiếu hoa hồng tháng 11 với kế toán.', rows: 6, locale: 'vi', requestedBy: 'u_acc', status: 'PENDING_APPROVAL', createdAt: ago(0.2) },
  ], PACK);
  P.store.seed('supportAccessGrants', () => [
    { id: 'sup_g1', no: 'SUP-2611-0002', granteeUserId: 'u_plat', scope: 'DIAGNOSTICS', reason: 'Kiểm tra lỗi đồng bộ đơn hàng từ ứng dụng di động.', hours: 4, grantedBy: 'u_admin', grantedAt: ago(21), expiresAt: ago(20.8), status: 'EXPIRED' },
    { id: 'sup_g2', no: 'SUP-2611-0005', granteeUserId: 'u_plat', scope: 'CONFIGURATION', reason: 'Hỗ trợ cấu hình mẫu hóa đơn điện tử.', hours: 8, grantedBy: 'u_admin', grantedAt: ago(11), expiresAt: ago(10.7), status: 'REVOKED', revokedBy: 'u_admin', revokedAt: ago(10.9), revokeReason: 'Đã xong việc sớm.' },
  ], PACK);

  // ---- notifications, so each main persona's inbox shows recent work
  const N = (id, userId, key, params, link, daysAgo, read) => ({ id, userId, key, params, link, read: !!read, createdAt: ago(daysAgo) });
  P.store.seed('notifications', () => [
    N('ntf_g1', 'u_owner', 'ntf.approvalRequested', { title: 'PR-2611-0002 — Cấp duyệt 1' }, '#/portal/approvals', 1),
    N('ntf_g2', 'u_owner', 'ntf.exportApproval', { dataset: 'COMMISSION' }, '#/portal/exports', 0.2),
    N('ntf_g3', 'u_owner', 'ntf.handoverStarted', { no: 'BG-2610-0098', name: 'Trương Văn Khoa', n: 2 }, '#/portal/handovers', 50, true),
    N('ntf_g4', 'u_sd', 'ntf.handoverStarted', { no: 'BG-2610-0098', name: 'Trương Văn Khoa', n: 2 }, '#/portal/handovers', 50, true),
    N('ntf_g5', 'u_sd', 'ntf.retentionCase', { no: 'RC-2611-0004', dealer: 'Nông Nghiệp Sông Hậu' }, '#/portal/retention-cases/rc1', 14),
    N('ntf_g6', 'u_am', 'ntf.commitmentOverdue', { dealer: 'Chăn Nuôi Thịnh Vượng', text: 'Gửi lại bảng giá chiến lược quý 1' }, '#/portal/commitments', 2),
    N('ntf_g7', 'u_s2', 'ntf.successorAssigned', { dealer: 'Chăn Nuôi Thịnh Vượng' }, '#/portal/handovers', 48, true),
    N('ntf_g8', 'u_fin', 'ntf.approvalRequested', { title: docNo('DNC', D(-1), 3) + ' — Bao Bì Tân Phát (mẫu)' }, '#/portal/approvals', 1),
    N('ntf_g9', 'u_acc', 'ntf.exportApproval', { dataset: 'COMMISSION' }, '#/portal/exports', 0.2, true),
    N('ntf_g10', 'u_hr', 'ntf.approvalApproved', { title: 'BL-2610-0001 — 2026-10' }, '#/portal/payroll', 40, true),
    N('ntf_g11', 'u_procm', 'ntf.poSubmitted', { no: 'PO-2611-0003' }, '#/portal/purchase-orders', 3),
    N('ntf_g12', 'u_qa', 'ntf.lotsReceived', { n: 1, no: 'PN-2611-0001' }, '#/portal/goods-receipts/gr1', 10, true),
  ], PACK);
})(window.P);
