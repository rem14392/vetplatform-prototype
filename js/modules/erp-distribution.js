(function (P) {
  const UI = P.ui, h = P.h, svc = P.svc;
  const addNew = (map) => { const fresh = {}; for (const k in map) if (!P.i18n.has(k)) fresh[k] = map[k]; P.i18n.add(fresh); };

  P.i18n.add({
    'ent.delivery': ['Phiếu giao hàng', 'Delivery'], 'ent.delivery.pl': ['Giao hàng', 'Deliveries'],
    'dl.sub': ['Phiếu giao lập từ hàng đã giữ theo lô. Chỉ lô đã xuất xưởng, còn hạn mới được xuất kho.', 'Deliveries are built from reserved lots. Only released, unexpired lots can leave the warehouse.'],
    'dl.plan': ['Lập phiếu giao', 'Plan delivery'], 'dl.pickList': ['Phiếu soạn hàng', 'Picking list'],
    'dl.board': ['Bảng điều phối giao hàng', 'Delivery planning board'],
    'dl.boardSub': ['Các chuyến giao đang mở theo ngày và địa bàn, kèm chi phí vận chuyển.', 'Open deliveries by date and territory, with freight cost.'],
    'dl.open': ['Chuyến đang mở', 'Open deliveries'], 'dl.cold': ['Chuỗi lạnh', 'Cold chain'], 'dl.failed': ['Giao không thành công', 'Failed deliveries'], 'dl.freight': ['Chi phí vận chuyển', 'Freight cost'],
    'dl.ready': ['Đơn đã phân bổ, chờ lập phiếu giao', 'Allocated orders waiting for a delivery'], 'dl.noDate': ['Chưa xếp ngày', 'Not scheduled'],
    'dl.allTerritories': ['Mọi địa bàn', 'All territories'],
    'dl.pod': ['Biên bản giao nhận', 'Proof of delivery'], 'dl.signature': ['Chữ ký người nhận', 'Receiver signature'],
    'dl.signed': ['Đã ký trên thiết bị ({ref})', 'Signed on device ({ref})'], 'dl.unsigned': ['Chưa có chữ ký', 'No signature captured'], 'dl.noPod': ['Chưa có biên bản giao nhận', 'No proof of delivery yet'],
    'dl.range': ['Khoảng nhiệt độ cho phép: {lo}–{hi} °C. Ngoài khoảng này, lô hàng lạnh bị phong tỏa và chuyển cho QA.', 'Allowed range: {lo}–{hi} °C. Outside it, the cold-chain lots are blocked and routed to QA.'],
    'dl.excursion': ['Đã ghi nhận nhiệt độ ngoài khoảng cho phép. Các lô hàng lạnh của chuyến này đã bị phong tỏa.', 'A temperature excursion was recorded. The cold-chain lots on this delivery have been blocked.'],
    'dl.excursionReason': ['Lệch nhiệt độ chuỗi lạnh {temp} °C (cho phép {lo}–{hi} °C) tại phiếu giao {no}', 'Cold-chain excursion {temp} °C (allowed {lo}–{hi} °C) on delivery {no}'],
    'dl.failure': ['Giao không thành công: {reason}. Hàng đã nhập lại kho và vẫn được giữ cho phiếu này.', 'Delivery failed: {reason}. The goods are back in stock and still reserved for this delivery.'],
    'dl.attempt': ['Lần giao', 'Attempt'], 'dl.tempLog': ['Nhật ký nhiệt độ', 'Temperature log'], 'dl.failures': ['Các lần giao không thành công', 'Failed attempts'],
    'dl.stage.DISPATCH': ['Khi xuất kho', 'At dispatch'], 'dl.stage.TRANSIT': ['Trên đường', 'In transit'], 'dl.stage.RECEIPT': ['Khi giao nhận', 'At receipt'],
    'dl.inRange': ['Trong khoảng', 'In range'], 'dl.outRange': ['Ngoài khoảng', 'Excursion'], 'dl.signedCheck': ['Người nhận đã ký trên thiết bị', 'The receiver signed on the device'],
    'tab.picking': ['Soạn hàng', 'Picking'], 'tab.pod': ['Giao nhận', 'Proof of delivery'], 'tab.coldChain': ['Chuỗi lạnh', 'Cold chain'],
    'cmd.delivery.startPicking': ['Bắt đầu soạn hàng', 'Start picking'], 'cmd.delivery.dispatch': ['Xuất kho giao hàng', 'Dispatch'], 'cmd.delivery.logTemperature': ['Ghi nhiệt độ', 'Log temperature'],
    'cmd.delivery.confirm': ['Xác nhận đã giao', 'Confirm delivery'], 'cmd.delivery.fail': ['Giao không thành công', 'Record failed delivery'], 'cmd.delivery.replan': ['Xếp lịch giao lại', 'Re-plan'],
    'cmd.delivery.cancel': ['Hủy phiếu, trả hàng về đơn', 'Cancel and return stock to the order'], 'cmd.delivery.invoice': ['Xuất hóa đơn', 'Invoice'], 'cmd.salesOrder.planDelivery': ['Lập phiếu giao', 'Plan delivery'],
    'err.ORDER_NOT_ALLOCATED': ['Đơn hàng đang ở trạng thái {status}, chưa có hàng phân bổ để giao', 'The order is {status}; nothing is allocated for delivery'],
    'err.NOTHING_TO_DELIVER': ['Không có lô hàng nào đang giữ cho đơn này để lập phiếu giao', 'No reserved lots are available on this order to deliver'],
    'err.COLD_CHAIN_TEMP_REQUIRED': ['Hàng chuỗi lạnh bắt buộc ghi nhiệt độ ở bước này', 'Cold-chain goods need a temperature reading at this step'],
    'err.COLD_CHAIN_EXCURSION': ['Nhiệt độ {temp} °C nằm ngoài khoảng {lo}–{hi} °C. Chưa xuất kho; các lô {lots} đã bị phong tỏa chờ QA.', 'Temperature {temp} °C is outside {lo}–{hi} °C. Nothing was dispatched; lots {lots} are blocked pending QA.'],
    'err.ALREADY_INVOICED': ['Phiếu giao này đã được xuất hóa đơn {no}', 'This delivery was already invoiced as {no}'],
    'ntf.excursion': ['Lệch nhiệt độ chuỗi lạnh {temp} °C tại phiếu giao {no}, lô hàng đã bị phong tỏa', 'Cold-chain excursion {temp} °C on delivery {no}; the lots are blocked'],
    'ntf.deliveryFailed': ['Phiếu giao {no} không thành công', 'Delivery {no} failed'],
  });
  addNew({
    'st.PICKING': ['Đang soạn hàng', 'Picking'], 'st.DISPATCHED': ['Đang giao', 'Dispatched'], 'st.FAILED': ['Thất bại', 'Failed'],
    'st.DEALER_CLOSED': ['Đại lý đóng cửa', 'Dealer closed'], 'st.REFUSED_BY_DEALER': ['Đại lý từ chối nhận', 'Refused by dealer'], 'st.WRONG_ADDRESS': ['Sai địa chỉ', 'Wrong address'],
    'st.VEHICLE_BREAKDOWN': ['Xe hỏng dọc đường', 'Vehicle breakdown'], 'st.GOODS_DAMAGED': ['Hàng hư hỏng', 'Goods damaged'], 'st.OTHER': ['Khác', 'Other'],
    'f.plannedDate': ['Ngày giao dự kiến', 'Planned date'], 'f.carrier': ['Đơn vị vận chuyển', 'Carrier'], 'f.vehicleNo': ['Biển số xe', 'Vehicle number'], 'f.driverName': ['Tài xế', 'Driver'],
    'f.freightCost': ['Chi phí vận chuyển', 'Freight cost'], 'f.coldChain': ['Chuỗi lạnh', 'Cold chain'], 'f.shippedAt': ['Ngày xuất kho', 'Shipped'], 'f.deliveredAt': ['Ngày giao', 'Delivered'],
    'f.receivedBy': ['Người nhận', 'Received by'], 'f.receivedAt': ['Thời điểm nhận', 'Received at'], 'f.temperature': ['Nhiệt độ (°C)', 'Temperature (°C)'], 'f.signed': ['Chữ ký', 'Signature'],
    'f.failureReason': ['Lý do không giao được', 'Failure reason'], 'f.deliveryId': ['Phiếu giao hàng', 'Delivery'], 'f.invoiceId': ['Hóa đơn', 'Invoice'], 'f.reserved': ['Đang giữ', 'Reserved'],
  });
  P.roles.grant('WAREHOUSE_OPERATOR', ['delivery.create', 'delivery.confirm']);

  const OPEN = ['PLANNED', 'PICKING', 'DISPATCHED', 'FAILED'];
  const product = (id) => P.get('products', id) || {};
  const pname = (id) => P.L(product(id).name) || id || '';
  const lotOf = (id) => P.get('inventoryLots', id) || {};
  const isCold = (productId) => product(productId).storage === 'COLD';
  const range = () => P.setting('coldChainRange', [2, 8]);
  const seesDealer = (r) => P.canSeeDealer(r.dealerAccountId);
  const invoiceOf = (deliveryId) => P.find('customerInvoices', (i) => i.deliveryId === deliveryId && i.status !== 'CANCELLED');
  const asPicks = (rows) => rows.map((x) => ({ lotId: x.lotId, qty: x.qty }));
  const qtyByLot = (rows) => rows.reduce((m, x) => { m[x.lotId] = (m[x.lotId] || 0) + Number(x.qty || 0); return m; }, {});

  // ---- cold chain ---------------------------------------------------------
  function blockColdLots(r, temp) {
    const [lo, hi] = range();
    const reason = P.t('dl.excursionReason', { no: r.no, temp, lo, hi }, P.tenant().defaultLocale || 'vi');
    const lotIds = [...new Set(r.lines.filter((l) => isCold(l.productId)).map((l) => l.lotId))].filter((id) => ['RELEASED', 'QUARANTINE'].includes(lotOf(id).status));
    for (const id of lotIds) svc.inv.setLotStatus(id, 'BLOCKED', reason);
    r.excursion = true;
    P.notify({ role: 'QA_APPROVER', key: 'ntf.excursion', params: { no: r.no, temp }, link: P.href('delivery', r.id) });
    P.emit('ColdChainExcursion', { deliveryId: r.id, lotIds, temperature: temp });
  }
  function recordTemp(r, stage, temp, note) {
    const [lo, hi] = range();
    const excursion = temp < lo || temp > hi;
    r.temperatureLog = (r.temperatureLog || []).concat([{ stage, temp, at: P.now(), by: P.session.userId, note: note || null, excursion }]);
    if (excursion) blockColdLots(r, temp);
    P.update('deliveries', r.id, {});
    return excursion;
  }
  const needTemp = (r, i) => { if (r.coldChain && i.temperature == null) P.fail('COLD_CHAIN_TEMP_REQUIRED'); };
  const coldLotNos = (r) => r.lines.filter((l) => isCold(l.productId)).map((l) => lotOf(l.lotId).lotNo).join(', ');

  // ---- planning -----------------------------------------------------------
  // moves the chosen reserved lots from the order onto a new delivery; the rest stays reserved on the order
  function plan(orderId, input) {
    input = input || {};
    const o = P.get('salesOrders', orderId);
    if (!o || !P.canSeeDealer(o.dealerAccountId)) P.fail('NOT_FOUND');
    if (!['ALLOCATED', 'PARTIALLY_DELIVERED'].includes(o.status)) P.fail('ORDER_NOT_ALLOCATED', { status: P.ts(o.status) });
    const held = qtyByLot(svc.inv.reservations('salesOrder', o.id));
    const want = input.lines && input.lines.length ? qtyByLot(input.lines.filter((l) => l.lotId)) : held;
    const picks = Object.keys(held).map((lotId) => ({ lotId, qty: Math.min(held[lotId], want[lotId] || 0) })).filter((x) => x.qty > 0);
    if (!picks.length) P.fail('NOTHING_TO_DELIVER');
    const taken = qtyByLot(picks);
    const rest = Object.keys(held).map((lotId) => ({ lotId, qty: held[lotId] - (taken[lotId] || 0) })).filter((x) => x.qty > 0);
    const lines = picks.map((x) => ({ productId: lotOf(x.lotId).productId, lotId: x.lotId, qty: x.qty }));
    const dl = P.insert('deliveries', {
      no: P.nextNo('GH'), salesOrderId: o.id, dealerAccountId: o.dealerAccountId, warehouseId: o.warehouseId, status: 'PLANNED', plannedDate: input.plannedDate || P.days(1), carrier: input.carrier || null, vehicleNo: input.vehicleNo || null,
      driverName: input.driverName || null, freightCost: input.freightCost || 0, currency: o.currency || 'VND', lines, coldChain: lines.some((l) => isCold(l.productId)), attempt: 1, pod: null, temperatureLog: [], shippedAt: null, deliveredAt: null,
      statusHistory: [{ status: 'PLANNED', at: P.now(), by: P.session.userId, cmd: 'create' }],
    });
    svc.inv.release('salesOrder', o.id);
    svc.inv.reserve('delivery', dl.id, picks);
    if (rest.length) svc.inv.reserve('salesOrder', o.id, rest);
    P.audit('DELIVERY.CREATE', 'delivery', dl.id, { salesOrderId: o.id });
    return dl;
  }
  svc.delivery = { plan, recordTemp, invoiceOf };

  const planFields = () => [
    { name: 'plannedDate', type: 'date', required: true, default: () => P.days(1) }, { name: 'freightCost', type: 'money', min: 0, default: 0 },
    { name: 'carrier' }, { name: 'vehicleNo' }, { name: 'driverName' },
  ];
  const pickLineFields = () => [
    { name: 'lot', type: 'computed', label: () => P.tf('lotNo'), value: (l) => (l.lotId ? pname(lotOf(l.lotId).productId) + ' · ' + lotOf(l.lotId).lotNo + ' · ' + P.fmt.date(lotOf(l.lotId).expiryDate) : '') },
    { name: 'reserved', type: 'computed', value: (l) => P.fmt.num(l.reserved) },
    { name: 'qty', type: 'number', min: 0 },
  ];
  if (P.entities.salesOrder) P.entities.salesOrder.commands.push({
    name: 'planDelivery', from: ['ALLOCATED', 'PARTIALLY_DELIVERED'], perm: 'delivery.create', primary: true, show: (r) => svc.inv.reservations('salesOrder', r.id).length > 0,
    form: () => planFields().concat([{ name: 'lines', type: 'lines', label: () => P.t('dl.pickList'), fields: pickLineFields() }]),
    values: (r) => ({ lines: svc.inv.reservations('salesOrder', r.id).map((x) => ({ lotId: x.lotId, reserved: x.qty, qty: x.qty })) }),
    run: (r, i) => { P.go(P.href('delivery', plan(r.id, i).id)); },
  });
  const readyOrders = () => P.where('salesOrders', (o) => ['ALLOCATED', 'PARTIALLY_DELIVERED'].includes(o.status) && P.canSeeDealer(o.dealerAccountId) && svc.inv.reservations('salesOrder', o.id).length > 0);
  const planDialog = (preset) => UI.formModal({
    title: P.t('dl.plan'), values: preset || {},
    fields: [{ name: 'salesOrderId', type: 'ref', collection: 'salesOrders', required: true, filter: (o) => readyOrders().includes(o), optionLabel: (o) => o.no + ' — ' + P.labelOf('dealerAccounts', o.dealerAccountId) }].concat(planFields()),
    onSubmit: (v) => P.cmd('delivery.create', () => { P.requireCan('delivery.create'); const dl = plan(v.salesOrderId, v); UI.toast(P.t('c.created', { what: P.t('ent.delivery') })); P.go(P.href('delivery', dl.id)); }),
  });

  // ---- state changes ------------------------------------------------------
  function dispatch(r, i) {
    const [lo, hi] = range();
    if (r.coldChain && recordTemp(r, 'DISPATCH', i.temperature)) P.fail('COLD_CHAIN_EXCURSION', { temp: i.temperature, lo, hi, lots: coldLotNos(r) });
    svc.inv.post({ type: 'SHIPMENT', warehouseId: r.warehouseId, sourceType: 'delivery', sourceId: r.id, lines: r.lines.map((l) => ({ lotId: l.lotId, qty: -l.qty })), note: r.no, key: 'ship:' + r.id + ':' + (r.attempt || 1) });
    svc.inv.release('delivery', r.id);
    Object.assign(r, { shippedAt: P.today(), vehicleNo: i.vehicleNo || r.vehicleNo || null, driverName: i.driverName || r.driverName || null });
  }
  function confirmDelivery(r, i) {
    if (r.coldChain) recordTemp(r, 'RECEIPT', i.temperature);
    r.pod = { receivedBy: i.receivedBy, at: i.receivedAt || P.today(), note: i.note || null, signed: !!i.signed, signatureRef: i.signed ? 'SIG-' + r.no : null, capturedBy: P.session.userId };
    r.deliveredAt = r.pod.at;
    r.status = 'DELIVERED';
    P.update('deliveries', r.id, {});
    if (svc.sales) svc.sales.syncFulfilment(r.salesOrderId, 'deliver');
    P.emit('SalesOrderDelivered', { salesOrderId: r.salesOrderId, deliveryId: r.id, dealerAccountId: r.dealerAccountId });
  }
  function failDelivery(r, i) {
    svc.inv.post({ type: 'RETURN_CUSTOMER', warehouseId: r.warehouseId, sourceType: 'delivery', sourceId: r.id, lines: asPicks(r.lines), note: r.no, key: 'back:' + r.id + ':' + (r.attempt || 1) });
    svc.inv.reserve('delivery', r.id, asPicks(r.lines));
    r.failures = (r.failures || []).concat([{ reason: i.failureReason, note: i.note || null, at: P.now(), by: P.session.userId, attempt: r.attempt || 1 }]);
    r.failureReason = i.failureReason;
    const seller = (P.get('salesOrders', r.salesOrderId) || {}).salesUserId;
    P.notify({ to: seller, key: 'ntf.deliveryFailed', params: { no: r.no }, link: P.href('delivery', r.id) });
  }
  function cancelDelivery(r) {
    const back = asPicks(svc.inv.reservations('delivery', r.id));
    svc.inv.release('delivery', r.id);
    if (back.length) svc.inv.reserve('salesOrder', r.salesOrderId, back);
  }
  function invoiceDelivery(r) {
    const inv = svc.billing.invoiceDelivery(r.id);
    r.invoiceId = inv.id;
    if (svc.sales) svc.sales.syncFulfilment(r.salesOrderId, 'invoice');
  }

  // ---- views --------------------------------------------------------------
  const table = (key, rows, cols) => UI.table({ key, rows, cols, search: false, pageSize: 50 });
  const col = (key, label, render, align) => ({ key, label, render, align });
  const pickingTab = (r) => UI.section(P.t('dl.pickList'), table('pick:' + r.id, r.lines, [
    col('productId', () => P.tf('productId'), (l) => pname(l.productId)), col('lotId', () => P.tf('lotNo'), (l) => P.linkTo('inventoryLot', l.lotId, lotOf(l.lotId).lotNo) || lotOf(l.lotId).lotNo),
    col('warehouseId', () => P.tf('warehouseId'), (l) => P.labelOf('warehouses', lotOf(l.lotId).warehouseId)), col('expiryDate', () => P.tf('expiryDate'), (l) => P.fmt.date(lotOf(l.lotId).expiryDate)),
    col('status', () => P.tf('status'), (l) => UI.badge(lotOf(l.lotId).status)), col('qty', () => P.tf('qty'), (l) => P.fmt.num(l.qty) + ' ' + (lotOf(l.lotId).uom || ''), 'right'),
  ]));
  function podTab(r) {
    if (!r.pod) return UI.section(P.t('dl.pod'), UI.empty(P.t('dl.noPod')));
    return UI.section(P.t('dl.pod'), [
      UI.kv([[P.tf('receivedBy'), r.pod.receivedBy], [P.tf('receivedAt'), P.fmt.date(r.pod.at)], [P.tf('note'), r.pod.note]]),
      h('div', { style: 'margin-top:12px;border:1px dashed var(--neutral);border-radius:4px;padding:18px;text-align:center;max-width:340px' }, h('div', { class: 'muted' }, P.t('dl.signature')), h('div', { style: 'font-style:italic;margin-top:6px' }, r.pod.signed ? P.t('dl.signed', { ref: r.pod.signatureRef }) : P.t('dl.unsigned'))),
    ]);
  }
  function coldTab(r) {
    const [lo, hi] = range();
    return UI.section(P.t('dl.tempLog'), [
      UI.note(P.t('dl.range', { lo, hi }), r.excursion ? 'bad' : 'info'),
      table('temp:' + r.id, r.temperatureLog || [], [
        col('at', () => P.tf('receivedAt'), (x) => P.fmt.datetime(x.at)), col('stage', () => P.tf('type'), (x) => P.t('dl.stage.' + x.stage)), col('temp', () => P.tf('temperature'), (x) => P.fmt.num(x.temp, 1), 'right'),
        col('ok', () => P.tf('status'), (x) => UI.badge(x.excursion ? 'BLOCKED' : 'OK', P.t(x.excursion ? 'dl.outRange' : 'dl.inRange'), x.excursion ? 'bad' : 'good')), col('by', () => P.tf('performedBy'), (x) => P.userName(x.by)), col('note', () => P.tf('note'), (x) => x.note),
      ]),
    ]);
  }
  const failuresSection = (r) => ((r.failures || []).length ? UI.section(P.t('dl.failures'), UI.timeline(r.failures.map((x) => ({ at: x.at, title: [UI.badge('FAILED', P.ts(x.reason), 'bad'), ' ', P.t('dl.attempt') + ' ' + x.attempt], by: P.userName(x.by), body: x.note })))) : null);
  const tempField = () => ({ name: 'temperature', type: 'number', required: true, step: '0.1' });

  P.entity({
    key: 'delivery', collection: 'deliveries', path: 'deliveries', nav: { section: 'logistics', order: 1.5 }, subtitle: 'dl.sub', create: false,
    perm: { read: 'delivery.read', update: 'delivery.create' },
    title: (r) => r.no, sub: (r) => P.labelOf('dealerAccounts', r.dealerAccountId), scope: seesDealer, statusField: 'status', initial: 'PLANNED', states: ['PLANNED', 'PICKING', 'DISPATCHED', 'DELIVERED'],
    editable: (r) => OPEN.includes(r.status), rowClass: (r) => (r.excursion || r.status === 'FAILED' ? 'row-bad' : ''),
    columns: ['no', 'salesOrderId', 'dealerAccountId', 'plannedDate', 'coldChain', 'freightCost', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'salesOrderId', type: 'ref', collection: 'salesOrders', auto: true }, { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', auto: true },
      { name: 'warehouseId', type: 'ref', collection: 'warehouses', auto: true },
      { name: 'plannedDate', type: 'date' }, { name: 'freightCost', type: 'money', min: 0 }, { name: 'carrier' }, { name: 'vehicleNo' }, { name: 'driverName' },
      { name: 'coldChain', type: 'bool', auto: true }, { name: 'shippedAt', type: 'date', auto: true }, { name: 'deliveredAt', type: 'date', auto: true }, { name: 'status', type: 'select', auto: true },
      { name: 'lines', type: 'lines', auto: true, fields: [
        { name: 'productId', type: 'ref', collection: 'products' }, { name: 'lotId', type: 'ref', collection: 'inventoryLots', optionLabel: (l) => l.lotNo },
        { name: 'expiryDate', type: 'computed', value: (l) => P.fmt.date(lotOf(l.lotId).expiryDate) }, { name: 'qty', type: 'number' },
      ] },
    ],
    listActions: [{ label: () => '+ ' + P.t('dl.plan'), perm: 'delivery.create', kind: 'primary', run: () => planDialog() }],
    banner: (r) => [
      r.excursion ? UI.note(P.t('dl.excursion'), 'bad') : null,
      r.status === 'FAILED' ? UI.note(P.t('dl.failure', { reason: P.ts(r.failureReason) }), 'warn') : null,
    ],
    extraKv: (r) => { const inv = invoiceOf(r.id); return [[P.t('dl.attempt'), r.attempt || 1], inv ? [P.tf('invoiceId'), P.linkTo('customerInvoice', inv.id, inv.no) || inv.no] : null]; },
    overview: failuresSection,
    commands: [
      { name: 'startPicking', from: ['PLANNED'], to: 'PICKING', perm: 'delivery.ship', primary: true },
      { name: 'dispatch', from: ['PICKING'], to: 'DISPATCHED', perm: 'delivery.ship', primary: true,
        form: (r) => [{ name: 'vehicleNo' }, { name: 'driverName' }].concat(r.coldChain ? [tempField()] : []), values: (r) => ({ vehicleNo: r.vehicleNo, driverName: r.driverName }),
        guard: needTemp, run: dispatch },
      { name: 'logTemperature', from: ['DISPATCHED'], perm: 'delivery.ship', show: (r) => r.coldChain, form: () => [tempField(), { name: 'note', type: 'textarea' }], run: (r, i) => { recordTemp(r, 'TRANSIT', i.temperature, i.note); } },
      { name: 'confirm', from: ['DISPATCHED'], to: 'DELIVERED', perm: 'delivery.confirm', primary: true,
        form: (r) => [{ name: 'receivedBy', required: true }, { name: 'receivedAt', type: 'date', required: true, default: () => P.today() }].concat(r.coldChain ? [tempField()] : [], [{ name: 'signed', type: 'bool', checkLabel: P.t('dl.signedCheck') }, { name: 'note', type: 'textarea' }]),
        guard: needTemp, run: confirmDelivery },
      { name: 'fail', from: ['DISPATCHED'], to: 'FAILED', perm: 'delivery.confirm', danger: true,
        form: () => [{ name: 'failureReason', type: 'select', options: ['DEALER_CLOSED', 'REFUSED_BY_DEALER', 'WRONG_ADDRESS', 'VEHICLE_BREAKDOWN', 'GOODS_DAMAGED', 'OTHER'], required: true }, { name: 'note', type: 'textarea' }], run: failDelivery },
      { name: 'replan', from: ['FAILED'], to: 'PLANNED', perm: 'delivery.create', primary: true, form: () => [{ name: 'plannedDate', type: 'date', required: true, default: () => P.days(1) }],
        run: (r, i) => { Object.assign(r, { plannedDate: i.plannedDate, attempt: (r.attempt || 1) + 1, shippedAt: null }); } },
      { name: 'cancel', from: ['PLANNED', 'PICKING', 'FAILED'], to: 'CANCELLED', perm: 'delivery.create', reason: true, danger: true, run: cancelDelivery },
      { name: 'invoice', from: ['DELIVERED'], perm: 'finance.invoice.create', primary: true, confirm: true, show: (r) => !invoiceOf(r.id),
        guard: (r) => { const inv = invoiceOf(r.id); if (inv) P.fail('ALREADY_INVOICED', { no: inv.no }); }, run: invoiceDelivery },
    ],
    tabs: [
      { key: 'picking', render: pickingTab },
      { key: 'pod', render: podTab },
      { key: 'coldChain', show: (r) => r.coldChain, render: coldTab },
    ],
  });

  // ---- planning board -----------------------------------------------------
  const territoryOf = (r) => (P.get('dealerAccounts', r.dealerAccountId) || {}).territoryId;
  const boardCols = () => [
    col('territory', () => P.tf('territoryId'), (r) => P.labelOf('territories', territoryOf(r))), col('no', () => P.tf('no'), (r) => UI.link(r.no, P.href('delivery', r.id))),
    col('dealer', () => P.tf('dealerAccountId'), (r) => P.labelOf('dealerAccounts', r.dealerAccountId)), col('order', () => P.tf('salesOrderId'), (r) => P.linkTo('salesOrder', r.salesOrderId) || ''),
    col('cold', () => P.tf('coldChain'), (r) => (r.coldChain ? UI.badge('COLD', P.t('dl.cold'), r.excursion ? 'bad' : 'info') : '')), col('qty', () => P.tf('qty'), (r) => P.fmt.num(P.sum(r.lines, 'qty')), 'right'),
    col('freight', () => P.tf('freightCost'), (r) => P.fmt.money(r.freightCost || 0), 'right'), col('status', () => P.tf('status'), (r) => UI.badge(r.status)),
  ];
  function boardPage() {
    const terr = P.vs('dlboard:terr', '');
    const all = P.where('deliveries', (d) => OPEN.includes(d.status) && seesDealer(d));
    const rows = all.filter((d) => !terr || territoryOf(d) === terr).sort((a, b) => P.collate(P.labelOf('territories', territoryOf(a)), P.labelOf('territories', territoryOf(b))));
    const byDate = P.groupBy(rows, (d) => d.plannedDate || '');
    const ready = readyOrders();
    const filter = h('select', { class: 'inp menu', 'aria-label': P.tf('territoryId'), onchange: (e) => { P.vsSet('dlboard:terr', e.target.value); P.render(); } },
      h('option', { value: '' }, P.t('dl.allTerritories')), P.all('territories').map((t) => h('option', { value: t.id, selected: t.id === terr }, P.L(t.name))));
    const day = (date) => UI.section([date ? P.fmt.date(date) : P.t('dl.noDate'), ' · ', P.t('dl.freight'), ' ', P.fmt.money(P.sum(byDate[date], 'freightCost'))], table('board:' + date, byDate[date], boardCols()));
    return UI.page({
      title: P.t('dl.board'), subtitle: P.t('dl.boardSub'),
      actions: [filter, P.can('delivery.create') ? UI.btn('+ ' + P.t('dl.plan'), () => planDialog(), 'primary') : null],
      body: [
        UI.stats(UI.stat(P.t('dl.open'), rows.length), UI.stat(P.t('dl.cold'), rows.filter((d) => d.coldChain).length, null, 'info'), UI.stat(P.t('dl.failed'), rows.filter((d) => d.status === 'FAILED').length, null, 'bad'), UI.stat(P.t('dl.freight'), P.fmt.compact(P.sum(rows, 'freightCost')))),
        rows.length ? Object.keys(byDate).sort().map(day) : UI.section(null, UI.empty()),
        P.can('sales_order.read') ? UI.section(P.t('dl.ready'), table('board:ready', ready, [
          col('no', () => P.tf('no'), (o) => P.linkTo('salesOrder', o.id) || o.no), col('dealer', () => P.tf('dealerAccountId'), (o) => P.labelOf('dealerAccounts', o.dealerAccountId)),
          col('territory', () => P.tf('territoryId'), (o) => P.labelOf('territories', territoryOf(o))), col('status', () => P.tf('status'), (o) => UI.badge(o.status)),
          col('x', '', (o) => (P.can('delivery.create') ? UI.btn(P.t('dl.plan'), () => planDialog({ salesOrderId: o.id }), 'ghost') : '')),
        ])) : null,
      ],
    });
  }
  P.page({ path: 'delivery-board', perm: 'delivery.read', render: boardPage, nav: { section: 'logistics', order: 1.6, label: 'dl.board' } });

  // ---- sample data: one ambient delivery being picked, one cold-chain delivery on the road
  const S = P.store.seed, D = P.days;
  const line = (productId, qty, price) => ({ productId, qty, price, discountPct: 0, taxPct: 5 });
  const sum = (lines) => { const subtotal = P.sum(lines, (l) => l.qty * l.price), tax = Math.round(subtotal * 0.05); return { subtotal, discount: 0, tax, total: subtotal + tax }; };
  const SO = (id, no, dealer, daysAgo, lines) => Object.assign({ id, no, dealerAccountId: dealer, orderDate: D(-daysAgo), status: 'ALLOCATED', salesUserId: 'u_s2', warehouseId: 'wh_fg', legalEntityId: 'le1', currency: 'VND', paymentTermDays: 30, lines, confirmedAt: new Date(Date.now() - daysAgo * 864e5).toISOString(), statusHistory: [] }, sum(lines));
  S('salesOrders', [
    SO('so7', 'SO-2611-0012', 'd8', 3, [line('p_iod', 40, 387000), line('p_ade', 100, 79000)]),
    SO('so8', 'SO-2611-0014', 'd7', 2, [line('p_nd', 120, 133500), line('p_tylo', 200, 117500)]),
  ]);
  const DL = (id, no, so, dealer, status, lines, extra) => Object.assign({ id, no, salesOrderId: so, dealerAccountId: dealer, warehouseId: 'wh_fg', status, plannedDate: D(0), lines, pod: null, coldChain: false, attempt: 1, temperatureLog: [], currency: 'VND', shippedAt: null, deliveredAt: null, statusHistory: [] }, extra || {});
  S('deliveries', () => [
    DL('dl4', 'GH-2611-0018', 'so7', 'd8', 'PICKING', [{ productId: 'p_iod', lotId: 'l_iod_a', qty: 40 }, { productId: 'p_ade', lotId: 'l_ade_a', qty: 100 }], { carrier: 'Đội xe An Khang', vehicleNo: '62C-123.45', driverName: 'Trần Văn Bình', freightCost: 1200000 }),
    DL('dl5', 'GH-2611-0019', 'so8', 'd7', 'DISPATCHED', [{ productId: 'p_nd', lotId: 'l_nd_a', qty: 120 }], { coldChain: true, shippedAt: D(0), carrier: 'Vận tải lạnh Miền Đông (mẫu)', vehicleNo: '60H-678.90', driverName: 'Lê Hoàng Phát', freightCost: 2600000,
      temperatureLog: [{ stage: 'DISPATCH', temp: 4.5, at: P.now(), by: 'u_wh', note: null, excursion: false }] }),
  ]);
  const RS = (id, sourceType, sourceId, lotId, productId, qty) => ({ id, sourceType, sourceId, lotId, productId, qty, status: 'ACTIVE' });
  S('inventoryReservations', [RS('rs_dl4a', 'delivery', 'dl4', 'l_iod_a', 'p_iod', 40), RS('rs_dl4b', 'delivery', 'dl4', 'l_ade_a', 'p_ade', 100), RS('rs_so8', 'salesOrder', 'so8', 'l_tylo_a', 'p_tylo', 200)]);
})(window.P);
