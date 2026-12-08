(function (P) {
  const UI = P.ui, h = P.h;
  P.erp = P.erp || {};
  P.i18n.add({
    'ent.productLine': ['Dòng sản phẩm', 'Product line'], 'ent.productLine.pl': ['Dòng sản phẩm', 'Product lines'],
    'ent.productRegistration': ['Số đăng ký lưu hành', 'Product registration'], 'ent.productRegistration.pl': ['Đăng ký lưu hành', 'Product registrations'],
    'ent.formula': ['Công thức gốc', 'Master formula'], 'ent.formula.pl': ['Công thức gốc', 'Master formulas'],
    'ent.priceList': ['Bảng giá', 'Price list'], 'ent.priceList.pl': ['Bảng giá', 'Price lists'],
    'ent.promotion': ['Chương trình khuyến mãi', 'Promotion'], 'ent.promotion.pl': ['Khuyến mãi và chiết khấu', 'Promotions and discounts'],
    'prod.sub': ['Dữ liệu gốc dùng chung cho bán hàng, kho, sản xuất và chất lượng: thành phẩm, nguyên liệu và bao bì.', 'Master data shared by sales, stock, manufacturing and quality: finished goods, raw materials and packaging.'],
    'prod.noReg': ['Chưa có số đăng ký', 'No registration'],
    'prod.regInvalid': ['Sản phẩm không có số đăng ký lưu hành còn hiệu lực. Xuất xưởng để bán và xác nhận đơn hàng bị chặn.', 'This product has no valid registration. Release for sale and order confirmation are blocked.'],
    'prod.restricted': ['Thuốc thuộc diện kiểm soát đặc biệt: mọi biến động tồn kho được ghi vào sổ theo dõi riêng và phải đối chiếu định kỳ.', 'Restricted substance: every stock movement goes to a dedicated ledger and must be reconciled periodically.'],
    'prod.cold': ['Sản phẩm bảo quản lạnh: chỉ lưu và chuyển đến kho lạnh 2–8 °C.', 'Cold-chain product: store and transfer only to 2–8 °C cold stores.'],
    'prod.onHand': ['Tồn kho', 'On hand'], 'prod.available': ['Khả dụng', 'Available'], 'prod.quarantine': ['Đang biệt trữ', 'In quarantine'], 'prod.lots': ['Số lô còn hàng', 'Lots in stock'],
    'prod.whereUsed': ['Công thức có sử dụng', 'Formulas using this material'],
    'prod.formulaRestricted': ['Thành phần và quy trình của công thức là thông tin mật. Chỉ người có quyền mới xem được chi tiết.', 'Formula ingredients and process are confidential. Only authorized people can open the details.'],
    'prod.priceNow': ['Giá niêm yết hiện hành', 'Current list price'], 'prod.vsList': ['So với giá niêm yết', 'Versus list price'],
    'prod.attrs': ['Thuộc tính thuốc thú y', 'Veterinary attributes'],
    'reg.sub': ['Mỗi thuốc thú y phải có số đăng ký lưu hành còn hiệu lực. Hệ thống tự chuyển sang hết hạn và cảnh báo trước 90 ngày.', 'Every veterinary product needs a valid registration. The system expires registrations automatically and warns 90 days ahead.'],
    'reg.banner': ['{n} số đăng ký sẽ hết hạn trong 90 ngày tới, {m} số đã hết hạn. Sản phẩm hết đăng ký không được xuất xưởng và không được xác nhận đơn hàng.', '{n} registrations expire within 90 days and {m} have expired. Products without a valid registration cannot be released for sale or confirmed on orders.'],
    'reg.expiringOne': ['Số đăng ký còn {n} ngày hiệu lực. Cần nộp hồ sơ gia hạn.', 'This registration is valid for {n} more days. A renewal dossier is due.'],
    'reg.expiredOne': ['Số đăng ký đã hết hiệu lực. Sản phẩm đang bị chặn bán.', 'This registration is no longer valid. The product is blocked from sale.'],
    'reg.renewals': ['Lịch sử gia hạn', 'Renewal history'],
    'fml.sub': ['Công thức gốc theo phiên bản. Phiên bản đã duyệt không thể sửa; mọi thay đổi tạo phiên bản mới và phải được QA phê duyệt bằng chữ ký điện tử.', 'Versioned master formulas. An approved version cannot be edited; every change creates a new version that QA approves with an electronic signature.'],
    'fml.new': ['Công thức mới', 'New formula'],
    'fml.sensitive': ['Thông tin mật. Lượt xem của bạn đã được ghi nhật ký.', 'Confidential. Your view of this formula has been audited.'],
    'fml.immutable': ['Phiên bản đã duyệt là bất biến. Dùng "Tạo phiên bản mới" để thay đổi theo kiểm soát thay đổi.', 'An approved version is immutable. Use "Create new version" to change it under change control.'],
    'fml.supersededBy': ['Đã được thay thế bởi phiên bản', 'Superseded by version'], 'fml.nextDraft': ['Phiên bản kế tiếp đang soạn', 'Next version in preparation'],
    'fml.ingredients': ['Thành phần cho một mẻ chuẩn', 'Ingredients per standard batch'], 'fml.steps': ['Công đoạn sản xuất', 'Process steps'],
    'fml.batchHint': ['Số đơn vị thành phẩm của một mẻ chuẩn', 'Finished units in one standard batch'],
    'fml.materialCost': ['Chi phí nguyên vật liệu / mẻ', 'Material cost per batch'], 'fml.unitCost': ['Chi phí nguyên vật liệu / đơn vị', 'Material cost per unit'],
    'fml.stdCost': ['Giá thành chuẩn của sản phẩm', 'Product standard cost'], 'fml.perUnit': ['Định mức / đơn vị', 'Per unit'],
    'fml.active': ['Hoạt chất', 'Active ingredient'], 'fml.critical': ['Trọng yếu', 'Critical'], 'fml.ipc': ['Kiểm soát trong quá trình', 'In-process control'],
    'fml.yield': ['Giới hạn hiệu suất', 'Yield limits'],
    'price.sub': ['Thứ tự áp dụng: giá riêng của đại lý, rồi giá theo phân hạng, cuối cùng là bảng giá chung.', 'Resolution order: dealer-specific prices, then classification prices, then the base list.'],
    'price.check': ['Tra cứu giá áp dụng', 'Price resolution'], 'price.checkSub': ['Chọn đại lý và sản phẩm để xem bảng giá nào được áp dụng và vì sao.', 'Pick a dealer and a product to see which price list wins and why.'],
    'price.winner': ['Được áp dụng', 'Applied'], 'price.result': ['Giá áp dụng', 'Resolved price'], 'price.source': ['Nguồn giá', 'Price source'],
    'price.candidates': ['Các bảng giá liên quan theo thứ tự ưu tiên', 'Candidate price lists in priority order'],
    'price.notActive': ['Không hiệu lực', 'Not in force'], 'price.noItem': ['Không có sản phẩm này', 'Product not listed'], 'price.outranked': ['Bị bảng giá ưu tiên hơn thay thế', 'Outranked'],
    'price.pick': ['Chọn đại lý và sản phẩm để tra cứu.', 'Choose a dealer and a product.'],
    'price.promos': ['Khuyến mãi đang áp dụng cho sản phẩm', 'Active promotions for this product'],
    'promo.sub': ['Chương trình khuyến mãi và chính sách chiết khấu có thời hạn. Người lập không được tự duyệt.', 'Time-bounded promotions and discount policies. The author cannot approve their own program.'],
    'tab.registrations': ['Đăng ký lưu hành', 'Registrations'], 'tab.stock': ['Tồn kho theo lô', 'Stock by lot'], 'tab.formulas': ['Công thức', 'Formulas'], 'tab.prices': ['Lịch sử giá', 'Price history'], 'tab.products': ['Sản phẩm', 'Products'],
    'cmd.product.activate': ['Đưa vào sử dụng', 'Activate'], 'cmd.product.discontinue': ['Ngừng kinh doanh', 'Discontinue'],
    'cmd.productRegistration.activate': ['Xác nhận đã được cấp', 'Confirm granted'], 'cmd.productRegistration.renew': ['Gia hạn', 'Renew'], 'cmd.productRegistration.revoke': ['Ghi nhận bị thu hồi', 'Record revocation'],
    'cmd.productRegistration.expiry': ['Tự động hết hạn', 'Expired automatically'], 'cmd.expiry': ['Tự động hết hạn', 'Expired automatically'],
    'cmd.formula.revise': ['Sửa bản nháp', 'Edit draft'], 'cmd.formula.submit': ['Gửi QA xem xét', 'Submit for QA review'], 'cmd.formula.approve': ['Phê duyệt công thức', 'Approve formula'],
    'cmd.formula.sendBack': ['Trả lại để sửa', 'Send back'], 'cmd.formula.newVersion': ['Tạo phiên bản mới', 'Create new version'], 'cmd.formula.obsolete': ['Hủy hiệu lực', 'Make obsolete'],
    'cmd.formula.discard': ['Bỏ bản nháp', 'Discard draft'], 'cmd.formula.supersede': ['Bị thay thế bởi phiên bản mới', 'Superseded by a new version'],
    'cmd.priceList.activate': ['Duyệt và áp dụng', 'Approve and activate'], 'cmd.priceList.expire': ['Ngừng áp dụng', 'Expire'], 'cmd.priceList.duplicate': ['Tạo bảng giá điều chỉnh', 'Create revised copy'],
    'cmd.priceList.supersede': ['Bị thay thế bởi bảng giá mới', 'Superseded by a newer list'],
    'cmd.promotion.submit': ['Gửi duyệt', 'Submit for approval'], 'cmd.promotion.approve': ['Duyệt và kích hoạt', 'Approve and activate'], 'cmd.promotion.reject': ['Trả lại', 'Send back'], 'cmd.promotion.end': ['Kết thúc sớm', 'End early'],
    'f.productLineId': ['Dòng sản phẩm', 'Product line'], 'f.materialClass': ['Phân loại vật tư', 'Material class'], 'f.dosageForm': ['Dạng bào chế', 'Dosage form'],
    'f.activeIngredient': ['Hoạt chất', 'Active ingredient'], 'f.strength': ['Hàm lượng', 'Strength'], 'f.species': ['Loài sử dụng', 'Target species'], 'f.productClass': ['Ngành hàng', 'Product class'],
    'err.PRODUCT_CLASS_DISABLED': ['Doanh nghiệp chưa bật ngành hàng {cls}', 'This company has not enabled the product class {cls}'],
    'err.SPECIES_DISABLED': ['Đối tượng nuôi {species} không thuộc nhóm doanh nghiệp đã bật', 'The species {species} is not in a species group this company has enabled'],
    'f.withdrawalDays': ['Thời gian ngừng thuốc (ngày)', 'Withdrawal period (days)'], 'f.storage': ['Điều kiện bảo quản', 'Storage condition'], 'f.shelfLifeMonths': ['Hạn dùng (tháng)', 'Shelf life (months)'],
    'f.prescription': ['Thuốc kê đơn', 'Prescription only'], 'f.restricted': ['Kiểm soát đặc biệt', 'Restricted substance'], 'f.pack': ['Quy cách', 'Pack'], 'f.listPrice': ['Giá niêm yết', 'List price'],
    'f.standardCost': ['Giá thành chuẩn', 'Standard cost'], 'f.registration': ['Đăng ký lưu hành', 'Registration'], 'f.productCount': ['Số sản phẩm', 'Products'],
    'f.registrationNumber': ['Số đăng ký', 'Registration number'], 'f.authority': ['Cơ quan cấp', 'Authority'], 'f.presentation': ['Quy cách được duyệt', 'Approved presentation'], 'f.daysRemaining': ['Còn lại', 'Remaining'],
    'f.version': ['Phiên bản', 'Version'], 'f.batchSize': ['Cỡ mẻ chuẩn', 'Standard batch size'], 'f.yieldMinPct': ['Hiệu suất tối thiểu %', 'Minimum yield %'], 'f.yieldMaxPct': ['Hiệu suất tối đa %', 'Maximum yield %'],
    'f.materialId': ['Nguyên vật liệu', 'Material'], 'f.isActive': ['Hoạt chất', 'Active'], 'f.stepNo': ['Bước', 'Step'], 'f.stepName': ['Công đoạn', 'Step'], 'f.critical': ['Trọng yếu', 'Critical'],
    'f.ipcName': ['Chỉ tiêu kiểm soát', 'In-process control'], 'f.ipcMin': ['Tối thiểu', 'Min'], 'f.ipcMax': ['Tối đa', 'Max'], 'f.ipcUnit': ['Đơn vị đo', 'Unit of measure'], 'f.equipmentId': ['Thiết bị', 'Equipment'],
    'f.approvedAt': ['Thời điểm duyệt', 'Approved at'], 'f.changeReason': ['Lý do thay đổi', 'Reason for change'], 'f.previousVersionId': ['Phiên bản trước', 'Previous version'],
    'f.priceScope': ['Phạm vi áp dụng', 'Applies to'], 'f.items': ['Giá theo sản phẩm', 'Prices by product'], 'f.itemCount': ['Số sản phẩm', 'Products'], 'f.adjustPct': ['Điều chỉnh giá %', 'Price adjustment %'],
    'f.promoType': ['Hình thức', 'Mechanic'], 'f.minQty': ['Số lượng tối thiểu', 'Minimum quantity'], 'f.buyQty': ['Mua', 'Buy'], 'f.freeQty': ['Tặng', 'Get free'], 'f.productIds': ['Sản phẩm áp dụng', 'Products'], 'f.budget': ['Ngân sách', 'Budget'],
    'f.priceListId': ['Bảng giá', 'Price list'], 'f.applicable': ['Áp dụng được', 'Applicable'], 'f.rank': ['Ưu tiên', 'Priority'],
    'st.FINISHED': ['Thành phẩm', 'Finished good'], 'st.RAW': ['Nguyên liệu', 'Raw material'], 'st.PACKAGING': ['Bao bì', 'Packaging'], 'st.API': ['Hoạt chất (API)', 'Active ingredient (API)'], 'st.EXCIPIENT': ['Tá dược', 'Excipient'],
    'st.POWDER': ['Bột hòa tan', 'Soluble powder'], 'st.ORAL_SOLUTION': ['Dung dịch uống', 'Oral solution'], 'st.INJECTABLE': ['Thuốc tiêm', 'Injectable'], 'st.PREMIX': ['Premix trộn thức ăn', 'Premix'],
    'st.TABLET': ['Viên nén', 'Tablet'], 'st.TOPICAL': ['Dùng ngoài', 'Topical'], 'st.VACCINE': ['Vắc-xin / sinh phẩm', 'Vaccine or biological'], 'st.PELLET': ['Thức ăn viên', 'Feed pellet'], 'st.GRANULE': ['Dạng hạt', 'Granule'], 'st.LIQUID': ['Dung dịch', 'Liquid'],
    'st.AMBIENT': ['Nhiệt độ thường', 'Ambient'], 'st.COOL': ['Mát 8–15 °C', 'Cool 8–15 °C'], 'st.COLD': ['Lạnh 2–8 °C', 'Cold 2–8 °C'], 'st.CONTROLLED': ['Khu kiểm soát ra vào', 'Controlled access'],
    'st.DISCONTINUED': ['Ngừng kinh doanh', 'Discontinued'], 'st.BASE': ['Mọi đại lý', 'All dealers'], 'st.CLASSIFICATION': ['Theo phân hạng', 'By classification'], 'st.DEALER_SPECIFIC': ['Riêng một đại lý', 'One dealer'],
    'st.DISCOUNT_PCT': ['Chiết khấu %', 'Percentage discount'], 'st.BUY_X_GET_Y': ['Mua X tặng Y', 'Buy X get Y'], 'st.VOLUME_REBATE': ['Thưởng sản lượng', 'Volume rebate'],
    'err.PRODUCT_INCOMPLETE': ['Thành phẩm cần có dạng bào chế, hạn dùng và thời gian ngừng thuốc trước khi đưa vào sử dụng', 'A finished good needs a dosage form, shelf life and withdrawal period before activation'],
    'err.PRODUCT_HAS_STOCK': ['Sản phẩm còn {qty} tồn kho đang giữ cho đơn hàng, chưa thể ngừng kinh doanh', 'The product still has {qty} reserved for orders and cannot be discontinued yet'],
    'err.REG_VALIDITY_PAST': ['Ngày hết hiệu lực phải sau hôm nay', 'The validity end date must be in the future'],
    'err.FORMULA_BATCH_SIZE': ['Cỡ mẻ chuẩn phải lớn hơn 0', 'The standard batch size must be above 0'],
    'err.FORMULA_YIELD_RANGE': ['Hiệu suất tối thiểu phải nhỏ hơn hiệu suất tối đa', 'The minimum yield must be below the maximum yield'],
    'err.FORMULA_QTY': ['Định mức của {what} phải lớn hơn 0', 'The quantity of {what} must be above 0'],
    'err.FORMULA_NO_ACTIVE': ['Công thức phải có ít nhất một hoạt chất', 'The formula needs at least one active ingredient'],
    'err.FORMULA_NO_STEPS': ['Công thức phải có công đoạn sản xuất và ít nhất một công đoạn trọng yếu', 'The formula needs process steps, at least one of them critical'],
    'err.FORMULA_IPC_RANGE': ['Giới hạn kiểm soát của bước {no} không hợp lệ', 'The control limits of step {no} are not valid'],
    'err.FORMULA_DRAFT_EXISTS': ['Sản phẩm đã có phiên bản {version} đang soạn hoặc chờ duyệt', 'Version {version} of this product is already in preparation or review'],
    'err.PRICE_VALIDITY': ['Ngày hết hiệu lực phải sau ngày bắt đầu và chưa trôi qua', 'The end date must follow the start date and must not be in the past'],
    'err.PROMO_INCOMPLETE': ['Chương trình cần sản phẩm áp dụng và mức ưu đãi lớn hơn 0', 'The promotion needs products and a benefit above 0'],
    'ntf.regExpiring': ['Số đăng ký {no} của {product} còn {n} ngày hiệu lực', 'Registration {no} for {product} expires in {n} days'],
    'ntf.regExpired': ['Số đăng ký {no} của {product} đã hết hiệu lực, sản phẩm bị chặn bán', 'Registration {no} for {product} has expired; the product is blocked from sale'],
    'ntf.formulaReview': ['Công thức {code} phiên bản {version} chờ QA phê duyệt', 'Formula {code} version {version} is waiting for QA approval'],
    'ntf.formulaApproved': ['Công thức {code} phiên bản {version} đã được phê duyệt', 'Formula {code} version {version} has been approved'],
  });

  P.roles.grant('REGULATORY_OFFICER', ['formula.update']);
  P.roles.grant('FINANCE_CONTROLLER', ['pricing.approve']);
  for (const role of ['SALES_DIRECTOR', 'AREA_MANAGER', 'QA_APPROVER', 'PRODUCTION_PLANNER', 'COMPLIANCE_OFFICER', 'DEALER_CARE']) P.roles.grant(role, ['product_registration.read']);

  // the store keeps its own row revision in "version", so the formula version is restored after every write
  const coreUpdate = P.update;
  P.update = (name, id, patch) => { const row = coreUpdate(name, id, patch); if (name === 'formulas' && row.versionNo) row.version = row.versionNo; return row; };

  const C = (k, render, align) => ({ key: k, label: () => P.t(k), render, align });
  const fin = (v) => v.type === 'FINISHED';
  const product = (id) => P.get('products', id) || {};
  const byExpiry = (a, b) => P.collate(a.expiryDate || '9999', b.expiryDate || '9999');
  const byNewest = (a, b) => P.collate(b.validFrom || '', a.validFrom || '');

  // ---- registrations ------------------------------------------------------
  const regDays = (r) => P.daysBetween(P.today(), r.validTo);
  const regExpiring = (r) => r.status === 'ACTIVE' && regDays(r) >= 0 && regDays(r) <= 90;
  const regLapsed = (r) => r.status === 'EXPIRED' || (r.status === 'ACTIVE' && regDays(r) < 0);
  const regParams = (r) => ({ no: r.registrationNo, product: P.labelOf('products', r.productId), n: regDays(r) });
  const regTag = (p) => {
    if (!fin(p)) return '';
    const g = P.svc.reg.registration(p.id);
    if (!g) return UI.badge('NO', P.t('prod.noReg'), 'bad');
    if (!P.svc.reg.valid(p.id)) return UI.badge('EXPIRED', g.registrationNo + ' · ' + P.ts(g.status === 'ACTIVE' ? 'EXPIRED' : g.status), 'bad');
    return UI.badge(regExpiring(g) ? 'EXPIRING' : 'VALID', g.registrationNo);
  };
  P.erp.expireRegistrations = () => {
    const due = P.where('productRegistrations', (r) => r.status === 'ACTIVE' && r.validTo < P.today());
    for (const r of due) {
      (r.statusHistory = r.statusHistory || []).push({ status: 'EXPIRED', at: P.now(), by: 'system', cmd: 'expiry' });
      r.status = 'EXPIRED';
      P.notify({ role: 'REGULATORY_OFFICER', key: 'ntf.regExpired', params: regParams(r), link: P.href('productRegistration', r.id) });
    }
    return due.length;
  };
  P.erp.alertRegistrations = () => {
    const due = P.where('productRegistrations', (r) => regExpiring(r) && !r.alertedOn);
    for (const r of due) {
      r.alertedOn = P.today();
      P.notify({ role: 'REGULATORY_OFFICER', key: 'ntf.regExpiring', params: regParams(r), link: P.href('productRegistration', r.id) });
    }
    return due.length;
  };
  P.onBoot(() => { P.erp.expireRegistrations(); P.erp.alertRegistrations(); });

  const daysCell = (r) => (regLapsed(r) ? UI.badge('EXPIRED') : r.status !== 'ACTIVE' ? '' : regExpiring(r) ? UI.badge('EXPIRING', P.t('c.days', { n: regDays(r) })) : P.t('c.days', { n: regDays(r) }));
  P.entity({
    key: 'productRegistration', collection: 'productRegistrations', path: 'registrations', nav: { section: 'sales', order: 22 }, subtitle: 'reg.sub',
    perm: { read: 'product_registration.read', create: 'product_registration.create', update: 'product_registration.update' },
    title: (r) => r.registrationNo, sub: (r) => P.labelOf('products', r.productId), statusField: 'status', initial: 'PENDING', states: ['PENDING', 'ACTIVE'],
    editable: (r) => r.status === 'PENDING',
    rowClass: (r) => (regLapsed(r) || r.status === 'REVOKED' ? 'row-bad' : regExpiring(r) ? 'row-warn' : ''),
    columns: ['registrationNo', 'productId', 'authority', 'validFrom', 'validTo', 'daysRemaining', 'status', { key: 'x', label: '', render: (r) => (['ACTIVE', 'EXPIRED'].includes(r.status) && P.can('product_registration.update') ? UI.btn(P.t('cmd.productRegistration.renew'), () => P.runCommand('productRegistration', 'renew', r), 'ghost') : '') }],
    fields: [
      { name: 'productId', type: 'ref', collection: 'products', required: true, filter: fin, noEdit: true },
      { name: 'registrationNo', label: () => P.t('f.registrationNumber'), required: true }, { name: 'authority', required: true, default: 'Cục Thú y' }, { name: 'presentation' },
      { name: 'validFrom', type: 'date', required: true, default: () => P.today() }, { name: 'validTo', type: 'date', required: true, default: () => P.days(1825) },
      { name: 'daysRemaining', auto: true, render: daysCell }, { name: 'status', type: 'select', auto: true },
    ],
    listTop: (rows) => { const n = rows.filter(regExpiring).length, m = rows.filter(regLapsed).length; return n || m ? UI.note(P.t('reg.banner', { n, m }), m ? 'bad' : 'warn') : null; },
    banner: (r) => (regLapsed(r) ? UI.note(P.t('reg.expiredOne'), 'bad') : regExpiring(r) ? UI.note(P.t('reg.expiringOne', { n: regDays(r) }), 'warn') : null),
    overview: (r) => ((r.renewals || []).length ? UI.section(P.t('reg.renewals'), UI.table({ key: 'renew:' + r.id, search: false, rows: r.renewals, cols: [C('f.date', (x) => P.fmt.datetime(x.at)), C('f.validFrom', (x) => P.fmt.date(x.from)), C('f.validTo', (x) => P.fmt.date(x.to)), C('f.performedBy', (x) => P.userName(x.by)), C('f.note', (x) => x.note || '')] })) : null),
    commands: [
      { name: 'activate', from: ['PENDING'], to: 'ACTIVE', perm: 'product_registration.update', primary: true, guard: (r) => { if (r.validTo < P.today()) P.fail('REG_VALIDITY_PAST'); } },
      { name: 'renew', from: ['ACTIVE', 'EXPIRED'], to: 'ACTIVE', perm: 'product_registration.update', primary: true,
        form: [{ name: 'registrationNo', label: () => P.t('f.registrationNumber'), required: true }, { name: 'validTo', type: 'date', required: true }, { name: 'note', type: 'textarea' }],
        values: (r) => ({ registrationNo: r.registrationNo, validTo: P.days(1825) }),
        guard: (r, i) => { if (i.validTo && i.validTo <= P.today()) P.fail('REG_VALIDITY_PAST'); },
        run: (r, i) => { (r.renewals = r.renewals || []).push({ at: P.now(), by: P.session.userId, from: r.validTo, to: i.validTo, note: i.note || null }); r.registrationNo = i.registrationNo || r.registrationNo; r.validTo = i.validTo; r.alertedOn = null; }, event: 'ProductRegistrationRenewed' },
      { name: 'revoke', from: ['ACTIVE'], to: 'REVOKED', perm: 'product_registration.update', reason: true, danger: true },
    ],
  });

  // ---- product lines and products -----------------------------------------
  P.entity({
    key: 'productLine', collection: 'productLines', path: 'product-lines', nav: { section: 'sales', order: 21 }, detail: false,
    perm: { read: 'product.read', create: 'product.create', update: 'product.update' },
    columns: ['code', 'name', { key: 'productCount', label: () => P.tf('productCount'), align: 'right', value: (r) => P.where('products', (p) => p.productLineId === r.id).length }],
    fields: [{ name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }],
  });

  const lotTable = (lots, key) => UI.table({ key, search: false, pageSize: 20, rows: lots, rowClass: (l) => (l.expiryDate < P.today() ? 'row-bad' : P.daysBetween(P.today(), l.expiryDate) <= 90 ? 'row-warn' : ''), cols: [
    C('f.lotNo', (l) => P.linkTo('inventoryLot', l.id, l.lotNo) || l.lotNo), C('f.warehouseId', (l) => P.labelOf('warehouses', l.warehouseId)), C('f.status', (l) => UI.badge(l.status)),
    C('f.expiryDate', (l) => P.fmt.date(l.expiryDate)), C('prod.onHand', (l) => P.fmt.num(l.qty) + ' ' + l.uom, 'right'), C('prod.available', (l) => P.fmt.num(P.svc.inv.lotAvailable(l)), 'right'),
  ] });
  const stockTab = (p) => {
    const lots = P.svc.inv.lots(p.id).filter((l) => l.qty > 0).sort(byExpiry);
    return [
      UI.stats(UI.stat(P.t('prod.onHand'), P.fmt.num(P.svc.inv.onHand(p.id)), p.uom), UI.stat(P.t('prod.available'), P.fmt.num(P.svc.inv.available(p.id)), null, 'good'), UI.stat(P.t('prod.quarantine'), P.fmt.num(P.svc.inv.onHand(p.id, { status: 'QUARANTINE' })), null, 'warn'), UI.stat(P.t('prod.lots'), lots.length)),
      UI.section(null, lotTable(lots, 'plots:' + p.id)),
    ];
  };
  const usesMaterial = (f, id) => f.lines.some((l) => l.productId === id);
  const formulaTab = (p) => {
    const rows = P.where('formulas', (f) => (fin(p) ? f.productId === p.id : usesMaterial(f, p.id))).sort((a, b) => b.version - a.version);
    const open = P.can('formula.read');
    return UI.section(fin(p) ? null : P.t('prod.whereUsed'), [open ? null : UI.note(P.t('prod.formulaRestricted'), 'warn'), UI.table({ key: 'pfml:' + p.id, search: false, rows, onRow: open ? (f) => P.go(P.href('formula', f.id)) : null, cols: [
      C('f.code', (f) => f.code), C('f.productId', (f) => P.labelOf('products', f.productId)), C('f.version', (f) => 'v' + f.version), C('f.batchSize', (f) => P.fmt.num(f.batchSize) + ' ' + f.uom, 'right'), C('f.status', (f) => UI.badge(f.status)), C('f.approvedBy', (f) => P.userName(f.approvedBy)),
    ] })]);
  };
  const scopeLabel = (l) => (l.dealerAccountId ? P.labelOf('dealerAccounts', l.dealerAccountId) || P.ts('DEALER_SPECIFIC') : l.classification ? P.ts('CLASSIFICATION') + ': ' + P.ts(l.classification) : P.ts('BASE'));
  const itemOf = (list, productId) => (list.items || []).find((i) => i.productId === productId);
  const priceTab = (p) => {
    const rows = P.where('priceLists', (l) => itemOf(l, p.id) && (!l.dealerAccountId || P.canSeeDealer(l.dealerAccountId))).sort(byNewest);
    const pct = (l) => (p.listPrice ? P.fmt.pct(itemOf(l, p.id).price / p.listPrice - 1, 1) : '');
    return [UI.section(null, UI.kv([[P.t('prod.priceNow'), P.fmt.money(p.listPrice)]])), UI.section(null, UI.table({ key: 'pprice:' + p.id, search: false, rows, onRow: (l) => P.go(P.href('priceList', l.id)), cols: [
      C('f.priceListId', (l) => l.code + ' — ' + P.L(l.name)), C('f.priceScope', scopeLabel), C('f.validFrom', (l) => P.fmt.date(l.validFrom)), C('f.validTo', (l) => P.fmt.date(l.validTo)),
      C('f.price', (l) => P.fmt.money(itemOf(l, p.id).price, l.currency), 'right'), C('prod.vsList', pct, 'right'), C('f.status', (l) => UI.badge(l.status)),
    ] }))];
  };

  // PROFILE-003: finished products belong to one class the tenant has enabled, for species it serves
  function checkClass(v) {
    if (!fin(v)) return;
    if (!P.industry.hasClass(v.productClass)) P.fail('PRODUCT_CLASS_DISABLED', { cls: v.productClass ? P.t('pc.' + v.productClass) : '—' });
    const allowed = new Set(P.industry.species().map((x) => x.code));
    const off = (v.species || []).find((c) => !allowed.has(c));
    if (off) P.fail('SPECIES_DISABLED', { species: P.industry.speciesText([off]) });
  }
  P.product = Object.assign(P.product || {}, { checkClass });

  P.entity({
    key: 'product', collection: 'products', path: 'products', nav: { section: 'sales', order: 20 }, subtitle: 'prod.sub',
    perm: { read: 'product.read', create: 'product.create', update: 'product.update' },
    title: (r) => P.L(r.name), sub: (r) => r.code + '  ' + P.ts(r.type), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'ACTIVE', 'DISCONTINUED'],
    columns: ['code', 'name', 'type', 'productClass', 'productLineId', 'dosageForm', 'storage', 'listPrice', { key: 'registration', label: () => P.tf('registration'), render: regTag }, 'status'],
    rowClass: (r) => (fin(r) && r.status === 'ACTIVE' && !P.svc.reg.valid(r.id) ? 'row-bad' : ''),
    fields: [
      { name: 'code', required: true, noEdit: true }, { name: 'name', type: 'i18n', required: true },
      { name: 'type', type: 'select', options: ['FINISHED', 'RAW', 'PACKAGING'], required: true, default: 'FINISHED', noEdit: true },
      { name: 'productClass', type: 'select', options: () => P.industry.classes(), optPrefix: 'pc.', required: true, show: fin },
      { name: 'productLineId', type: 'ref', collection: 'productLines', show: fin },
      { name: 'materialClass', type: 'select', options: ['API', 'EXCIPIENT', 'PACKAGING'], show: (v) => !fin(v) },
      { name: 'uom', required: true }, { name: 'pack', show: fin },
      { name: 'dosageForm', type: 'select', options: ['INJECTABLE', 'ORAL_SOLUTION', 'POWDER', 'PREMIX', 'TABLET', 'TOPICAL', 'VACCINE', 'PELLET', 'GRANULE', 'LIQUID'], show: fin },
      { name: 'activeIngredient', show: fin }, { name: 'strength', show: fin }, { name: 'species', type: 'multi', options: () => P.industry.species().map((x) => ({ value: x.code, label: P.L(x.name) })), render: (r) => P.industry.speciesText(r.species), show: fin },
      { name: 'withdrawalDays', type: 'number', min: 0, show: fin },
      { name: 'storage', type: 'select', options: ['AMBIENT', 'COOL', 'COLD', 'CONTROLLED'], required: true, default: 'AMBIENT', badge: true },
      { name: 'shelfLifeMonths', type: 'number', min: 0 },
      { name: 'prescription', type: 'bool', show: fin }, { name: 'restricted', type: 'bool' },
      { name: 'listPrice', type: 'money', min: 0, show: fin }, { name: 'standardCost', type: 'money', min: 0 },
      { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { if (P.find('products', (p) => p.code === v.code)) P.fail('DUPLICATE', { what: v.code }); checkClass(v); },
    beforeUpdate: (v, row) => checkClass(Object.assign({}, row, v)),
    banner: (r) => [
      fin(r) && !P.svc.reg.valid(r.id) ? UI.note(P.t('prod.regInvalid'), 'bad') : null,
      r.restricted ? UI.note(P.t('prod.restricted'), 'warn') : null,
      r.storage === 'COLD' ? UI.note(P.t('prod.cold')) : null,
    ],
    extraKv: (r) => (fin(r) ? [[P.tf('registration'), regTag(r)]] : []).concat(P.can('inventory.read') ? [[P.t('prod.onHand'), P.fmt.num(P.svc.inv.onHand(r.id)) + ' ' + r.uom], [P.t('prod.available'), P.fmt.num(P.svc.inv.available(r.id)) + ' ' + r.uom]] : []),
    commands: [
      { name: 'activate', from: ['DRAFT', 'DISCONTINUED'], to: 'ACTIVE', perm: 'product.update', primary: true, guard: (r) => { if (fin(r) && (!r.dosageForm || r.shelfLifeMonths == null || r.withdrawalDays == null)) P.fail('PRODUCT_INCOMPLETE'); }, event: 'ProductActivated' },
      { name: 'discontinue', from: ['ACTIVE'], to: 'DISCONTINUED', perm: 'product.update', reason: true, danger: true, event: 'ProductDiscontinued',
        guard: (r) => { const held = P.sum(P.where('inventoryReservations', (x) => x.productId === r.id && x.status === 'ACTIVE'), 'qty'); if (held) P.fail('PRODUCT_HAS_STOCK', { qty: P.fmt.num(held) }); } },
    ],
    tabs: [
      { key: 'registrations', show: fin, count: (r) => P.where('productRegistrations', (x) => x.productId === r.id).length,
        render: (r) => UI.section(null, P.rel('productRegistration', P.where('productRegistrations', (x) => x.productId === r.id), ['registrationNo', 'authority', 'validFrom', 'validTo', 'daysRemaining', 'status'], { search: false, onRow: P.can('product_registration.read') ? (x) => P.go(P.href('productRegistration', x.id)) : null }), [P.can('product_registration.create') ? UI.btn('+ ' + P.t('ent.productRegistration'), () => P.createEntity('productRegistration', { productId: r.id }, () => P.render())) : null]) },
      { key: 'stock', show: () => P.can('inventory.read'), render: stockTab },
      { key: 'formulas', count: (r) => P.where('formulas', (f) => (fin(r) ? f.productId === r.id : usesMaterial(f, r.id))).length, render: formulaTab },
      { key: 'prices', show: (r) => fin(r) && P.can('pricing.read'), render: priceTab },
    ],
  });

  // ---- master formulas ----------------------------------------------------
  const lineCost = (l) => (Number(l.qty) || 0) * (product(l.productId).standardCost || 0);
  P.erp.formulaCost = (f) => { const material = P.sum(f.lines || [], lineCost); return { material, perUnit: f.batchSize ? material / f.batchSize : 0 }; };
  const ipcText = (s) => (s.ipc ? P.L(s.ipc.name) + ': ' + P.fmt.num(s.ipc.min) + ' – ' + P.fmt.num(s.ipc.max) + ' ' + (s.ipc.unit || '') : '—');
  const openVersion = (productId) => P.find('formulas', (f) => f.productId === productId && ['DRAFT', 'IN_REVIEW'].includes(f.status));
  const nextVersion = (productId) => Math.max(0, ...P.where('formulas', (f) => f.productId === productId).map((f) => f.version)) + 1;
  const flatStep = (s) => ({ no: s.no, name: s.name, critical: s.critical, ipcName: s.ipc ? s.ipc.name : null, ipcMin: s.ipc ? s.ipc.min : null, ipcMax: s.ipc ? s.ipc.max : null, ipcUnit: s.ipc ? s.ipc.unit : null, equipmentId: s.equipmentId });
  const toStep = (s, i) => {
    const hasIpc = s.ipcName && s.ipcName.vi;
    if (hasIpc && !(Number(s.ipcMin) <= Number(s.ipcMax))) P.fail('FORMULA_IPC_RANGE', { no: s.no || i + 1 });
    return { no: Number(s.no) || i + 1, name: s.name, critical: !!s.critical, ipc: hasIpc ? { name: s.ipcName, min: Number(s.ipcMin), max: Number(s.ipcMax), unit: s.ipcUnit || '' } : null, equipmentId: s.equipmentId || null };
  };
  const toLine = (l) => {
    if (!(Number(l.qty) > 0)) P.fail('FORMULA_QTY', { what: P.labelOf('products', l.productId) });
    return { productId: l.productId, qty: Number(l.qty), uom: product(l.productId).uom, isActive: !!l.isActive };
  };
  function content(v) {
    if (!(v.batchSize > 0)) P.fail('FORMULA_BATCH_SIZE');
    if (!(v.yieldMinPct < v.yieldMaxPct)) P.fail('FORMULA_YIELD_RANGE');
    const ids = (v.lines || []).map((l) => l.productId);
    const dup = ids.find((id, i) => ids.indexOf(id) !== i);
    if (dup) P.fail('DUPLICATE', { what: P.labelOf('products', dup) });
    return { batchSize: Number(v.batchSize), yieldMinPct: Number(v.yieldMinPct), yieldMaxPct: Number(v.yieldMaxPct), lines: (v.lines || []).map(toLine), steps: (v.steps || []).map(toStep).sort((a, b) => a.no - b.no) };
  }
  function complete(f) {
    if (!f.lines.length) P.fail('NO_LINES');
    if (!f.lines.some((l) => l.isActive)) P.fail('FORMULA_NO_ACTIVE');
    if (!f.steps.some((s) => s.critical)) P.fail('FORMULA_NO_STEPS');
  }
  const addFormula = (data) => {
    const row = P.insert('formulas', Object.assign({ status: 'DRAFT', approvedBy: null, statusHistory: [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create', reason: data.changeReason || null }] }, data));
    row.version = row.versionNo;
    P.audit('FORMULA.CREATE', 'formula', row.id, { version: row.version });
    return row;
  };
  P.erp.createFormula = (v) => {
    P.requireCan('formula.create');
    const p = P.get('products', v.productId);
    if (!p || !fin(p)) P.fail('NOT_FOUND');
    const open = openVersion(p.id);
    if (open) P.fail('FORMULA_DRAFT_EXISTS', { version: open.version });
    return addFormula(Object.assign(content(v), { code: 'CT-' + p.code, productId: p.id, versionNo: nextVersion(p.id), uom: p.uom }));
  };
  P.erp.newFormulaVersion = (f, reason) => {
    const open = openVersion(f.productId);
    if (open) P.fail('FORMULA_DRAFT_EXISTS', { version: open.version });
    const copy = JSON.parse(JSON.stringify({ lines: f.lines, steps: f.steps }));
    return addFormula(Object.assign(copy, { code: f.code, productId: f.productId, versionNo: nextVersion(f.productId), uom: f.uom, batchSize: f.batchSize, yieldMinPct: f.yieldMinPct, yieldMaxPct: f.yieldMaxPct, previousVersionId: f.id, changeReason: reason || null }));
  };
  const contentFields = (isNew) => [
    isNew ? { name: 'productId', type: 'ref', collection: 'products', required: true, filter: (p) => fin(p) && p.status !== 'DISCONTINUED' } : null,
    { name: 'batchSize', type: 'number', required: true, min: 0, hint: () => P.t('fml.batchHint') },
    { name: 'yieldMinPct', type: 'number', required: true, default: 97, min: 0 }, { name: 'yieldMaxPct', type: 'number', required: true, default: 101, min: 0 },
    { name: 'lines', label: () => P.t('fml.ingredients'), type: 'lines', required: true, newLine: () => ({ isActive: false }), fields: [
      { name: 'productId', label: () => P.t('f.materialId'), type: 'ref', collection: 'products', required: true, filter: (p) => !fin(p) && p.status === 'ACTIVE' },
      { name: 'qty', type: 'number', required: true, min: 0 }, { name: 'uom', type: 'computed', value: (l) => product(l.productId).uom || '' },
      { name: 'isActive', type: 'bool' }, { name: 'amount', type: 'computed', value: (l) => P.fmt.money(lineCost(l)) },
    ] },
    { name: 'steps', label: () => P.t('fml.steps'), type: 'lines', required: true, newLine: (v) => ({ no: (v.steps || []).length + 1, critical: false }), fields: [
      { name: 'no', label: () => P.t('f.stepNo'), type: 'number', required: true, min: 1 }, { name: 'name', label: () => P.t('f.stepName'), type: 'i18n', required: true }, { name: 'critical', type: 'bool' },
      { name: 'ipcName', type: 'i18n' }, { name: 'ipcMin', type: 'number' }, { name: 'ipcMax', type: 'number' }, { name: 'ipcUnit' },
      { name: 'equipmentId', type: 'ref', collection: 'equipment' },
    ] },
  ].filter(Boolean);
  const formulaDialog = () => UI.formModal({
    title: P.t('fml.new'), intro: P.t('fml.sub'), fields: contentFields(true), values: { lines: [], steps: [] },
    onSubmit: (v) => { let row; P.cmd('formula.create', () => { row = P.erp.createFormula(v); UI.toast(P.t('c.created', { what: P.t('ent.formula') })); }); if (row) P.go(P.href('formula', row.id)); },
  });
  const viewed = () => P.vs('formulaViews', {});
  function auditView(f) {
    const k = P.session.userId + ':' + f.id;
    if (viewed()[k]) return;
    viewed()[k] = true;
    P.audit('FORMULA_VIEWED', 'formula', f.id, { version: f.version });
  }
  const versionLink = (id) => { const f = P.get('formulas', id); return f ? UI.link('v' + f.version, P.href('formula', f.id)) : ''; };
  function formulaBody(f) {
    const cost = P.erp.formulaCost(f);
    const eq = (s) => (s.equipmentId ? P.linkTo('equipment', s.equipmentId) || P.labelOf('equipment', s.equipmentId) : '');
    return [
      UI.section(P.t('fml.ingredients'), [UI.table({ key: 'fl:' + f.id, search: false, pageSize: 50, rows: f.lines, cols: [
        C('f.materialId', (l) => P.linkTo('product', l.productId) || P.labelOf('products', l.productId)), C('f.materialClass', (l) => P.ts(product(l.productId).materialClass)),
        C('fml.active', (l) => (l.isActive ? UI.badge('YES', P.t('fml.active'), 'info') : '')), C('f.qty', (l) => P.fmt.num(l.qty, 3) + ' ' + l.uom, 'right'),
        C('fml.perUnit', (l) => P.fmt.num(l.qty / f.batchSize, 4) + ' ' + l.uom, 'right'), C('f.standardCost', (l) => P.fmt.money(product(l.productId).standardCost), 'right'), C('f.amount', (l) => P.fmt.money(lineCost(l)), 'right'),
      ] }), h('div', { class: 'lines-foot' }, P.t('fml.materialCost') + ': ' + P.fmt.money(cost.material))]),
      UI.section(P.t('fml.steps'), UI.table({ key: 'fs:' + f.id, search: false, pageSize: 50, rows: f.steps, cols: [
        C('f.stepNo', (s) => s.no), C('f.stepName', (s) => P.L(s.name)), C('fml.critical', (s) => (s.critical ? UI.badge('CRITICAL', P.t('fml.critical'), 'warn') : '')), C('fml.ipc', ipcText), C('f.equipmentId', eq),
      ] })),
    ];
  }

  P.entity({
    key: 'formula', collection: 'formulas', path: 'formulas', nav: { section: 'mfg', order: 10 }, subtitle: 'fml.sub', create: false, edit: false,
    perm: { read: 'formula.read', create: 'formula.create', update: 'formula.update' },
    title: (r) => r.code + ' v' + r.version, sub: (r) => P.labelOf('products', r.productId), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'IN_REVIEW', 'APPROVED'],
    columns: ['code', 'productId', 'version', 'batchSize', 'uom', 'createdBy', 'approvedBy', 'status'],
    fields: [
      { name: 'code' }, { name: 'productId', type: 'ref', collection: 'products' }, { name: 'version', render: (r) => 'v' + r.version },
      { name: 'batchSize', type: 'number' }, { name: 'uom' }, { name: 'yieldMinPct', type: 'number' }, { name: 'yieldMaxPct', type: 'number' },
      { name: 'createdBy', type: 'user' }, { name: 'approvedBy', type: 'user' }, { name: 'approvedAt', type: 'datetime' },
      { name: 'previousVersionId', render: (r) => versionLink(r.previousVersionId) }, { name: 'changeReason' }, { name: 'status', type: 'select' },
    ],
    listActions: [{ label: () => '+ ' + P.t('fml.new'), perm: 'formula.create', kind: 'primary', run: formulaDialog }],
    banner: (r) => {
      auditView(r);
      const next = P.find('formulas', (f) => f.previousVersionId === r.id && ['DRAFT', 'IN_REVIEW'].includes(f.status));
      return [
        UI.note(P.t('fml.sensitive'), 'warn'),
        r.status === 'APPROVED' ? UI.note([P.t('fml.immutable'), next ? [' ', P.t('fml.nextDraft') + ': ', versionLink(next.id)] : null]) : null,
        r.supersededBy ? UI.note([P.t('fml.supersededBy') + ' ', versionLink(r.supersededBy)], 'bad') : null,
      ];
    },
    extraKv: (r) => { const c = P.erp.formulaCost(r); return [[P.t('fml.materialCost'), P.fmt.money(c.material)], [P.t('fml.unitCost'), P.fmt.money(Math.round(c.perUnit))], [P.t('fml.stdCost'), P.fmt.money(product(r.productId).standardCost)]]; },
    overview: formulaBody,
    commands: [
      { name: 'revise', from: ['DRAFT'], perm: 'formula.update', form: () => contentFields(false), values: (r) => ({ batchSize: r.batchSize, yieldMinPct: r.yieldMinPct, yieldMaxPct: r.yieldMaxPct, lines: r.lines, steps: r.steps.map(flatStep) }), run: (r, i) => Object.assign(r, content(i)) },
      { name: 'submit', from: ['DRAFT'], to: 'IN_REVIEW', perm: 'formula.create', primary: true, guard: complete, run: (r) => P.notify({ role: 'QA_APPROVER', key: 'ntf.formulaReview', params: { code: r.code, version: r.version }, link: P.href('formula', r.id) }) },
      { name: 'approve', from: ['IN_REVIEW'], to: 'APPROVED', perm: 'formula.approve', sod: ['createdBy'], esign: 'approved', primary: true, guard: complete,
        run: (r) => {
          for (const old of P.where('formulas', (f) => f.productId === r.productId && f.status === 'APPROVED' && f.id !== r.id)) { old.supersededBy = r.id; P.setStatus('formulas', old.id, 'SUPERSEDED', 'supersede'); }
          r.approvedBy = P.session.userId; r.approvedAt = P.now();
          P.notify({ to: r.createdBy, key: 'ntf.formulaApproved', params: { code: r.code, version: r.version }, link: P.href('formula', r.id) });
          P.emit('FormulaApproved', { formulaId: r.id, productId: r.productId, version: r.version });
        } },
      { name: 'sendBack', from: ['IN_REVIEW'], to: 'DRAFT', perm: 'formula.approve', reason: true },
      { name: 'newVersion', from: ['APPROVED'], perm: 'formula.create', reason: true, run: (r, i) => { P.erp.newFormulaVersion(r, i.reason); } },
      { name: 'discard', from: ['DRAFT'], to: 'OBSOLETE', perm: 'formula.update', reason: true, danger: true },
      { name: 'obsolete', from: ['APPROVED', 'SUPERSEDED'], to: 'OBSOLETE', perm: 'formula.approve', reason: true, danger: true },
    ],
  });

  // ---- price lists --------------------------------------------------------
  const scopeOf = (l) => (l.dealerAccountId ? 'DEALER_SPECIFIC' : l.classification ? 'CLASSIFICATION' : 'BASE');
  const sameScope = (a, b) => (a.dealerAccountId || null) === (b.dealerAccountId || null) && (a.classification || null) === (b.classification || null);
  const inForce = (l) => l.status === 'ACTIVE' && (!l.validFrom || l.validFrom <= P.today()) && (!l.validTo || l.validTo >= P.today());
  function cleanList(v) {
    if (v.scope !== 'CLASSIFICATION') v.classification = null;
    if (v.scope !== 'DEALER_SPECIFIC') v.dealerAccountId = null;
    if (v.validTo < v.validFrom || v.validTo < P.today()) P.fail('PRICE_VALIDITY');
    const ids = (v.items || []).map((i) => i.productId);
    const dup = ids.find((id, i) => ids.indexOf(id) !== i);
    if (dup) P.fail('DUPLICATE', { what: P.labelOf('products', dup) });
  }
  const itemFields = () => [
    { name: 'productId', type: 'ref', collection: 'products', required: true, filter: fin },
    { name: 'price', type: 'money', required: true, min: 0 },
    { name: 'listPrice', type: 'computed', value: (i) => P.fmt.money(product(i.productId).listPrice) },
    { name: 'discountPct', type: 'computed', value: (i) => (product(i.productId).listPrice && i.price != null ? P.fmt.pct(1 - i.price / product(i.productId).listPrice, 1) : '') },
  ];
  P.entity({
    key: 'priceList', collection: 'priceLists', path: 'price-lists', nav: { section: 'sales', order: 23 }, subtitle: 'price.sub',
    perm: { read: 'pricing.read', create: 'pricing.create', update: 'pricing.update' },
    title: (r) => P.L(r.name), sub: (r) => r.code + '  ' + scopeLabel(r), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'ACTIVE', 'EXPIRED'],
    scope: (r) => !r.dealerAccountId || P.canSeeDealer(r.dealerAccountId), editable: (r) => r.status === 'DRAFT',
    columns: ['code', 'name', 'scope', 'validFrom', 'validTo', { key: 'itemCount', label: () => P.tf('itemCount'), align: 'right', value: (r) => (r.items || []).length }, 'status'],
    fields: [
      { name: 'code', required: true }, { name: 'name', type: 'i18n', required: true },
      { name: 'scope', label: () => P.t('f.priceScope'), type: 'select', options: ['BASE', 'CLASSIFICATION', 'DEALER_SPECIFIC'], required: true, default: 'BASE', render: scopeLabel },
      { name: 'classification', type: 'select', options: ['STRATEGIC', 'KEY', 'STANDARD'], required: true, show: (v) => (v.scope || scopeOf(v)) === 'CLASSIFICATION', hidden: true },
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: (d) => P.canSeeDealer(d.id), show: (v) => (v.scope || scopeOf(v)) === 'DEALER_SPECIFIC', hidden: true },
      { name: 'currency', required: true, default: 'VND' },
      { name: 'validFrom', type: 'date', required: true, default: () => P.today() }, { name: 'validTo', type: 'date', required: true, default: () => P.days(365) },
      { name: 'items', type: 'lines', required: true, fields: itemFields() }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { cleanList(v); if (P.find('priceLists', (l) => l.code === v.code)) P.fail('DUPLICATE', { what: v.code }); },
    beforeUpdate: cleanList,
    commands: [
      { name: 'activate', from: ['DRAFT'], to: 'ACTIVE', perm: 'pricing.approve', sod: ['createdBy'], primary: true, confirm: true,
        guard: (r) => { if (!(r.items || []).length) P.fail('NO_LINES'); if (r.validTo < P.today()) P.fail('PRICE_VALIDITY'); },
        run: (r) => {
          r.approvedBy = P.session.userId;
          if (r.validFrom > P.today()) return;
          for (const old of P.where('priceLists', (l) => l.id !== r.id && l.status === 'ACTIVE' && sameScope(l, r))) { old.supersededBy = r.id; P.setStatus('priceLists', old.id, 'EXPIRED', 'supersede'); }
        }, event: 'PriceListActivated' },
      { name: 'expire', from: ['ACTIVE'], to: 'EXPIRED', perm: 'pricing.update', reason: true, danger: true },
      { name: 'duplicate', perm: 'pricing.create',
        form: [{ name: 'code', required: true }, { name: 'adjustPct', type: 'number', default: 0 }, { name: 'validFrom', type: 'date', required: true }, { name: 'validTo', type: 'date', required: true }],
        values: (r) => ({ code: r.code + '-R' + (P.where('priceLists', (l) => l.revisionOf === r.id).length + 1), validFrom: P.today(), validTo: P.days(365) }),
        guard: (r, i) => { if (i.code && P.find('priceLists', (l) => l.code === i.code)) P.fail('DUPLICATE', { what: i.code }); if (i.validTo && (i.validTo < i.validFrom || i.validTo < P.today())) P.fail('PRICE_VALIDITY'); },
        run: (r, i) => {
          const factor = 1 + (Number(i.adjustPct) || 0) / 100;
          P.insert('priceLists', { code: i.code, name: Object.assign({}, r.name), scope: scopeOf(r), classification: r.classification || null, dealerAccountId: r.dealerAccountId || null, currency: r.currency || 'VND', validFrom: i.validFrom, validTo: i.validTo, revisionOf: r.id, status: 'DRAFT',
            items: r.items.map((x) => ({ productId: x.productId, price: Math.round((x.price * factor) / 500) * 500 })), statusHistory: [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create' }] });
        } },
    ],
  });
  P.onBoot(() => {
    for (const l of P.db.priceLists || []) {
      l.scope = scopeOf(l);
      if (l.status === 'ACTIVE' && l.validTo && l.validTo < P.today()) { l.status = 'EXPIRED'; (l.statusHistory = l.statusHistory || []).push({ status: 'EXPIRED', at: P.now(), by: 'system', cmd: 'expiry' }); }
    }
    for (const m of (P.db.promotions || []).filter((x) => x.status === 'ACTIVE' && x.validTo < P.today())) m.status = 'EXPIRED';
  });

  const RANK = { DEALER_SPECIFIC: 1, CLASSIFICATION: 2, BASE: 3 };
  const promoLive = (m) => m.status === 'ACTIVE' && m.validFrom <= P.today() && m.validTo >= P.today();
  const promoBenefit = (m) => (m.type === 'BUY_X_GET_Y' ? P.fmt.num(m.buyQty) + ' + ' + P.fmt.num(m.freeQty) : P.fmt.num(m.discountPct) + '%');
  function priceCheck() {
    const st = P.vs('priceCheck', { dealerId: '', productId: '' });
    const dealers = P.where('dealerAccounts', (d) => P.canSeeDealer(d.id)), goods = P.where('products', (p) => fin(p) && p.status === 'ACTIVE');
    const pick = (label, field, rows, text) => h('label', { class: 'field' }, h('span', null, label + ' '), h('select', { class: 'inp', onchange: (e) => { st[field] = e.target.value; P.render(); } }, h('option', { value: '' }, P.t('c.choose')), rows.map((r) => h('option', { value: r.id, selected: r.id === st[field] }, text(r)))));
    const dealer = P.get('dealerAccounts', st.dealerId), prod = P.get('products', st.productId);
    const body = [UI.section(null, UI.grid(2, pick(P.tf('dealerAccountId'), 'dealerId', dealers, (d) => d.code + ' — ' + d.name + ' (' + P.ts(d.classification) + ')'), pick(P.tf('productId'), 'productId', goods, (p) => p.code + ' — ' + P.L(p.name))))];
    if (!dealer || !prod) return UI.page({ title: P.t('price.check'), subtitle: P.t('price.checkSub'), body: body.concat(UI.section(null, UI.empty(P.t('price.pick')))) });
    const res = P.svc.price.resolve(dealer.id, prod.id);
    const lists = P.where('priceLists', (l) => (l.dealerAccountId ? l.dealerAccountId === dealer.id : !l.classification || l.classification === dealer.classification)).sort((a, b) => RANK[scopeOf(a)] - RANK[scopeOf(b)] || byNewest(a, b));
    const verdict = (l) => (l.id === res.priceListId ? UI.badge('YES', P.t('price.winner'), 'good') : !inForce(l) ? UI.badge('NO', P.t('price.notActive'), 'neutral') : !itemOf(l, prod.id) ? UI.badge('NO', P.t('price.noItem'), 'neutral') : UI.badge('NO', P.t('price.outranked'), 'neutral'));
    const promos = P.where('promotions', (m) => promoLive(m) && (m.productIds || []).includes(prod.id) && (!m.classification || m.classification === dealer.classification));
    return UI.page({ title: P.t('price.check'), subtitle: P.t('price.checkSub'), body: body.concat([
      UI.stats(UI.stat(P.t('price.result'), P.fmt.money(res.price), res.priceListName, 'good'), UI.stat(P.tf('listPrice'), P.fmt.money(prod.listPrice)), UI.stat(P.t('prod.vsList'), prod.listPrice ? P.fmt.pct(res.price / prod.listPrice - 1, 1) : '—'), UI.stat(P.tf('classification'), P.ts(dealer.classification))),
      UI.section(P.t('price.candidates'), UI.table({ key: 'pcheck', search: false, pageSize: 30, rows: lists, onRow: (l) => P.go(P.href('priceList', l.id)), rowClass: (l) => (l.id === res.priceListId ? 'row-warn' : ''), cols: [
        C('f.rank', (l) => RANK[scopeOf(l)]), C('f.priceListId', (l) => l.code + ' — ' + P.L(l.name)), C('f.priceScope', scopeLabel), C('f.validFrom', (l) => P.fmt.date(l.validFrom)), C('f.validTo', (l) => P.fmt.date(l.validTo)), C('f.status', (l) => UI.badge(l.status)),
        C('f.price', (l) => (itemOf(l, prod.id) ? P.fmt.money(itemOf(l, prod.id).price, l.currency) : '—'), 'right'), C('f.applicable', verdict),
      ] })),
      promos.length ? UI.section(P.t('price.promos'), UI.table({ key: 'pcheck-promo', search: false, rows: promos, cols: [C('f.code', (m) => m.code), C('f.name', (m) => P.L(m.name)), C('f.promoType', (m) => P.ts(m.type)), C('f.discountPct', promoBenefit, 'right'), C('f.validTo', (m) => P.fmt.date(m.validTo))] })) : null,
    ]) });
  }
  P.page({ path: 'price-check', perm: 'pricing.read', render: priceCheck, nav: { section: 'sales', order: 24, label: 'price.check' } });

  // ---- promotions and discount policies -----------------------------------
  const notBundle = (v) => v.type !== 'BUY_X_GET_Y';
  P.entity({
    key: 'promotion', collection: 'promotions', path: 'promotions', nav: { section: 'sales', order: 25 }, subtitle: 'promo.sub', number: { field: 'code', prefix: 'KM' },
    perm: { read: 'pricing.read', create: 'pricing.create', update: 'pricing.update' },
    title: (r) => P.L(r.name), sub: (r) => r.code, statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'PENDING_APPROVAL', 'ACTIVE'], editable: (r) => r.status === 'DRAFT',
    columns: ['code', 'name', 'type', { key: 'benefit', label: () => P.tf('discountPct'), align: 'right', render: promoBenefit }, 'validFrom', 'validTo', 'status'],
    fields: [
      { name: 'code', auto: true }, { name: 'name', type: 'i18n', required: true },
      { name: 'type', label: () => P.t('f.promoType'), type: 'select', options: ['DISCOUNT_PCT', 'BUY_X_GET_Y', 'VOLUME_REBATE'], required: true, default: 'DISCOUNT_PCT' },
      { name: 'discountPct', type: 'number', min: 0, show: notBundle }, { name: 'buyQty', type: 'number', min: 1, show: (v) => !notBundle(v) }, { name: 'freeQty', type: 'number', min: 1, show: (v) => !notBundle(v) },
      { name: 'minQty', type: 'number', min: 0 }, { name: 'classification', type: 'select', options: ['STRATEGIC', 'KEY', 'STANDARD'] },
      { name: 'productIds', type: 'multi', collection: 'products', filter: (p) => fin(p) && p.status === 'ACTIVE' },
      { name: 'validFrom', type: 'date', required: true, default: () => P.today() }, { name: 'validTo', type: 'date', required: true, default: () => P.days(60) },
      { name: 'budget', type: 'money', min: 0 }, { name: 'description', type: 'textarea' }, { name: 'approvedBy', type: 'user', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { if (v.validTo < v.validFrom) P.fail('PRICE_VALIDITY'); },
    beforeUpdate: (v) => { if (v.validTo < v.validFrom) P.fail('PRICE_VALIDITY'); },
    commands: [
      { name: 'submit', from: ['DRAFT'], to: 'PENDING_APPROVAL', perm: 'pricing.create', primary: true,
        guard: (r) => { const benefit = notBundle(r) ? r.discountPct > 0 : r.buyQty > 0 && r.freeQty > 0; if (!(r.productIds || []).length || !benefit) P.fail('PROMO_INCOMPLETE'); if (r.validTo < P.today()) P.fail('PRICE_VALIDITY'); } },
      { name: 'approve', from: ['PENDING_APPROVAL'], to: 'ACTIVE', perm: 'pricing.approve', sod: ['createdBy'], primary: true, run: (r) => { r.approvedBy = P.session.userId; }, event: 'PromotionActivated' },
      { name: 'reject', from: ['PENDING_APPROVAL'], to: 'DRAFT', perm: 'pricing.approve', reason: true },
      { name: 'end', from: ['ACTIVE'], to: 'ENDED', perm: 'pricing.update', reason: true, danger: true },
    ],
  });

  // ---- sample data --------------------------------------------------------
  const N = (vi, en) => ({ vi, en });
  const IPC = (vi, en, min, max, unit) => ({ name: N(vi, en), min, max, unit });
  const ST = (no, vi, en, critical, ipc, equipmentId) => ({ no, name: N(vi, en), critical: !!critical, ipc: ipc || null, equipmentId: equipmentId || null });
  const LN = (productId, qty, uom, isActive) => ({ productId, qty, uom, isActive: !!isActive });
  const FM = (id, productId, code, version, status, batchSize, uom, lines, steps, extra) => Object.assign({ id, code, productId, version, versionNo: version, status, batchSize, uom, yieldMinPct: 97, yieldMaxPct: 101, lines, steps, createdBy: 'u_ra', approvedBy: status === 'APPROVED' ? 'u_qa' : null, approvedAt: status === 'APPROVED' ? new Date(Date.now() - 200 * 864e5).toISOString() : null, statusHistory: [] }, extra || {});
  const amoxSteps = [
    ST(1, 'Cân và cấp phát nguyên liệu', 'Dispensing and weighing', true, IPC('Khối lượng hoạt chất đã cân', 'Dispensed active weight', 249.5, 250.5, 'kg'), 'eq_balance'),
    ST(2, 'Rây nguyên liệu qua lưới 40 mesh', 'Sieving through a 40-mesh screen', false),
    ST(3, 'Trộn đồng nhất 20 phút', 'Blending for 20 minutes', true, IPC('Độ đồng đều hàm lượng', 'Content uniformity', 95, 105, '%'), 'eq_mixer'),
    ST(4, 'Đóng gói 1 kg', 'Filling 1 kg pouches', true, IPC('Khối lượng tịnh mỗi gói', 'Net fill weight per pouch', 1000, 1015, 'g'), 'eq_filler'),
    ST(5, 'Hàn kín miệng túi', 'Heat sealing', false, IPC('Nhiệt độ thanh hàn', 'Sealing bar temperature', 150, 170, '°C')),
    ST(6, 'Dán nhãn, in số lô và hạn dùng', 'Labelling, batch and expiry coding', true),
  ];
  P.store.seed('formulas', [
    FM('f_amox_v1', 'p_amox', 'CT-AK-AMOX50', 1, 'APPROVED', 500, 'GOI', [LN('m_amox', 250, 'KG', true), LN('m_lact', 250, 'KG'), LN('k_bag', 500, 'CAI')], amoxSteps),
    FM('f_enro_v1', 'p_enro', 'CT-AK-ENRO10', 1, 'APPROVED', 1000, 'CHAI', [LN('m_enro', 100, 'KG', true), LN('m_pg', 200, 'KG'), LN('m_wfi', 700, 'L'), LN('k_bot', 1000, 'CAI')], [
      ST(1, 'Cân và cấp phát nguyên liệu', 'Dispensing and weighing', true, IPC('Khối lượng hoạt chất đã cân', 'Dispensed active weight', 99.8, 100.2, 'kg'), 'eq_balance'),
      ST(2, 'Hòa tan hoạt chất trong propylene glycol', 'Dissolving the active in propylene glycol', true, IPC('Nhiệt độ hòa tan', 'Dissolution temperature', 40, 50, '°C'), 'eq_mixer'),
      ST(3, 'Bổ sung nước cất, khuấy và chỉnh pH', 'Adding water, mixing and pH adjustment', true, IPC('pH dung dịch', 'Solution pH', 10, 11.5, 'pH'), 'eq_mixer'),
      ST(4, 'Lọc trong qua màng 5 µm', 'Clarifying filtration, 5 µm', false),
      ST(5, 'Chiết rót chai 1 lít', 'Filling 1 L bottles', true, IPC('Thể tích chiết rót', 'Fill volume', 1000, 1010, 'ml'), 'eq_filler'),
      ST(6, 'Đóng và siết nắp', 'Capping', false, IPC('Lực siết nắp', 'Cap torque', 1.5, 2.5, 'N·m')),
      ST(7, 'Dán nhãn, in số lô và hạn dùng', 'Labelling, batch and expiry coding', true),
    ]),
    FM('f_tylo_v1', 'p_tylo', 'CT-AK-TYLO20', 1, 'APPROVED', 2000, 'LO', [LN('m_tylo', 40, 'KG', true), LN('m_pg', 60, 'KG'), LN('m_wfi', 120, 'L'), LN('k_vial', 2000, 'CAI')], [
      ST(1, 'Cân và cấp phát nguyên liệu', 'Dispensing and weighing', true, IPC('Khối lượng hoạt chất đã cân', 'Dispensed active weight', 39.9, 40.1, 'kg'), 'eq_balance'),
      ST(2, 'Pha chế dung dịch trong phòng sạch', 'Compounding in the clean room', true, IPC('pH dung dịch', 'Solution pH', 5.5, 7.5, 'pH'), 'eq_mixer'),
      ST(3, 'Lọc vô khuẩn qua màng 0,22 µm', 'Sterile filtration, 0.22 µm', true, IPC('Áp suất thử độ toàn vẹn màng lọc', 'Filter integrity test pressure', 3.4, 5, 'bar')),
      ST(4, 'Chiết rót vô khuẩn lọ 100 ml', 'Aseptic filling of 100 ml vials', true, IPC('Thể tích chiết rót', 'Fill volume', 100, 103, 'ml'), 'eq_filler'),
      ST(5, 'Đóng nút cao su và siết nắp nhôm', 'Stoppering and crimping', true),
      ST(6, 'Soi kiểm tra tiểu phân từng lọ', 'Visual inspection for particulates', false, IPC('Tỷ lệ lọ bị loại', 'Reject rate', 0, 2, '%')),
      ST(7, 'Dán nhãn, in số lô và hạn dùng', 'Labelling, batch and expiry coding', true),
    ]),
    FM('f_amox_v2', 'p_amox', 'CT-AK-AMOX50', 2, 'DRAFT', 500, 'GOI', [LN('m_amox', 252.5, 'KG', true), LN('m_lact', 247.5, 'KG'), LN('k_bag', 500, 'CAI')], amoxSteps.map((s) => Object.assign({}, s)), { previousVersionId: 'f_amox_v1', changeReason: 'Bổ sung 1% lượng dư hoạt chất theo kết quả theo dõi độ ổn định.' }),
  ]);
  P.store.seed('promotions', () => [
    { id: 'km1', code: 'KM-2611-0001', name: N('Chiết khấu mùa mưa: kháng sinh hô hấp', 'Rainy season discount: respiratory antibiotics'), type: 'DISCOUNT_PCT', discountPct: 5, minQty: 100, classification: null, productIds: ['p_tylo', 'p_flor'], validFrom: P.days(-20), validTo: P.days(40), budget: 180e6, description: 'Áp dụng cho đơn từ 100 lọ mỗi sản phẩm.', status: 'ACTIVE', createdBy: 'u_sd', approvedBy: 'u_fin', statusHistory: [] },
    { id: 'km2', code: 'KM-2611-0002', name: N('Mua 10 tặng 1 Điện giải K-Lyte', 'Buy 10 get 1 K-Lyte electrolyte'), type: 'BUY_X_GET_Y', buyQty: 10, freeQty: 1, minQty: 10, classification: 'STRATEGIC', productIds: ['p_elec'], validFrom: P.days(3), validTo: P.days(63), budget: 60e6, description: 'Chương trình cuối năm cho đại lý chiến lược.', status: 'PENDING_APPROVAL', createdBy: 'u_sd', approvedBy: null, statusHistory: [] },
  ]);
})(window.P);
