(function (P) {
  const UI = P.ui, h = P.h, T = P.t;
  const K = (P.kernel = P.kernel || {});
  // shared st./f. keys may already belong to a module loaded earlier; never overwrite those
  K.addI18n = (map) => { const fresh = {}; for (const k in map) if (!P.i18n.has(k)) fresh[k] = map[k]; P.i18n.add(fresh); };
  K.addI18n({
    'nav.ka.settings': ['Thiết lập doanh nghiệp', 'Tenant settings'], 'nav.ka.org': ['Cơ cấu tổ chức', 'Organization'],
    'nav.ka.users': ['Người dùng và truy cập', 'Users and access'], 'nav.ka.roles': ['Vai trò và quyền', 'Roles and permissions'],
    'nav.ka.support': ['Quyền hỗ trợ nền tảng', 'Platform support access'], 'nav.ka.audit': ['Nhật ký kiểm toán', 'Audit log'],
    'nav.ka.exports': ['Xuất dữ liệu', 'Data exports'], 'nav.ka.attachments': ['Tệp đính kèm', 'Attachments'],
    'nav.ka.import': ['Nhập dữ liệu', 'Data import'], 'nav.ka.l10n': ['Ngôn ngữ và bản địa hóa', 'Localization'],
    'nav.ka.ntf': ['Mẫu và kênh thông báo', 'Notification setup'], 'nav.ka.int': ['Tích hợp', 'Integrations'],
    'ka.set.sub': ['Mọi thay đổi chính sách đều được ghi nhật ký kèm giá trị cũ và mới.', 'Every policy change is audited with its old and new value.'],
    'ka.set.profile': ['Hồ sơ doanh nghiệp', 'Profile'], 'ka.set.policy': ['Chính sách vận hành', 'Operating policy'], 'ka.set.history': ['Lịch sử thay đổi', 'Change history'],
    'ka.set.name': ['Tên hiển thị', 'Display name'], 'ka.set.legalName': ['Tên pháp lý', 'Legal name'],
    'ka.set.defaultLocale': ['Ngôn ngữ mặc định', 'Default language'], 'ka.set.timezone': ['Múi giờ', 'Time zone'], 'ka.set.currency': ['Tiền tệ mặc định', 'Default currency'],
    'ka.set.registrationBlock': ['Sản phẩm hết số đăng ký lưu hành', 'Product without a valid registration'], 'ka.set.licenseBlock': ['Đại lý hết giấy chứng nhận buôn bán', 'Dealer without a valid trading license'],
    'ka.set.discountApprovalPct': ['Chiết khấu cần phê duyệt từ (%)', 'Discount needing approval from (%)'], 'ka.set.allowNegativeStock': ['Cho phép tồn kho âm', 'Allow negative stock'],
    'ka.set.commissionBasis': ['Căn cứ tính hoa hồng', 'Commission basis'], 'ka.set.monitoringWindows': ['Mốc theo dõi sau bàn giao (ngày)', 'Post-handover monitoring windows (days)'],
    'ka.set.gpsCheckIn': ['Ghi vị trí khi viếng thăm (chỉ lúc check-in)', 'Capture location at visit check-in only'], 'ka.set.strategicNeedsBackup': ['Đại lý chiến lược bắt buộc có người dự phòng', 'Strategic dealers must have a backup'],
    'ka.set.riskWeights': ['Trọng số điểm phụ thuộc quan hệ', 'Relationship dependency weights'], 'ka.set.riskLevels': ['Ngưỡng mức rủi ro', 'Risk level thresholds'],
    'ka.set.sodDisabled': ['Quy tắc phân tách nhiệm vụ đã tắt', 'Disabled separation-of-duties rules'],
    'ka.set.weightsTotal': ['Tổng trọng số (phải bằng 100)', 'Total weight (must be 100)'], 'ka.set.windowsHint': ['Các số tăng dần, cách nhau bằng dấu phẩy. Ví dụ: 30, 60, 90', 'Ascending numbers separated by commas, for example 30, 60, 90'],
    'ka.set.key': ['Thiết lập', 'Setting'], 'ka.set.old': ['Giá trị cũ', 'Old value'], 'ka.set.new': ['Giá trị mới', 'New value'], 'ka.set.by': ['Người thay đổi', 'Changed by'], 'ka.set.at': ['Thời điểm', 'When'],
    'ka.set.saved': ['Đã lưu {n} thay đổi và ghi nhật ký', '{n} changes saved and audited'], 'ka.set.noChange': ['Không có gì thay đổi', 'Nothing changed'],
    'ka.w.singleContact': ['Chỉ một đầu mối liên hệ', 'Single point of contact'], 'ka.w.coverage': ['Thiếu vai trò phụ trách', 'Missing coverage roles'], 'ka.w.corporate': ['Thiếu quan hệ cấp công ty', 'Weak corporate relationship'],
    'ka.w.digital': ['Chưa dùng kênh số', 'No digital channel'], 'ka.w.concentration': ['Tập trung tương tác', 'Interaction concentration'], 'ka.w.backup': ['Không có người dự phòng', 'No backup'], 'ka.w.continuity': ['Gián đoạn chăm sóc', 'Care continuity gaps'],
    'ka.opt.HARD': ['Chặn hoàn toàn', 'Hard block'], 'ka.opt.SOFT': ['Cảnh báo, vẫn cho tiếp tục', 'Warn and continue'], 'ka.opt.APPROVAL': ['Cần phê duyệt', 'Needs approval'], 'ka.opt.NONE': ['Không kiểm tra', 'No check'],
    'ka.opt.INVOICE': ['Theo hóa đơn đã ghi sổ', 'On posted invoices'], 'ka.opt.PAYMENT': ['Theo tiền thực thu', 'On cash collected'],
    'ka.org.sub': ['Pháp nhân, nhà máy, kho và phòng ban của doanh nghiệp. Tên hiển thị được lưu bằng cả hai ngôn ngữ.', 'Legal entities, plants, warehouses and departments. Display names are stored in both languages.'],
    'ka.org.tree': ['Sơ đồ tổ chức', 'Organization tree'], 'ka.org.heads': ['{n} nhân sự', '{n} people'], 'ka.org.units': ['Phòng ban', 'Departments'], 'ka.org.sites': ['Nhà máy và kho', 'Plants and warehouses'],
    'ent.legalEntity': ['Pháp nhân', 'Legal entity'], 'ent.legalEntity.pl': ['Pháp nhân', 'Legal entities'],
    'ent.department': ['Phòng ban', 'Department'], 'ent.department.pl': ['Phòng ban', 'Departments'],
    'ent.factory': ['Nhà máy', 'Plant'], 'ent.factory.pl': ['Nhà máy', 'Plants'],
    'f.parentId': ['Trực thuộc', 'Reports to'], 'f.managerUserId': ['Trưởng đơn vị', 'Head'],
    'err.RISK_WEIGHTS_TOTAL': ['Tổng trọng số rủi ro phải bằng 100, hiện là {total}', 'Risk weights must total 100; they total {total}'],
    'err.RISK_LEVELS_ORDER': ['Ngưỡng rủi ro phải tăng dần: trung bình < cao < nghiêm trọng ≤ 100', 'Risk thresholds must ascend: medium < high < critical ≤ 100'],
    'err.MONITORING_WINDOWS': ['Mốc theo dõi phải là các số dương tăng dần', 'Monitoring windows must be ascending positive numbers'],
    'err.PERCENT_RANGE': ['Tỷ lệ phần trăm phải nằm trong khoảng 0 đến 100', 'A percentage must be between 0 and 100'],
    'err.ORG_CYCLE': ['Phòng ban không thể trực thuộc chính nó hoặc đơn vị cấp dưới của nó', 'A department cannot report to itself or to one of its own sub-units'],
  });

  P.store.seed('users', [{ id: 'u_comp', name: 'Lương Thị Thanh', email: 'thanh@ankhang.example', locale: 'vi', memberships: [{ tenantId: 't1', type: 'EMPLOYEE', roles: ['COMPLIANCE_OFFICER'], status: 'ACTIVE' }] }], { global: true });
  P.store.seed('departments', [{ id: 'dep_it', code: 'CNTT', name: { vi: 'Công nghệ thông tin', en: '' }, parentId: 'dep_bod' }]);
  for (const role of ['SALES_REP', 'AREA_MANAGER', 'DEALER_CARE', 'FINANCE_CONTROLLER', 'ACCOUNTANT', 'PROCUREMENT_OFFICER', 'PROCUREMENT_MANAGER', 'WAREHOUSE_OPERATOR', 'WAREHOUSE_MANAGER', 'PRODUCTION_PLANNER', 'PRODUCTION_OPERATOR', 'QC_ANALYST', 'HR_MANAGER', 'MAINTENANCE_TECH']) P.roles.grant(role, ['document.read']);

  K.col = (key, label, extra) => Object.assign({ key, label: () => (label ? T(label) : '') }, extra || {});
  K.changed = (a, b) => JSON.stringify(a) !== JSON.stringify(b);
  K.show = (v) => (v == null ? '—' : typeof v === 'object' ? JSON.stringify(v) : String(v));
  K.userOptions = () => P.usersInTenant().filter((u) => (P.membership(u.id) || {}).type !== 'PLATFORM').map((u) => ({ value: u.id, label: u.name }));
  K.pre = (text) => h('pre', { style: 'margin:0;padding:10px;background:var(--surface-2);border-radius:4px;font-size:12px;overflow:auto;max-height:420px;white-space:pre-wrap;word-break:break-all' }, text);
  K.input = (value, oninput, attrs) => h('input', Object.assign({ class: 'inp', value: value || '', oninput: (e) => oninput(e.target.value) }, attrs || {}));
  K.select = (value, options, onchange, blank) => h('select', { class: 'inp menu', onchange: (e) => { onchange(e.target.value); P.render(); } }, blank ? h('option', { value: '' }, blank) : null, options.map((o) => h('option', { value: o.value, selected: String(o.value) === String(value) }, o.label)));

  // ---- tenant profile and policy -------------------------------------------
  const WEIGHTS = ['singleContact', 'coverage', 'corporate', 'digital', 'concentration', 'backup', 'continuity'];
  const LEVELS = ['MEDIUM', 'HIGH', 'CRITICAL'];
  const PROFILE_KEYS = ['name', 'legalName', 'defaultLocale', 'timezone', 'currency'];
  function validatePolicy(s) {
    const total = P.sum(WEIGHTS, (k) => (s.riskWeights || {})[k]);
    if (total !== 100) P.fail('RISK_WEIGHTS_TOTAL', { total });
    const l = s.riskLevels || {};
    if (!(l.MEDIUM > 0 && l.MEDIUM < l.HIGH && l.HIGH < l.CRITICAL && l.CRITICAL <= 100)) P.fail('RISK_LEVELS_ORDER');
    const w = s.monitoringWindows || [];
    if (!w.length || w.some((n, i) => !(n > 0) || (i > 0 && n <= w[i - 1]))) P.fail('MONITORING_WINDOWS');
    if (!(s.discountApprovalPct >= 0 && s.discountApprovalPct <= 100)) P.fail('PERCENT_RANGE');
  }
  const auditChanges = (action, target, before, patch) => {
    const keys = Object.keys(patch).filter((k) => K.changed(before[k], patch[k]));
    for (const k of keys) P.audit(action, 'tenant', target.id, { key: k, old: before[k] === undefined ? null : before[k], new: patch[k] });
    return keys;
  };
  K.savePolicy = (patch) => {
    P.requireCan('tenant.policy.manage');
    const tenant = P.tenant();
    const before = tenant.settings || {};
    const next = Object.assign({}, before, patch);
    validatePolicy(next);
    const keys = auditChanges('TENANT_POLICY_CHANGED', tenant, before, patch);
    tenant.settings = next;
    tenant.updatedAt = P.now();
    P.store.save();
    return keys;
  };
  K.saveProfile = (patch) => {
    P.requireCan('tenant.policy.manage');
    const tenant = P.tenant();
    const clean = {};
    for (const k of PROFILE_KEYS) if (patch[k] !== undefined) clean[k] = patch[k];
    if (clean.name !== undefined && !String(clean.name).trim()) P.fail('REQUIRED_FIELD', { field: T('ka.set.name') });
    const keys = auditChanges('TENANT_PROFILE_CHANGED', tenant, tenant, clean);
    Object.assign(tenant, clean, { updatedAt: P.now() });
    P.store.save();
    return keys;
  };
  K.addI18n({ 'err.REQUIRED_FIELD': ['Thiếu thông tin bắt buộc: {field}', 'A required value is missing: {field}'] });

  const lab = (key) => () => T('ka.set.' + key);
  const plain = (list) => list.map((v) => ({ value: v, label: v }));
  const report = (keys) => UI.toast(keys.length ? T('ka.set.saved', { n: keys.length }) : T('ka.set.noChange'), keys.length ? 'good' : 'warn');
  function profileTab(t) {
    const f = UI.form({
      inline: true, values: t,
      fields: [
        { name: 'name', label: lab('name'), required: true }, { name: 'legalName', label: lab('legalName'), wide: true },
        { name: 'defaultLocale', label: lab('defaultLocale'), type: 'select', options: P.i18n.locales, optPrefix: 'loc.', required: true },
        { name: 'timezone', label: lab('timezone'), type: 'select', options: plain(['Asia/Ho_Chi_Minh', 'Asia/Bangkok', 'Asia/Singapore', 'UTC']), required: true },
        { name: 'currency', label: lab('currency'), type: 'select', options: plain(['VND', 'USD']), required: true },
      ],
      onSubmit: (v) => P.cmd('tenant.profile.update', () => report(K.saveProfile(v))),
    });
    return UI.section(null, f.node);
  }
  const fromForm = (v) => ({
    registrationBlock: v.registrationBlock, licenseBlock: v.licenseBlock, discountApprovalPct: Number(v.discountApprovalPct), allowNegativeStock: !!v.allowNegativeStock,
    commissionBasis: v.commissionBasis, gpsCheckIn: !!v.gpsCheckIn, strategicNeedsBackup: !!v.strategicNeedsBackup,
    monitoringWindows: String(v.monitoringWindows || '').split(/[,;\s]+/).filter(Boolean).map(Number),
    riskWeights: Object.fromEntries(WEIGHTS.map((k) => [k, Number(v['w_' + k]) || 0])), riskLevels: Object.fromEntries(LEVELS.map((k) => [k, Number(v['lv_' + k]) || 0])),
  });
  function policyTab(t) {
    const s = t.settings || {};
    const values = Object.assign({ commissionBasis: 'INVOICE', licenseBlock: 'NONE', registrationBlock: 'HARD' }, s, { monitoringWindows: (s.monitoringWindows || []).join(', ') });
    for (const k of WEIGHTS) values['w_' + k] = (s.riskWeights || {})[k] || 0;
    for (const k of LEVELS) values['lv_' + k] = (s.riskLevels || {})[k] || 0;
    const sel = (name, options) => ({ name, label: lab(name), type: 'select', options, optPrefix: 'ka.opt.', required: true });
    const f = UI.form({
      inline: true, values,
      fields: [
        sel('registrationBlock', ['HARD', 'SOFT']), sel('licenseBlock', ['HARD', 'APPROVAL', 'NONE']),
        { name: 'discountApprovalPct', label: lab('discountApprovalPct'), type: 'number', min: 0, required: true }, sel('commissionBasis', ['INVOICE', 'PAYMENT']),
        { name: 'monitoringWindows', label: lab('monitoringWindows'), required: true, hint: () => T('ka.set.windowsHint') },
        { name: 'allowNegativeStock', label: lab('allowNegativeStock'), type: 'bool' }, { name: 'gpsCheckIn', label: lab('gpsCheckIn'), type: 'bool' }, { name: 'strategicNeedsBackup', label: lab('strategicNeedsBackup'), type: 'bool' },
        { type: 'heading', label: lab('riskWeights') },
      ].concat(
        WEIGHTS.map((k) => ({ name: 'w_' + k, label: () => T('ka.w.' + k), type: 'number', min: 0, redraw: true })),
        [{ name: 'total', label: () => T('ka.set.weightsTotal'), type: 'computed', value: (v) => String(P.sum(WEIGHTS, (k) => v['w_' + k])) }, { type: 'heading', label: lab('riskLevels') }],
        LEVELS.map((k) => ({ name: 'lv_' + k, label: () => P.ts(k), type: 'number', min: 1 }))),
      onSubmit: (v) => P.cmd('tenant.policy.update', () => report(K.savePolicy(fromForm(v)))),
    });
    return UI.section(null, f.node);
  }
  // ---- brand: logo and colours, per tenant -----------------------------------
  K.addI18n({
    'ka.set.brand': ['Nhận diện thương hiệu', 'Brand'],
    'ka.br.sub': ['Logo và màu sắc hiển thị cho nhân viên và đại lý của doanh nghiệp này. Mỗi doanh nghiệp trên nền tảng có nhận diện riêng.', 'The logo and colours that this company’s staff and dealers see. Every company on the platform has its own.'],
    'ka.br.logo': ['Logo', 'Logo'], 'ka.br.upload': ['Tải logo lên', 'Upload a logo'], 'ka.br.remove': ['Bỏ logo', 'Remove logo'],
    'ka.br.logoHint': ['PNG, SVG, JPG hoặc WebP, tối đa 300 KB. Nên dùng logo nền trong suốt.', 'PNG, SVG, JPG or WebP, up to 300 KB. A transparent background works best.'],
    'ka.br.color': ['Màu chính', 'Main colour'], 'ka.br.accent': ['Màu nhấn', 'Accent colour'], 'ka.br.presets': ['Bộ màu gợi ý', 'Suggested pairs'],
    'ka.br.preview': ['Xem trước', 'Preview'], 'ka.br.previewBtn': ['Nút chính', 'Main button'],
    'ka.br.adjusted': ['Màu chính đã được làm đậm để chữ trắng vẫn dễ đọc (tỷ lệ tương phản tối thiểu 4,5:1).', 'The main colour was darkened so white text stays readable (contrast of at least 4.5:1).'],
    'ka.br.contrast': ['Độ tương phản chữ trắng: {ratio}:1', 'White text contrast: {ratio}:1'],
    'ka.br.saved': ['Đã lưu nhận diện thương hiệu', 'Brand saved'],
    'ka.set.color': ['Màu chính', 'Main colour'], 'ka.set.accent': ['Màu nhấn', 'Accent colour'], 'ka.set.logo': ['Logo', 'Logo'],
    'err.LOGO_TOO_LARGE': ['Logo lớn hơn 300 KB', 'The logo is larger than 300 KB'], 'err.LOGO_TYPE': ['Chỉ nhận ảnh PNG, SVG, JPG hoặc WebP', 'Only PNG, SVG, JPG or WebP images'],
  });
  const LOGO_TYPES = ['image/png', 'image/svg+xml', 'image/jpeg', 'image/webp'];
  const HEX = /^#[0-9a-f]{6}$/i;
  K.saveBrand = (patch) => {
    P.requireCan('tenant.policy.manage');
    const tenant = P.tenant();
    const before = P.brand(tenant);
    const next = { color: HEX.test(patch.color) ? patch.color.toLowerCase() : before.color, accent: HEX.test(patch.accent) ? patch.accent.toLowerCase() : before.accent, logo: patch.logo || null };
    const keys = ['color', 'accent', 'logo'].filter((k) => before[k] !== next[k]);
    for (const k of keys) P.audit('TENANT_BRAND_CHANGED', 'tenant', tenant.id, { key: k, old: k === 'logo' ? !!before.logo : before[k], new: k === 'logo' ? !!next.logo : next[k] });
    tenant.brand = next;
    tenant.updatedAt = P.now();
    P.store.save();
    return keys;
  };
  function readLogo(file, done) {
    if (!LOGO_TYPES.includes(file.type)) return UI.toast(T('err.LOGO_TYPE'), 'bad');
    if (file.size > 300 * 1024) return UI.toast(T('err.LOGO_TOO_LARGE'), 'bad');
    const r = new FileReader();
    r.onload = () => done(r.result);
    r.readAsDataURL(file);
  }
  function brandTab(t) {
    const draft = P.vs('ka.brand:' + t.id, Object.assign({}, P.brand(t)));
    const set = (k, v) => { draft[k] = v; P.render(); };
    const ratio = HEX.test(draft.color) ? P.contrast(draft.color, '#ffffff') : 0;
    const swatch = (p) => h('button', { type: 'button', class: 'swatch' + (p.color === draft.color && p.accent === draft.accent ? ' on' : ''), 'aria-label': p.color + ' / ' + p.accent, onclick: () => { draft.color = p.color; draft.accent = p.accent; P.render(); } },
      h('span', { style: 'background:' + p.color }), h('span', { style: 'background:' + p.accent }));
    const colorField = (k) => h('div', { class: 'field' }, h('label', null, T('ka.br.' + k)),
      h('div', { class: 'color-pick' }, h('input', { type: 'color', value: draft[k], 'aria-label': T('ka.br.' + k), onchange: (e) => set(k, e.target.value) }), h('code', null, draft[k])));
    const preview = h('div', { class: 'brand-preview', style: '--pv:' + draft.color + ';--pv-accent:' + draft.accent },
      h('div', { class: 'bp-side' }, draft.logo ? h('img', { class: 'brand-logo', src: draft.logo, alt: '' }) : h('div', { class: 'brand-mark', style: 'background:' + draft.accent }), h('strong', null, t.name), h('span', { class: 'bp-item on' }, T('nav.continuity')), h('span', { class: 'bp-item' }, T('nav.dnm'))),
      h('div', { class: 'bp-main' }, h('span', { class: 'bp-btn' }, T('ka.br.previewBtn')), h('span', { class: 'muted' }, T('ka.br.contrast', { ratio: P.fmt.num(ratio, 1) }))));
    return UI.grid(2,
      UI.section(null, [
        h('p', { class: 'muted' }, T('ka.br.sub')),
        h('div', { class: 'form-grid' },
          h('div', { class: 'field span2' }, h('label', null, T('ka.br.logo')),
            h('div', { class: 'logo-pick' },
              draft.logo ? h('img', { class: 'logo-thumb', src: draft.logo, alt: T('ka.br.logo') }) : h('div', { class: 'logo-thumb empty-logo' }, P.icon('palette')),
              h('label', { class: 'btn' }, T('ka.br.upload'), h('input', { type: 'file', class: 'sr-only', accept: LOGO_TYPES.join(','), onchange: (e) => { const f = e.target.files && e.target.files[0]; if (f) readLogo(f, (url) => set('logo', url)); } })),
              draft.logo ? UI.btn(T('ka.br.remove'), () => set('logo', null), 'ghost') : null),
            h('div', { class: 'hint' }, T('ka.br.logoHint'))),
          h('div', { class: 'field span2' }, h('label', null, T('ka.br.presets')), h('div', { class: 'swatches' }, P.brandPresets.map(swatch))),
          colorField('color'), colorField('accent')),
        ratio && ratio < 4.5 ? UI.note(T('ka.br.adjusted'), 'warn') : null,
        h('div', { class: 'form-actions' }, UI.btn(T('c.save'), () => P.cmd('tenant.brand.update', () => { const keys = K.saveBrand(draft); UI.toast(keys.length ? T('ka.br.saved') : T('ka.set.noChange'), keys.length ? 'good' : 'warn'); }), 'primary')),
      ]),
      UI.section(T('ka.br.preview'), preview));
  }

  // ---- product classes and species groups (ADR 0003) -------------------------
  K.addI18n({
    'ka.set.industry': ['Ngành hàng & đối tượng nuôi', 'Product classes & species'],
    'ka.ind.sub': ['Ngành hàng quyết định quy tắc nào được bật cho sản phẩm; nhóm đối tượng nuôi quyết định loài nào được chọn. Quy tắc giữ khách khi nhân sự rời đi không thay đổi theo ngành.', 'Product classes decide which rules apply to products; species groups decide which species can be chosen. Customer continuity rules are the same in every sector.'],
    'ka.ind.classes': ['Ngành hàng', 'Product classes'], 'ka.ind.groups': ['Nhóm đối tượng nuôi', 'Species groups'],
    'ka.ind.inUse': ['{n} sản phẩm đang bán', '{n} active products'],
    'ka.ind.presets': ['Áp dụng bộ mẫu', 'Apply a preset'],
    'ka.ind.custom': ['Loài riêng của doanh nghiệp', 'Company-specific species'],
    'ka.ind.customHint': ['Thêm tên địa phương trong một nhóm đã bật, đủ cả tiếng Việt và tiếng Anh.', 'Add a local name inside an enabled group, in both Vietnamese and English.'],
    'ka.ind.addSpecies': ['Thêm loài', 'Add species'], 'ka.ind.group': ['Nhóm', 'Group'], 'ka.ind.nameVi': ['Tên tiếng Việt', 'Vietnamese name'], 'ka.ind.nameEn': ['Tên tiếng Anh', 'English name'],
    'ka.ind.added': ['Đã thêm loài {name}', 'Added {name}'],
    'ka.set.productClasses': ['Ngành hàng', 'Product classes'], 'ka.set.speciesGroups': ['Nhóm đối tượng nuôi', 'Species groups'], 'ka.set.customSpecies': ['Loài riêng', 'Company-specific species'],
    'err.PROFILE_NO_CLASS': ['Doanh nghiệp phải bật ít nhất một ngành hàng', 'At least one product class must stay enabled'],
    'err.PROFILE_NO_GROUP': ['Doanh nghiệp phải bật ít nhất một nhóm đối tượng nuôi', 'At least one species group must stay enabled'],
    'err.PROFILE_CLASS_IN_USE': ['Không thể tắt {cls}: còn {n} sản phẩm đang bán thuộc ngành hàng này', 'Cannot disable {cls}: {n} active products still belong to it'],
    'err.SPECIES_GROUP_OFF': ['Nhóm {group} chưa được bật', 'The group {group} is not enabled'],
    'err.SPECIES_NAMES': ['Cần nhập tên loài bằng cả tiếng Việt và tiếng Anh', 'Enter the species name in both Vietnamese and English'],
  });
  const activeInClass = (cls) => P.where('products', (p) => p.type === 'FINISHED' && p.status === 'ACTIVE' && p.productClass === cls).length;
  K.saveIndustry = ({ classes, groups }) => {
    P.requireCan('tenant.policy.manage');
    const tenant = P.tenant();
    const nextClasses = P.PRODUCT_CLASSES.filter((c) => (classes || []).includes(c)), nextGroups = P.SPECIES_GROUPS.filter((g) => (groups || []).includes(g));
    if (!nextClasses.length) P.fail('PROFILE_NO_CLASS');
    if (!nextGroups.length) P.fail('PROFILE_NO_GROUP');
    const before = { productClasses: P.industry.classes(tenant), speciesGroups: P.industry.groups(tenant) };
    const blocked = before.productClasses.filter((c) => !nextClasses.includes(c)).find((c) => activeInClass(c) > 0);
    if (blocked) P.fail('PROFILE_CLASS_IN_USE', { cls: T('pc.' + blocked), n: activeInClass(blocked) });
    const keys = auditChanges('TENANT_INDUSTRY_CHANGED', tenant, before, { productClasses: nextClasses, speciesGroups: nextGroups });
    Object.assign(tenant, { productClasses: nextClasses, speciesGroups: nextGroups, updatedAt: P.now() });
    P.store.save();
    return keys;
  };
  K.addSpecies = ({ group, vi, en }) => {
    P.requireCan('tenant.policy.manage');
    const tenant = P.tenant();
    if (!P.industry.groups(tenant).includes(group)) P.fail('SPECIES_GROUP_OFF', { group: group ? T('sg.' + group) : '—' });
    if (!String(vi || '').trim() || !String(en || '').trim()) P.fail('SPECIES_NAMES');
    const row = { code: 'T_' + String(Date.now()).slice(-8), group, name: { vi: vi.trim(), en: en.trim() } };
    tenant.customSpecies = (tenant.customSpecies || []).concat(row);
    tenant.updatedAt = P.now();
    P.audit('TENANT_SPECIES_ADDED', 'tenant', tenant.id, { key: 'customSpecies', old: null, new: row.name.vi + ' / ' + row.name.en, group });
    P.store.save();
    return row;
  };
  function industryTab(t) {
    const draft = P.vs('ka.ind:' + t.id, { classes: P.industry.classes(t).slice(), groups: P.industry.groups(t).slice() });
    const flip = (list, v) => { const i = list.indexOf(v); if (i >= 0) list.splice(i, 1); else list.push(v); P.render(); };
    const card = (list, code, prefix, extra) => h('label', { class: 'ind-card' + (list.includes(code) ? ' on' : '') },
      h('input', { type: 'checkbox', checked: list.includes(code), onchange: () => flip(list, code) }),
      h('span', null, h('strong', null, T(prefix + code)), extra ? h('small', { class: 'muted' }, extra) : null));
    const usage = (c) => { const n = activeInClass(c); return [T('pc.d.' + c), n ? ' · ' + T('ka.ind.inUse', { n }) : ''].join(''); };
    const speciesOf = (g) => P.industry.allSpecies(t).filter((x) => x.group === g).map((x) => P.L(x.name)).join(', ');
    const preset = (k) => UI.btn(T('preset.' + k), () => { draft.classes = P.PRESETS[k].classes.slice(); draft.groups = P.PRESETS[k].groups.slice(); P.render(); }, 'ghost');
    const save = () => P.cmd('tenant.industry.update', () => { report(K.saveIndustry(draft)); P.vsSet('ka.ind:' + t.id, undefined); });
    const add = P.vs('ka.ind.add:' + t.id, { group: P.industry.groups(t)[0], vi: '', en: '' });
    return [
      UI.section(null, [
        h('p', { class: 'muted' }, T('ka.ind.sub')),
        h('div', { class: 'ind-presets' }, h('span', { class: 'muted' }, T('ka.ind.presets') + ':'), Object.keys(P.PRESETS).map(preset)),
        h('h3', { class: 'form-heading' }, T('ka.ind.classes')),
        h('div', { class: 'ind-grid' }, P.PRODUCT_CLASSES.map((c) => card(draft.classes, c, 'pc.', usage(c)))),
        h('h3', { class: 'form-heading' }, T('ka.ind.groups')),
        h('div', { class: 'ind-grid' }, P.SPECIES_GROUPS.map((g) => card(draft.groups, g, 'sg.', speciesOf(g)))),
        h('div', { class: 'form-actions' }, UI.btn(T('c.save'), save, 'primary')),
      ]),
      UI.section(T('ka.ind.custom'), [
        h('p', { class: 'muted' }, T('ka.ind.customHint')),
        h('div', { class: 'ind-add' },
          h('label', { class: 'field' }, h('span', { class: 'si-label' }, T('ka.ind.group')), K.select(add.group, P.industry.groups(t).map((g) => ({ value: g, label: T('sg.' + g) })), (v) => { add.group = v; })),
          h('label', { class: 'field' }, h('span', { class: 'si-label' }, T('ka.ind.nameVi')), K.input(add.vi, (v) => { add.vi = v; })),
          h('label', { class: 'field' }, h('span', { class: 'si-label' }, T('ka.ind.nameEn')), K.input(add.en, (v) => { add.en = v; })),
          UI.btn(T('ka.ind.addSpecies'), () => P.cmd('tenant.species.add', () => { const row = K.addSpecies(add); UI.toast(T('ka.ind.added', { name: P.L(row.name) })); P.vsSet('ka.ind.add:' + t.id, undefined); }), 'primary')),
      ]),
    ];
  }

  const settingLabel = (key) => (P.i18n.has('ka.set.' + key) ? T('ka.set.' + key) : key);
  const codeLabel = (c) => (P.i18n.has('pc.' + c) ? T('pc.' + c) : P.i18n.has('sg.' + c) ? T('sg.' + c) : c);
  const showVal = (v) => (Array.isArray(v) ? v.map(codeLabel).join(', ') : K.show(v));
  function historyTab() {
    const rows = P.where('auditEvents', (a) => ['TENANT_POLICY_CHANGED', 'TENANT_PROFILE_CHANGED', 'TENANT_BRAND_CHANGED', 'TENANT_INDUSTRY_CHANGED', 'TENANT_SPECIES_ADDED'].includes(a.action));
    return UI.section(null, UI.table({ key: 'ka.set.hist', rows, cols: [
      K.col('occurredAt', 'ka.set.at', { render: (a) => P.fmt.datetime(a.occurredAt) }), K.col('actorUserId', 'ka.set.by', { render: (a) => P.userName(a.actorUserId) }),
      K.col('key', 'ka.set.key', { render: (a) => settingLabel(a.meta.key) }), K.col('old', 'ka.set.old', { render: (a) => showVal(a.meta.old) }), K.col('new', 'ka.set.new', { render: (a) => h('strong', null, showVal(a.meta.new)) }),
    ] }));
  }
  function settingsPage() {
    const t = P.tenant();
    return UI.page({ title: T('nav.ka.settings'), subtitle: T('ka.set.sub'), body: UI.tabs([
      { key: 'policy', label: T('ka.set.policy'), render: () => policyTab(t) },
      { key: 'profile', label: T('ka.set.profile'), render: () => profileTab(t) },
      { key: 'brand', label: T('ka.set.brand'), render: () => brandTab(t) },
      { key: 'industry', label: T('ka.set.industry'), render: () => industryTab(t) },
      { key: 'history', label: T('ka.set.history'), render: historyTab },
    ], 'ka.settings') });
  }

  // ---- organization ----------------------------------------------------------
  const ORG = { read: 'tenant.org.manage', create: 'tenant.org.manage', update: 'tenant.org.manage' };
  K.editCol = (key, perm) => ({ key: 'x', label: '', render: (r) => (P.can(perm) ? UI.btn(T('c.edit'), () => P.editEntity(key, r), 'ghost') : '') });
  const userField = (name) => ({ name, type: 'select', options: K.userOptions, render: (r) => P.userName(r[name]) });
  const userCol = (name) => ({ key: name, label: () => P.tf(name), render: (r) => P.userName(r[name]) });
  K.userField = userField; K.userCol = userCol;
  function noCycle(vals, row) {
    let cur = vals.parentId, steps = 0;
    while (cur && steps++ < 30) {
      if (row && cur === row.id) P.fail('ORG_CYCLE');
      cur = (P.get('departments', cur) || {}).parentId;
    }
  }
  P.entity({ key: 'legalEntity', collection: 'legalEntities', path: 'legal-entities', perm: ORG, detail: false, title: (r) => r.name,
    columns: ['code', 'name', 'taxId', 'address', K.editCol('legalEntity', ORG.update)],
    fields: [{ name: 'code', required: true }, { name: 'name', required: true, wide: true }, { name: 'taxId', required: true }, { name: 'address', wide: true }] });
  P.entity({ key: 'department', collection: 'departments', path: 'departments', perm: ORG, detail: false,
    columns: ['code', 'name', 'parentId', userCol('managerUserId'), K.editCol('department', ORG.update)],
    fields: [{ name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'parentId', type: 'ref', collection: 'departments' }, { name: 'legalEntityId', type: 'ref', collection: 'legalEntities' }, userField('managerUserId')],
    beforeCreate: (v) => noCycle(v), beforeUpdate: noCycle });
  P.entity({ key: 'factory', collection: 'factories', path: 'factories', perm: ORG, detail: false,
    columns: ['code', 'name', 'legalEntityId', 'address', K.editCol('factory', ORG.update)],
    fields: [{ name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'legalEntityId', type: 'ref', collection: 'legalEntities', required: true }, { name: 'address', wide: true }] });

  const li = (label, kids) => h('li', { style: 'margin:3px 0' }, label, kids && kids.length ? h('ul', { style: 'margin:4px 0 6px;padding-left:20px' }, kids) : null);
  const coded = (r, extra) => [h('strong', null, r.code), ' ', P.L(r.name), extra ? h('span', { class: 'muted' }, '  ' + extra) : null];
  function deptNode(d, all, heads, depth) {
    const kids = depth > 12 ? [] : all.filter((x) => x.parentId === d.id);
    return li(coded(d, heads[d.id] ? T('ka.org.heads', { n: heads[d.id].length }) : null), kids.map((k) => deptNode(k, all, heads, depth + 1)));
  }
  function entityNode(le) {
    const sites = P.where('factories', (f) => f.legalEntityId === le.id).concat(P.where('warehouses', (w) => w.legalEntityId === le.id));
    return li(coded(le, le.taxId), sites.map((s) => li(coded(s))));
  }
  function treeTab() {
    const depts = P.all('departments'), heads = P.groupBy(P.all('employees'), 'departmentId');
    const roots = depts.filter((d) => !d.parentId || !depts.some((x) => x.id === d.parentId));
    return UI.grid(2,
      UI.section(T('ka.org.sites'), h('ul', { style: 'margin:0;padding-left:18px' }, li(h('strong', null, P.tenant().name), P.all('legalEntities').map(entityNode)))),
      UI.section(T('ka.org.units'), h('ul', { style: 'margin:0;padding-left:18px' }, roots.map((d) => deptNode(d, depts, heads, 0)))));
  }
  const orgList = (key) => () => {
    const def = P.entities[key];
    return UI.section(null, P.rel(key, P.all(def.collection), def.columns, { key: 'ka.org.' + key }), [UI.btn('+ ' + T('ent.' + key), () => P.createEntity(key, null, () => P.render()), 'primary')]);
  };
  function orgPage() {
    const tab = (key) => ({ key, label: T('ent.' + key + '.pl'), count: P.all(P.entities[key].collection).length, render: orgList(key) });
    return UI.page({ title: T('nav.ka.org'), subtitle: T('ka.org.sub'), body: UI.tabs([{ key: 'tree', label: T('ka.org.tree'), render: treeTab }, tab('legalEntity'), tab('department'), tab('factory')], 'ka.org') });
  }

  P.page({ path: 'settings', perm: 'tenant.policy.manage', render: settingsPage, nav: { section: 'admin', order: 10, label: 'nav.ka.settings' } });
  P.page({ path: 'organization', perm: 'tenant.org.manage', render: orgPage, nav: { section: 'admin', order: 11, label: 'nav.ka.org' } });
})(window.P);

