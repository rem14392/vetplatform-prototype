(function (P) {
  const UI = P.ui, h = P.h;
  P.erp = P.erp || {};
  P.i18n.add({
    'ent.inventoryLot': ['Lô hàng', 'Lot'], 'ent.inventoryLot.pl': ['Lô hàng', 'Lots'],
    'ent.warehouse': ['Kho', 'Warehouse'], 'ent.warehouse.pl': ['Kho', 'Warehouses'],
    'ent.stockTransaction': ['Giao dịch kho', 'Stock transaction'], 'ent.stockTransaction.pl': ['Sổ giao dịch kho', 'Stock ledger'],
    'ent.stockTransfer': ['Phiếu chuyển kho', 'Stock transfer'], 'ent.stockTransfer.pl': ['Chuyển kho', 'Stock transfers'],
    'ent.stockCount': ['Phiếu kiểm kê', 'Stock count'], 'ent.stockCount.pl': ['Kiểm kê', 'Stock counts'],
    'ent.stockAdjustment': ['Phiếu điều chỉnh tồn kho', 'Stock adjustment'], 'ent.stockAdjustment.pl': ['Điều chỉnh tồn kho', 'Stock adjustments'],
    'lot.sub': ['Mỗi lô mang một trạng thái chất lượng. Chỉ lô đã xuất xưởng và còn hạn mới được cấp phát, giao hàng hoặc chuyển kho. Quyết định xuất xưởng hay loại bỏ thuộc về bộ phận chất lượng.', 'Every lot carries a quality status. Only released, unexpired lots can be issued, shipped or transferred. Release and rejection belong to quality.'],
    'lot.notUsable': ['Lô đang ở trạng thái {status}: không được cấp phát, giao hàng hay chuyển kho.', 'This lot is {status}: it cannot be issued, shipped or transferred.'],
    'lot.expiring': ['Lô còn {n} ngày hạn dùng. Ưu tiên xuất trước theo FEFO.', 'This lot expires in {n} days. Pick it first under FEFO.'],
    'lot.origin': ['Nguồn gốc', 'Origin'], 'lot.usedIn': ['Đã dùng cho các lô sản xuất', 'Consumed by production batches'], 'lot.shipped': ['Đã giao cho đại lý', 'Shipped to dealers'], 'lot.children': ['Lô tách ra khi chuyển kho', 'Lots created by transfer'],
    'lot.batch': ['Lô sản xuất', 'Production batch'], 'lot.parent': ['Lô gốc', 'Source lot'], 'lot.balance': ['Số dư', 'Balance'], 'lot.ledger': ['Theo sổ kho', 'Per ledger'],
    'wh.sub': ['Kho và điều kiện bảo quản. Sản phẩm bảo quản lạnh chỉ được chuyển đến kho lạnh.', 'Warehouses and their storage condition. Cold-chain products move only to cold stores.'],
    'wh.byProduct': ['Tồn theo sản phẩm', 'Stock by product'],
    'tx.sub': ['Sổ kho chỉ ghi thêm, không sửa, không xóa. Mọi thay đổi tồn kho đều bắt nguồn từ một giao dịch ở đây.', 'The ledger is append-only. Every stock change originates from a transaction recorded here.'],
    'soh.title': ['Tồn kho', 'Stock on hand'], 'soh.sub': ['Số tồn được tổng hợp từ các lô và đối chiếu với sổ giao dịch kho.', 'Balances are aggregated from lots and reconciled against the stock ledger.'],
    'soh.onHand': ['Tồn', 'On hand'], 'soh.quarantine': ['Biệt trữ', 'Quarantine'], 'soh.unusable': ['Phong tỏa / loại / hết hạn', 'Blocked, rejected or expired'], 'soh.reserved': ['Đã giữ chỗ', 'Reserved'], 'soh.available': ['Khả dụng', 'Available'],
    'soh.ledger': ['Theo sổ kho', 'Per ledger'], 'soh.reconciled': ['Khớp sổ', 'Reconciled'], 'soh.diff': ['Lệch {n}', 'Off by {n}'], 'soh.allOk': ['Tồn của mọi lô khớp với sổ giao dịch kho.', 'Every lot balance reconciles to the stock ledger.'],
    'soh.mismatch': ['{n} lô có số tồn không khớp sổ giao dịch kho', '{n} lots do not reconcile to the stock ledger'], 'soh.allWarehouses': ['Mọi kho', 'All warehouses'], 'soh.value': ['Giá trị tồn', 'Stock value'], 'soh.lots': ['Số lô', 'Lots'],
    'fefo.title': ['Hạn dùng và FEFO', 'Expiry and FEFO'], 'fefo.sub': ['Thứ tự xuất hàng: lô hết hạn trước xuất trước. Lô không khả dụng không có thứ tự xuất.', 'Picking order: first expired, first out. Lots that are not available have no picking rank.'],
    'fefo.expired': ['Đã hết hạn', 'Expired'], 'fefo.d30': ['Hết hạn trong 30 ngày', 'Expiring within 30 days'], 'fefo.d90': ['Hết hạn trong 90 ngày', 'Expiring within 90 days'], 'fefo.rank': ['Thứ tự xuất', 'Pick order'], 'fefo.allProducts': ['Mọi sản phẩm', 'All products'],
    'trf.sub': ['Chuyển kho gồm hai bước tách biệt: xuất khỏi kho đi và nhận tại kho đến. Hàng đang trên đường không thuộc kho nào.', 'A transfer has two separate steps: dispatch from the source and receipt at the destination. Goods in transit belong to neither warehouse.'],
    'trf.inTransit': ['Hàng đã rời kho đi và đang trên đường. Kho đến cần xác nhận nhận hàng.', 'The goods have left the source warehouse and are in transit. The destination must confirm receipt.'],
    'cnt.sub': ['Kiểm kê chu kỳ: ghi số đếm thực tế, xem chênh lệch, rồi đề xuất điều chỉnh để người có thẩm quyền phê duyệt.', 'Cycle counting: record what was counted, review the variance, then propose an adjustment for approval.'],
    'cnt.variance': ['Chênh lệch', 'Variance'], 'cnt.noVariance': ['Số đếm khớp với hệ thống.', 'The count matches the system.'], 'cnt.hasVariance': ['{n} lô có chênh lệch. Cần đề xuất điều chỉnh tồn kho.', '{n} lots show a variance. Propose a stock adjustment.'],
    'cnt.adjustment': ['Phiếu điều chỉnh đã đề xuất', 'Proposed adjustment'],
    'adj.sub': ['Điều chỉnh tồn kho phải có lý do và được người khác phê duyệt trước khi ghi sổ. Tồn kho không được âm.', 'A stock adjustment needs a reason and approval by a different person before it is posted. Stock can never go negative.'],
    'adj.pending': ['Chờ phê duyệt. Người đề xuất không được tự duyệt.', 'Waiting for approval. The requester cannot approve it.'], 'adj.value': ['Giá trị điều chỉnh', 'Adjustment value'], 'adj.after': ['Sau điều chỉnh', 'After adjustment'],
    'ctl.title': ['Sổ thuốc kiểm soát đặc biệt', 'Controlled-substance ledger'], 'ctl.sub': ['Mọi biến động của thuốc và nguyên liệu kiểm soát đặc biệt, kèm số dư lũy kế theo từng lô. Lượt truy cập được ghi nhật ký.', 'Every movement of restricted products and materials with a running balance per lot. Access to this page is audited.'],
    'ctl.reconcile': ['Đối chiếu thực tế', 'Reconcile'], 'ctl.physical': ['Số đếm thực tế', 'Physical count'], 'ctl.book': ['Số sổ sách', 'Book balance'], 'ctl.history': ['Các lần đối chiếu', 'Reconciliations'],
    'ctl.balanced': ['Đã đối chiếu: khớp', 'Reconciled: balanced'], 'ctl.discrepancy': ['Phát hiện chênh lệch. QA và bộ phận đăng ký thuốc đã được thông báo.', 'A discrepancy was found. QA and regulatory affairs were notified.'], 'ctl.movements': ['Biến động', 'Movements'], 'ctl.none': ['Chưa có sản phẩm kiểm soát đặc biệt trong kho.', 'No restricted products are in stock.'],
    'tab.movements': ['Biến động', 'Movements'], 'tab.genealogy': ['Truy xuất', 'Genealogy'], 'tab.reservations': ['Giữ chỗ', 'Reservations'], 'tab.whLots': ['Lô trong kho', 'Lots'], 'tab.whStock': ['Tồn theo sản phẩm', 'Stock by product'],
    'cmd.inventoryLot.block': ['Phong tỏa', 'Block'], 'cmd.inventoryLot.unblock': ['Gỡ phong tỏa', 'Unblock'], 'cmd.inventoryLot.scrap': ['Hủy bỏ / tiêu hủy', 'Scrap or destroy'], 'cmd.inventoryLot.transfer': ['Chuyển kho', 'Transfer'],
    'cmd.inventoryLot.disposition': ['Quyết định trạng thái', 'Disposition'], 'cmd.inventoryLot.expiry': ['Tự động hết hạn', 'Expired automatically'], 'cmd.inventoryLot.transferIn': ['Nhận chuyển kho', 'Received by transfer'],
    'cmd.disposition': ['Quyết định trạng thái', 'Disposition'], 'cmd.expiry': ['Tự động hết hạn', 'Expired automatically'],
    'cmd.stockTransfer.dispatch': ['Xuất kho đi', 'Dispatch'], 'cmd.stockTransfer.receive': ['Nhận tại kho đến', 'Receive at destination'], 'cmd.stockTransfer.returnToSource': ['Trả về kho đi', 'Return to source'], 'cmd.stockTransfer.cancel': ['Hủy phiếu', 'Cancel'],
    'cmd.stockCount.record': ['Nhập số đếm', 'Record count'], 'cmd.stockCount.submit': ['Chốt số đếm', 'Submit count'], 'cmd.stockCount.propose': ['Đề xuất điều chỉnh', 'Propose adjustment'], 'cmd.stockCount.close': ['Đóng kiểm kê', 'Close count'],
    'cmd.stockAdjustment.submit': ['Gửi duyệt', 'Submit for approval'], 'cmd.stockAdjustment.approve': ['Duyệt và ghi sổ', 'Approve and post'], 'cmd.stockAdjustment.reject': ['Từ chối', 'Reject'], 'cmd.stockAdjustment.cancel': ['Hủy phiếu', 'Cancel'],
    'f.reserved': ['Đã giữ chỗ', 'Reserved'], 'f.available': ['Khả dụng', 'Available'], 'f.shelfDays': ['Còn hạn', 'Days left'], 'f.supplierLot': ['Số lô nhà cung cấp', 'Supplier lot'], 'f.batchId': ['Lô sản xuất', 'Production batch'],
    'f.storage': ['Điều kiện bảo quản', 'Storage condition'], 'f.occurredAt': ['Thời điểm', 'When'], 'f.sourceType': ['Chứng từ gốc', 'Source document'], 'f.sourceId': ['Số chứng từ gốc', 'Source reference'], 'f.onHand': ['Tồn', 'On hand'],
    'f.fromWarehouseId': ['Kho đi', 'From warehouse'], 'f.toWarehouseId': ['Kho đến', 'To warehouse'], 'f.dispatchedAt': ['Xuất lúc', 'Dispatched at'], 'f.receivedAt': ['Nhận lúc', 'Received at'], 'f.receivedBy': ['Người nhận hàng', 'Received by'],
    'f.destLotId': ['Lô tại kho đến', 'Lot at destination'], 'f.systemQty': ['Số hệ thống', 'System quantity'], 'f.countedQty': ['Số đếm', 'Counted'], 'f.variance': ['Chênh lệch', 'Variance'], 'f.countedAt': ['Chốt lúc', 'Counted at'],
    'f.reasonCode': ['Nhóm lý do', 'Reason code'], 'f.reasonText': ['Diễn giải lý do', 'Reason details'], 'f.delta': ['Điều chỉnh (+/−)', 'Adjustment (+/−)'], 'f.stockCountId': ['Phiếu kiểm kê', 'Stock count'], 'f.adjustmentId': ['Phiếu điều chỉnh', 'Adjustment'],
    'f.lotCount': ['Số lô', 'Lots'], 'f.value': ['Giá trị', 'Value'],
    'st.RAW': ['Nguyên liệu', 'Raw material'], 'st.FINISHED': ['Thành phẩm', 'Finished good'], 'st.AMBIENT': ['Nhiệt độ thường', 'Ambient'], 'st.COOL': ['Mát 8–15 °C', 'Cool 8–15 °C'], 'st.COLD': ['Lạnh 2–8 °C', 'Cold 2–8 °C'], 'st.CONTROLLED': ['Khu kiểm soát ra vào', 'Controlled access'],
    'st.RECEIPT': ['Nhập kho', 'Receipt'], 'st.ISSUE_PRODUCTION': ['Cấp phát sản xuất', 'Issue to production'], 'st.OUTPUT_PRODUCTION': ['Nhập thành phẩm', 'Production output'], 'st.SHIPMENT': ['Xuất bán', 'Shipment'],
    'st.TRANSFER_OUT': ['Xuất chuyển kho', 'Transfer out'], 'st.TRANSFER_IN': ['Nhập chuyển kho', 'Transfer in'], 'st.ADJUSTMENT': ['Điều chỉnh', 'Adjustment'], 'st.RETURN_SUPPLIER': ['Trả nhà cung cấp', 'Return to supplier'],
    'st.RETURN_CUSTOMER': ['Khách trả hàng', 'Customer return'], 'st.SCRAP': ['Hủy bỏ', 'Scrap'], 'st.COUNT': ['Kiểm kê', 'Count'],
    'st.IN_TRANSIT': ['Đang trên đường', 'In transit'], 'st.COUNTED': ['Đã chốt số đếm', 'Counted'], 'st.COUNT_VARIANCE': ['Chênh lệch kiểm kê', 'Count variance'], 'st.DAMAGE': ['Hư hỏng, đổ vỡ', 'Damage'],
    'st.SAMPLING': ['Lấy mẫu', 'Sampling'], 'st.DATA_CORRECTION': ['Sửa sai số liệu', 'Data correction'], 'st.OTHER': ['Khác', 'Other'], 'st.BALANCED': ['Khớp', 'Balanced'], 'st.DISCREPANCY': ['Chênh lệch', 'Discrepancy'],
    'src.openingBalance': ['Số dư đầu kỳ', 'Opening balance'],
    'apr.type.STOCK_ADJUSTMENT': ['Điều chỉnh tồn kho', 'Stock adjustment'],
    'err.NOTHING_TO_SCRAP': ['Lô không còn tồn để hủy', 'The lot has no stock left to scrap'],
    'err.SAME_WAREHOUSE': ['Kho đi và kho đến phải khác nhau', 'The source and destination warehouses must differ'],
    'err.LOT_NOT_IN_WAREHOUSE': ['Lô {lot} không nằm ở kho đi', 'Lot {lot} is not in the source warehouse'],
    'err.TRANSFER_QTY': ['Số lượng chuyển của lô {lot} phải lớn hơn 0', 'The transfer quantity of lot {lot} must be above 0'],
    'err.COLD_CHAIN_REQUIRED': ['{product} phải bảo quản lạnh; {warehouse} không phải kho lạnh', '{product} is a cold-chain product; {warehouse} is not a cold store'],
    'err.COUNT_INCOMPLETE': ['Còn {n} lô chưa nhập số đếm', '{n} lots have not been counted yet'],
    'err.COUNT_HAS_VARIANCE': ['Phiếu kiểm kê còn chênh lệch chưa xử lý; cần đề xuất điều chỉnh', 'The count still has an unresolved variance; propose an adjustment'],
    'err.ADJUSTMENT_OPEN': ['Phiếu điều chỉnh {no} chưa được xử lý xong', 'Adjustment {no} has not been settled yet'],
    'err.ADJUSTMENT_QTY': ['Mỗi dòng điều chỉnh phải có số lượng khác 0', 'Every adjustment line needs a quantity other than 0'],
    'ntf.adjustmentPosted': ['Phiếu điều chỉnh {no} đã được duyệt và ghi sổ', 'Adjustment {no} was approved and posted'],
    'ntf.controlledDiscrepancy': ['Đối chiếu thuốc kiểm soát đặc biệt phát hiện chênh lệch ({n} lô)', 'Controlled-substance reconciliation found a discrepancy ({n} lots)'],
    'ntf.transferDispatched': ['Phiếu chuyển kho {no} đang trên đường đến {warehouse}', 'Transfer {no} is on its way to {warehouse}'],
  });
  UI.setKind('COUNTED', 'warn'); UI.setKind('BALANCED', 'good'); UI.setKind('DISCREPANCY', 'bad');
  P.roles.grant('WAREHOUSE_OPERATOR', ['inventory.adjust']);
  P.roles.grant('FINANCE_CONTROLLER', ['inventory.approve_adjustment']);

  const C = (k, render, align) => ({ key: k, label: () => P.t(k), render, align });
  const inv = P.svc.inv;
  const product = (id) => P.get('products', id) || {};
  const lotOf = (id) => P.get('inventoryLots', id) || {};
  const r3 = (n) => Math.round((Number(n) || 0) * 1000) / 1000;
  const qtyText = (n, uom) => P.fmt.num(n, 3) + (uom ? ' ' + uom : '');
  const byExpiry = (a, b) => P.collate(a.expiryDate || '9999', b.expiryDate || '9999');
  const daysLeft = (l) => (l.expiryDate ? P.daysBetween(P.today(), l.expiryDate) : null);
  const reservedOf = (lotId) => P.sum(P.where('inventoryReservations', (r) => r.lotId === lotId && r.status === 'ACTIVE'), 'qty');
  const lotText = (l) => l.lotNo + ' — ' + P.labelOf('products', l.productId) + ' (' + qtyText(l.qty, l.uom) + ', ' + P.ts(l.status) + ')';
  const lotLink = (id) => { const l = P.get('inventoryLots', id); return l ? UI.link(l.lotNo, P.href('inventoryLot', l.id)) : ''; };
  const lotRowClass = (l) => { const d = daysLeft(l); return l.status === 'EXPIRED' || (d != null && d < 0) ? 'row-bad' : d != null && d <= 90 ? 'row-warn' : ''; };
  const daysCell = (l) => { const d = daysLeft(l); return d == null ? '' : d < 0 ? UI.badge('EXPIRED') : d <= 90 ? UI.badge('EXPIRING', P.t('c.days', { n: d })) : P.t('c.days', { n: d }); };
  const srcLabel = (t) => (!t ? '' : P.i18n.has('ent.' + t) ? P.t('ent.' + t) : P.i18n.has('src.' + t) ? P.t('src.' + t) : t);
  const srcLink = (t) => (P.entities[t.sourceType] && t.sourceId ? P.linkTo(t.sourceType, t.sourceId) || '' : '');
  const txLines = () => P.all('stockTransactions').flatMap((t) => t.lines.map((l) => Object.assign({ tx: t }, l)));
  const ledgerByLot = () => txLines().reduce((m, l) => { m[l.lotId] = r3((m[l.lotId] || 0) + l.qty); return m; }, {});
  P.erp.ledgerQty = (lotId) => ledgerByLot()[lotId] || 0;

  // ---- lots ---------------------------------------------------------------
  const movementTable = (lines, key, withLot) => {
    const sorted = lines.slice().sort((a, b) => P.collate(a.tx.occurredAt, b.tx.occurredAt));
    const balance = {};
    for (const l of sorted) { balance[l.lotId] = r3((balance[l.lotId] || 0) + l.qty); l.running = balance[l.lotId]; }
    return UI.table({ key, search: false, pageSize: 25, rows: sorted.reverse(), cols: [
      C('f.occurredAt', (l) => P.fmt.datetime(l.tx.occurredAt)), C('f.no', (l) => UI.link(l.tx.no, P.href('stockTransaction', l.tx.id))), C('f.type', (l) => UI.badge(l.tx.type)),
      withLot ? C('f.lotNo', (l) => lotLink(l.lotId)) : null, C('f.sourceType', (l) => [srcLabel(l.tx.sourceType), ' ', srcLink(l.tx)]), C('f.performedBy', (l) => P.userName(l.tx.createdBy)),
      C('f.qty', (l) => (l.qty > 0 ? '+' : '') + qtyText(l.qty, l.uom), 'right'), C('lot.balance', (l) => qtyText(l.running), 'right'),
    ] });
  };
  function genealogy(lot) {
    const batch = P.get('productionBatches', lot.batchId), receipt = P.get('goodsReceipts', lot.goodsReceiptId);
    const used = P.where('productionBatches', (b) => (b.consumptions || []).some((c) => c.materialLotId === lot.id));
    const shipped = P.can('delivery.read') ? P.where('deliveries', (d) => P.canSeeDealer(d.dealerAccountId)).flatMap((d) => d.lines.filter((l) => l.lotId === lot.id).map((l) => ({ id: d.id + l.lotId, no: d.no, dealerAccountId: d.dealerAccountId, date: d.shippedAt, qty: l.qty }))) : [];
    const children = P.where('inventoryLots', (l) => l.parentLotId === lot.id);
    const usedQty = (b) => P.sum(b.consumptions.filter((c) => c.materialLotId === lot.id), 'qty');
    return [
      UI.section(P.t('lot.origin'), UI.kv([
        lot.supplierId ? [P.tf('supplierId'), P.linkTo('supplier', lot.supplierId) || P.labelOf('suppliers', lot.supplierId)] : null, lot.supplierLot ? [P.tf('supplierLot'), lot.supplierLot] : null,
        receipt ? [P.t('ent.goodsReceipt'), P.linkTo('goodsReceipt', receipt.id) || receipt.no] : null,
        batch ? [P.t('lot.batch'), P.linkTo('productionBatch', batch.id, batch.batchNo) || batch.batchNo] : null,
        lot.parentLotId ? [P.t('lot.parent'), [lotLink(lot.parentLotId), ' · ', P.labelOf('warehouses', lotOf(lot.parentLotId).warehouseId)]] : null,
        [P.tf('mfgDate'), P.fmt.date(lot.mfgDate)], [P.tf('expiryDate'), P.fmt.date(lot.expiryDate)],
      ])),
      batch && (batch.consumptions || []).length ? UI.section(P.tf('lines'), UI.table({ key: 'gen-in:' + lot.id, search: false, rows: batch.consumptions, cols: [C('f.lotNo', (c) => lotLink(c.materialLotId)), C('f.productId', (c) => P.labelOf('products', c.productId)), C('f.supplierId', (c) => P.labelOf('suppliers', lotOf(c.materialLotId).supplierId)), C('f.qty', (c) => qtyText(c.qty, lotOf(c.materialLotId).uom), 'right')] })) : null,
      used.length ? UI.section(P.t('lot.usedIn'), UI.table({ key: 'gen-out:' + lot.id, search: false, rows: used, cols: [C('f.batchNo', (b) => P.linkTo('productionBatch', b.id, b.batchNo) || b.batchNo), C('f.productId', (b) => P.labelOf('products', b.productId)), C('f.status', (b) => UI.badge(b.status)), C('f.qty', (b) => qtyText(usedQty(b), lot.uom), 'right'), C('f.lotNo', (b) => lotLink(b.lotId))] })) : null,
      shipped.length ? UI.section(P.t('lot.shipped'), UI.table({ key: 'gen-ship:' + lot.id, search: false, rows: shipped, cols: [C('f.no', (s) => s.no), C('f.dealerAccountId', (s) => P.linkTo('dealerAccount', s.dealerAccountId) || P.labelOf('dealerAccounts', s.dealerAccountId)), C('f.date', (s) => P.fmt.date(s.date)), C('f.qty', (s) => qtyText(s.qty, lot.uom), 'right')] })) : null,
      children.length ? UI.section(P.t('lot.children'), UI.table({ key: 'gen-kids:' + lot.id, search: false, rows: children, cols: [C('f.lotNo', (l) => lotLink(l.id)), C('f.warehouseId', (l) => P.labelOf('warehouses', l.warehouseId)), C('f.status', (l) => UI.badge(l.status)), C('f.qty', (l) => qtyText(l.qty, l.uom), 'right')] })) : null,
    ];
  }
  const lotColsFor = (names) => P.cols('inventoryLot', names);
  P.entity({
    key: 'inventoryLot', collection: 'inventoryLots', path: 'lots', nav: { section: 'supply', order: 11 }, subtitle: 'lot.sub', create: false, edit: false,
    perm: { read: 'inventory.read' }, title: (r) => r.lotNo, sub: (r) => P.labelOf('products', r.productId) + '  ' + P.labelOf('warehouses', r.warehouseId), statusField: 'status',
    rowClass: lotRowClass,
    columns: ['lotNo', 'productId', 'warehouseId', 'status', 'expiryDate', 'shelfDays', 'qty', 'reserved', 'available'],
    fields: [
      { name: 'lotNo' }, { name: 'productId', type: 'ref', collection: 'products' }, { name: 'warehouseId', type: 'ref', collection: 'warehouses' }, { name: 'status', type: 'select' },
      { name: 'qty', label: () => P.t('f.onHand'), type: 'number', render: (l) => qtyText(l.qty, l.uom) }, { name: 'reserved', type: 'number', render: (l) => qtyText(reservedOf(l.id)) }, { name: 'available', type: 'number', render: (l) => qtyText(inv.lotAvailable(l)) },
      { name: 'mfgDate', type: 'date' }, { name: 'expiryDate', type: 'date' }, { name: 'shelfDays', render: daysCell }, { name: 'unitCost', type: 'money' },
      { name: 'supplierId', type: 'ref', collection: 'suppliers' }, { name: 'supplierLot' },
    ],
    banner: (r) => [
      r.status !== 'RELEASED' ? UI.note(P.t('lot.notUsable', { status: P.ts(r.status) }), r.status === 'QUARANTINE' ? 'warn' : 'bad') : null,
      r.status === 'RELEASED' && daysLeft(r) != null && daysLeft(r) <= 90 ? UI.note(P.t('lot.expiring', { n: daysLeft(r) }), 'warn') : null,
    ],
    extraKv: (r) => [[P.t('lot.ledger'), qtyText(P.erp.ledgerQty(r.id), r.uom)], [P.tf('value'), P.fmt.money(r.qty * (r.unitCost || 0))]],
    commands: [
      { name: 'block', from: ['RELEASED', 'QUARANTINE'], perm: 'inventory.adjust', reason: true, danger: true, run: (r, i) => { r.blockedFrom = r.status; r.blockedBy = P.session.userId; inv.setLotStatus(r.id, 'BLOCKED', i.reason); } },
      { name: 'unblock', from: ['BLOCKED'], perm: 'inventory.adjust', reason: true, run: (r, i) => { const back = r.blockedFrom === 'RELEASED' && !(r.expiryDate < P.today()) ? 'RELEASED' : 'QUARANTINE'; r.blockedFrom = null; inv.setLotStatus(r.id, back, i.reason); } },
      { name: 'transfer', perm: 'inventory.transfer', show: (r) => r.qty > 0,
        form: (r) => [{ name: 'toWarehouseId', type: 'ref', collection: 'warehouses', required: true, filter: (w) => w.id !== r.warehouseId }, { name: 'qty', type: 'number', required: true, min: 0 }, { name: 'note' }],
        values: (r) => ({ qty: inv.lotAvailable(r) || r.qty }),
        run: (r, i) => { const t = P.erp.createTransfer({ fromWarehouseId: r.warehouseId, toWarehouseId: i.toWarehouseId, note: i.note, lines: [{ lotId: r.id, qty: i.qty }] }); P.erp.dispatchTransfer(t); } },
      { name: 'scrap', from: ['REJECTED', 'EXPIRED'], perm: 'inventory.scrap', reason: true, danger: true, esign: 'performed', guard: (r) => { if (!(r.qty > 0)) P.fail('NOTHING_TO_SCRAP'); },
        run: (r, i) => { inv.post({ type: 'SCRAP', warehouseId: r.warehouseId, sourceType: 'inventoryLot', sourceId: r.id, note: i.reason, lines: [{ lotId: r.id, qty: -r.qty }] }); r.scrappedAt = P.now(); r.scrapReason = i.reason; } },
    ],
    tabs: [
      { key: 'movements', count: (r) => txLines().filter((l) => l.lotId === r.id).length, render: (r) => UI.section(null, movementTable(txLines().filter((l) => l.lotId === r.id), 'lotmv:' + r.id)) },
      { key: 'genealogy', render: genealogy },
      { key: 'reservations', count: (r) => P.where('inventoryReservations', (x) => x.lotId === r.id && x.status === 'ACTIVE').length, render: (r) => UI.section(null, UI.table({ key: 'lotres:' + r.id, search: false, rows: P.where('inventoryReservations', (x) => x.lotId === r.id), cols: [C('f.sourceType', (x) => [srcLabel(x.sourceType), ' ', srcLink(x)]), C('f.qty', (x) => qtyText(x.qty), 'right'), C('f.status', (x) => UI.badge(x.status)), C('f.createdAt', (x) => P.fmt.datetime(x.createdAt))] })) },
    ],
  });

  // ---- warehouses ---------------------------------------------------------
  const stockRows = (lots) => Object.values(P.groupBy(lots, (l) => l.productId + '|' + l.warehouseId)).map((group) => {
    const usable = group.filter((l) => l.status === 'RELEASED' || l.status === 'QUARANTINE');
    return { id: group[0].productId + '|' + group[0].warehouseId, productId: group[0].productId, warehouseId: group[0].warehouseId, uom: group[0].uom, lots: group.length, onHand: r3(P.sum(group, 'qty')),
      quarantine: r3(P.sum(group.filter((l) => l.status === 'QUARANTINE'), 'qty')), unusable: r3(P.sum(group, 'qty') - P.sum(usable, 'qty')), reserved: r3(P.sum(group, (l) => reservedOf(l.id))), available: r3(P.sum(group, inv.lotAvailable)), value: P.sum(group, (l) => l.qty * (l.unitCost || 0)) };
  });
  const stockCols = (ledger) => [
    C('f.productId', (r) => P.linkTo('product', r.productId) || P.labelOf('products', r.productId)), C('f.warehouseId', (r) => P.labelOf('warehouses', r.warehouseId)), C('f.lotCount', (r) => r.lots, 'right'),
    C('soh.onHand', (r) => qtyText(r.onHand, r.uom), 'right'), C('soh.quarantine', (r) => (r.quarantine ? qtyText(r.quarantine) : ''), 'right'), C('soh.unusable', (r) => (r.unusable ? qtyText(r.unusable) : ''), 'right'),
    C('soh.reserved', (r) => (r.reserved ? qtyText(r.reserved) : ''), 'right'), C('soh.available', (r) => qtyText(r.available), 'right'),
    ledger ? C('soh.ledger', (r) => qtyText(ledger(r)), 'right') : null, ledger ? C('soh.reconciled', (r) => (ledger(r) === r.onHand ? UI.badge('YES', P.t('c.yes'), 'good') : UI.badge('NO', P.t('soh.diff', { n: P.fmt.num(r3(r.onHand - ledger(r)), 3) }), 'bad'))) : null,
  ];
  P.entity({
    key: 'warehouse', collection: 'warehouses', path: 'warehouses', nav: { section: 'supply', order: 13 }, subtitle: 'wh.sub',
    perm: { read: 'inventory.read', create: 'inventory.manage', update: 'inventory.manage' }, sub: (r) => r.code + '  ' + P.ts(r.storage),
    columns: ['code', 'name', 'type', 'storage', 'legalEntityId', { key: 'lotCount', label: () => P.tf('lotCount'), align: 'right', value: (r) => P.where('inventoryLots', (l) => l.warehouseId === r.id && l.qty > 0).length }],
    fields: [
      { name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'type', type: 'select', options: ['RAW', 'FINISHED'], required: true },
      { name: 'storage', type: 'select', options: ['AMBIENT', 'COOL', 'COLD', 'CONTROLLED'], required: true, default: 'AMBIENT', badge: true }, { name: 'legalEntityId', type: 'ref', collection: 'legalEntities' },
    ],
    extraKv: (r) => [[P.t('soh.value'), P.fmt.money(P.sum(P.where('inventoryLots', (l) => l.warehouseId === r.id), (l) => l.qty * (l.unitCost || 0)))]],
    tabs: [
      { key: 'whLots', count: (r) => P.where('inventoryLots', (l) => l.warehouseId === r.id && l.qty > 0).length, render: (r) => UI.section(null, P.rel('inventoryLot', P.where('inventoryLots', (l) => l.warehouseId === r.id && l.qty > 0).sort(byExpiry), ['lotNo', 'productId', 'status', 'expiryDate', 'shelfDays', 'qty', 'available'], { rowClass: lotRowClass })) },
      { key: 'whStock', render: (r) => UI.section(null, UI.table({ key: 'whs:' + r.id, rows: stockRows(P.where('inventoryLots', (l) => l.warehouseId === r.id && l.qty > 0)), cols: stockCols() })) },
    ],
  });

  // ---- ledger and stock on hand -------------------------------------------
  P.entity({
    key: 'stockTransaction', collection: 'stockTransactions', path: 'stock-transactions', nav: { section: 'supply', order: 14 }, subtitle: 'tx.sub', create: false, edit: false,
    perm: { read: 'inventory.read' }, title: (r) => r.no, sub: (r) => P.ts(r.type),
    columns: ['no', 'occurredAt', 'type', 'warehouseId', 'sourceType', 'sourceId', 'createdBy'],
    fields: [
      { name: 'no' }, { name: 'occurredAt', type: 'datetime' }, { name: 'type', type: 'select', badge: true }, { name: 'warehouseId', type: 'ref', collection: 'warehouses' },
      { name: 'sourceType', render: (r) => srcLabel(r.sourceType) }, { name: 'sourceId', render: srcLink }, { name: 'note' }, { name: 'createdBy', type: 'user' }, { name: 'status', type: 'select', badge: true },
      { name: 'lines', type: 'lines', fields: [{ name: 'productId', type: 'ref', collection: 'products' }, { name: 'lotId', render: (l) => lotLink(l.lotId) }, { name: 'qty', type: 'number' }, { name: 'uom' }, { name: 'unitCost', type: 'money' }] },
    ],
  });
  const whPicker = (st, field, all) => h('select', { class: 'inp menu', onchange: (e) => { st[field] = e.target.value; P.render(); } }, h('option', { value: '' }, all), P.all('warehouses').map((w) => h('option', { value: w.id, selected: w.id === st[field] }, P.L(w.name))));
  function stockPage() {
    const st = P.vs('soh', { warehouseId: '' });
    const lots = P.where('inventoryLots', (l) => !st.warehouseId || l.warehouseId === st.warehouseId), ledger = ledgerByLot();
    const off = lots.filter((l) => r3(l.qty) !== (ledger[l.id] || 0));
    const rows = stockRows(lots.filter((l) => l.qty > 0 || ledger[l.id]));
    const ledgerOf = (r) => r3(P.sum(lots.filter((l) => l.productId === r.productId && l.warehouseId === r.warehouseId), (l) => ledger[l.id] || 0));
    return UI.page({ title: P.t('soh.title'), subtitle: P.t('soh.sub'), actions: [whPicker(st, 'warehouseId', P.t('soh.allWarehouses'))], body: [
      UI.stats(UI.stat(P.t('soh.value'), P.fmt.compact(P.sum(rows, 'value'))), UI.stat(P.t('soh.lots'), P.sum(rows, 'lots')), UI.stat(P.t('soh.quarantine'), rows.filter((r) => r.quarantine).length, null, 'warn'), UI.stat(P.t('soh.unusable'), rows.filter((r) => r.unusable).length, null, 'bad'), UI.stat(P.t('soh.reconciled'), off.length ? P.t('c.no') : P.t('c.yes'), null, off.length ? 'bad' : 'good')),
      UI.note(off.length ? P.t('soh.mismatch', { n: off.length }) : P.t('soh.allOk'), off.length ? 'bad' : 'good'),
      UI.section(null, UI.table({ key: 'soh', pageSize: 20, rows, cols: stockCols(ledgerOf), rowClass: (r) => (ledgerOf(r) !== r.onHand ? 'row-bad' : '') })),
      off.length ? UI.section(P.t('soh.mismatch', { n: off.length }), UI.table({ key: 'soh-off', search: false, rows: off, cols: [C('f.lotNo', (l) => lotLink(l.id)), C('f.productId', (l) => P.labelOf('products', l.productId)), C('soh.onHand', (l) => qtyText(l.qty, l.uom), 'right'), C('soh.ledger', (l) => qtyText(ledger[l.id] || 0), 'right')] })) : null,
    ] });
  }
  P.page({ path: 'stock', perm: 'inventory.read', render: stockPage, nav: { section: 'supply', order: 10, label: 'soh.title' } });

  function expiryPage() {
    const st = P.vs('fefo', { productId: '' });
    const stocked = P.where('inventoryLots', (l) => l.qty > 0);
    const goods = [...new Set(stocked.map((l) => l.productId))].map((id) => P.get('products', id)).filter(Boolean);
    const lots = stocked.filter((l) => !st.productId || l.productId === st.productId).sort(byExpiry);
    const seen = {};
    const rank = Object.fromEntries(lots.filter((l) => inv.lotAvailable(l) > 0).map((l) => [l.id, (seen[l.productId] = (seen[l.productId] || 0) + 1)]));
    const within = (n) => lots.filter((l) => daysLeft(l) != null && daysLeft(l) >= 0 && daysLeft(l) <= n).length;
    const picker = h('select', { class: 'inp menu', onchange: (e) => { st.productId = e.target.value; P.render(); } }, h('option', { value: '' }, P.t('fefo.allProducts')), goods.map((p) => h('option', { value: p.id, selected: p.id === st.productId }, p.code + ' — ' + P.L(p.name))));
    return UI.page({ title: P.t('fefo.title'), subtitle: P.t('fefo.sub'), actions: [picker], body: [
      UI.stats(UI.stat(P.t('fefo.expired'), lots.filter((l) => daysLeft(l) != null && daysLeft(l) < 0).length, null, 'bad'), UI.stat(P.t('fefo.d30'), within(30), null, 'warn'), UI.stat(P.t('fefo.d90'), within(90), null, 'warn'), UI.stat(P.t('soh.lots'), lots.length)),
      UI.section(null, UI.table({ key: 'fefo', pageSize: 25, rows: lots, rowClass: lotRowClass, onRow: (l) => P.go(P.href('inventoryLot', l.id)), cols: [C('fefo.rank', (l) => rank[l.id] || '—', 'right')].concat(lotColsFor(['lotNo', 'productId', 'warehouseId', 'status', 'expiryDate', 'shelfDays', 'qty', 'available'])) })),
    ] });
  }
  P.page({ path: 'expiry', perm: 'inventory.read', render: expiryPage, nav: { section: 'supply', order: 12, label: 'fefo.title' } });

  // ---- transfers ----------------------------------------------------------
  function checkTransferLine(v, l) {
    const lot = P.get('inventoryLots', l.lotId);
    if (!lot) P.fail('NOT_FOUND');
    if (lot.warehouseId !== v.fromWarehouseId) P.fail('LOT_NOT_IN_WAREHOUSE', { lot: lot.lotNo });
    if (!(Number(l.qty) > 0)) P.fail('TRANSFER_QTY', { lot: lot.lotNo });
    const to = P.get('warehouses', v.toWarehouseId) || {};
    if (product(lot.productId).storage === 'COLD' && to.storage !== 'COLD') P.fail('COLD_CHAIN_REQUIRED', { product: P.labelOf('products', lot.productId), warehouse: P.L(to.name) });
    return lot;
  }
  function checkTransfer(v) {
    if (!v.toWarehouseId || v.fromWarehouseId === v.toWarehouseId) P.fail('SAME_WAREHOUSE');
    if (!(v.lines || []).length) P.fail('NO_LINES');
    for (const l of v.lines) checkTransferLine(v, l);
  }
  function checkDispatchLine(t, l) {
    const lot = checkTransferLine(t, l);
    inv.checkLine('TRANSFER_OUT', { lotId: l.lotId, qty: -l.qty });
    const free = r3(lot.qty - reservedOf(lot.id));
    if (l.qty > free) P.fail('INSUFFICIENT_STOCK', { lot: lot.lotNo, onHand: P.fmt.num(free), requested: P.fmt.num(l.qty) });
  }
  P.erp.createTransfer = (v) => {
    P.requireCan('inventory.transfer');
    checkTransfer(v);
    const row = P.insert('stockTransfers', { no: P.nextNo('CK'), fromWarehouseId: v.fromWarehouseId, toWarehouseId: v.toWarehouseId, note: v.note || null, status: 'DRAFT', lines: v.lines.map((l) => ({ lotId: l.lotId, qty: Number(l.qty) })), statusHistory: [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create' }] });
    P.audit('STOCKTRANSFER.CREATE', 'stockTransfer', row.id);
    return row;
  };
  function dispatch(t) {
    for (const l of t.lines) checkDispatchLine(t, l);
    inv.post({ type: 'TRANSFER_OUT', warehouseId: t.fromWarehouseId, sourceType: 'stockTransfer', sourceId: t.id, note: t.no, key: 'trf-out-' + t.id, lines: t.lines.map((l) => ({ lotId: l.lotId, qty: -l.qty })) });
    t.dispatchedAt = P.now(); t.dispatchedBy = P.session.userId;
    P.notify({ role: 'WAREHOUSE_MANAGER', key: 'ntf.transferDispatched', params: { no: t.no, warehouse: P.labelOf('warehouses', t.toWarehouseId) }, link: P.href('stockTransfer', t.id) });
  }
  P.erp.dispatchTransfer = (t) => { P.requireCan('inventory.transfer'); dispatch(t); P.setStatus('stockTransfers', t.id, 'IN_TRANSIT', 'dispatch'); return t; };
  // lot identity, dates and quality status travel with the goods
  function arrivalLot(t, l) {
    const src = lotOf(l.lotId);
    const same = P.find('inventoryLots', (x) => x.warehouseId === t.toWarehouseId && x.productId === src.productId && x.lotNo === src.lotNo && x.status === src.status);
    if (same) return same;
    return inv.createLot({ lotNo: src.lotNo, productId: src.productId, warehouseId: t.toWarehouseId, uom: src.uom, mfgDate: src.mfgDate, expiryDate: src.expiryDate, unitCost: src.unitCost, supplierId: src.supplierId || null, supplierLot: src.supplierLot || null, batchId: src.batchId || null, parentLotId: src.id,
      status: src.status, statusHistory: [{ status: src.status, at: P.now(), by: P.session.userId, cmd: 'transferIn', reason: t.no }] });
  }
  function receiveTransfer(t) {
    for (const l of t.lines) l.destLotId = arrivalLot(t, l).id;
    inv.post({ type: 'TRANSFER_IN', warehouseId: t.toWarehouseId, sourceType: 'stockTransfer', sourceId: t.id, note: t.no, key: 'trf-in-' + t.id, lines: t.lines.map((l) => ({ lotId: l.destLotId, qty: l.qty })) });
    t.receivedAt = P.now(); t.receivedBy = P.session.userId;
  }
  P.entity({
    key: 'stockTransfer', collection: 'stockTransfers', path: 'transfers', nav: { section: 'supply', order: 15 }, subtitle: 'trf.sub', number: { field: 'no', prefix: 'CK' },
    perm: { read: 'inventory.read', create: 'inventory.transfer', update: 'inventory.transfer' },
    title: (r) => r.no, sub: (r) => P.labelOf('warehouses', r.fromWarehouseId) + ' → ' + P.labelOf('warehouses', r.toWarehouseId), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'IN_TRANSIT', 'RECEIVED'], editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'fromWarehouseId', 'toWarehouseId', 'createdBy', 'dispatchedAt', 'receivedAt', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'fromWarehouseId', type: 'ref', collection: 'warehouses', required: true }, { name: 'toWarehouseId', type: 'ref', collection: 'warehouses', required: true, filter: (w, v) => w.id !== v.fromWarehouseId }, { name: 'note' },
      { name: 'lines', type: 'lines', required: true, fields: [
        { name: 'lotId', type: 'ref', collection: 'inventoryLots', required: true, filter: (l, v) => l.warehouseId === v.fromWarehouseId && l.qty > 0, optionLabel: lotText, render: (l) => lotLink(l.lotId) },
        { name: 'productId', type: 'computed', value: (l) => P.labelOf('products', lotOf(l.lotId).productId) }, { name: 'qty', type: 'number', required: true, min: 0 },
        { name: 'destLotId', type: 'computed', value: (l) => (l.destLotId ? lotLink(l.destLotId) : '') },
      ] },
      { name: 'createdBy', type: 'user', auto: true }, { name: 'dispatchedAt', type: 'datetime', auto: true }, { name: 'receivedAt', type: 'datetime', auto: true }, { name: 'receivedBy', type: 'user', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: checkTransfer, beforeUpdate: checkTransfer,
    banner: (r) => (r.status === 'IN_TRANSIT' ? UI.note(P.t('trf.inTransit'), 'warn') : null),
    commands: [
      { name: 'dispatch', from: ['DRAFT'], to: 'IN_TRANSIT', perm: 'inventory.transfer', primary: true, confirm: true, run: dispatch },
      { name: 'receive', from: ['IN_TRANSIT'], to: 'RECEIVED', perm: 'inventory.receive', primary: true, confirm: true, run: receiveTransfer },
      { name: 'returnToSource', from: ['IN_TRANSIT'], to: 'CANCELLED', perm: 'inventory.transfer', reason: true, danger: true, run: (r) => { inv.post({ type: 'TRANSFER_IN', warehouseId: r.fromWarehouseId, sourceType: 'stockTransfer', sourceId: r.id, note: r.no, key: 'trf-back-' + r.id, lines: r.lines.map((l) => ({ lotId: l.lotId, qty: l.qty })) }); } },
      { name: 'cancel', from: ['DRAFT'], to: 'CANCELLED', perm: 'inventory.transfer', reason: true, danger: true },
    ],
  });

  // ---- adjustments --------------------------------------------------------
  const adjValue = (r) => P.sum(r.lines || [], (l) => l.qty * (lotOf(l.lotId).unitCost || 0));
  function checkAdjustment(r) {
    if (!(r.lines || []).length) P.fail('NO_LINES');
    if (r.lines.some((l) => !Number(l.qty))) P.fail('ADJUSTMENT_QTY');
    for (const l of r.lines) inv.checkLine('ADJUSTMENT', l);
  }
  function settleCount(adj, status) {
    const count = P.get('stockCounts', adj.stockCountId);
    if (count && count.status === 'RECONCILING' && status === 'POSTED') P.setStatus('stockCounts', count.id, 'CLOSED', 'close');
  }
  function postAdjustment(r) {
    P.sod(r, ['createdBy']);
    inv.post({ type: 'ADJUSTMENT', sourceType: 'stockAdjustment', sourceId: r.id, note: P.ts(r.reasonCode) + ': ' + r.reasonText, key: 'adj-' + r.id, lines: r.lines.map((l) => ({ lotId: l.lotId, qty: Number(l.qty) })) });
    r.approvedBy = P.session.userId; r.postedAt = P.now();
    P.setStatus('stockAdjustments', r.id, 'POSTED', 'approve');
    settleCount(r, 'POSTED');
    P.notify({ to: r.createdBy, key: 'ntf.adjustmentPosted', params: { no: r.no }, link: P.href('stockAdjustment', r.id) });
  }
  const rejectAdjustment = (r, reason) => { if (r.status === 'PENDING_APPROVAL') P.setStatus('stockAdjustments', r.id, 'REJECTED', 'reject', reason); };
  P.svc.approval.handle('STOCK_ADJUSTMENT', { approved: (req) => postAdjustment(P.get('stockAdjustments', req.entityId)), rejected: (req) => rejectAdjustment(P.get('stockAdjustments', req.entityId), req.decisionReason) });
  P.erp.createAdjustment = (v) => {
    P.requireCan('inventory.adjust');
    const row = P.insert('stockAdjustments', { no: P.nextNo('DC'), reasonCode: v.reasonCode, reasonText: v.reasonText, stockCountId: v.stockCountId || null, status: 'DRAFT', lines: v.lines.map((l) => ({ lotId: l.lotId, qty: Number(l.qty) })), statusHistory: [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create' }] });
    P.audit('STOCKADJUSTMENT.CREATE', 'stockAdjustment', row.id);
    return row;
  };
  const requestAdjustment = (r) => P.svc.approval.request({ type: 'STOCK_ADJUSTMENT', entityKey: 'stockAdjustment', entityId: r.id, title: r.no + ' — ' + P.ts(r.reasonCode), amount: Math.round(adjValue(r)), note: r.reasonText, perm: 'inventory.approve_adjustment' });
  P.erp.submitAdjustment = (r) => { P.requireCan('inventory.adjust'); checkAdjustment(r); requestAdjustment(r); P.setStatus('stockAdjustments', r.id, 'PENDING_APPROVAL', 'submit'); return r; };
  P.entity({
    key: 'stockAdjustment', collection: 'stockAdjustments', path: 'stock-adjustments', nav: { section: 'supply', order: 17 }, subtitle: 'adj.sub', number: { field: 'no', prefix: 'DC' },
    perm: { read: 'inventory.read', create: 'inventory.adjust', update: 'inventory.adjust' },
    title: (r) => r.no, sub: (r) => P.ts(r.reasonCode), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'PENDING_APPROVAL', 'POSTED'], editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'reasonCode', 'reasonText', 'createdBy', 'approvedBy', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'reasonCode', type: 'select', options: ['COUNT_VARIANCE', 'DAMAGE', 'SAMPLING', 'DATA_CORRECTION', 'OTHER'], required: true }, { name: 'reasonText', type: 'textarea', required: true },
      { name: 'lines', type: 'lines', required: true, fields: [
        { name: 'lotId', type: 'ref', collection: 'inventoryLots', required: true, optionLabel: lotText, render: (l) => lotLink(l.lotId) }, { name: 'productId', type: 'computed', value: (l) => P.labelOf('products', lotOf(l.lotId).productId) },
        { name: 'onHand', type: 'computed', value: (l) => (l.lotId ? qtyText(lotOf(l.lotId).qty, lotOf(l.lotId).uom) : '') }, { name: 'qty', label: () => P.t('f.delta'), type: 'number', required: true },
        { name: 'after', label: () => P.t('adj.after'), type: 'computed', value: (l, row) => (l.lotId && row.status !== 'POSTED' ? qtyText(r3((lotOf(l.lotId).qty || 0) + (Number(l.qty) || 0))) : '') },
      ] },
      { name: 'stockCountId', type: 'ref', collection: 'stockCounts', auto: true }, { name: 'createdBy', label: () => P.tf('requestedBy'), type: 'user', auto: true }, { name: 'approvedBy', type: 'user', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    banner: (r) => (r.status === 'PENDING_APPROVAL' ? UI.note(P.t('adj.pending'), 'warn') : null),
    extraKv: (r) => [[P.t('adj.value'), P.fmt.money(Math.round(adjValue(r)))]],
    commands: [
      { name: 'submit', from: ['DRAFT'], to: 'PENDING_APPROVAL', perm: 'inventory.adjust', primary: true, guard: checkAdjustment, run: requestAdjustment },
      { name: 'approve', from: ['PENDING_APPROVAL'], perm: 'inventory.approve_adjustment', sod: ['createdBy'], primary: true, confirm: true, guard: checkAdjustment,
        run: (r) => { const req = P.svc.approval.pendingFor(r.id); if (req) P.svc.approval.decide(req.id, 'APPROVED'); else postAdjustment(r); } },
      { name: 'reject', from: ['PENDING_APPROVAL'], perm: 'inventory.approve_adjustment', sod: ['createdBy'], reason: true, danger: true,
        run: (r, i) => { const req = P.svc.approval.pendingFor(r.id); if (req) P.svc.approval.decide(req.id, 'REJECTED', i.reason); else rejectAdjustment(r, i.reason); } },
      { name: 'cancel', from: ['DRAFT'], to: 'CANCELLED', perm: 'inventory.adjust', reason: true, danger: true },
    ],
  });

  // ---- cycle counts -------------------------------------------------------
  const variance = (l) => (l.countedQty == null ? null : r3(l.countedQty - l.systemQty));
  const offLines = (r) => (r.lines || []).filter((l) => variance(l));
  function snapshotCount(v) {
    const lots = P.where('inventoryLots', (l) => l.warehouseId === v.warehouseId && l.qty > 0 && (!v.productId || l.productId === v.productId)).sort(byExpiry);
    if (!lots.length) P.fail('NO_LINES');
    v.lines = lots.map((l) => ({ lotId: l.id, productId: l.productId, systemQty: l.qty, countedQty: null }));
  }
  const countLineFields = () => [
    { name: 'lotId', render: (l) => lotLink(l.lotId), type: 'computed', value: (l) => lotOf(l.lotId).lotNo || '' }, { name: 'productId', type: 'computed', value: (l) => P.labelOf('products', l.productId) },
    { name: 'systemQty', type: 'computed', value: (l) => qtyText(l.systemQty, lotOf(l.lotId).uom) }, { name: 'countedQty', type: 'number', required: true, min: 0 },
    { name: 'variance', type: 'computed', value: (l) => { const d = variance(l); return d == null ? '' : d ? UI.badge('DISCREPANCY', (d > 0 ? '+' : '') + P.fmt.num(d, 3), 'bad') : UI.badge('BALANCED'); } },
  ];
  P.entity({
    key: 'stockCount', collection: 'stockCounts', path: 'stock-counts', nav: { section: 'supply', order: 16 }, subtitle: 'cnt.sub', number: { field: 'no', prefix: 'KK' }, edit: false,
    perm: { read: 'inventory.read', create: 'inventory.count' },
    title: (r) => r.no, sub: (r) => P.labelOf('warehouses', r.warehouseId), statusField: 'status', initial: 'OPEN', states: ['OPEN', 'COUNTED', 'RECONCILING', 'CLOSED'],
    columns: ['no', 'warehouseId', 'productId', 'createdBy', 'countedAt', { key: 'variance', label: () => P.tf('variance'), align: 'right', value: (r) => offLines(r).length }, 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'warehouseId', type: 'ref', collection: 'warehouses', required: true }, { name: 'productId', type: 'ref', collection: 'products' }, { name: 'note' },
      { name: 'lines', type: 'lines', noCreate: true, fields: countLineFields() },
      { name: 'createdBy', type: 'user', auto: true }, { name: 'countedAt', type: 'datetime', auto: true }, { name: 'adjustmentId', type: 'ref', collection: 'stockAdjustments', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: snapshotCount,
    banner: (r) => (['COUNTED', 'RECONCILING'].includes(r.status) ? UI.note(offLines(r).length ? P.t('cnt.hasVariance', { n: offLines(r).length }) : P.t('cnt.noVariance'), offLines(r).length ? 'warn' : 'good') : null),
    commands: [
      { name: 'record', from: ['OPEN'], perm: 'inventory.count', primary: true, form: () => [{ name: 'lines', type: 'lines', required: true, fields: countLineFields() }], values: (r) => ({ lines: r.lines }),
        run: (r, i) => { const counted = Object.fromEntries((i.lines || []).map((l) => [l.lotId, l.countedQty])); for (const l of r.lines) if (counted[l.lotId] != null) l.countedQty = Number(counted[l.lotId]); r.countedBy = P.session.userId; } },
      { name: 'submit', from: ['OPEN'], to: 'COUNTED', perm: 'inventory.count', guard: (r) => { const n = r.lines.filter((l) => l.countedQty == null).length; if (n) P.fail('COUNT_INCOMPLETE', { n }); }, run: (r) => { r.countedAt = P.now(); } },
      { name: 'propose', from: ['COUNTED'], to: 'RECONCILING', perm: 'inventory.adjust', primary: true, show: (r) => offLines(r).length > 0,
        run: (r) => { const adj = P.erp.createAdjustment({ reasonCode: 'COUNT_VARIANCE', reasonText: r.no + ' — ' + P.labelOf('warehouses', r.warehouseId), stockCountId: r.id, lines: offLines(r).map((l) => ({ lotId: l.lotId, qty: r3(l.countedQty - lotOf(l.lotId).qty) })).filter((l) => l.qty) }); r.adjustmentId = adj.id; P.erp.submitAdjustment(adj); } },
      { name: 'close', from: ['COUNTED', 'RECONCILING'], to: 'CLOSED', perm: 'inventory.count',
        guard: (r) => { const adj = P.get('stockAdjustments', r.adjustmentId); if (r.status === 'COUNTED' && offLines(r).length) P.fail('COUNT_HAS_VARIANCE'); if (adj && ['DRAFT', 'PENDING_APPROVAL'].includes(adj.status)) P.fail('ADJUSTMENT_OPEN', { no: adj.no }); } },
    ],
  });

  // ---- controlled substances ----------------------------------------------
  const restrictedLots = () => P.where('inventoryLots', (l) => product(l.productId).restricted).sort((a, b) => P.collate(a.productId + a.lotNo, b.productId + b.lotNo));
  P.erp.reconcileControlled = (lines, note) => {
    P.requireCan('inventory.controlled');
    const ledger = ledgerByLot();
    const rows = (lines || []).filter((l) => l.lotId && l.physicalQty != null).map((l) => { const lot = lotOf(l.lotId); return { lotId: l.lotId, productId: lot.productId, bookQty: lot.qty, ledgerQty: ledger[l.lotId] || 0, physicalQty: Number(l.physicalQty), variance: r3(Number(l.physicalQty) - lot.qty) }; });
    if (!rows.length) P.fail('NO_LINES');
    const bad = rows.filter((r) => r.variance || r.bookQty !== r.ledgerQty);
    const rec = P.insert('controlledReconciliations', { no: P.nextNo('DS'), date: P.today(), note: note || null, lines: rows, status: bad.length ? 'DISCREPANCY' : 'BALANCED' });
    P.audit('CONTROLLED_RECONCILED', 'controlledReconciliation', rec.id, { lots: rows.length, discrepancies: bad.length });
    if (bad.length) for (const role of ['QA_APPROVER', 'REGULATORY_OFFICER']) P.notify({ role, key: 'ntf.controlledDiscrepancy', params: { n: bad.length }, link: '#/portal/controlled-ledger' });
    return rec;
  };
  const reconcileDialog = () => UI.formModal({
    title: P.t('ctl.reconcile'), intro: P.t('ctl.sub'),
    fields: [
      { name: 'lines', type: 'lines', required: true, fields: [{ name: 'lot', label: () => P.tf('lotNo'), type: 'computed', value: (l) => (l.lotId ? lotOf(l.lotId).lotNo + ' — ' + P.labelOf('products', lotOf(l.lotId).productId) : '') }, { name: 'book', label: () => P.t('ctl.book'), type: 'computed', value: (l) => (l.lotId ? qtyText(lotOf(l.lotId).qty, lotOf(l.lotId).uom) : '') }, { name: 'physicalQty', label: () => P.t('ctl.physical'), type: 'number', required: true, min: 0 }] },
      { name: 'note', type: 'textarea' },
    ],
    values: { lines: restrictedLots().filter((l) => l.qty > 0).map((l) => ({ lotId: l.id, physicalQty: l.qty })) },
    onSubmit: (v) => UI.esign({ meaning: 'verified', entityType: 'controlledReconciliation', entityId: null, onSigned: () => P.cmd('controlled.reconcile', () => { const rec = P.erp.reconcileControlled(v.lines, v.note); UI.toast(P.t(rec.status === 'BALANCED' ? 'ctl.balanced' : 'ctl.discrepancy'), rec.status === 'BALANCED' ? 'good' : 'bad'); }) }),
  });
  function controlledPage() {
    const seen = P.vs('controlledViews', {});
    if (!seen[P.session.userId]) { seen[P.session.userId] = true; P.audit('CONTROLLED_LEDGER_VIEWED', 'controlledLedger', null); }
    const lots = restrictedLots(), ledger = ledgerByLot(), ids = new Set(lots.map((l) => l.id));
    const history = P.all('controlledReconciliations');
    const recLines = (r) => r.lines.map((l) => lotOf(l.lotId).lotNo + ': ' + P.fmt.num(l.physicalQty, 3) + ' / ' + P.fmt.num(l.bookQty, 3)).join('; ');
    return UI.page({ title: P.t('ctl.title'), subtitle: P.t('ctl.sub'), actions: [lots.length ? UI.btn(P.t('ctl.reconcile'), reconcileDialog, 'primary') : null], body: lots.length ? [
      UI.section(P.t('ctl.book'), UI.table({ key: 'ctl-lots', search: false, pageSize: 30, rows: lots, onRow: (l) => P.go(P.href('inventoryLot', l.id)), rowClass: (l) => (r3(l.qty) !== (ledger[l.id] || 0) ? 'row-bad' : ''), cols: lotColsFor(['lotNo', 'productId', 'warehouseId', 'status', 'expiryDate', 'qty']).concat([C('soh.ledger', (l) => qtyText(ledger[l.id] || 0), 'right'), C('soh.reconciled', (l) => UI.yesno(r3(l.qty) === (ledger[l.id] || 0)))]) })),
      UI.section(P.t('ctl.movements'), movementTable(txLines().filter((l) => ids.has(l.lotId)), 'ctl-mv', true)),
      UI.section(P.t('ctl.history'), UI.table({ key: 'ctl-rec', search: false, rows: history, rowClass: (r) => (r.status === 'DISCREPANCY' ? 'row-bad' : ''), cols: [C('f.no', (r) => r.no), C('f.date', (r) => P.fmt.date(r.date)), C('f.performedBy', (r) => P.userName(r.createdBy)), C('ctl.physical', recLines), C('f.note', (r) => r.note || ''), C('f.status', (r) => UI.badge(r.status))] })),
    ] : UI.section(null, UI.empty(P.t('ctl.none'))) });
  }
  P.page({ path: 'controlled-ledger', perm: 'inventory.controlled', render: controlledPage, nav: { section: 'supply', order: 18, label: 'ctl.title' } });

  // ---- sample data --------------------------------------------------------
  const ago = (n) => new Date(Date.now() - n * 864e5).toISOString();
  P.store.seed('stockTransfers', () => [
    { id: 'ck1', no: 'CK-2611-0001', fromWarehouseId: 'wh_fg', toWarehouseId: 'wh_ct', note: 'Bổ sung hàng cho chi nhánh Cần Thơ', status: 'IN_TRANSIT', lines: [{ lotId: 'l_tylo_a', qty: 200 }], createdBy: 'u_wh', dispatchedAt: ago(1), dispatchedBy: 'u_wh', statusHistory: [] },
  ]);
  P.store.seed('stockTransactions', () => [
    { id: 'stk_ck1', no: 'STK-2611-0002', type: 'TRANSFER_OUT', warehouseId: 'wh_fg', sourceType: 'stockTransfer', sourceId: 'ck1', note: 'CK-2611-0001', idempotencyKey: 'trf-out-ck1', occurredAt: ago(1), status: 'POSTED', createdBy: 'u_wh', lines: [{ productId: 'p_tylo', lotId: 'l_tylo_a', qty: -200, uom: 'LO', unitCost: 71500 }] },
  ]);
  // every seeded lot gets an opening entry so balances reconcile to the ledger from day one
  P.store.seed('stockTransactions', () => {
    const posted = (P.db.stockTransactions || []).flatMap((t) => t.lines).reduce((m, l) => { m[l.lotId] = (m[l.lotId] || 0) + l.qty; return m; }, {});
    return (P.db.inventoryLots || []).filter((l) => r3(l.qty - (posted[l.id] || 0))).map((l, i) => ({
      id: 'stk_open_' + l.id, tenantId: l.tenantId || 't1', no: 'STK-0000-' + String(i + 1).padStart(4, '0'), type: 'RECEIPT', warehouseId: l.warehouseId, sourceType: 'openingBalance', sourceId: null, note: null, idempotencyKey: null,
      occurredAt: new Date(l.mfgDate || Date.now()).toISOString(), status: 'POSTED', createdBy: 'system', lines: [{ productId: l.productId, lotId: l.id, qty: r3(l.qty - (posted[l.id] || 0)), uom: l.uom, unitCost: l.unitCost || 0 }],
    }));
  });
  P.store.seed('stockAdjustments', () => [
    { id: 'adj1', no: 'DC-2611-0001', reasonCode: 'DAMAGE', reasonText: 'Thủng một phuy propylene glycol khi xếp dỡ, đã lập biên bản.', stockCountId: null, status: 'PENDING_APPROVAL', lines: [{ lotId: 'lm_pg_a', qty: -12 }], createdBy: 'u_wh', approvedBy: null, statusHistory: [] },
  ]);
  P.store.seed('approvalRequests', () => [
    { id: 'apr_adj1', no: 'APR-2611-0002', type: 'STOCK_ADJUSTMENT', entityKey: 'stockAdjustment', entityId: 'adj1', title: 'DC-2611-0001 — ' + P.t('st.DAMAGE', null, 'vi'), amount: 667200, note: null, payload: null, perm: 'inventory.approve_adjustment', status: 'PENDING', requestedBy: 'u_wh', requestedAt: ago(1), createdBy: 'u_wh' },
  ]);
  P.store.seed('stockCounts', () => [
    { id: 'kk1', no: 'KK-2611-0001', warehouseId: 'wh_cold', productId: null, note: 'Kiểm kê chu kỳ kho lạnh', status: 'OPEN', createdBy: 'u_wh', adjustmentId: null, statusHistory: [],
      lines: [{ lotId: 'l_nd_a', productId: 'p_nd', systemQty: 900, countedQty: null }, { lotId: 'l_nd_b', productId: 'p_nd', systemQty: 600, countedQty: null }] },
  ]);
  P.store.seed('controlledReconciliations', []);
})(window.P);
