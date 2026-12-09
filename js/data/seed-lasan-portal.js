// Dealer portal data for the LaSan demo: two invented dealers that use the portal, with their orders, invoices, loyalty and support.
(function (P) {
  const S = P.store.seed, D = P.days;
  const TAG = 'lasan-portal-1';
  const PACK = { pack: TAG };
  const G = { global: true, pack: TAG };
  const L = (vi, en) => ({ vi, en });
  const t4 = (rows) => rows.map((r) => Object.assign({ tenantId: 't4' }, r));
  const ago = (hours) => new Date(Date.now() - hours * 36e5).toISOString();
  const months = (iso, n) => { const d = new Date(iso); d.setMonth(d.getMonth() + n); return d.toISOString(); };
  const dealerM = (account, roles) => [{ tenantId: 't4', type: 'DEALER', roles, status: 'ACTIVE', dealerAccountId: account }];

  S('users', [
    { id: 'u4_d5', name: 'Võ Văn Bảy', email: 'bay@batrithinh.example', locale: 'vi', memberships: dealerM('l4d5', ['DEALER_OWNER']) },
    { id: 'u4_d5s', name: 'Nguyễn Thị Mai', email: 'mai@batrithinh.example', locale: 'vi', memberships: dealerM('l4d5', ['DEALER_STAFF']) },
    { id: 'u4_d9', name: 'Lý Thị Út', email: 'ut@tomhoabinh.example', locale: 'vi', memberships: dealerM('l4d9', ['DEALER_OWNER']) },
  ], G);

  S('warehouses', t4([{ id: 'wh4_la', code: 'LS-LA', name: L('Kho thành phẩm Long An', 'Finished goods, Long An'), type: 'FINISHED', storage: 'AMBIENT', legalEntityId: 'le_t4_la' }]), PACK);

  const KEYS = ['asp', 'gw', 'cid', 'pk', 'stop', 'fb', 'lac', 'aqs', 'bg', 'nano', 'amin', 'emz', 'hp', 'lam', 'one'];
  const PRICE = { asp: 290000, gw: 325000, cid: 720000, pk: 320000, stop: 250000, fb: 360000, lac: 360000, aqs: 270000, bg: 380000, nano: 450000, amin: 225000, emz: 260000, hp: 135000, lam: 225000, one: 300000 };
  const LIQUID = new Set(['gw', 'cid', 'pk', 'fb', 'aqs', 'bg', 'nano', 'lam', 'one']);
  const uom = (k) => (LIQUID.has(k) ? 'CHAI' : 'GOI');
  S('inventoryLots', t4(KEYS.map((k, i) => ({ id: 'l4_' + k, lotNo: 'LS2610-' + String(i + 1).padStart(3, '0'), productId: 'p4_' + k, warehouseId: 'wh4_la', qty: k === 'stop' ? 60 : 900 + i * 40, uom: uom(k),
    mfgDate: D(-50 - i), expiryDate: D(k === 'pk' ? 75 : 650 - i * 5), status: 'RELEASED', unitCost: Math.round(PRICE[k] * 0.55 / 1000) * 1000, statusHistory: [] }))), PACK);

  const listItems = (factor) => KEYS.map((k) => ({ productId: 'p4_' + k, price: Math.round((PRICE[k] * factor) / 1000) * 1000 }));
  S('priceLists', t4([
    { id: 'pr4_base', code: 'LS-BG-2026', name: L('Bảng giá đại lý LaSan 2026', 'LaSan dealer price list 2026'), status: 'ACTIVE', validFrom: D(-90), validTo: D(275), currency: 'VND', items: listItems(0.85) },
    { id: 'pr4_strat', code: 'LS-BG-2026-CL', name: L('Bảng giá đại lý chiến lược LaSan', 'LaSan strategic dealer prices'), status: 'ACTIVE', validFrom: D(-90), validTo: D(275), currency: 'VND', classification: 'STRATEGIC', items: listItems(0.8) },
  ]), PACK);

  const line = (k, qty) => ({ productId: 'p4_' + k, qty, price: Math.round((PRICE[k] * 0.8) / 1000) * 1000, discountPct: 0, taxPct: 5 });
  const totals = (lines) => { const subtotal = P.sum(lines, (l) => l.qty * l.price), tax = Math.round(subtotal * 0.05); return { subtotal, discount: 0, tax, total: subtotal + tax }; };
  const ORDERS = [
    ['so4_1', 'SO-2610-0112', 'l4d5', 42, 'COMPLETED', 'u4_s2', [line('gw', 40), line('fb', 60), line('lac', 30)]],
    ['so4_2', 'SO-2611-0031', 'l4d5', 16, 'INVOICED', 'u4_s2', [line('asp', 50), line('stop', 40), line('one', 24)]],
    ['so4_3', 'SO-2612-0004', 'l4d5', 3, 'CONFIRMED', 'u4_s2', [line('cid', 12), line('aqs', 36)]],
    ['so4_4', 'SO-2610-0120', 'l4d9', 35, 'COMPLETED', 'u4_s3', [line('fb', 80), line('nano', 30), line('hp', 100)]],
    ['so4_5', 'SO-2612-0006', 'l4d9', 2, 'ALLOCATED', 'u4_s3', [line('stop', 30), line('emz', 40)]],
  ];
  S('salesOrders', t4(ORDERS.map(([id, no, dealer, days, status, user, lines]) => Object.assign({ id, no, dealerAccountId: dealer, orderDate: D(-days), status, salesUserId: user, warehouseId: 'wh4_la', legalEntityId: 'le_t4_la',
    currency: 'VND', paymentTermDays: 30, lines, statusHistory: [] }, totals(lines)))), PACK);

  const shipped = (lines) => lines.map((l) => ({ productId: l.productId, lotId: 'l4_' + l.productId.slice(3), qty: l.qty }));
  const DL = (id, no, order, status, days, extra) => Object.assign({ id, no, salesOrderId: order[0], dealerAccountId: order[2], warehouseId: 'wh4_la', status, lines: shipped(order[6]), coldChain: false, attempt: 1, temperatureLog: [], currency: 'VND',
    carrier: 'Xe LaSan Long An', vehicleNo: '62C-456.78', driverName: 'Phạm Văn Tài', statusHistory: [] }, status === 'DELIVERED'
    ? { shippedAt: D(-days), deliveredAt: D(-days + 1), pod: { receivedBy: 'Chủ đại lý', at: D(-days + 1), note: 'Nhận đủ hàng' } }
    : { plannedDate: D(0), shippedAt: D(0), deliveredAt: null, pod: null }, extra || {});
  S('deliveries', t4([DL('dl4_1', 'GH-2610-0098', ORDERS[0], 'DELIVERED', 40), DL('dl4_2', 'GH-2611-0027', ORDERS[1], 'DELIVERED', 14), DL('dl4_4', 'GH-2610-0104', ORDERS[3], 'DELIVERED', 33), DL('dl4_5', 'GH-2612-0005', ORDERS[4], 'DISPATCHED', 0)]), PACK);

  const INV = (id, no, order, dl, days, paidRatio) => {
    const t = totals(order[6]), paid = Math.round(t.total * paidRatio);
    return Object.assign({ id, no, salesOrderId: order[0], deliveryId: dl, dealerAccountId: order[2], legalEntityId: 'le_t4_la', date: D(-days), dueDate: D(-days + 30), currency: 'VND', lines: order[6], paid,
      status: paidRatio >= 1 ? 'PAID' : paidRatio > 0 ? 'PARTIALLY_PAID' : 'POSTED', eInvoiceNo: '1C26TLS-' + no.slice(-4), statusHistory: [] }, t);
  };
  S('customerInvoices', t4([INV('iv4_1', 'HD-2610-0101', ORDERS[0], 'dl4_1', 39, 1), INV('iv4_2', 'HD-2611-0030', ORDERS[1], 'dl4_2', 13, 0.5), INV('iv4_4', 'HD-2610-0108', ORDERS[3], 'dl4_4', 32, 0)]), PACK);

  S('dealerLicenses', t4([5, 9].map((n) => ({ id: 'lic4_' + n, dealerAccountId: 'l4d' + n, licenseNo: 'GCN-TS-' + (5100 + n), issuedBy: 'Chi cục Thủy sản', scope: 'Kinh doanh thức ăn, sản phẩm xử lý môi trường nuôi trồng thủy sản',
    validFrom: D(-900), validTo: D(n === 9 ? 40 : 600), status: 'VALID' }))), PACK);

  S('loyaltyPrograms', t4([{ id: 'lp4', code: 'LS-DH', name: L('Đồng hành cùng LaSan', 'LaSan Partner Rewards'), description: L('Tích 1 điểm cho mỗi 100.000 ₫ đại lý đã thanh toán. Điểm có hạn 12 tháng.', 'One point for every 100,000 ₫ the dealer has paid. Points expire after 12 months.'),
    status: 'ACTIVE', earnBasis: 'PAYMENT', earnUnit: 100000, expiryMonths: 12,
    tiers: [{ code: 'MEMBER', name: L('Thành viên', 'Member'), minPoints: 0, multiplier: 1 }, { code: 'SILVER', name: L('Bạc', 'Silver'), minPoints: 5000, multiplier: 1.1 }, { code: 'GOLD', name: L('Vàng', 'Gold'), minPoints: 20000, multiplier: 1.25 }] }]), PACK);
  const HISTORY = { l4d5: [['EARN', 3600, 200], ['EARN', 2900, 110], ['REDEEM', -1500, 60, 'Kiểm tra nước ao miễn phí'], ['EARN', 2100, 38]], l4d9: [['EARN', 4800, 230], ['EARN', 3300, 90], ['EARN', 1900, 33]] };
  const ledger = (dealer) => {
    let balance = 0;
    return HISTORY[dealer].map(([type, points, days, note], i) => {
      balance += points;
      const at = ago(days * 24);
      return { id: 'lt4_' + dealer + '_' + i, no: 'LT-' + dealer.toUpperCase() + '-' + String(i + 1).padStart(3, '0'), accountId: 'la4_' + dealer, dealerAccountId: dealer, type, points, balanceAfter: balance, sourceType: 'seed', sourceId: null,
        idempotencyKey: 'SEED:' + dealer + ':' + i, note: note || null, occurredAt: at, expiresAt: type === 'EARN' ? months(at, 12) : null, remaining: type === 'EARN' ? points : null, createdBy: 'system' };
    });
  };
  S('loyaltyTransactions', () => t4(Object.keys(HISTORY).flatMap(ledger)), PACK);
  S('loyaltyAccounts', () => t4(Object.keys(HISTORY).map((d) => {
    const rows = HISTORY[d], lifetime = P.sum(rows.filter((r) => r[0] === 'EARN'), (r) => r[1]);
    return { id: 'la4_' + d, dealerAccountId: d, programId: 'lp4', balance: P.sum(rows, (r) => r[1]), lifetimePoints: lifetime, tier: lifetime >= 5000 ? 'SILVER' : 'MEMBER', enrolledAt: D(-rows[0][2]) };
  })), PACK);
  const BN = (id, code, vi, en, category, cost, tier, stock, dvi, den) => ({ id, code, name: L(vi, en), description: L(dvi, den), category, pointsCost: cost, minTier: tier, stock, status: 'ACTIVE' });
  S('loyaltyBenefits', t4([
    BN('bn4_1', 'LS-QL-01', 'Phiếu mua hàng 1.000.000 ₫', 'Purchase voucher 1,000,000 ₫', 'VOUCHER', 1000, 'MEMBER', null, 'Trừ trực tiếp vào đơn hàng kế tiếp.', 'Deducted from the next order.'),
    BN('bn4_2', 'LS-QL-02', 'Kiểm tra nước ao miễn phí', 'Free pond water testing', 'TECHNICAL_SERVICE', 1500, 'MEMBER', null, 'Kỹ sư LaSan đo pH, kiềm, NH3, NO2 tại ao của khách hàng đại lý.', 'A LaSan engineer tests pH, alkalinity, NH3 and NO2 at a customer’s pond.'),
    BN('bn4_3', 'LS-QL-03', 'Hội thảo kỹ thuật nuôi tôm tại đại lý', 'Shrimp-farming seminar at the dealer', 'TRAINING', 3000, 'SILVER', 10, 'Kỹ sư LaSan tổ chức buổi tư vấn cho bà con nuôi tôm của đại lý.', 'LaSan engineers run an advice session for the dealer’s shrimp farmers.'),
    BN('bn4_4', 'LS-QL-04', 'Kệ trưng bày sản phẩm LaSan', 'LaSan display shelf', 'MERCHANDISE', 4000, 'SILVER', 8, 'Kệ trưng bày có nhận diện thương hiệu.', 'A branded display shelf.'),
  ]), PACK);

  const AN = (id, vi, en, bvi, ben, category, days) => ({ id, title: L(vi, en), body: L(bvi, ben), category, audience: 'ALL', status: 'PUBLISHED', publishedAt: ago(days * 24), statusHistory: [] });
  S('announcements', () => t4([
    AN('an4_1', 'Lịch giao hàng dịp Tết Nguyên đán', 'Delivery schedule for the Lunar New Year', 'Đơn hàng xác nhận trước ngày 20 tháng Chạp được giao trước Tết. Kho Long An nghỉ từ 28 tháng Chạp đến mùng 6.', 'Orders confirmed before the 20th of the last lunar month are delivered before the holiday. The Long An warehouse is closed from the 28th to the 6th.', 'NEWS', 1),
    AN('an4_2', 'Mùa tảo lam: chuẩn bị STOPPER và HẠ PHÈN', 'Blue-green algae season: stock up on STOPPER and HẠ PHÈN', 'Nắng nóng kéo dài làm tảo lam phát triển mạnh. Đại lý nên dự trữ STOPPER và HẠ PHÈN cho bà con trong 4 tuần tới.', 'Long hot spells make blue-green algae bloom. Dealers should hold STOPPER and HẠ PHÈN for their farmers over the next four weeks.', 'PRODUCT_NOTICE', 5),
    AN('an4_3', 'Hướng dẫn xử lý ao nuôi sau mưa lớn', 'Pond care after heavy rain', 'Sau mưa lớn cần kiểm tra pH và kiềm, bón vôi và dùng GOOD WIN để ổn định môi trường nước.', 'After heavy rain, check pH and alkalinity, apply lime and use GOOD WIN to stabilize the water.', 'REGULATORY', 9),
  ]), PACK);

  const SC = (id, no, dealer, category, priority, status, subject, createdH, dueH, extra) => Object.assign({ id, no, dealerAccountId: dealer, category, priority, status, subject, description: subject, createdAt: ago(createdH), createdBy: 'u4_d5', slaDueAt: ago(-dueH),
    assigneeUserId: 'u4_tech1', routedTo: null, escalationLevel: 0, comments: [], source: 'PORTAL', statusHistory: [{ status: 'NEW', at: ago(createdH), by: 'u4_d5', cmd: 'create' }] }, extra);
  S('serviceCases', () => t4([
    SC('sc4_1', 'CS-2612-0003', 'l4d5', 'TECHNICAL', 'HIGH', 'IN_PROGRESS', 'Tôm ao anh Hai nổi đầu buổi sáng, nhờ kỹ sư xuống kiểm tra', 20, 4, { comments: [{ at: ago(16), by: 'u4_tech1', text: 'Đã hẹn đo oxy và khí độc lúc 6 giờ sáng mai.', internal: false }] }),
    SC('sc4_2', 'CS-2611-0019', 'l4d9', 'BILLING', 'MEDIUM', 'RESOLVED', 'Đề nghị đối chiếu công nợ tháng 11', 240, -200, { createdBy: 'u4_d9', assigneeUserId: 'u4_sd', resolution: 'Đã gửi biên bản đối chiếu, số liệu khớp.', resolvedAt: ago(200), slaMet: true }),
  ]), PACK);
})(window.P);