(function (P) {
  const UI = P.ui, h = P.h, T = P.t, K = P.kernel;
  K.addI18n({
    'ka.usr.sub': ['Thành viên của doanh nghiệp, loại thành viên, trạng thái và vai trò. Thay đổi vai trò luôn được ghi nhật ký.', 'Tenant members with their membership type, status and roles. Role changes are always audited.'],
    'ka.usr.members': ['Thành viên', 'Members'], 'ka.usr.sessions': ['Phiên đăng nhập', 'Sessions'], 'ka.usr.invite': ['Mời người dùng', 'Invite user'],
    'ka.usr.memberType': ['Loại thành viên', 'Membership type'], 'ka.usr.roles': ['Vai trò', 'Roles'], 'ka.usr.actions': ['Thao tác…', 'Actions…'],
    'ka.usr.changeRoles': ['Đổi vai trò', 'Change roles'], 'ka.usr.suspend': ['Tạm ngưng thành viên', 'Suspend membership'], 'ka.usr.reactivate': ['Kích hoạt lại', 'Reactivate'],
    'ka.usr.accept': ['Chấp nhận lời mời (mô phỏng)', 'Accept invitation (simulated)'], 'ka.usr.revokeSessions': ['Thu hồi mọi phiên đăng nhập', 'Revoke all sessions'],
    'ka.usr.revoked': ['Đã thu hồi {n} phiên đăng nhập', '{n} sessions revoked'], 'ka.usr.invited': ['Đã gửi lời mời đến {name}', 'Invitation sent to {name}'],
    'ka.usr.restricted': ['Chỉ đọc (đang trong thời gian báo trước)', 'Read-only (notice period)'], 'ka.usr.locale': ['Ngôn ngữ', 'Language'],
    'ka.usr.device': ['Thiết bị', 'Device'], 'ka.usr.client': ['Ứng dụng', 'Client'], 'ka.usr.ip': ['Địa chỉ IP (đã che)', 'IP address (masked)'], 'ka.usr.lastSeen': ['Hoạt động gần nhất', 'Last seen'],
    'ka.dev.WEB': ['Trình duyệt', 'Web browser'], 'ka.dev.MOBILE': ['Ứng dụng di động', 'Mobile app'],
    'st.INVITED': ['Đã mời', 'Invited'], 'st.PLATFORM': ['Nền tảng', 'Platform'],
    'ka.role.sub': ['Vai trò mẫu chỉ để xem. Doanh nghiệp tự ghép vai trò riêng từ các quyền chi tiết.', 'Seeded roles are read-only. Tenants compose their own roles from granular permissions.'],
    'ka.role.matrix': ['Ma trận vai trò × quyền', 'Role × permission matrix'], 'ka.role.custom': ['Vai trò tự định nghĩa', 'Custom roles'], 'ka.role.checker': ['Người này làm được gì?', 'What can this person do?'], 'ka.role.sod': ['Phân tách nhiệm vụ', 'Separation of duties'],
    'ka.role.resource': ['Nhóm quyền', 'Resource'], 'ka.role.full': ['Toàn quyền', 'All'], 'ka.role.group': ['Nhóm vai trò', 'Role group'],
    'ka.role.g.all': ['Tất cả vai trò', 'All roles'], 'ka.role.g.admin': ['Quản trị', 'Administration'], 'ka.role.g.sales': ['Kinh doanh và chăm sóc', 'Sales and care'], 'ka.role.g.ops': ['Vận hành', 'Operations'],
    'ka.role.g.fin': ['Tài chính', 'Finance'], 'ka.role.g.dealer': ['Cổng đại lý', 'Dealer portal'], 'ka.role.g.custom': ['Tự định nghĩa', 'Custom'],
    'ka.role.new': ['Tạo vai trò', 'New role'], 'ka.role.code': ['Mã vai trò', 'Role code'], 'ka.role.name': ['Tên vai trò', 'Role name'], 'ka.role.scope': ['Phạm vi dữ liệu', 'Data scope'], 'ka.role.perms': ['Quyền', 'Permissions'],
    'ka.role.members': ['Số thành viên', 'Members'], 'ka.role.delete': ['Xóa vai trò', 'Delete role'], 'ka.role.codeHint': ['Chữ in hoa, số và dấu gạch dưới, ví dụ KEY_ACCOUNT_LEAD', 'Capital letters, digits and underscores, for example KEY_ACCOUNT_LEAD'],
    'ka.role.none': ['Chưa có vai trò tự định nghĩa', 'No custom roles yet'],
    'ka.scope.all': ['Toàn doanh nghiệp', 'Whole tenant'], 'ka.scope.team': ['Bản thân và cấp dưới', 'Self and reports'], 'ka.scope.assigned': ['Đại lý được phân công', 'Assigned dealers'], 'ka.scope.dealer': ['Đại lý của mình', 'Own dealer account'], 'ka.scope.none': ['Không có dữ liệu kinh doanh', 'No business data'],
    'ka.chk.user': ['Người dùng', 'User'], 'ka.chk.perm': ['Quyền cần kiểm tra', 'Permission to check'], 'ka.chk.allowed': ['ĐƯỢC PHÉP', 'ALLOWED'], 'ka.chk.denied': ['BỊ TỪ CHỐI', 'DENIED'],
    'ka.chk.reason': ['Lý do', 'Reason'], 'ka.chk.via': ['Vai trò cấp quyền', 'Granted by role'], 'ka.chk.grant': ['Quyền khớp', 'Matching grant'], 'ka.chk.flag': ['Cờ hạn chế', 'Restricted flag'], 'ka.chk.status': ['Trạng thái thành viên', 'Membership status'],
    'ka.chk.r.GRANTED': ['Vai trò đang hiệu lực cấp quyền này trong phạm vi dữ liệu nêu trên', 'An active role grants this permission within the data scope shown'],
    'ka.chk.r.NO_MEMBERSHIP': ['Người dùng không phải thành viên của doanh nghiệp đang chọn', 'The user is not a member of the active tenant'],
    'ka.chk.r.MEMBERSHIP_INACTIVE': ['Tư cách thành viên không ở trạng thái hoạt động', 'The membership is not active'],
    'ka.chk.r.NO_ROLE_GRANTS': ['Không vai trò nào của người dùng có quyền này', 'None of the user’s roles grants this permission'],
    'ka.chk.r.RESTRICTED': ['Thành viên đang bị hạn chế: chỉ còn quyền đọc', 'The member is restricted and keeps read access only'],
    'ka.sod.sub': ['Mặc định bật. Mỗi lần tắt hoặc bật lại đều cần lý do và được ghi nhật ký.', 'Enabled by default. Disabling or re-enabling a rule needs a reason and is audited.'],
    'ka.sod.rule': ['Quy tắc', 'Rule'], 'ka.sod.enabled': ['Đang áp dụng', 'Enforced'], 'ka.sod.disable': ['Tắt', 'Disable'], 'ka.sod.enable': ['Bật lại', 'Re-enable'],
    'ka.sod.PO': ['Người lập đơn mua hàng ≠ người duyệt', 'Purchase order creator ≠ approver'], 'ka.sod.GR_ADJ': ['Người nhập kho ≠ người duyệt điều chỉnh tồn', 'Goods receipt operator ≠ stock adjustment approver'],
    'ka.sod.PROD_QA': ['Công nhân sản xuất ≠ QA xuất xưởng', 'Production operator ≠ QA release approver'], 'ka.sod.QC_QA': ['Kiểm nghiệm viên ≠ QA xuất xưởng', 'QC analyst ≠ QA release approver'],
    'ka.sod.FORMULA': ['Người soạn công thức ≠ người duyệt công thức', 'Formula author ≠ formula approver'], 'ka.sod.JOURNAL': ['Người lập bút toán ≠ người ghi sổ', 'Journal creator ≠ poster'],
    'ka.sod.PAYMENT': ['Người lập lệnh chi ≠ người duyệt chi', 'Payment creator ≠ approver'], 'ka.sod.DISCOUNT': ['Người xin chiết khấu ≠ người duyệt', 'Discount requester ≠ approver'],
    'ka.sod.COMMISSION': ['Người tính hoa hồng ≠ người duyệt', 'Commission calculator ≠ approver'], 'ka.sod.HANDOVER': ['Người kế nhiệm ≠ người duyệt bàn giao', 'Handover successor ≠ handover approver'],
    'ka.sod.DOCUMENT': ['Người soạn tài liệu ≠ người phê duyệt tài liệu', 'Document author ≠ document approver'], 'ka.sod.EXPORT': ['Người yêu cầu xuất dữ liệu nhạy cảm ≠ người duyệt', 'Sensitive export requester ≠ approver'],
    'ka.sup.sub': ['Quản trị nền tảng không có quyền xem dữ liệu kinh doanh. Doanh nghiệp chủ động cấp quyền hỗ trợ có thời hạn, có lý do và có thể thu hồi bất cứ lúc nào.', 'Platform administrators cannot see business data. The tenant grants time-limited support access with a reason and can revoke it at any time.'],
    'ka.sup.grant': ['Cấp quyền hỗ trợ', 'Grant support access'], 'ka.sup.hours': ['Thời hạn (giờ)', 'Duration (hours)'], 'ka.sup.scope': ['Phạm vi', 'Scope'], 'ka.sup.grantee': ['Người được cấp', 'Grantee'],
    'ka.sup.grantedBy': ['Người cấp', 'Granted by'], 'ka.sup.expires': ['Hết hạn lúc', 'Expires'], 'ka.sup.revoke': ['Thu hồi', 'Revoke'], 'ka.sup.active': ['Đang có một quyền hỗ trợ hiệu lực đến {at}', 'A support grant is active until {at}'],
    'ka.sup.noneActive': ['Hiện không có quyền hỗ trợ nào đang hiệu lực', 'No support access is active right now'],
    'ka.sup.scope.DIAGNOSTICS': ['Chẩn đoán kỹ thuật (không xem dữ liệu kinh doanh)', 'Technical diagnostics (no business data)'], 'ka.sup.scope.CONFIGURATION': ['Cấu hình và tích hợp', 'Configuration and integrations'], 'ka.sup.scope.FULL': ['Hỗ trợ đầy đủ, có xem dữ liệu kinh doanh', 'Full support including business data'],
    'ntf.supportGranted': ['{tenant} đã cấp quyền hỗ trợ trong {hours} giờ', '{tenant} granted support access for {hours} hours'],
    'ntf.supportRevoked': ['{tenant} đã thu hồi quyền hỗ trợ', '{tenant} revoked support access'],
    'err.ROLE_REQUIRED': ['Thành viên phải có ít nhất một vai trò', 'A member needs at least one role'],
    'err.ROLE_NOT_ASSIGNABLE': ['Không thể gán vai trò {role} tại đây', 'The role {role} cannot be assigned here'],
    'err.LAST_ADMIN_ROLE': ['Bạn không thể tự gỡ vai trò quản trị cuối cùng của chính mình', 'You cannot remove your own last administrator role'],
    'err.OWNER_ONLY': ['Chỉ chủ doanh nghiệp mới được trao vai trò chủ doanh nghiệp', 'Only a tenant owner may grant the tenant owner role'],
    'err.SELF_SUSPEND': ['Bạn không thể tự tạm ngưng tài khoản của mình', 'You cannot suspend your own membership'],
    'err.ROLE_CODE_FORMAT': ['Mã vai trò chỉ gồm chữ in hoa, số và dấu gạch dưới (3–32 ký tự)', 'A role code uses capital letters, digits and underscores (3–32 characters)'],
    'err.PERM_NOT_GRANTABLE': ['Quyền {perm} không thể đưa vào vai trò tự định nghĩa', 'The permission {perm} cannot be put in a custom role'],
    'err.ROLE_IN_USE': ['Vai trò đang được gán cho {n} thành viên', 'The role is still assigned to {n} members'],
    'err.ROLE_SEEDED': ['Vai trò mẫu {role} không thể sửa hoặc xóa', 'The seeded role {role} cannot be changed or deleted'],
    'err.GRANT_DURATION': ['Thời hạn cấp quyền phải từ 1 đến 72 giờ', 'A grant must last between 1 and 72 hours'],
  });

  K.ago = (hours) => new Date(Date.now() - hours * 36e5).toISOString();
  K.ahead = (hours) => new Date(Date.now() + hours * 36e5).toISOString();
  const SES = (id, userId, device, client, ip, hours) => ({ id, userId, device, client, ipMasked: ip, startedAt: K.ago(hours + 30), lastSeenAt: K.ago(hours), status: 'ACTIVE' });
  P.store.seed('userSessions', () => [
    SES('ses1', 'u_owner', 'WEB', 'Chrome · Windows', '113.161.•••.••', 0.2), SES('ses2', 'u_admin', 'WEB', 'Edge · Windows', '113.161.•••.••', 0.1), SES('ses3', 'u_s1', 'MOBILE', 'Android 14', '171.244.•••.••', 3),
    SES('ses4', 'u_s1', 'WEB', 'Chrome · Windows', '14.161.•••.••', 26), SES('ses5', 'u_agent', 'MOBILE', 'iOS 18', '27.72.•••.••', 5), SES('ses6', 'u_qa', 'WEB', 'Firefox · macOS', '113.161.•••.••', 1.5), SES('ses7', 'u_wh', 'MOBILE', 'Android 13', '10.20.•••.••', 0.6),
  ]);
  P.store.seed('customRoles', []);
  P.store.seed('supportAccessGrants', []);

  // ---- members -----------------------------------------------------------
  const ADMIN = ['TENANT_OWNER', 'TENANT_ADMIN'];
  const isAdmin = (r) => ADMIN.includes(r);
  const member = (userId) => P.membership(userId) || P.fail('NOT_FOUND');
  const roleName = (r) => P.tAny(['role.' + r]);
  K.roleName = roleName;
  const endSessions = (userId) => {
    const open = P.where('userSessions', (s) => s.userId === userId && s.status === 'ACTIVE');
    for (const s of open) P.update('userSessions', s.id, { status: 'REVOKED', revokedAt: P.now() });
    return open.length;
  };
  K.setRoles = (userId, roles, reason) => {
    P.requireCan('tenant.user.manage');
    const m = member(userId), old = m.roles.slice();
    roles = Array.from(new Set(roles || []));
    if (!roles.length) P.fail('ROLE_REQUIRED');
    const bad = roles.find((r) => !P.roles.all[r] || r === 'PLATFORM_ADMIN');
    if (bad) P.fail('ROLE_NOT_ASSIGNABLE', { role: bad });
    if (userId === P.session.userId && old.some(isAdmin) && !roles.some(isAdmin)) P.fail('LAST_ADMIN_ROLE');
    if (roles.includes('TENANT_OWNER') && !old.includes('TENANT_OWNER') && !P.hasRole('TENANT_OWNER')) P.fail('OWNER_ONLY');
    m.roles = roles;
    P.audit('ROLE_CHANGED', 'user', userId, { old, new: roles, reason: reason || null });
    P.store.save();
  };
  K.suspendMember = (userId, reason) => {
    P.requireCan('tenant.user.manage');
    if (userId === P.session.userId) P.fail('SELF_SUSPEND');
    const m = member(userId);
    if (m.status !== 'ACTIVE') P.fail('INVALID_TRANSITION', { from: P.ts(m.status), cmd: T('cmd.suspend') });
    m.status = 'SUSPENDED'; m.suspendedAt = P.now();
    P.audit('MEMBERSHIP_SUSPENDED', 'user', userId, { reason: reason || null, sessions: endSessions(userId) });
    P.store.save();
  };
  K.reactivateMember = (userId) => {
    P.requireCan('tenant.user.manage');
    const m = member(userId);
    if (!['SUSPENDED', 'INVITED'].includes(m.status)) P.fail('INVALID_TRANSITION', { from: P.ts(m.status), cmd: T('cmd.activate') });
    P.audit('MEMBERSHIP_REACTIVATED', 'user', userId, { old: m.status, new: 'ACTIVE' });
    m.status = 'ACTIVE';
    P.store.save();
  };
  K.revokeSessions = (userId, reason) => {
    P.requireCan('tenant.user.manage');
    const n = endSessions(userId);
    P.audit('SESSIONS_REVOKED', 'user', userId, { count: n, reason: reason || null });
    return n;
  };
  K.inviteUser = ({ name, email, type, roles, locale }) => {
    P.requireCan('tenant.user.manage');
    if (P.db.users.some((u) => P.norm(u.email) === P.norm(email))) P.fail('DUPLICATE', { what: email });
    const bad = (roles || []).find((r) => !P.roles.all[r] || r === 'PLATFORM_ADMIN' || (r === 'TENANT_OWNER' && !P.hasRole('TENANT_OWNER')));
    if (bad) P.fail('ROLE_NOT_ASSIGNABLE', { role: bad });
    if (!roles || !roles.length) P.fail('ROLE_REQUIRED');
    const user = P.insert('users', { name, email, locale: locale || P.tenant().defaultLocale || 'vi', memberships: [{ tenantId: P.session.tenantId, type: type || 'EMPLOYEE', roles: roles.slice(), status: 'INVITED', invitedAt: P.now() }] });
    P.audit('USER_INVITED', 'user', user.id, { type: type || 'EMPLOYEE', roles });
    return user;
  };

  const assignable = () => Object.keys(P.roles.all).filter((r) => r !== 'PLATFORM_ADMIN').map((r) => ({ value: r, label: roleName(r) }));
  const reasonField = { name: 'reason', type: 'textarea', required: true };
  const rolesDialog = (u) => UI.formModal({ title: T('ka.usr.changeRoles') + ' — ' + u.name, wide: true,
    fields: [{ name: 'roles', label: () => T('ka.usr.roles'), type: 'multi', options: assignable, required: true }, reasonField], values: { roles: P.membership(u.id).roles.slice() },
    onSubmit: (v) => P.cmd('tenant.user.setRoles', () => { K.setRoles(u.id, v.roles, v.reason); UI.toast(T('c.saved')); }) });
  const inviteDialog = () => UI.formModal({ title: T('ka.usr.invite'), wide: true,
    fields: [{ name: 'name', required: true }, { name: 'email', required: true }, { name: 'type', label: () => T('ka.usr.memberType'), type: 'select', options: ['EMPLOYEE', 'AGENT'], default: 'EMPLOYEE', required: true },
      { name: 'locale', label: () => T('ka.usr.locale'), type: 'select', options: P.i18n.locales, optPrefix: 'loc.', default: 'vi', required: true }, { name: 'roles', label: () => T('ka.usr.roles'), type: 'multi', options: assignable, required: true }],
    onSubmit: (v) => P.cmd('tenant.user.invite', () => { K.inviteUser(v); UI.toast(T('ka.usr.invited', { name: v.name })); }) });
  const ask = (title, text, cmd, fn) => UI.confirm({ title, text, reason: true, danger: true, onYes: (reason) => P.cmd(cmd, () => fn(reason)) });
  function memberActions(u) {
    const m = P.membership(u.id);
    return UI.menu(T('ka.usr.actions'), [
      { label: T('ka.usr.changeRoles'), run: () => rolesDialog(u) },
      m.status === 'ACTIVE' ? { label: T('ka.usr.suspend'), run: () => ask(T('ka.usr.suspend'), u.name, 'tenant.user.suspend', (r) => { K.suspendMember(u.id, r); UI.toast(T('c.saved')); }) } : null,
      m.status === 'SUSPENDED' ? { label: T('ka.usr.reactivate'), run: () => P.cmd('tenant.user.reactivate', () => { K.reactivateMember(u.id); UI.toast(T('c.saved')); }) } : null,
      m.status === 'INVITED' ? { label: T('ka.usr.accept'), run: () => P.cmd('tenant.user.reactivate', () => { K.reactivateMember(u.id); UI.toast(T('c.saved')); }) } : null,
      { label: T('ka.usr.revokeSessions'), run: () => ask(T('ka.usr.revokeSessions'), u.name, 'tenant.user.revokeSessions', (r) => UI.toast(T('ka.usr.revoked', { n: K.revokeSessions(u.id, r) }), 'warn')) },
      { label: T('ka.role.checker'), run: () => { Object.assign(P.vs('ka.chk', {}), { userId: u.id }); P.vsSet('tab:ka.roles', 'checker'); P.go('#/portal/roles'); } },
    ]);
  }
  function membersTab() {
    const rows = P.usersInTenant().filter((u) => P.membership(u.id).type !== 'PLATFORM');
    const ms = (u) => P.membership(u.id);
    return UI.section(null, UI.table({ key: 'ka.users', rows, cols: [
      K.col('name', 'f.name', { render: (u) => h('strong', null, u.name) }), K.col('email', 'f.email'),
      K.col('type', 'ka.usr.memberType', { value: (u) => ms(u).type, render: (u) => UI.badge(ms(u).type, null, 'info') }),
      K.col('status', 'f.status', { value: (u) => ms(u).status, render: (u) => [UI.badge(ms(u).status), ms(u).restricted ? h('div', { class: 'muted' }, T('ka.usr.restricted')) : null] }),
      K.col('roles', 'ka.usr.roles', { value: (u) => ms(u).roles.map(roleName).join(', ') }),
      K.col('ses', 'ka.usr.sessions', { align: 'right', value: (u) => P.where('userSessions', (s) => s.userId === u.id && s.status === 'ACTIVE').length }),
      K.col('x', null, { render: memberActions }),
    ] }), [UI.btn('+ ' + T('ka.usr.invite'), inviteDialog, 'primary')]);
  }
  function sessionsTab() {
    return UI.section(null, UI.table({ key: 'ka.sessions', rows: P.all('userSessions'), cols: [
      K.col('userId', 'f.userId', { value: (s) => P.userName(s.userId) }), K.col('device', 'ka.usr.device', { render: (s) => T('ka.dev.' + s.device) }), K.col('client', 'ka.usr.client'), K.col('ipMasked', 'ka.usr.ip'),
      K.col('lastSeenAt', 'ka.usr.lastSeen', { render: (s) => P.fmt.datetime(s.lastSeenAt) }), K.col('status', 'f.status', { render: (s) => UI.badge(s.status) }),
      K.col('x', null, { render: (s) => (s.status === 'ACTIVE' ? UI.btn(T('ka.usr.revokeSessions'), () => ask(T('ka.usr.revokeSessions'), P.userName(s.userId), 'tenant.user.revokeSessions', (r) => UI.toast(T('ka.usr.revoked', { n: K.revokeSessions(s.userId, r) }), 'warn')), 'danger') : '') }),
    ] }));
  }
  const usersPage = () => UI.page({ title: T('nav.ka.users'), subtitle: T('ka.usr.sub'), body: UI.tabs([
    { key: 'members', label: T('ka.usr.members'), count: P.usersInTenant().length, render: membersTab },
    { key: 'sessions', label: T('ka.usr.sessions'), count: P.where('userSessions', (s) => s.status === 'ACTIVE').length, render: sessionsTab },
  ], 'ka.users') });

  // ---- role catalogue ----------------------------------------------------
  const GROUPS = {
    admin: ['TENANT_OWNER', 'TENANT_ADMIN', 'COMPLIANCE_OFFICER', 'HR_MANAGER', 'PLATFORM_ADMIN'], sales: ['SALES_DIRECTOR', 'AREA_MANAGER', 'SALES_REP', 'INDEPENDENT_AGENT', 'DEALER_CARE'],
    ops: ['PROCUREMENT_OFFICER', 'PROCUREMENT_MANAGER', 'WAREHOUSE_OPERATOR', 'WAREHOUSE_MANAGER', 'PRODUCTION_PLANNER', 'PRODUCTION_OPERATOR', 'QC_ANALYST', 'QA_APPROVER', 'REGULATORY_OFFICER', 'MAINTENANCE_TECH'],
    fin: ['FINANCE_CONTROLLER', 'ACCOUNTANT'], dealer: ['DEALER_OWNER', 'DEALER_STAFF'],
  };
  const customCodes = () => Object.keys(P.roles.all).filter((r) => P.roles.all[r].custom);
  const rolesIn = (group) => (group === 'all' ? Object.keys(P.roles.all) : group === 'custom' ? customCodes() : GROUPS[group].filter((r) => P.roles.all[r]));
  const granted = (g, perm) => g === '*' || g === perm || (g.endsWith('.*') && perm.startsWith(g.slice(0, -1)));
  K.permCatalogue = () => Array.from(new Set(Object.keys(P.roles.all).flatMap((r) => P.roles.all[r].perms))).filter((p) => p !== '*' && !p.startsWith('platform.')).sort();
  function cell(role, res) {
    const perms = P.roles.all[role].perms;
    if (perms.includes('*') || perms.includes(res + '.*')) return UI.badge('YES', T('ka.role.full'), 'good');
    const some = perms.filter((p) => p.startsWith(res + '.')).map((p) => p.slice(res.length + 1));
    return some.length ? h('span', { style: 'font-size:11px' }, some.join(', ')) : h('span', { class: 'muted' }, '·');
  }
  function matrixTab() {
    const group = P.vs('ka.role.group', 'admin');
    const roles = rolesIn(group);
    const rows = Array.from(new Set(K.permCatalogue().map((p) => p.split('.')[0]))).map((id) => ({ id }));
    const options = ['admin', 'sales', 'ops', 'fin', 'dealer', 'custom', 'all'].map((g) => ({ value: g, label: T('ka.role.g.' + g) }));
    return UI.section(null, [UI.note(T('ka.role.sub')), UI.table({ key: 'ka.matrix.' + group, pageSize: 80, rows,
      cols: [K.col('id', 'ka.role.resource', { render: (r) => h('code', null, r.id) })].concat(roles.map((role) => ({ key: role, label: roleName(role) + (P.roles.all[role].custom ? ' *' : ''), render: (r) => cell(role, r.id) }))) })],
    [K.select(group, options, (v) => P.vsSet('ka.role.group', v))]);
  }

  function applyRole(row) {
    P.roles.define(row.code, { scope: row.scope, perms: row.perms.slice(), custom: true });
    P.i18n.add({ ['role.' + row.code]: [row.name.vi, row.name.en || row.name.vi] });
  }
  K.defineRole = ({ code, name, scope, perms }) => {
    P.requireCan('tenant.role.manage');
    code = String(code || '').trim().toUpperCase();
    if (!/^[A-Z][A-Z0-9_]{2,31}$/.test(code)) P.fail('ROLE_CODE_FORMAT');
    const existing = P.find('customRoles', (r) => r.code === code);
    if (P.roles.all[code] && !existing) P.fail('ROLE_SEEDED', { role: code });
    perms = Array.from(new Set(perms || [])).sort();
    const catalogue = K.permCatalogue();
    const bad = perms.find((p) => !catalogue.includes(p));
    if (bad) P.fail('PERM_NOT_GRANTABLE', { perm: bad });
    if (!perms.length) P.fail('REQUIRED_FIELD', { field: T('ka.role.perms') });
    const data = { code, name: { vi: name.vi, en: name.en || '' }, scope: scope || 'assigned', perms };
    P.audit('CUSTOM_ROLE_SAVED', 'role', code, { old: existing ? existing.perms : null, new: perms, scope: data.scope });
    const row = existing ? P.update('customRoles', existing.id, data) : P.insert('customRoles', data);
    applyRole(row);
    return row;
  };
  K.deleteRole = (code) => {
    P.requireCan('tenant.role.manage');
    const row = P.find('customRoles', (r) => r.code === code);
    if (!row) P.fail('ROLE_SEEDED', { role: code });
    const n = P.db.users.filter((u) => (u.memberships || []).some((m) => m.roles.includes(code))).length;
    if (n) P.fail('ROLE_IN_USE', { n });
    P.remove('customRoles', row.id);
    delete P.roles.all[code];
    P.audit('CUSTOM_ROLE_DELETED', 'role', code, { old: row.perms, new: null });
  };
  P.onBoot(() => (P.db.customRoles || []).forEach(applyRole));

  const roleDialog = (row) => UI.formModal({ title: row ? T('c.edit') + ' ' + row.code : T('ka.role.new'), wide: true, values: row ? Object.assign({}, row, { perms: row.perms.slice(), name: Object.assign({}, row.name) }) : { scope: 'assigned', perms: [] },
    fields: [
      { name: 'code', label: () => T('ka.role.code'), required: true, readonly: !!row, hint: () => T('ka.role.codeHint') },
      { name: 'scope', label: () => T('ka.role.scope'), type: 'select', options: ['all', 'team', 'assigned'], optPrefix: 'ka.scope.', required: true },
      { name: 'name', label: () => T('ka.role.name'), type: 'i18n', required: true },
      { name: 'perms', label: () => T('ka.role.perms'), type: 'multi', required: true, options: () => K.permCatalogue().map((p) => ({ value: p, label: p })) },
    ],
    onSubmit: (v) => P.cmd('tenant.role.define', () => { K.defineRole(v); UI.toast(T('c.saved')); }) });
  function customTab() {
    const rows = P.all('customRoles');
    const members = (r) => P.usersInTenant().filter((u) => P.membership(u.id).roles.includes(r.code)).length;
    return UI.section(null, rows.length ? UI.table({ key: 'ka.custom', rows, cols: [
      K.col('code', 'ka.role.code', { render: (r) => h('code', null, r.code) }), K.col('name', 'ka.role.name', { value: (r) => P.L(r.name) }), K.col('scope', 'ka.role.scope', { render: (r) => T('ka.scope.' + r.scope) }),
      K.col('perms', 'ka.role.perms', { render: (r) => h('span', { style: 'font-size:11px' }, r.perms.join(', ')) }), K.col('members', 'ka.role.members', { align: 'right', value: members }),
      K.col('x', null, { render: (r) => h('div', { class: 'actions' }, UI.btn(T('c.edit'), () => roleDialog(r), 'ghost'), UI.btn(T('ka.role.delete'), () => UI.confirm({ title: T('ka.role.delete'), text: r.code, danger: true, onYes: () => P.cmd('tenant.role.delete', () => { K.deleteRole(r.code); UI.toast(T('c.saved')); }) }), 'danger')) }),
    ] }) : UI.empty(T('ka.role.none')), [UI.btn('+ ' + T('ka.role.new'), () => roleDialog(null), 'primary')]);
  }

  const scopeOf = (roles) => ['all', 'team', 'assigned', 'dealer'].find((s) => roles.some((r) => P.roles.all[r] && P.roles.all[r].scope === s)) || 'none';
  // the same decision P.can makes, with the reason spelled out
  K.explain = (userId, perm) => {
    const m = P.membership(userId);
    if (!m) return { allowed: false, reason: 'NO_MEMBERSHIP', roles: [], grants: [], scope: 'none', restricted: false, status: null };
    const roles = m.roles.filter((r) => P.rolesCan([r], perm));
    const grants = roles.map((r) => P.roles.all[r].perms.find((g) => granted(g, perm)));
    const readOnly = /(^|\.)read(_\w+)?$/.test(perm);
    const reason = m.status !== 'ACTIVE' ? 'MEMBERSHIP_INACTIVE' : !roles.length ? 'NO_ROLE_GRANTS' : m.restricted && !readOnly ? 'RESTRICTED' : 'GRANTED';
    return { allowed: reason === 'GRANTED', reason, roles, grants, scope: scopeOf(m.roles), restricted: !!m.restricted, status: m.status };
  };
  function checkerTab() {
    const st = P.vs('ka.chk', {});
    st.userId = st.userId || P.session.userId; st.perm = st.perm || 'dealer.export';
    const d = K.explain(st.userId, st.perm);
    const users = P.usersInTenant().map((u) => ({ value: u.id, label: u.name + ' — ' + P.membership(u.id).roles.map(roleName).join(', ') }));
    return UI.section(null, [
      h('div', { class: 'form-grid' },
        h('div', { class: 'field' }, h('label', null, T('ka.chk.user')), K.select(st.userId, users, (v) => { st.userId = v; })),
        h('div', { class: 'field' }, h('label', null, T('ka.chk.perm')), K.select(st.perm, K.permCatalogue().map((p) => ({ value: p, label: p })), (v) => { st.perm = v; }))),
      UI.note([h('strong', null, T(d.allowed ? 'ka.chk.allowed' : 'ka.chk.denied') + ': '), h('code', null, st.perm), ' — ', T('ka.chk.r.' + d.reason)], d.allowed ? 'good' : 'bad'),
      UI.kv([
        [T('ka.chk.status'), d.status ? UI.badge(d.status) : null], [T('ka.chk.via'), d.roles.map(roleName).join(', ')], [T('ka.chk.grant'), d.grants.length ? h('code', null, d.grants.join(', ')) : null],
        [T('ka.role.scope'), T('ka.scope.' + d.scope)], [T('ka.chk.flag'), UI.yesno(d.restricted)],
      ]),
    ]);
  }

  const SOD = ['PO', 'GR_ADJ', 'PROD_QA', 'QC_QA', 'FORMULA', 'JOURNAL', 'PAYMENT', 'DISCOUNT', 'COMMISSION', 'HANDOVER', 'DOCUMENT', 'EXPORT'];
  K.sodEnabled = (code) => !P.setting('sodDisabled', []).includes(code);
  K.setSodRule = (code, enabled, reason) => {
    const off = P.setting('sodDisabled', []).filter((c) => c !== code).concat(enabled ? [] : [code]).sort();
    K.savePolicy({ sodDisabled: off });
    P.audit('SOD_RULE_CHANGED', 'sodRule', code, { old: !enabled, new: enabled, reason });
  };
  function sodTab() {
    const toggle = (r, on) => UI.confirm({ title: T(on ? 'ka.sod.enable' : 'ka.sod.disable'), text: T('ka.sod.' + r.id), reason: true, danger: !on, onYes: (reason) => P.cmd('tenant.sod.toggle', () => { K.setSodRule(r.id, on, reason); UI.toast(T('c.saved')); }) });
    return UI.section(null, [UI.note(T('ka.sod.sub'), 'warn'), UI.table({ key: 'ka.sod', search: false, pageSize: 20, rows: SOD.map((id) => ({ id })), cols: [
      K.col('id', 'f.code', { render: (r) => h('code', null, r.id) }), K.col('rule', 'ka.sod.rule', { render: (r) => T('ka.sod.' + r.id) }), K.col('on', 'ka.sod.enabled', { render: (r) => UI.yesno(K.sodEnabled(r.id)) }),
      K.col('x', null, { render: (r) => (!P.can('tenant.policy.manage') ? '' : K.sodEnabled(r.id) ? UI.btn(T('ka.sod.disable'), () => toggle(r, false), 'danger') : UI.btn(T('ka.sod.enable'), () => toggle(r, true))) }),
    ] })]);
  }
  const rolesPage = () => UI.page({ title: T('nav.ka.roles'), subtitle: T('ka.role.sub'), body: UI.tabs([
    { key: 'matrix', label: T('ka.role.matrix'), render: matrixTab }, { key: 'custom', label: T('ka.role.custom'), count: P.all('customRoles').length, render: customTab },
    { key: 'checker', label: T('ka.role.checker'), render: checkerTab }, { key: 'sod', label: T('ka.role.sod'), render: sodTab },
  ], 'ka.roles') });

  // ---- platform support access (TENANT-008) -------------------------------
  const live = (g) => g.status === 'ACTIVE' && g.expiresAt > P.now();
  const platformUser = () => P.db.users.find((u) => (u.memberships || []).some((m) => m.roles.includes('PLATFORM_ADMIN')));
  K.supportActive = (tenantId) => (P.db.supportAccessGrants || []).find((g) => g.tenantId === (tenantId || P.session.tenantId) && live(g)) || null;
  K.sweepGrants = () => {
    const due = P.where('supportAccessGrants', (g) => g.status === 'ACTIVE' && g.expiresAt <= P.now());
    for (const g of due) {
      P.update('supportAccessGrants', g.id, { status: 'EXPIRED', endedAt: g.expiresAt });
      P.audit('SUPPORT_ACCESS_EXPIRED', 'supportAccessGrant', g.id, { system: true });
    }
    return due.length;
  };
  K.grantSupport = ({ hours, reason, scope }) => {
    P.requireCan('tenant.support.manage');
    K.sweepGrants();
    hours = Number(hours);
    if (!(hours >= 1 && hours <= 72)) P.fail('GRANT_DURATION');
    if (!String(reason || '').trim()) P.fail('REQUIRED_FIELD', { field: P.tf('reason') });
    if (K.supportActive()) P.fail('DUPLICATE', { what: T('nav.ka.support') });
    const grantee = platformUser() || P.fail('NOT_FOUND');
    const g = P.insert('supportAccessGrants', { no: P.nextNo('SUP'), granteeUserId: grantee.id, scope: scope || 'DIAGNOSTICS', reason, hours, grantedBy: P.session.userId, grantedAt: P.now(), expiresAt: K.ahead(hours), status: 'ACTIVE' });
    P.audit('SUPPORT_ACCESS_GRANTED', 'supportAccessGrant', g.id, { grantee: grantee.id, scope: g.scope, hours, reason });
    P.notify({ to: grantee.id, key: 'ntf.supportGranted', params: { tenant: P.tenant().name, hours } });
    return g;
  };
  K.revokeSupport = (id, reason) => {
    P.requireCan('tenant.support.manage');
    const g = P.get('supportAccessGrants', id);
    if (!g || g.status !== 'ACTIVE') P.fail('INVALID_TRANSITION', { from: g ? P.ts(g.status) : '', cmd: T('ka.sup.revoke') });
    P.update('supportAccessGrants', id, { status: 'REVOKED', endedAt: P.now(), revokedBy: P.session.userId, revokeReason: reason || null });
    P.audit('SUPPORT_ACCESS_REVOKED', 'supportAccessGrant', id, { reason: reason || null });
    P.notify({ to: g.granteeUserId, key: 'ntf.supportRevoked', params: { tenant: P.tenant().name } });
  };
  P.onBoot(() => { const due = (P.db.supportAccessGrants || []).filter((g) => g.status === 'ACTIVE' && g.expiresAt <= P.now()); for (const g of due) Object.assign(g, { status: 'EXPIRED', endedAt: g.expiresAt }); });
  function supportPage() {
    K.sweepGrants();
    const active = K.supportActive();
    const grant = () => UI.formModal({ title: T('ka.sup.grant'), intro: T('ka.sup.sub'),
      fields: [{ name: 'scope', label: () => T('ka.sup.scope'), type: 'select', options: ['DIAGNOSTICS', 'CONFIGURATION', 'FULL'], optPrefix: 'ka.sup.scope.', default: 'DIAGNOSTICS', required: true }, { name: 'hours', label: () => T('ka.sup.hours'), type: 'number', default: 4, min: 1, required: true }, reasonField],
      onSubmit: (v) => P.cmd('tenant.support.grant', () => { K.grantSupport(v); UI.toast(T('c.saved')); }) });
    return UI.page({ title: T('nav.ka.support'), subtitle: T('ka.sup.sub'), actions: [active ? null : UI.btn('+ ' + T('ka.sup.grant'), grant, 'primary')], body: [
      UI.note(active ? T('ka.sup.active', { at: P.fmt.datetime(active.expiresAt) }) : T('ka.sup.noneActive'), active ? 'warn' : 'good'),
      UI.section(null, UI.table({ key: 'ka.support', rows: P.all('supportAccessGrants'), cols: [
        K.col('no', 'f.no'), K.col('grantee', 'ka.sup.grantee', { value: (g) => P.userName(g.granteeUserId) }), K.col('scope', 'ka.sup.scope', { render: (g) => T('ka.sup.scope.' + g.scope) }), K.col('reason', 'f.reason'),
        K.col('grantedBy', 'ka.sup.grantedBy', { value: (g) => P.userName(g.grantedBy) }), K.col('expiresAt', 'ka.sup.expires', { render: (g) => P.fmt.datetime(g.expiresAt) }), K.col('status', 'f.status', { render: (g) => UI.badge(g.status) }),
        K.col('x', null, { render: (g) => (g.status === 'ACTIVE' ? UI.btn(T('ka.sup.revoke'), () => ask(T('ka.sup.revoke'), g.no, 'tenant.support.revoke', (r) => { K.revokeSupport(g.id, r); UI.toast(T('c.saved')); }), 'danger') : '') }),
      ] })),
    ] });
  }

  P.page({ path: 'users', perm: 'tenant.user.manage', render: usersPage, nav: { section: 'admin', order: 12, label: 'nav.ka.users' } });
  P.page({ path: 'roles', perm: 'tenant.role.manage', render: rolesPage, nav: { section: 'admin', order: 13, label: 'nav.ka.roles' } });
  P.page({ path: 'support-access', perm: 'tenant.support.manage', render: supportPage, nav: { section: 'admin', order: 14, label: 'nav.ka.support' } });
})(window.P);

