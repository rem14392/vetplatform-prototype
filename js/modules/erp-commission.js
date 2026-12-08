(function (P) {
  const UI = P.ui, h = P.h, svc = P.svc;
  const addNew = (map) => { const fresh = {}; for (const k in map) if (!P.i18n.has(k)) fresh[k] = map[k]; P.i18n.add(fresh); };

  P.i18n.add({
    'ent.commissionPolicy': ['Chính sách hoa hồng', 'Commission policy'], 'ent.commissionPolicy.pl': ['Chính sách hoa hồng', 'Commission policies'],
    'ent.commissionCalculation': ['Bảng tính hoa hồng', 'Commission calculation'], 'ent.commissionCalculation.pl': ['Tính hoa hồng', 'Commission calculations'],
    'cp.sub': ['Chính sách có phiên bản. Phiên bản đã áp dụng không được sửa; muốn thay đổi phải tạo phiên bản mới.', 'Policies are versioned. An applied version is never edited; a change needs a new version.'],
    'cp.tierHint': ['Tỷ lệ của bậc đạt được áp dụng cho toàn bộ doanh số trong kỳ.', 'The rate of the tier reached applies to the whole base of the period.'],
    'cp.agreementRate': ['Lấy tỷ lệ theo hợp đồng cộng tác của từng người', 'Use the rate in each agent’s agreement'],
    'cp.basisNow': ['Căn cứ tính hiện hành', 'Current calculation basis'],
    'cp.type.FIXED_PCT': ['Tỷ lệ cố định', 'Fixed percentage'], 'cp.type.TIERED': ['Bậc thang theo doanh số', 'Tiered by volume'], 'cp.type.PRODUCT_LINE': ['Theo nhóm sản phẩm', 'Product-line specific'], 'cp.type.COLLECTION': ['Theo tiền thu được', 'Collection-based'],
    'cp.basis.ORDER': ['Đơn hàng đã xác nhận', 'Confirmed orders'], 'cp.basis.DELIVERY': ['Hàng đã giao', 'Deliveries'], 'cp.basis.INVOICE': ['Hóa đơn đã ghi sổ', 'Posted invoices'], 'cp.basis.COLLECTION': ['Tiền đã thu', 'Collections'],
    'cc.sub': ['Mỗi bảng tính lưu phiên bản chính sách và chứng từ nguồn nên luôn tính lại được. Người tính không được tự duyệt.', 'Each calculation stores its policy version and source transactions, so it can always be recomputed. The calculator cannot approve it.'],
    'cc.run': ['Chạy tính hoa hồng', 'Run calculation'], 'cc.period': ['Kỳ tính', 'Period'],
    'cc.ran': ['Đã tạo {n} bảng tính, bỏ qua {skipped} bảng đã có trong kỳ', '{n} calculations created, {skipped} already existed for the period'],
    'cc.reproducible': ['Tính lại từ chính sách {policy} và {n} chứng từ nguồn cho đúng kết quả {amount}.', 'Recomputing from policy {policy} and {n} source transactions gives the same {amount}.'],
    'cc.mismatch': ['Tính lại cho kết quả {again}, khác số đã lưu {amount}. Cần kiểm tra chứng từ nguồn.', 'Recomputing gives {again}, not the stored {amount}. Check the source transactions.'],
    'cc.sources': ['Chứng từ nguồn', 'Source transactions'], 'cc.adjustments': ['Điều chỉnh', 'Adjustments'], 'cc.journals': ['Bút toán', 'Journals'],
    'cc.accrual': ['Trích hoa hồng {no} — {name}', 'Commission accrual {no} — {name}'], 'cc.payment': ['Chi hoa hồng {no} — {name}', 'Commission payment {no} — {name}'],
    'cs.title': ['Bảng kê hoa hồng', 'Commission statements'],
    'cs.sub': ['Hoa hồng đã phát sinh vẫn được giữ nguyên sau khi người bán rời doanh nghiệp.', 'Earned commission is kept after the seller leaves the organization.'],
    'cs.person': ['Người hưởng', 'Payee'], 'cs.earned': ['Đã phát sinh', 'Earned'], 'cs.pending': ['Chờ duyệt', 'Awaiting approval'], 'cs.unpaid': ['Đã duyệt, chưa chi', 'Approved, unpaid'], 'cs.paid': ['Đã chi', 'Paid'],
    'cs.left': ['Đã rời doanh nghiệp', 'No longer with the organization'], 'cs.own': ['Bạn chỉ xem được hoa hồng của chính mình.', 'You can see only your own commission.'],
    'tab.sources': ['Chứng từ nguồn', 'Sources'], 'tab.adjustments': ['Điều chỉnh', 'Adjustments'], 'tab.journals': ['Bút toán', 'Journals'],
    'cmd.commissionPolicy.activate': ['Áp dụng', 'Activate'], 'cmd.commissionPolicy.newVersion': ['Tạo phiên bản mới', 'Create new version'],
    'cmd.commissionCalculation.adjust': ['Điều chỉnh', 'Adjust'], 'cmd.commissionCalculation.approve': ['Duyệt và trích hoa hồng', 'Approve and accrue'], 'cmd.commissionCalculation.release': ['Chuyển chờ chi', 'Release for payment'],
    'cmd.commissionCalculation.pay': ['Chi hoa hồng', 'Pay commission'], 'cmd.commissionCalculation.reverse': ['Hủy bảng tính', 'Reverse'],
    'err.COMMISSION_NOT_POSITIVE': ['Số hoa hồng phải lớn hơn 0 mới được duyệt', 'The commission amount must be above 0 to be approved'],
    'err.POLICY_INCOMPLETE': ['Chính sách chưa khai báo đủ tỷ lệ', 'The policy has no complete rate definition'],
    'err.NO_ACTIVE_POLICY': ['Chưa có chính sách hoa hồng đang áp dụng', 'No commission policy is active'],
    'ntf.commissionApproved': ['Hoa hồng kỳ {period} của bạn đã được duyệt: {amount}', 'Your commission for {period} was approved: {amount}'],
  });
  addNew({
    'st.FIXED_PCT': ['Tỷ lệ cố định', 'Fixed percentage'], 'st.TIERED': ['Bậc thang theo doanh số', 'Tiered by volume'], 'st.PRODUCT_LINE': ['Theo nhóm sản phẩm', 'Product-line specific'], 'st.COLLECTION': ['Theo tiền thu được', 'Collection-based'],
    'st.SUPERSEDED': ['Đã thay thế', 'Superseded'], 'st.REVERSED': ['Đã đảo', 'Reversed'], 'st.BANK': ['Chuyển khoản', 'Bank transfer'], 'st.CASH': ['Tiền mặt', 'Cash'],
    'f.version': ['Phiên bản', 'Version'], 'f.appliesTo': ['Áp dụng cho', 'Applies to'], 'f.ratePct': ['Tỷ lệ %', 'Rate %'], 'f.tiers': ['Bậc doanh số', 'Tiers'], 'f.from': ['Doanh số từ', 'Base from'],
    'f.lineRates': ['Tỷ lệ theo nhóm sản phẩm', 'Rates by product line'], 'f.productLineId': ['Nhóm sản phẩm', 'Product line'], 'f.useAgreementRate': ['Tỷ lệ theo hợp đồng', 'Agreement rate'],
    'f.period': ['Kỳ', 'Period'], 'f.policy': ['Chính sách', 'Policy'], 'f.basis': ['Căn cứ tính', 'Basis'], 'f.baseAmount': ['Doanh số tính hoa hồng', 'Commission base'], 'f.computedAmount': ['Hoa hồng theo chính sách', 'Computed commission'],
    'f.calculatedBy': ['Người tính', 'Calculated by'], 'f.paidBy': ['Người chi', 'Paid by'], 'f.method': ['Hình thức', 'Method'], 'f.policyType': ['Kiểu chính sách', 'Policy type'],
    'f.salesUserId': ['Người bán', 'Salesperson'], 'f.debit': ['Nợ', 'Debit'], 'f.credit': ['Có', 'Credit'], 'f.account': ['Tài khoản', 'Account'],
  });
  P.roles.grant('SALES_DIRECTOR', ['commission.read_own']);
  P.roles.grant('ACCOUNTANT', ['commission.read_own']);

  const money = (n) => P.fmt.money(n);
  const table = (key, rows, cols) => UI.table({ key, rows, cols, search: false, pageSize: 50 });
  const col = (key, label, render, align) => ({ key, label, render, align });
  const monthCode = (offset) => { const d = new Date(); const m = new Date(d.getFullYear(), d.getMonth() + (offset || 0), 1); return m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0'); };
  const inMonth = (date, month) => (date || '').slice(0, 7) === month;
  const order = (id) => P.get('salesOrders', id) || { lines: [] };
  const lineOf = (productId) => (P.get('products', productId) || {}).productLineId || null;
  const net = (l) => l.qty * l.price * (1 - (l.discountPct || 0) / 100);
  const personType = (userId) => ((P.membership(userId) || {}).type === 'AGENT' ? 'AGENT' : 'EMPLOYEE');
  const agreementRate = (userId) => { const a = P.where('agentAgreements', (x) => x.agentUserId === userId).sort((x, y) => P.collate(y.effectiveFrom, x.effectiveFrom))[0]; return a ? a.commissionPct : null; };
  const policyLabel = (c) => c.policyCode + ' v' + c.policyVersion;

  // ---- source transactions, normalised to { id, no, date, userId, amount, parts:[{productLineId, amount}] }
  const pricedParts = (lines, so) => lines.map((l) => { const sold = so.lines.find((x) => x.productId === l.productId) || { price: 0 }; return { productLineId: lineOf(l.productId), amount: net({ qty: l.qty, price: l.price == null ? sold.price : l.price, discountPct: l.discountPct == null ? sold.discountPct : l.discountPct }) }; });
  const shape = (row, date, so, parts) => ({ id: row.id, no: row.no, date, userId: so.salesUserId, dealerAccountId: so.dealerAccountId, parts, amount: Math.round(P.sum(parts, 'amount')) });
  function receiptParts(rc) {
    const inv = P.get('customerInvoices', rc.invoiceId) || { lines: [], total: 0 };
    const share = inv.total ? rc.amount / inv.total : 0;
    return pricedParts(inv.lines, order(inv.salesOrderId)).map((p) => ({ productLineId: p.productLineId, amount: p.amount * share }));
  }
  const SOURCES = {
    ORDER: { collection: 'salesOrders', entity: 'salesOrder', match: (o, m) => !['DRAFT', 'PENDING_APPROVAL', 'CANCELLED'].includes(o.status) && inMonth(o.orderDate, m), norm: (o) => shape(o, o.orderDate, o, pricedParts(o.lines, o)) },
    DELIVERY: { collection: 'deliveries', entity: 'delivery', match: (d, m) => d.status === 'DELIVERED' && inMonth(d.deliveredAt, m), norm: (d) => shape(d, d.deliveredAt, order(d.salesOrderId), pricedParts(d.lines, order(d.salesOrderId))) },
    INVOICE: { collection: 'customerInvoices', entity: 'customerInvoice', match: (i, m) => i.status !== 'CANCELLED' && inMonth(i.date, m), norm: (i) => shape(i, i.date, order(i.salesOrderId), pricedParts(i.lines, order(i.salesOrderId))) },
    COLLECTION: { collection: 'receipts', entity: 'receipt', match: (r, m) => r.status === 'POSTED' && inMonth(r.date, m), norm: (r) => shape(r, r.date, order((P.get('customerInvoices', r.invoiceId) || {}).salesOrderId), receiptParts(r)) },
  };
  const basisOf = (policy) => (policy.type === 'COLLECTION' ? 'COLLECTION' : P.setting('commissionBasis', 'INVOICE'));
  const sourcesIn = (basis, month) => P.where(SOURCES[basis].collection, (x) => SOURCES[basis].match(x, month)).map(SOURCES[basis].norm).filter((s) => s.userId);
  const sourcesById = (basis, ids) => ids.map((id) => P.get(SOURCES[basis].collection, id)).filter(Boolean).map(SOURCES[basis].norm);

  function rateFor(policy, base, agentRate) {
    if (policy.type === 'TIERED') { const tier = (policy.tiers || []).filter((t) => base >= (t.from || 0)).sort((a, b) => b.from - a.from)[0]; return tier ? tier.ratePct : 0; }
    if (policy.useAgreementRate && agentRate != null) return agentRate;
    return policy.ratePct || 0;
  }
  // pure function of the stored policy version, the source transactions and the agreement rate snapshot
  function compute(policy, sources, agentRate) {
    const base = P.sum(sources, 'amount');
    if (policy.type === 'PRODUCT_LINE') {
      const rates = (policy.lineRates || []).reduce((m, x) => { m[x.productLineId] = x.ratePct; return m; }, {});
      const amount = Math.round(P.sum(sources.flatMap((s) => s.parts), (p) => (p.amount * (rates[p.productLineId] == null ? policy.ratePct || 0 : rates[p.productLineId])) / 100));
      return { base, ratePct: base ? Math.round((amount / base) * 10000) / 100 : 0, amount };
    }
    const ratePct = rateFor(policy, base, agentRate);
    return { base, ratePct, amount: Math.round((base * ratePct) / 100) };
  }
  const recompute = (c) => { const policy = P.get('commissionPolicies', c.policyId); return policy ? compute(policy, sourcesById(c.basis, c.sourceIds), c.agreementRate).amount : null; };
  const existing = (period, userId) => P.find('commissionCalculations', (c) => c.period === period && c.userId === userId && c.status !== 'REVERSED');

  function calculateFor(policy, period, userId, sources) {
    if (existing(period, userId)) return null;
    const agentRate = policy.appliesTo === 'AGENT' ? agreementRate(userId) : null;
    const r = compute(policy, sources, agentRate);
    const row = P.insert('commissionCalculations', {
      no: P.nextNo('HH'), period, userId, personType: policy.appliesTo, policyId: policy.id, policyCode: policy.code, policyVersion: policy.version, policyType: policy.type, basis: basisOf(policy),
      sourceIds: sources.map((s) => s.id), agreementRate: agentRate, baseAmount: r.base, ratePct: r.ratePct, computedAmount: r.amount, adjustments: [], amount: r.amount, currency: P.tenant().currency || 'VND',
      status: 'CALCULATED', calculatedBy: P.session.userId, calculatedAt: P.now(), statusHistory: [{ status: 'CALCULATED', at: P.now(), by: P.session.userId, cmd: 'create' }],
    });
    P.audit('COMMISSION.CALCULATE', 'commissionCalculation', row.id, { period, policy: policyLabel(row), sources: row.sourceIds.length });
    return row;
  }
  function runPolicy(policy, period) {
    const mine = sourcesIn(basisOf(policy), period).filter((s) => personType(s.userId) === policy.appliesTo);
    const byUser = P.groupBy(mine, 'userId');
    return Object.keys(byUser).map((userId) => calculateFor(policy, period, userId, byUser[userId]));
  }
  // idempotent per period and person: an existing, non-reversed calculation is never recreated
  function run(period) {
    P.requireCan('commission.calculate');
    const policies = P.where('commissionPolicies', (p) => p.status === 'ACTIVE');
    if (!policies.length) P.fail('NO_ACTIVE_POLICY');
    const results = policies.flatMap((p) => runPolicy(p, period));
    return { created: results.filter(Boolean), skipped: results.filter((x) => !x).length };
  }
  svc.commission = { run, recompute, compute };

  // ---- policies -----------------------------------------------------------
  const complete = (p) => (p.type === 'TIERED' ? (p.tiers || []).length > 0 : p.type === 'PRODUCT_LINE' ? (p.lineRates || []).length > 0 || p.ratePct != null : p.ratePct != null || !!p.useAgreementRate);
  P.entity({
    key: 'commissionPolicy', collection: 'commissionPolicies', path: 'commission-policies', nav: { section: 'fin', order: 60 }, subtitle: 'cp.sub',
    perm: { read: 'commission.read', create: 'commission.manage', update: 'commission.manage' },
    title: (r) => r.code + ' v' + r.version, sub: (r) => P.L(r.name), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'ACTIVE', 'SUPERSEDED'], editable: (r) => r.status === 'DRAFT',
    columns: ['code', 'name', 'version', 'type', 'appliesTo', 'ratePct', 'effectiveFrom', 'status'],
    fields: [
      { name: 'code', required: true, noEdit: true }, { name: 'name', type: 'i18n', required: true }, { name: 'version', type: 'number', auto: true },
      { name: 'type', type: 'select', options: ['FIXED_PCT', 'TIERED', 'PRODUCT_LINE', 'COLLECTION'], optPrefix: 'cp.type.', required: true, default: 'FIXED_PCT' },
      { name: 'appliesTo', type: 'select', options: ['EMPLOYEE', 'AGENT'], required: true, default: 'EMPLOYEE' },
      { name: 'ratePct', type: 'number', min: 0, show: (v) => v.type !== 'TIERED' },
      { name: 'useAgreementRate', type: 'bool', checkLabel: '', hint: () => P.t('cp.agreementRate'), show: (v) => v.appliesTo === 'AGENT' && v.type !== 'TIERED' },
      { name: 'effectiveFrom', type: 'date', required: true, default: () => P.today() }, { name: 'effectiveTo', type: 'date', auto: true }, { name: 'note', type: 'textarea' },
      { name: 'tiers', type: 'lines', show: (v) => v.type === 'TIERED', fields: [{ name: 'from', type: 'money', required: true }, { name: 'ratePct', type: 'number', required: true }], newLine: () => ({ from: 0, ratePct: 1 }), footer: () => P.t('cp.tierHint') },
      { name: 'lineRates', type: 'lines', show: (v) => v.type === 'PRODUCT_LINE', fields: [{ name: 'productLineId', type: 'ref', collection: 'productLines', required: true }, { name: 'ratePct', type: 'number', required: true }] },
      { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { if (P.find('commissionPolicies', (p) => p.code === v.code)) P.fail('DUPLICATE', { what: v.code }); v.version = 1; },
    extraKv: (r) => [[P.t('cp.basisNow'), P.t('cp.basis.' + basisOf(r))]],
    commands: [
      { name: 'activate', from: ['DRAFT'], to: 'ACTIVE', perm: 'commission.manage', primary: true, confirm: true, guard: (r) => { if (!complete(r)) P.fail('POLICY_INCOMPLETE'); },
        run: (r) => { for (const old of P.where('commissionPolicies', (p) => p.status === 'ACTIVE' && p.appliesTo === r.appliesTo && p.id !== r.id)) P.setStatus('commissionPolicies', old.id, 'SUPERSEDED', 'activate').effectiveTo = P.today(); } },
      { name: 'newVersion', from: ['ACTIVE', 'SUPERSEDED'], perm: 'commission.manage', confirm: true,
        run: (r) => {
          const version = Math.max(...P.where('commissionPolicies', (p) => p.code === r.code).map((p) => p.version)) + 1;
          const copy = P.insert('commissionPolicies', { code: r.code, name: r.name, version, type: r.type, appliesTo: r.appliesTo, ratePct: r.ratePct, useAgreementRate: !!r.useAgreementRate, tiers: (r.tiers || []).map((t) => Object.assign({}, t)), lineRates: (r.lineRates || []).map((t) => Object.assign({}, t)), effectiveFrom: P.today(), supersedesId: r.id, status: 'DRAFT', statusHistory: [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create' }] });
          P.go(P.href('commissionPolicy', copy.id));
        } },
    ],
  });

  // ---- calculations -------------------------------------------------------
  const canSeeCalc = (r) => P.can('commission.read') || r.userId === P.session.userId;
  const journalsOf = (r) => P.where('journalEntries', (j) => j.sourceType === 'commissionCalculation' && j.sourceId === r.id);
  const total = (r) => r.computedAmount + P.sum(r.adjustments || [], 'amount');
  const postPair = (r, purpose, debit, credit, date, text) => svc.fin.post({ sourceType: 'commissionCalculation', sourceId: r.id, purpose, date, description: P.t(text, { no: r.no, name: P.userName(r.userId) }, P.tenant().defaultLocale || 'vi'), lines: [{ account: debit, debit: r.amount, partnerId: r.userId }, { account: credit, credit: r.amount, partnerId: r.userId }] });
  function reverseCalc(r, i) {
    const accrual = journalsOf(r).find((j) => j.purpose === 'ACCRUAL' && j.status === 'POSTED');
    if (accrual) svc.fin.reverse(accrual.id, i.reason);
  }
  function sourcesTab(r) {
    const src = SOURCES[r.basis];
    return UI.section(P.t('cp.basis.' + r.basis), table('ccsrc:' + r.id, sourcesById(r.basis, r.sourceIds), [
      col('no', () => P.tf('no'), (s) => P.linkTo(src.entity, s.id, s.no) || s.no), col('date', () => P.tf('date'), (s) => P.fmt.date(s.date)),
      col('dealer', () => P.tf('dealerAccountId'), (s) => P.labelOf('dealerAccounts', s.dealerAccountId)), col('amount', () => P.tf('baseAmount'), (s) => money(s.amount), 'right'),
    ]));
  }
  const adjustmentsTab = (r) => UI.section(null, table('ccadj:' + r.id, r.adjustments || [], [
    col('at', () => P.tf('date'), (a) => P.fmt.datetime(a.at)), col('by', () => P.tf('performedBy'), (a) => P.userName(a.by)), col('reason', () => P.tf('reason'), (a) => a.reason), col('amount', () => P.tf('amount'), (a) => money(a.amount), 'right'),
  ]));
  const journalsTab = (r) => UI.section(null, table('ccje:' + r.id, journalsOf(r).flatMap((j) => j.lines.map((l) => Object.assign({ entry: j }, l))), [
    col('no', () => P.tf('no'), (l) => P.linkTo('journalEntry', l.entry.id, l.entry.no) || l.entry.no), col('date', () => P.tf('date'), (l) => P.fmt.date(l.entry.postingDate)), col('status', () => P.tf('status'), (l) => UI.badge(l.entry.status)),
    col('account', () => P.tf('account'), (l) => l.account), col('debit', () => P.tf('debit'), (l) => (l.debit ? money(l.debit) : ''), 'right'), col('credit', () => P.tf('credit'), (l) => (l.credit ? money(l.credit) : ''), 'right'),
  ]));
  function proof(r) {
    const again = recompute(r);
    const same = again === r.computedAmount;
    return UI.note(same ? P.t('cc.reproducible', { policy: policyLabel(r), n: r.sourceIds.length, amount: money(r.computedAmount) }) : P.t('cc.mismatch', { again: again == null ? '—' : money(again), amount: money(r.computedAmount) }), same ? 'good' : 'bad');
  }
  const periodOptions = () => [0, -1, -2].map((n) => ({ value: monthCode(n), label: monthCode(n) }));
  const runDialog = () => UI.formModal({
    title: P.t('cc.run'), fields: [{ name: 'period', label: () => P.t('cc.period'), type: 'select', required: true, options: periodOptions, default: () => monthCode(0) }],
    onSubmit: (v) => P.cmd('commission.run', () => { const out = run(v.period); UI.toast(P.t('cc.ran', { n: out.created.length, skipped: out.skipped })); }),
  });
  const userCol = { key: 'userId', label: () => P.t('cs.person'), render: (r) => P.userName(r.userId), text: (r) => P.userName(r.userId) };
  const policyCol = { key: 'policy', label: () => P.tf('policy'), render: (r) => P.linkTo('commissionPolicy', r.policyId, policyLabel(r)) || policyLabel(r), text: policyLabel };

  P.entity({
    key: 'commissionCalculation', collection: 'commissionCalculations', path: 'commissions', nav: { section: 'fin', order: 61 }, subtitle: 'cc.sub', create: false, edit: false,
    perm: { read: 'commission.read_own' },
    title: (r) => r.no, sub: (r) => P.userName(r.userId) + ' · ' + r.period, scope: canSeeCalc, statusField: 'status', initial: 'CALCULATED', states: ['CALCULATED', 'APPROVED', 'PAYABLE', 'PAID'],
    columns: ['no', { key: 'period', label: () => P.tf('period') }, userCol, policyCol, 'baseAmount', 'ratePct', 'amount', 'status'],
    fields: [
      { name: 'no' }, { name: 'period' }, { name: 'userId', label: () => P.t('cs.person'), type: 'user' }, { name: 'personType', label: () => P.tf('appliesTo'), type: 'select' },
      { name: 'policy', render: (r) => P.linkTo('commissionPolicy', r.policyId, policyLabel(r)) || policyLabel(r) }, { name: 'basis', render: (r) => P.t('cp.basis.' + r.basis) },
      { name: 'baseAmount', type: 'money' }, { name: 'ratePct', type: 'number' }, { name: 'computedAmount', type: 'money' }, { name: 'amount', type: 'money' },
      { name: 'calculatedBy', type: 'user' }, { name: 'approvedBy', type: 'user' }, { name: 'paidBy', type: 'user' }, { name: 'status', type: 'select' },
    ],
    listActions: [{ label: () => P.t('cc.run'), perm: 'commission.calculate', kind: 'primary', run: runDialog }],
    banner: proof,
    commands: [
      { name: 'adjust', from: ['CALCULATED'], perm: 'commission.calculate', reason: true, form: () => [{ name: 'amount', type: 'money', required: true }],
        run: (r, i) => { r.adjustments = (r.adjustments || []).concat([{ amount: i.amount, reason: i.reason, by: P.session.userId, at: P.now() }]); r.amount = total(r); } },
      { name: 'approve', from: ['CALCULATED'], to: 'APPROVED', perm: 'commission.approve', sod: ['calculatedBy'], primary: true, confirm: true,
        guard: (r) => { if (!(r.amount > 0)) P.fail('COMMISSION_NOT_POSITIVE'); },
        run: (r) => {
          postPair(r, 'ACCRUAL', '641', '338', P.today(), 'cc.accrual');
          Object.assign(r, { approvedBy: P.session.userId, approvedAt: P.now() });
          P.notify({ to: r.userId, key: 'ntf.commissionApproved', params: { period: r.period, amount: money(r.amount) }, link: '#/portal/commission-statements' });
        } },
      { name: 'release', from: ['APPROVED'], to: 'PAYABLE', perm: 'commission.pay' },
      { name: 'pay', from: ['PAYABLE'], to: 'PAID', perm: 'commission.pay', sod: ['approvedBy'], primary: true,
        form: () => [{ name: 'date', type: 'date', required: true, default: () => P.today() }], run: (r, i) => { postPair(r, 'PAYMENT', '338', '112', i.date || P.today(), 'cc.payment'); Object.assign(r, { paidBy: P.session.userId, paidAt: i.date || P.today() }); } },
      { name: 'reverse', from: ['CALCULATED', 'APPROVED', 'PAYABLE'], to: 'REVERSED', perm: 'commission.approve', reason: true, danger: true, run: reverseCalc },
    ],
    tabs: [
      { key: 'sources', count: (r) => r.sourceIds.length, render: sourcesTab },
      { key: 'adjustments', count: (r) => (r.adjustments || []).length, render: adjustmentsTab },
      { key: 'journals', count: (r) => journalsOf(r).length, show: () => P.can('commission.read'), render: journalsTab },
    ],
  });

  // ---- statements ---------------------------------------------------------
  const left = (userId) => { const m = P.membership(userId); return !m || m.status !== 'ACTIVE'; };
  function statementPage() {
    const all = P.where('commissionCalculations', canSeeCalc);
    const wide = P.can('commission.read');
    const people = wide ? [...new Set(all.map((c) => c.userId))] : [P.session.userId];
    const chosen = P.vs('cs:user', '');
    const userId = wide ? (people.includes(chosen) ? chosen : people[0]) : P.session.userId;
    const rows = all.filter((c) => c.userId === userId).sort((a, b) => P.collate(b.period, a.period));
    const live = rows.filter((c) => c.status !== 'REVERSED');
    const sumOf = (statuses) => money(P.sum(live.filter((c) => statuses.includes(c.status)), 'amount'));
    const picker = wide && people.length ? h('select', { class: 'inp menu', 'aria-label': P.t('cs.person'), onchange: (e) => { P.vsSet('cs:user', e.target.value); P.render(); } }, people.map((id) => h('option', { value: id, selected: id === userId }, P.userName(id) + (left(id) ? ' — ' + P.t('cs.left') : '')))) : null;
    return UI.page({
      title: P.t('cs.title'), subtitle: P.t('cs.sub'), actions: [picker],
      body: [
        wide ? null : UI.note(P.t('cs.own')),
        userId && left(userId) ? UI.note(P.userName(userId) + ': ' + P.t('cs.left'), 'warn') : null,
        UI.stats(UI.stat(P.t('cs.earned'), money(P.sum(live, 'amount')), P.userName(userId)), UI.stat(P.t('cs.pending'), sumOf(['CALCULATED']), null, 'warn'), UI.stat(P.t('cs.unpaid'), sumOf(['APPROVED', 'PAYABLE']), null, 'info'), UI.stat(P.t('cs.paid'), sumOf(['PAID']), null, 'good')),
        UI.section(null, P.rel('commissionCalculation', rows, [{ key: 'period', label: () => P.tf('period') }, 'no', policyCol, { key: 'basis', label: () => P.tf('basis'), render: (r) => P.t('cp.basis.' + r.basis) }, 'baseAmount', 'ratePct', 'amount', 'status'], { search: false })),
      ],
    });
  }
  P.page({ path: 'commission-statements', perm: 'commission.read_own', render: statementPage, nav: { section: 'fin', order: 62, label: 'cs.title' } });

  // ---- sample data --------------------------------------------------------
  const S = P.store.seed, D = P.days, L = (vi, en) => ({ vi, en });
  const CP = (id, code, version, vi, en, type, appliesTo, status, extra) => Object.assign({ id, code, version, name: L(vi, en), type, appliesTo, status, effectiveFrom: D(-300 + version * 120), ratePct: null, useAgreementRate: false, tiers: [], lineRates: [], createdBy: 'u_fin', statusHistory: [] }, extra || {});
  S('commissionPolicies', [
    CP('cp_emp_1', 'HH-NV', 1, 'Hoa hồng nhân viên kinh doanh', 'Sales representative commission', 'FIXED_PCT', 'EMPLOYEE', 'SUPERSEDED', { ratePct: 1.5, effectiveTo: D(-60) }),
    CP('cp_emp_2', 'HH-NV', 2, 'Hoa hồng nhân viên kinh doanh', 'Sales representative commission', 'TIERED', 'EMPLOYEE', 'ACTIVE', { tiers: [{ from: 0, ratePct: 1.5 }, { from: 200e6, ratePct: 2 }, { from: 500e6, ratePct: 2.5 }], supersedesId: 'cp_emp_1' }),
    CP('cp_agent_1', 'HH-CTV', 1, 'Hoa hồng cộng tác viên', 'Independent agent commission', 'FIXED_PCT', 'AGENT', 'ACTIVE', { ratePct: 3, useAgreementRate: true }),
    CP('cp_line_1', 'HH-NHOM', 1, 'Hoa hồng theo nhóm sản phẩm', 'Commission by product line', 'PRODUCT_LINE', 'EMPLOYEE', 'DRAFT', { ratePct: 1.5, lineRates: [{ productLineId: 'pl_vac', ratePct: 1 }, { productLineId: 'pl_ab', ratePct: 2 }, { productLineId: 'pl_dis', ratePct: 2.5 }] }),
    CP('cp_coll_1', 'HH-THU', 1, 'Hoa hồng theo tiền thu', 'Collection-based commission', 'COLLECTION', 'EMPLOYEE', 'DRAFT', { ratePct: 1.2 }),
  ]);
  const CC = (id, no, userId, invoiceId, daysAgo, base, status, extra) => Object.assign({ id, no, period: D(-daysAgo).slice(0, 7), userId, personType: 'EMPLOYEE', policyId: 'cp_emp_1', policyCode: 'HH-NV', policyVersion: 1, policyType: 'FIXED_PCT', basis: 'INVOICE', sourceIds: [invoiceId], agreementRate: null,
    baseAmount: base, ratePct: 1.5, computedAmount: Math.round(base * 0.015), adjustments: [], amount: Math.round(base * 0.015), currency: 'VND', status, calculatedBy: 'u_acc', calculatedAt: P.now(), statusHistory: [] }, extra || {});
  S('commissionCalculations', () => [
    CC('cc1', 'HH-2610-0001', 'u_s1', 'iv1', 45, 220100000, 'PAID', { approvedBy: 'u_sd', paidBy: 'u_fin', paidAt: D(-10) }),
    CC('cc2', 'HH-2610-0002', 'u_s2', 'iv2', 37, 123550000, 'CALCULATED'),
  ]);
})(window.P);
