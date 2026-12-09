// Drivers, vehicles, trips on the road today and carrier waybills for An Khang (t1) and LaSan (t4).
(function (P) {
  const S = P.store.seed, D = P.days;
  const TAG = 'fleet-1';
  const PACK = { pack: TAG }, G = { global: true, pack: TAG };
  const ago = (hours) => new Date(Date.now() - hours * 36e5).toISOString();
  const t4 = (rows) => rows.map((r) => Object.assign({ tenantId: 't4' }, r));

  S('users', [
    { id: 'u_drv1', name: 'Trần Văn Bình', email: 'binh.tx@ankhang.example', locale: 'vi', memberships: [{ tenantId: 't1', type: 'EMPLOYEE', roles: ['DRIVER'], status: 'ACTIVE' }] },
    { id: 'u4_drv1', name: 'Phạm Văn Tài', email: 'tai.tx@lasan.example', locale: 'vi', memberships: [{ tenantId: 't4', type: 'EMPLOYEE', roles: ['DRIVER'], status: 'ACTIVE' }] },
  ], G);

  const DRV = (id, code, name, type, phone, cls, vehicle, extra) => Object.assign({ id, code, name, driverType: type, phone, licenseNo: '79' + code.replace(/\D/g, '') + '0412', licenseClass: cls, licenseExpiry: D(400 + code.length * 30), vehicleId: vehicle, status: 'ACTIVE' }, extra || {});
  const VEH = (id, plateNo, kind, capacityKg, extra) => Object.assign({ id, plateNo, kind, capacityKg, coldChain: kind === 'COLD_TRUCK', inspectionDue: D(120), status: 'ACTIVE' }, extra || {});
  S('vehicles', [VEH('veh1', '62C-123.45', 'TRUCK', 2500), VEH('veh2', '60H-678.90', 'COLD_TRUCK', 1500), VEH('veh3', '65C-246.80', 'TRUCK', 1000), VEH('veh4', '62B1-135.79', 'MOTORBIKE', 80, { inspectionDue: D(20) })], PACK);
  S('drivers', [
    DRV('drv1', 'TX-01', 'Trần Văn Bình', 'EMPLOYEE', '0903 112 456', 'C', 'veh1', { userId: 'u_drv1' }),
    DRV('drv2', 'TX-02', 'Lê Hoàng Phát', 'CONTRACTOR', '0918 334 120', 'C', 'veh2', { company: 'Vận tải lạnh Miền Đông (mẫu)' }),
    DRV('drv3', 'TX-03', 'Nguyễn Văn Sang', 'EMPLOYEE', '0939 220 781', 'C', 'veh3'),
    DRV('drv4', 'TX-04', 'Đào Minh Khôi', 'EMPLOYEE', '0977 450 116', 'A1', 'veh4', { status: 'OFF_DUTY' }),
  ], PACK);

  const line = (productId, qty, price) => ({ productId, qty, price, discountPct: 0, taxPct: 5 });
  const totals = (lines) => { const subtotal = P.sum(lines, (l) => l.qty * l.price), tax = Math.round(subtotal * 0.05); return { subtotal, discount: 0, tax, total: subtotal + tax }; };
  const order = (tenant, defaults) => ([id, no, dealer, days, status, user, lines]) => Object.assign({ tenantId: tenant, id, no, dealerAccountId: dealer, orderDate: D(-days), status, salesUserId: user, currency: 'VND', paymentTermDays: 30, lines, statusHistory: [] }, defaults, totals(lines));
  const LOT1 = { p_amox: 'l_amox_a', p_enro: 'l_enro_a', p_tylo: 'l_tylo_a', p_flor: 'l_flor_a', p_iver: 'l_iver_a', p_ade: 'l_ade_a', p_iod: 'l_iod_a' };
  const ORD1 = [
    ['so9', 'SO-2612-0021', 'd2', 2, 'DELIVERED', 'u_s1', [line('p_flor', 60, 156000), line('p_ade', 80, 79000)]],
    ['so10', 'SO-2612-0022', 'd1', 2, 'ALLOCATED', 'u_s1', [line('p_tylo', 120, 117500), line('p_enro', 40, 245000)]],
    ['so11', 'SO-2612-0023', 'd6', 4, 'ALLOCATED', 'u_s1', [line('p_iver', 50, 98000)]],
    ['so12', 'SO-2612-0024', 'd11', 5, 'ALLOCATED', 'u_s3', [line('p_flor', 40, 156000), line('p_ade', 30, 79000)]],
    ['so13', 'SO-2612-0019', 'd9', 6, 'DELIVERED', 'u_s2', [line('p_iod', 12, 387000)]],
    ['so14', 'SO-2612-0026', 'd12', 3, 'ALLOCATED', 'u_s3', [line('p_iver', 70, 98000)]],
  ];
  S('salesOrders', ORD1.map(order('t1', { warehouseId: 'wh_fg', legalEntityId: 'le1' })), PACK);
  const DL = (tenant, lots, wh) => (id, no, o, status, extra) => Object.assign({ tenantId: tenant, id, no, salesOrderId: o[0], dealerAccountId: o[2], warehouseId: wh, status, lines: o[6].map((l) => ({ productId: l.productId, lotId: lots(l.productId), qty: l.qty })),
    plannedDate: D(0), coldChain: false, attempt: 1, temperatureLog: [], currency: 'VND', shippedAt: status === 'PICKING' ? null : D(0), deliveredAt: status === 'DELIVERED' ? D(0) : null, pod: null, statusHistory: [] }, extra || {});
  const dl1 = DL('t1', (p) => LOT1[p], 'wh_fg');
  const pod = (by, note) => ({ pod: { receivedBy: by, at: D(0), note, signed: true, signatureRef: 'SIG-POD', capturedBy: 'u_drv1' } });
  S('deliveries', [
    dl1('dl6', 'GH-2612-0031', ORD1[0], 'DELIVERED', Object.assign({ carrier: 'Đội xe An Khang', vehicleNo: '65C-246.80', driverName: 'Nguyễn Văn Sang', freightCost: 900000 }, pod('Chủ đại lý', 'Nhận đủ hàng'))),
    dl1('dl7', 'GH-2612-0032', ORD1[1], 'DISPATCHED', { carrier: 'Đội xe An Khang', vehicleNo: '65C-246.80', driverName: 'Nguyễn Văn Sang', freightCost: 900000 }),
    dl1('dl8', 'GH-2612-0028', ORD1[2], 'DISPATCHED', { carrier: 'Giao Hàng Tiết Kiệm (GHTK)', freightCost: 186000, plannedDate: D(1), shippedAt: D(-1) }),
    dl1('dl9', 'GH-2612-0026', ORD1[3], 'DISPATCHED', { carrier: 'Viettel Post', freightCost: 312000, shippedAt: D(-2) }),
    dl1('dl10', 'GH-2612-0024', ORD1[4], 'DELIVERED', Object.assign({ carrier: 'Giao Hàng Nhanh (GHN)', freightCost: 98000, shippedAt: D(-1) }, pod('Chủ đại lý', 'GHN'))),
    dl1('dl11', 'GH-2612-0033', ORD1[5], 'PICKING', { carrier: 'VNPost (Bưu điện Việt Nam)', freightCost: 132000 }),
  ], PACK);

  const LONG_AN = { name: 'Kho thành phẩm Long An', lat: 10.85, lng: 106.5 };
  const stop = (deliveryId, status) => ({ deliveryId, status: status || 'PENDING' });
  S('trips', [
    { id: 'trp1', no: 'CX-2612-0007', driverId: 'drv1', vehicleId: 'veh1', date: D(0), depot: LONG_AN, depotWarehouseId: 'wh_fg', stops: [stop('dl4')], status: 'PLANNED', demoPlanned: true, statusHistory: [] },
    { id: 'trp2', no: 'CX-2612-0005', driverId: 'drv2', vehicleId: 'veh2', date: D(0), depot: LONG_AN, depotWarehouseId: 'wh_fg', stops: [stop('dl5')], status: 'ON_ROUTE', demoStartMinAgo: 55, sharing: true, statusHistory: [] },
    { id: 'trp3', no: 'CX-2612-0006', driverId: 'drv3', vehicleId: 'veh3', date: D(0), depot: LONG_AN, depotWarehouseId: 'wh_fg', stops: [stop('dl6', 'DONE'), stop('dl7')], status: 'ON_ROUTE', demoStartMinAgo: 230, sharing: true, statusHistory: [] },
    { id: 'trp0', no: 'CX-2612-0003', driverId: 'drv1', vehicleId: 'veh1', date: D(-1), depot: LONG_AN, depotWarehouseId: 'wh_fg', stops: [stop('dl3', 'DONE')], status: 'COMPLETED', startedAt: ago(30), completedAt: ago(26), statusHistory: [] },
  ], PACK);

  const ACCT = (id, carrier, status) => ({ id, carrier, status, shopRef: (status === 'CONNECTED' ? 'shop-' : 'sandbox-') + carrier.toLowerCase(), webhook: true, codEnabled: true, connectedAt: ago(24 * 60), connectedBy: 'u_whm' });
  S('carrierAccounts', [ACCT('ca_vtp', 'VTP', 'CONNECTED'), ACCT('ca_ghn', 'GHN', 'CONNECTED'), ACCT('ca_ghtk', 'GHTK', 'CONNECTED'), ACCT('ca_vnp', 'VNPOST', 'SANDBOX')], PACK);
  const hub = (name, lng, lat) => ({ name, lng, lat });
  const TB = hub('Kho trung chuyển Tân Bình', 106.65, 10.8), CT = hub('Kho trung chuyển Cần Thơ', 105.75, 10.03), BMT = hub('Bưu cục Buôn Ma Thuột', 108.04, 12.67);
  const ev = (hours, status, code, at, note) => ({ at: ago(hours), status, code, hub: at || null, note: note || null });
  const SHIP = (id, trackingNo, deliveryId, dealer, carrier, service, weightKg, fee, status, events, extra) => Object.assign({ id, trackingNo, deliveryId, dealerAccountId: dealer, carrier, service, weightKg, fee, codAmount: 0, status, events, eta: D(1), createdBy: 'u_whm' }, extra || {});
  S('shipments', [
    SHIP('shp1', 'S912480335', 'dl8', 'd6', 'GHTK', 'Đường bộ', 55, 186000, 'IN_TRANSIT', [ev(30, 'CREATED', '1'), ev(26, 'PICKED_UP', '3', TB), ev(6, 'IN_TRANSIT', '4', CT)]),
    SHIP('shp2', 'VTP104577201', 'dl9', 'd11', 'VTP', 'Hàng nặng', 77, 312000, 'OUT_FOR_DELIVERY', [ev(50, 'CREATED', '100'), ev(46, 'PICKED_UP', '105', TB), ev(20, 'IN_TRANSIT', '200', BMT), ev(1.5, 'OUT_FOR_DELIVERY', '500', BMT)], { eta: D(0) }),
    SHIP('shp3', 'GHN5KQ27A1', 'dl10', 'd9', 'GHN', 'Chuẩn', 13, 98000, 'DELIVERED', [ev(28, 'CREATED', 'ready_to_pick'), ev(25, 'PICKED_UP', 'picked', TB), ev(9, 'OUT_FOR_DELIVERY', 'delivering', TB), ev(5, 'DELIVERED', 'delivered', null, 'Chủ đại lý')], { eta: D(0) }),
    SHIP('shp4', 'EB204611835VN', 'dl11', 'd12', 'VNPOST', 'Bưu kiện', 22, 132000, 'CREATED', [ev(2, 'CREATED', 'NHAN')], { eta: D(3), codAmount: 7665000 }),
  ], PACK);

  // ---- LaSan ------------------------------------------------------------------
  S('vehicles', t4([VEH('veh4_1', '62C-456.78', 'TRUCK', 3500), VEH('veh4_2', '62C-318.02', 'TRUCK', 1500), VEH('veh4_3', '62H-090.17', 'COLD_TRUCK', 1200, { status: 'MAINTENANCE' })]), PACK);
  S('drivers', t4([
    DRV('drv4_1', 'LS-TX01', 'Phạm Văn Tài', 'EMPLOYEE', '0909 451 772', 'C', 'veh4_1', { userId: 'u4_drv1' }),
    DRV('drv4_2', 'LS-TX02', 'Huỳnh Văn Lâm', 'EMPLOYEE', '0938 612 044', 'C', 'veh4_2'),
    DRV('drv4_3', 'LS-TX03', 'Trương Quốc Hưng', 'CONTRACTOR', '0965 210 338', 'C', null, { company: 'Xe tải Bình Dương (mẫu)', status: 'OFF_DUTY' }),
  ]), PACK);
  const PRICE = { asp: 232000, gw: 260000, cid: 576000, pk: 256000, stop: 200000, fb: 288000, lac: 288000, aqs: 216000, bg: 304000, nano: 360000, amin: 180000, emz: 208000, hp: 108000, lam: 180000, one: 240000 };
  const l4 = (k, qty) => line('p4_' + k, qty, PRICE[k]);
  const ORD4 = [
    ['so4_6', 'SO-2612-0011', 'l4d7', 2, 'DELIVERED', 'u4_s3', [l4('fb', 40), l4('gw', 30)]],
    ['so4_7', 'SO-2612-0012', 'l4d8', 2, 'ALLOCATED', 'u4_s3', [l4('asp', 60), l4('lac', 24)]],
    ['so4_8', 'SO-2612-0013', 'l4d3', 1, 'ALLOCATED', 'u4_s1', [l4('cid', 20), l4('one', 30)]],
    ['so4_9', 'SO-2612-0014', 'l4d4', 1, 'ALLOCATED', 'u4_s1', [l4('bg', 25), l4('amin', 40)]],
    ['so4_10', 'SO-2612-0009', 'l4d14', 4, 'ALLOCATED', 'u4_s5', [l4('nano', 12), l4('emz', 20)]],
    ['so4_11', 'SO-2612-0008', 'l4d13', 5, 'ALLOCATED', 'u4_s5', [l4('hp', 40)]],
    ['so4_12', 'SO-2612-0005', 'l4d15', 7, 'DELIVERED', 'u4_s5', [l4('aqs', 30)]],
  ];
  S('salesOrders', ORD4.map(order('t4', { warehouseId: 'wh4_la', legalEntityId: 'le_t4_la' })), PACK);
  const dl4 = DL('t4', (p) => 'l4_' + p.slice(3), 'wh4_la');
  const own4 = (driver, plate) => ({ carrier: 'Xe LaSan Long An', vehicleNo: plate, driverName: driver, freightCost: 1100000 });
  S('deliveries', [
    dl4('dl4_6', 'GH-2612-0014', ORD4[0], 'DELIVERED', Object.assign(own4('Phạm Văn Tài', '62C-456.78'), pod('Chủ đại lý', 'Nhận đủ hàng'))),
    dl4('dl4_7', 'GH-2612-0015', ORD4[1], 'DISPATCHED', own4('Phạm Văn Tài', '62C-456.78')),
    dl4('dl4_8', 'GH-2612-0016', ORD4[2], 'DISPATCHED', own4('Huỳnh Văn Lâm', '62C-318.02')),
    dl4('dl4_9', 'GH-2612-0017', ORD4[3], 'DISPATCHED', own4('Huỳnh Văn Lâm', '62C-318.02')),
    dl4('dl4_10', 'GH-2612-0010', ORD4[4], 'DISPATCHED', { carrier: 'Giao Hàng Nhanh (GHN)', freightCost: 268000, shippedAt: D(-2) }),
    dl4('dl4_11', 'GH-2612-0009', ORD4[5], 'DISPATCHED', { carrier: 'Viettel Post', freightCost: 395000, shippedAt: D(-3) }),
    dl4('dl4_12', 'GH-2612-0006', ORD4[6], 'DELIVERED', Object.assign({ carrier: 'Giao Hàng Tiết Kiệm (GHTK)', freightCost: 241000, shippedAt: D(-5) }, pod('Chủ đại lý', 'GHTK'))),
  ].map((r) => Object.assign(r, { tenantId: 't4' })), PACK);
  const LS_DEPOT = { name: 'Kho LaSan Long An (Châu Thành)', lat: 10.45, lng: 106.5 };
  S('trips', t4([
    { id: 'trp4_1', no: 'CX-2612-0004', driverId: 'drv4_1', vehicleId: 'veh4_1', date: D(0), depot: LS_DEPOT, depotWarehouseId: 'wh4_la', stops: [stop('dl4_6', 'DONE'), stop('dl4_7'), stop('dl4_5')], status: 'ON_ROUTE', demoStartMinAgo: 260, sharing: true, statusHistory: [] },
    { id: 'trp4_2', no: 'CX-2612-0005', driverId: 'drv4_2', vehicleId: 'veh4_2', date: D(0), depot: LS_DEPOT, depotWarehouseId: 'wh4_la', stops: [stop('dl4_8'), stop('dl4_9')], status: 'ON_ROUTE', demoStartMinAgo: 35, sharing: true, statusHistory: [] },
  ]), PACK);
  S('carrierAccounts', t4([ACCT('ca4_ghn', 'GHN', 'CONNECTED'), ACCT('ca4_vtp', 'VTP', 'CONNECTED'), ACCT('ca4_ghtk', 'GHTK', 'CONNECTED')].map((a) => Object.assign(a, { connectedBy: 'u4_owner' }))), PACK);
  const NT = hub('Kho trung chuyển Nha Trang', 109.19, 12.24), TH = hub('Kho trung chuyển Thanh Hóa', 105.78, 19.8);
  S('shipments', t4([
    SHIP('shp4_1', 'GHN7PL93X2', 'dl4_10', 'l4d14', 'GHN', 'Hàng nặng', 35, 268000, 'IN_TRANSIT', [ev(52, 'CREATED', 'ready_to_pick'), ev(48, 'PICKED_UP', 'picked', TB), ev(10, 'IN_TRANSIT', 'transporting', NT)]),
    SHIP('shp4_2', 'VTP104589944', 'dl4_11', 'l4d13', 'VTP', 'Hàng nặng', 44, 395000, 'IN_TRANSIT', [ev(75, 'CREATED', '100'), ev(70, 'PICKED_UP', '105', TB), ev(14, 'IN_TRANSIT', '200', TH)], { eta: D(1) }),
    SHIP('shp4_3', 'S913077120', 'dl4_12', 'l4d15', 'GHTK', 'Đường bộ', 33, 241000, 'DELIVERED', [ev(130, 'CREATED', '1'), ev(126, 'PICKED_UP', '3', TB), ev(80, 'IN_TRANSIT', '4', NT), ev(102 - 30, 'OUT_FOR_DELIVERY', '10', NT), ev(100 - 30, 'DELIVERED', '5', null, 'Chủ đại lý')], { eta: D(-4) }),
  ]), PACK);
})(window.P);
