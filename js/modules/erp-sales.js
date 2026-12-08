(function (P) {
  const UI = P.ui, h = P.h, svc = P.svc;
  const addNew = (map) => { const fresh = {}; for (const k in map) if (!P.i18n.has(k)) fresh[k] = map[k]; P.i18n.add(fresh); };

  P.i18n.add({
    'ent.lead': ['Khách hàng tiềm năng', 'Lead'], 'ent.lead.pl': ['Khách hàng tiềm năng', 'Leads'],
    'ent.opportunity': ['Cơ hội bán hàng', 'Opportunity'], 'ent.opportunity.pl': ['Cơ hội bán hàng', 'Opportunities'],
    'ent.quotation': ['Báo giá', 'Quotation'], 'ent.quotation.pl': ['Báo giá', 'Quotations'],
    'ent.salesReturn': ['Phiếu trả hàng', 'Sales return'], 'ent.salesReturn.pl': ['Hàng bán trả lại', 'Sales returns'],
    'ent.salesTarget': ['Chỉ tiêu doanh số', 'Sales target'], 'ent.salesTarget.pl': ['Chỉ tiêu doanh số', 'Sales targets'],
    'lead.sub': ['Đầu mối chưa là đại lý. Chuyển thành cơ hội bán hàng hoặc đề nghị mở đại lý khi đã đủ thông tin.', 'Prospects that are not dealers yet. Convert them into an opportunity or a dealer registration request once qualified.'],
    'lead.dealerRequest': ['Đề nghị mở đại lý', 'Dealer registration request'],
    'opp.sub': ['Cơ hội thuộc về doanh nghiệp và gắn với đại lý, không gắn với cá nhân người bán.', 'Opportunities belong to the organization and to the dealer, not to the individual seller.'],
    'opp.newQuote': ['Lập báo giá', 'New quotation'],
    'pipe.title': ['Phễu bán hàng', 'Sales pipeline'],
    'pipe.sub': ['Giá trị kỳ vọng nhân xác suất theo giai đoạn. Đây là ước tính, không phải cam kết doanh thu.', 'Expected value weighted by stage probability. This is an estimate, not committed revenue.'],
    'pipe.open': ['Giá trị đang mở', 'Open value'], 'pipe.weighted': ['Dự báo có trọng số', 'Weighted forecast'], 'pipe.won': ['Đã thắng', 'Won'], 'pipe.winRate': ['Tỷ lệ thắng', 'Win rate'],
    'pipe.forecast': ['Dự báo theo tháng dự kiến chốt', 'Forecast by expected close month'], 'pipe.byStage': ['Giá trị theo giai đoạn', 'Value by stage'], 'pipe.board': ['Bảng cơ hội', 'Opportunity board'],
    'quo.sub': ['Giá lấy từ bảng giá áp dụng cho đại lý. Báo giá được chấp nhận sẽ chuyển thành đơn bán hàng.', 'Prices come from the price list that applies to the dealer. An accepted quotation converts into a sales order.'],
    'so.sub': ['Đơn hàng được kiểm tra giá, số đăng ký, giấy chứng nhận của đại lý và hạn mức tín dụng trước khi xác nhận.', 'Orders are checked for price, product registration, dealer license and credit before confirmation.'],
    'so.priceList': ['Bảng giá áp dụng', 'Winning price list'], 'so.available': ['Tồn khả dụng', 'Available stock'],
    'so.totals': ['Tiền hàng {subtotal} · Chiết khấu {discount} · Thuế GTGT {tax} · Tổng cộng {total}', 'Subtotal {subtotal} · Discount {discount} · VAT {tax} · Total {total}'],
    'so.pending': ['Đang chờ phê duyệt: {types}', 'Waiting for approval: {types}'],
    'so.willNeed': ['Khi gửi xác nhận, đơn này cần phê duyệt: {types}', 'On submission this order will need approval: {types}'],
    'so.regSoft': ['Sản phẩm không còn số đăng ký lưu hành hiệu lực: {products}', 'Products without a valid registration: {products}'],
    'so.hold.SALES_DISCOUNT': ['Chiết khấu {pct}% vượt ngưỡng {limit}%', 'Discount {pct}% is above the {limit}% threshold'],
    'so.hold.LICENSE_EXCEPTION': ['Đại lý không có giấy chứng nhận buôn bán còn hiệu lực cho thuốc kê đơn hoặc kiểm soát đặc biệt: {products}', 'The dealer has no valid trading license for prescription or restricted products: {products}'],
    'so.hold.CREDIT_OVERRIDE': ['Tín dụng: dư nợ {exposure} + đơn {total} so với hạn mức {limit}; nợ quá hạn {overdue}', 'Credit: exposure {exposure} + order {total} against limit {limit}; overdue {overdue}'],
    'so.snapshot': ['Điều kiện đã chốt khi xác nhận', 'Terms snapshot at confirmation'],
    'so.fulfilment': ['Tình hình thực hiện', 'Fulfilment'], 'so.reservations': ['Hàng đã giữ theo lô (FEFO)', 'Reserved lots (FEFO)'],
    'so.ordered': ['Đặt', 'Ordered'], 'so.reserved': ['Đã giữ', 'Reserved'], 'so.planned': ['Trong phiếu giao', 'On deliveries'], 'so.delivered': ['Đã giao', 'Delivered'], 'so.open': ['Chưa phân bổ', 'Unallocated'],
    'so.partialAlloc': ['Phân bổ phần đang có, phần thiếu giữ lại chờ hàng', 'Allocate what is available and keep the rest on backorder'],
    'so.credit': ['Dư nợ {exposure} / hạn mức {limit}', 'Exposure {exposure} / limit {limit}'],
    'ret.sub': ['Hàng trả về luôn vào trạng thái biệt trữ và chờ bộ phận chất lượng quyết định.', 'Returned goods always come back into quarantine and wait for a quality decision.'],
    'ret.line': ['{delivery} · {product} · lô {lot} · đã giao {qty}', '{delivery} · {product} · lot {lot} · delivered {qty}'],
    'ret.hold': ['Hàng trả về được nhập vào lô biệt trữ {lot}.', 'The returned goods were received into quarantine lot {lot}.'],
    'tgt.sub': ['Mức đạt được tính từ hóa đơn đã ghi sổ trong tháng, chưa gồm thuế.', 'Achievement comes from invoices posted in the month, net of tax.'],
    'tgt.month': ['Tiến độ tháng {month}', 'Progress for {month}'], 'tgt.team': ['Tổng chỉ tiêu', 'Total target'], 'tgt.done': ['Đã đạt', 'Achieved'],
    'tab.orders': ['Đơn hàng', 'Orders'], 'tab.deliveries': ['Giao hàng', 'Deliveries'], 'tab.invoices': ['Hóa đơn', 'Invoices'], 'tab.approvals': ['Phê duyệt', 'Approvals'], 'tab.allocation': ['Phân bổ hàng', 'Allocation'], 'tab.quotations': ['Báo giá', 'Quotations'],
    'apr.type.SALES_DISCOUNT': ['Chiết khấu vượt ngưỡng', 'Discount above threshold'], 'apr.type.LICENSE_EXCEPTION': ['Ngoại lệ giấy chứng nhận đại lý', 'Dealer license exception'], 'apr.type.CREDIT_OVERRIDE': ['Vượt hạn mức tín dụng', 'Credit limit override'],
    'cmd.lead.contact': ['Đã liên hệ', 'Mark contacted'], 'cmd.lead.promote': ['Đánh giá có triển vọng', 'Mark promising'], 'cmd.lead.toOpportunity': ['Chuyển thành cơ hội', 'Convert to opportunity'],
    'cmd.lead.toDealer': ['Đề nghị mở đại lý', 'Request dealer registration'], 'cmd.lead.drop': ['Loại bỏ', 'Disqualify'],
    'cmd.opportunity.qualify': ['Bắt đầu thẩm định', 'Start qualifying'], 'cmd.opportunity.propose': ['Chuyển sang đề xuất', 'Move to proposal'], 'cmd.opportunity.negotiate': ['Chuyển sang đàm phán', 'Move to negotiation'],
    'cmd.opportunity.win': ['Đánh dấu thắng', 'Mark as won'], 'cmd.opportunity.lose': ['Đánh dấu thua', 'Mark as lost'],
    'cmd.quotation.send': ['Gửi báo giá', 'Send quotation'], 'cmd.quotation.accept': ['Đại lý chấp nhận', 'Dealer accepted'], 'cmd.quotation.convert': ['Chuyển thành đơn hàng', 'Convert to sales order'],
    'cmd.quotation.decline': ['Đại lý từ chối', 'Dealer declined'], 'cmd.quotation.expire': ['Đánh dấu hết hạn', 'Mark as expired'], 'cmd.quotation.revise': ['Soạn lại', 'Revise'],
    'cmd.salesOrder.submit': ['Gửi xác nhận đơn', 'Submit for confirmation'], 'cmd.salesOrder.confirm': ['Kiểm tra lại và xác nhận', 'Re-check and confirm'], 'cmd.salesOrder.revise': ['Trả về nháp', 'Return to draft'],
    'cmd.salesOrder.allocate': ['Phân bổ hàng (FEFO)', 'Allocate stock (FEFO)'], 'cmd.salesOrder.deallocate': ['Nhả hàng đã giữ', 'Release reserved stock'], 'cmd.salesOrder.complete': ['Đóng đơn hàng', 'Close order'],
    'cmd.salesOrder.cancel': ['Hủy đơn hàng', 'Cancel order'], 'cmd.salesOrder.deliver': ['Xác nhận giao hàng', 'Delivery confirmed'], 'cmd.salesOrder.invoice': ['Xuất hóa đơn', 'Invoiced'], 'cmd.salesOrder.paid': ['Thu đủ tiền', 'Fully paid'],
    'cmd.salesReturn.approve': ['Duyệt trả hàng', 'Approve return'], 'cmd.salesReturn.receive': ['Nhận hàng trả vào biệt trữ', 'Receive into quarantine'], 'cmd.salesReturn.credit': ['Ghi nhận giảm trừ công nợ', 'Record credit note'], 'cmd.salesReturn.reject': ['Từ chối trả hàng', 'Reject return'],
    'err.PRICE_BELOW_LIST': ['Đơn giá {price} của {product} thấp hơn giá bảng {list}. Giảm giá phải nhập ở cột chiết khấu.', 'Unit price {price} for {product} is below the list price {list}. Reductions must be entered as a discount.'],
    'err.DEALER_NOT_ACTIVE': ['Đại lý {dealer} đang ở trạng thái {status}, chưa thể nhận đơn hàng', 'Dealer {dealer} is {status} and cannot receive orders'],
    'err.QTY_INVALID': ['Số lượng phải lớn hơn 0', 'Quantities must be greater than 0'],
    'err.ORDER_HAS_DELIVERY': ['Đơn hàng đã có {n} phiếu giao, không thể hủy. Hãy hủy phiếu giao trước hoặc lập phiếu trả hàng.', 'The order already has {n} deliveries and cannot be cancelled. Cancel the deliveries first or raise a return.'],
    'err.NOTHING_TO_ALLOCATE': ['Không còn số lượng nào cần phân bổ', 'Nothing is left to allocate'],
    'err.APPROVAL_PENDING': ['Còn {n} yêu cầu phê duyệt chưa được xử lý', '{n} approval requests are still pending'],
    'err.QUOTATION_EXPIRED': ['Báo giá đã hết hiệu lực từ {date}', 'The quotation expired on {date}'],
    'err.RETURN_EXCEEDS': ['Số lượng trả vượt quá số còn có thể trả ({max})', 'The return quantity is more than what can still be returned ({max})'],
    'ntf.orderConfirmed': ['Đơn hàng {no} đã được xác nhận', 'Sales order {no} has been confirmed'],
    'ntf.orderReturned': ['Đơn hàng {no} bị trả về nháp do yêu cầu phê duyệt bị từ chối', 'Sales order {no} went back to draft because an approval was rejected'],
    'ntf.returnRequested': ['Yêu cầu trả hàng {no} cần duyệt', 'Sales return {no} needs approval'],
  });
  addNew({
    'st.CONTACTED': ['Đã liên hệ', 'Contacted'], 'st.PROMISING': ['Có triển vọng', 'Promising'], 'st.CONVERTED': ['Đã chuyển đổi', 'Converted'], 'st.UNQUALIFIED': ['Không phù hợp', 'Disqualified'],
    'st.QUALIFYING': ['Thẩm định', 'Qualifying'], 'st.PROPOSAL': ['Đề xuất', 'Proposal'], 'st.NEGOTIATION': ['Đàm phán', 'Negotiation'], 'st.WON': ['Thắng', 'Won'], 'st.LOST': ['Thua', 'Lost'],
    'st.SENT': ['Đã gửi', 'Sent'], 'st.ACCEPTED': ['Đã chấp nhận', 'Accepted'], 'st.REQUESTED': ['Chờ duyệt', 'Requested'], 'st.CREDITED': ['Đã giảm trừ công nợ', 'Credited'],
    'st.REFERRAL': ['Được giới thiệu', 'Referral'], 'st.TRADE_EVENT': ['Hội thảo, hội chợ', 'Trade event'], 'st.COLD_CALL': ['Tự tìm kiếm', 'Cold call'], 'st.WEBSITE': ['Trang web', 'Website'], 'st.FIELD_VISIT': ['Đi thị trường', 'Field visit'],
    'st.DAMAGED': ['Hư hỏng khi vận chuyển', 'Damaged in transit'], 'st.NEAR_EXPIRY': ['Cận hạn dùng', 'Near expiry'], 'st.WRONG_ITEM': ['Giao sai hàng', 'Wrong item'], 'st.QUALITY_ISSUE': ['Nghi ngờ chất lượng', 'Suspected quality issue'], 'st.RECALL_RETURN': ['Thu hồi sản phẩm', 'Product recall'], 'st.OTHER': ['Khác', 'Other'],
    'st.SALES_DISCOUNT': ['Chiết khấu', 'Discount'], 'st.LICENSE_EXCEPTION': ['Giấy chứng nhận', 'License'], 'st.CREDIT_OVERRIDE': ['Tín dụng', 'Credit'],
    'f.contactName': ['Người liên hệ', 'Contact person'], 'f.leadSource': ['Nguồn', 'Source'], 'f.interest': ['Nhu cầu', 'Interest'], 'f.stage': ['Giai đoạn', 'Stage'],
    'f.expectedValue': ['Giá trị kỳ vọng', 'Expected value'], 'f.probability': ['Xác suất %', 'Probability %'], 'f.expectedCloseDate': ['Dự kiến chốt', 'Expected close'], 'f.weighted': ['Giá trị có trọng số', 'Weighted value'],
    'f.leadId': ['Khách hàng tiềm năng', 'Lead'], 'f.opportunityId': ['Cơ hội bán hàng', 'Opportunity'], 'f.validUntil': ['Hiệu lực đến', 'Valid until'], 'f.quotationId': ['Báo giá', 'Quotation'],
    'f.subtotal': ['Tiền hàng', 'Subtotal'], 'f.discount': ['Chiết khấu', 'Discount'], 'f.tax': ['Thuế GTGT', 'VAT'], 'f.orderDate': ['Ngày đặt hàng', 'Order date'], 'f.requestedDate': ['Ngày cần giao', 'Requested delivery'],
    'f.salesUserId': ['Người bán', 'Salesperson'], 'f.confirmedAt': ['Xác nhận lúc', 'Confirmed at'], 'f.paymentTermDays': ['Số ngày thanh toán', 'Payment term (days)'], 'f.creditLimit': ['Hạn mức tín dụng', 'Credit limit'],
    'f.sourceLine': ['Dòng hàng đã giao', 'Delivered line'], 'f.returnReason': ['Lý do trả', 'Return reason'], 'f.creditAmount': ['Giá trị giảm trừ', 'Credit note amount'], 'f.deliveryId': ['Phiếu giao hàng', 'Delivery'],
    'f.returnLotId': ['Lô biệt trữ nhận hàng trả', 'Quarantine lot'], 'f.creditNoteNo': ['Số chứng từ giảm trừ', 'Credit note number'], 'f.month': ['Tháng', 'Month'], 'f.targetAmount': ['Chỉ tiêu', 'Target'],
    'f.achieved': ['Đã đạt', 'Achieved'], 'f.progress': ['Tiến độ', 'Progress'], 'f.lostReason': ['Lý do thua', 'Lost reason'], 'f.invoiceId': ['Hóa đơn', 'Invoice'], 'f.partial': ['Phân bổ một phần', 'Partial allocation'],
    'f.orderNo': ['Số đơn hàng', 'Order number'], 'f.decisionReason': ['Lý do quyết định', 'Decision reason'],
  });
  for (const [code, kind] of [['CONTACTED', 'info'], ['PROMISING', 'info'], ['CONVERTED', 'good'], ['UNQUALIFIED', 'bad'], ['REQUESTED', 'warn'], ['CREDITED', 'good']]) UI.setKind(code, kind);

  P.roles.grant('FINANCE_CONTROLLER', ['finance.approve_credit']);
  P.roles.grant('WAREHOUSE_OPERATOR', ['sales_order.read', 'sales_order.allocate']);
  P.roles.grant('WAREHOUSE_MANAGER', ['sales_order.allocate']);
  P.roles.grant('AREA_MANAGER', ['sales_order.allocate']);

  // ---- shared helpers -----------------------------------------------------
  const product = (id) => P.get('products', id) || {};
  const pname = (id) => P.L(product(id).name) || id || '';
  const money = (n) => P.fmt.money(n);
  const monthCode = (offset) => { const d = new Date(); const m = new Date(d.getFullYear(), d.getMonth() + (offset || 0), 1); return m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0'); };
  const seesDealer = (r) => P.canSeeDealer(r.dealerAccountId);
  const seesOwner = (userId) => { const s = P.dataScope(); return s === 'all' || (s === 'team' ? P.teamUserIds().includes(userId) : s === 'assigned' && userId === P.session.userId); };
  const seesCrm = (r) => (r.dealerAccountId ? seesDealer(r) : seesOwner(r.ownerUserId));
  const dealerFilter = (d) => P.canSeeDealer(d.id) && !['ARCHIVED', 'CHURNED'].includes(d.status);
  const created = (status) => [{ status, at: P.now(), by: P.session.userId, cmd: 'create' }];

  const lineNet = (l) => (l.qty || 0) * (l.price || 0) * (1 - (l.discountPct || 0) / 100);
  const totals = (lines) => {
    const subtotal = P.sum(lines, (l) => (l.qty || 0) * (l.price || 0));
    const discount = P.sum(lines, (l) => ((l.qty || 0) * (l.price || 0) * (l.discountPct || 0)) / 100);
    const tax = Math.round(P.sum(lines, (l) => (lineNet(l) * (l.taxPct || 0)) / 100));
    return { subtotal, discount, tax, total: Math.round(subtotal - discount + tax) };
  };
  const totalsText = (doc) => { const t = totals((doc.lines || []).filter((l) => l.productId)); return P.t('so.totals', { subtotal: money(t.subtotal), discount: money(t.discount), tax: money(t.tax), total: money(t.total) }); };

  const isAgent = (userId) => (P.membership(userId) || {}).type === 'AGENT';
  const agreementOf = (userId) => P.find('agentAgreements', (a) => a.agentUserId === userId && a.status === 'ACTIVE' && a.effectiveFrom <= P.today() && (!a.effectiveTo || a.effectiveTo >= P.today()));
  function checkAgentScope(userId, lines) {
    if (!isAgent(userId)) return;
    const ag = agreementOf(userId);
    if (!ag) P.fail('AGREEMENT_INACTIVE');
    const outside = lines.find((l) => !ag.productLineIds.includes(product(l.productId).productLineId));
    if (outside) P.fail('AGREEMENT_SCOPE', { what: pname(outside.productId) });
  }
  const sellable = (p) => {
    if (p.type !== 'FINISHED' || p.status !== 'ACTIVE') return false;
    if (!isAgent(P.session.userId)) return true;
    return ((agreementOf(P.session.userId) || {}).productLineIds || []).includes(p.productLineId);
  };

  // cold products are always picked from the cold store, whatever the order warehouse
  const stockWh = (productId, warehouseId) => (product(productId).storage === 'COLD' ? undefined : warehouseId);
  const availableFor = (productId, warehouseId) => svc.inv.available(productId, stockWh(productId, warehouseId));
  const defaultWarehouse = () => (P.find('warehouses', (w) => w.type === 'FINISHED' && w.storage !== 'COLD') || {}).id;
  const priceOf = (dealerId, productId) => svc.price.resolve(dealerId, productId);
  function fillLine(line, doc) {
    if (!line.productId) return;
    const r = priceOf(doc.dealerAccountId, line.productId);
    line.price = r.price;
    line.priceListId = r.priceListId;
    if (line.taxPct == null) line.taxPct = P.setting('defaultVatPct', 5);
    if (line.qty == null) line.qty = 1;
  }
  const repriceAll = (doc) => { for (const l of doc.lines || []) fillLine(l, doc); };
  const priceListCell = (l, doc) => (!l.productId ? '' : l.priceListId ? P.labelOf('priceLists', l.priceListId) : priceOf(doc.dealerAccountId, l.productId).priceListName);
  function stockCell(l, doc) {
    if (!l.productId) return '';
    if (P.setting('inventoryLive', true) === false) return P.t('c.unknownStock');
    const a = availableFor(l.productId, doc.warehouseId);
    return UI.badge('STOCK', P.fmt.num(a), a >= (l.qty || 0) ? 'good' : 'bad');
  }
  const lineFields = (withStock) => [
    { name: 'productId', type: 'ref', collection: 'products', required: true, filter: sellable, optionLabel: (p) => p.code + ' — ' + P.L(p.name), onChange: fillLine },
    { name: 'qty', type: 'number', required: true, min: 1 },
    { name: 'price', type: 'money', required: true },
    { name: 'discountPct', type: 'number', min: 0 },
    { name: 'taxPct', type: 'number', min: 0 },
    { name: 'priceList', type: 'computed', label: () => P.t('so.priceList'), value: priceListCell },
    withStock ? { name: 'available', type: 'computed', label: () => P.t('so.available'), value: stockCell } : null,
    { name: 'amount', type: 'computed', value: (l) => money(lineNet(l)) },
  ].filter(Boolean);
  const linesField = (withStock) => ({ name: 'lines', type: 'lines', required: true, fields: lineFields(withStock), newLine: () => ({ qty: 1, discountPct: 0, taxPct: P.setting('defaultVatPct', 5) }), footer: totalsText });
  const cleanLine = (doc) => (l) => {
    const r = priceOf(doc.dealerAccountId, l.productId);
    return { productId: l.productId, qty: Number(l.qty), price: l.price == null ? r.price : Number(l.price), discountPct: Number(l.discountPct) || 0, taxPct: l.taxPct == null ? P.setting('defaultVatPct', 5) : Number(l.taxPct), priceListId: r.priceListId };
  };
  function prepareDoc(vals) {
    const dealer = P.get('dealerAccounts', vals.dealerAccountId);
    if (!dealer || !P.canSeeDealer(dealer.id)) P.fail('NOT_FOUND');
    const lines = (vals.lines || []).filter((l) => l.productId).map(cleanLine(vals));
    if (!lines.length) P.fail('NO_LINES');
    if (lines.some((l) => !(l.qty > 0))) P.fail('QTY_INVALID');
    vals.lines = lines;
    vals.currency = vals.currency || P.tenant().currency || 'VND';
    Object.assign(vals, totals(lines));
    return dealer;
  }
  function checkPriceFloor(doc) {
    const cheap = doc.lines.find((l) => l.price < priceOf(doc.dealerAccountId, l.productId).price);
    if (cheap) P.fail('PRICE_BELOW_LIST', { product: pname(cheap.productId), price: money(cheap.price), list: money(priceOf(doc.dealerAccountId, cheap.productId).price) });
  }
  const recalc = (collection, extra) => (row) => P.update(collection, row.id, Object.assign({}, extra, totals(row.lines)));
  const moneyFields = () => [{ name: 'subtotal', type: 'money', auto: true }, { name: 'discount', type: 'money', auto: true }, { name: 'tax', type: 'money', auto: true }, { name: 'total', type: 'money', auto: true }];

  // ---- leads --------------------------------------------------------------
  const LEAD_OPEN = ['NEW', 'CONTACTED', 'PROMISING'];
  const STAGES = ['NEW', 'QUALIFYING', 'PROPOSAL', 'NEGOTIATION'];
  const PROB = { NEW: 10, QUALIFYING: 25, PROPOSAL: 50, NEGOTIATION: 75, WON: 100, LOST: 0 };
  const newOpportunity = (v) => P.insert('salesOpportunities', { no: P.nextNo('OPP'), name: v.name, dealerAccountId: v.dealerAccountId || null, leadId: v.leadId || null, ownerUserId: v.ownerUserId || P.session.userId, stage: 'NEW', probability: PROB.NEW, expectedValue: v.expectedValue || 0, expectedCloseDate: v.expectedCloseDate || P.days(45), note: v.note || null, statusHistory: created('NEW') });

  P.entity({
    key: 'lead', collection: 'leads', path: 'leads', nav: { section: 'sales', order: 2 }, subtitle: 'lead.sub',
    perm: { read: 'crm.read', create: 'crm.create', update: 'crm.update' },
    title: (r) => r.name, sub: (r) => r.no, scope: (r) => seesOwner(r.ownerUserId), statusField: 'status', initial: 'NEW', states: ['NEW', 'CONTACTED', 'PROMISING', 'CONVERTED'],
    number: { field: 'no', prefix: 'LD' }, editable: (r) => LEAD_OPEN.includes(r.status),
    columns: ['no', 'name', 'contactName', 'province', 'leadSource', 'ownerUserId', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'name', required: true }, { name: 'contactName', required: true }, { name: 'phone' },
      { name: 'province', required: true }, { name: 'territoryId', type: 'ref', collection: 'territories' },
      { name: 'leadSource', type: 'select', options: ['REFERRAL', 'TRADE_EVENT', 'COLD_CALL', 'WEBSITE', 'FIELD_VISIT'], required: true, default: 'FIELD_VISIT' },
      { name: 'interest', type: 'textarea' }, { name: 'ownerUserId', type: 'user', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { v.ownerUserId = P.session.userId; },
    extraKv: (r) => [r.opportunityId ? [P.t('ent.opportunity'), P.linkTo('opportunity', r.opportunityId)] : null, r.dealerRequestId ? [P.t('lead.dealerRequest'), UI.link(r.name, '#/portal/dealer-requests')] : null],
    commands: [
      { name: 'contact', from: ['NEW'], to: 'CONTACTED', perm: 'crm.update' },
      { name: 'promote', from: ['CONTACTED'], to: 'PROMISING', perm: 'crm.update' },
      { name: 'toOpportunity', from: LEAD_OPEN, to: 'CONVERTED', perm: 'crm.update', primary: true,
        form: () => [{ name: 'name', required: true, wide: true }, { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', filter: dealerFilter }, { name: 'expectedValue', type: 'money', required: true, min: 0 }, { name: 'expectedCloseDate', type: 'date', required: true, default: () => P.days(45) }],
        values: (r) => ({ name: r.name + (r.interest ? ' — ' + r.interest : '') }),
        run: (r, i) => { r.opportunityId = newOpportunity(Object.assign({ leadId: r.id, ownerUserId: r.ownerUserId }, i)).id; } },
      { name: 'toDealer', from: LEAD_OPEN, to: 'CONVERTED', perm: 'crm.update',
        form: () => [{ name: 'legalName', required: true, wide: true }, { name: 'taxId' }, { name: 'territoryId', type: 'ref', collection: 'territories', required: true }, { name: 'province', required: true }, { name: 'district' }],
        values: (r) => ({ legalName: r.name, territoryId: r.territoryId, province: r.province }),
        run: (r, i) => {
          const req = P.insert('dealerRegistrationRequests', { name: r.name, legalName: i.legalName, taxId: i.taxId || null, territoryId: i.territoryId, province: i.province, district: i.district || null, note: r.interest || null, status: 'PENDING', leadId: r.id });
          r.dealerRequestId = req.id;
          P.notify({ role: 'AREA_MANAGER', key: 'ntf.dealerRequest', params: { name: r.name }, link: '#/portal/dealer-requests' });
        } },
      { name: 'drop', from: LEAD_OPEN, to: 'UNQUALIFIED', perm: 'crm.update', reason: true, danger: true },
    ],
  });

  // ---- opportunities and pipeline -----------------------------------------
  const prob = (o) => (o.probability == null ? PROB[o.stage] || 0 : o.probability);
  const weighted = (o) => ((o.expectedValue || 0) * prob(o)) / 100;
  const advance = (name, from, to, extra) => Object.assign({ name, from, to, perm: 'crm.update', run: (r) => { r.probability = PROB[to]; if (!STAGES.includes(to)) r.closedAt = P.today(); } }, extra || {});
  P.entity({
    key: 'opportunity', collection: 'salesOpportunities', path: 'opportunities', nav: { section: 'sales', order: 3 }, subtitle: 'opp.sub',
    perm: { read: 'crm.read', create: 'crm.create', update: 'crm.update' },
    title: (r) => r.name, sub: (r) => r.no, scope: seesCrm, statusField: 'stage', initial: 'NEW', states: STAGES.concat(['WON']),
    number: { field: 'no', prefix: 'OPP' }, editable: (r) => STAGES.includes(r.stage),
    columns: ['no', 'name', 'dealerAccountId', 'ownerUserId', 'expectedValue', 'probability', 'expectedCloseDate', 'stage'],
    fields: [
      { name: 'no', auto: true }, { name: 'name', required: true, wide: true },
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', filter: dealerFilter },
      { name: 'expectedValue', type: 'money', required: true, min: 0 }, { name: 'probability', type: 'number', min: 0, noCreate: true },
      { name: 'expectedCloseDate', type: 'date', required: true, default: () => P.days(45) },
      { name: 'weighted', type: 'money', auto: true, render: (r) => money(weighted(r)) },
      { name: 'ownerUserId', type: 'user', auto: true }, { name: 'note', type: 'textarea' }, { name: 'stage', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { v.ownerUserId = P.session.userId; v.probability = PROB.NEW; },
    extraKv: (r) => [r.leadId ? [P.tf('leadId'), P.linkTo('lead', r.leadId)] : null, r.lostReason ? [P.tf('lostReason'), r.lostReason] : null],
    commands: [
      advance('qualify', ['NEW'], 'QUALIFYING'), advance('propose', ['QUALIFYING'], 'PROPOSAL'), advance('negotiate', ['PROPOSAL'], 'NEGOTIATION'),
      advance('win', ['PROPOSAL', 'NEGOTIATION'], 'WON', { confirm: true, primary: true }),
      { name: 'lose', from: STAGES, to: 'LOST', perm: 'crm.update', reason: true, danger: true, run: (r, i) => { r.probability = 0; r.closedAt = P.today(); r.lostReason = i.reason; } },
    ],
    tabs: [{
      key: 'quotations', count: (r) => P.where('quotations', (q) => q.opportunityId === r.id).length,
      render: (r) => UI.section(null, P.rel('quotation', P.where('quotations', (q) => q.opportunityId === r.id), ['no', 'validUntil', 'total', 'status'], { search: false }),
        [r.dealerAccountId && STAGES.includes(r.stage) && P.can('crm.create') ? UI.btn('+ ' + P.t('opp.newQuote'), () => P.createEntity('quotation', { dealerAccountId: r.dealerAccountId, opportunityId: r.id }), 'primary') : null]),
    }],
  });

  const oppCard = (o) => h('a', { class: 'card', href: P.href('opportunity', o.id) },
    h('div', { class: 'card-title' }, o.name),
    h('div', { class: 'card-row' }, h('span', { class: 'muted' }, o.dealerAccountId ? P.labelOf('dealerAccounts', o.dealerAccountId) : P.userName(o.ownerUserId)), h('strong', null, P.fmt.compact(o.expectedValue))),
    h('div', { class: 'card-row' }, h('span', { class: 'muted' }, P.fmt.date(o.expectedCloseDate)), h('span', { class: 'muted' }, prob(o) + '%')));
  function pipelinePage() {
    const rows = P.where('salesOpportunities', seesCrm);
    const open = rows.filter((o) => STAGES.includes(o.stage));
    const won = rows.filter((o) => o.stage === 'WON'), lost = rows.filter((o) => o.stage === 'LOST');
    const byStage = P.groupBy(open, 'stage'), byMonth = P.groupBy(open, (o) => (o.expectedCloseDate || '').slice(0, 7));
    const column = (s) => UI.section(P.ts(s) + ' · ' + P.fmt.compact(P.sum(byStage[s] || [], 'expectedValue')), (byStage[s] || []).length ? byStage[s].map(oppCard) : UI.empty());
    return UI.page({
      title: P.t('pipe.title'), subtitle: P.t('pipe.sub'),
      actions: [P.can('crm.create') ? UI.btn('+ ' + P.t('ent.opportunity'), () => P.createEntity('opportunity'), 'primary') : null],
      body: [
        UI.stats(UI.stat(P.t('pipe.open'), P.fmt.compact(P.sum(open, 'expectedValue')), P.t('c.rows', { n: open.length })), UI.stat(P.t('pipe.weighted'), P.fmt.compact(P.sum(open, weighted)), P.t('c.estimate'), 'info'),
          UI.stat(P.t('pipe.won'), P.fmt.compact(P.sum(won, 'expectedValue')), null, 'good'), UI.stat(P.t('pipe.winRate'), won.length + lost.length ? P.fmt.pct(won.length / (won.length + lost.length)) : '—')),
        UI.section(P.t('pipe.board'), UI.grid(4, STAGES.map(column))),
        UI.grid(2,
          UI.section(P.t('pipe.byStage'), UI.bars(STAGES.map((s) => ({ label: P.ts(s), value: P.sum(byStage[s] || [], 'expectedValue') })), { fmt: P.fmt.compact })),
          UI.section(P.t('pipe.forecast'), Object.keys(byMonth).length ? UI.bars(Object.keys(byMonth).sort().map((m) => ({ label: m, value: P.sum(byMonth[m], weighted), kind: 'good' })), { fmt: P.fmt.compact }) : UI.empty())),
      ],
    });
  }
  P.page({ path: 'pipeline', perm: 'crm.read', render: pipelinePage, nav: { section: 'sales', order: 1, label: 'pipe.title' } });

  // ---- quotations ---------------------------------------------------------
  const notExpired = (r) => { if (r.validUntil < P.today()) P.fail('QUOTATION_EXPIRED', { date: P.fmt.date(r.validUntil) }); };
  P.entity({
    key: 'quotation', collection: 'quotations', path: 'quotations', nav: { section: 'sales', order: 4 }, subtitle: 'quo.sub',
    perm: { read: 'crm.read', create: 'crm.create', update: 'crm.update' },
    title: (r) => r.no, sub: (r) => P.labelOf('dealerAccounts', r.dealerAccountId), scope: seesDealer, statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'SENT', 'ACCEPTED', 'CONVERTED'],
    number: { field: 'no', prefix: 'BG' }, editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'dealerAccountId', 'validUntil', 'total', 'createdBy', 'status'],
    fields: [
      { name: 'no', auto: true },
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: dealerFilter, onChange: repriceAll },
      { name: 'opportunityId', type: 'ref', collection: 'salesOpportunities', filter: (o, v) => STAGES.includes(o.stage) && (!v.dealerAccountId || o.dealerAccountId === v.dealerAccountId) },
      { name: 'validUntil', type: 'date', required: true, default: () => P.days(15) }, { name: 'note', type: 'textarea' },
      linesField(false),
    ].concat(moneyFields(), [{ name: 'salesOrderId', type: 'ref', collection: 'salesOrders', auto: true }, { name: 'createdBy', type: 'user', auto: true }, { name: 'status', type: 'select', auto: true }]),
    beforeCreate: (v) => { prepareDoc(v); checkAgentScope(P.session.userId, v.lines); },
    beforeUpdate: (v) => { prepareDoc(v); },
    afterUpdate: recalc('quotations'),
    commands: [
      { name: 'send', from: ['DRAFT'], to: 'SENT', perm: 'crm.update', primary: true, guard: (r) => { notExpired(r); checkPriceFloor(r); }, run: (r) => { r.sentAt = P.now(); } },
      { name: 'accept', from: ['SENT'], to: 'ACCEPTED', perm: 'crm.update', primary: true, guard: notExpired, run: (r) => { r.acceptedAt = P.now(); } },
      { name: 'convert', from: ['ACCEPTED'], to: 'CONVERTED', perm: 'sales_order.create', primary: true,
        run: (r) => { r.salesOrderId = svc.sales.createOrder({ dealerAccountId: r.dealerAccountId, lines: r.lines, note: r.note, quotationId: r.id, source: 'QUOTATION' }, 'quotation:' + r.id).id; } },
      { name: 'decline', from: ['SENT'], to: 'REJECTED', perm: 'crm.update', reason: true, danger: true },
      { name: 'expire', from: ['DRAFT', 'SENT'], to: 'EXPIRED', perm: 'crm.update', confirm: true },
      { name: 'revise', from: ['SENT', 'EXPIRED', 'REJECTED'], to: 'DRAFT', perm: 'crm.update', form: () => [{ name: 'validUntil', type: 'date', required: true, default: () => P.days(15) }], run: (r, i) => { r.validUntil = i.validUntil; } },
    ],
  });
  P.onBoot(() => { for (const q of (P.db.quotations || []).filter((x) => x.status === 'SENT' && x.validUntil < P.today())) q.status = 'EXPIRED'; });

  // ---- sales orders -------------------------------------------------------
  const ORDER_STATES = ['DRAFT', 'PENDING_APPROVAL', 'CONFIRMED', 'ALLOCATED', 'PARTIALLY_DELIVERED', 'DELIVERED', 'INVOICED', 'COMPLETED'];
  const HOLD_PERM = { SALES_DISCOUNT: 'pricing.approve_discount', LICENSE_EXCEPTION: 'sales_order.approve', CREDIT_OVERRIDE: 'finance.approve_credit' };
  const pendingApprovals = (orderId) => P.where('approvalRequests', (a) => a.entityId === orderId && a.status === 'PENDING');
  const deliveriesOf = (orderId) => P.where('deliveries', (d) => d.salesOrderId === orderId && d.status !== 'CANCELLED');
  const invoicesOf = (orderId) => P.where('customerInvoices', (i) => i.salesOrderId === orderId && i.status !== 'CANCELLED');
  const qtyByProduct = (lines) => lines.reduce((m, l) => { m[l.productId] = (m[l.productId] || 0) + l.qty; return m; }, {});
  const licensedOnly = (o) => o.lines.filter((l) => product(l.productId).prescription || product(l.productId).restricted);
  const unregistered = (o) => o.lines.filter((l) => !svc.reg.valid(l.productId));
  const sellerFor = (dealerId) => (P.dataScope() === 'assigned' ? P.session.userId : (svc.dealer.primary(dealerId) || {}).assigneeUserId || P.session.userId);

  function fulfilment(o) {
    const dls = deliveriesOf(o.id);
    const ordered = qtyByProduct(o.lines), reserved = qtyByProduct(svc.inv.reservations('salesOrder', o.id));
    const planned = qtyByProduct(dls.flatMap((d) => d.lines)), delivered = qtyByProduct(dls.filter((d) => d.status === 'DELIVERED').flatMap((d) => d.lines));
    return Object.keys(ordered).map((productId) => ({ productId, ordered: ordered[productId], reserved: reserved[productId] || 0, planned: planned[productId] || 0, delivered: delivered[productId] || 0, open: ordered[productId] - (reserved[productId] || 0) - (planned[productId] || 0) }));
  }
  function prepareOrder(vals) {
    const dealer = prepareDoc(vals);
    vals.salesUserId = vals.salesUserId || sellerFor(dealer.id);
    checkAgentScope(vals.salesUserId, vals.lines);
    vals.orderDate = vals.orderDate || P.today();
    vals.warehouseId = vals.warehouseId || defaultWarehouse();
    vals.legalEntityId = vals.legalEntityId || (P.get('warehouses', vals.warehouseId) || {}).legalEntityId || 'le1';
    vals.paymentTermDays = vals.paymentTermDays == null ? (dealer.paymentTermDays == null ? 30 : dealer.paymentTermDays) : vals.paymentTermDays;
    return dealer;
  }
  function hardChecks(o) {
    const dealer = P.get('dealerAccounts', o.dealerAccountId);
    if (!dealer) P.fail('NOT_FOUND');
    if (!['ACTIVE', 'REACTIVATED'].includes(dealer.status)) P.fail('DEALER_NOT_ACTIVE', { dealer: dealer.name, status: P.ts(dealer.status) });
    if (!o.lines.length) P.fail('NO_LINES');
    checkAgentScope(o.salesUserId, o.lines);
    checkPriceFloor(o);
    const noReg = unregistered(o);
    if (noReg.length && P.setting('registrationBlock', 'HARD') === 'HARD') P.fail('REGISTRATION_INVALID', { product: pname(noReg[0].productId) });
    if (P.setting('licenseBlock', 'APPROVAL') === 'HARD' && licensedOnly(o).length && !svc.reg.licenseValid(dealer.id)) P.fail('LICENSE_INVALID');
    return dealer;
  }
  function holdsFor(o, dealer) {
    const out = [];
    const pct = Math.max(0, ...o.lines.map((l) => l.discountPct || 0)), limit = P.setting('discountApprovalPct', 8);
    if (pct > limit) out.push({ type: 'SALES_DISCOUNT', params: { pct, limit } });
    const controlled = licensedOnly(o);
    if (P.setting('licenseBlock', 'APPROVAL') === 'APPROVAL' && controlled.length && !svc.reg.licenseValid(dealer.id)) out.push({ type: 'LICENSE_EXCEPTION', params: { products: controlled.map((l) => product(l.productId).code).join(', ') } });
    const exposure = svc.fin.exposure(dealer.id), overdue = svc.fin.overdue(dealer.id);
    if (P.setting('creditCheck', true) && (exposure + o.total > (dealer.creditLimit || 0) || overdue > 0)) out.push({ type: 'CREDIT_OVERRIDE', params: { exposure: money(exposure), total: money(o.total), limit: money(dealer.creditLimit || 0), overdue: money(overdue) } });
    return out;
  }
  function confirmNow(o, dealer) {
    o.lines = o.lines.map((l) => Object.assign({}, l, { listPrice: priceOf(o.dealerAccountId, l.productId).price, priceListId: priceOf(o.dealerAccountId, l.productId).priceListId }));
    Object.assign(o, totals(o.lines));
    o.snapshot = { at: P.now(), paymentTermDays: o.paymentTermDays, currency: o.currency || 'VND', creditLimit: dealer.creditLimit || 0, exposure: svc.fin.exposure(dealer.id), priceListIds: [...new Set(o.lines.map((l) => l.priceListId).filter(Boolean))] };
    o.confirmedAt = P.now();
    o.confirmedBy = P.session.userId;
    o.status = 'CONFIRMED';
    P.update('salesOrders', o.id, {});
    P.emit('SalesOrderConfirmed', { salesOrderId: o.id, dealerAccountId: o.dealerAccountId });
    P.notify({ to: o.salesUserId, key: 'ntf.orderConfirmed', params: { no: o.no }, link: P.href('salesOrder', o.id) });
  }
  // runs every policy check; confirms when nothing is on hold, otherwise opens approval requests
  function submitOrder(o) {
    const dealer = hardChecks(o);
    const open = holdsFor(o, dealer).filter((x) => !(o.clearances || {})[x.type]);
    if (!open.length) { confirmNow(o, dealer); return 'CONFIRMED'; }
    const locale = P.tenant().defaultLocale || 'vi';
    for (const x of open) svc.approval.request({ type: x.type, entityKey: 'salesOrder', entityId: o.id, title: o.no + ' · ' + dealer.name, amount: o.total, note: P.t('so.hold.' + x.type, x.params, locale), perm: HOLD_PERM[x.type] });
    return 'PENDING_APPROVAL';
  }
  function onApproved(req) {
    const o = P.get('salesOrders', req.entityId);
    if (!o || o.status !== 'PENDING_APPROVAL') return;
    o.clearances = Object.assign({}, o.clearances, { [req.type]: { by: P.session.userId, at: P.now(), requestId: req.id } });
    P.update('salesOrders', o.id, {});
    if (pendingApprovals(o.id).length) return;
    P.setStatus('salesOrders', o.id, submitOrder(o), 'approve');
  }
  function onRejected(req) {
    const o = P.get('salesOrders', req.entityId);
    if (!o || o.status !== 'PENDING_APPROVAL') return;
    o.clearances = {};
    P.setStatus('salesOrders', o.id, 'DRAFT', 'reject', req.decisionReason);
    P.notify({ to: o.salesUserId, key: 'ntf.orderReturned', params: { no: o.no }, link: P.href('salesOrder', o.id) });
  }
  for (const type of Object.keys(HOLD_PERM)) svc.approval.handle(type, { approved: onApproved, rejected: onRejected });

  const allocLine = (o, x, partial) => {
    const wh = stockWh(x.productId, o.warehouseId);
    const qty = partial ? Math.min(x.open, svc.inv.available(x.productId, wh)) : x.open;
    return qty > 0 ? svc.inv.allocateFEFO(x.productId, qty, wh) : [];
  };
  function allocate(o, partial) {
    const open = fulfilment(o).filter((x) => x.open > 0);
    if (!open.length) P.fail('NOTHING_TO_ALLOCATE');
    const picks = open.flatMap((x) => allocLine(o, x, partial));
    if (!picks.length) P.fail('INSUFFICIENT_STOCK', { lot: pname(open[0].productId), onHand: P.fmt.num(0), requested: P.fmt.num(open[0].open) });
    svc.inv.reserve('salesOrder', o.id, picks);
    o.allocatedAt = P.now();
    return picks;
  }
  // order status follows deliveries, invoices and receipts
  function syncFulfilment(orderId, cmd) {
    const o = P.get('salesOrders', orderId);
    if (!o || !['CONFIRMED', 'ALLOCATED', 'PARTIALLY_DELIVERED', 'DELIVERED', 'INVOICED'].includes(o.status)) return o;
    const f = fulfilment(o), invs = invoicesOf(o.id);
    const full = f.every((x) => x.delivered >= x.ordered), some = f.some((x) => x.delivered > 0);
    const invoiced = full && deliveriesOf(o.id).every((d) => invs.some((i) => i.deliveryId === d.id));
    const paid = invoiced && invs.every((i) => i.status === 'PAID');
    const next = paid ? 'COMPLETED' : invoiced ? 'INVOICED' : full ? 'DELIVERED' : some ? 'PARTIALLY_DELIVERED' : o.status;
    if (next !== o.status) P.setStatus('salesOrders', o.id, next, cmd);
    return o;
  }
  const orderOfInvoice = (invoiceId) => (P.get('customerInvoices', invoiceId) || {}).salesOrderId;
  P.on('CustomerInvoicePosted', (e) => syncFulfilment(orderOfInvoice(e.invoiceId), 'invoice'));
  P.on('CustomerPaymentReceived', (e) => syncFulfilment(orderOfInvoice(e.invoiceId), 'paid'));

  svc.sales = {
    totals, fulfilment, syncFulfilment, lineFields, availableFor,
    visible: (order) => !!order && P.canSeeDealer(order.dealerAccountId),
    // values: { dealerAccountId, lines:[{productId, qty, price?, discountPct?, taxPct?}], warehouseId?, requestedDate?, note?, source? }
    createOrder(values, key) {
      if (key) { const dup = P.find('salesOrders', (o) => o.idempotencyKey === key); if (dup) return dup; }
      if (!P.can('portal.order')) P.requireCan('sales_order.create');
      const vals = Object.assign({}, values);
      prepareOrder(vals);
      const row = P.insert('salesOrders', Object.assign(vals, { no: P.nextNo('SO'), status: 'DRAFT', idempotencyKey: key || null, source: values.source || P.session.app, statusHistory: created('DRAFT') }));
      P.audit('SALESORDER.CREATE', 'salesOrder', row.id, { key: key || null });
      return row;
    },
    // returns the order, now CONFIRMED or PENDING_APPROVAL
    confirm(orderId) {
      const o = P.get('salesOrders', orderId);
      if (!svc.sales.visible(o)) P.fail('NOT_FOUND');
      if (!P.can('portal.order')) P.requireCan('sales_order.create');
      if (o.status !== 'DRAFT') P.fail('INVALID_TRANSITION', { from: P.ts(o.status), cmd: P.t('cmd.salesOrder.submit') });
      const next = submitOrder(o);
      P.setStatus('salesOrders', o.id, next, 'submit');
      P.audit('SALESORDER.SUBMIT', 'salesOrder', o.id, { from: 'DRAFT', to: next });
      return o;
    },
  };

  const noDeliveries = (r) => { const n = deliveriesOf(r.id).length; if (n) P.fail('ORDER_HAS_DELIVERY', { n }); };
  function orderBanner(r) {
    const notes = [];
    const dealer = P.get('dealerAccounts', r.dealerAccountId);
    const types = (list) => list.map((x) => P.t('apr.type.' + x.type)).join(', ');
    if (r.status === 'PENDING_APPROVAL' && pendingApprovals(r.id).length) notes.push(UI.note(P.t('so.pending', { types: types(pendingApprovals(r.id)) }), 'warn'));
    if (r.status !== 'DRAFT' || !dealer) return notes;
    try { hardChecks(r); } catch (e) { if (!e.domain) throw e; notes.push(UI.note(P.errText(e), 'bad')); }
    const holds = holdsFor(r, dealer);
    if (holds.length) notes.push(UI.note([P.t('so.willNeed', { types: types(holds) }), h('ul', null, holds.map((x) => h('li', null, P.t('so.hold.' + x.type, x.params))))], 'warn'));
    const noReg = unregistered(r);
    if (noReg.length && P.setting('registrationBlock', 'HARD') !== 'HARD') notes.push(UI.note(P.t('so.regSoft', { products: noReg.map((l) => pname(l.productId)).join(', ') }), 'warn'));
    return notes;
  }
  const plainTable = (key, rows, cols) => UI.table({ key, rows, cols, search: false, pageSize: 50 });
  const col = (key, label, render, align) => ({ key, label, render, align });
  function allocationTab(r) {
    const lot = (x) => P.get('inventoryLots', x.lotId) || {};
    return [
      UI.section(P.t('so.fulfilment'), plainTable('ful:' + r.id, fulfilment(r), [
        col('productId', () => P.tf('productId'), (x) => pname(x.productId)), col('ordered', () => P.t('so.ordered'), (x) => P.fmt.num(x.ordered), 'right'), col('reserved', () => P.t('so.reserved'), (x) => P.fmt.num(x.reserved), 'right'),
        col('planned', () => P.t('so.planned'), (x) => P.fmt.num(x.planned), 'right'), col('delivered', () => P.t('so.delivered'), (x) => P.fmt.num(x.delivered), 'right'),
        col('open', () => P.t('so.open'), (x) => (x.open > 0 ? UI.badge('OPEN', P.fmt.num(x.open), 'warn') : P.fmt.num(0)), 'right'),
      ])),
      UI.section(P.t('so.reservations'), plainTable('res:' + r.id, svc.inv.reservations('salesOrder', r.id), [
        col('productId', () => P.tf('productId'), (x) => pname(x.productId)), col('lotId', () => P.tf('lotNo'), (x) => P.linkTo('inventoryLot', x.lotId, lot(x).lotNo) || lot(x).lotNo),
        col('expiryDate', () => P.tf('expiryDate'), (x) => P.fmt.date(lot(x).expiryDate)), col('status', () => P.tf('status'), (x) => UI.badge(lot(x).status)), col('qty', () => P.tf('qty'), (x) => P.fmt.num(x.qty), 'right'),
      ])),
    ];
  }
  const deliveryTable = (r) => plainTable('sodl:' + r.id, P.where('deliveries', (d) => d.salesOrderId === r.id), [
    col('no', () => P.tf('no'), (d) => P.linkTo('delivery', d.id, d.no) || d.no), col('plannedDate', () => P.tf('date'), (d) => P.fmt.date(d.deliveredAt || d.shippedAt || d.plannedDate)),
    col('qty', () => P.tf('qty'), (d) => P.fmt.num(P.sum(d.lines, 'qty')), 'right'), col('status', () => P.tf('status'), (d) => UI.badge(d.status)),
  ]);
  const invoiceTable = (key, rows) => plainTable(key, rows, [
    col('no', () => P.tf('no'), (i) => P.linkTo('customerInvoice', i.id, i.no) || i.no), col('date', () => P.tf('date'), (i) => P.fmt.date(i.date)), col('dueDate', () => P.tf('dueDate'), (i) => P.fmt.date(i.dueDate)),
    col('total', () => P.tf('total'), (i) => money(i.total), 'right'), col('paid', () => P.tf('paid'), (i) => money(i.paid), 'right'), col('outstanding', () => P.tf('outstanding'), (i) => money(svc.fin.outstanding(i)), 'right'), col('status', () => P.tf('status'), (i) => UI.badge(i.status)),
  ]);
  const approvalTable = (r) => plainTable('soapr:' + r.id, P.where('approvalRequests', (a) => a.entityId === r.id), [
    col('no', () => P.tf('no'), (a) => a.no), col('type', () => P.tf('type'), (a) => P.t('apr.type.' + a.type)), col('note', () => P.tf('note'), (a) => a.note), col('requestedBy', () => P.tf('requestedBy'), (a) => P.userName(a.requestedBy)),
    col('status', () => P.tf('status'), (a) => UI.badge(a.status)), col('decidedBy', () => P.tf('decidedBy'), (a) => P.userName(a.decidedBy)), col('decisionReason', () => P.tf('decisionReason'), (a) => a.decisionReason),
  ]);

  P.entity({
    key: 'salesOrder', collection: 'salesOrders', path: 'sales-orders', nav: { section: 'sales', order: 5 }, subtitle: 'so.sub',
    perm: { read: 'sales_order.read', create: 'sales_order.create', update: 'sales_order.create' },
    title: (r) => r.no, sub: (r) => P.labelOf('dealerAccounts', r.dealerAccountId), scope: seesDealer, statusField: 'status', initial: 'DRAFT', states: ORDER_STATES,
    number: { field: 'no', prefix: 'SO' }, editable: (r) => r.status === 'DRAFT', rowClass: (r) => (r.status === 'PENDING_APPROVAL' ? 'row-warn' : ''),
    columns: ['no', 'dealerAccountId', 'orderDate', 'salesUserId', 'total', 'status'],
    fields: [
      { name: 'no', auto: true },
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: dealerFilter, onChange: repriceAll },
      { name: 'orderDate', type: 'date', required: true, default: () => P.today() }, { name: 'requestedDate', type: 'date' },
      { name: 'warehouseId', type: 'ref', collection: 'warehouses', required: true, filter: (w) => w.type === 'FINISHED', default: defaultWarehouse },
      { name: 'salesUserId', type: 'user', auto: true }, { name: 'legalEntityId', type: 'ref', collection: 'legalEntities', auto: true }, { name: 'paymentTermDays', type: 'number', auto: true },
      { name: 'note', type: 'textarea' },
      linesField(true),
    ].concat(moneyFields(), [{ name: 'quotationId', type: 'ref', collection: 'quotations', auto: true }, { name: 'status', type: 'select', auto: true }]),
    beforeCreate: (v) => { prepareOrder(v); v.source = P.session.app; },
    beforeUpdate: (v) => { prepareOrder(v); },
    afterUpdate: recalc('salesOrders', { clearances: {} }),
    banner: orderBanner,
    extraKv: (r) => {
      const d = P.get('dealerAccounts', r.dealerAccountId) || {};
      return [P.canAny(['finance.read', 'finance.read_ar', 'sales_order.read']) ? [P.tf('creditLimit'), P.t('so.credit', { exposure: money(svc.fin.exposure(d.id)), limit: money(d.creditLimit || 0) })] : null, r.confirmedAt ? [P.tf('confirmedAt'), P.fmt.datetime(r.confirmedAt)] : null];
    },
    overview: (r) => (r.snapshot ? UI.section(P.t('so.snapshot'), UI.kv([[P.tf('paymentTermDays'), r.snapshot.paymentTermDays], [P.tf('currency'), r.snapshot.currency], [P.tf('creditLimit'), money(r.snapshot.creditLimit)], [P.t('so.priceList'), r.snapshot.priceListIds.map((id) => P.labelOf('priceLists', id)).join(', ')]])) : null),
    commands: [
      { name: 'submit', from: ['DRAFT'], perm: 'sales_order.create', primary: true, run: (r) => { r.status = submitOrder(r); }, to: (r) => r.status },
      { name: 'confirm', from: ['PENDING_APPROVAL'], perm: 'sales_order.confirm', show: (r) => !pendingApprovals(r.id).length,
        guard: (r) => { const n = pendingApprovals(r.id).length; if (n) P.fail('APPROVAL_PENDING', { n }); }, run: (r) => { r.status = submitOrder(r); }, to: (r) => r.status },
      { name: 'revise', from: ['PENDING_APPROVAL'], to: 'DRAFT', perm: 'sales_order.create', reason: true, run: (r) => { r.clearances = {}; } },
      { name: 'allocate', from: ['CONFIRMED', 'ALLOCATED', 'PARTIALLY_DELIVERED'], perm: 'sales_order.allocate', primary: true, show: (r) => fulfilment(r).some((x) => x.open > 0),
        form: () => [{ name: 'partial', type: 'bool', checkLabel: P.t('so.partialAlloc'), wide: true }],
        run: (r, i) => { allocate(r, i.partial); }, to: (r) => (r.status === 'CONFIRMED' ? 'ALLOCATED' : null) },
      { name: 'deallocate', from: ['ALLOCATED', 'PARTIALLY_DELIVERED'], perm: 'sales_order.allocate', reason: true, show: (r) => svc.inv.reservations('salesOrder', r.id).length > 0,
        run: (r) => svc.inv.release('salesOrder', r.id), to: (r) => (r.status === 'ALLOCATED' && !deliveriesOf(r.id).length ? 'CONFIRMED' : null) },
      { name: 'complete', from: ['INVOICED'], to: 'COMPLETED', perm: 'sales_order.confirm', confirm: true },
      { name: 'cancel', from: ['DRAFT', 'PENDING_APPROVAL', 'CONFIRMED', 'ALLOCATED'], to: 'CANCELLED', perm: 'sales_order.create', reason: true, danger: true, guard: noDeliveries, run: (r) => svc.inv.release('salesOrder', r.id) },
    ],
    tabs: [
      { key: 'allocation', show: (r) => !['DRAFT', 'PENDING_APPROVAL'].includes(r.status), render: allocationTab },
      { key: 'deliveries', count: (r) => P.where('deliveries', (d) => d.salesOrderId === r.id).length, show: () => P.can('delivery.read'), render: (r) => UI.section(null, deliveryTable(r)) },
      { key: 'invoices', count: (r) => invoicesOf(r.id).length, render: (r) => UI.section(null, invoiceTable('soinv:' + r.id, invoicesOf(r.id))) },
      { key: 'approvals', count: (r) => P.where('approvalRequests', (a) => a.entityId === r.id).length, render: (r) => UI.section(null, approvalTable(r)) },
    ],
  });

  if (P.entities.dealerAccount) P.entities.dealerAccount.tabs.push({
    key: 'orders', count: (r) => P.where('salesOrders', (o) => o.dealerAccountId === r.id).length, show: () => P.can('sales_order.read'),
    render: (r) => UI.section(null, P.rel('salesOrder', P.where('salesOrders', (o) => o.dealerAccountId === r.id), ['no', 'orderDate', 'salesUserId', 'total', 'status'], { search: false }),
      [P.can('sales_order.create') && dealerFilter(r) ? UI.btn('+ ' + P.t('ent.salesOrder'), () => P.createEntity('salesOrder', { dealerAccountId: r.id }), 'primary') : null]),
  });

  // ---- sales returns ------------------------------------------------------
  const returnedQty = (deliveryId, lotId) => P.sum(P.where('salesReturns', (x) => x.deliveryId === deliveryId && x.lotId === lotId && x.status !== 'REJECTED'), 'qty');
  const deliveredLines = (orderId) => P.where('deliveries', (d) => d.salesOrderId === orderId && d.status === 'DELIVERED').flatMap((d) => d.lines.map((l) => ({ delivery: d, line: l })));
  const sourceOption = (x) => ({ value: x.delivery.id + '|' + x.line.lotId, label: P.t('ret.line', { delivery: x.delivery.no, product: pname(x.line.productId), lot: (P.get('inventoryLots', x.line.lotId) || {}).lotNo || '', qty: P.fmt.num(x.line.qty) }) });
  function prepareReturn(v) {
    const order = P.get('salesOrders', v.salesOrderId);
    if (!svc.sales.visible(order)) P.fail('NOT_FOUND');
    const src = deliveredLines(order.id).find((x) => x.delivery.id + '|' + x.line.lotId === v.sourceLine);
    if (!src) P.fail('NOT_FOUND');
    const max = src.line.qty - returnedQty(src.delivery.id, src.line.lotId);
    if (!(v.qty > 0) || v.qty > max) P.fail('RETURN_EXCEEDS', { max: P.fmt.num(max) });
    const sold = order.lines.find((l) => l.productId === src.line.productId) || { price: 0 };
    Object.assign(v, { dealerAccountId: order.dealerAccountId, deliveryId: src.delivery.id, productId: src.line.productId, lotId: src.line.lotId, currency: order.currency || 'VND' });
    v.creditAmount = Math.round(lineNet({ qty: v.qty, price: sold.price, discountPct: sold.discountPct }) * (1 + (sold.taxPct || 0) / 100));
    delete v.sourceLine;
  }
  function receiveReturn(r) {
    const origin = P.get('inventoryLots', r.lotId);
    if (!origin) P.fail('NOT_FOUND');
    const n = P.where('inventoryLots', (l) => l.parentLotId === origin.id).length + 1;
    const lot = svc.inv.createLot({ lotNo: origin.lotNo + '-R' + n, productId: origin.productId, warehouseId: origin.warehouseId, uom: origin.uom, mfgDate: origin.mfgDate, expiryDate: origin.expiryDate, unitCost: origin.unitCost, batchId: origin.batchId || null, parentLotId: origin.id, sourceType: 'salesReturn', sourceId: r.id });
    svc.inv.post({ type: 'RETURN_CUSTOMER', warehouseId: lot.warehouseId, sourceType: 'salesReturn', sourceId: r.id, lines: [{ lotId: lot.id, qty: r.qty }], note: r.no, key: 'return:' + r.id });
    r.returnLotId = lot.id;
    r.receivedAt = P.now();
  }
  P.entity({
    key: 'salesReturn', collection: 'salesReturns', path: 'sales-returns', nav: { section: 'sales', order: 8 }, subtitle: 'ret.sub', edit: false,
    perm: { read: 'sales_order.read', create: 'sales_order.create' },
    title: (r) => r.no, sub: (r) => P.labelOf('dealerAccounts', r.dealerAccountId), scope: seesDealer, statusField: 'status', initial: 'REQUESTED', states: ['REQUESTED', 'APPROVED', 'RECEIVED', 'CREDITED'],
    number: { field: 'no', prefix: 'TL' },
    columns: ['no', 'dealerAccountId', 'salesOrderId', 'productId', 'qty', 'returnReason', 'creditAmount', 'status'],
    fields: [
      { name: 'no', auto: true },
      { name: 'salesOrderId', type: 'ref', collection: 'salesOrders', required: true, filter: (o) => seesDealer(o) && deliveredLines(o.id).length > 0 },
      { name: 'sourceLine', type: 'select', required: true, hidden: true, wide: true, options: (v) => (v.salesOrderId ? deliveredLines(v.salesOrderId).map(sourceOption) : []) },
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', auto: true }, { name: 'deliveryId', type: 'ref', collection: 'deliveries', auto: true },
      { name: 'productId', type: 'ref', collection: 'products', auto: true }, { name: 'lotId', type: 'ref', collection: 'inventoryLots', auto: true, optionLabel: (l) => l.lotNo },
      { name: 'qty', type: 'number', required: true, min: 1 },
      { name: 'returnReason', type: 'select', options: ['DAMAGED', 'NEAR_EXPIRY', 'WRONG_ITEM', 'QUALITY_ISSUE', 'RECALL_RETURN', 'OTHER'], required: true, default: 'DAMAGED' },
      { name: 'note', type: 'textarea' }, { name: 'creditAmount', type: 'money', auto: true }, { name: 'creditNoteNo', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: prepareReturn,
    afterCreate: (r) => P.notify({ role: 'AREA_MANAGER', key: 'ntf.returnRequested', params: { no: r.no }, link: P.href('salesReturn', r.id) }),
    banner: (r) => (r.returnLotId ? UI.note([P.t('ret.hold', { lot: (P.get('inventoryLots', r.returnLotId) || {}).lotNo || '' }), ' ', UI.badge((P.get('inventoryLots', r.returnLotId) || {}).status)], 'warn') : null),
    commands: [
      { name: 'approve', from: ['REQUESTED'], to: 'APPROVED', perm: 'sales_order.approve', sod: ['createdBy'], primary: true },
      { name: 'reject', from: ['REQUESTED'], to: 'REJECTED', perm: 'sales_order.approve', reason: true, danger: true },
      { name: 'receive', from: ['APPROVED'], to: 'RECEIVED', perm: 'inventory.receive', primary: true, confirm: true, run: receiveReturn },
      { name: 'credit', from: ['RECEIVED'], to: 'CREDITED', perm: 'finance.invoice.create', primary: true,
        form: () => [{ name: 'creditAmount', type: 'money', required: true, min: 0 }], values: (r) => ({ creditAmount: r.creditAmount }),
        run: (r, i) => { r.creditAmount = i.creditAmount; r.creditNoteNo = P.nextNo('GT'); r.creditedAt = P.now(); P.emit('SalesReturnCredited', { salesReturnId: r.id, dealerAccountId: r.dealerAccountId, amount: r.creditAmount }); } },
    ],
  });

  // ---- sales targets ------------------------------------------------------
  const sellerOfInvoice = (i) => (P.get('salesOrders', i.salesOrderId) || {}).salesUserId;
  const achieved = (userId, month) => P.sum(P.where('customerInvoices', (i) => i.status !== 'CANCELLED' && (i.date || '').slice(0, 7) === month && sellerOfInvoice(i) === userId), (i) => i.subtotal - (i.discount || 0));
  const ratio = (r) => (r.targetAmount ? achieved(r.userId, r.month) / r.targetAmount : 0);
  const progress = (r) => { const x = ratio(r); return h('div', { class: 'score' }, h('div', { class: 'score-track' }, h('div', { class: 'score-fill bar-' + (x >= 1 ? 'good' : x >= 0.6 ? 'warn' : 'bad'), style: 'width:' + Math.min(100, Math.round(x * 100)) + '%' })), h('span', { class: 'score-num', style: 'width:44px' }, P.fmt.pct(x))); };
  const sellers = () => P.usersInTenant().filter((u) => (P.membership(u.id).roles || []).some((x) => ['SALES_REP', 'INDEPENDENT_AGENT', 'AREA_MANAGER'].includes(x)));
  function targetBoard(rows) {
    const month = monthCode(0), now = rows.filter((r) => r.month === month);
    const target = P.sum(now, 'targetAmount'), done = P.sum(now, (r) => achieved(r.userId, r.month));
    return UI.section(P.t('tgt.month', { month }), [
      UI.stats(UI.stat(P.t('tgt.team'), P.fmt.compact(target)), UI.stat(P.t('tgt.done'), P.fmt.compact(done), null, 'good'), UI.stat(P.tf('progress'), target ? P.fmt.pct(done / target) : '—', null, 'info')),
      now.length ? UI.bars(now.map((r) => ({ label: P.userName(r.userId), value: Math.round(ratio(r) * 100), kind: ratio(r) >= 1 ? 'good' : ratio(r) >= 0.6 ? 'warn' : 'bad' })), { fmt: (v) => v + '%' }) : UI.empty(),
    ]);
  }
  P.entity({
    key: 'salesTarget', collection: 'salesTargets', path: 'sales-targets', nav: { section: 'sales', order: 9 }, subtitle: 'tgt.sub', detail: false,
    perm: { read: 'target.read', create: 'target.manage', update: 'target.manage' },
    title: (r) => P.userName(r.userId) + ' ' + r.month, scope: (r) => seesOwner(r.userId), listTop: targetBoard,
    columns: [{ key: 'month', label: () => P.tf('month') }, { key: 'userId', label: () => P.tf('salesUserId'), render: (r) => P.userName(r.userId), text: (r) => P.userName(r.userId) }, 'targetAmount', 'achieved', 'progress'],
    fields: [
      { name: 'userId', label: () => P.tf('salesUserId'), type: 'select', required: true, options: () => sellers().map((u) => ({ value: u.id, label: u.name })), render: (r) => P.userName(r.userId) },
      { name: 'month', type: 'select', required: true, options: () => [-1, 0, 1, 2].map((n) => ({ value: monthCode(n), label: monthCode(n) })), default: () => monthCode(0), render: (r) => r.month },
      { name: 'targetAmount', type: 'money', required: true, min: 0 },
      { name: 'achieved', type: 'money', auto: true, render: (r) => money(achieved(r.userId, r.month)) }, { name: 'progress', auto: true, render: progress },
    ],
    beforeCreate: (v) => { if (P.find('salesTargets', (t) => t.userId === v.userId && t.month === v.month)) P.fail('DUPLICATE', { what: P.userName(v.userId) + ' ' + v.month }); },
  });

  // ---- sample data --------------------------------------------------------
  const S = P.store.seed, D = P.days;
  const line = (productId, qty, price, discountPct) => ({ productId, qty, price, discountPct: discountPct || 0, taxPct: 5 });
  S('leads', [
    { id: 'ld1', no: 'LD-2611-0001', name: 'Trại heo Phú Tân', contactName: 'Trương Văn Phú', phone: '0907 000 111', province: 'An Giang', territoryId: 'tr_mk', leadSource: 'FIELD_VISIT', interest: 'Kháng sinh hô hấp cho trại 800 nái', ownerUserId: 'u_s1', status: 'NEW' },
    { id: 'ld2', no: 'LD-2611-0002', name: 'Cửa hàng Thú Y Ngọc Hân', contactName: 'Lê Ngọc Hân', phone: '0918 000 222', province: 'Trà Vinh', territoryId: 'tr_mk', leadSource: 'REFERRAL', interest: 'Muốn làm đại lý cấp 1 khu vực Càng Long', ownerUserId: 'u_s1', status: 'PROMISING' },
    { id: 'ld3', no: 'LD-2611-0003', name: 'Hợp tác xã Gà Đồi Tân Phú', contactName: 'Phạm Minh Trí', phone: '0933 000 333', province: 'Đồng Nai', territoryId: 'tr_se', leadSource: 'TRADE_EVENT', interest: 'Vắc-xin Newcastle và điện giải', ownerUserId: 'u_s2', status: 'CONTACTED' },
    { id: 'ld4', no: 'LD-2610-0009', name: 'Trại bò sữa Ea Kar', contactName: 'Y Bhiông Niê', phone: '0944 000 444', province: 'Đắk Lắk', territoryId: 'tr_ch', leadSource: 'COLD_CALL', interest: 'Trị ký sinh trùng định kỳ', ownerUserId: 'u_agent', status: 'NEW' },
  ]);
  const OP = (id, n, name, dealer, owner, stage, value, close, extra) => Object.assign({ id, no: 'OPP-2611-' + String(n).padStart(4, '0'), name, dealerAccountId: dealer, ownerUserId: owner, stage, probability: PROB[stage], expectedValue: value, expectedCloseDate: D(close), statusHistory: [] }, extra || {});
  S('salesOpportunities', [
    OP('op1', 1, 'Chương trình tiêm phòng quý tới', 'd2', 'u_s1', 'PROPOSAL', 180e6, 20), OP('op2', 2, 'Gói kháng sinh cho trại liên kết', 'd5', 'u_s1', 'NEGOTIATION', 320e6, 10),
    OP('op3', 3, 'Hợp đồng vắc-xin năm', 'd7', 'u_s2', 'QUALIFYING', 450e6, 45), OP('op4', 4, 'Mở rộng nhóm sát trùng', 'd8', 'u_s2', 'NEW', 90e6, 60),
    OP('op5', 5, 'Đơn mùa khô Tây Nguyên', 'd11', 'u_agent', 'PROPOSAL', 60e6, 25), OP('op6', 6, 'Đơn bổ sung Amoxi-K', 'd1', 'u_s1', 'WON', 150e6, -15, { closedAt: D(-15) }),
    OP('op7', 7, 'Thử nghiệm Enro-K tại trại gà', 'd9', 'u_s2', 'LOST', 40e6, -30, { closedAt: D(-28), lostReason: 'Đại lý chọn sản phẩm giá thấp hơn' }),
  ]);
  const QUO = (id, no, dealer, status, valid, by, lines, extra) => Object.assign({ id, no, dealerAccountId: dealer, status, validUntil: D(valid), currency: 'VND', createdBy: by, lines, statusHistory: [] }, totals(lines), extra || {});
  S('quotations', [
    QUO('q1', 'BG-2611-0004', 'd2', 'SENT', 10, 'u_s1', [line('p_tylo', 300, 122000), line('p_ade', 200, 74000)], { opportunityId: 'op1' }),
    QUO('q2', 'BG-2611-0006', 'd5', 'DRAFT', 15, 'u_s1', [line('p_amox', 150, 571000), line('p_enro', 80, 437000, 5)], { opportunityId: 'op2' }),
    QUO('q3', 'BG-2611-0002', 'd8', 'ACCEPTED', 5, 'u_s2', [line('p_iver', 200, 86500)]),
  ]);
  S('salesReturns', [{ id: 'rt1', no: 'TL-2611-0001', salesOrderId: 'so1', deliveryId: 'dl1', dealerAccountId: 'd1', productId: 'p_amox', lotId: 'l_amox_a', qty: 12, returnReason: 'DAMAGED', note: 'Rách bao bì khi bốc xếp', creditAmount: 7194600, currency: 'VND', status: 'REQUESTED', createdBy: 'u_s1', statusHistory: [] }]);
  const TG = (userId, offset, targetAmount) => ({ id: 'tg_' + userId + '_' + (offset + 1), userId, month: monthCode(offset), targetAmount });
  S('salesTargets', () => [TG('u_s1', 0, 450e6), TG('u_s2', 0, 380e6), TG('u_s3', 0, 80e6), TG('u_agent', 0, 120e6), TG('u_s1', -1, 420e6), TG('u_s2', -1, 360e6), TG('u_agent', -1, 110e6)]);
})(window.P);
