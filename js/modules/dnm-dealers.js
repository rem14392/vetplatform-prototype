(function (P) {
  const UI = P.ui, h = P.h;
  P.dnm = P.dnm || {};
  P.i18n.add({
    'ent.dealerContact': ['Người liên hệ', 'Contact'], 'ent.dealerContact.pl': ['Người liên hệ', 'Contacts'],
    'ent.dealerLicense': ['Giấy chứng nhận buôn bán', 'Trading license'], 'ent.dealerLicense.pl': ['Giấy chứng nhận buôn bán thuốc thú y', 'Veterinary trading licenses'],
    'ent.dealerRequest': ['Đề nghị mở đại lý', 'Dealer registration request'], 'ent.dealerRequest.pl': ['Đề nghị mở đại lý', 'Dealer registration requests'],
    'dealer.sub': ['Đại lý thuộc về doanh nghiệp. Nhân viên chỉ được phân công phụ trách, không sở hữu đại lý.', 'Dealers belong to the organization. People are assigned to look after them; they never own them.'],
    'dealer.legal': ['Thông tin pháp lý', 'Legal identity'],
    'dealer.revenue6': ['Doanh thu 6 tháng', 'Revenue, last 6 months'],
    'dealer.exposure': ['Dư nợ hiện tại', 'Current exposure'], 'dealer.overdue': ['Nợ quá hạn', 'Overdue'],
    'dealer.dupTitle': ['Có thể trùng với đại lý đã có', 'Possible duplicate of an existing dealer'],
    'dealer.dupText': ['Tên gần giống "{name}". Đại lý được đưa vào trạng thái xác minh để người có thẩm quyền rà soát trước khi kích hoạt hoặc gộp.', 'The name is close to "{name}". The dealer stays in verification until an authorized person reviews it, then activates or merges it.'],
    'dealer.partyLinked': ['Đã liên kết với chủ thể pháp lý có sẵn theo mã số thuế. Không có thông tin nào của doanh nghiệp khác được hiển thị.', 'Linked to an existing legal party by tax ID. No information from any other organization is shown.'],
    'dealer.export': ['Xuất danh sách', 'Export list'],
    'dealer.exported': ['Đã xuất {n} dòng. Thao tác được ghi nhật ký.', '{n} rows exported. The export was audited.'],
    'dealer.noLicense': ['Giấy chứng nhận buôn bán thuốc thú y không còn hiệu lực. Đơn hàng thuốc kê đơn hoặc thuốc kiểm soát cần phê duyệt.', 'The veterinary trading license is not valid. Orders for prescription or restricted products need approval.'],
    'dealer.noPrimary': ['Đại lý chưa có người phụ trách chính.', 'This dealer has no primary assignee.'],
    'dealer.portal': ['Đã kích hoạt Cổng đại lý', 'Dealer portal enabled'],
    'tab.contacts': ['Người liên hệ', 'Contacts'], 'tab.licenses': ['Giấy chứng nhận', 'Licenses'], 'tab.commercial': ['Thương mại', 'Commercial'],
    'cmd.dealerAccount.verify': ['Chuyển sang xác minh', 'Start verification'], 'cmd.dealerAccount.activate': ['Kích hoạt đại lý', 'Activate dealer'],
    'cmd.dealerAccount.suspend': ['Tạm ngưng', 'Suspend'], 'cmd.dealerAccount.deactivate': ['Đánh dấu ngừng mua', 'Mark inactive'],
    'cmd.dealerAccount.churn': ['Đánh dấu đã rời bỏ', 'Mark as churned'], 'cmd.dealerAccount.reactivate': ['Kích hoạt lại', 'Reactivate'],
    'cmd.dealerAccount.merge': ['Gộp vào đại lý khác', 'Merge into another dealer'], 'cmd.dealerAccount.archive': ['Lưu trữ', 'Archive'],
    'cmd.dealerLicense.renew': ['Gia hạn', 'Renew'], 'cmd.dealerLicense.revoke': ['Thu hồi', 'Revoke'], 'cmd.dealerLicense.validate': ['Xác nhận hợp lệ', 'Confirm valid'],
    'cmd.dealerRequest.approve': ['Duyệt và tạo đại lý', 'Approve and create dealer'], 'cmd.dealerRequest.reject': ['Từ chối', 'Reject'],
    'contact.reveal': ['Hiện số', 'Reveal'], 'contact.revealed': ['Đã hiển thị dữ liệu cá nhân. Thao tác được ghi nhật ký.', 'Personal data revealed. The access was audited.'],
    'contact.consent': ['Đồng ý nhận liên lạc', 'Contact consent'],
    'contact.sub': ['Dữ liệu liên hệ và sự đồng ý thuộc phạm vi từng doanh nghiệp. Số điện thoại và email được che cho đến khi người có quyền yêu cầu hiển thị.', 'Contact data and consent are scoped to each organization. Phone and email stay masked until an authorized person reveals them.'],
    'f.fullName': ['Họ tên', 'Full name'], 'f.contactType': ['Vai trò tại đại lý', 'Role at dealer'], 'f.isDecisionMaker': ['Người quyết định', 'Decision maker'], 'f.isPrimary': ['Liên hệ chính', 'Primary contact'],
    'f.preferredLocale': ['Ngôn ngữ ưa dùng', 'Preferred language'], 'f.creditLimit': ['Hạn mức tín dụng', 'Credit limit'], 'f.paymentTermDays': ['Số ngày thanh toán', 'Payment term (days)'],
    'f.licenseNo': ['Số giấy chứng nhận', 'License number'], 'f.issuedBy': ['Cơ quan cấp', 'Issued by'], 'f.scope': ['Phạm vi', 'Scope'], 'f.daysLeft': ['Còn lại', 'Remaining'],
    'f.registrationNo': ['Số đăng ký kinh doanh', 'Business registration no.'], 'f.onboardedAt': ['Ngày mở đại lý', 'Onboarded'], 'f.primary': ['Phụ trách chính', 'Primary assignee'],
    'f.consentPhone': ['Gọi điện', 'Phone calls'], 'f.consentZalo': ['Zalo', 'Zalo'], 'f.consentEmail': ['Email', 'Email'], 'f.consentSms': ['SMS', 'SMS'], 'f.mergeInto': ['Gộp vào', 'Merge into'],
    'st.OWNER': ['Chủ đại lý', 'Owner'], 'st.MANAGER': ['Quản lý', 'Manager'], 'st.PURCHASING': ['Mua hàng', 'Purchasing'], 'st.ACCOUNTANT': ['Kế toán', 'Accountant'], 'st.TECHNICAL': ['Kỹ thuật', 'Technical'], 'st.OTHER': ['Khác', 'Other'],
    'loc.vi': ['Tiếng Việt', 'Vietnamese'], 'loc.en': ['Tiếng Anh', 'English'],
    'err.NO_PRIMARY': ['Cần phân công người phụ trách chính trước khi kích hoạt đại lý', 'Assign a primary assignee before activating the dealer'],
    'err.EXPORT_DENIED': ['Bạn có quyền xem nhưng không có quyền xuất dữ liệu hàng loạt. Lần thử này đã được ghi nhật ký.', 'You may view this data but not export it in bulk. This attempt was audited.'],
    'ntf.dealerRequest': ['Đề nghị mở đại lý mới: {name}', 'New dealer registration request: {name}'],
  });

  // CSV export with a separate permission; denied attempts are audited
  P.exportCsv = (name, perm, cols, rows) => P.cmd('export.' + name, () => {
    if (!P.can(perm)) { P.audit('EXPORT_DENIED', name, null, { rows: rows.length }); P.fail('EXPORT_DENIED'); }
    const esc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const csv = [cols.map((c) => esc(c.label)).join(',')].concat(rows.map((r) => cols.map((c) => esc(c.text ? c.text(r) : r[c.key])).join(','))).join('\r\n');
    P.insert('dataExports', { name, rows: rows.length, locale: P.locale, requestedBy: P.session.userId, status: 'COMPLETED' });
    P.audit('BULK_EXPORT', name, null, { rows: rows.length });
    if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && URL.createObjectURL) {
      const a = h('a', { href: URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })), download: name + '-' + P.today() + '.csv' });
      document.body.appendChild(a); a.click(); a.remove();
    }
    UI.toast(P.t('dealer.exported', { n: rows.length }));
  });

  const party = (d) => (P.db.dealerParties || []).find((p) => p.id === d.dealerPartyId) || {};
  const visible = (d) => P.canSeeDealer(d.id);
  const similar = (a, b) => { const x = P.norm(a).replace(/\s+/g, ''), y = P.norm(b).replace(/\s+/g, ''); return x.length > 5 && (x.includes(y) || y.includes(x)); };

  // create or link the global party without revealing anything about other tenants
  function resolveParty(vals) {
    const existing = vals.taxId ? P.db.dealerParties.find((p) => p.taxId === vals.taxId) : null;
    if (existing) {
      const mine = P.find('dealerAccounts', (d) => d.dealerPartyId === existing.id);
      if (mine) P.fail('DUPLICATE', { what: mine.code + ' ' + mine.name });
      return { id: existing.id, linked: true };
    }
    const row = P.insert('dealerParties', { legalName: vals.legalName || vals.name, taxId: vals.taxId || null, registrationNo: vals.registrationNo || null });
    return { id: row.id, linked: false };
  }
  P.dnm.registerDealer = (vals) => {
    const p = resolveParty(vals);
    const twin = P.find('dealerAccounts', (d) => similar(d.name, vals.name));
    vals.dealerPartyId = p.id;
    vals.code = 'ĐL-' + String(P.all('dealerAccounts').length + 1).padStart(4, '0');
    vals.riskLevel = 'LOW';
    vals.onboardedAt = P.today();
    vals.status = twin ? 'VERIFYING' : 'LEAD';
    vals.duplicateSuspectId = twin ? twin.id : null;
    vals.partyLinked = p.linked;
    delete vals.legalName; delete vals.taxId; delete vals.registrationNo;
    return vals;
  };

  const riskScore = (r) => { const a = P.svc.risk && P.can('risk.read') ? P.svc.risk.latest(r.id) : null; return a ? a.score : null; };
  const dealer = P.entity({
    key: 'dealerAccount', collection: 'dealerAccounts', path: 'dealers', nav: { section: 'dnm', order: 1 }, subtitle: 'dealer.sub',
    perm: { read: 'dealer.read', create: 'dealer.create', update: 'dealer.update' },
    title: (r) => r.name, sub: (r) => r.code + '  ' + r.address,
    scope: visible, statusField: 'status', initial: 'LEAD', states: ['LEAD', 'VERIFYING', 'ACTIVE'],
    columns: ['code', 'name', 'classification', 'territoryId', 'province', { key: 'primary', label: () => P.tf('primary'), render: (r) => { const a = P.svc.dealer.primary(r.id); return a ? UI.person(a.assigneeUserId) : UI.badge('NO', P.t('c.none'), 'bad'); }, text: (r) => { const a = P.svc.dealer.primary(r.id); return a ? P.userName(a.assigneeUserId) : ''; } },
      { key: 'riskLevel', label: () => P.tf('riskLevel'), value: (r) => riskScore(r), text: (r) => P.ts(r.riskLevel), render: (r) => { const s = riskScore(r); return s == null ? UI.badge(r.riskLevel) : h('div', { class: 'risk-cell', title: P.ts(r.riskLevel) }, UI.score(s), h('span', { class: 'sr-only' }, P.ts(r.riskLevel))); } }, 'status'],
    rowClass: (r) => (r.riskLevel === 'CRITICAL' ? 'row-bad' : ''),
    fields: [
      { name: 'code', auto: true }, { name: 'name', required: true },
      { name: 'legalName', noEdit: true, hidden: true, required: true }, { name: 'taxId', noEdit: true, hidden: true, hint: () => P.t('dealer.legal') }, { name: 'registrationNo', noEdit: true, hidden: true },
      { name: 'classification', type: 'select', options: ['STRATEGIC', 'KEY', 'STANDARD'], required: true, default: 'STANDARD', badge: true },
      { name: 'territoryId', type: 'ref', collection: 'territories', required: true },
      { name: 'province', required: true }, { name: 'district' }, { name: 'address', wide: true },
      { name: 'creditLimit', type: 'money', default: 100e6, min: 0 }, { name: 'paymentTermDays', type: 'number', default: 30, min: 0 },
      { name: 'riskLevel', type: 'select', options: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], badge: true, auto: true },
      { name: 'onboardedAt', type: 'date', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (vals) => P.dnm.registerDealer(vals),
    afterCreate: (row) => { P.emit('DealerAccountCreated', { id: row.id }); if (row.duplicateSuspectId) P.notify({ role: 'AREA_MANAGER', key: 'ntf.dealerRequest', params: { name: row.name }, link: P.href('dealerAccount', row.id) }); },
    extraKv: (r) => [[P.tf('legalName'), party(r).legalName], [P.tf('taxId'), party(r).taxId], [P.tf('registrationNo'), party(r).registrationNo], [P.tf('primary'), (() => { const a = P.svc.dealer.primary(r.id); return a ? P.userName(a.assigneeUserId) : null; })()], r.portalActive ? [P.t('dealer.portal'), UI.yesno(true)] : null],
    banner: (r) => [
      r.duplicateSuspectId && r.status === 'VERIFYING' ? UI.note([h('strong', null, P.t('dealer.dupTitle') + '. '), P.t('dealer.dupText', { name: P.labelOf('dealerAccounts', r.duplicateSuspectId) })], 'warn') : null,
      r.partyLinked ? UI.note(P.t('dealer.partyLinked')) : null,
      r.status === 'ACTIVE' && !P.svc.dealer.primary(r.id) ? UI.note(P.t('dealer.noPrimary'), 'bad') : null,
      !P.svc.reg.licenseValid(r.id) ? UI.note(P.t('dealer.noLicense'), 'warn') : null,
    ],
    overview: (r) => {
      const m = P.svc.rev.monthly(r.id, 6);
      return UI.grid(2,
        UI.section(P.t('dealer.revenue6'), UI.lineChart({ title: P.t('dealer.revenue6'), labels: m.map((x) => P.fmt.month(x.month)), series: [{ label: P.t('dealer.revenue6'), values: m.map((x) => x.revenue) }] })),
        P.canAny(['finance.read', 'finance.read_ar', 'sales_order.read']) ? UI.section(P.t('tab.commercial'), UI.kv([[P.tf('creditLimit'), P.fmt.money(r.creditLimit)], [P.t('dealer.exposure'), P.fmt.money(P.svc.fin.exposure(r.id))], [P.t('dealer.overdue'), P.fmt.money(P.svc.fin.overdue(r.id))], [P.tf('paymentTermDays'), r.paymentTermDays]])) : null);
    },
    listActions: [{ label: () => P.t('dealer.export'), perm: 'dealer.read', kind: 'ghost', run: () => P.exportCsv('dealers', 'dealer.export', P.cols('dealerAccount', ['code', 'name', 'classification', 'province', 'riskLevel', 'status']), P.where('dealerAccounts', visible)) }],
    commands: [
      { name: 'verify', from: ['LEAD'], to: 'VERIFYING', perm: 'dealer.update' },
      { name: 'activate', from: ['VERIFYING', 'SUSPENDED', 'INACTIVE'], to: 'ACTIVE', perm: 'dealer.update', primary: true, guard: (r) => { if (!P.svc.dealer.primary(r.id)) P.fail('NO_PRIMARY'); }, run: (r) => { r.duplicateSuspectId = null; }, event: 'DealerActivated' },
      { name: 'suspend', from: ['ACTIVE'], to: 'SUSPENDED', perm: 'dealer.update', reason: true },
      { name: 'deactivate', from: ['ACTIVE'], to: 'INACTIVE', perm: 'dealer.update', reason: true },
      { name: 'churn', from: ['ACTIVE', 'INACTIVE', 'SUSPENDED'], to: 'CHURNED', perm: 'dealer.update', reason: true, danger: true, event: 'DealerChurned' },
      { name: 'reactivate', from: ['CHURNED'], to: 'REACTIVATED', perm: 'dealer.update', reason: true, event: 'DealerReactivated' },
      { name: 'merge', from: ['LEAD', 'VERIFYING'], to: 'ARCHIVED', perm: 'dealer.merge', danger: true, reason: true,
        form: (r) => [{ name: 'targetId', label: () => P.tf('mergeInto'), type: 'ref', collection: 'dealerAccounts', required: true, filter: (d) => d.id !== r.id && d.status !== 'ARCHIVED' }],
        values: (r) => ({ targetId: r.duplicateSuspectId }),
        run: (r, input) => { for (const c of ['dealerContacts', 'relationshipTouchpoints', 'relationshipCommitments', 'dealerLicenses']) P.dnm.moveRows(c, r.id, input.targetId); r.mergedIntoId = input.targetId; } },
      { name: 'archive', from: ['CHURNED', 'INACTIVE', 'LEAD'], to: 'ARCHIVED', perm: 'dealer.archive', reason: true, danger: true },
    ],
    tabs: [
      { key: 'contacts', count: (r) => P.where('dealerContacts', (c) => c.dealerAccountId === r.id).length, render: (r) => UI.section(null, P.rel('dealerContact', P.where('dealerContacts', (c) => c.dealerAccountId === r.id), ['fullName', 'contactType', 'phone', 'email', 'isDecisionMaker', 'consent']), [P.can('dealer_contact.create') ? UI.btn('+ ' + P.t('ent.dealerContact'), () => P.createEntity('dealerContact', { dealerAccountId: r.id }, () => P.render())) : null]) },
      { key: 'licenses', render: (r) => UI.section(null, P.rel('dealerLicense', P.where('dealerLicenses', (l) => l.dealerAccountId === r.id), ['licenseNo', 'issuedBy', 'validTo', 'daysLeft', 'status']), [P.can('dealer.update') ? UI.btn('+ ' + P.t('ent.dealerLicense'), () => P.createEntity('dealerLicense', { dealerAccountId: r.id }, () => P.render())) : null]) },
    ],
  });
  P.dnm.moveRows = (collection, fromId, toId) => { for (const row of P.where(collection, (x) => x.dealerAccountId === fromId)) P.update(collection, row.id, { dealerAccountId: toId }); };

  // ---- contacts -----------------------------------------------------------
  const revealed = () => P.vs('pii', {});
  const mask = (v) => (v ? String(v).replace(/.(?=.{3})/g, '•') : '');
  const pii = (field) => (r) => {
    if (!r[field]) return '';
    if (revealed()[r.id]) return r[field];
    return [mask(r[field]), ' ', P.can('dealer_contact.reveal_pii') ? h('button', { type: 'button', class: 'btn btn-ghost', style: 'padding:0 6px', onclick: () => P.cmd('contact.reveal', () => { revealed()[r.id] = true; P.audit('PII_REVEALED', 'dealerContact', r.id, { field }); UI.toast(P.t('contact.revealed'), 'warn'); }) }, P.t('contact.reveal')) : null];
  };
  const consentText = (r) => (r.consent || []).map((c) => P.t('f.consent' + c.charAt(0).toUpperCase() + c.slice(1))).join(', ');
  P.entity({
    key: 'dealerContact', collection: 'dealerContacts', path: 'contacts', nav: { section: 'dnm', order: 2 }, subtitle: 'contact.sub', detail: false,
    perm: { read: 'dealer_contact.read', create: 'dealer_contact.create', update: 'dealer_contact.update' },
    title: (r) => r.fullName, scope: (r) => P.canSeeDealer(r.dealerAccountId),
    columns: ['fullName', 'dealerAccountId', 'contactType', 'phone', 'email', 'isDecisionMaker', 'preferredLocale', 'consent'],
    fields: [
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: visible },
      { name: 'fullName', required: true }, { name: 'contactType', type: 'select', options: ['OWNER', 'MANAGER', 'PURCHASING', 'ACCOUNTANT', 'TECHNICAL', 'OTHER'], required: true, default: 'OWNER' },
      { name: 'phone', render: pii('phone') }, { name: 'email', render: pii('email') },
      { name: 'preferredLocale', type: 'select', options: ['vi', 'en'], optPrefix: 'loc.', default: 'vi', required: true },
      { name: 'isDecisionMaker', type: 'bool' }, { name: 'isPrimary', type: 'bool' },
      { name: 'consent', label: () => P.t('contact.consent'), type: 'multi', options: () => ['phone', 'zalo', 'email', 'sms'].map((c) => ({ value: c, label: P.t('f.consent' + c.charAt(0).toUpperCase() + c.slice(1)) })), render: consentText },
    ],
    defaults: () => ({ status: 'ACTIVE' }),
  });

  // ---- trading licenses ---------------------------------------------------
  const daysLeft = (r) => P.daysBetween(P.today(), r.validTo);
  P.entity({
    key: 'dealerLicense', collection: 'dealerLicenses', path: 'licenses', nav: { section: 'dnm', order: 3 }, detail: false,
    perm: { read: 'dealer.read', create: 'dealer.update', update: 'dealer.update' },
    title: (r) => r.licenseNo, scope: (r) => P.canSeeDealer(r.dealerAccountId), statusField: 'status', initial: 'PENDING',
    rowClass: (r) => (daysLeft(r) < 0 ? 'row-bad' : daysLeft(r) <= 30 ? 'row-warn' : ''),
    columns: ['licenseNo', 'dealerAccountId', 'issuedBy', 'validFrom', 'validTo', 'daysLeft', 'status', { key: 'x', label: '', render: (r) => (P.can('dealer.update') ? UI.btn(P.t('cmd.dealerLicense.renew'), () => P.runCommand('dealerLicense', 'renew', r), 'ghost') : '') }],
    fields: [
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: visible },
      { name: 'licenseNo', required: true }, { name: 'issuedBy', default: 'Chi cục Chăn nuôi và Thú y' }, { name: 'scope', default: 'Buôn bán thuốc thú y' },
      { name: 'validFrom', type: 'date', required: true, default: () => P.today() }, { name: 'validTo', type: 'date', required: true, default: () => P.days(1825) },
      { name: 'daysLeft', auto: true, render: (r) => (daysLeft(r) < 0 ? UI.badge('EXPIRED') : daysLeft(r) <= 30 ? UI.badge('EXPIRING', P.t('c.days', { n: daysLeft(r) })) : P.t('c.days', { n: daysLeft(r) })) },
      { name: 'status', type: 'select', auto: true },
    ],
    commands: [
      { name: 'validate', from: ['PENDING'], to: 'VALID', perm: 'dealer.update' },
      { name: 'renew', from: ['VALID', 'EXPIRED', 'PENDING'], to: 'VALID', perm: 'dealer.update', form: [{ name: 'validTo', type: 'date', required: true, default: () => P.days(1825) }], run: (r, i) => { r.validTo = i.validTo; } },
      { name: 'revoke', from: ['VALID'], to: 'REVOKED', perm: 'dealer.update', reason: true, danger: true },
    ],
  });
  P.onBoot(() => { for (const l of (P.db.dealerLicenses || []).filter((x) => x.status === 'VALID' && x.validTo < P.today())) l.status = 'EXPIRED'; });

  // ---- registration requests from agents ----------------------------------
  P.entity({
    key: 'dealerRequest', collection: 'dealerRegistrationRequests', path: 'dealer-requests', nav: { section: 'dnm', order: 4 }, detail: false,
    perm: { read: 'dealer.read', create: 'dealer.request', update: 'dealer.create' },
    title: (r) => r.name, statusField: 'status', initial: 'PENDING', edit: false,
    scope: (r) => P.can('dealer.create') || r.createdBy === P.session.userId,
    columns: ['name', 'taxId', 'province', 'territoryId', 'createdBy', 'status', { key: 'x', label: '', render: (r) => (r.status === 'PENDING' && P.can('dealer.create') ? h('div', { class: 'actions' }, UI.btn(P.t('cmd.dealerRequest.approve'), () => P.runCommand('dealerRequest', 'approve', r), 'primary'), UI.btn(P.t('cmd.reject'), () => P.runCommand('dealerRequest', 'reject', r), 'danger')) : r.dealerAccountId ? P.linkTo('dealerAccount', r.dealerAccountId) : '') }],
    fields: [{ name: 'name', required: true }, { name: 'legalName' }, { name: 'taxId' }, { name: 'territoryId', type: 'ref', collection: 'territories', required: true }, { name: 'province', required: true }, { name: 'district' }, { name: 'note', type: 'textarea' }, { name: 'createdBy', type: 'user', auto: true }, { name: 'status', type: 'select', auto: true }],
    afterCreate: (r) => P.notify({ role: 'AREA_MANAGER', key: 'ntf.dealerRequest', params: { name: r.name }, link: '#/portal/dealer-requests' }),
    commands: [
      { name: 'approve', from: ['PENDING'], to: 'APPROVED', perm: 'dealer.create', sod: ['createdBy'], confirm: true,
        run: (r) => { const vals = P.dnm.registerDealer({ name: r.name, legalName: r.legalName, taxId: r.taxId, territoryId: r.territoryId, province: r.province, district: r.district, address: [r.district, r.province].filter(Boolean).join(', '), classification: 'STANDARD', creditLimit: 50e6, paymentTermDays: 30 }); const d = P.insert('dealerAccounts', vals); r.dealerAccountId = d.id; P.audit('DEALERACCOUNT.CREATE', 'dealerAccount', d.id, { fromRequest: r.id }); } },
      { name: 'reject', from: ['PENDING'], to: 'REJECTED', perm: 'dealer.create', reason: true, danger: true },
    ],
  });
  P.store.seed('dealerRegistrationRequests', [{ id: 'drq1', name: 'Thú Y Ea Kar', legalName: 'Hộ kinh doanh Thú Y Ea Kar', taxId: '6000100199', territoryId: 'tr_ch', province: 'Đắk Lắk', district: 'Ea Kar', note: 'Đại lý mới mở, chủ đại lý từng mua qua Thú Y Buôn Hồ.', status: 'PENDING', createdBy: 'u_agent' }]);
  P.store.seed('dataExports', []);
  // ---- branches and delivery points ----------------------------------------
  P.i18n.add({
    'ent.dealerBranch': ['Chi nhánh', 'Branch'], 'ent.dealerBranch.pl': ['Chi nhánh và điểm nhận hàng', 'Branches and delivery points'],
    'tab.branches': ['Chi nhánh', 'Branches'], 'f.receiverName': ['Người nhận hàng', 'Receiver'], 'f.branchCode': ['Mã chi nhánh', 'Branch code'],
    'cmd.dealerBranch.close': ['Ngừng hoạt động', 'Close branch'], 'cmd.dealerBranch.reopen': ['Mở lại', 'Reopen'],
  });
  P.entity({
    key: 'dealerBranch', collection: 'dealerBranches', path: 'branches', detail: false,
    perm: { read: 'dealer.read', create: 'dealer.update', update: 'dealer.update' },
    title: (r) => r.name, scope: (r) => P.canSeeDealer(r.dealerAccountId), statusField: 'status', initial: 'ACTIVE',
    columns: ['branchCode', 'name', 'dealerAccountId', 'address', 'receiverName', 'phone', 'status', { key: 'x', label: '', render: (r) => (P.can('dealer.update') ? UI.btn(P.t(r.status === 'ACTIVE' ? 'cmd.dealerBranch.close' : 'cmd.dealerBranch.reopen'), () => P.runCommand('dealerBranch', r.status === 'ACTIVE' ? 'close' : 'reopen', r), 'ghost') : '') }],
    fields: [
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: visible }, { name: 'branchCode', required: true }, { name: 'name', required: true },
      { name: 'address', required: true, wide: true }, { name: 'province' }, { name: 'receiverName' }, { name: 'phone' }, { name: 'status', type: 'select', auto: true },
    ],
    commands: [
      { name: 'close', from: ['ACTIVE'], to: 'INACTIVE', perm: 'dealer.update', reason: true },
      { name: 'reopen', from: ['INACTIVE'], to: 'ACTIVE', perm: 'dealer.update' },
    ],
  });
  const branchesOf = (r) => P.where('dealerBranches', (b) => b.dealerAccountId === r.id);
  dealer.tabs.push({ key: 'branches', count: (r) => branchesOf(r).length, render: (r) => UI.section(null, P.rel('dealerBranch', branchesOf(r), ['branchCode', 'name', 'address', 'receiverName', 'phone', 'status']), [P.can('dealer.update') ? UI.btn('+ ' + P.t('ent.dealerBranch'), () => P.createEntity('dealerBranch', { dealerAccountId: r.id }, () => P.render())) : null]) });
  P.store.seed('dealerBranches', [
    { id: 'br1', dealerAccountId: 'd1', branchCode: 'CN-01', name: 'Kho Cái Răng', address: 'Quốc lộ 1A, Cái Răng, Cần Thơ', province: 'Cần Thơ', receiverName: 'Châu Thị Hạnh', phone: '0907 100 221', status: 'ACTIVE' },
    { id: 'br2', dealerAccountId: 'd1', branchCode: 'CN-02', name: 'Quầy Phong Điền', address: 'Thị trấn Phong Điền, Cần Thơ', province: 'Cần Thơ', receiverName: 'Châu Văn Phát', phone: '0907 100 245', status: 'ACTIVE' },
    { id: 'br3', dealerAccountId: 'd7', branchCode: 'BR-01', name: 'GreenFarm Long Thành depot', address: 'Long Thành, Đồng Nai', province: 'Đồng Nai', receiverName: 'Kevin Trương', phone: '0918 700 310', status: 'ACTIVE' },
    { id: 'br4', dealerAccountId: 'd2', branchCode: 'CN-01', name: 'Cửa hàng Mang Thít', address: 'Mang Thít, Vĩnh Long', province: 'Vĩnh Long', receiverName: 'Trần Văn Bảy', phone: '0939 220 118', status: 'INACTIVE' },
  ]);
  P.dnm.dealerEntity = dealer;
})(window.P);