(function (P) {
  const UI = P.ui, h = P.h, T = P.t, K = P.kernel;
  K.addI18n({
    'ka.aud.sub': ['Nhật ký chỉ ghi thêm: không có thao tác sửa hay xóa. Nội dung lưu bằng mã và định danh nên hiển thị đúng ở mọi ngôn ngữ.', 'The log is append-only: there is no edit or delete. Entries store codes and identifiers, so they read correctly in any language.'],
    'ka.aud.business': ['Hoạt động nghiệp vụ', 'Business activity'], 'ka.aud.security': ['Kiểm toán bảo mật', 'Security audit'],
    'ka.aud.actor': ['Người thực hiện', 'Actor'], 'ka.aud.action': ['Hành động', 'Action'], 'ka.aud.entityType': ['Loại đối tượng', 'Entity type'], 'ka.aud.entityId': ['Mã đối tượng', 'Entity ID'],
    'ka.aud.when': ['Thời điểm', 'When'], 'ka.aud.from': ['Từ ngày', 'From date'], 'ka.aud.trace': ['Mã truy vết', 'Trace'], 'ka.aud.meta': ['Dữ liệu thay đổi', 'Change metadata'],
    'ka.aud.anyActor': ['Mọi người thực hiện', 'Any actor'], 'ka.aud.anyType': ['Mọi loại đối tượng', 'Any entity type'], 'ka.aud.actionPh': ['Lọc theo mã hành động', 'Filter by action code'],
    'ka.aud.export': ['Xuất CSV', 'Export CSV'], 'ka.aud.clear': ['Bỏ lọc', 'Clear filters'], 'ka.aud.openTrace': ['Mở vết xử lý', 'Open trace'], 'ka.aud.noTrace': ['Không gắn với vết xử lý nào', 'Not linked to a trace'],
    'ka.aud.kind': ['Phân loại', 'Category'], 'ka.aud.corrFilter': ['Đang lọc theo mã truy vết {id}', 'Filtered by trace {id}'],
    'ka.exp.sub': ['Quyền xuất tách khỏi quyền xem. Xuất dữ liệu nhạy cảm cần người khác phê duyệt và đường tải có thời hạn.', 'Export permission is separate from read permission. Sensitive exports need approval by someone else and get an expiring download link.'],
    'ka.exp.request': ['Yêu cầu xuất dữ liệu nhạy cảm', 'Request a sensitive export'], 'ka.exp.dataset': ['Bộ dữ liệu', 'Data set'], 'ka.exp.rows': ['Số dòng', 'Rows'], 'ka.exp.sensitive': ['Nhạy cảm', 'Sensitive'],
    'ka.exp.linkExpires': ['Đường tải hết hạn', 'Link expires'], 'ka.exp.masked': ['Che trường cá nhân', 'Mask personal fields'], 'ka.exp.locale': ['Ngôn ngữ tiêu đề cột', 'Header language'],
    'ka.ds.DEALER_CONTACTS_PII': ['Người liên hệ của đại lý (có số điện thoại, email)', 'Dealer contacts (with phone and email)'], 'ka.ds.PRICE_LISTS': ['Bảng giá và chiết khấu', 'Price lists and discounts'],
    'ka.ds.COMMISSION': ['Hoa hồng bán hàng', 'Sales commission'], 'ka.ds.PAYROLL': ['Bảng lương', 'Payroll'],
    'ntf.exportApproval': ['Yêu cầu xuất dữ liệu nhạy cảm cần duyệt: {dataset}', 'Sensitive export waiting for approval: {dataset}'],
    'ntf.exportApproved': ['Yêu cầu xuất dữ liệu {dataset} đã được duyệt', 'Export request {dataset} was approved'], 'ntf.exportRejected': ['Yêu cầu xuất dữ liệu {dataset} bị từ chối', 'Export request {dataset} was rejected'],
    'ent.controlledDocument': ['Tài liệu kiểm soát', 'Controlled document'], 'ent.controlledDocument.pl': ['Tài liệu kiểm soát', 'Controlled documents'],
    'ka.doc.sub': ['Quy trình (SOP), tiêu chuẩn và thỏa thuận có phiên bản, phê duyệt bằng chữ ký điện tử, ngày hiệu lực và xác nhận đã đọc.', 'SOPs, specifications and agreements with versions, e-signed approval, effective dates and read acknowledgement.'],
    'st.SOP': ['Quy trình thao tác chuẩn (SOP)', 'Standard operating procedure'], 'st.SPECIFICATION': ['Tiêu chuẩn chất lượng', 'Specification'], 'st.AGREEMENT': ['Thỏa thuận / hợp đồng mẫu', 'Agreement'], 'st.EFFECTIVE': ['Đang hiệu lực', 'Effective'],
    'f.docType': ['Loại tài liệu', 'Document type'], 'f.revision': ['Phiên bản', 'Revision'], 'f.effectiveDate': ['Ngày hiệu lực', 'Effective date'], 'f.reviewDate': ['Ngày rà soát lại', 'Next review'],
    'f.audienceRoles': ['Vai trò phải đọc', 'Roles that must read'], 'f.summary': ['Tóm tắt', 'Summary'],
    'cmd.controlledDocument.submit': ['Gửi xem xét', 'Submit for review'], 'cmd.controlledDocument.approve': ['Phê duyệt và ban hành', 'Approve and make effective'], 'cmd.controlledDocument.reject': ['Trả lại bản nháp', 'Return to draft'],
    'cmd.controlledDocument.retire': ['Hủy hiệu lực', 'Make obsolete'], 'cmd.controlledDocument.revise': ['Tạo phiên bản mới', 'Create new revision'], 'cmd.controlledDocument.acknowledge': ['Tôi đã đọc và hiểu', 'I have read and understood'],
    'cmd.controlledDocument.supersede': ['Bị thay thế bởi phiên bản mới', 'Superseded by a newer revision'],
    'tab.acks': ['Xác nhận đã đọc', 'Read acknowledgement'], 'tab.revisions': ['Các phiên bản', 'Revisions'], 'tab.files': ['Tệp đính kèm', 'Attachments'],
    'ka.doc.ackAt': ['Đã xác nhận lúc', 'Acknowledged at'], 'ka.doc.ackPending': ['Chưa xác nhận', 'Not yet acknowledged'], 'ka.doc.ackProgress': ['{done}/{total} người đã xác nhận', '{done} of {total} people have acknowledged'],
    'ka.doc.mustRead': ['Bạn cần đọc và xác nhận tài liệu này.', 'You need to read and acknowledge this document.'], 'ka.doc.revised': ['Đã tạo bản nháp phiên bản {rev}', 'Draft revision {rev} created'],
    'ntf.documentEffective': ['Tài liệu {code} đã có hiệu lực, vui lòng đọc và xác nhận', 'Document {code} is now effective; please read and acknowledge it'],
    'ka.att.sub': ['Tệp gắn với đối tượng nghiệp vụ. Mọi tệp được quét mã độc trước khi lưu và có thời hạn lưu giữ.', 'Files attached to business objects. Every file is malware-scanned before storage and carries a retention date.'],
    'ka.att.add': ['Thêm tệp', 'Add file'], 'ka.att.fileName': ['Tên tệp', 'File name'], 'ka.att.entity': ['Gắn với', 'Attached to'], 'ka.att.size': ['Dung lượng (KB)', 'Size (KB)'], 'ka.att.scan': ['Quét mã độc', 'Malware scan'],
    'ka.att.retention': ['Lưu đến', 'Retain until'], 'ka.att.uploadedBy': ['Người tải lên', 'Uploaded by'], 'ka.att.link': ['Tạo đường tải', 'Get link'], 'ka.att.linkMade': ['Đã tạo đường tải có chữ ký, hết hạn sau 15 phút', 'A signed download link was created; it expires in 15 minutes'],
    'ka.att.CLEAN': ['Sạch', 'Clean'],
    'err.MALWARE_DETECTED': ['Tệp {file} bị chặn: phát hiện nội dung nguy hiểm', 'The file {file} was blocked: unsafe content detected'],
  });

  // ---- audit log: read-only by construction ---------------------------------
  const SECURITY = /^(ACCESS_|EXPORT_DENIED|BULK_EXPORT|DATA_EXPORT|ROLE_|CUSTOM_ROLE|MEMBERSHIP_|SESSIONS_|SUPPORT_ACCESS|TENANT_|PII_|USER_INVITED|SOD_|ELECTRONIC_SIGNATURE|NEGATIVE_STOCK_ATTEMPT|INTEGRATION_|ISOLATION_)/;
  const classify = (a) => (SECURITY.test(a.action) ? 'SECURITY' : 'BUSINESS');
  const matches = (a, f) => (!f.kind || classify(a) === f.kind) && (!f.actor || a.actorUserId === f.actor) && (!f.entityType || a.entityType === f.entityType)
    && (!f.action || P.norm(a.action).includes(P.norm(f.action))) && (!f.from || a.occurredAt.slice(0, 10) >= f.from) && (!f.corr || a.correlationId === f.corr);
  K.auditApi = Object.freeze({ list: (f) => P.where('auditEvents', (a) => matches(a, f || {})), get: (id) => P.get('auditEvents', id), classify });
  K.liveInput = (key, value, set, attrs) => h('input', Object.assign({ class: 'inp', value: value || '', 'data-focus': key, oninput: (e) => { set(e.target.value); P.keepFocus(key, e.target); P.render(); } }, attrs || {}));
  K.traceLink = (id) => (id ? UI.link(id.slice(0, 12) + '…', '#/portal/observe/traces/' + id) : h('span', { class: 'muted' }, '—'));

  function auditDetail(a) {
    UI.modal({ title: a.action, wide: true, body: [
      UI.kv([[T('ka.aud.when'), P.fmt.datetime(a.occurredAt)], [T('ka.aud.actor'), P.userName(a.actorUserId)], [T('ka.aud.kind'), T(classify(a) === 'SECURITY' ? 'ka.aud.security' : 'ka.aud.business')],
        [T('ka.aud.entityType'), a.entityType], [T('ka.aud.entityId'), a.entityId], [T('ka.aud.trace'), a.correlationId ? h('code', null, a.correlationId) : T('ka.aud.noTrace')]]),
      h('h3', { class: 'form-heading' }, T('ka.aud.meta')), K.pre(JSON.stringify(a.meta || {}, null, 2)),
    ], footer: [a.correlationId ? UI.btn(T('ka.aud.openTrace'), () => { UI.close(); P.go('#/portal/observe/traces/' + a.correlationId); }, 'primary') : null, UI.btn(T('c.close'), () => UI.close(), 'ghost')] });
  }
  const auditCols = () => [
    K.col('occurredAt', 'ka.aud.when', { render: (a) => P.fmt.datetime(a.occurredAt), text: (a) => a.occurredAt }),
    K.col('actorUserId', 'ka.aud.actor', { value: (a) => P.userName(a.actorUserId) }), K.col('action', 'ka.aud.action', { render: (a) => h('div', null, P.auditLabel(a.action), h('div', null, h('code', { class: 'muted' }, a.action))) }),
    K.col('entityType', 'ka.aud.entityType'), K.col('entityId', 'ka.aud.entityId'), K.col('correlationId', 'ka.aud.trace', { render: (a) => K.traceLink(a.correlationId) }),
  ];
  function auditPage() {
    const f = P.vs('ka.aud.f', { actor: '', action: '', entityType: '', from: '', corr: '' });
    const all = P.all('auditEvents');
    const uniq = (key) => Array.from(new Set(all.map((a) => a[key]).filter(Boolean))).sort();
    const rows = (kind) => K.auditApi.list(Object.assign({ kind }, f));
    const bar = h('div', { class: 'actions', style: 'margin-bottom:10px' },
      K.select(f.actor, uniq('actorUserId').map((id) => ({ value: id, label: P.userName(id) })), (v) => { f.actor = v; }, T('ka.aud.anyActor')),
      K.select(f.entityType, uniq('entityType').map((t) => ({ value: t, label: t })), (v) => { f.entityType = v; }, T('ka.aud.anyType')),
      K.liveInput('ka.aud.action', f.action, (v) => { f.action = v; }, { placeholder: T('ka.aud.actionPh'), style: 'max-width:220px' }),
      h('input', { class: 'inp', type: 'date', 'aria-label': T('ka.aud.from'), value: f.from, style: 'max-width:160px', onchange: (e) => { f.from = e.target.value; P.render(); } }),
      UI.btn(T('ka.aud.clear'), () => { Object.assign(f, { actor: '', action: '', entityType: '', from: '', corr: '' }); P.render(); }, 'ghost'));
    const tab = (kind, label) => ({ key: kind, label: T(label), count: rows(kind).length, render: () => UI.section(null, UI.table({ key: 'ka.aud.' + kind, rows: rows(kind), cols: auditCols(), onRow: auditDetail, search: false })) });
    const exportNow = () => P.exportCsv('audit-log', 'data.export', auditCols().map((c) => ({ key: c.key, label: c.label(), text: (a) => (c.key === 'actorUserId' ? P.userName(a.actorUserId) : a[c.key]) })), rows(null));
    return UI.page({ title: T('nav.ka.audit'), subtitle: T('ka.aud.sub'), actions: [UI.btn(T('ka.aud.export'), exportNow, 'ghost')],
      body: [f.corr ? UI.note(T('ka.aud.corrFilter', { id: f.corr.slice(0, 12) }), 'info') : null, bar, UI.tabs([tab('BUSINESS', 'ka.aud.business'), tab('SECURITY', 'ka.aud.security')], 'ka.audit')] });
  }

  // ---- export log and approval of sensitive exports -------------------------
  const DATASETS = { DEALER_CONTACTS_PII: 'dealerContacts', PRICE_LISTS: 'priceLists', COMMISSION: 'commissionStatements', PAYROLL: 'payrollRuns' };
  const datasetName = (name) => (P.i18n.has('ka.ds.' + name) ? T('ka.ds.' + name) : name);
  const exportStatus = (r) => (r.status === 'APPROVED' && r.expiresAt && r.expiresAt <= P.now() ? 'EXPIRED' : r.status);
  K.requestExport = ({ dataset, reason, masked }) => {
    P.requireCan('data.export');
    if (!DATASETS[dataset]) P.fail('NOT_FOUND');
    const row = P.insert('dataExports', { name: dataset, sensitive: true, masked: masked !== false, reason, rows: P.all(DATASETS[dataset]).length, locale: P.locale, requestedBy: P.session.userId, status: 'PENDING_APPROVAL' });
    P.audit('DATA_EXPORT_REQUESTED', 'dataExport', row.id, { dataset, rows: row.rows, masked: row.masked });
    const approvers = P.usersInTenant().filter((u) => u.id !== P.session.userId && K.explain(u.id, 'data.export_approve').allowed);
    P.notify({ to: approvers.map((u) => u.id), key: 'ntf.exportApproval', params: { dataset }, link: '#/portal/exports' });
    return row;
  };
  K.decideExport = (id, decision, reason) => {
    P.requireCan('data.export_approve');
    const row = P.get('dataExports', id);
    if (!row || row.status !== 'PENDING_APPROVAL') P.fail('INVALID_TRANSITION', { from: row ? P.ts(row.status) : '', cmd: P.ts(decision) });
    if (K.sodEnabled('EXPORT')) P.sod(row, ['requestedBy']);
    P.update('dataExports', id, { status: decision, decidedBy: P.session.userId, decidedAt: P.now(), decisionReason: reason || null, expiresAt: decision === 'APPROVED' ? K.ahead(24) : null });
    P.audit('DATA_EXPORT_' + decision, 'dataExport', id, { dataset: row.name, reason: reason || null });
    P.notify({ to: row.requestedBy, key: decision === 'APPROVED' ? 'ntf.exportApproved' : 'ntf.exportRejected', params: { dataset: row.name }, link: '#/portal/exports' });
  };
  const canSeeExports = () => P.canAny(['audit.read', 'data.export', 'data.export_approve']);
  function exportsPage() {
    if (!canSeeExports()) return UI.page({ title: T('err.FORBIDDEN_TITLE'), body: UI.empty(T('err.FORBIDDEN', { perm: 'data.export' })) });
    const rows = P.where('dataExports', (r) => P.canAny(['audit.read', 'data.export_approve']) || r.requestedBy === P.session.userId);
    const request = () => UI.formModal({ title: T('ka.exp.request'), intro: T('ka.exp.sub'),
      fields: [{ name: 'dataset', label: () => T('ka.exp.dataset'), type: 'select', options: Object.keys(DATASETS), optPrefix: 'ka.ds.', required: true }, { name: 'masked', label: () => T('ka.exp.masked'), type: 'bool', default: true }, { name: 'reason', type: 'textarea', required: true }],
      onSubmit: (v) => P.cmd('export.request', () => { K.requestExport(v); UI.toast(T('c.saved')); }) });
    const decide = (r, decision) => UI.confirm({ title: P.ts(decision), text: datasetName(r.name), reason: decision === 'REJECTED', danger: decision === 'REJECTED', onYes: (reason) => P.cmd('export.' + decision.toLowerCase(), () => { K.decideExport(r.id, decision, reason); UI.toast(T('c.saved')); }) });
    return UI.page({ title: T('nav.ka.exports'), subtitle: T('ka.exp.sub'), actions: [P.can('data.export') ? UI.btn('+ ' + T('ka.exp.request'), request, 'primary') : null], body: UI.section(null, UI.table({ key: 'ka.exports', rows, cols: [
      K.col('createdAt', 'f.createdAt', { render: (r) => P.fmt.datetime(r.createdAt) }), K.col('name', 'ka.exp.dataset', { value: (r) => datasetName(r.name) }), K.col('rows', 'ka.exp.rows', { align: 'right' }),
      K.col('requestedBy', 'f.requestedBy', { value: (r) => P.userName(r.requestedBy) }), K.col('sensitive', 'ka.exp.sensitive', { render: (r) => UI.yesno(!!r.sensitive) }), K.col('locale', 'ka.exp.locale'),
      K.col('status', 'f.status', { render: (r) => UI.badge(exportStatus(r)) }), K.col('expiresAt', 'ka.exp.linkExpires', { render: (r) => P.fmt.datetime(r.expiresAt) }),
      K.col('x', null, { render: (r) => (r.status === 'PENDING_APPROVAL' && P.can('data.export_approve') ? h('div', { class: 'actions' }, UI.btn(T('cmd.approve'), () => decide(r, 'APPROVED'), 'primary'), UI.btn(T('cmd.reject'), () => decide(r, 'REJECTED'), 'danger')) : r.decidedBy ? h('span', { class: 'muted' }, P.userName(r.decidedBy)) : '') }),
    ] })) });
  }

  // ---- controlled documents -------------------------------------------------
  const DOC = (id, code, vi, en, docType, revision, status, departmentId, audienceRoles, extra) => Object.assign({ id, code, title: { vi, en }, docType, revision, status, departmentId, audienceRoles, ownerUserId: 'u_qa', createdBy: 'u_qa', approvedBy: status === 'EFFECTIVE' || status === 'OBSOLETE' ? 'u_owner' : null, effectiveDate: status === 'EFFECTIVE' ? P.days(-120) : null, reviewDate: P.days(245), summary: { vi: '', en: '' }, statusHistory: [] }, extra || {});
  P.store.seed('controlledDocuments', () => [
    DOC('doc1', 'SOP-GMP-001', 'Vệ sinh thiết bị và nhà xưởng theo GMP', 'GMP cleaning of equipment and premises', 'SOP', 3, 'EFFECTIVE', 'dep_prod', ['PRODUCTION_OPERATOR', 'QC_ANALYST', 'MAINTENANCE_TECH']),
    DOC('doc1b', 'SOP-GMP-001', 'Vệ sinh thiết bị và nhà xưởng theo GMP', 'GMP cleaning of equipment and premises', 'SOP', 2, 'OBSOLETE', 'dep_prod', ['PRODUCTION_OPERATOR'], { effectiveDate: P.days(-700) }),
    DOC('doc2', 'SOP-PRD-004', 'Cân và cấp phát nguyên liệu', 'Weighing and dispensing of materials', 'SOP', 2, 'EFFECTIVE', 'dep_prod', ['PRODUCTION_OPERATOR', 'WAREHOUSE_OPERATOR']),
    DOC('doc3', 'SOP-QA-002', 'Xuất xưởng lô thành phẩm', 'Release of finished batches', 'SOP', 4, 'IN_REVIEW', 'dep_qa', ['QA_APPROVER', 'QC_ANALYST'], { submittedBy: 'u_qa' }),
    DOC('doc4', 'SOP-QA-007', 'Thu hồi sản phẩm', 'Product recall', 'SOP', 1, 'EFFECTIVE', 'dep_qa', ['QA_APPROVER', 'REGULATORY_OFFICER', 'SALES_DIRECTOR', 'WAREHOUSE_MANAGER']),
    DOC('doc5', 'SOP-KD-003', 'Bàn giao đại lý khi nhân sự nghỉ việc', 'Dealer handover when a salesperson leaves', 'SOP', 1, 'DRAFT', 'dep_sales', ['SALES_DIRECTOR', 'AREA_MANAGER', 'SALES_REP'], { ownerUserId: 'u_sd', createdBy: 'u_admin' }),
    DOC('doc6', 'TC-AMOX50', 'Tiêu chuẩn thành phẩm Amoxi-K 50%', 'Finished product specification, Amoxi-K 50%', 'SPECIFICATION', 2, 'EFFECTIVE', 'dep_qc', ['QC_ANALYST', 'QA_APPROVER']),
    DOC('doc7', 'HD-DL-2026', 'Mẫu hợp đồng đại lý 2026', 'Dealer agreement template 2026', 'AGREEMENT', 1, 'EFFECTIVE', 'dep_sales', ['SALES_DIRECTOR', 'AREA_MANAGER'], { ownerUserId: 'u_sd' }),
  ]);
  P.store.seed('documentAcks', () => [['doc1', 'u_op'], ['doc1', 'u_qc'], ['doc2', 'u_op'], ['doc2', 'u_wh'], ['doc4', 'u_qa'], ['doc4', 'u_ra'], ['doc6', 'u_qc'], ['doc7', 'u_sd']].map(([documentId, userId], i) => ({ id: 'ack' + i, documentId, userId, acknowledgedAt: K.ago(200 + i * 30) })));
  P.store.seed('attachments', () => [
    { id: 'att1', fileName: 'SOP-GMP-001-r3.pdf', entityType: 'controlledDocument', entityId: 'doc1', sizeKb: 412, scanStatus: 'CLEAN', uploadedBy: 'u_qa', retentionUntil: P.days(1800) },
    { id: 'att2', fileName: 'SOP-QA-007-phu-luc-mau-thong-bao.docx', entityType: 'controlledDocument', entityId: 'doc4', sizeKb: 88, scanStatus: 'CLEAN', uploadedBy: 'u_ra', retentionUntil: P.days(1800) },
    { id: 'att3', fileName: 'GCN-TY-2201.pdf', entityType: 'dealerAccount', entityId: 'd1', sizeKb: 230, scanStatus: 'CLEAN', uploadedBy: 'u_s1', retentionUntil: P.days(900) },
  ]);

  const audience = (d) => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m.status === 'ACTIVE' && m.type === 'EMPLOYEE' && (d.audienceRoles || []).some((r) => m.roles.includes(r)); });
  const ackOf = (d, userId) => P.find('documentAcks', (a) => a.documentId === d.id && a.userId === userId);
  const mustAck = (d) => d.status === 'EFFECTIVE' && audience(d).some((u) => u.id === P.session.userId) && !ackOf(d, P.session.userId);
  const ackCount = (d) => audience(d).filter((u) => ackOf(d, u.id)).length;
  K.addAttachment = ({ fileName, entityType, entityId, sizeKb }) => {
    P.requireCan('document.create');
    if (/\.(exe|bat|scr|js|vbs)$/i.test(fileName)) { P.audit('ATTACHMENT_BLOCKED', entityType, entityId, { reason: 'MALWARE' }); P.fail('MALWARE_DETECTED', { file: fileName }); }
    const row = P.insert('attachments', { fileName, entityType, entityId, sizeKb: Number(sizeKb) || 0, scanStatus: 'CLEAN', uploadedBy: P.session.userId, retentionUntil: P.days(1825) });
    P.audit('ATTACHMENT_ADDED', entityType, entityId, { attachmentId: row.id });
    return row;
  };
  const targetLabel = (a) => { const def = P.entities[a.entityType]; return def ? [T('ent.' + a.entityType), ': ', P.linkTo(a.entityType, a.entityId) || a.entityId] : (a.entityType || '') + ' ' + (a.entityId || ''); };
  const attachDialog = (preset) => UI.formModal({ title: T('ka.att.add'), values: preset || {},
    fields: [{ name: 'fileName', label: () => T('ka.att.fileName'), required: true }, { name: 'entityType', label: () => T('ka.att.entity'), type: 'select', required: true, options: () => Object.keys(P.entities).filter((k) => P.i18n.has('ent.' + k)).map((k) => ({ value: k, label: T('ent.' + k) })) },
      { name: 'entityId', label: () => T('ka.aud.entityId'), required: true }, { name: 'sizeKb', label: () => T('ka.att.size'), type: 'number', min: 1, default: 120 }],
    onSubmit: (v) => P.cmd('attachment.add', () => { K.addAttachment(v); UI.toast(T('c.saved')); }) });
  const attachTable = (rows, key) => UI.table({ key, rows, cols: [
    K.col('fileName', 'ka.att.fileName', { render: (a) => h('strong', null, a.fileName) }), K.col('entity', 'ka.att.entity', { render: targetLabel }), K.col('sizeKb', 'ka.att.size', { align: 'right', render: (a) => P.fmt.num(a.sizeKb) }),
    K.col('scanStatus', 'ka.att.scan', { render: (a) => UI.badge('PASS', T('ka.att.' + a.scanStatus), 'good') }), K.col('uploadedBy', 'ka.att.uploadedBy', { value: (a) => P.userName(a.uploadedBy) }),
    K.col('retentionUntil', 'ka.att.retention', { render: (a) => P.fmt.date(a.retentionUntil) }), K.col('x', null, { render: () => UI.btn(T('ka.att.link'), () => UI.toast(T('ka.att.linkMade')), 'ghost') }),
  ] });
  const attachmentsPage = () => UI.page({ title: T('nav.ka.attachments'), subtitle: T('ka.att.sub'), actions: [P.can('document.create') ? UI.btn('+ ' + T('ka.att.add'), () => attachDialog(), 'primary') : null], body: UI.section(null, attachTable(P.all('attachments'), 'ka.att')) });

  P.entity({
    key: 'controlledDocument', collection: 'controlledDocuments', path: 'documents', nav: { section: 'admin', order: 20 }, subtitle: 'ka.doc.sub',
    perm: { read: 'document.read', create: 'document.create', update: 'document.update' },
    title: (r) => r.code + ' — ' + P.L(r.title), sub: (r) => P.tf('revision') + ' ' + r.revision, statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'IN_REVIEW', 'EFFECTIVE', 'OBSOLETE'],
    editable: (r) => r.status === 'DRAFT', rowClass: (r) => (mustAck(r) ? 'row-warn' : ''),
    columns: ['code', 'title', 'docType', 'revision', 'departmentId', 'effectiveDate', { key: 'ack', label: () => T('tab.acks'), render: (r) => (r.status === 'EFFECTIVE' ? ackCount(r) + '/' + audience(r).length : '') }, 'status'],
    fields: [
      { name: 'code', required: true }, { name: 'docType', type: 'select', options: ['SOP', 'SPECIFICATION', 'AGREEMENT'], default: 'SOP', required: true }, { name: 'title', type: 'i18n', required: true },
      { name: 'revision', type: 'number', default: 1, min: 1, required: true }, { name: 'departmentId', type: 'ref', collection: 'departments' }, K.userField('ownerUserId'), { name: 'reviewDate', type: 'date' },
      { name: 'audienceRoles', type: 'multi', optPrefix: 'role.', options: () => Object.keys(P.roles.all).filter((r) => !/^(PLATFORM|DEALER)_/.test(r)).map((r) => ({ value: r, label: K.roleName(r) })) },
      { name: 'summary', type: 'i18n' }, { name: 'effectiveDate', type: 'date', auto: true }, Object.assign(K.userField('approvedBy'), { auto: true }), { name: 'status', type: 'select', auto: true },
    ],
    defaults: () => ({ ownerUserId: P.session.userId }),
    banner: (r) => (mustAck(r) ? UI.note(T('ka.doc.mustRead'), 'warn') : null),
    commands: [
      { name: 'acknowledge', from: ['EFFECTIVE'], perm: 'document.read', primary: true, show: mustAck, run: (r) => { P.insert('documentAcks', { documentId: r.id, userId: P.session.userId, acknowledgedAt: P.now() }); } },
      { name: 'submit', from: ['DRAFT'], to: 'IN_REVIEW', perm: 'document.update', primary: true, run: (r) => { r.submittedBy = P.session.userId; } },
      { name: 'approve', from: ['IN_REVIEW'], to: 'EFFECTIVE', perm: 'document.approve', primary: true, esign: 'approved',
        form: [{ name: 'effectiveDate', type: 'date', required: true, default: () => P.today() }],
        guard: (r) => { if (K.sodEnabled('DOCUMENT')) P.sod(r, ['createdBy']); },
        run: (r, input) => {
          const older = P.where('controlledDocuments', (x) => x.code === r.code && x.id !== r.id && x.status === 'EFFECTIVE');
          for (const o of older) P.setStatus('controlledDocuments', o.id, 'OBSOLETE', 'supersede');
          Object.assign(r, { approvedBy: P.session.userId, approvedAt: P.now(), effectiveDate: input.effectiveDate || P.today() });
          P.notify({ to: audience(r).map((u) => u.id), key: 'ntf.documentEffective', params: { code: r.code }, link: P.href('controlledDocument', r.id) });
        } },
      { name: 'reject', from: ['IN_REVIEW'], to: 'DRAFT', perm: 'document.approve', reason: true, danger: true },
      { name: 'revise', from: ['EFFECTIVE'], perm: 'document.create', confirm: true, run: (r) => {
        const next = P.insert('controlledDocuments', { code: r.code, title: Object.assign({}, r.title), summary: Object.assign({}, r.summary), docType: r.docType, revision: r.revision + 1, departmentId: r.departmentId, ownerUserId: r.ownerUserId, audienceRoles: (r.audienceRoles || []).slice(), reviewDate: r.reviewDate, status: 'DRAFT', statusHistory: [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create' }] });
        UI.toast(T('ka.doc.revised', { rev: next.revision }));
      } },
      { name: 'retire', from: ['EFFECTIVE'], to: 'OBSOLETE', perm: 'document.approve', reason: true, danger: true },
    ],
    tabs: [
      { key: 'acks', show: (r) => r.status === 'EFFECTIVE' || r.status === 'OBSOLETE', count: (r) => ackCount(r) + '/' + audience(r).length, render: (r) => UI.section(T('ka.doc.ackProgress', { done: ackCount(r), total: audience(r).length }), UI.table({ key: 'ka.acks.' + r.id, rows: audience(r), cols: [
        K.col('name', 'f.name'), K.col('roles', 'ka.usr.roles', { value: (u) => P.membership(u.id).roles.map(K.roleName).join(', ') }),
        K.col('ack', 'ka.doc.ackAt', { render: (u) => { const a = ackOf(r, u.id); return a ? P.fmt.datetime(a.acknowledgedAt) : UI.badge('PENDING', T('ka.doc.ackPending')); } }),
      ] })) },
      { key: 'revisions', render: (r) => UI.section(null, P.rel('controlledDocument', P.where('controlledDocuments', (x) => x.code === r.code).sort((a, b) => b.revision - a.revision), ['revision', 'effectiveDate', 'approvedBy', 'status'])) },
      { key: 'files', count: (r) => P.where('attachments', (a) => a.entityId === r.id).length, render: (r) => UI.section(null, attachTable(P.where('attachments', (a) => a.entityId === r.id), 'ka.att.' + r.id), [P.can('document.create') ? UI.btn('+ ' + T('ka.att.add'), () => attachDialog({ entityType: 'controlledDocument', entityId: r.id })) : null]) },
    ],
  });

  P.page({ path: 'audit', perm: 'audit.read', render: auditPage, nav: { section: 'admin', order: 15, label: 'nav.ka.audit' } });
  P.route('portal', 'exports', exportsPage);
  P.nav.add({ app: 'portal', section: 'admin', order: 16, label: 'nav.ka.exports', href: '#/portal/exports', show: canSeeExports });
  P.page({ path: 'attachments', perm: 'document.read', render: attachmentsPage, nav: { section: 'admin', order: 21, label: 'nav.ka.attachments' } });
})(window.P);

