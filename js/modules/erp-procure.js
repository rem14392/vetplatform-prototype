(function (P) {
  const UI = P.ui, h = P.h;
  P.erp = P.erp || {};
  P.i18n.add({
    'ent.supplier': ['Nhà cung cấp', 'Supplier'], 'ent.supplier.pl': ['Nhà cung cấp', 'Suppliers'],
    'ent.purchaseRequisition': ['Đề nghị mua hàng', 'Purchase requisition'], 'ent.purchaseRequisition.pl': ['Đề nghị mua hàng', 'Purchase requisitions'],
    'ent.purchaseOrder': ['Đơn mua hàng', 'Purchase order'], 'ent.purchaseOrder.pl': ['Đơn mua hàng', 'Purchase orders'],
    'ent.goodsReceipt': ['Phiếu nhập kho', 'Goods receipt'], 'ent.goodsReceipt.pl': ['Phiếu nhập kho mua hàng', 'Goods receipts'],
    'ent.supplierReturn': ['Phiếu trả hàng nhà cung cấp', 'Supplier return'], 'ent.supplierReturn.pl': ['Trả hàng nhà cung cấp', 'Supplier returns'],
    'ent.supplierBill': ['Hóa đơn nhà cung cấp', 'Supplier bill'], 'ent.supplierBill.pl': ['Hóa đơn nhà cung cấp', 'Supplier bills'],
    'sup.sub': ['Nguyên liệu GMP chỉ được mua từ nhà cung cấp đã được đánh giá đạt và còn hiệu lực, hoặc theo ngoại lệ được QA phê duyệt.', 'GMP materials are bought only from qualified suppliers with a valid qualification, or under an exception approved by QA.'],
    'sup.asl': ['Danh sách nhà cung cấp được duyệt', 'Approved supplier list'], 'sup.aslSub': ['Chỉ các nhà cung cấp trong danh sách này được cung ứng hoạt chất, tá dược và bao bì cấp một.', 'Only suppliers on this list may supply active ingredients, excipients and primary packaging.'],
    'sup.notApproved': ['Chưa được duyệt hoặc đã hết hiệu lực', 'Not approved or no longer valid'],
    'sup.expired': ['Kết quả đánh giá đã hết hiệu lực. Cần đánh giá lại trước khi đặt mua nguyên liệu GMP.', 'The qualification has lapsed. Requalify before ordering GMP materials.'],
    'sup.expiring': ['Kết quả đánh giá còn {n} ngày hiệu lực.', 'The qualification is valid for {n} more days.'],
    'sup.blocked': ['Nhà cung cấp chưa đạt đánh giá. Đơn mua nguyên liệu GMP sẽ bị chặn.', 'This supplier is not qualified. Purchase orders for GMP materials are blocked.'],
    'sup.scorecard': ['Bảng điểm đánh giá', 'Evaluation scorecard'], 'sup.onTime': ['Giao hàng đúng hạn', 'On-time delivery'], 'sup.rejection': ['Tỷ lệ lô bị loại', 'Lot rejection rate'],
    'sup.priceIndex': ['Giá mua so với giá chuẩn', 'Price versus standard cost'], 'sup.leadTime': ['Thời gian giao hàng thực tế', 'Actual lead time'], 'sup.overall': ['Điểm tổng hợp', 'Overall score'],
    'sup.noData': ['Chưa đủ dữ liệu', 'Not enough data'], 'sup.evalHistory': ['Các kỳ đánh giá đã ghi nhận', 'Recorded evaluations'], 'sup.materials': ['Vật tư đã cung ứng', 'Materials supplied'],
    'pr.sub': ['Đề nghị mua hàng được duyệt nhiều cấp trước khi chuyển thành đơn mua hàng.', 'Requisitions pass multi-level approval before they become purchase orders.'],
    'pr.level': ['Cấp duyệt {n}', 'Approval level {n}'], 'pr.trail': ['Quá trình phê duyệt', 'Approval trail'], 'pr.waiting': ['Đang chờ phê duyệt cấp {n}.', 'Waiting for level {n} approval.'],
    'po.sub': ['Người lập đơn không được tự duyệt. Đơn vượt hạn mức cần kiểm soát tài chính phê duyệt.', 'The author cannot approve their own order. Orders above the limit need the finance controller.'],
    'po.gmpBlocked': ['Đơn có nguyên liệu GMP nhưng nhà cung cấp chưa được duyệt hoặc đã hết hiệu lực đánh giá. Cần đổi nhà cung cấp hoặc xin ngoại lệ từ QA.', 'This order contains GMP materials but the supplier is not approved or its qualification has lapsed. Change the supplier or request a QA exception.'],
    'po.exceptionOk': ['Ngoại lệ nhà cung cấp đã được {name} phê duyệt: {reason}', 'Supplier exception approved by {name}: {reason}'],
    'po.exceptionPending': ['Đang chờ QA xem xét ngoại lệ nhà cung cấp.', 'A supplier exception is waiting for QA.'],
    'po.exceptionAsked': ['Đã gửi yêu cầu ngoại lệ cho QA.', 'The exception request was sent to QA.'],
    'po.received': ['Đã nhận', 'Received'], 'po.outstanding': ['Còn phải nhận', 'Outstanding'], 'po.ordered': ['Đặt mua', 'Ordered'],
    'gr.sub': ['Nhập kho không đồng nghĩa với đạt chất lượng: mọi lô nhận về đều vào biệt trữ chờ kiểm nghiệm.', 'Receipt never implies quality acceptance: every received lot goes to quarantine until tested.'],
    'gr.receive': ['Nhận hàng theo đơn mua', 'Receive against a purchase order'], 'gr.pickPo': ['Chỉ đơn đã phát hành mới được nhận hàng.', 'Only issued purchase orders can be received.'],
    'gr.quarantine': ['Các lô của phiếu này được tạo ở trạng thái biệt trữ. QC kiểm nghiệm và QA quyết định xuất xưởng hoặc loại bỏ.', 'The lots of this receipt were created in quarantine. QC tests them and QA decides to release or reject.'],
    'gr.billed': ['Đã ghi nhận hóa đơn', 'Billed'], 'gr.awaitingBill': ['Chờ hóa đơn', 'Awaiting invoice'], 'gr.matchPending': ['Chờ duyệt chênh lệch', 'Variance awaiting approval'],
    'ret.sub': ['Chỉ lô đã bị QA loại bỏ mới được trả lại nhà cung cấp.', 'Only lots rejected by QA can be returned to the supplier.'],
    'bill.sub': ['Hóa đơn được ghi sổ sau khi đối chiếu ba bên. Thanh toán do bộ phận tài chính thực hiện.', 'Bills are posted after three-way matching. Payment is handled by finance.'],
    'match.title': ['Đối chiếu ba bên', 'Three-way match'], 'match.sub': ['So sánh đơn mua hàng, số lượng thực nhận và hóa đơn của nhà cung cấp. Chênh lệch ngoài dung sai phải được phê duyệt trước khi ghi sổ.', 'Compares the purchase order, the received quantity and the supplier invoice. Variances outside tolerance need approval before posting.'],
    'match.awaiting': ['Phiếu nhập chờ hóa đơn', 'Receipts awaiting an invoice'], 'match.pending': ['Chênh lệch chờ phê duyệt', 'Variances awaiting approval'], 'match.history': ['Đã đối chiếu', 'Matched'],
    'match.do': ['Đối chiếu hóa đơn', 'Match invoice'], 'match.view': ['Xem đối chiếu', 'View match'],
    'match.ok': ['Khớp trong dung sai. Hóa đơn sẽ được ghi sổ ngay.', 'Within tolerance. The bill will be posted immediately.'],
    'match.bad': ['Có chênh lệch ngoài dung sai (giá ±{price}%, số lượng ±{qty}%). Hóa đơn sẽ chờ kiểm soát tài chính phê duyệt.', 'Outside tolerance (price ±{price}%, quantity ±{qty}%). The bill will wait for the finance controller.'],
    'match.posted': ['Đã ghi sổ hóa đơn {no}', 'Bill {no} posted'], 'match.sent': ['Đã gửi chênh lệch đi phê duyệt', 'The variance was sent for approval'],
    'match.poQty': ['SL đặt', 'Ordered qty'], 'match.recQty': ['SL thực nhận', 'Received qty'], 'match.billQty': ['SL hóa đơn', 'Billed qty'], 'match.poPrice': ['Giá đơn mua', 'PO price'], 'match.billPrice': ['Giá hóa đơn', 'Billed price'],
    'match.qtyVar': ['Lệch SL', 'Qty variance'], 'match.priceVar': ['Lệch giá', 'Price variance'], 'match.result': ['Kết quả', 'Result'], 'match.expected': ['Giá trị theo đơn và thực nhận', 'Value per order and receipt'], 'match.billedTotal': ['Giá trị hóa đơn trước thuế', 'Billed value before tax'],
    'tab.purchaseOrders': ['Đơn mua hàng', 'Purchase orders'], 'tab.receivedLots': ['Lô đã nhận', 'Received lots'], 'tab.evaluation': ['Đánh giá', 'Evaluation'], 'tab.receipts': ['Phiếu nhập', 'Receipts'], 'tab.bills': ['Hóa đơn', 'Bills'], 'tab.match': ['Đối chiếu ba bên', 'Three-way match'],
    'cmd.supplier.qualify': ['Duyệt đạt đánh giá', 'Qualify'], 'cmd.supplier.requalify': ['Đánh giá lại', 'Requalify'], 'cmd.supplier.disqualify': ['Loại khỏi danh sách duyệt', 'Disqualify'], 'cmd.supplier.reopen': ['Mở lại đánh giá', 'Restart qualification'], 'cmd.supplier.evaluate': ['Ghi nhận kỳ đánh giá', 'Record evaluation'],
    'cmd.purchaseRequisition.submit': ['Gửi duyệt', 'Submit for approval'], 'cmd.purchaseRequisition.approve': ['Đã duyệt', 'Approved'], 'cmd.purchaseRequisition.reject': ['Bị từ chối', 'Rejected'], 'cmd.purchaseRequisition.convert': ['Chuyển thành đơn mua hàng', 'Convert to purchase order'],
    'cmd.purchaseRequisition.cancel': ['Hủy đề nghị', 'Cancel requisition'], 'cmd.purchaseRequisition.reopen': ['Sửa lại', 'Rework'],
    'cmd.purchaseOrder.submit': ['Gửi duyệt', 'Submit for approval'], 'cmd.purchaseOrder.approve': ['Duyệt đơn', 'Approve order'], 'cmd.purchaseOrder.reject': ['Trả lại', 'Send back'], 'cmd.purchaseOrder.issue': ['Phát hành cho nhà cung cấp', 'Issue to supplier'],
    'cmd.purchaseOrder.receive': ['Nhận hàng', 'Receive goods'], 'cmd.purchaseOrder.close': ['Đóng đơn', 'Close order'], 'cmd.purchaseOrder.cancel': ['Hủy đơn', 'Cancel order'], 'cmd.purchaseOrder.requestException': ['Xin ngoại lệ nhà cung cấp', 'Request supplier exception'],
    'cmd.supplierReturn.dispatch': ['Xuất trả hàng', 'Dispatch return'], 'cmd.supplierReturn.close': ['Đã nhận giấy báo có', 'Credit note received'], 'cmd.supplierReturn.cancel': ['Hủy phiếu', 'Cancel'],
    'f.country': ['Quốc gia', 'Country'], 'f.contactName': ['Người liên hệ', 'Contact'], 'f.paymentTermDays': ['Số ngày thanh toán', 'Payment term (days)'], 'f.leadTimeDays': ['Thời gian giao hàng (ngày)', 'Lead time (days)'],
    'f.qualificationValidTo': ['Đánh giá hiệu lực đến', 'Qualification valid to'], 'f.qualDays': ['Còn lại', 'Remaining'], 'f.auditRef': ['Số biên bản đánh giá', 'Audit report reference'],
    'f.period': ['Kỳ đánh giá', 'Period'], 'f.complianceScore': ['Tuân thủ hợp đồng (0–100)', 'Contract compliance (0–100)'],
    'f.needDate': ['Ngày cần hàng', 'Need-by date'], 'f.justification': ['Lý do đề nghị', 'Justification'], 'f.estPrice': ['Đơn giá dự kiến', 'Estimated price'], 'f.requisitionId': ['Đề nghị mua hàng', 'Requisition'],
    'f.orderDate': ['Ngày đặt hàng', 'Order date'], 'f.expectedDate': ['Ngày giao dự kiến', 'Expected delivery'], 'f.subtotal': ['Tiền hàng', 'Subtotal'], 'f.tax': ['Thuế GTGT', 'VAT'], 'f.receivedQty': ['Đã nhận', 'Received'],
    'f.issuedAt': ['Phát hành lúc', 'Issued at'], 'f.deliveryNote': ['Số phiếu giao hàng', 'Delivery note no.'], 'f.receivedBy': ['Người nhận hàng', 'Received by'], 'f.supplierLot': ['Số lô nhà cung cấp', 'Supplier lot'],
    'f.billStatus': ['Hóa đơn', 'Invoice'], 'f.goodsReceiptId': ['Phiếu nhập kho', 'Goods receipt'], 'f.supplierBillNo': ['Số hóa đơn NCC', 'Supplier invoice no.'], 'f.billNo': ['Số hóa đơn NCC', 'Supplier invoice no.'],
    'f.matchStatus': ['Đối chiếu', 'Match'], 'f.paidOut': ['Đã trả', 'Paid'], 'f.returnReason': ['Lý do trả hàng', 'Return reason'], 'f.creditNoteNo': ['Số giấy báo có', 'Credit note no.'],
    'f.paymentTermDays2': ['Điều khoản thanh toán', 'Payment terms'],
    'st.QUALIFYING': ['Đang đánh giá', 'Qualifying'], 'st.QUALIFIED': ['Đạt đánh giá', 'Qualified'], 'st.DISQUALIFIED': ['Không đạt', 'Disqualified'],
    'st.API': ['Hoạt chất (API)', 'Active ingredient (API)'], 'st.EXCIPIENT': ['Tá dược', 'Excipient'], 'st.PACKAGING': ['Bao bì', 'Packaging'], 'st.SERVICE': ['Dịch vụ', 'Service'],
    'st.ORDERED': ['Đã đặt hàng', 'Ordered'], 'st.DISPATCHED': ['Đã xuất trả', 'Dispatched'], 'st.MATCHED': ['Khớp', 'Matched'], 'st.APPROVED_VARIANCE': ['Duyệt chênh lệch', 'Variance approved'], 'st.MISMATCH': ['Lệch', 'Mismatch'],
    'apr.type.PURCHASE_REQUISITION': ['Đề nghị mua hàng', 'Purchase requisition'], 'apr.type.SUPPLIER_EXCEPTION': ['Ngoại lệ nhà cung cấp', 'Supplier exception'], 'apr.type.BILL_MISMATCH': ['Chênh lệch hóa đơn mua', 'Supplier bill variance'],
    'err.SUPPLIER_NOT_QUALIFIED': ['{supplier} đang ở trạng thái {status}: không được mua nguyên liệu GMP nếu chưa có ngoại lệ được duyệt', '{supplier} is {status}: GMP materials cannot be ordered without an approved exception'],
    'err.SUPPLIER_QUALIFICATION_EXPIRED': ['Kết quả đánh giá của {supplier} đã hết hiệu lực từ {date}', 'The qualification of {supplier} expired on {date}'],
    'err.QUALIFICATION_DATE': ['Ngày hết hiệu lực đánh giá phải sau hôm nay', 'The qualification end date must be in the future'],
    'err.PO_APPROVAL_LIMIT': ['Đơn vượt hạn mức {limit}: cần kiểm soát tài chính phê duyệt', 'The order exceeds {limit}: the finance controller must approve it'],
    'err.PO_NOT_ISSUED': ['Chỉ nhận hàng theo đơn đã phát hành; đơn đang ở trạng thái {status}', 'Goods can be received only against an issued order; this one is {status}'],
    'err.PO_HAS_RECEIPTS': ['Đơn đã có hàng nhập kho, không thể hủy', 'The order already has receipts and cannot be cancelled'],
    'err.LINE_NOT_ON_ORDER': ['{product} không có trong đơn mua hàng', '{product} is not on the purchase order'],
    'err.OVER_RECEIPT': ['Nhận vượt số đặt của {product}: đặt {ordered}, đã nhận {received}, lần này {qty} (dung sai {tolerance}%)', 'Over-receipt of {product}: ordered {ordered}, already received {received}, now {qty} (tolerance {tolerance}%)'],
    'err.RECEIPT_QTY': ['Số lượng nhận phải lớn hơn 0', 'The received quantity must be above 0'],
    'err.RECEIPT_EXPIRY': ['{product}: cần ngày sản xuất không ở tương lai và hạn dùng còn hiệu lực', '{product}: the manufacturing date cannot be in the future and the expiry date must still be valid'],
    'err.RETURN_LOT_NOT_REJECTED': ['Lô {lot} đang ở trạng thái {status}; chỉ lô bị loại mới được trả nhà cung cấp', 'Lot {lot} is {status}; only rejected lots can be returned to the supplier'],
    'err.RETURN_QTY': ['Số lượng trả phải lớn hơn 0 và không vượt tồn của lô ({onHand})', 'The return quantity must be above 0 and no more than the lot balance ({onHand})'],
    'err.ALREADY_MATCHING': ['Phiếu nhập này đang có chênh lệch chờ duyệt', 'This receipt already has a variance awaiting approval'],
    'ntf.lotsReceived': ['{n} lô mới nhập kho theo {no} đang biệt trữ, chờ kiểm nghiệm đầu vào', '{n} lots received on {no} are in quarantine awaiting incoming inspection'],
    'ntf.poSubmitted': ['Đơn mua hàng {no} chờ phê duyệt', 'Purchase order {no} is waiting for approval'],
    'ntf.supplierExpiring': ['Đánh giá nhà cung cấp {name} còn {n} ngày hiệu lực', 'The qualification of supplier {name} expires in {n} days'],
  });
  UI.setKind('ORDERED', 'good'); UI.setKind('APPROVED_VARIANCE', 'warn'); UI.setKind('MISMATCH', 'bad');

  P.roles.grant('PROCUREMENT_OFFICER', ['purchase_order.update', 'purchase_order.close']);
  P.roles.grant('WAREHOUSE_MANAGER', ['supplier.return', 'supplier.read', 'purchase_requisition.create', 'purchase_requisition.read']);
  P.roles.grant('WAREHOUSE_OPERATOR', ['supplier.read']);
  P.roles.grant('PRODUCTION_PLANNER', ['purchase_requisition.create', 'purchase_requisition.read', 'supplier.read']);

  const C = (k, render, align) => ({ key: k, label: () => P.t(k), render, align });
  const product = (id) => P.get('products', id) || {};
  const GMP = ['API', 'EXCIPIENT', 'PACKAGING'];
  const material = (p) => p.type !== 'FINISHED' && p.status === 'ACTIVE';
  const r0 = (n) => Math.round(Number(n) || 0);
  const lotLink = (id) => { const l = P.get('inventoryLots', id); return l ? P.linkTo('inventoryLot', id, l.lotNo) || l.lotNo : ''; };

  // ---- suppliers ----------------------------------------------------------
  const qualDays = (s) => (s.qualificationValidTo ? P.daysBetween(P.today(), s.qualificationValidTo) : null);
  P.erp.supplierApproved = (s) => !!s && s.status === 'QUALIFIED' && !!s.qualificationValidTo && s.qualificationValidTo >= P.today();
  const avg = (rows, fn) => (rows.length ? P.sum(rows, fn) / rows.length : null);
  P.erp.supplierScore = (supplierId) => {
    const orders = P.where('purchaseOrders', (o) => o.supplierId === supplierId);
    const byId = Object.fromEntries(orders.map((o) => [o.id, o]));
    const receipts = P.where('goodsReceipts', (g) => g.supplierId === supplierId && byId[g.purchaseOrderId]);
    const lots = P.where('inventoryLots', (l) => l.supplierId === supplierId);
    const priced = orders.filter((o) => o.status !== 'CANCELLED').flatMap((o) => o.lines).filter((l) => product(l.productId).standardCost);
    const onTime = avg(receipts, (g) => (g.date <= byId[g.purchaseOrderId].expectedDate ? 1 : 0));
    const rejection = avg(lots, (l) => (l.status === 'REJECTED' ? 1 : 0));
    const priceIndex = avg(priced, (l) => l.price / product(l.productId).standardCost);
    const leadTime = avg(receipts.filter((g) => byId[g.purchaseOrderId].issuedAt), (g) => P.daysBetween(byId[g.purchaseOrderId].issuedAt.slice(0, 10), g.date));
    const parts = [[onTime, 35], [rejection == null ? null : 1 - rejection, 35], [priceIndex == null ? null : Math.max(0, Math.min(1, 2 - priceIndex)), 30]].filter((x) => x[0] != null);
    const weight = P.sum(parts, (x) => x[1]);
    return { onTime, rejection, priceIndex, leadTime, lots: lots.length, receipts: receipts.length, score: weight ? Math.round(P.sum(parts, (x) => x[0] * x[1]) / weight * 100) : null };
  };
  const pctOr = (v) => (v == null ? P.t('sup.noData') : P.fmt.pct(v, 1));
  const scoreStats = (sc) => UI.stats(
    UI.stat(P.t('sup.overall'), sc.score == null ? '—' : sc.score + ' / 100', null, sc.score == null ? null : sc.score >= 80 ? 'good' : sc.score >= 60 ? 'warn' : 'bad'),
    UI.stat(P.t('sup.onTime'), pctOr(sc.onTime), P.t('c.rows', { n: sc.receipts })), UI.stat(P.t('sup.rejection'), pctOr(sc.rejection), P.t('c.rows', { n: sc.lots }), sc.rejection ? 'bad' : null),
    UI.stat(P.t('sup.priceIndex'), pctOr(sc.priceIndex)), UI.stat(P.t('sup.leadTime'), sc.leadTime == null ? P.t('sup.noData') : P.t('c.days', { n: P.fmt.num(sc.leadTime, 1) })));
  const evaluationTab = (s) => {
    const rows = P.where('supplierEvaluations', (e) => e.supplierId === s.id);
    return [UI.section(P.t('sup.scorecard'), scoreStats(P.erp.supplierScore(s.id))), UI.section(P.t('sup.evalHistory'), UI.table({ key: 'seval:' + s.id, search: false, rows, cols: [
      C('f.period', (e) => e.period), C('sup.overall', (e) => (e.score == null ? '—' : e.score), 'right'), C('sup.onTime', (e) => pctOr(e.onTime), 'right'), C('sup.rejection', (e) => pctOr(e.rejection), 'right'),
      C('f.complianceScore', (e) => e.complianceScore, 'right'), C('f.note', (e) => e.note || ''), C('f.performedBy', (e) => P.userName(e.createdBy)),
    ] }))];
  };
  const suppliedText = (s) => [...new Set(P.where('inventoryLots', (l) => l.supplierId === s.id).map((l) => P.labelOf('products', l.productId)))].join(', ');
  const qualCell = (s) => { const d = qualDays(s); return d == null ? '' : d < 0 ? UI.badge('EXPIRED') : d <= 60 ? UI.badge('EXPIRING', P.t('c.days', { n: d })) : P.t('c.days', { n: d }); };
  const qualForm = [{ name: 'validTo', label: () => P.tf('qualificationValidTo'), type: 'date', required: true }, { name: 'auditRef' }];
  const qualGuard = (s, i) => { if (i.validTo && i.validTo <= P.today()) P.fail('QUALIFICATION_DATE'); };
  const qualRun = (s, i) => { s.qualificationValidTo = i.validTo; s.auditRef = i.auditRef || s.auditRef || null; s.qualifiedBy = P.session.userId; s.alertedOn = null; };
  P.entity({
    key: 'supplier', collection: 'suppliers', path: 'suppliers', nav: { section: 'supply', order: 1 }, subtitle: 'sup.sub', number: { field: 'code', prefix: 'NCC' },
    perm: { read: 'supplier.read', create: 'supplier.create', update: 'supplier.update' },
    title: (r) => r.name, sub: (r) => r.code + '  ' + P.ts(r.category), statusField: 'status', initial: 'QUALIFYING', states: ['QUALIFYING', 'QUALIFIED'],
    rowClass: (r) => (r.status === 'DISQUALIFIED' || (r.status === 'QUALIFIED' && qualDays(r) < 0) ? 'row-bad' : r.status === 'QUALIFIED' && qualDays(r) <= 60 ? 'row-warn' : ''),
    columns: ['code', 'name', 'category', 'country', 'qualificationValidTo', 'qualDays', 'status'],
    fields: [
      { name: 'code', auto: true }, { name: 'name', required: true, wide: true },
      { name: 'category', type: 'select', options: ['API', 'EXCIPIENT', 'PACKAGING', 'SERVICE'], required: true }, { name: 'country', required: true, default: 'VN' },
      { name: 'taxId' }, { name: 'contactName' }, { name: 'phone' }, { name: 'email' }, { name: 'address', wide: true },
      { name: 'paymentTermDays', type: 'number', default: 30, min: 0 }, { name: 'leadTimeDays', type: 'number', min: 0 },
      { name: 'qualificationValidTo', type: 'date', auto: true }, { name: 'qualDays', auto: true, render: qualCell }, { name: 'auditRef', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    banner: (r) => (r.status !== 'QUALIFIED' ? UI.note(P.t('sup.blocked'), r.status === 'DISQUALIFIED' ? 'bad' : 'warn') : qualDays(r) < 0 ? UI.note(P.t('sup.expired'), 'bad') : qualDays(r) <= 60 ? UI.note(P.t('sup.expiring', { n: qualDays(r) }), 'warn') : null),
    extraKv: (r) => [[P.t('sup.materials'), suppliedText(r)]],
    commands: [
      { name: 'qualify', from: ['QUALIFYING'], to: 'QUALIFIED', perm: 'supplier.qualify', primary: true, esign: 'approved', form: qualForm, values: () => ({ validTo: P.days(365) }), guard: qualGuard, run: qualRun, event: 'SupplierQualified' },
      { name: 'requalify', from: ['QUALIFIED'], to: 'QUALIFIED', perm: 'supplier.qualify', esign: 'approved', form: qualForm, values: () => ({ validTo: P.days(365) }), guard: qualGuard, run: qualRun },
      { name: 'disqualify', from: ['QUALIFIED', 'QUALIFYING'], to: 'DISQUALIFIED', perm: 'supplier.qualify', reason: true, danger: true, event: 'SupplierDisqualified' },
      { name: 'reopen', from: ['DISQUALIFIED'], to: 'QUALIFYING', perm: 'supplier.update', reason: true },
      { name: 'evaluate', perm: 'supplier.update', form: [{ name: 'period', required: true }, { name: 'complianceScore', type: 'number', required: true, min: 0, max: 100 }, { name: 'note', type: 'textarea' }], values: () => ({ period: P.today().slice(0, 7), complianceScore: 80 }),
        run: (r, i) => { const sc = P.erp.supplierScore(r.id); P.insert('supplierEvaluations', { supplierId: r.id, period: i.period, complianceScore: i.complianceScore, note: i.note || null, onTime: sc.onTime, rejection: sc.rejection, priceIndex: sc.priceIndex, leadTime: sc.leadTime, score: sc.score == null ? i.complianceScore : Math.round(sc.score * 0.8 + i.complianceScore * 0.2) }); } },
    ],
    tabs: [
      { key: 'purchaseOrders', show: () => P.can('purchase_order.read'), count: (r) => P.where('purchaseOrders', (o) => o.supplierId === r.id).length, render: (r) => UI.section(null, P.rel('purchaseOrder', P.where('purchaseOrders', (o) => o.supplierId === r.id), ['no', 'orderDate', 'expectedDate', 'total', 'status'], { search: false })) },
      { key: 'receivedLots', show: () => P.can('inventory.read'), count: (r) => P.where('inventoryLots', (l) => l.supplierId === r.id).length, render: (r) => UI.section(null, UI.table({ key: 'slots:' + r.id, search: false, rows: P.where('inventoryLots', (l) => l.supplierId === r.id), rowClass: (l) => (l.status === 'REJECTED' ? 'row-bad' : ''), cols: [
        C('f.lotNo', (l) => lotLink(l.id)), C('f.productId', (l) => P.labelOf('products', l.productId)), C('f.supplierLot', (l) => l.supplierLot || ''), C('f.mfgDate', (l) => P.fmt.date(l.mfgDate)), C('f.expiryDate', (l) => P.fmt.date(l.expiryDate)), C('f.qty', (l) => P.fmt.num(l.qty) + ' ' + l.uom, 'right'), C('f.status', (l) => UI.badge(l.status)),
      ] })) },
      { key: 'evaluation', render: evaluationTab },
    ],
  });
  function approvedList() {
    const all = P.all('suppliers'), ok = all.filter(P.erp.supplierApproved), rest = all.filter((s) => !P.erp.supplierApproved(s));
    const cols = [C('f.code', (s) => s.code), C('f.name', (s) => s.name), C('f.category', (s) => P.ts(s.category)), C('sup.materials', suppliedText), C('f.qualificationValidTo', (s) => P.fmt.date(s.qualificationValidTo)), C('f.qualDays', qualCell), C('sup.overall', (s) => { const x = P.erp.supplierScore(s.id).score; return x == null ? '—' : x; }, 'right'), C('f.status', (s) => UI.badge(s.status))];
    const open = (s) => P.go(P.href('supplier', s.id));
    return UI.page({ title: P.t('sup.asl'), subtitle: P.t('sup.aslSub'), body: [
      UI.section(P.t('sup.asl'), UI.table({ key: 'asl', search: false, pageSize: 30, rows: ok, cols, onRow: open, rowClass: (s) => (qualDays(s) <= 60 ? 'row-warn' : '') })),
      UI.section(P.t('sup.notApproved'), UI.table({ key: 'asl-no', search: false, pageSize: 30, rows: rest, cols, onRow: open, rowClass: () => 'row-bad' })),
    ] });
  }
  P.page({ path: 'approved-suppliers', perm: 'supplier.read', render: approvedList, nav: { section: 'supply', order: 2, label: 'sup.asl' } });
  P.onBoot(() => {
    for (const s of P.where('suppliers', (x) => x.status === 'QUALIFIED' && !x.alertedOn && qualDays(x) != null && qualDays(x) <= 60)) {
      s.alertedOn = P.today();
      for (const role of ['PROCUREMENT_MANAGER', 'QA_APPROVER']) P.notify({ role, key: 'ntf.supplierExpiring', params: { name: s.name, n: Math.max(0, qualDays(s)) }, link: P.href('supplier', s.id) });
    }
  });

  // ---- GMP supplier guard and exception -----------------------------------
  const gmpLines = (po) => (po.lines || []).filter((l) => GMP.includes(product(l.productId).materialClass));
  function supplierGuard(po) {
    if (!gmpLines(po).length || po.supplierException) return;
    const s = P.get('suppliers', po.supplierId) || {};
    if (s.status !== 'QUALIFIED') P.fail('SUPPLIER_NOT_QUALIFIED', { supplier: s.name, status: P.ts(s.status) });
    if (!P.erp.supplierApproved(s)) P.fail('SUPPLIER_QUALIFICATION_EXPIRED', { supplier: s.name, date: P.fmt.date(s.qualificationValidTo) });
  }
  const guardFails = (po) => { try { supplierGuard(po); return false; } catch (e) { return true; } };
  P.erp.supplierGuard = supplierGuard;
  P.svc.approval.handle('SUPPLIER_EXCEPTION', { approved: (req) => { P.update('purchaseOrders', req.entityId, { supplierException: { approvedBy: P.session.userId, at: P.now(), reason: req.note } }); } });

  // ---- purchase requisitions ----------------------------------------------
  const lineAmount = (l) => (Number(l.qty) || 0) * (Number(l.price == null ? l.estPrice : l.price) || 0);
  const defaultPrice = (field) => (line) => { if (line[field] == null) line[field] = product(line.productId).standardCost || null; };
  const prTotal = (v) => { v.total = r0(P.sum(v.lines || [], lineAmount)); };
  const secondLevel = () => P.setting('requisitionSecondLevel', 200e6);
  const trail = (id, level, decision, reason) => { const r = P.get('purchaseRequisitions', id); (r.approvals = r.approvals || []).push({ level, decision, by: P.session.userId, at: P.now(), reason: reason || null }); };
  const askLevel = (r, level) => P.svc.approval.request({ type: 'PURCHASE_REQUISITION', entityKey: 'purchaseRequisition', entityId: r.id, title: r.no + ' — ' + P.t('pr.level', { n: level }), amount: r.total, perm: level === 1 ? 'purchase_requisition.approve' : 'finance.approve_spend', payload: { level } });
  P.svc.approval.handle('PURCHASE_REQUISITION', {
    approved: (req) => {
      const r = P.get('purchaseRequisitions', req.entityId), level = (req.payload || {}).level || 1;
      trail(r.id, level, 'APPROVED');
      if (level === 1 && r.total > secondLevel()) { r.approvalLevel = 2; askLevel(r, 2); return; }
      P.setStatus('purchaseRequisitions', r.id, 'APPROVED', 'approve');
    },
    rejected: (req) => { trail(req.entityId, (req.payload || {}).level || 1, 'REJECTED', req.decisionReason); P.setStatus('purchaseRequisitions', req.entityId, 'REJECTED', 'reject', req.decisionReason); },
  });
  P.erp.createPurchaseOrder = (v) => {
    P.requireCan('purchase_order.create');
    const row = Object.assign({ no: P.nextNo('PO'), orderDate: P.today(), currency: 'VND', status: 'DRAFT' }, v);
    poTotals(row);
    const po = P.insert('purchaseOrders', row);
    po.statusHistory = [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create' }];
    P.audit('PURCHASEORDER.CREATE', 'purchaseOrder', po.id, { requisitionId: v.requisitionId || null });
    return po;
  };
  P.entity({
    key: 'purchaseRequisition', collection: 'purchaseRequisitions', path: 'purchase-requisitions', nav: { section: 'supply', order: 3 }, subtitle: 'pr.sub', number: { field: 'no', prefix: 'PR' },
    perm: { read: 'purchase_requisition.read', create: 'purchase_requisition.create', update: 'purchase_requisition.create' },
    title: (r) => r.no, statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'ORDERED'], editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'needDate', 'departmentId', 'total', 'createdBy', 'purchaseOrderId', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'needDate', type: 'date', required: true, default: () => P.days(21) }, { name: 'departmentId', type: 'ref', collection: 'departments' }, { name: 'justification', type: 'textarea', required: true },
      { name: 'lines', type: 'lines', required: true, fields: [
        { name: 'productId', type: 'ref', collection: 'products', required: true, filter: material, onChange: defaultPrice('estPrice') }, { name: 'qty', type: 'number', required: true, min: 0 },
        { name: 'uom', type: 'computed', value: (l) => product(l.productId).uom || '' }, { name: 'estPrice', type: 'money', min: 0 }, { name: 'amount', type: 'computed', value: (l) => P.fmt.money(lineAmount(l)) },
      ], footer: (v) => P.t('c.total') + ': ' + P.fmt.money(P.sum(v.lines || [], lineAmount)) },
      { name: 'total', type: 'money', auto: true }, { name: 'createdBy', type: 'user', auto: true }, { name: 'purchaseOrderId', type: 'ref', collection: 'purchaseOrders', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: prTotal, beforeUpdate: prTotal,
    banner: (r) => (r.status === 'PENDING_APPROVAL' ? UI.note(P.t('pr.waiting', { n: r.approvalLevel || 1 }), 'warn') : null),
    overview: (r) => ((r.approvals || []).length ? UI.section(P.t('pr.trail'), UI.table({ key: 'prt:' + r.id, search: false, rows: r.approvals, cols: [C('f.level', (a) => P.t('pr.level', { n: a.level })), C('f.status', (a) => UI.badge(a.decision)), C('f.decidedBy', (a) => P.userName(a.by)), C('f.date', (a) => P.fmt.datetime(a.at)), C('f.reason', (a) => a.reason || '')] })) : null),
    commands: [
      { name: 'submit', from: ['DRAFT'], to: 'PENDING_APPROVAL', perm: 'purchase_requisition.create', primary: true, guard: (r) => { if (!(r.lines || []).length) P.fail('NO_LINES'); }, run: (r) => { r.approvalLevel = 1; r.approvals = []; askLevel(r, 1); } },
      { name: 'convert', from: ['APPROVED'], to: 'ORDERED', perm: 'purchase_order.create', primary: true,
        form: [{ name: 'supplierId', type: 'ref', collection: 'suppliers', required: true, optionLabel: (s) => s.name + ' (' + P.ts(s.status) + ')' }, { name: 'warehouseId', type: 'ref', collection: 'warehouses', required: true, filter: (w) => w.type === 'RAW' }, { name: 'expectedDate', type: 'date', required: true }],
        values: (r) => ({ expectedDate: r.needDate, warehouseId: 'wh_rm' }),
        run: (r, i) => { const s = P.get('suppliers', i.supplierId) || {}; r.purchaseOrderId = P.erp.createPurchaseOrder({ supplierId: i.supplierId, warehouseId: i.warehouseId, expectedDate: i.expectedDate, paymentTermDays: s.paymentTermDays || 30, requisitionId: r.id, lines: r.lines.map((l) => ({ productId: l.productId, qty: l.qty, price: l.estPrice || 0, taxPct: 5, receivedQty: 0 })) }).id; } },
      { name: 'reopen', from: ['REJECTED'], to: 'DRAFT', perm: 'purchase_requisition.create' },
      { name: 'cancel', from: ['DRAFT', 'REJECTED', 'APPROVED'], to: 'CANCELLED', perm: 'purchase_requisition.create', reason: true, danger: true },
    ],
  });

  // ---- purchase orders ----------------------------------------------------
  function poTotals(v) {
    for (const l of v.lines || []) { l.receivedQty = l.receivedQty || 0; l.taxPct = l.taxPct == null ? 5 : l.taxPct; }
    v.subtotal = r0(P.sum(v.lines || [], lineAmount));
    v.tax = r0(P.sum(v.lines || [], (l) => (lineAmount(l) * l.taxPct) / 100));
    v.total = v.subtotal + v.tax;
  }
  const outstanding = (l) => Math.max(0, Math.round((l.qty - (l.receivedQty || 0)) * 1000) / 1000);
  const approvalLimit = () => P.setting('purchaseApprovalLimit', 500e6);
  const tolerance = () => P.setting('overReceiptTolerancePct', 2);
  const receiptFields = (po) => [
    { name: 'warehouseId', type: 'ref', collection: 'warehouses', required: true }, { name: 'date', type: 'date', required: true }, { name: 'deliveryNote' },
    { type: 'note', text: P.t('gr.sub'), kind: 'warn' },
    { name: 'lines', type: 'lines', required: true, newLine: () => ({}), fields: [
      { name: 'productId', type: 'ref', collection: 'products', required: true, filter: (p) => po.lines.some((l) => l.productId === p.id) },
      { name: 'ordered', label: () => P.t('po.outstanding'), type: 'computed', value: (l) => { const x = po.lines.find((y) => y.productId === l.productId); return x ? P.fmt.num(outstanding(x)) + ' ' + (product(x.productId).uom || '') : ''; } },
      { name: 'qty', type: 'number', required: true, min: 0 }, { name: 'supplierLot', required: true }, { name: 'mfgDate', type: 'date', required: true }, { name: 'expiryDate', type: 'date', required: true },
    ] },
  ];
  const receiptPreset = (po) => ({ warehouseId: po.warehouseId, date: P.today(), lines: po.lines.filter((l) => outstanding(l) > 0).map((l) => ({ productId: l.productId, qty: outstanding(l), mfgDate: P.days(-10) })) });
  function checkReceiptLine(po, l) {
    const name = P.labelOf('products', l.productId);
    if (!po.lines.some((x) => x.productId === l.productId)) P.fail('LINE_NOT_ON_ORDER', { product: name });
    if (!(Number(l.qty) > 0)) P.fail('RECEIPT_QTY');
    if (!l.expiryDate || l.expiryDate <= P.today() || (l.mfgDate && l.mfgDate > P.today())) P.fail('RECEIPT_EXPIRY', { product: name });
  }
  function checkOverReceipt(po, productId, qty) {
    const ordered = P.sum(po.lines.filter((l) => l.productId === productId), 'qty'), received = P.sum(po.lines.filter((l) => l.productId === productId), 'receivedQty');
    if (received + qty > ordered * (1 + tolerance() / 100) + 1e-9) P.fail('OVER_RECEIPT', { product: P.labelOf('products', productId), ordered: P.fmt.num(ordered), received: P.fmt.num(received), qty: P.fmt.num(qty), tolerance: tolerance() });
  }
  function spread(po, productId, qty) {
    const lines = po.lines.filter((l) => l.productId === productId);
    for (const l of lines) { const take = l === lines[lines.length - 1] ? qty : Math.min(qty, outstanding(l)); l.receivedQty = Math.round(((l.receivedQty || 0) + take) * 1000) / 1000; qty -= take; }
  }
  // the single write path for purchase receipts: lots start in QUARANTINE and stock is posted through the ledger
  P.erp.receiveGoods = ({ purchaseOrderId, warehouseId, date, deliveryNote, lines, key }) => {
    P.requireCan('inventory.receive');
    if (key) { const dup = P.find('goodsReceipts', (g) => g.idempotencyKey === key); if (dup) return dup; }
    const po = P.get('purchaseOrders', purchaseOrderId);
    if (!po) P.fail('NOT_FOUND');
    if (!['ISSUED', 'PARTIALLY_RECEIVED'].includes(po.status)) P.fail('PO_NOT_ISSUED', { status: P.ts(po.status) });
    if (!(lines || []).length) P.fail('NO_LINES');
    for (const l of lines) checkReceiptLine(po, l);
    const byProduct = P.groupBy(lines, 'productId');
    for (const id in byProduct) checkOverReceipt(po, id, P.sum(byProduct[id], 'qty'));
    const wh = warehouseId || po.warehouseId;
    const gr = P.insert('goodsReceipts', { no: P.nextNo('PN'), purchaseOrderId: po.id, supplierId: po.supplierId, warehouseId: wh, date: date || P.today(), deliveryNote: deliveryNote || null, receivedBy: P.session.userId, idempotencyKey: key || null, status: 'POSTED', lines: [], statusHistory: [{ status: 'POSTED', at: P.now(), by: P.session.userId, cmd: 'create' }] });
    const priceOf = (productId) => (po.lines.find((x) => x.productId === productId) || {}).price || 0;
    gr.lines = lines.map((l) => {
      const p = product(l.productId);
      const lot = P.svc.inv.createLot({ productId: l.productId, warehouseId: wh, uom: p.uom, mfgDate: l.mfgDate || null, expiryDate: l.expiryDate, unitCost: priceOf(l.productId), supplierId: po.supplierId, supplierLot: l.supplierLot || null, purchaseOrderId: po.id, goodsReceiptId: gr.id });
      return { productId: l.productId, qty: Number(l.qty), uom: p.uom, supplierLot: l.supplierLot || null, mfgDate: l.mfgDate || null, expiryDate: l.expiryDate, lotId: lot.id };
    });
    P.svc.inv.post({ type: 'RECEIPT', warehouseId: wh, sourceType: 'goodsReceipt', sourceId: gr.id, note: po.no, key: key ? 'gr-' + key : null, lines: gr.lines.map((l) => ({ lotId: l.lotId, qty: l.qty })) });
    for (const id in byProduct) spread(po, id, P.sum(byProduct[id], 'qty'));
    const next = po.lines.every((l) => outstanding(l) === 0) ? 'RECEIVED' : 'PARTIALLY_RECEIVED';
    if (next !== po.status) P.setStatus('purchaseOrders', po.id, next, 'receive'); else P.update('purchaseOrders', po.id, {});
    const lotIds = gr.lines.map((l) => l.lotId);
    P.audit('GOODS_RECEIVED', 'goodsReceipt', gr.id, { purchaseOrderId: po.id, lots: lotIds.length });
    P.notify({ role: 'QC_ANALYST', key: 'ntf.lotsReceived', params: { n: lotIds.length, no: gr.no }, link: P.href('goodsReceipt', gr.id) });
    P.emit('GoodsReceived', { goodsReceiptId: gr.id, lotIds });
    return gr;
  };

  const poLineFields = () => [
    { name: 'productId', type: 'ref', collection: 'products', required: true, filter: material, onChange: defaultPrice('price') }, { name: 'qty', type: 'number', required: true, min: 0 },
    { name: 'uom', type: 'computed', value: (l) => product(l.productId).uom || '' }, { name: 'price', type: 'money', required: true, min: 0 }, { name: 'taxPct', type: 'number', min: 0 },
    { name: 'receivedQty', type: 'computed', value: (l) => P.fmt.num(l.receivedQty || 0) }, { name: 'amount', type: 'computed', value: (l) => P.fmt.money(lineAmount(l)) },
  ];
  const exceptionPending = (po) => P.find('approvalRequests', (a) => a.type === 'SUPPLIER_EXCEPTION' && a.entityId === po.id && a.status === 'PENDING');
  P.entity({
    key: 'purchaseOrder', collection: 'purchaseOrders', path: 'purchase-orders', nav: { section: 'supply', order: 4 }, subtitle: 'po.sub', number: { field: 'no', prefix: 'PO' },
    perm: { read: 'purchase_order.read', create: 'purchase_order.create', update: 'purchase_order.update' },
    title: (r) => r.no, sub: (r) => P.labelOf('suppliers', r.supplierId), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'SUBMITTED', 'APPROVED', 'ISSUED', 'PARTIALLY_RECEIVED', 'RECEIVED', 'CLOSED'], editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'supplierId', 'orderDate', 'expectedDate', 'total', 'createdBy', 'status'],
    rowClass: (r) => (['DRAFT', 'SUBMITTED'].includes(r.status) && guardFails(r) ? 'row-bad' : ''),
    fields: [
      { name: 'no', auto: true }, { name: 'supplierId', type: 'ref', collection: 'suppliers', required: true, optionLabel: (s) => s.name + ' (' + P.ts(s.status) + ')' },
      { name: 'orderDate', type: 'date', required: true, default: () => P.today() }, { name: 'expectedDate', type: 'date', required: true, default: () => P.days(14) },
      { name: 'warehouseId', type: 'ref', collection: 'warehouses', required: true, default: 'wh_rm' }, { name: 'currency', required: true, default: 'VND' }, { name: 'paymentTermDays', type: 'number', default: 30, min: 0 },
      { name: 'note', type: 'textarea' },
      { name: 'lines', type: 'lines', required: true, newLine: () => ({ taxPct: 5 }), fields: poLineFields(), footer: (v) => P.t('c.total') + ': ' + P.fmt.money(P.sum(v.lines || [], (l) => lineAmount(l) * (1 + (Number(l.taxPct) || 0) / 100)), v.currency) },
      { name: 'subtotal', type: 'money', auto: true }, { name: 'tax', type: 'money', auto: true }, { name: 'total', type: 'money', auto: true },
      { name: 'requisitionId', type: 'ref', collection: 'purchaseRequisitions', auto: true }, { name: 'createdBy', type: 'user', auto: true }, { name: 'approvedBy', type: 'user', auto: true }, { name: 'issuedAt', type: 'datetime', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: poTotals, beforeUpdate: poTotals,
    banner: (r) => [
      r.supplierException ? UI.note(P.t('po.exceptionOk', { name: P.userName(r.supplierException.approvedBy), reason: r.supplierException.reason || '' }), 'warn') : null,
      !r.supplierException && exceptionPending(r) ? UI.note(P.t('po.exceptionPending'), 'warn') : null,
      ['DRAFT', 'SUBMITTED', 'APPROVED'].includes(r.status) && guardFails(r) ? UI.note(P.t('po.gmpBlocked'), 'bad') : null,
    ],
    commands: [
      { name: 'submit', from: ['DRAFT'], to: 'SUBMITTED', perm: 'purchase_order.create', primary: true, guard: (r) => { if (!(r.lines || []).length) P.fail('NO_LINES'); supplierGuard(r); }, run: (r) => P.notify({ role: 'PROCUREMENT_MANAGER', key: 'ntf.poSubmitted', params: { no: r.no }, link: P.href('purchaseOrder', r.id) }) },
      { name: 'approve', from: ['SUBMITTED'], to: 'APPROVED', perm: 'purchase_order.approve', sod: ['createdBy'], primary: true,
        guard: (r) => { supplierGuard(r); if (r.total > approvalLimit() && !P.can('finance.approve_spend')) P.fail('PO_APPROVAL_LIMIT', { limit: P.fmt.money(approvalLimit()) }); }, run: (r) => { r.approvedBy = P.session.userId; r.approvedAt = P.now(); } },
      { name: 'reject', from: ['SUBMITTED'], to: 'DRAFT', perm: 'purchase_order.approve', reason: true },
      { name: 'issue', from: ['APPROVED'], to: 'ISSUED', perm: 'purchase_order.issue', primary: true, confirm: true, guard: supplierGuard, run: (r) => { r.issuedAt = P.now(); }, event: 'PurchaseOrderIssued' },
      { name: 'receive', from: ['ISSUED', 'PARTIALLY_RECEIVED'], perm: 'inventory.receive', primary: true, form: receiptFields, values: receiptPreset,
        run: (r, i) => { P.erp.receiveGoods({ purchaseOrderId: r.id, warehouseId: i.warehouseId, date: i.date, deliveryNote: i.deliveryNote, lines: i.lines, key: i.key }); } },
      { name: 'requestException', from: ['DRAFT', 'SUBMITTED'], perm: 'purchase_order.create', reason: true, show: (r) => guardFails(r) && !exceptionPending(r),
        run: (r, i) => { P.svc.approval.request({ type: 'SUPPLIER_EXCEPTION', entityKey: 'purchaseOrder', entityId: r.id, title: r.no + ' — ' + P.labelOf('suppliers', r.supplierId), amount: r.total, note: i.reason, perm: 'quality.supplier_exception' }); UI.toast(P.t('po.exceptionAsked'), 'warn'); } },
      { name: 'close', from: ['RECEIVED', 'PARTIALLY_RECEIVED'], to: 'CLOSED', perm: 'purchase_order.close', reason: true },
      { name: 'cancel', from: ['DRAFT', 'SUBMITTED', 'APPROVED', 'ISSUED'], to: 'CANCELLED', perm: 'purchase_order.create', reason: true, danger: true, guard: (r) => { if (P.find('goodsReceipts', (g) => g.purchaseOrderId === r.id)) P.fail('PO_HAS_RECEIPTS'); } },
    ],
    tabs: [
      { key: 'receipts', count: (r) => P.where('goodsReceipts', (g) => g.purchaseOrderId === r.id).length, render: (r) => UI.section(null, P.rel('goodsReceipt', P.where('goodsReceipts', (g) => g.purchaseOrderId === r.id), ['no', 'date', 'warehouseId', 'receivedBy', 'billStatus', 'status'], { search: false })) },
      { key: 'bills', show: () => P.can('finance.read'), count: (r) => P.where('supplierBills', (b) => b.purchaseOrderId === r.id).length, render: (r) => UI.section(null, P.rel('supplierBill', P.where('supplierBills', (b) => b.purchaseOrderId === r.id), ['no', 'supplierBillNo', 'date', 'dueDate', 'total', 'matchStatus', 'status'], { search: false })) },
    ],
  });

  // ---- goods receipts -----------------------------------------------------
  const billOf = (gr) => P.find('supplierBills', (b) => b.goodsReceiptId === gr.id && b.status !== 'CANCELLED');
  const pendingMatch = (gr) => P.find('billMatches', (m) => m.goodsReceiptId === gr.id && m.status === 'PENDING_APPROVAL');
  const billTag = (gr) => { const b = billOf(gr); return b ? UI.badge('POSTED', P.t('gr.billed') + ' ' + b.no, 'good') : pendingMatch(gr) ? UI.badge('PENDING_APPROVAL', P.t('gr.matchPending')) : UI.badge('PENDING', P.t('gr.awaitingBill')); };
  const pickOrder = () => UI.formModal({
    title: P.t('gr.receive'), intro: P.t('gr.pickPo'),
    fields: [{ name: 'purchaseOrderId', type: 'ref', collection: 'purchaseOrders', required: true, filter: (o) => ['ISSUED', 'PARTIALLY_RECEIVED'].includes(o.status), optionLabel: (o) => o.no + ' — ' + P.labelOf('suppliers', o.supplierId) }],
    onSubmit: (v) => P.runCommand('purchaseOrder', 'receive', P.get('purchaseOrders', v.purchaseOrderId)),
  });
  P.entity({
    key: 'goodsReceipt', collection: 'goodsReceipts', path: 'goods-receipts', nav: { section: 'supply', order: 5 }, subtitle: 'gr.sub', create: false, edit: false,
    perm: { read: 'inventory.read' }, title: (r) => r.no, sub: (r) => P.labelOf('suppliers', r.supplierId), statusField: 'status',
    columns: ['no', 'purchaseOrderId', 'supplierId', 'warehouseId', 'date', 'receivedBy', 'billStatus', 'status'],
    fields: [
      { name: 'no' }, { name: 'purchaseOrderId', type: 'ref', collection: 'purchaseOrders' }, { name: 'supplierId', type: 'ref', collection: 'suppliers' }, { name: 'warehouseId', type: 'ref', collection: 'warehouses' },
      { name: 'date', type: 'date' }, { name: 'deliveryNote' }, { name: 'receivedBy', type: 'user' }, { name: 'billStatus', render: billTag }, { name: 'status', type: 'select' },
      { name: 'lines', type: 'lines', fields: [
        { name: 'productId', type: 'ref', collection: 'products' }, { name: 'qty', type: 'number' }, { name: 'uom' }, { name: 'supplierLot' }, { name: 'mfgDate', type: 'date' }, { name: 'expiryDate', type: 'date' },
        { name: 'lotId', render: (l) => lotLink(l.lotId) }, { name: 'lotStatus', label: () => P.tf('status'), render: (l) => UI.badge((P.get('inventoryLots', l.lotId) || {}).status) },
      ] },
    ],
    listActions: [{ label: () => '+ ' + P.t('gr.receive'), perm: 'inventory.receive', kind: 'primary', run: pickOrder }],
    banner: (r) => [UI.note(P.t('gr.quarantine'), 'warn'), !billOf(r) && !pendingMatch(r) && P.can('finance.bill.create') ? h('div', { class: 'actions', style: 'margin-bottom:12px' }, UI.btn(P.t('match.do'), () => matchDialog(r), 'primary')) : null],
    tabs: [{ key: 'match', show: (r) => P.can('finance.read') && !!lastMatch(r), render: (r) => matchView(lastMatch(r)) }],
  });

  // ---- supplier returns ---------------------------------------------------
  const returnable = (l) => l.status === 'REJECTED' && !!l.supplierId && l.qty > 0;
  function returnCheck(v) {
    const lot = P.get('inventoryLots', v.lotId);
    if (!lot) P.fail('NOT_FOUND');
    if (lot.status !== 'REJECTED') P.fail('RETURN_LOT_NOT_REJECTED', { lot: lot.lotNo, status: P.ts(lot.status) });
    if (!(v.qty > 0) || v.qty > lot.qty) P.fail('RETURN_QTY', { onHand: P.fmt.num(lot.qty) });
    return lot;
  }
  P.entity({
    key: 'supplierReturn', collection: 'supplierReturns', path: 'supplier-returns', nav: { section: 'supply', order: 6 }, subtitle: 'ret.sub', number: { field: 'no', prefix: 'TH' },
    perm: { read: 'inventory.read', create: 'supplier.return', update: 'supplier.return' },
    title: (r) => r.no, statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'DISPATCHED', 'CLOSED'], editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'supplierId', 'lotId', 'qty', 'returnReason', 'createdBy', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'lotId', type: 'ref', collection: 'inventoryLots', required: true, filter: returnable, optionLabel: (l) => l.lotNo + ' — ' + P.labelOf('products', l.productId) + ' (' + P.fmt.num(l.qty) + ' ' + l.uom + ')', render: (r) => lotLink(r.lotId) },
      { name: 'qty', type: 'number', required: true, min: 0 }, { name: 'returnReason', type: 'textarea', required: true },
      { name: 'supplierId', type: 'ref', collection: 'suppliers', auto: true }, { name: 'creditNoteNo', auto: true }, { name: 'createdBy', type: 'user', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { const lot = returnCheck(v); v.supplierId = lot.supplierId; v.productId = lot.productId; },
    beforeUpdate: returnCheck,
    commands: [
      { name: 'dispatch', from: ['DRAFT'], to: 'DISPATCHED', perm: 'inventory.transfer', primary: true, confirm: true, guard: returnCheck,
        run: (r) => { r.dispatchedAt = P.now(); P.svc.inv.post({ type: 'RETURN_SUPPLIER', sourceType: 'supplierReturn', sourceId: r.id, note: r.returnReason, key: 'ret-' + r.id, lines: [{ lotId: r.lotId, qty: -r.qty }] }); } },
      { name: 'close', from: ['DISPATCHED'], to: 'CLOSED', perm: 'supplier.return', form: [{ name: 'creditNoteNo', required: true }], run: (r, i) => { r.creditNoteNo = i.creditNoteNo; } },
      { name: 'cancel', from: ['DRAFT'], to: 'CANCELLED', perm: 'supplier.return', reason: true, danger: true },
    ],
  });

  // ---- three-way match and supplier bills ---------------------------------
  const priceTol = () => P.setting('matchPriceTolerancePct', 1), qtyTol = () => P.setting('matchQtyTolerancePct', 0);
  function matchRow(po, gr, billed, productId) {
    const ordered = po.lines.filter((l) => l.productId === productId), got = gr.lines.filter((l) => l.productId === productId), inv = billed.filter((l) => l.productId === productId);
    const poQty = P.sum(ordered, 'qty'), poPrice = ordered.length ? ordered[0].price : 0, receivedQty = P.sum(got, 'qty'), billedQty = P.sum(inv, 'qty');
    const billedPrice = billedQty ? P.sum(inv, (l) => l.qty * l.price) / billedQty : 0;
    const qtyVar = Math.round((billedQty - receivedQty) * 1000) / 1000, priceVarPct = poPrice ? ((billedPrice - poPrice) / poPrice) * 100 : billedPrice ? 100 : 0;
    const ok = Math.abs(qtyVar) <= (receivedQty * qtyTol()) / 100 + 1e-9 && Math.abs(priceVarPct) <= priceTol() + 1e-9;
    return { productId, poQty, poPrice, receivedQty, billedQty, billedPrice, qtyVar, priceVarPct, ok };
  }
  P.erp.matchPreview = (goodsReceiptId, billed) => {
    const gr = P.get('goodsReceipts', goodsReceiptId), po = P.get('purchaseOrders', gr.purchaseOrderId) || { lines: [] };
    const clean = (billed || []).filter((l) => l.productId).map((l) => ({ productId: l.productId, qty: Number(l.qty) || 0, price: Number(l.price) || 0 }));
    const ids = [...new Set(gr.lines.map((l) => l.productId).concat(clean.map((l) => l.productId)))];
    const rows = ids.map((id) => matchRow(po, gr, clean, id));
    return { rows, ok: rows.every((r) => r.ok), subtotal: r0(P.sum(rows, (r) => r.billedQty * r.billedPrice)), expected: r0(P.sum(rows, (r) => r.receivedQty * r.poPrice)) };
  };
  function postMatched(m, matchStatus) {
    const bill = P.svc.billing.postBill({ supplierId: m.supplierId, purchaseOrderId: m.purchaseOrderId, goodsReceiptId: m.goodsReceiptId, subtotal: m.subtotal, taxPct: m.taxPct, date: m.date, dueDate: m.dueDate, billNo: m.billNo });
    P.update('supplierBills', bill.id, { matchStatus, matchId: m.id, currency: 'VND' });
    P.update('billMatches', m.id, { billId: bill.id, status: matchStatus === 'MATCHED' ? 'MATCHED' : 'APPROVED' });
    return bill;
  }
  P.svc.approval.handle('BILL_MISMATCH', {
    approved: (req) => postMatched(P.get('billMatches', req.payload.matchId), 'APPROVED_VARIANCE'),
    rejected: (req) => P.update('billMatches', req.payload.matchId, { status: 'REJECTED', rejectedReason: req.decisionReason || null }),
  });
  // returns { bill, match }: posts at once when within tolerance, otherwise parks the bill behind an approval
  P.erp.matchBill = ({ goodsReceiptId, billNo, date, dueDate, taxPct, lines }) => {
    P.requireCan('finance.bill.create');
    const gr = P.get('goodsReceipts', goodsReceiptId);
    if (!gr) P.fail('NOT_FOUND');
    const existing = billOf(gr);
    if (existing) return { bill: existing, match: P.get('billMatches', existing.matchId) || null };
    if (pendingMatch(gr)) P.fail('ALREADY_MATCHING');
    const pre = P.erp.matchPreview(gr.id, lines);
    if (!pre.subtotal) P.fail('NO_LINES');
    const po = P.get('purchaseOrders', gr.purchaseOrderId) || {};
    const m = P.insert('billMatches', { goodsReceiptId: gr.id, purchaseOrderId: gr.purchaseOrderId, supplierId: gr.supplierId, billNo: billNo || null, date: date || P.today(), dueDate: dueDate || P.days(po.paymentTermDays || 30), taxPct: taxPct == null ? 5 : Number(taxPct), lines: pre.rows, subtotal: pre.subtotal, expected: pre.expected, priceTolerancePct: priceTol(), qtyTolerancePct: qtyTol(), status: pre.ok ? 'MATCHED' : 'PENDING_APPROVAL' });
    P.audit('BILL_MATCHED', 'goodsReceipt', gr.id, { ok: pre.ok, subtotal: pre.subtotal, expected: pre.expected });
    if (pre.ok) return { bill: postMatched(m, 'MATCHED'), match: m };
    P.svc.approval.request({ type: 'BILL_MISMATCH', entityKey: 'goodsReceipt', entityId: gr.id, title: gr.no + ' — ' + P.labelOf('suppliers', gr.supplierId) + ' — ' + (billNo || ''), amount: pre.subtotal, perm: 'finance.approve_variance', payload: { matchId: m.id } });
    return { bill: null, match: m };
  };
  const lastMatch = (gr) => P.where('billMatches', (m) => m.goodsReceiptId === gr.id)[0];
  const signed = (n, digits) => (n > 0 ? '+' : '') + P.fmt.num(n, digits);
  const matchCols = () => [
    C('f.productId', (r) => P.labelOf('products', r.productId)), C('match.poQty', (r) => P.fmt.num(r.poQty), 'right'), C('match.recQty', (r) => P.fmt.num(r.receivedQty), 'right'), C('match.billQty', (r) => P.fmt.num(r.billedQty), 'right'),
    C('match.qtyVar', (r) => signed(r.qtyVar), 'right'), C('match.poPrice', (r) => P.fmt.money(r.poPrice), 'right'), C('match.billPrice', (r) => P.fmt.money(r.billedPrice), 'right'),
    C('match.priceVar', (r) => signed(r.priceVarPct, 2) + '%', 'right'), C('match.result', (r) => UI.badge(r.ok ? 'MATCHED' : 'MISMATCH')),
  ];
  function matchView(m) {
    return [UI.section(null, UI.kv([[P.tf('billNo'), m.billNo], [P.tf('date'), P.fmt.date(m.date)], [P.t('match.expected'), P.fmt.money(m.expected)], [P.t('match.billedTotal'), P.fmt.money(m.subtotal)], [P.tf('taxPct'), m.taxPct], [P.tf('status'), UI.badge(m.status)]])),
      UI.section(P.t('match.title'), UI.table({ key: 'match:' + m.id, search: false, pageSize: 50, rows: m.lines, rowClass: (r) => (r.ok ? '' : 'row-bad'), cols: matchCols() }))];
  }
  function matchDialog(gr) {
    const po = P.get('purchaseOrders', gr.purchaseOrderId) || { lines: [] };
    const start = P.erp.matchPreview(gr.id, []).rows.map((r) => ({ productId: r.productId, qty: r.receivedQty, price: r.poPrice }));
    const row = (l, v) => P.erp.matchPreview(gr.id, v.lines).rows.find((r) => r.productId === l.productId) || {};
    UI.formModal({
      title: P.t('match.title') + ': ' + gr.no, intro: P.t('match.sub'),
      fields: [
        { name: 'billNo', required: true }, { name: 'date', type: 'date', required: true }, { name: 'dueDate', type: 'date', required: true }, { name: 'taxPct', type: 'number', required: true, min: 0 },
        { name: 'lines', type: 'lines', required: true, fields: [
          { name: 'productId', type: 'ref', collection: 'products', required: true, filter: (p) => gr.lines.some((l) => l.productId === p.id) },
          { name: 'received', label: () => P.t('match.recQty'), type: 'computed', value: (l, v) => P.fmt.num(row(l, v).receivedQty) }, { name: 'qty', label: () => P.t('match.billQty'), type: 'number', required: true, min: 0 },
          { name: 'poPrice', label: () => P.t('match.poPrice'), type: 'computed', value: (l, v) => P.fmt.money(row(l, v).poPrice) }, { name: 'price', label: () => P.t('match.billPrice'), type: 'money', required: true, min: 0 },
          { name: 'result', label: () => P.t('match.result'), type: 'computed', value: (l, v) => UI.badge(row(l, v).ok ? 'MATCHED' : 'MISMATCH') },
        ], footer: (v) => { const pre = P.erp.matchPreview(gr.id, v.lines); return [P.t('match.expected') + ': ' + P.fmt.money(pre.expected) + '  ·  ' + P.t('match.billedTotal') + ': ' + P.fmt.money(pre.subtotal), UI.note(pre.ok ? P.t('match.ok') : P.t('match.bad', { price: priceTol(), qty: qtyTol() }), pre.ok ? 'good' : 'bad')]; } },
      ],
      values: { date: P.today(), dueDate: P.days(po.paymentTermDays || 30), taxPct: (po.lines[0] || {}).taxPct == null ? 5 : po.lines[0].taxPct, lines: start },
      onSubmit: (v) => P.cmd('bill.match', () => { const res = P.erp.matchBill({ goodsReceiptId: gr.id, billNo: v.billNo, date: v.date, dueDate: v.dueDate, taxPct: v.taxPct, lines: v.lines }); UI.toast(res.bill ? P.t('match.posted', { no: res.bill.no }) : P.t('match.sent'), res.bill ? 'good' : 'warn'); }),
    });
  }
  const showMatch = (m) => UI.modal({ title: P.t('match.title') + ': ' + P.labelOf('goodsReceipts', m.goodsReceiptId), wide: true, body: matchView(m), footer: [UI.btn(P.t('c.close'), () => UI.close(), 'primary')] });
  function matchingPage() {
    const receipts = P.where('goodsReceipts', (g) => !billOf(g) && !pendingMatch(g)), matches = P.all('billMatches');
    const grCols = [C('f.goodsReceiptId', (g) => P.linkTo('goodsReceipt', g.id)), C('f.purchaseOrderId', (g) => P.linkTo('purchaseOrder', g.purchaseOrderId) || P.labelOf('purchaseOrders', g.purchaseOrderId)), C('f.supplierId', (g) => P.labelOf('suppliers', g.supplierId)), C('f.date', (g) => P.fmt.date(g.date)),
      C('match.expected', (g) => P.fmt.money(P.erp.matchPreview(g.id, []).expected), 'right'), { key: 'x', label: '', render: (g) => (P.can('finance.bill.create') ? UI.btn(P.t('match.do'), () => matchDialog(g), 'primary') : '') }];
    const mCols = [C('f.goodsReceiptId', (m) => P.linkTo('goodsReceipt', m.goodsReceiptId)), C('f.supplierId', (m) => P.labelOf('suppliers', m.supplierId)), C('f.billNo', (m) => m.billNo || ''), C('match.expected', (m) => P.fmt.money(m.expected), 'right'), C('match.billedTotal', (m) => P.fmt.money(m.subtotal), 'right'),
      C('f.status', (m) => UI.badge(m.status)), C('ent.supplierBill', (m) => (m.billId ? P.linkTo('supplierBill', m.billId) : '')), { key: 'x', label: '', render: (m) => UI.btn(P.t('match.view'), () => showMatch(m), 'ghost') }];
    const pending = matches.filter((m) => m.status === 'PENDING_APPROVAL');
    return UI.page({ title: P.t('match.title'), subtitle: P.t('match.sub'), body: [
      UI.stats(UI.stat(P.t('match.awaiting'), receipts.length, null, receipts.length ? 'warn' : null), UI.stat(P.t('match.pending'), pending.length, null, pending.length ? 'bad' : null), UI.stat(P.t('match.history'), matches.length - pending.length, null, 'good')),
      UI.section(P.t('match.awaiting'), UI.table({ key: 'match-gr', search: false, rows: receipts, cols: grCols })),
      UI.section(P.t('match.pending'), UI.table({ key: 'match-p', search: false, rows: pending, cols: mCols, rowClass: () => 'row-warn' })),
      UI.section(P.t('match.history'), UI.table({ key: 'match-h', rows: matches.filter((m) => m.status !== 'PENDING_APPROVAL'), cols: mCols })),
    ] });
  }
  P.page({ path: 'bill-matching', perm: 'finance.read', render: matchingPage, nav: { section: 'fin', order: 30, label: 'match.title' } });
  P.entity({
    key: 'supplierBill', collection: 'supplierBills', path: 'bills', nav: { section: 'fin', order: 31 }, subtitle: 'bill.sub', create: false, edit: false,
    perm: { read: 'finance.read' }, title: (r) => r.no, sub: (r) => P.labelOf('suppliers', r.supplierId), statusField: 'status',
    rowClass: (r) => (r.status !== 'PAID' && r.dueDate < P.today() ? 'row-bad' : ''),
    columns: ['no', 'supplierBillNo', 'supplierId', 'purchaseOrderId', 'date', 'dueDate', 'total', 'paid', 'matchStatus', 'status'],
    fields: [
      { name: 'no' }, { name: 'supplierBillNo' }, { name: 'supplierId', type: 'ref', collection: 'suppliers' }, { name: 'purchaseOrderId', type: 'ref', collection: 'purchaseOrders' }, { name: 'goodsReceiptId', type: 'ref', collection: 'goodsReceipts' },
      { name: 'date', type: 'date' }, { name: 'dueDate', type: 'date' }, { name: 'subtotal', type: 'money' }, { name: 'tax', type: 'money' }, { name: 'total', type: 'money' }, { name: 'paid', label: () => P.t('f.paidOut'), type: 'money' },
      { name: 'matchStatus', type: 'select', badge: true }, { name: 'status', type: 'select' },
    ],
    listActions: [{ label: () => P.t('match.title'), perm: 'finance.read', kind: 'ghost', run: () => P.go('#/portal/bill-matching') }],
    overview: (r) => { const m = P.get('billMatches', r.matchId); return m ? matchView(m) : null; },
  });

  // ---- sample data --------------------------------------------------------
  const D = P.days, ago = (n) => new Date(Date.now() - n * 864e5).toISOString();
  const PL = (productId, qty, price, receivedQty) => ({ productId, qty, price, taxPct: 5, receivedQty: receivedQty || 0 });
  const PO = (id, no, supplierId, status, lines, extra) => { const row = Object.assign({ id, no, supplierId, status, orderDate: D(-6), expectedDate: D(8), warehouseId: 'wh_rm', currency: 'VND', paymentTermDays: 30, lines, createdBy: 'u_proc', approvedBy: null, statusHistory: [] }, extra || {}); poTotals(row); return row; };
  P.store.seed('purchaseOrders', () => [
    PO('po1', 'PO-2611-0001', 's1', 'ISSUED', [PL('m_amox', 300, 720000), PL('m_tylo', 50, 1350000)], { orderDate: D(-9), expectedDate: D(2), approvedBy: 'u_procm', approvedAt: ago(7), issuedAt: ago(6), requisitionId: null }),
    PO('po2', 'PO-2611-0002', 's6', 'DRAFT', [PL('k_vial', 20000, 4100)], { orderDate: D(-1), expectedDate: D(20), note: 'Nhà cung cấp cũ, cần kiểm tra lại tình trạng đánh giá.' }),
    PO('po3', 'PO-2610-0014', 's2', 'RECEIVED', [PL('m_amox', 500, 722000, 500)], { orderDate: D(-30), expectedDate: D(-7), approvedBy: 'u_procm', approvedAt: ago(28), issuedAt: ago(27) }),
    PO('po4', 'PO-2611-0003', 's3', 'SUBMITTED', [PL('m_lact', 2000, 38000), PL('m_pg', 500, 56000)], { orderDate: D(-2), expectedDate: D(12) }),
  ]);
  P.store.seed('goodsReceipts', () => [
    { id: 'gr1', no: 'PN-2611-0001', purchaseOrderId: 'po3', supplierId: 's2', warehouseId: 'wh_rm', date: D(-8), deliveryNote: 'ZJ-DN-88213', receivedBy: 'u_wh', createdBy: 'u_wh', status: 'POSTED', statusHistory: [],
      lines: [{ productId: 'm_amox', qty: 500, uom: 'KG', supplierLot: 'ZJ-0091-A', mfgDate: D(-8), expiryDate: D(1080), lotId: 'lm_amox_b' }] },
  ]);
  P.store.seed('stockTransactions', () => [
    { id: 'stk_gr1', no: 'STK-2611-0001', type: 'RECEIPT', warehouseId: 'wh_rm', sourceType: 'goodsReceipt', sourceId: 'gr1', note: 'PO-2610-0014', idempotencyKey: null, occurredAt: ago(8), status: 'POSTED', createdBy: 'u_wh', lines: [{ productId: 'm_amox', lotId: 'lm_amox_b', qty: 500, uom: 'KG', unitCost: 722000 }] },
  ]);
  const RL = (productId, qty, estPrice) => ({ productId, qty, estPrice });
  P.store.seed('purchaseRequisitions', () => [
    { id: 'pr1', no: 'PR-2611-0001', needDate: D(18), departmentId: 'dep_prod', justification: 'Bổ sung Enrofloxacin cho kế hoạch sản xuất tháng tới.', lines: [RL('m_enro', 100, 950000)], total: 95e6, createdBy: 'u_plan', status: 'APPROVED', approvalLevel: 1, approvals: [{ level: 1, decision: 'APPROVED', by: 'u_procm', at: ago(2), reason: null }], statusHistory: [] },
    { id: 'pr2', no: 'PR-2611-0002', needDate: D(25), departmentId: 'dep_prod', justification: 'Dự trữ bao bì và tá dược cho mùa cao điểm cuối năm.', lines: [RL('k_bot', 12000, 6800), RL('m_pg', 1500, 56000), RL('k_vial', 30000, 4100)], total: 288.6e6, createdBy: 'u_plan', status: 'PENDING_APPROVAL', approvalLevel: 1, approvals: [], statusHistory: [] },
  ]);
  P.store.seed('approvalRequests', () => [
    { id: 'apr_pr2', no: 'APR-2611-0001', type: 'PURCHASE_REQUISITION', entityKey: 'purchaseRequisition', entityId: 'pr2', title: 'PR-2611-0002 — ' + P.t('pr.level', { n: 1 }, 'vi'), amount: 288.6e6, note: null, payload: { level: 1 }, perm: 'purchase_requisition.approve', status: 'PENDING', requestedBy: 'u_plan', requestedAt: ago(1), createdBy: 'u_plan' },
  ]);
  P.store.seed('supplierEvaluations', () => [
    { id: 'sev1', supplierId: 's1', period: D(-120).slice(0, 7), complianceScore: 90, note: 'Giao đủ, hồ sơ CoA đầy đủ.', onTime: 1, rejection: 0, priceIndex: 1, leadTime: 6, score: 96, createdBy: 'u_procm' },
    { id: 'sev2', supplierId: 's3', period: D(-30).slice(0, 7), complianceScore: 70, note: 'Một lô lactose không đạt độ ẩm, đã yêu cầu hành động khắc phục.', onTime: 1, rejection: 0.5, priceIndex: 1, leadTime: 5, score: 72, createdBy: 'u_procm' },
  ]);
  for (const name of ['supplierReturns', 'billMatches']) P.store.seed(name, []);
})(window.P);
