// Store app sample data: two invented dealer shops, each selling several brands, with 30 days of counter sales.
(function (P) {
  const S = P.store.seed, D = P.days;
  const G = { global: true, pack: 'store-3' };
  const L = (vi, en) => ({ vi, en });
  const U = { pack: L('Gói', 'Pack'), vial: L('Lọ', 'Vial'), bottle: L('Chai', 'Bottle'), can: L('Can', 'Can'), bag: L('Bao', 'Bag'), box: L('Hộp', 'Box') };

  S('shops', [
    { id: 'shop_hb', name: 'Thú Y Hòa Bình', address: 'Ninh Kiều, Cần Thơ', licenseNo: 'GCN-TY-2201', links: [{ tenantId: 't1', dealerAccountId: 'd1' }] },
    { id: 'shop_bt', name: 'Thủy Sản Ba Tri Thịnh', address: 'Ba Tri, Bến Tre', licenseNo: 'GCN-TS-5105', links: [{ tenantId: 't4', dealerAccountId: 'l4d5' }] },
  ], G);

  const IT = (shopId, id, vi, en, brand, unit, price, cost, minStock, extra) => Object.assign({ shopId, id, name: L(vi, en), brand, unit, price, cost, minStock, prescription: false, status: 'ACTIVE' }, extra || {});
  const ITEMS = [
    IT('shop_hb', 'si_hb_amox', 'Amoxi-K 50% bột hòa tan 1 kg', 'Amoxi-K 50% soluble powder 1 kg', 'An Khang Vet', U.pack, 720000, 612000, 6, { prescription: true, productRef: { tenantId: 't1', productId: 'p_amox' } }),
    IT('shop_hb', 'si_hb_tylo', 'Tylo-K 200 tiêm 100 ml', 'Tylo-K 200 injectable 100 ml', 'An Khang Vet', U.vial, 155000, 130500, 10, { prescription: true, productRef: { tenantId: 't1', productId: 'p_tylo' } }),
    IT('shop_hb', 'si_hb_iver', 'Iver-K 1% tiêm 50 ml', 'Iver-K 1% injectable 50 ml', 'An Khang Vet', U.vial, 105000, 86500, 10, { productRef: { tenantId: 't1', productId: 'p_iver' } }),
    IT('shop_hb', 'si_hb_ade', 'Vita-K ADE tiêm 100 ml', 'Vita-K ADE injectable 100 ml', 'An Khang Vet', U.vial, 98000, 79000, 12, { productRef: { tenantId: 't1', productId: 'p_ade' } }),
    IT('shop_hb', 'si_hb_elec', 'Điện giải K-Lyte 1 kg', 'K-Lyte electrolyte 1 kg', 'An Khang Vet', U.pack, 125000, 103500, 15, { productRef: { tenantId: 't1', productId: 'p_elec' } }),
    IT('shop_hb', 'si_hb_iod', 'K-Iodine sát trùng 5 lít', 'K-Iodine disinfectant 5 L', 'An Khang Vet', U.can, 470000, 387000, 3, { productRef: { tenantId: 't1', productId: 'p_iod' } }),
    IT('shop_hb', 'si_hb_prem', 'Premix heo thịt 1 kg', 'Finishing-pig premix 1 kg', 'Phú Điền Feed', U.pack, 95000, 78000, 20),
    IT('shop_hb', 'si_hb_cam', 'Cám đậm đặc gà đẻ 25 kg', 'Layer concentrate 25 kg', 'Phú Điền Feed', U.bag, 420000, 372000, 8),
    IT('shop_hb', 'si_hb_men', 'Men tiêu hóa Lợi Khuẩn 500 g', 'Lợi Khuẩn digestive probiotic 500 g', 'Nông Phát', U.pack, 65000, 48000, 10),
    IT('shop_hb', 'si_hb_kim', 'Bơm tiêm thú y 10 ml (hộp 100)', 'Veterinary syringes 10 ml (box of 100)', 'Kim Long', U.box, 180000, 140000, 2),
    IT('shop_bt', 'si_bt_asp', 'ASP – Chất kháng khuẩn thế hệ mới', 'ASP – new-generation antibacterial', 'LaSan Group', U.pack, 320000, 232000, 10, { productRef: { tenantId: 't4', productId: 'p4_asp' } }),
    IT('shop_bt', 'si_bt_gw', 'GOOD WIN – giảm nhớt, khử phèn', 'GOOD WIN – reduces slime, removes alum', 'LaSan Group', U.bottle, 360000, 260000, 12, { productRef: { tenantId: 't4', productId: 'p4_gw' } }),
    IT('shop_bt', 'si_bt_fb', 'FEED BACK – sạch nước, xử lý khí độc', 'FEED BACK – clean water, toxic gas control', 'LaSan Group', U.bottle, 395000, 288000, 15, { productRef: { tenantId: 't4', productId: 'p4_fb' } }),
    IT('shop_bt', 'si_bt_lac', 'LACTOSAN – enzyme tiêu hóa', 'LACTOSAN – digestive enzymes', 'LaSan Group', U.pack, 395000, 288000, 10, { productRef: { tenantId: 't4', productId: 'p4_lac' } }),
    IT('shop_bt', 'si_bt_stop', 'STOPPER – đặc trị tảo lam', 'STOPPER – blue-green algae control', 'LaSan Group', U.pack, 275000, 200000, 12, { productRef: { tenantId: 't4', productId: 'p4_stop' } }),
    IT('shop_bt', 'si_bt_hp', 'HẠ PHÈN – hạ phèn, lắng tụ', 'HẠ PHÈN – lowers alum, settles solids', 'LaSan Group', U.pack, 150000, 108000, 20, { productRef: { tenantId: 't4', productId: 'p4_hp' } }),
    IT('shop_bt', 'si_bt_one', 'LASAN ONE – vitamin tôm lớn nhanh', 'LASAN ONE – vitamins for fast growth', 'LaSan Group', U.bottle, 330000, 240000, 8, { productRef: { tenantId: 't4', productId: 'p4_one' } }),
    IT('shop_bt', 'si_bt_aqs', 'AQUA SAN – chiến binh đường ruột', 'AQUA SAN – gut guardian', 'LaSan Group', U.bottle, 295000, 216000, 10, { productRef: { tenantId: 't4', productId: 'p4_aqs' } }),
    IT('shop_bt', 'si_bt_feed', 'Thức ăn tôm thẻ số 2, 25 kg', 'Whiteleg shrimp feed no. 2, 25 kg', 'Sao Biển Aqua', U.bag, 760000, 690000, 10),
    IT('shop_bt', 'si_bt_voi', 'Vôi CaCO3 nông nghiệp 25 kg', 'Agricultural lime CaCO3 25 kg', 'Vôi Ba Tri', U.bag, 70000, 52000, 30),
  ];
  S('shopItems', ITEMS, G);

  // [item, lot, received days ago, expires in days, qty received]
  const LOTS = [
    ['si_hb_amox', 'TP2609-011', 40, 620, 40], ['si_hb_tylo', 'TP2608-015', 40, 585, 80], ['si_hb_iver', 'TP2609-002', 40, 610, 60], ['si_hb_ade', 'TP2610-006', 38, 640, 70],
    ['si_hb_elec', 'TP2610-012', 30, 660, 80], ['si_hb_iod', 'TP2607-003', 40, 45, 14], ['si_hb_prem', 'PD2610-07', 35, 150, 120], ['si_hb_cam', 'PD2611-02', 20, 70, 60],
    ['si_hb_men', 'NP-0925', 40, 28, 50], ['si_hb_kim', 'KL-2406', 90, 900, 6],
    ['si_bt_asp', 'LS2610-001', 40, 600, 30], ['si_bt_gw', 'LS2610-002', 40, 610, 70], ['si_bt_fb', 'LS2610-006', 40, 615, 90], ['si_bt_lac', 'LS2610-007', 40, 620, 70], ['si_bt_stop', 'LS2610-005', 40, 590, 20],
    ['si_bt_hp', 'LS2610-013', 40, 560, 120], ['si_bt_one', 'LS2610-015', 40, 560, 20], ['si_bt_aqs', 'LS2610-008', 40, 60, 60], ['si_bt_feed', 'SB-2611-18', 25, 120, 60], ['si_bt_voi', 'VBT-2611', 30, 700, 200],
    ['si_bt_asp', 'LS2611-021', 14, 640, 50], ['si_bt_stop', 'LS2611-022', 14, 650, 40], ['si_bt_one', 'LS2611-024', 14, 655, 24],
  ];

  const FR = (shopId, id, name, phone, place, vi, en) => ({ shopId, id, name, phone, place, raises: L(vi, en) });
  S('farmers', [
    FR('shop_hb', 'f_hb1', 'Ông Tư Nhơn', '0909 112 401', 'Phong Điền', 'Heo thịt, 120 con', 'Finishing pigs, 120 head'),
    FR('shop_hb', 'f_hb2', 'Chị Năm Hồng', '0909 112 402', 'Bình Thủy', 'Gà đẻ, 3.000 con', 'Laying hens, 3,000 birds'),
    FR('shop_hb', 'f_hb3', 'Anh Sáu Lực', '0909 112 403', 'Ô Môn', 'Vịt chạy đồng, 1.500 con', 'Free-range ducks, 1,500 birds'),
    FR('shop_hb', 'f_hb4', 'Cô Bảy Liên', '0909 112 404', 'Cờ Đỏ', 'Bò thịt, 15 con', 'Beef cattle, 15 head'),
    FR('shop_hb', 'f_hb5', 'Anh Chín Tâm', '0909 112 405', 'Phong Điền', 'Heo nái, 40 con', 'Sows, 40 head'),
    FR('shop_bt', 'f_bt1', 'Anh Hai Tôm', '0918 330 501', 'An Thủy', 'Tôm thẻ, 2 ao (1,2 ha)', 'Whiteleg shrimp, 2 ponds (1.2 ha)'),
    FR('shop_bt', 'f_bt2', 'Chú Ba Lành', '0918 330 502', 'Bảo Thạnh', 'Tôm sú quảng canh, 3 ha', 'Extensive tiger shrimp, 3 ha'),
    FR('shop_bt', 'f_bt3', 'Chị Tư Diệu', '0918 330 503', 'Tân Xuân', 'Tôm thẻ siêu thâm canh, 4 ao', 'Super-intensive whiteleg shrimp, 4 ponds'),
    FR('shop_bt', 'f_bt4', 'Anh Năm Phúc', '0918 330 504', 'Bảo Thuận', 'Nghêu và tôm, 2 ha', 'Clams and shrimp, 2 ha'),
  ], G);

  // deterministic pseudo-random history so every browser shows the same figures
  function rng(seed) { let a = seed; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const at = (daysAgo, hour) => { const d = new Date(Date.now() - daysAgo * 864e5); d.setHours(hour, Math.floor(hour * 7) % 60, 0, 0); return d.toISOString(); };

  let built = null;
  function history() {
    if (built) return built;
    const stock = [], sales = [], credit = [];
    const lots = LOTS.map(([itemId, lotNo, recv, exp, qty], i) => {
      const item = ITEMS.find((x) => x.id === itemId);
      stock.push({ id: 'stx_r' + i, shopId: item.shopId, itemId, lotNo, expiry: D(exp), qty, reason: 'RECEIVE', at: at(recv, 8), by: 'system' });
      return { itemId, lotNo, expiry: D(exp), from: D(-recv), left: qty };
    });
    for (const shopId of ['shop_hb', 'shop_bt']) sellDays(shopId, lots, stock, sales, credit);
    // an expired lot left on the shelf, so the stock screen shows it cannot be sold
    stock.push({ id: 'stx_expired', shopId: 'shop_hb', itemId: 'si_hb_elec', lotNo: 'TP2604-031', expiry: D(-12), qty: 4, reason: 'RECEIVE', at: at(130, 8), by: 'system' });
    built = { stock, sales, credit };
    return built;
  }
  function takeLot(lots, itemId, qty, day) {
    const lot = lots.filter((l) => l.itemId === itemId && l.left >= qty && l.from <= day && l.expiry >= day).sort((a, b) => P.collate(a.expiry, b.expiry))[0];
    if (lot) lot.left -= qty;
    return lot;
  }
  function sellDays(shopId, lots, stock, sales, credit) {
    const rand = rng(shopId === 'shop_hb' ? 11 : 29);
    const items = ITEMS.filter((x) => x.shopId === shopId), farmers = ['f_hb1', 'f_hb2', 'f_hb3', 'f_hb4', 'f_hb5', 'f_bt1', 'f_bt2', 'f_bt3', 'f_bt4'].filter((f) => f.slice(2, 4) === shopId.slice(5));
    let n = 0;
    for (let d = 30; d >= 0; d--) {
      const count = 2 + Math.floor(rand() * 4);
      for (let k = 0; k < count; k++) {
        const sale = sellOnce(shopId, items, lots, rand, D(-d), at(d, 7 + Math.floor(rand() * 11)), farmers, ++n);
        if (!sale) continue;
        sales.push(sale);
        sale.lines.forEach((l, i) => stock.push({ id: 'stx_' + sale.id + '_' + i, shopId, itemId: l.itemId, lotNo: l.lotNo, expiry: l.expiry, qty: -l.qty, reason: 'SALE', saleId: sale.id, at: sale.at, by: sale.cashierId }));
        if (sale.payment === 'CREDIT') credit.push({ id: 'ce_' + sale.id, shopId, farmerId: sale.farmerId, amount: sale.total, kind: 'SALE', saleId: sale.id, at: sale.at, by: sale.cashierId });
      }
      if (d % 9 === 4) repay(shopId, credit, D(-d), at(d, 17), farmers);
    }
  }
  function sellOnce(shopId, items, lots, rand, day, when, farmers, n) {
    const lines = [];
    for (let i = 0, want = 1 + Math.floor(rand() * 3); i < want; i++) {
      const item = items[Math.floor(rand() * items.length)], qty = 1 + Math.floor(rand() * 3);
      const lot = lines.some((l) => l.itemId === item.id) ? null : takeLot(lots, item.id, qty, day);
      if (lot) lines.push({ itemId: item.id, lotNo: lot.lotNo, expiry: lot.expiry, qty, price: item.price, cost: item.cost });
    }
    if (!lines.length) return null;
    const farmerId = rand() < 0.65 ? farmers[Math.floor(rand() * farmers.length)] : null;
    const payment = farmerId && rand() < 0.4 ? 'CREDIT' : rand() < 0.7 ? 'CASH' : 'TRANSFER';
    const rx = lines.some((l) => (ITEMS.find((x) => x.id === l.itemId) || {}).prescription);
    const owner = shopId === 'shop_hb' ? 'u_dealer' : 'u4_d5';
    return { id: 'rs_' + shopId.slice(5) + '_' + n, shopId, no: 'BL-' + shopId.slice(5).toUpperCase() + '-' + String(n).padStart(4, '0'), at: when, farmerId, lines, total: P.sum(lines, (l) => l.qty * l.price), payment,
      rxRef: rx ? 'ĐT-' + String(300 + n) : null, cashierId: shopId === 'shop_bt' && n % 2 ? 'u4_d5s' : owner, status: 'COMPLETED' };
  }
  function repay(shopId, credit, day, when, farmers) {
    for (const f of farmers) {
      const owed = P.sum(credit.filter((c) => c.farmerId === f), 'amount');
      if (owed > 300000) credit.push({ id: 'ce_p_' + f + '_' + day, shopId, farmerId: f, amount: -Math.round(owed * 0.6 / 10000) * 10000, kind: 'PAYMENT', method: 'CASH', at: when, by: shopId === 'shop_hb' ? 'u_dealer' : 'u4_d5' });
    }
  }
  // append-only: the latest row per shop and manufacturer is the current choice
  S('shopShares', [
    { id: 'ssh_hb_t1', shopId: 'shop_hb', tenantId: 't1', sellOut: true, value: true, stock: true, at: at(60, 9), by: 'u_dealer' },
    { id: 'ssh_bt_t4', shopId: 'shop_bt', tenantId: 't4', sellOut: true, value: false, stock: false, at: at(45, 10), by: 'u4_d5' },
    { id: 'ssh_bt_t4b', shopId: 'shop_bt', tenantId: 't4', sellOut: true, value: true, stock: true, at: at(20, 16), by: 'u4_d5' },
  ], G);
  // deliveries already put on the shelf before the demo starts
  S('shopReceipts', [
    { id: 'srec_hb_1', shopId: 'shop_hb', tenantId: 't1', deliveryId: 'dl1', deliveryNo: 'GH-2609-0033', lines: [], difference: false, at: at(40, 9), by: 'u_dealer' },
    { id: 'srec_bt_1', shopId: 'shop_bt', tenantId: 't4', deliveryId: 'dl4_1', deliveryNo: 'GH-2610-0098', lines: [], difference: false, at: at(39, 9), by: 'u4_d5' },
    { id: 'srec_bt_2', shopId: 'shop_bt', tenantId: 't4', deliveryId: 'dl4_2', deliveryNo: 'GH-2611-0027', lines: [], difference: false, at: at(13, 9), by: 'u4_d5' },
  ], G);
  S('recallContacts', [], G);
  S('shopStockTx', () => history().stock, G);
  S('retailSales', () => history().sales, G);
  S('creditEntries', () => history().credit, G);
})(window.P);