(function (P) {
  const UI = P.ui, h = P.h, T = P.t, K = P.kernel;
  K.addI18n({
    'ka.imp.sub': ['Nhập đại lý từ bảng tính: kiểm tra định dạng, xem trước, phát hiện trùng, kiểm tra nghiệp vụ, chạy thử, phê duyệt rồi mới xử lý. Chạy lại không tạo bản ghi trùng.', 'Import dealers from a spreadsheet: format check, preview, duplicate detection, business rules, dry run and approval before processing. Re-running never creates duplicates.'],
    'ka.imp.source': ['1. Dữ liệu nguồn (CSV)', '1. Source data (CSV)'], 'ka.imp.review': ['2. Kiểm tra và xem trước', '2. Validation and preview'], 'ka.imp.batches': ['3. Lô nhập và báo cáo', '3. Batches and reports'],
    'ka.imp.paste': ['Dán nội dung CSV vào đây, dòng đầu là tiêu đề cột (tiếng Việt hoặc tiếng Anh)', 'Paste CSV here; the first line holds the column headers (Vietnamese or English)'],
    'ka.imp.sampleClean': ['Dữ liệu mẫu hợp lệ', 'Clean sample'], 'ka.imp.sampleMixed': ['Dữ liệu mẫu có lỗi và trùng', 'Sample with errors and duplicates'],
    'ka.imp.templateVi': ['Tải mẫu (tiếng Việt)', 'Download template (Vietnamese)'], 'ka.imp.templateEn': ['Tải mẫu (tiếng Anh)', 'Download template (English)'], 'ka.imp.templateReady': ['Đã tạo tệp mẫu {file}', 'Template {file} generated'],
    'ka.imp.validate': ['Kiểm tra', 'Validate'], 'ka.imp.dryRun': ['Chạy thử', 'Dry run'], 'ka.imp.submit': ['Gửi phê duyệt', 'Submit for approval'], 'ka.imp.process': ['Xử lý', 'Process'], 'ka.imp.retry': ['Chạy lại', 'Retry'],
    'ka.imp.interrupt': ['Xử lý (mô phỏng gián đoạn)', 'Process (simulate interruption)'], 'ka.imp.report': ['Báo cáo', 'Report'], 'ka.imp.reportCsv': ['Tải báo cáo lỗi', 'Download error report'],
    'ka.imp.dryResult': ['Chạy thử: sẽ tạo {n} đại lý, bỏ qua {skip} dòng. Chưa có dữ liệu nào được ghi.', 'Dry run: {n} dealers would be created and {skip} rows skipped. Nothing has been written.'],
    'ka.imp.done': ['Đã tạo {n} đại lý từ lô {no}', '{n} dealers created from batch {no}'], 'ka.imp.unverified': ['Dữ liệu nhập được đánh dấu "chưa xác minh" cho đến khi có người rà soát.', 'Imported records are marked "unverified" until someone reviews them.'],
    'ka.imp.total': ['Tổng số dòng', 'Rows'], 'ka.imp.valid': ['Hợp lệ', 'Valid'], 'ka.imp.errors': ['Có lỗi', 'With errors'], 'ka.imp.dups': ['Trùng', 'Duplicates'], 'ka.imp.created': ['Đã tạo', 'Created'],
    'ka.imp.line': ['Dòng', 'Line'], 'ka.imp.result': ['Kết quả', 'Result'], 'ka.imp.messages': ['Chi tiết', 'Details'], 'ka.imp.file': ['Nguồn', 'Source reference'], 'ka.imp.fileName': ['Tên tệp nguồn', 'Source file name'],
    'ka.imp.s.VALID': ['Hợp lệ', 'Valid'], 'ka.imp.s.ERROR': ['Lỗi', 'Error'], 'ka.imp.s.DUPLICATE': ['Trùng', 'Duplicate'], 'ka.imp.s.CREATED': ['Đã tạo', 'Created'],
    'ka.imp.col.name': ['Tên đại lý', 'Dealer name'], 'ka.imp.col.legalName': ['Tên pháp lý', 'Legal name'], 'ka.imp.col.taxId': ['Mã số thuế', 'Tax ID'], 'ka.imp.col.classification': ['Phân hạng', 'Classification'],
    'ka.imp.col.territoryCode': ['Mã địa bàn', 'Territory code'], 'ka.imp.col.province': ['Tỉnh thành', 'Province'], 'ka.imp.col.district': ['Quận huyện', 'District'], 'ka.imp.col.creditLimit': ['Hạn mức tín dụng', 'Credit limit'],
    'ka.imp.step.FORMAT': ['Định dạng', 'Format'], 'ka.imp.step.PREVIEW': ['Xem trước', 'Preview'], 'ka.imp.step.DUPLICATES': ['Phát hiện trùng', 'Duplicates'], 'ka.imp.step.RULES': ['Quy tắc nghiệp vụ', 'Business rules'],
    'ka.imp.step.APPROVAL': ['Phê duyệt', 'Approval'], 'ka.imp.step.PROCESS': ['Xử lý', 'Processing'], 'ka.imp.step.REPORT': ['Báo cáo', 'Report'],
    'err.IMP_EMPTY': ['Tệp không có dòng dữ liệu nào', 'The file has no data rows'], 'err.IMP_MISSING_COLUMN': ['Thiếu cột bắt buộc: {field}', 'A required column is missing: {field}'],
    'err.IMP_UNKNOWN_COLUMN': ['Cột "{value}" không được nhận diện và sẽ bị bỏ qua', 'Column "{value}" is not recognized and will be ignored'],
    'err.IMP_REQUIRED': ['Thiếu giá trị bắt buộc: {field}', 'A required value is missing: {field}'], 'err.IMP_TAX_ID_FORMAT': ['Mã số thuế "{value}" phải gồm 10 hoặc 13 chữ số', 'Tax ID "{value}" must have 10 or 13 digits'],
    'err.IMP_CLASSIFICATION': ['Phân hạng "{value}" không hợp lệ (STRATEGIC, KEY, STANDARD)', 'Classification "{value}" is not valid (STRATEGIC, KEY, STANDARD)'], 'err.IMP_TERRITORY': ['Không có địa bàn mang mã "{value}"', 'No territory has the code "{value}"'],
    'err.IMP_CREDIT': ['Hạn mức tín dụng "{value}" không phải số hợp lệ', 'Credit limit "{value}" is not a valid number'],
    'err.IMP_DUP_TAX': ['Mã số thuế đã thuộc về đại lý {dealer}', 'The tax ID already belongs to dealer {dealer}'], 'err.IMP_DUP_NAME': ['Tên trùng với đại lý {dealer} (không phân biệt dấu)', 'The name matches dealer {dealer} (ignoring diacritics)'],
    'err.IMP_DUP_IN_FILE': ['Trùng với dòng {line} trong cùng tệp', 'Duplicates line {line} of the same file'],
    'err.IMP_FORMAT': ['Tệp chưa đạt kiểm tra định dạng', 'The file did not pass the format check'], 'err.IMP_NOTHING_VALID': ['Không có dòng hợp lệ nào để nhập', 'There are no valid rows to import'],
    'err.IMP_INTERRUPTED': ['Lô {no} bị gián đoạn sau {n} dòng. Hãy chạy lại, các dòng đã tạo sẽ không bị tạo trùng.', 'Batch {no} was interrupted after {n} rows. Retry it; rows already created will not be duplicated.'],
  });
  P.store.seed('importBatches', []);

  const FIELDS = ['name', 'legalName', 'taxId', 'classification', 'territoryCode', 'province', 'district', 'creditLimit'];
  const REQUIRED = ['name', 'taxId', 'territoryCode', 'province'];
  const CLASSES = ['STRATEGIC', 'KEY', 'STANDARD'];
  const squash = (s) => P.norm(s).replace(/[\s_]+/g, '');
  const aliases = (f) => [f].concat(P.i18n.locales.map((l) => T('ka.imp.col.' + f, null, l))).map(squash);
  const fieldOf = (header) => FIELDS.find((f) => aliases(f).includes(squash(header))) || null;
  const digits = (s) => String(s || '').replace(/[-.\s]/g, '');
  const nameKey = (s) => P.norm(s).replace(/\s+/g, ' ').trim();

  function parseLine(line, sep) {
    const out = [];
    let cur = '', quoted = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (quoted && c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') quoted = !quoted;
      else if (c === sep && !quoted) { out.push(cur.trim()); cur = ''; }
      else cur += c;
    }
    out.push(cur.trim());
    return out;
  }
  function parse(text) {
    const lines = String(text || '').replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim());
    if (!lines.length) return { headers: [], rows: [] };
    const sep = lines[0].split(';').length > lines[0].split(',').length ? ';' : ',';
    return { headers: parseLine(lines[0], sep), rows: lines.slice(1).map((l) => parseLine(l, sep)) };
  }
  function context() {
    const parties = new Map((P.db.dealerParties || []).map((p) => [p.id, p]));
    const dealers = P.all('dealerAccounts');
    const label = (d) => d.code + ' ' + d.name;
    return {
      taxIds: new Map(dealers.filter((d) => (parties.get(d.dealerPartyId) || {}).taxId).map((d) => [parties.get(d.dealerPartyId).taxId, label(d)])),
      names: new Map(dealers.map((d) => [nameKey(d.name), label(d)])),
      territories: new Map(P.all('territories').map((t) => [P.norm(t.code), t])),
    };
  }
  function duplicatesOf(data, line, ctx, seen) {
    const out = [], tax = digits(data.taxId), nk = nameKey(data.name);
    if (tax && ctx.taxIds.has(tax)) out.push({ code: 'IMP_DUP_TAX', params: { dealer: ctx.taxIds.get(tax) } });
    else if (tax && seen['t:' + tax]) out.push({ code: 'IMP_DUP_IN_FILE', params: { line: seen['t:' + tax] } });
    if (nk && ctx.names.has(nk)) out.push({ code: 'IMP_DUP_NAME', params: { dealer: ctx.names.get(nk) } });
    else if (nk && seen['n:' + nk] && !out.length) out.push({ code: 'IMP_DUP_IN_FILE', params: { line: seen['n:' + nk] } });
    if (tax && !seen['t:' + tax]) seen['t:' + tax] = line;
    if (nk && !seen['n:' + nk]) seen['n:' + nk] = line;
    return out;
  }
  function checkRow(raw, line, ctx, seen) {
    const errors = REQUIRED.filter((f) => !raw[f]).map((f) => ({ code: 'IMP_REQUIRED', field: f }));
    const classification = String(raw.classification || 'STANDARD').toUpperCase();
    const territory = ctx.territories.get(P.norm(raw.territoryCode));
    const credit = raw.creditLimit ? Number(String(raw.creditLimit).replace(/[.,\s]/g, '')) : 50e6;
    if (raw.taxId && !/^\d{10}(\d{3})?$/.test(digits(raw.taxId))) errors.push({ code: 'IMP_TAX_ID_FORMAT', params: { value: raw.taxId } });
    if (!CLASSES.includes(classification)) errors.push({ code: 'IMP_CLASSIFICATION', params: { value: raw.classification } });
    if (raw.territoryCode && !territory) errors.push({ code: 'IMP_TERRITORY', params: { value: raw.territoryCode } });
    if (!(credit >= 0)) errors.push({ code: 'IMP_CREDIT', params: { value: raw.creditLimit } });
    const duplicates = duplicatesOf(raw, line, ctx, seen);
    const data = { name: raw.name || '', legalName: raw.legalName || raw.name || '', taxId: digits(raw.taxId), classification, territoryId: territory ? territory.id : null, territoryCode: raw.territoryCode || '', province: raw.province || '', district: raw.district || '', creditLimit: credit };
    return { line, data, errors, duplicates, status: errors.length ? 'ERROR' : duplicates.length ? 'DUPLICATE' : 'VALID' };
  }
  const summarize = (rows) => ({ total: rows.length, valid: rows.filter((r) => r.status === 'VALID').length, errors: rows.filter((r) => r.status === 'ERROR').length, duplicates: rows.filter((r) => r.status === 'DUPLICATE').length, created: rows.filter((r) => r.status === 'CREATED').length });
  function analyze(text) {
    const { headers, rows } = parse(text);
    const map = headers.map(fieldOf);
    const format = !rows.length ? [{ code: 'IMP_EMPTY' }] : REQUIRED.filter((f) => !map.includes(f)).map((f) => ({ code: 'IMP_MISSING_COLUMN', field: f }));
    const warnings = headers.filter((x, i) => !map[i]).map((value) => ({ code: 'IMP_UNKNOWN_COLUMN', params: { value } }));
    if (format.length) return { format, warnings, rows: [], summary: summarize([]) };
    const ctx = context(), seen = {};
    const toRaw = (cells) => Object.fromEntries(map.map((f, i) => [f, cells[i] || '']).filter(([f]) => f));
    const out = rows.map((cells, i) => checkRow(toRaw(cells), i + 2, ctx, seen));
    return { format, warnings, rows: out, summary: summarize(out) };
  }
  const message = (e) => T('err.' + e.code, Object.assign({}, e.params, e.field ? { field: T('ka.imp.col.' + e.field) } : {}));
  const batchOf = (id) => P.get('importBatches', id) || P.fail('NOT_FOUND');
  const expect = (b, statuses, cmd) => { if (!statuses.includes(b.status)) P.fail('INVALID_TRANSITION', { from: P.ts(b.status), cmd }); };

  function createDealer(b, r) {
    const d = r.data;
    const vals = P.dnm.registerDealer({ name: d.name, legalName: d.legalName, taxId: d.taxId, territoryId: d.territoryId, province: d.province, district: d.district, address: [d.district, d.province].filter(Boolean).join(', '), classification: d.classification, creditLimit: d.creditLimit, paymentTermDays: 30 });
    const row = P.insert('dealerAccounts', Object.assign(vals, { source: 'IMPORT', verified: false, importBatchId: b.id, importLine: r.line }));
    return Object.assign({}, r, { status: 'CREATED', dealerAccountId: row.id });
  }
  K.imp = {
    fields: FIELDS, parse, analyze, message,
    template: (locale) => FIELDS.map((f) => T('ka.imp.col.' + f, null, locale)).join(',') + '\r\n' + 'Thú Y Mẫu,Hộ kinh doanh Thú Y Mẫu,1800200999,STANDARD,DBSCL,Cần Thơ,Ninh Kiều,80000000\r\n',
    samples: {
      clean: 'Tên đại lý,Tên pháp lý,Mã số thuế,Phân hạng,Mã địa bàn,Tỉnh thành,Quận huyện,Hạn mức tín dụng\r\nThú Y Tân Hiệp,Hộ kinh doanh Thú Y Tân Hiệp,1800200201,STANDARD,DBSCL,Kiên Giang,Tân Hiệp,60000000\r\nVật Tư Chăn Nuôi Long Mỹ,Công ty TNHH Long Mỹ Xanh,1800200202,KEY,DBSCL,Hậu Giang,Long Mỹ,200000000\r\nThú Y Cư Jút,Hộ kinh doanh Thú Y Cư Jút,6000200203,STANDARD,TN,Đắk Nông,Cư Jút,70000000\r\n',
      mixed: 'Dealer name;Legal name;Tax ID;Classification;Territory code;Province;District;Credit limit;Ghi chú\r\nThú Y Phong Điền;Hộ kinh doanh Thú Y Phong Điền;1800200301;STANDARD;DBSCL;Cần Thơ;Phong Điền;90000000;\r\nĐại lý Hòa Bình mới;Hộ kinh doanh Thuốc Thú Y Hòa Bình;1800100101;KEY;DBSCL;Cần Thơ;Ninh Kiều;100000000;\r\nThu Y Mien Tay Xanh;Công ty Miền Tây Xanh 2;1800200303;KEY;DBSCL;Vĩnh Long;Long Hồ;150000000;\r\nThú Y Chợ Gạo;;18002003;VIP;DBSCL;;Chợ Gạo;abc;\r\nThú Y Dầu Tiếng;Hộ kinh doanh Thú Y Dầu Tiếng;3700200305;STANDARD;DNB;Bình Dương;Dầu Tiếng;120000000;\r\nThú Y Dầu Tiếng 2;Chi nhánh Dầu Tiếng;3700200305;STANDARD;DNB;Bình Dương;Dầu Tiếng;50000000;\r\nThú Y Krông Pắc;Hộ kinh doanh Thú Y Krông Pắc;6000200307;STANDARD;XYZ;Đắk Lắk;Krông Pắc;40000000;\r\n',
    },
    dryRun(text) {
      P.requireCan('tenant.import.manage');
      const a = analyze(text);
      return Object.assign(a, { dryRun: true, wouldCreate: a.summary.valid });
    },
    createBatch(text, fileName) {
      P.requireCan('tenant.import.manage');
      const a = analyze(text);
      if (a.format.length) P.fail('IMP_FORMAT');
      if (!a.summary.valid) P.fail('IMP_NOTHING_VALID');
      const b = P.insert('importBatches', { no: P.nextNo('IMP'), entity: 'dealerAccount', fileName: fileName || 'paste.csv', source: text, status: 'PENDING_APPROVAL', summary: a.summary, rows: a.rows, locale: P.locale });
      P.audit('IMPORT_SUBMITTED', 'importBatch', b.id, a.summary);
      return b;
    },
    approve(id) {
      P.requireCan('tenant.import.approve');
      const b = batchOf(id);
      expect(b, ['PENDING_APPROVAL'], T('cmd.approve'));
      P.audit('IMPORT_APPROVED', 'importBatch', id);
      return P.update('importBatches', id, { status: 'APPROVED', approvedBy: P.session.userId, approvedAt: P.now() });
    },
    reject(id, reason) {
      P.requireCan('tenant.import.approve');
      const b = batchOf(id);
      expect(b, ['PENDING_APPROVAL'], T('cmd.reject'));
      P.audit('IMPORT_REJECTED', 'importBatch', id, { reason: reason || null });
      return P.update('importBatches', id, { status: 'REJECTED', decisionReason: reason || null });
    },
    // rows already created by this batch are recognized by batch id + line, so a retry resumes instead of duplicating
    process(id, opts) {
      P.requireCan('tenant.import.manage');
      const b = batchOf(id);
      if (b.status === 'COMPLETED') return b;
      expect(b, ['APPROVED', 'FAILED'], T('ka.imp.process'));
      const done = new Map(P.where('dealerAccounts', (d) => d.importBatchId === b.id).map((d) => [d.importLine, d]));
      const limit = opts && opts.failAfter != null ? opts.failAfter : Infinity;
      const rows = [];
      let made = 0;
      for (const r of analyze(b.source).rows) {
        if (done.has(r.line)) { rows.push(Object.assign({}, r, { status: 'CREATED', errors: [], duplicates: [], dealerAccountId: done.get(r.line).id })); continue; }
        if (r.status !== 'VALID') { rows.push(r); continue; }
        if (made >= limit) { P.update('importBatches', id, { status: 'FAILED', attempts: (b.attempts || 0) + 1 }); P.fail('IMP_INTERRUPTED', { no: b.no, n: made }); }
        rows.push(createDealer(b, r));
        made++;
      }
      const summary = summarize(rows);
      summary.total = rows.length;
      P.audit('IMPORT_PROCESSED', 'importBatch', id, { created: summary.created, skipped: rows.length - summary.created });
      P.trace.span('import.ProcessBatch', 9 + rows.length);
      return P.update('importBatches', id, { status: 'COMPLETED', rows, summary, attempts: (b.attempts || 0) + 1, processedAt: P.now() });
    },
  };
  K.download = (name, text) => {
    if (typeof Blob === 'undefined' || typeof URL === 'undefined' || !document.body) return false;
    const a = h('a', { href: URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv' })), download: name });
    document.body.appendChild(a); a.click(); a.remove();
    return true;
  };

  const STEPS = ['FORMAT', 'PREVIEW', 'DUPLICATES', 'RULES', 'APPROVAL', 'PROCESS', 'REPORT'];
  const steps = (at) => h('ol', { class: 'stepper' }, STEPS.map((s, i) => h('li', { class: i < at ? 'done' : i === at ? 'now' : '' }, T('ka.imp.step.' + s))));
  const KIND = { VALID: 'good', CREATED: 'good', ERROR: 'bad', DUPLICATE: 'warn' };
  const rowCols = () => [
    K.col('line', 'ka.imp.line', { align: 'right' }), K.col('name', 'ka.imp.col.name', { value: (r) => r.data.name }), K.col('taxId', 'ka.imp.col.taxId', { value: (r) => r.data.taxId }),
    K.col('territory', 'ka.imp.col.territoryCode', { value: (r) => r.data.territoryCode }), K.col('province', 'ka.imp.col.province', { value: (r) => r.data.province }), K.col('cls', 'ka.imp.col.classification', { render: (r) => (CLASSES.includes(r.data.classification) ? P.ts(r.data.classification) : r.data.classification) }),
    K.col('status', 'ka.imp.result', { render: (r) => UI.badge(r.status, T('ka.imp.s.' + r.status), KIND[r.status]) }),
    K.col('msg', 'ka.imp.messages', { render: (r) => (r.dealerAccountId ? P.linkTo('dealerAccount', r.dealerAccountId) || '' : r.errors.concat(r.duplicates).map((e) => h('div', null, message(e)))) }),
  ];
  const stats = (s) => UI.stats(UI.stat(T('ka.imp.total'), s.total), UI.stat(T('ka.imp.valid'), s.valid, null, 'info'), UI.stat(T('ka.imp.errors'), s.errors, null, s.errors ? 'bad' : null), UI.stat(T('ka.imp.dups'), s.duplicates, null, s.duplicates ? 'warn' : null), s.created ? UI.stat(T('ka.imp.created'), s.created) : null);
  const errorCsv = (rows) => [T('ka.imp.line') + ',' + T('ka.imp.col.name') + ',' + T('ka.imp.result') + ',' + T('ka.imp.messages')].concat(rows.filter((r) => r.status !== 'CREATED' && r.status !== 'VALID').map((r) => [r.line, '"' + r.data.name + '"', T('ka.imp.s.' + r.status), '"' + r.errors.concat(r.duplicates).map(message).join(' | ') + '"'].join(','))).join('\r\n');
  function reportModal(b) {
    UI.modal({ title: T('ka.imp.report') + ' ' + b.no, wide: true, body: [UI.kv([[T('ka.imp.file'), b.fileName], [P.tf('status'), UI.badge(b.status)], [P.tf('createdBy'), P.userName(b.createdBy)], [P.tf('approvedBy'), P.userName(b.approvedBy)]]), stats(b.summary), UI.note(T('ka.imp.unverified'), 'warn'), UI.table({ key: 'ka.imp.rep.' + b.id, rows: b.rows, cols: rowCols(), search: false, pageSize: 50 })],
      footer: [UI.btn(T('ka.imp.reportCsv'), () => { K.download('import-' + b.no + '-' + P.locale + '.csv', errorCsv(b.rows)); UI.toast(T('ka.imp.templateReady', { file: 'import-' + b.no + '-' + P.locale + '.csv' })); }, 'ghost'), UI.btn(T('c.close'), () => UI.close(), 'ghost')] });
  }
  function batchActions(b) {
    const run = (cmd, fn) => P.cmd('import.' + cmd, fn);
    const process = (opts) => run('process', () => { const out = K.imp.process(b.id, opts); UI.toast(T('ka.imp.done', { n: out.summary.created, no: out.no })); });
    return h('div', { class: 'actions' },
      b.status === 'PENDING_APPROVAL' && P.can('tenant.import.approve') ? [UI.btn(T('cmd.approve'), () => run('approve', () => { K.imp.approve(b.id); UI.toast(T('c.saved')); }), 'primary'), UI.btn(T('cmd.reject'), () => UI.confirm({ title: T('cmd.reject'), text: b.no, reason: true, danger: true, onYes: (reason) => run('reject', () => { K.imp.reject(b.id, reason); UI.toast(T('c.saved')); }) }), 'danger')] : null,
      b.status === 'APPROVED' ? [UI.btn(T('ka.imp.process'), () => process(), 'primary'), UI.btn(T('ka.imp.interrupt'), () => process({ failAfter: 1 }), 'ghost')] : null,
      b.status === 'FAILED' ? UI.btn(T('ka.imp.retry'), () => process(), 'primary') : null,
      UI.btn(T('ka.imp.report'), () => reportModal(b), 'ghost'));
  }
  function importPage() {
    const st = P.vs('ka.imp', { text: '', fileName: 'dai-ly.csv', analysis: null, dry: null });
    const load = (text, fileName) => { Object.assign(st, { text, fileName, analysis: analyze(text), dry: null }); P.render(); };
    const template = (locale) => { const file = 'dealer-import-template-' + locale + '.csv'; K.download(file, K.imp.template(locale)); load(K.imp.template(locale), file); UI.toast(T('ka.imp.templateReady', { file })); };
    const a = st.analysis;
    const submit = () => P.cmd('import.submit', () => { const b = K.imp.createBatch(st.text, st.fileName); Object.assign(st, { text: '', analysis: null, dry: null }); UI.toast(T('c.created', { what: b.no })); });
    const dry = () => P.cmd('import.dryRun', () => { st.dry = K.imp.dryRun(st.text); });
    const source = UI.section(T('ka.imp.source'), [
      h('textarea', { class: 'inp', rows: 7, placeholder: T('ka.imp.paste'), 'aria-label': T('ka.imp.paste'), style: 'font-family:monospace;font-size:12px', oninput: (e) => { st.text = e.target.value; st.analysis = null; st.dry = null; } }, st.text),
      h('div', { class: 'actions', style: 'margin-top:8px' }, UI.btn(T('ka.imp.validate'), () => load(st.text, st.fileName), 'primary'), UI.btn(T('ka.imp.sampleClean'), () => load(K.imp.samples.clean, 'dai-ly-moi.csv')), UI.btn(T('ka.imp.sampleMixed'), () => load(K.imp.samples.mixed, 'dealers-legacy.csv')),
        UI.btn(T('ka.imp.templateVi'), () => template('vi'), 'ghost'), UI.btn(T('ka.imp.templateEn'), () => template('en'), 'ghost')),
    ]);
    const review = !a ? null : UI.section(T('ka.imp.review'), [
      steps(a.format.length ? 0 : 3), a.format.map((e) => UI.note(message(e), 'bad')), a.warnings.map((e) => UI.note(message(e), 'warn')),
      a.format.length ? null : [stats(a.summary), UI.table({ key: 'ka.imp.preview', rows: a.rows, cols: rowCols(), search: false, pageSize: 25 })],
      st.dry ? UI.note(T('ka.imp.dryResult', { n: st.dry.wouldCreate, skip: st.dry.summary.total - st.dry.wouldCreate }), 'good') : null,
    ], a.format.length ? null : [UI.btn(T('ka.imp.dryRun'), dry), UI.btn(T('ka.imp.submit'), submit, 'primary')]);
    const batches = UI.section(T('ka.imp.batches'), UI.table({ key: 'ka.imp.batches', rows: P.all('importBatches'), cols: [
      K.col('no', 'f.no'), K.col('fileName', 'ka.imp.file'), K.col('createdBy', 'f.createdBy', { value: (b) => P.userName(b.createdBy) }), K.col('createdAt', 'f.createdAt', { render: (b) => P.fmt.datetime(b.createdAt) }),
      K.col('total', 'ka.imp.total', { align: 'right', value: (b) => b.summary.total }), K.col('valid', 'ka.imp.valid', { align: 'right', value: (b) => b.summary.valid }), K.col('created', 'ka.imp.created', { align: 'right', value: (b) => b.summary.created || 0 }),
      K.col('status', 'f.status', { render: (b) => UI.badge(b.status) }), K.col('x', null, { render: batchActions }),
    ] }));
    return UI.page({ title: T('nav.ka.import'), subtitle: T('ka.imp.sub'), body: [source, review, batches] });
  }
  P.page({ path: 'import', perm: 'tenant.import.manage', render: importPage, nav: { section: 'admin', order: 22, label: 'nav.ka.import' } });
})(window.P);

(function (P) {
  const UI = P.ui, h = P.h, T = P.t, K = P.kernel, dict = P.i18n.dict;
  K.addI18n({
    'ka.l10n.sub': ['Tiếng Việt là ngôn ngữ mặc định và dự phòng. Mọi chuỗi hiển thị đều có ở cả hai ngôn ngữ; thêm ngôn ngữ thứ ba chỉ cần thêm danh mục.', 'Vietnamese is the default and the fallback. Every string exists in both languages; a third language needs only a new catalog.'],
    'ka.l10n.locales': ['Ngôn ngữ', 'Locales'], 'ka.l10n.catalog': ['Danh mục chuỗi', 'Catalog'], 'ka.l10n.missing': ['Thiếu khi chạy', 'Missing at runtime'], 'ka.l10n.terms': ['Thuật ngữ riêng', 'Terminology overrides'],
    'ka.l10n.master': ['Dữ liệu danh mục', 'Master data'], 'ka.l10n.formats': ['Định dạng', 'Formatting'],
    'ka.l10n.locale': ['Mã ngôn ngữ', 'Locale'], 'ka.l10n.role': ['Vai trò', 'Role'], 'ka.l10n.keys': ['Số khóa', 'Keys'], 'ka.l10n.coverage': ['Độ phủ', 'Coverage'], 'ka.l10n.tenantDefault': ['Mặc định của doanh nghiệp', 'Tenant default'],
    'ka.l10n.defaultRole': ['Mặc định và dự phòng', 'Default and fallback'], 'ka.l10n.secondRole': ['Ngôn ngữ thứ hai', 'Secondary'],
    'ka.l10n.key': ['Khóa', 'Key'], 'ka.l10n.vi': ['Tiếng Việt', 'Vietnamese'], 'ka.l10n.en': ['Tiếng Anh', 'English'], 'ka.l10n.ns': ['Nhóm khóa', 'Namespace'], 'ka.l10n.allNs': ['Mọi nhóm', 'All namespaces'],
    'ka.l10n.noEn': ['Dùng tiếng Việt', 'Falls back to Vietnamese'], 'ka.l10n.override': ['Đổi thuật ngữ', 'Override'], 'ka.l10n.overridden': ['Đã đổi', 'Overridden'],
    'ka.l10n.count': ['Số lần', 'Hits'], 'ka.l10n.shown': ['Hiển thị tạm', 'Shown instead'], 'ka.l10n.noMissing': ['Không có khóa nào bị thiếu khi chạy', 'No key has been missing at runtime'],
    'ka.l10n.missingHint': ['Khóa thiếu được thay bằng tiếng Việt hoặc chữ dễ đọc, không bao giờ hiện khóa thô, và làm tăng bộ đếm i18n.missing_translation.count.', 'A missing key falls back to Vietnamese or a readable label, never shows the raw key, and increments i18n.missing_translation.count.'],
    'ka.l10n.demoMissing': ['Mô phỏng một khóa bị thiếu', 'Simulate a missing key'],
    'ka.l10n.termsSub': ['Lớp thuật ngữ riêng của doanh nghiệp phủ lên danh mục gốc. Ô để trống giữ nguyên bản gốc của ngôn ngữ đó.', 'A tenant layer over the base catalogs. An empty box keeps the base text of that language.'],
    'ka.l10n.addTerm': ['Thêm thuật ngữ', 'Add override'], 'ka.l10n.rename': ['Đổi thuật ngữ hàng loạt', 'Rename a term everywhere'], 'ka.l10n.from': ['Thuật ngữ hiện tại (tiếng Việt)', 'Current term (Vietnamese)'], 'ka.l10n.to': ['Thuật ngữ mới', 'New term'],
    'ka.l10n.renamed': ['Đã đổi thuật ngữ ở {n} khóa', 'Term replaced in {n} keys'], 'ka.l10n.base': ['Bản gốc', 'Base text'], 'ka.l10n.restore': ['Khôi phục bản gốc', 'Restore base'], 'ka.l10n.noTerms': ['Chưa có thuật ngữ riêng', 'No overrides yet'],
    'ka.l10n.masterSub': ['Tên tiếng Việt là bắt buộc; tên tiếng Anh nên có để giao diện tiếng Anh không phải dùng tạm tiếng Việt.', 'The Vietnamese name is mandatory; an English name keeps the English UI from falling back to Vietnamese.'],
    'ka.l10n.collection': ['Danh mục', 'Master data'], 'ka.l10n.rows': ['Số bản ghi', 'Records'], 'ka.l10n.missingEn': ['Thiếu tiếng Anh', 'Missing English'], 'ka.l10n.complete': ['Mọi bản ghi đều có tên tiếng Anh', 'Every record has an English name'],
    'ka.l10n.enPh': ['Nhập tên tiếng Anh', 'Type the English name'], 'ka.l10n.sample': ['Mẫu', 'Sample'],
    'ka.md.products': ['Sản phẩm và nguyên liệu', 'Products and materials'], 'ka.md.productLines': ['Dòng sản phẩm', 'Product lines'], 'ka.md.departments': ['Phòng ban', 'Departments'], 'ka.md.territories': ['Địa bàn', 'Territories'],
    'ka.md.priceLists': ['Bảng giá', 'Price lists'], 'ka.md.warehouses': ['Kho', 'Warehouses'], 'ka.md.factories': ['Nhà máy', 'Plants'], 'ka.md.accounts': ['Hệ thống tài khoản', 'Chart of accounts'], 'ka.md.controlledDocuments': ['Tài liệu kiểm soát', 'Controlled documents'],
    'ka.fmt.date': ['Ngày', 'Date'], 'ka.fmt.datetime': ['Ngày giờ', 'Date and time'], 'ka.fmt.number': ['Số', 'Number'], 'ka.fmt.vnd': ['Tiền VND', 'Money, VND'], 'ka.fmt.usd': ['Tiền USD', 'Money, USD'], 'ka.fmt.pct': ['Phần trăm', 'Percent'],
    'ka.fmt.rel': ['Thời gian tương đối', 'Relative time'], 'ka.fmt.sort': ['Thứ tự sắp xếp', 'Sort order'], 'ka.fmt.search': ['Tìm không dấu: gõ "thuoc", "dien giai"…', 'Diacritic-insensitive search: try "thuoc", "dien giai"…'], 'ka.fmt.searchTitle': ['Tìm kiếm không phân biệt dấu', 'Diacritic-insensitive search'],
    'ka.ntf.sub': ['Thông báo lưu dưới dạng khóa và tham số, rồi hiển thị theo ngôn ngữ của người nhận, không theo ngôn ngữ của người gửi.', 'Notifications are stored as a key plus parameters and rendered in the recipient’s language, not the sender’s.'],
    'ka.ntf.templates': ['Mẫu thông báo', 'Templates'], 'ka.ntf.channels': ['Kênh theo sự kiện', 'Channels per event'], 'ka.ntf.prefs': ['Tùy chọn người dùng', 'User preferences'], 'ka.ntf.log': ['Nhật ký gửi', 'Delivery log'],
    'ka.ntf.event': ['Sự kiện', 'Event'], 'ka.ntf.sms': ['SMS (tiếng Việt)', 'SMS (Vietnamese)'], 'ka.ntf.smsParts': ['{n} ký tự · {parts} tin', '{n} characters · {parts} parts'], 'ka.ntf.test': ['Gửi thử cho tôi', 'Send me a test'],
    'ka.ntf.tested': ['Đã gửi thử qua {n} kênh', 'Test sent through {n} channels'], 'ka.ntf.channel': ['Kênh', 'Channel'], 'ka.ntf.recipient': ['Người nhận', 'Recipient'], 'ka.ntf.content': ['Nội dung theo ngôn ngữ người nhận', 'Content in the recipient’s language'],
    'ka.ntf.quiet': ['Giờ không làm phiền', 'Quiet hours'], 'ka.ntf.quietFrom': ['Không làm phiền từ', 'Quiet from'], 'ka.ntf.quietTo': ['Đến', 'Until'], 'ka.ntf.lang': ['Ngôn ngữ nhận', 'Language'], 'ka.ntf.detail': ['Ghi chú', 'Detail'],
    'ka.ntf.r.QUIET_HOURS': ['Trong giờ không làm phiền', 'Inside quiet hours'], 'ka.ntf.r.PROVIDER_ERROR': ['Nhà cung cấp trả lỗi', 'Provider error'], 'ka.ntf.r.OPTED_OUT': ['Người nhận đã tắt kênh này', 'Recipient opted out of this channel'], 'ka.ntf.resend': ['Gửi lại', 'Resend'],
    'ka.ch.IN_APP': ['Trong ứng dụng', 'In-app'], 'ka.ch.EMAIL': ['Email', 'Email'], 'ka.ch.SMS': ['SMS', 'SMS'], 'ka.ch.ZALO': ['Zalo OA', 'Zalo OA'], 'ka.ch.PUSH': ['Thông báo đẩy', 'Push'],
    'st.SUPPRESSED': ['Không gửi', 'Suppressed'],
    'err.TERM_EMPTY': ['Cần nhập ít nhất một bản dịch', 'Enter at least one translation'], 'err.TERM_NOT_FOUND': ['Không tìm thấy thuật ngữ "{term}" trong danh mục', 'The term "{term}" does not occur in the catalog'],
  });
  for (const c of ['terminologyOverrides', 'notificationChannelSettings', 'notificationPreferences']) P.store.seed(c, []);

  // ---- terminology layer over the base catalog ------------------------------
  const base = {};
  const baseOf = (key) => (key in base ? base[key] : P.i18n.has(key) ? [dict.vi[key], dict.en[key]] : null);
  function restore() {
    for (const k of Object.keys(base)) {
      if (base[k]) { dict.vi[k] = base[k][0]; dict.en[k] = base[k][1]; } else { delete dict.vi[k]; delete dict.en[k]; }
      delete base[k];
    }
  }
  function applyOverrides() {
    restore();
    for (const o of P.all('terminologyOverrides')) {
      base[o.key] = P.i18n.has(o.key) ? [dict.vi[o.key], dict.en[o.key]] : null;
      const b = base[o.key] || [];
      P.i18n.add({ [o.key]: [o.vi || b[0] || o.en, o.en || b[1] || o.vi] });
    }
  }
  const upsert = (key, vi, en) => { const cur = P.find('terminologyOverrides', (o) => o.key === key); return cur ? P.update('terminologyOverrides', cur.id, { vi, en }) : P.insert('terminologyOverrides', { key, vi, en }); };
  const withLocale = (locale, fn) => { const prev = P.locale; P.locale = locale; try { return fn(); } finally { P.locale = prev; } };
  const translated = (k) => dict.en[k] != null && (dict.en[k] !== dict.vi[k] || !/[^\x00-\x7f]/.test(dict.vi[k]));
  const SOURCES = [['products', 'name'], ['productLines', 'name'], ['departments', 'name'], ['territories', 'name'], ['priceLists', 'name'], ['warehouses', 'name'], ['factories', 'name'], ['accounts', 'name'], ['controlledDocuments', 'title']];
  K.i18n = {
    apply: applyOverrides, withLocale,
    setOverride({ key, vi, en }) {
      P.requireCan('i18n.manage');
      key = String(key || '').trim(); vi = String(vi || '').trim(); en = String(en || '').trim();
      if (!key) P.fail('REQUIRED_FIELD', { field: T('ka.l10n.key') });
      if (!vi && !en) P.fail('TERM_EMPTY');
      P.audit('TERMINOLOGY_CHANGED', 'i18nKey', key, { old: baseOf(key), new: [vi || null, en || null] });
      const row = upsert(key, vi, en);
      applyOverrides();
      return row;
    },
    removeOverride(id) {
      P.requireCan('i18n.manage');
      const row = P.get('terminologyOverrides', id) || P.fail('NOT_FOUND');
      P.remove('terminologyOverrides', id);
      P.audit('TERMINOLOGY_CHANGED', 'i18nKey', row.key, { old: [row.vi || null, row.en || null], new: baseOf(row.key) });
      applyOverrides();
    },
    // rewrites every Vietnamese string containing the term, keeping the capitalisation of each occurrence
    renameTerm(from, to) {
      P.requireCan('i18n.manage');
      from = String(from || '').trim(); to = String(to || '').trim();
      if (!from || !to) P.fail('TERM_EMPTY');
      restore();
      const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1), upper = (s) => s.charAt(0).toUpperCase() + s.slice(1);
      const swap = (s) => s.split(upper(from)).join(upper(to)).split(lower(from)).join(lower(to));
      const hits = Object.keys(dict.vi).filter((k) => typeof dict.vi[k] === 'string' && swap(dict.vi[k]) !== dict.vi[k]);
      for (const k of hits) upsert(k, swap(dict.vi[k]), (P.find('terminologyOverrides', (o) => o.key === k) || {}).en || '');
      applyOverrides();
      if (!hits.length) P.fail('TERM_NOT_FOUND', { term: from });
      P.audit('TERMINOLOGY_RENAMED', 'i18nKey', null, { old: from, new: to, keys: hits.length });
      return hits.length;
    },
    coverage(locale) { const keys = Object.keys(dict.vi); return locale === 'vi' ? 1 : keys.filter(translated).length / Math.max(1, keys.length); },
    incomplete: () => SOURCES.filter(([c]) => P.db[c]).map(([collection, field]) => { const rows = P.all(collection); return { id: collection, collection, field, total: rows.length, missing: rows.filter((r) => r[field] && typeof r[field] === 'object' && !String(r[field].en || '').trim()) }; }),
    fixTranslation(collection, id, field, en) {
      P.requireCan('i18n.manage');
      const row = P.get(collection, id) || P.fail('NOT_FOUND');
      if (!String(en || '').trim()) P.fail('TERM_EMPTY');
      P.update(collection, id, { [field]: Object.assign({}, row[field], { en: String(en).trim() }) });
      P.audit('TRANSLATION_FIXED', collection, id, { field, locale: 'en' });
    },
  };
  P.onBoot(applyOverrides);
  const switchTenant = P.auth.switchTenant;
  P.auth.switchTenant = (id) => { switchTenant(id); applyOverrides(); P.render(); };

  const can = () => P.can('i18n.manage');
  const termDialog = (preset) => UI.formModal({ title: T('ka.l10n.override'), intro: T('ka.l10n.termsSub'), values: preset || {},
    fields: [{ name: 'key', label: () => T('ka.l10n.key'), required: true, readonly: !!(preset && preset.key), wide: true }, { name: 'vi', label: () => T('ka.l10n.vi'), wide: true }, { name: 'en', label: () => T('ka.l10n.en'), wide: true }],
    onSubmit: (v) => P.cmd('i18n.override', () => { K.i18n.setOverride(v); UI.toast(T('c.saved')); }) });
  const renameDialog = () => UI.formModal({ title: T('ka.l10n.rename'), values: { from: 'Đại lý', to: 'Nhà phân phối' },
    fields: [{ name: 'from', label: () => T('ka.l10n.from'), required: true }, { name: 'to', label: () => T('ka.l10n.to'), required: true }],
    onSubmit: (v) => P.cmd('i18n.rename', () => UI.toast(T('ka.l10n.renamed', { n: K.i18n.renameTerm(v.from, v.to) }))) });
  const pct = (n) => withLocale(P.locale, () => P.fmt.pct(n, 1));
  function localesTab() {
    const keys = Object.keys(dict.vi).length;
    return UI.section(null, UI.table({ key: 'ka.l10n.loc', search: false, rows: P.i18n.locales.map((id) => ({ id })), cols: [
      K.col('id', 'ka.l10n.locale', { render: (r) => h('code', null, r.id) }), K.col('name', 'f.name', { render: (r) => T('loc.' + r.id) }), K.col('role', 'ka.l10n.role', { render: (r) => T(r.id === 'vi' ? 'ka.l10n.defaultRole' : 'ka.l10n.secondRole') }),
      K.col('tenant', 'ka.l10n.tenantDefault', { render: (r) => UI.yesno((P.tenant().defaultLocale || 'vi') === r.id) }), K.col('keys', 'ka.l10n.keys', { align: 'right', render: () => P.fmt.num(keys) }),
      K.col('cov', 'ka.l10n.coverage', { align: 'right', render: (r) => pct(K.i18n.coverage(r.id)) }), K.col('sample', 'ka.l10n.sample', { render: (r) => withLocale(r.id, () => P.fmt.date(P.today()) + ' · ' + P.fmt.money(1250000)) }),
    ] }));
  }
  function catalogTab() {
    const ns = P.vs('ka.l10n.ns', '');
    const spaces = Array.from(new Set(Object.keys(dict.vi).map((k) => k.split('.')[0]))).sort();
    const rows = Object.keys(dict.vi).filter((k) => !ns || k.split('.')[0] === ns).map((id) => ({ id, vi: dict.vi[id], en: dict.en[id] }));
    return UI.section(null, UI.table({ key: 'ka.l10n.cat.' + ns, pageSize: 15, rows, cols: [
      K.col('id', 'ka.l10n.key', { render: (r) => [h('code', null, r.id), r.id in base ? [' ', UI.badge('WATCH', T('ka.l10n.overridden'), 'info')] : null] }), K.col('vi', 'ka.l10n.vi'),
      K.col('en', 'ka.l10n.en', { render: (r) => (translated(r.id) ? r.en : [h('span', { class: 'muted' }, r.en), ' ', UI.badge('WARN', T('ka.l10n.noEn'), 'warn')]) }),
      can() ? K.col('x', null, { render: (r) => UI.btn(T('ka.l10n.override'), () => termDialog({ key: r.id, vi: r.vi, en: r.en }), 'ghost') }) : null,
    ] }), [K.select(ns, spaces.map((s) => ({ value: s, label: s })), (v) => P.vsSet('ka.l10n.ns', v), T('ka.l10n.allNs'))]);
  }
  function missingTab() {
    const rows = Object.keys(P.i18n.missing).map((id) => ({ id, count: P.i18n.missing[id] }));
    const demo = () => { const n = P.vs('ka.l10n.demo', { n: 0 }); n.n++; UI.toast(P.t('demo.unknownLabel' + n.n), 'warn'); P.render(); };
    return UI.section(null, [UI.note(T('ka.l10n.missingHint')), rows.length ? UI.table({ key: 'ka.l10n.miss', rows, cols: [
      K.col('id', 'ka.l10n.key', { render: (r) => h('code', null, r.id) }), K.col('count', 'ka.l10n.count', { align: 'right' }), K.col('shown', 'ka.l10n.shown', { render: (r) => String(r.id).split('.').pop() }),
      can() ? K.col('x', null, { render: (r) => UI.btn(T('c.add'), () => termDialog({ key: r.id }), 'ghost') }) : null,
    ] }) : UI.empty(T('ka.l10n.noMissing'))], [UI.btn(T('ka.l10n.demoMissing'), demo, 'ghost')]);
  }
  function termsTab() {
    const rows = P.all('terminologyOverrides');
    const text = (v) => (v ? h('strong', null, v) : h('span', { class: 'muted' }, '—'));
    return UI.section(null, [UI.note(T('ka.l10n.termsSub')), rows.length ? UI.table({ key: 'ka.l10n.terms', rows, cols: [
      K.col('key', 'ka.l10n.key', { render: (r) => h('code', null, r.key) }), K.col('base', 'ka.l10n.base', { value: (r) => (base[r.key] || []).join(' / ') }), K.col('vi', 'ka.l10n.vi', { render: (r) => text(r.vi) }), K.col('en', 'ka.l10n.en', { render: (r) => text(r.en) }),
      can() ? K.col('x', null, { render: (r) => h('div', { class: 'actions' }, UI.btn(T('c.edit'), () => termDialog(r), 'ghost'), UI.btn(T('ka.l10n.restore'), () => P.cmd('i18n.restore', () => { K.i18n.removeOverride(r.id); UI.toast(T('c.saved')); }), 'danger')) }) : null,
    ] }) : UI.empty(T('ka.l10n.noTerms'))], can() ? [UI.btn(T('ka.l10n.rename'), renameDialog), UI.btn('+ ' + T('ka.l10n.addTerm'), () => termDialog(), 'primary')] : null);
  }
  function masterTab() {
    const report = K.i18n.incomplete(), draft = P.vs('ka.l10n.draft', {});
    const gaps = report.flatMap((s) => s.missing.map((row) => ({ id: s.collection + ':' + row.id, source: s, row })));
    const save = (g) => P.cmd('i18n.fixTranslation', () => { K.i18n.fixTranslation(g.source.collection, g.row.id, g.source.field, draft[g.id]); delete draft[g.id]; UI.toast(T('c.saved')); });
    return [UI.section(null, [UI.note(T('ka.l10n.masterSub')), UI.table({ key: 'ka.l10n.md', search: false, pageSize: 20, rows: report, cols: [
      K.col('collection', 'ka.l10n.collection', { render: (s) => T('ka.md.' + s.collection) }), K.col('total', 'ka.l10n.rows', { align: 'right' }), K.col('missing', 'ka.l10n.missingEn', { align: 'right', value: (s) => s.missing.length }),
      K.col('cov', 'ka.l10n.coverage', { align: 'right', render: (s) => pct(s.total ? 1 - s.missing.length / s.total : 1) }),
    ] })]),
    UI.section(T('ka.l10n.missingEn'), gaps.length ? UI.table({ key: 'ka.l10n.gaps', search: false, rows: gaps, cols: [
      K.col('collection', 'ka.l10n.collection', { render: (g) => T('ka.md.' + g.source.collection) }), K.col('code', 'f.code', { value: (g) => g.row.code || g.row.id }), K.col('vi', 'ka.l10n.vi', { value: (g) => g.row[g.source.field].vi }),
      K.col('en', 'ka.l10n.en', { render: (g) => (can() ? K.input(draft[g.id], (v) => { draft[g.id] = v; }, { placeholder: T('ka.l10n.enPh') }) : UI.badge('WARN', T('ka.l10n.noEn'), 'warn')) }),
      can() ? K.col('x', null, { render: (g) => UI.btn(T('c.save'), () => save(g), 'primary') }) : null,
    ] }) : UI.empty(T('ka.l10n.complete')))];
  }
  function formatsTab() {
    const words = ['Đồng Nai', 'An Giang', 'Đắk Lắk', 'Bình Dương', 'Ấp Bắc', 'Cần Thơ', 'Ô Môn', 'Huế', 'Dầu Tiếng', 'Ea Kar'];
    const sorted = (l) => words.slice().sort(new Intl.Collator(l === 'vi' ? 'vi-VN' : 'en-US').compare).join(' · ');
    const samples = [['date', () => P.fmt.date(P.today())], ['datetime', () => P.fmt.datetime(P.now())], ['number', () => P.fmt.num(1234567.891)], ['vnd', () => P.fmt.money(1250000)], ['usd', () => P.fmt.money(1234.5, 'USD')], ['pct', () => P.fmt.pct(0.125, 1)], ['rel', () => P.fmt.rel(P.days(-3))]];
    const rows = samples.map(([id, fn]) => ({ id, vi: withLocale('vi', fn), en: withLocale('en', fn) })).concat([{ id: 'sort', vi: sorted('vi'), en: sorted('en') }]);
    const q = P.vs('ka.fmt.q', { text: 'thuoc' });
    const found = P.all('products').concat(P.all('controlledDocuments')).map((r) => P.L(r.name || r.title)).filter((n) => q.text && P.norm(n).includes(P.norm(q.text))).slice(0, 8);
    return [UI.section(null, UI.table({ key: 'ka.fmt', search: false, rows, cols: [K.col('id', 'f.type', { render: (r) => T('ka.fmt.' + r.id) }), K.col('vi', 'ka.l10n.vi'), K.col('en', 'ka.l10n.en')] })),
      UI.section(T('ka.fmt.searchTitle'), [K.liveInput('ka.fmt.q', q.text, (v) => { q.text = v; }, { placeholder: T('ka.fmt.search') }), found.length ? h('ul', null, found.map((n) => h('li', null, n))) : UI.empty()])];
  }
  const l10nPage = () => UI.page({ title: T('nav.ka.l10n'), subtitle: T('ka.l10n.sub'), body: UI.tabs([
    { key: 'locales', label: T('ka.l10n.locales'), render: localesTab }, { key: 'catalog', label: T('ka.l10n.catalog'), count: Object.keys(dict.vi).length, render: catalogTab },
    { key: 'missing', label: T('ka.l10n.missing'), count: Object.keys(P.i18n.missing).length, render: missingTab }, { key: 'terms', label: T('ka.l10n.terms'), count: P.all('terminologyOverrides').length, render: termsTab },
    { key: 'master', label: T('ka.l10n.master'), count: P.sum(K.i18n.incomplete(), (s) => s.missing.length), render: masterTab }, { key: 'formats', label: T('ka.l10n.formats'), render: formatsTab },
  ], 'ka.l10n') });

  // ---- notification templates, channels, preferences, delivery log ----------
  const CHANNELS = ['IN_APP', 'EMAIL', 'SMS', 'ZALO', 'PUSH'];
  const UI_KEYS = ['ntf.title', 'ntf.markAll', 'ntf.sub', 'ntf.empty'];
  const SAMPLE = { dealer: 'Thú Y Hòa Bình', title: 'SO-2611-0008', name: 'Thú Y Ea Kar', text: 'Đổi 40 chai Enro-K cận hạn', code: 'SOP-GMP-001', hours: 4, dataset: 'PRICE_LISTS', n: 3, no: 'HD-2611-0021', lot: 'TP2609-011', product: 'AK-AMOX50', days: 30, amount: '12.500.000' };
  const templates = () => Object.keys(dict.vi).filter((k) => k.startsWith('ntf.') && !UI_KEYS.includes(k)).sort();
  const sampleFor = (key) => { const out = { tenant: P.tenant().name }; for (const m of (dict.vi[key] + ' ' + dict.en[key]).matchAll(/\{(\w+)\}/g)) out[m[1]] = out[m[1]] || SAMPLE[m[1]] || '‹' + m[1] + '›'; return out; };
  const render = (key, params, locale) => (P.i18n.has(key) ? T(key, params, locale) : key);
  const channelsOf = (eventKey) => (P.find('notificationChannelSettings', (s) => s.eventKey === eventKey) || { channels: ['IN_APP'] }).channels;
  const prefOf = (userId) => P.find('notificationPreferences', (p) => p.userId === userId) || { userId, channels: ['IN_APP', 'EMAIL'], quietFrom: '21:00', quietTo: '07:00', locale: (P.user(userId) || {}).locale || 'vi' };
  const inQuiet = (p, hhmm) => (p.quietFrom <= p.quietTo ? hhmm >= p.quietFrom && hhmm < p.quietTo : hhmm >= p.quietFrom || hhmm < p.quietTo);
  K.ntf = {
    channels: CHANNELS, templates, channelsOf, prefOf, inQuiet,
    setChannel(eventKey, channel, on) {
      P.requireCan('notification.manage');
      const cur = P.find('notificationChannelSettings', (s) => s.eventKey === eventKey), old = channelsOf(eventKey);
      const next = CHANNELS.filter((c) => (c === channel ? on : old.includes(c)));
      P.audit('NOTIFICATION_CHANNEL_CHANGED', 'notificationEvent', eventKey, { old, new: next });
      return cur ? P.update('notificationChannelSettings', cur.id, { channels: next }) : P.insert('notificationChannelSettings', { eventKey, channels: next });
    },
    savePreference(userId, v) {
      if (userId !== P.session.userId) P.requireCan('notification.manage');
      const cur = P.find('notificationPreferences', (p) => p.userId === userId);
      const data = { userId, channels: CHANNELS.filter((c) => (v.channels || []).includes(c)), quietFrom: v.quietFrom || '21:00', quietTo: v.quietTo || '07:00', locale: v.locale || 'vi' };
      const user = P.user(userId);
      if (user) user.locale = data.locale;
      return cur ? P.update('notificationPreferences', cur.id, data) : P.insert('notificationPreferences', data);
    },
    // one delivery row per channel the event allows; preferences and quiet hours decide what is actually sent
    dispatch(eventKey, userId, params, at) {
      const pref = prefOf(userId), hhmm = (at || new Date()).toTimeString().slice(0, 5);
      return channelsOf(eventKey).map((channel) => {
        if (channel === 'IN_APP') { P.notify({ to: userId, key: eventKey, params }); return { channel, status: 'DELIVERED' }; }
        const reasonCode = !pref.channels.includes(channel) ? 'OPTED_OUT' : channel !== 'EMAIL' && inQuiet(pref, hhmm) ? 'QUIET_HOURS' : null;
        return P.insert('notificationDeliveries', { channel, eventKey, params, userId, locale: pref.locale, status: reasonCode ? 'SUPPRESSED' : 'DELIVERED', reasonCode, sentAt: P.now() });
      });
    },
    log() {
      const inApp = P.all('notifications').map((n) => ({ id: n.id, channel: 'IN_APP', eventKey: n.key, params: n.params, userId: n.userId, locale: (P.user(n.userId) || {}).locale || 'vi', status: 'DELIVERED', sentAt: n.createdAt }));
      return P.all('notificationDeliveries').concat(inApp).sort((a, b) => (a.sentAt < b.sentAt ? 1 : -1));
    },
    resend(id) {
      P.requireCan('notification.manage');
      const d = P.get('notificationDeliveries', id) || P.fail('NOT_FOUND');
      P.audit('NOTIFICATION_RESENT', 'notificationDelivery', id, { channel: d.channel });
      return P.update('notificationDeliveries', id, { status: 'DELIVERED', reasonCode: null, attempts: (d.attempts || 1) + 1, sentAt: P.now() });
    },
  };
  P.store.seed('notificationDeliveries', () => [
    { id: 'nd1', channel: 'EMAIL', eventKey: 'ntf.approvalRequested', params: { title: 'SO-2611-0008' }, userId: 'u_am', locale: 'vi', status: 'DELIVERED', reasonCode: null, sentAt: K.ago(5) },
    { id: 'nd2', channel: 'ZALO', eventKey: 'ntf.approvalApproved', params: { title: 'SO-2611-0003' }, userId: 'u_s1', locale: 'vi', status: 'FAILED', reasonCode: 'PROVIDER_ERROR', sentAt: K.ago(9) },
    { id: 'nd3', channel: 'SMS', eventKey: 'ntf.approvalRequested', params: { title: 'PO-2611-0004' }, userId: 'u_procm', locale: 'vi', status: 'SUPPRESSED', reasonCode: 'QUIET_HOURS', sentAt: K.ago(14) },
    { id: 'nd4', channel: 'EMAIL', eventKey: 'ntf.approvalRejected', params: { title: 'SO-2610-0031' }, userId: 'u_s3', locale: 'en', status: 'DELIVERED', reasonCode: null, sentAt: K.ago(30) },
  ]);

  const manage = () => P.can('notification.manage');
  function templatesTab() {
    const sms = (key) => { const text = render(key, sampleFor(key), 'vi'), unicode = /[^\x00-\x7f]/.test(text); return T('ka.ntf.smsParts', { n: text.length, parts: Math.ceil(text.length / (unicode ? 70 : 160)) }); };
    const test = (key) => P.cmd('notification.test', () => UI.toast(T('ka.ntf.tested', { n: K.ntf.dispatch(key, P.session.userId, sampleFor(key)).length })));
    return UI.section(null, UI.table({ key: 'ka.ntf.tpl', rows: templates().map((id) => ({ id })), cols: [
      K.col('id', 'ka.ntf.event', { render: (r) => h('code', null, r.id) }), K.col('vi', 'ka.l10n.vi', { value: (r) => render(r.id, sampleFor(r.id), 'vi') }), K.col('en', 'ka.l10n.en', { value: (r) => render(r.id, sampleFor(r.id), 'en') }),
      K.col('sms', 'ka.ntf.sms', { render: (r) => h('span', { class: 'muted' }, sms(r.id)) }), K.col('x', null, { render: (r) => UI.btn(T('ka.ntf.test'), () => test(r.id), 'ghost') }),
    ] }));
  }
  function channelsTab() {
    const box = (r, c) => h('input', { type: 'checkbox', 'aria-label': T('ka.ch.' + c), checked: channelsOf(r.id).includes(c), disabled: !manage(), onchange: (e) => P.cmd('notification.setChannel', () => { K.ntf.setChannel(r.id, c, e.target.checked); }) });
    return UI.section(null, UI.table({ key: 'ka.ntf.ch', rows: templates().map((id) => ({ id })), cols: [K.col('id', 'ka.ntf.event', { render: (r) => [h('code', null, r.id), h('div', { class: 'muted' }, render(r.id, sampleFor(r.id)))] })].concat(CHANNELS.map((c) => K.col(c, 'ka.ch.' + c, { render: (r) => box(r, c) }))) }));
  }
  const prefDialog = (u) => UI.formModal({ title: T('ka.ntf.prefs') + ' — ' + u.name, values: Object.assign({}, prefOf(u.id), { channels: prefOf(u.id).channels.slice() }),
    fields: [{ name: 'channels', label: () => T('ka.ntf.channel'), type: 'multi', options: CHANNELS, optPrefix: 'ka.ch.' }, { name: 'locale', label: () => T('ka.ntf.lang'), type: 'select', options: P.i18n.locales, optPrefix: 'loc.', required: true },
      { name: 'quietFrom', label: () => T('ka.ntf.quietFrom'), required: true }, { name: 'quietTo', label: () => T('ka.ntf.quietTo'), required: true }],
    onSubmit: (v) => P.cmd('notification.savePreference', () => { K.ntf.savePreference(u.id, v); UI.toast(T('c.saved')); }) });
  function prefsTab() {
    const rows = P.usersInTenant().filter((u) => manage() || u.id === P.session.userId);
    return UI.section(null, UI.table({ key: 'ka.ntf.pref', rows, cols: [
      K.col('name', 'f.name'), K.col('channels', 'ka.ntf.channel', { value: (u) => prefOf(u.id).channels.map((c) => T('ka.ch.' + c)).join(', ') }), K.col('quiet', 'ka.ntf.quiet', { value: (u) => prefOf(u.id).quietFrom + ' – ' + prefOf(u.id).quietTo }),
      K.col('locale', 'ka.ntf.lang', { render: (u) => T('loc.' + prefOf(u.id).locale) }), K.col('x', null, { render: (u) => UI.btn(T('c.edit'), () => prefDialog(u), 'ghost') }),
    ] }));
  }
  function logTab() {
    return UI.section(null, UI.table({ key: 'ka.ntf.log', rows: K.ntf.log(), cols: [
      K.col('sentAt', 'ka.aud.when', { render: (d) => P.fmt.datetime(d.sentAt) }), K.col('channel', 'ka.ntf.channel', { render: (d) => T('ka.ch.' + d.channel) }), K.col('userId', 'ka.ntf.recipient', { value: (d) => P.userName(d.userId) }),
      K.col('locale', 'ka.ntf.lang', { render: (d) => h('code', null, d.locale) }), K.col('content', 'ka.ntf.content', { value: (d) => render(d.eventKey, d.params, d.locale) }),
      K.col('status', 'f.status', { render: (d) => UI.badge(d.status) }), K.col('detail', 'ka.ntf.detail', { render: (d) => (d.reasonCode ? T('ka.ntf.r.' + d.reasonCode) : '') }),
      K.col('x', null, { render: (d) => (d.status === 'FAILED' && manage() ? UI.btn(T('ka.ntf.resend'), () => P.cmd('notification.resend', () => { K.ntf.resend(d.id); UI.toast(T('c.saved')); }), 'ghost') : '') }),
    ] }));
  }
  const ntfPage = () => UI.page({ title: T('nav.ka.ntf'), subtitle: T('ka.ntf.sub'), body: UI.tabs([
    { key: 'templates', label: T('ka.ntf.templates'), count: templates().length, render: templatesTab }, { key: 'channels', label: T('ka.ntf.channels'), render: channelsTab },
    { key: 'prefs', label: T('ka.ntf.prefs'), render: prefsTab }, { key: 'log', label: T('ka.ntf.log'), count: K.ntf.log().length, render: logTab },
  ], 'ka.ntf') });

  P.page({ path: 'localization', perm: 'i18n.read', render: l10nPage, nav: { section: 'admin', order: 23, label: 'nav.ka.l10n' } });
  P.page({ path: 'notification-setup', perm: 'notification.read', render: ntfPage, nav: { section: 'admin', order: 24, label: 'nav.ka.ntf' } });
})(window.P);

(function (P) {
  const UI = P.ui, h = P.h, T = P.t, K = P.kernel;
  K.addI18n({
    'ka.int.sub': ['Kết nối thuộc về doanh nghiệp. Thông tin xác thực được mã hóa, chỉ ghi vào chứ không bao giờ hiển thị lại.', 'Connections belong to the tenant. Credentials are encrypted, write-only and never displayed again.'],
    'ka.int.connections': ['Kết nối', 'Connections'], 'ka.int.mappings': ['Ánh xạ mã ngoài', 'External ID mappings'], 'ka.int.webhooks': ['Webhook gửi đi', 'Outbound webhooks'], 'ka.int.outbox': ['Hộp thư đi (outbox)', 'Outbox'], 'ka.int.inbound': ['Mô phỏng sự kiện đến', 'Inbound simulator'],
    'ka.int.provider': ['Nhà cung cấp', 'Provider'], 'ka.int.credential': ['Thông tin xác thực', 'Credential'], 'ka.int.rotated': ['Đổi gần nhất', 'Last rotated'], 'ka.int.checked': ['Kiểm tra gần nhất', 'Last checked'], 'ka.int.latency': ['Độ trễ', 'Latency'],
    'ka.int.lastError': ['Lỗi gần nhất', 'Last error'], 'ka.int.test': ['Kiểm tra kết nối', 'Test connection'], 'ka.int.rotate': ['Đổi thông tin xác thực', 'Rotate credential'], 'ka.int.disable': ['Tắt kết nối', 'Disable'], 'ka.int.enable': ['Bật kết nối', 'Enable'],
    'ka.int.outcome': ['Kết quả mô phỏng', 'Simulated outcome'], 'ka.int.o.OK': ['Phản hồi bình thường', 'Normal response'], 'ka.int.o.SLOW': ['Phản hồi chậm', 'Slow response'], 'ka.int.o.FAIL': ['Không phản hồi', 'No response'],
    'ka.int.secret': ['Khóa bí mật mới', 'New secret'], 'ka.int.secretHint': ['Chỉ 4 ký tự cuối được giữ lại để nhận diện. Khóa không bao giờ được hiển thị hay ghi vào nhật ký.', 'Only the last 4 characters are kept as a hint. The secret is never shown or logged.'],
    'ka.int.tested': ['Kết quả kiểm tra: {status} ({ms} ms)', 'Test result: {status} ({ms} ms)'],
    'ka.int.t.E_INVOICE': ['Hóa đơn điện tử', 'E-invoicing'], 'ka.int.t.BANK': ['Ngân hàng', 'Bank'], 'ka.int.t.ZALO_OA': ['Zalo Official Account', 'Zalo Official Account'], 'ka.int.t.SMS': ['SMS brandname', 'SMS brandname'], 'ka.int.t.EMAIL': ['Email', 'Email'],
    'ka.int.t.MAPS': ['Bản đồ và định vị địa chỉ', 'Maps and geocoding'], 'ka.int.t.GPS': ['GPS và đội xe', 'GPS and fleet'], 'ka.int.t.LAB': ['Hệ thống phòng kiểm nghiệm', 'Laboratory system'],
    'st.HEALTHY': ['Hoạt động tốt', 'Healthy'], 'st.DEGRADED': ['Suy giảm', 'Degraded'], 'st.DOWN': ['Gián đoạn', 'Down'], 'st.DISABLED': ['Đã tắt', 'Disabled'], 'st.DEAD_LETTER': ['Thư chết', 'Dead letter'], 'st.PAUSED': ['Tạm dừng', 'Paused'],
    'st.SYNCED': ['Đã đồng bộ', 'Synced'], 'st.CONFLICT': ['Xung đột', 'Conflict'], 'st.PROCESSED': ['Đã xử lý', 'Processed'], 'st.RETRYING': ['Đang thử lại', 'Retrying'],
    'ka.int.entity': ['Đối tượng', 'Entity'], 'ka.int.internalId': ['Mã nội bộ', 'Internal ID'], 'ka.int.externalId': ['Mã bên ngoài', 'External ID'], 'ka.int.syncStatus': ['Trạng thái đồng bộ', 'Sync status'], 'ka.int.lastSync': ['Đồng bộ gần nhất', 'Last sync'],
    'ka.int.policy': ['Khi xung đột', 'Conflict policy'], 'ka.int.policy.PLATFORM_WINS': ['Nền tảng là nguồn chuẩn', 'Platform is authoritative'], 'ka.int.policy.EXTERNAL_WINS': ['Hệ thống ngoài là nguồn chuẩn', 'External system is authoritative'], 'ka.int.policy.MANUAL': ['Người dùng quyết định', 'Manual review'],
    'ka.int.resync': ['Đồng bộ lại', 'Resync'], 'ka.int.connection': ['Kết nối', 'Connection'],
    'ka.int.url': ['Địa chỉ nhận', 'Endpoint URL'], 'ka.int.events': ['Loại sự kiện', 'Event types'], 'ka.int.addWebhook': ['Thêm đăng ký', 'Add subscription'], 'ka.int.sendTest': ['Gửi thử', 'Send test'], 'ka.int.pause': ['Tạm dừng', 'Pause'], 'ka.int.resume': ['Tiếp tục', 'Resume'],
    'ka.int.endpointDown': ['Mô phỏng điểm nhận bị lỗi', 'Simulate a failing endpoint'], 'ka.int.endpointUp': ['Điểm nhận hoạt động lại', 'Endpoint recovered'], 'ka.int.deliveries': ['Nhật ký gửi có chữ ký', 'Signed delivery log'], 'ka.int.signature': ['Chữ ký', 'Signature'],
    'ka.int.attempts': ['Số lần thử', 'Attempts'], 'ka.int.response': ['Mã phản hồi', 'Response'], 'ka.int.nextRetry': ['Thử lại lúc', 'Next retry'], 'ka.int.retry': ['Thử lại', 'Retry'], 'ka.int.requeue': ['Đưa lại vào hàng đợi', 'Requeue'],
    'ka.int.all': ['Tất cả', 'All'], 'ka.int.failed': ['Thất bại', 'Failed'], 'ka.int.dead': ['Thư chết', 'Dead letter'], 'ka.int.pending': ['Chờ gửi', 'Pending'], 'ka.int.envelope': ['Phong bì sự kiện', 'Event envelope'], 'ka.int.eventType': ['Loại sự kiện', 'Event type'],
    'ka.int.outboxSub': ['Thay đổi nghiệp vụ và thông điệp được ghi trong cùng một giao dịch. Nội dung chỉ chứa mã và định danh, không có văn bản đã dịch.', 'The business change and its message commit in one transaction. Payloads carry codes and identifiers, never localized text.'],
    'ka.int.inboundSub': ['Sự kiện đến được nhận diện bằng mã sự kiện. Gửi cùng một sự kiện hai lần chỉ tạo một bản ghi; không giả định giao đúng một lần.', 'Inbound events are keyed by event ID. Sending the same event twice creates one record; exactly-once delivery is never assumed.'],
    'ka.int.eventId': ['Mã sự kiện', 'Event ID'], 'ka.int.reference': ['Số tham chiếu ngân hàng', 'Bank reference'], 'ka.int.send': ['Gửi sự kiện', 'Send event'], 'ka.int.sendAgain': ['Gửi lại đúng sự kiện này', 'Send the same event again'], 'ka.int.newId': ['Sự kiện mới', 'New event'],
    'ka.int.sendV9': ['Gửi phiên bản không hỗ trợ', 'Send an unsupported version'], 'ka.int.inbox': ['Hộp thư đến (inbox)', 'Inbox'], 'ka.int.records': ['Xác nhận giao dịch ngân hàng đã ghi nhận', 'Bank confirmations recorded'], 'ka.int.duplicates': ['Lần trùng đã bỏ qua', 'Duplicates ignored'],
    'ka.int.r.processed': ['Đã xử lý và tạo một bản ghi', 'Processed; one record created'], 'ka.int.r.duplicate': ['Sự kiện trùng: bỏ qua, không tạo thêm bản ghi', 'Duplicate event: ignored, no new record'], 'ka.int.r.rejected': ['Từ chối an toàn: phiên bản sự kiện không được hỗ trợ', 'Safely rejected: unsupported event version'],
    'ka.int.received': ['Nhận lúc', 'Received'], 'ka.int.version': ['Phiên bản', 'Version'],
    'err.INT_DISABLED': ['Kết nối đang tắt', 'The connection is disabled'], 'err.INT_SECRET_WEAK': ['Khóa bí mật phải có ít nhất 12 ký tự', 'A secret needs at least 12 characters'],
    'err.WEBHOOK_URL': ['Địa chỉ webhook phải bắt đầu bằng https://', 'A webhook URL must start with https://'], 'err.INBOUND_INVALID': ['Sự kiện đến thiếu mã sự kiện hoặc loại sự kiện', 'The inbound event lacks an event ID or type'],
  });

  const hex32 = (seed) => Array.from({ length: 32 }, (_, i) => ((seed * 7 + i * 13) % 16).toString(16)).join('');
  const CON = (id, type, provider, status, hours, extra) => Object.assign({ id, type, provider, status, enabled: status !== 'DISABLED', credentialHint: '••••' + hex32(id.length + hours).slice(0, 4), rotatedAt: K.ago(24 * (40 + hours * 9)), lastCheckedAt: K.ago(hours), latencyMs: 80 + hours * 40, lastError: null }, extra || {});
  P.store.seed('integrationConnections', () => [
    CON('ic_einv', 'E_INVOICE', 'Cổng hóa đơn điện tử Sao Việt (mẫu)', 'HEALTHY', 1), CON('ic_bank', 'BANK', 'Ngân hàng Đông Hải – Open API (mẫu)', 'HEALTHY', 2), CON('ic_zalo', 'ZALO_OA', 'Zalo OA An Khang Vet', 'DEGRADED', 1, { lastError: 'RATE_LIMITED', latencyMs: 1900 }),
    CON('ic_sms', 'SMS', 'Brandname ANKHANGVET (mẫu)', 'HEALTHY', 3), CON('ic_mail', 'EMAIL', 'SMTP relay (mẫu)', 'HEALTHY', 1), CON('ic_maps', 'MAPS', 'Geocoding service (sample)', 'HEALTHY', 6),
    CON('ic_gps', 'GPS', 'Fleet tracker (sample)', 'DOWN', 4, { lastError: 'TIMEOUT', latencyMs: null }), CON('ic_lab', 'LAB', 'LIMS phòng kiểm nghiệm (mẫu)', 'DISABLED', 30),
  ]);
  P.store.seed('externalIdMappings', () => [
    { id: 'map1', connectionId: 'ic_einv', entityType: 'customerInvoice', internalId: 'iv1', externalId: '1C26TAK-0033', syncStatus: 'SYNCED', lastSyncAt: K.ago(30), conflictPolicy: 'EXTERNAL_WINS' },
    { id: 'map2', connectionId: 'ic_einv', entityType: 'customerInvoice', internalId: 'iv3', externalId: '1C26TAK-0021', syncStatus: 'PENDING', lastSyncAt: null, conflictPolicy: 'EXTERNAL_WINS' },
    { id: 'map3', connectionId: 'ic_bank', entityType: 'receipt', internalId: 'rc-2611-0001', externalId: 'FT26318004417', syncStatus: 'SYNCED', lastSyncAt: K.ago(8), conflictPolicy: 'EXTERNAL_WINS' },
    { id: 'map4', connectionId: 'ic_zalo', entityType: 'dealerContact', internalId: 'c7', externalId: 'zalo-uid-88213', syncStatus: 'CONFLICT', lastSyncAt: K.ago(50), conflictPolicy: 'PLATFORM_WINS' },
    { id: 'map5', connectionId: 'ic_lab', entityType: 'qualityInspection', internalId: 'qi-0007', externalId: 'LIMS-55102', syncStatus: 'PENDING', lastSyncAt: null, conflictPolicy: 'MANUAL' },
  ]);
  P.store.seed('webhookSubscriptions', () => [
    { id: 'wh1', url: 'https://bi.ankhang.example/hooks/platform', eventTypes: ['SalesOrderConfirmed', 'CustomerInvoicePosted', 'DealerAssignmentChanged'], status: 'ACTIVE', secretHint: '••••c41d', failing: false },
    { id: 'wh2', url: 'https://logistics.partner.example/in/ankhang', eventTypes: ['SalesOrderDelivered', 'RecallApproved'], status: 'ACTIVE', secretHint: '••••07be', failing: true },
  ]);
  const sign = (text) => { let a = 0x811c9dc5; for (const ch of String(text)) a = Math.imul(a ^ ch.charCodeAt(0), 16777619) >>> 0; return 'sha256=' + a.toString(16).padStart(8, '0').repeat(3) + '…'; };
  P.store.seed('webhookDeliveries', () => [
    { id: 'wd1', subscriptionId: 'wh1', eventType: 'SalesOrderConfirmed', eventId: 'evt_seed_1', signature: sign('evt_seed_1c41d'), status: 'DELIVERED', attempts: 1, responseCode: 200, sentAt: K.ago(20) },
    { id: 'wd2', subscriptionId: 'wh2', eventType: 'SalesOrderDelivered', eventId: 'evt_seed_2', signature: sign('evt_seed_207be'), status: 'FAILED', attempts: 2, responseCode: 503, sentAt: K.ago(19), nextRetryAt: K.ahead(0.1) },
  ]);
  const OUT = (n, eventType, status, hours, payload, extra) => Object.assign({ id: 'evt_seed_' + n, eventType, eventVersion: 1, occurredAt: K.ago(hours), correlationId: hex32(n), payload, status, attempts: 1 }, extra || {});
  P.store.seed('outboxMessages', () => [
    OUT(1, 'SalesOrderConfirmed', 'PUBLISHED', 20, { salesOrderId: 'so4', dealerAccountId: 'd5' }), OUT(2, 'SalesOrderDelivered', 'PUBLISHED', 19, { salesOrderId: 'so3', deliveryId: 'dl3', dealerAccountId: 'd2' }),
    OUT(3, 'CustomerInvoicePosted', 'FAILED', 18, { invoiceId: 'iv3', dealerAccountId: 'd2', total: 0 }, { error: 'CONSUMER_TIMEOUT', attempts: 2 }),
    OUT(4, 'DealerRiskChanged', 'FAILED', 12, { dealerAccountId: 'd10', from: 'MEDIUM', to: 'HIGH' }, { error: 'SCHEMA_INVALID', poison: true, attempts: 3 }),
    OUT(5, 'LotStatusChanged', 'DEAD_LETTER', 70, { lotId: 'l_nd_b', from: 'RELEASED', to: 'BLOCKED' }, { error: 'UNSUPPORTED_VERSION', poison: true, attempts: 5 }),
  ]);
  for (const c of ['inboxMessages', 'bankConfirmations']) P.store.seed(c, []);

  const manage = () => P.can('integration.manage');
  const conn = (id) => P.get('integrationConnections', id) || P.fail('NOT_FOUND');
  const OUTCOME = { OK: ['HEALTHY', 140, null], SLOW: ['DEGRADED', 2300, 'SLOW_RESPONSE'], FAIL: ['DOWN', null, 'TIMEOUT'] };
  const hooked = new Set();
  function hook(types) {
    for (const type of types.filter((t) => !hooked.has(t))) {
      hooked.add(type);
      P.on(type, (payload, msg) => { for (const s of P.where('webhookSubscriptions', (x) => x.status === 'ACTIVE' && x.eventTypes.includes(type))) K.int.deliver(s, type, msg.id); });
    }
  }
  K.int = {
    sign,
    test(id, outcome) {
      P.requireCan('integration.manage');
      const c = conn(id);
      if (!c.enabled) P.fail('INT_DISABLED');
      const [status, latencyMs, lastError] = OUTCOME[outcome] || OUTCOME.OK;
      P.trace.span('integration.call ' + c.type, latencyMs || 5000, { 'app.integration.id': c.id });
      P.audit('INTEGRATION_TESTED', 'integrationConnection', id, { old: c.status, new: status });
      return P.update('integrationConnections', id, { status, latencyMs, lastError, lastCheckedAt: P.now() });
    },
    // the secret itself is dropped here; only a four-character hint survives
    rotate(id, secret) {
      P.requireCan('integration.manage');
      conn(id);
      if (String(secret || '').length < 12) P.fail('INT_SECRET_WEAK');
      P.audit('INTEGRATION_CREDENTIAL_ROTATED', 'integrationConnection', id, { secret: '[REDACTED]' });
      return P.update('integrationConnections', id, { credentialHint: '••••' + String(secret).slice(-4), rotatedAt: P.now() });
    },
    setEnabled(id, on, reason) {
      P.requireCan('integration.manage');
      const c = conn(id);
      P.audit('INTEGRATION_' + (on ? 'ENABLED' : 'DISABLED'), 'integrationConnection', id, { old: c.enabled, new: on, reason: reason || null });
      return P.update('integrationConnections', id, { enabled: on, status: on ? 'DEGRADED' : 'DISABLED', lastError: null });
    },
    resync(id) {
      P.requireCan('integration.manage');
      const m = P.get('externalIdMappings', id) || P.fail('NOT_FOUND');
      P.audit('INTEGRATION_MAPPING_RESYNCED', 'externalIdMapping', id, { old: m.syncStatus, new: 'SYNCED', policy: m.conflictPolicy });
      return P.update('externalIdMappings', id, { syncStatus: 'SYNCED', lastSyncAt: P.now() });
    },
    addWebhook({ url, eventTypes }) {
      P.requireCan('integration.manage');
      if (!/^https:\/\/\S+$/.test(url || '')) P.fail('WEBHOOK_URL');
      if (!eventTypes || !eventTypes.length) P.fail('REQUIRED_FIELD', { field: T('ka.int.events') });
      const row = P.insert('webhookSubscriptions', { url, eventTypes: eventTypes.slice(), status: 'ACTIVE', secretHint: '••••' + P.id('k').slice(-4), failing: false });
      P.audit('INTEGRATION_WEBHOOK_ADDED', 'webhookSubscription', row.id, { eventTypes });
      hook(eventTypes);
      return row;
    },
    setWebhook(id, patch) {
      P.requireCan('integration.manage');
      P.audit('INTEGRATION_WEBHOOK_CHANGED', 'webhookSubscription', id, patch);
      return P.update('webhookSubscriptions', id, patch);
    },
    deliver(sub, eventType, eventId) {
      P.trace.span('webhook.deliver ' + eventType, 20, { 'app.webhook.id': sub.id });
      return P.insert('webhookDeliveries', { subscriptionId: sub.id, eventType, eventId, signature: sign(eventId + sub.secretHint), status: sub.failing ? 'FAILED' : 'DELIVERED', attempts: 1, responseCode: sub.failing ? 503 : 200, sentAt: P.now(), nextRetryAt: sub.failing ? K.ahead(1 / 30) : null });
    },
    retryDelivery(id) {
      P.requireCan('integration.manage');
      const d = P.get('webhookDeliveries', id) || P.fail('NOT_FOUND');
      const sub = P.get('webhookSubscriptions', d.subscriptionId) || { failing: true };
      const attempts = d.attempts + 1;
      const status = !sub.failing ? 'DELIVERED' : attempts >= 5 ? 'DEAD_LETTER' : 'FAILED';
      return P.update('webhookDeliveries', id, { attempts, status, responseCode: sub.failing ? 503 : 200, sentAt: P.now(), nextRetryAt: status === 'FAILED' ? K.ahead(Math.pow(2, attempts) / 60) : null });
    },
    envelope: (m) => ({ eventId: m.id, eventType: m.eventType, eventVersion: m.eventVersion, tenantId: m.tenantId, occurredAt: m.occurredAt, correlationId: m.correlationId, causationId: m.causationId || null, traceparent: m.correlationId ? '00-' + m.correlationId + '-' + m.correlationId.slice(8, 24) + '-01' : null, payload: m.payload }),
    // retryable failures go back out; poison messages or exhausted retries move to the dead-letter store
    retryMessage(id) {
      P.requireCan('integration.manage');
      const m = P.get('outboxMessages', id) || P.fail('NOT_FOUND');
      if (m.status !== 'FAILED') P.fail('INVALID_TRANSITION', { from: P.ts(m.status), cmd: T('ka.int.retry') });
      const attempts = (m.attempts || 1) + 1, dead = m.poison || attempts > 4;
      if (dead) P.audit('OUTBOX_DEAD_LETTERED', 'outboxMessage', id, { eventType: m.eventType, error: m.error });
      return P.update('outboxMessages', id, { attempts, status: dead ? 'DEAD_LETTER' : 'PUBLISHED', error: dead ? m.error : null });
    },
    requeue(id, reason) {
      P.requireCan('integration.manage');
      const m = P.get('outboxMessages', id) || P.fail('NOT_FOUND');
      if (m.status !== 'DEAD_LETTER') P.fail('INVALID_TRANSITION', { from: P.ts(m.status), cmd: T('ka.int.requeue') });
      P.audit('OUTBOX_REQUEUED', 'outboxMessage', id, { reason: reason || null });
      return P.update('outboxMessages', id, { status: 'PUBLISHED', poison: false, error: null, attempts: 1 });
    },
    // idempotent consumer: the inbox row keyed by event id is the guard
    consume({ eventId, eventType, eventVersion, source, payload }) {
      P.requireCan('integration.manage');
      if (!eventId || !eventType) P.fail('INBOUND_INVALID');
      const seen = P.find('inboxMessages', (m) => m.eventId === eventId);
      if (seen) {
        P.trace.span('inbox.duplicate ' + eventType, 1, { 'app.idempotency.replayed': true });
        P.update('inboxMessages', seen.id, { duplicates: seen.duplicates + 1, lastSeenAt: P.now() });
        return { duplicate: true, recordId: seen.recordId };
      }
      const inbox = { eventId, eventType, eventVersion: eventVersion || 1, source: source || 'BANK', duplicates: 0, receivedAt: P.now(), lastSeenAt: P.now() };
      if (inbox.eventVersion !== 1) { P.insert('inboxMessages', Object.assign(inbox, { status: 'REJECTED', reasonCode: 'UNSUPPORTED_VERSION', recordId: null })); return { rejected: true }; }
      const record = P.insert('bankConfirmations', { eventId, reference: (payload || {}).reference || null, amount: Number((payload || {}).amount) || 0, valueDate: P.today(), status: 'RECEIVED' });
      P.insert('inboxMessages', Object.assign(inbox, { status: 'PROCESSED', recordId: record.id }));
      P.trace.span('inbox.consume ' + eventType, 6);
      return { duplicate: false, recordId: record.id };
    },
  };
  P.onBoot(() => hook(Array.from(new Set((P.db.webhookSubscriptions || []).flatMap((s) => s.eventTypes)))));

  const run = (name, fn) => P.cmd('integration.' + name, fn);
  const saved = () => UI.toast(T('c.saved'));
  function connectionActions(c) {
    if (!manage()) return '';
    const test = () => UI.formModal({ title: T('ka.int.test') + ' — ' + T('ka.int.t.' + c.type), fields: [{ name: 'outcome', label: () => T('ka.int.outcome'), type: 'select', options: ['OK', 'SLOW', 'FAIL'], optPrefix: 'ka.int.o.', default: 'OK', required: true }],
      onSubmit: (v) => run('test', () => { const r = K.int.test(c.id, v.outcome); UI.toast(T('ka.int.tested', { status: P.ts(r.status), ms: r.latencyMs == null ? '—' : r.latencyMs }), r.status === 'HEALTHY' ? 'good' : 'warn'); }) });
    const rotate = () => UI.formModal({ title: T('ka.int.rotate'), intro: T('ka.int.secretHint'), fields: [{ name: 'secret', label: () => T('ka.int.secret'), type: 'password', required: true }], onSubmit: (v) => run('rotate', () => { K.int.rotate(c.id, v.secret); saved(); }) });
    const toggle = () => UI.confirm({ title: T(c.enabled ? 'ka.int.disable' : 'ka.int.enable'), text: c.provider, reason: true, danger: c.enabled, onYes: (reason) => run('toggle', () => { K.int.setEnabled(c.id, !c.enabled, reason); saved(); }) });
    return UI.menu(T('ka.usr.actions'), [c.enabled ? { label: T('ka.int.test'), run: test } : null, { label: T('ka.int.rotate'), run: rotate }, { label: T(c.enabled ? 'ka.int.disable' : 'ka.int.enable'), run: toggle }]);
  }
  const connectionsTab = () => UI.section(null, [UI.note(T('ka.int.sub')), UI.table({ key: 'ka.int.con', rows: P.all('integrationConnections'), cols: [
    K.col('type', 'f.type', { render: (c) => h('strong', null, T('ka.int.t.' + c.type)) }), K.col('provider', 'ka.int.provider'), K.col('status', 'f.status', { render: (c) => UI.badge(c.status) }),
    K.col('credentialHint', 'ka.int.credential', { render: (c) => h('code', null, c.credentialHint) }), K.col('rotatedAt', 'ka.int.rotated', { render: (c) => P.fmt.date(c.rotatedAt) }),
    K.col('lastCheckedAt', 'ka.int.checked', { render: (c) => P.fmt.datetime(c.lastCheckedAt) }), K.col('latencyMs', 'ka.int.latency', { align: 'right', render: (c) => (c.latencyMs == null ? '—' : P.fmt.num(c.latencyMs) + ' ms') }),
    K.col('lastError', 'ka.int.lastError', { render: (c) => (c.lastError ? h('code', null, c.lastError) : '') }), K.col('x', null, { render: connectionActions }),
  ] })]);
  const mappingsTab = () => UI.section(null, UI.table({ key: 'ka.int.map', rows: P.all('externalIdMappings'), cols: [
    K.col('connectionId', 'ka.int.connection', { render: (m) => T('ka.int.t.' + (P.get('integrationConnections', m.connectionId) || { type: 'LAB' }).type) }), K.col('entityType', 'ka.int.entity', { render: (m) => h('code', null, m.entityType) }),
    K.col('internalId', 'ka.int.internalId'), K.col('externalId', 'ka.int.externalId'), K.col('syncStatus', 'ka.int.syncStatus', { render: (m) => UI.badge(m.syncStatus, null, m.syncStatus === 'SYNCED' ? 'good' : m.syncStatus === 'CONFLICT' ? 'bad' : 'warn') }),
    K.col('lastSyncAt', 'ka.int.lastSync', { render: (m) => P.fmt.datetime(m.lastSyncAt) }), K.col('conflictPolicy', 'ka.int.policy', { render: (m) => T('ka.int.policy.' + m.conflictPolicy) }),
    K.col('x', null, { render: (m) => (manage() && m.syncStatus !== 'SYNCED' ? UI.btn(T('ka.int.resync'), () => run('resync', () => { K.int.resync(m.id); saved(); }), 'ghost') : '') }),
  ] }));
  const EVENT_TYPES = ['DealerAssignmentChanged', 'TouchpointRecorded', 'HandoverCompleted', 'SalesOrderConfirmed', 'SalesOrderDelivered', 'CustomerInvoicePosted', 'CustomerPaymentReceived', 'BatchReleased', 'RecallApproved', 'LotStatusChanged', 'DealerRiskChanged'];
  function webhooksTab() {
    const add = () => UI.formModal({ title: T('ka.int.addWebhook'), wide: true, fields: [{ name: 'url', label: () => T('ka.int.url'), required: true, wide: true, placeholder: 'https://' }, { name: 'eventTypes', label: () => T('ka.int.events'), type: 'multi', required: true, options: () => EVENT_TYPES.map((e) => ({ value: e, label: e })) }],
      onSubmit: (v) => run('addWebhook', () => { K.int.addWebhook(v); saved(); }) });
    const actions = (s) => (!manage() ? '' : UI.menu(T('ka.usr.actions'), [
      { label: T('ka.int.sendTest'), run: () => run('webhookTest', () => { K.int.deliver(s, s.eventTypes[0], P.id('evt')); saved(); }) },
      { label: T(s.status === 'ACTIVE' ? 'ka.int.pause' : 'ka.int.resume'), run: () => run('webhookToggle', () => { K.int.setWebhook(s.id, { status: s.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE' }); saved(); }) },
      { label: T(s.failing ? 'ka.int.endpointUp' : 'ka.int.endpointDown'), run: () => run('webhookFail', () => { K.int.setWebhook(s.id, { failing: !s.failing }); saved(); }) },
    ]));
    return [UI.section(null, UI.table({ key: 'ka.int.wh', rows: P.all('webhookSubscriptions'), cols: [
      K.col('url', 'ka.int.url', { render: (s) => h('code', null, s.url) }), K.col('eventTypes', 'ka.int.events', { value: (s) => s.eventTypes.join(', ') }), K.col('secretHint', 'ka.int.credential', { render: (s) => h('code', null, s.secretHint) }),
      K.col('status', 'f.status', { render: (s) => [UI.badge(s.status), s.failing ? [' ', UI.badge('DOWN')] : null] }), K.col('x', null, { render: actions }),
    ] }), manage() ? [UI.btn('+ ' + T('ka.int.addWebhook'), add, 'primary')] : null),
    UI.section(T('ka.int.deliveries'), UI.table({ key: 'ka.int.wd', rows: P.all('webhookDeliveries'), cols: [
      K.col('sentAt', 'ka.aud.when', { render: (d) => P.fmt.datetime(d.sentAt) }), K.col('url', 'ka.int.url', { value: (d) => (P.get('webhookSubscriptions', d.subscriptionId) || {}).url }), K.col('eventType', 'ka.int.eventType', { render: (d) => h('code', null, d.eventType) }),
      K.col('signature', 'ka.int.signature', { render: (d) => h('code', null, d.signature) }), K.col('attempts', 'ka.int.attempts', { align: 'right' }), K.col('responseCode', 'ka.int.response', { align: 'right' }),
      K.col('status', 'f.status', { render: (d) => UI.badge(d.status) }), K.col('nextRetryAt', 'ka.int.nextRetry', { render: (d) => P.fmt.datetime(d.nextRetryAt) }),
      K.col('x', null, { render: (d) => (manage() && d.status === 'FAILED' ? UI.btn(T('ka.int.retry'), () => run('webhookRetry', () => { K.int.retryDelivery(d.id); saved(); }), 'ghost') : '') }),
    ] }))];
  }
  const envelopeModal = (m) => UI.modal({ title: T('ka.int.envelope'), wide: true, body: K.pre(JSON.stringify(K.int.envelope(m), null, 2)), footer: [m.correlationId ? UI.btn(T('ka.aud.openTrace'), () => { UI.close(); P.go('#/portal/observe/traces/' + m.correlationId); }) : null, UI.btn(T('c.close'), () => UI.close(), 'ghost')] });
  function outboxTab() {
    const all = P.all('outboxMessages');
    const action = (m) => (!manage() ? '' : m.status === 'FAILED' ? UI.btn(T('ka.int.retry'), () => run('outboxRetry', () => { K.int.retryMessage(m.id); saved(); }), 'primary')
      : m.status === 'DEAD_LETTER' ? UI.btn(T('ka.int.requeue'), () => UI.confirm({ title: T('ka.int.requeue'), text: m.eventType, reason: true, onYes: (reason) => run('outboxRequeue', () => { K.int.requeue(m.id, reason); saved(); }) }), 'ghost') : '');
    const list = (key, rows) => ({ key, label: T('ka.int.' + key), count: rows.length, render: () => UI.table({ key: 'ka.int.out.' + key, rows, onRow: envelopeModal, cols: [
      K.col('occurredAt', 'ka.aud.when', { render: (m) => P.fmt.datetime(m.occurredAt) }), K.col('eventType', 'ka.int.eventType', { render: (m) => h('code', null, m.eventType) }), K.col('eventVersion', 'ka.int.version', { align: 'right' }),
      K.col('status', 'f.status', { render: (m) => UI.badge(m.status) }), K.col('attempts', 'ka.int.attempts', { align: 'right', value: (m) => m.attempts || 1 }), K.col('error', 'ka.int.lastError', { render: (m) => (m.error ? h('code', null, m.error) : '') }),
      K.col('correlationId', 'ka.aud.trace', { render: (m) => K.traceLink(m.correlationId) }), K.col('x', null, { render: action }),
    ] }) });
    const of = (status) => all.filter((m) => m.status === status);
    return UI.section(null, [UI.note(T('ka.int.outboxSub')), UI.tabs([list('all', all), list('pending', of('PENDING')), list('failed', of('FAILED')), list('dead', of('DEAD_LETTER'))], 'ka.int.outbox')]);
  }
  function inboundTab() {
    const st = P.vs('ka.int.in', { eventId: 'bank-evt-1001', reference: 'FT26326001188', amount: 25000000, last: null });
    const send = (version) => run('consume', () => { const r = K.int.consume({ eventId: st.eventId, eventType: 'BankPaymentConfirmed', eventVersion: version, source: 'BANK', payload: { reference: st.reference, amount: st.amount } }); st.last = r.rejected ? 'rejected' : r.duplicate ? 'duplicate' : 'processed'; });
    const fresh = () => { Object.assign(st, { eventId: 'bank-evt-' + (1000 + P.all('inboxMessages').length + 2), reference: 'FT263260' + String(Date.now()).slice(-5), last: null }); P.render(); };
    const inbox = P.all('inboxMessages'), field = (label, node) => h('div', { class: 'field' }, h('label', null, label), node);
    return [UI.section(null, [UI.note(T('ka.int.inboundSub')),
      h('div', { class: 'form-grid' }, field(T('ka.int.eventId'), K.input(st.eventId, (v) => { st.eventId = v; })), field(T('ka.int.reference'), K.input(st.reference, (v) => { st.reference = v; })), field(P.tf('amount'), K.input(st.amount, (v) => { st.amount = Number(v) || 0; }, { type: 'number' }))),
      manage() ? h('div', { class: 'actions', style: 'margin:10px 0' }, UI.btn(T(st.last ? 'ka.int.sendAgain' : 'ka.int.send'), () => send(1), 'primary'), UI.btn(T('ka.int.newId'), fresh), UI.btn(T('ka.int.sendV9'), () => send(9), 'ghost')) : null,
      st.last ? UI.note(T('ka.int.r.' + st.last), st.last === 'processed' ? 'good' : 'warn') : null,
      UI.stats(UI.stat(T('ka.int.inbox'), inbox.length), UI.stat(T('ka.int.records'), P.all('bankConfirmations').length, null, 'info'), UI.stat(T('ka.int.duplicates'), P.sum(inbox, 'duplicates'), null, 'warn'))]),
    UI.section(T('ka.int.inbox'), UI.table({ key: 'ka.int.inbox', rows: inbox, cols: [
      K.col('eventId', 'ka.int.eventId', { render: (m) => h('code', null, m.eventId) }), K.col('eventType', 'ka.int.eventType'), K.col('eventVersion', 'ka.int.version', { align: 'right' }), K.col('status', 'f.status', { render: (m) => UI.badge(m.status) }),
      K.col('duplicates', 'ka.int.duplicates', { align: 'right' }), K.col('receivedAt', 'ka.int.received', { render: (m) => P.fmt.datetime(m.receivedAt) }),
    ] }))];
  }
  const intPage = () => UI.page({ title: T('nav.ka.int'), subtitle: T('ka.int.sub'), body: UI.tabs([
    { key: 'connections', label: T('ka.int.connections'), count: P.all('integrationConnections').length, render: connectionsTab }, { key: 'mappings', label: T('ka.int.mappings'), render: mappingsTab },
    { key: 'webhooks', label: T('ka.int.webhooks'), render: webhooksTab }, { key: 'outbox', label: T('ka.int.outbox'), count: P.where('outboxMessages', (m) => m.status === 'FAILED').length || null, render: outboxTab },
    { key: 'inbound', label: T('ka.int.inbound'), render: inboundTab },
  ], 'ka.int') });
  P.page({ path: 'integrations', perm: 'integration.read', render: intPage, nav: { section: 'admin', order: 25, label: 'nav.ka.int' } });
})(window.P);
