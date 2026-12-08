(function (P) {
  const UI = P.ui, h = P.h;
  const L = (vi, en) => ({ vi, en });
  P.i18n.add({
    'nav.planning': ['Kế hoạch sản xuất', 'Production planning'], 'nav.mrp': ['Nhu cầu nguyên vật liệu', 'Material requirements'],
    'ent.productionPlan': ['Kế hoạch sản xuất', 'Production plan'], 'ent.productionPlan.pl': ['Bản kế hoạch sản xuất', 'Production plans'],
    'ent.productionOrder': ['Lệnh sản xuất', 'Production order'], 'ent.productionOrder.pl': ['Lệnh sản xuất', 'Production orders'],
    'ent.productionBatch': ['Lô sản xuất', 'Batch'], 'ent.productionBatch.pl': ['Lô sản xuất', 'Batches'],
    'ent.shiftRecord': ['Nhật ký ca', 'Shift record'], 'ent.shiftRecord.pl': ['Nhật ký ca và dừng máy', 'Shift and downtime records'],
    'pp.sub': ['Nhu cầu = đơn hàng đã xác nhận + tồn kho mục tiêu {days} ngày theo dự báo, trừ tồn khả dụng, hàng biệt trữ và lệnh đang mở.', 'Demand = confirmed sales orders + {days} days of stock cover from the forecast, less available stock, quarantined stock and open orders.'],
    'pp.noFormula': ['Chưa có công thức gốc nào được phê duyệt. Lệnh sản xuất chỉ được lập từ phiên bản công thức đã duyệt.', 'No master formula is approved yet. Production orders can only be created from an approved formula version.'],
    'pp.demand': ['Cân đối cung cầu thành phẩm', 'Finished-goods demand and supply'], 'pp.forecast': ['Dự báo / tháng', 'Forecast / month'], 'pp.orders': ['Đơn đã xác nhận', 'Confirmed orders'],
    'pp.available': ['Tồn khả dụng', 'Available'], 'pp.quarantine': ['Đang biệt trữ', 'In quarantine'], 'pp.wip': ['Lệnh đang mở', 'Open orders'], 'pp.cover': ['Đủ bán (ngày)', 'Cover (days)'],
    'pp.net': ['Cần sản xuất', 'Net requirement'], 'pp.proposed': ['Đề xuất (mẻ)', 'Proposed batches'], 'pp.formula': ['Công thức đã duyệt', 'Approved formula'], 'pp.none': ['Chưa có', 'None'],
    'pp.createPlan': ['Lập kế hoạch từ đề xuất', 'Create plan from proposals'], 'pp.createOrder': ['Lập lệnh', 'Create order'], 'pp.editForecast': ['Sửa dự báo', 'Edit forecast'],
    'pp.below': ['Sản phẩm dưới mức tồn mục tiêu', 'Products below target cover'], 'pp.batches': ['Số mẻ đề xuất', 'Proposed batches'], 'pp.shortages': ['Nguyên liệu thiếu', 'Material shortages'],
    'pp.planName': ['Kế hoạch từ cân đối cung cầu ngày {date}', 'Plan from demand review of {date}'],
    'mrp.sub': ['Nhu cầu tính theo định mức của phiên bản công thức đã duyệt. Chỉ lô nguyên liệu đã xuất xưởng mới được tính là khả dụng.', 'Requirements follow the approved formula version. Only released material lots count as available.'],
    'mrp.open': ['Nhu cầu của lệnh nháp, lệnh đã lập kế hoạch và kế hoạch đã duyệt', 'Requirements of draft and planned orders and approved plans'],
    'mrp.required': ['Cần', 'Required'], 'mrp.shortage': ['Thiếu', 'Shortage'], 'mrp.enough': ['Đủ', 'Covered'], 'mrp.sources': ['Nguồn nhu cầu', 'Demand from'],
    'mrp.perFormula': ['{product} — {formula}, mẻ chuẩn {size} {uom}', '{product} — {formula}, standard batch {size} {uom}'], 'mrp.perBatch': ['Định mức một mẻ', 'Per batch'], 'mrp.feasible': ['Số mẻ sản xuất được', 'Feasible batches'],
    'mrp.noOpen': ['Không có nhu cầu đang mở', 'No open requirements'],
    'po.sub': ['Lệnh sản xuất luôn tham chiếu một phiên bản công thức đã duyệt. Nguyên liệu được giữ chỗ theo hạn dùng gần nhất khi phát hành lệnh.', 'A production order always references an approved formula version. Materials are reserved first-expired-first-out when the order is released.'],
    'po.formulaChanged': ['Phiên bản công thức của lệnh không còn ở trạng thái đã duyệt.', 'The formula version of this order is no longer approved.'],
    'po.regWarning': ['Sản phẩm không có số đăng ký lưu hành còn hiệu lực. Lô sẽ không được xuất xưởng để bán.', 'The product has no valid registration. The batch cannot be released for sale.'],
    'po.completeIntro': ['Sản lượng lý thuyết {planned}. Hiệu suất cho phép {min}% – {max}%. Ngoài giới hạn phải ghi nhận sai lệch.', 'Theoretical output {planned}. Allowed yield {min}% – {max}%. Outside the limits a deviation must be recorded.'],
    'po.theoretical': ['Lý thuyết', 'Theoretical'], 'po.reserved': ['Đã giữ chỗ', 'Reserved'], 'po.actual': ['Thực tế', 'Actual'], 'po.variance': ['Chênh lệch', 'Variance'], 'po.target': ['Cần cân', 'Target'],
    'po.assay': ['Hàm lượng lô (%)', 'Lot assay (%)'], 'po.active': ['Hoạt chất', 'Active'], 'po.yield': ['Hiệu suất', 'Yield'], 'po.yieldLimits': ['Giới hạn hiệu suất', 'Yield limits'],
    'br.dispensing': ['Cấp phát nguyên liệu', 'Dispensing'], 'br.lineClearance': ['Dọn quang dây chuyền', 'Line clearance'], 'br.steps': ['Các bước sản xuất', 'Process steps'], 'br.deviations': ['Sai lệch', 'Deviations'],
    'br.noClearance': ['Chưa dọn quang dây chuyền. Bước đầu tiên bị chặn cho đến khi hoàn tất.', 'Line clearance is not recorded. The first step is blocked until it is.'],
    'br.notDispensed': ['Chưa cấp phát. Số lượng bên dưới là lượng đã giữ chỗ theo từng lô.', 'Not dispensed yet. The quantities below are the reservations per lot.'],
    'br.dispenseIntro': ['Quét hoặc nhập số lô trên nhãn từng thùng để đối chiếu với lô đã giữ chỗ. Lượng cân hoạt chất đã hiệu chỉnh theo hàm lượng thực tế của lô. Sai số cho phép ±{tol}%.', 'Scan or type the lot number on each container to verify it against the reserved lot. Active-ingredient targets are adjusted by the actual lot assay. Tolerance ±{tol}%.'],
    'br.scanned': ['Số lô quét được', 'Scanned lot number'], 'br.step': ['Bước {no}', 'Step {no}'], 'br.critical': ['Trọng yếu', 'Critical'], 'br.ipc': ['Kiểm soát trong quá trình', 'In-process control'],
    'br.performed': ['Thực hiện', 'Performed'], 'br.verified': ['Kiểm tra', 'Verified'], 'br.execute': ['Thực hiện bước', 'Execute step'], 'br.verify': ['Ký kiểm tra', 'Verify'],
    'br.needOther': ['Chờ người khác ký kiểm tra', 'Waiting for another person to verify'], 'br.equipOk': ['Thiết bị {equipment} sẵn sàng.', 'Equipment {equipment} is ready.'],
    'br.equipBlocked': ['Thiết bị {equipment} không được dùng: {reason}. Bước này sẽ bị chặn.', 'Equipment {equipment} cannot be used: {reason}. This step will be blocked.'],
    'br.ipcHint': ['Kết quả ngoài giới hạn sẽ tự động mở một sai lệch.', 'A result outside the limits automatically opens a deviation.'],
    'br.c1': ['Khu vực sạch, không còn sản phẩm và nguyên liệu của lô trước', 'Area is clean; no product or material of the previous batch remains'],
    'br.c2': ['Không còn nhãn, bao bì và hồ sơ của lô trước', 'No labels, packaging or documents of the previous batch remain'],
    'br.c3': ['Đã kiểm tra nhãn tình trạng vệ sinh và hiệu chuẩn của thiết bị', 'Equipment cleaning and calibration status labels were checked'],
    'br.legacy': ['Lô này được sản xuất trước khi áp dụng hồ sơ lô điện tử. Hồ sơ lô giấy được lưu tại phòng QA.', 'This batch predates the electronic batch record. The paper batch record is kept by QA.'],
    'br.devIpc': ['Kết quả IPC ngoài giới hạn tại bước {step}: {test} = {value}', 'IPC result out of limits at step {step}: {test} = {value}'],
    'br.devYield': ['Hiệu suất {yield}% ngoài giới hạn {min}% – {max}%', 'Yield {yield}% outside limits {min}% – {max}%'],
    'bt.sub': ['Mỗi lô có hồ sơ lô, tiêu hao thực tế so với định mức, phả hệ nguyên liệu và tình trạng chất lượng.', 'Each batch carries its batch record, actual versus planned consumption, material genealogy and quality status.'],
    'bt.materialCost': ['Chi phí nguyên vật liệu', 'Material cost'], 'bt.unitCost': ['Giá thành nguyên vật liệu / đơn vị', 'Material cost per unit'], 'bt.standardCost': ['Giá thành chuẩn', 'Standard cost'],
    'bt.costVariance': ['Chênh lệch so với chuẩn', 'Variance to standard'], 'bt.costMethod': ['Phương pháp: nguyên vật liệu theo giá vốn thực tế của từng lô đã dùng. Nhân công và chi phí chung do kế toán giá thành phân bổ.', 'Method: materials at the actual unit cost of each lot used. Labor and overhead are allocated by cost accounting.'],
    'bt.backward': ['Truy ngược: lô nguyên liệu và nhà cung cấp', 'Backward: material lots and suppliers'], 'bt.forward': ['Truy xuôi: tồn kho và giao hàng', 'Forward: stock and deliveries'],
    'bt.inspections': ['Phiếu kiểm nghiệm', 'Inspections'], 'bt.fullTrace': ['Mở trang truy xuất nguồn gốc', 'Open the traceability page'], 'bt.producers': ['Người tham gia sản xuất', 'People involved in production'],
    'sh.sub': ['Sản lượng, nhân lực và thời gian dừng máy theo từng ca.', 'Output, headcount and downtime for each shift.'], 'sh.downtime30': ['Dừng máy 30 ngày (phút)', 'Downtime, 30 days (minutes)'], 'sh.output30': ['Sản lượng 30 ngày', 'Output, 30 days'], 'sh.shifts30': ['Số ca 30 ngày', 'Shifts, 30 days'],
    'tab.materials': ['Nguyên vật liệu', 'Materials'], 'tab.batchRecord': ['Hồ sơ lô', 'Batch record'], 'tab.consumption': ['Tiêu hao', 'Consumption'], 'tab.genealogy': ['Phả hệ', 'Genealogy'], 'tab.quality': ['Chất lượng', 'Quality'], 'tab.cost': ['Giá thành', 'Cost'],
    'cmd.productionPlan.approve': ['Duyệt kế hoạch', 'Approve plan'], 'cmd.productionPlan.createOrders': ['Lập lệnh sản xuất', 'Create production orders'], 'cmd.productionPlan.close': ['Đóng kế hoạch', 'Close plan'], 'cmd.productionPlan.cancel': ['Hủy kế hoạch', 'Cancel plan'],
    'cmd.productionOrder.plan': ['Đưa vào kế hoạch', 'Plan'], 'cmd.productionOrder.release': ['Phát hành và giữ chỗ nguyên liệu', 'Release and reserve materials'], 'cmd.productionOrder.reallocate': ['Giữ chỗ lại nguyên liệu', 'Re-reserve materials'],
    'cmd.productionOrder.start': ['Bắt đầu sản xuất', 'Start production'], 'cmd.productionOrder.dispense': ['Cấp phát nguyên liệu', 'Dispense materials'], 'cmd.productionOrder.lineClearance': ['Xác nhận dọn quang', 'Confirm line clearance'],
    'cmd.productionOrder.executeStep': ['Thực hiện bước', 'Execute step'], 'cmd.productionOrder.verifyStep': ['Ký kiểm tra bước trọng yếu', 'Verify critical step'], 'cmd.productionOrder.complete': ['Hoàn tất và nhập thành phẩm', 'Complete and post output'],
    'cmd.productionOrder.close': ['Đóng lệnh', 'Close order'], 'cmd.productionOrder.cancel': ['Hủy lệnh', 'Cancel order'],
    'f.formulaId': ['Công thức', 'Formula'], 'f.plannedQty': ['Sản lượng kế hoạch', 'Planned quantity'], 'f.plannedStart': ['Ngày bắt đầu dự kiến', 'Planned start'], 'f.materialWarehouseId': ['Kho nguyên liệu', 'Material warehouse'],
    'f.outputWarehouseId': ['Kho nhập thành phẩm', 'Output warehouse'], 'f.batchId': ['Lô sản xuất', 'Batch'], 'f.outputQty': ['Sản lượng thực tế', 'Output quantity'], 'f.yieldPct': ['Hiệu suất (%)', 'Yield (%)'],
    'f.deviationReason': ['Giải trình sai lệch hiệu suất', 'Yield deviation explanation'], 'f.productionOrderId': ['Lệnh sản xuất', 'Production order'], 'f.formulaVersionId': ['Phiên bản công thức', 'Formula version'],
    'f.producedBy': ['Người sản xuất', 'Produced by'], 'f.releasedBy': ['Người xuất xưởng', 'Released by'], 'f.releasedAt': ['Ngày xuất xưởng', 'Released on'], 'f.material': ['Nguyên vật liệu', 'Material'],
    'f.periodFrom': ['Từ ngày', 'From'], 'f.periodTo': ['Đến ngày', 'To'], 'f.plannedDate': ['Ngày dự kiến', 'Planned date'], 'f.monthlyQty': ['Dự báo bán / tháng', 'Forecast sales / month'],
    'f.shift': ['Ca', 'Shift'], 'f.supervisorId': ['Trưởng ca', 'Shift supervisor'], 'f.headcount': ['Số người', 'Headcount'], 'f.downtimeMinutes': ['Dừng máy (phút)', 'Downtime (minutes)'], 'f.downtimeReason': ['Nguyên nhân dừng máy', 'Downtime reason'],
    'f.equipmentId': ['Thiết bị', 'Equipment'], 'f.remark': ['Nhận xét', 'Remark'], 'f.ipcResult': ['Kết quả IPC', 'IPC result'], 'f.supplierLot': ['Số lô nhà cung cấp', 'Supplier lot'],
    'st.MORNING': ['Ca sáng', 'Morning'], 'st.AFTERNOON': ['Ca chiều', 'Afternoon'], 'st.NIGHT': ['Ca đêm', 'Night'],
    'st.BREAKDOWN': ['Hỏng máy', 'Breakdown'], 'st.CHANGEOVER': ['Chuyển đổi sản phẩm', 'Changeover'], 'st.MATERIAL_WAIT': ['Chờ nguyên liệu', 'Waiting for material'], 'st.CLEANING': ['Vệ sinh', 'Cleaning'], 'st.POWER_CUT': ['Mất điện', 'Power cut'],
    'st.DONE': ['Đã thực hiện', 'Done'], 'st.PASSED': ['Đạt', 'Passed'],
    'err.FORMULA_NOT_APPROVED': ['Lệnh sản xuất phải tham chiếu một phiên bản công thức đã được phê duyệt', 'A production order must reference an approved formula version'],
    'err.QTY_POSITIVE': ['Số lượng phải lớn hơn 0', 'The quantity must be greater than 0'],
    'err.NO_PROPOSALS': ['Hiện không có đề xuất sản xuất nào', 'There are no production proposals right now'],
    'err.NOT_RESERVED': ['Lệnh chưa được giữ chỗ nguyên liệu', 'No materials are reserved for this order'],
    'err.ALREADY_DISPENSED': ['Nguyên liệu của lệnh này đã được cấp phát', 'Materials for this order are already dispensed'],
    'err.DISPENSE_LINE_MISSING': ['Chưa nhập lượng cân cho lô {lot}', 'No weighed quantity was entered for lot {lot}'],
    'err.LOT_MISMATCH': ['Số lô quét được "{scanned}" không khớp với lô đã giữ chỗ {expected}', 'Scanned lot "{scanned}" does not match the reserved lot {expected}'],
    'err.WEIGHT_OUT_OF_TOLERANCE': ['Lượng cân lô {lot} là {actual}, lệch quá ±{tol}% so với mức cần {target}', 'Lot {lot}: weighed {actual}, more than ±{tol}% away from the target {target}'],
    'err.DISPENSING_REQUIRED': ['Phải cấp phát nguyên liệu trước', 'Materials must be dispensed first'],
    'err.LINE_CLEARANCE_REQUIRED': ['Phải dọn quang dây chuyền trước bước đầu tiên', 'Line clearance is required before the first step'],
    'err.LINE_CLEARANCE_INCOMPLETE': ['Phải xác nhận đủ mọi mục dọn quang', 'Every line-clearance check must be confirmed'],
    'err.NO_PENDING_STEP': ['Không còn bước nào chờ thực hiện', 'No step is waiting to be executed'],
    'err.VERIFICATION_PENDING': ['Bước {step} là bước trọng yếu và chưa được người thứ hai ký kiểm tra', 'Step {step} is critical and has not been verified by a second person'],
    'err.EQUIPMENT_NOT_USABLE': ['Thiết bị {equipment} không được dùng cho sản xuất: {reason}', 'Equipment {equipment} cannot be used for production: {reason}'],
    'err.IPC_RESULT_REQUIRED': ['Phải nhập kết quả kiểm soát trong quá trình: {test}', 'The in-process control result is required: {test}'],
    'err.NO_STEP_TO_VERIFY': ['Không có bước nào chờ ký kiểm tra', 'No step is waiting for verification'],
    'err.VERIFIER_SAME_AS_PERFORMER': ['Người kiểm tra phải khác người đã thực hiện bước này', 'The verifier must be a different person from the one who performed the step'],
    'err.STEPS_INCOMPLETE': ['Còn {n} bước chưa thực hiện hoặc chưa được ký kiểm tra', '{n} steps are not executed or not verified yet'],
    'err.OUTPUT_REQUIRED': ['Sản lượng thực tế phải lớn hơn 0', 'The output quantity must be greater than 0'],
    'err.YIELD_OUT_OF_LIMITS': ['Hiệu suất {yield}% nằm ngoài giới hạn {min}% – {max}%. Phải nhập giải trình để mở sai lệch.', 'Yield {yield}% is outside the limits {min}% – {max}%. Enter an explanation to open a deviation.'],
    'err.ORDER_BATCH_OPEN': ['Lô {batch} chưa có quyết định của QA', 'Batch {batch} has no QA decision yet'],
    'ntf.batchCompleted': ['Lô {batch} đã hoàn tất sản xuất, chờ kiểm nghiệm', 'Batch {batch} is completed and waiting for QC'],
  });
  P.roles.grant('PRODUCTION_PLANNER', ['production_order.cancel', 'production_order.close']);
  P.roles.grant('PRODUCTION_OPERATOR', ['production_plan.read']);
  UI.setKind('MORNING', 'neutral'); UI.setKind('AFTERNOON', 'neutral'); UI.setKind('NIGHT', 'neutral');

  const r2 = (n) => Math.round(n * 100) / 100, r3 = (n) => Math.round(n * 1000) / 1000;
  const me = () => P.session.userId;
  const lotOf = (id) => P.get('inventoryLots', id);
  const lotNo = (id) => (lotOf(id) || {}).lotNo || id || '';
  const pName = (id) => P.labelOf('products', id);
  const formulaOf = (id) => P.get('formulas', id);
  const fLabel = (f) => (f ? f.code + ' v' + f.version : '');
  const approved = (productId) => P.where('formulas', (f) => f.status === 'APPROVED' && (!productId || f.productId === productId));
  const num = (n, uom) => P.fmt.num(n) + (uom ? ' ' + uom : '');
  const limitText = (x) => (x.min != null ? P.fmt.num(x.min) : '…') + ' – ' + (x.max != null ? P.fmt.num(x.max) : '…') + (x.unit ? ' ' + x.unit : '');
  const eqLabel = (id) => (!id ? '—' : P.svc.equip ? P.svc.equip.name(id) : id);
  const both = (key, params) => ({ vi: P.t(key, params('vi'), 'vi'), en: P.t(key, params('en'), 'en') });
  const raise = (d) => (P.svc.qms ? P.svc.qms.raiseDeviation(d) : P.insert('deviations', Object.assign({ no: P.nextNo('SL'), status: 'OPEN', reportedBy: me() }, d)));
  const relOr = (key, rows, cols) => (P.entities[key] ? P.rel(key, rows, cols) : UI.empty());
  const regOk = (productId) => {
    if (P.svc.reg.valid(productId)) return true;
    if (P.setting('registrationBlock', 'HARD') === 'HARD') P.fail('REGISTRATION_INVALID', { product: pName(productId) });
    return false;
  };

  // ---- planning -----------------------------------------------------------
  const coverDays = () => P.setting('stockCoverDays', 45);
  const OPEN_ORDER = ['DRAFT', 'PLANNED', 'RELEASED', 'IN_PROGRESS'];
  function demand() {
    const soBy = P.groupBy(P.where('salesOrders', (o) => ['CONFIRMED', 'ALLOCATED', 'PARTIALLY_DELIVERED'].includes(o.status)).flatMap((o) => o.lines || []), 'productId');
    const wipBy = P.groupBy(P.where('productionOrders', (o) => OPEN_ORDER.includes(o.status)), 'productId');
    const fcBy = P.groupBy(P.all('demandForecasts'), 'productId');
    return P.where('products', (p) => p.type === 'FINISHED' && p.status === 'ACTIVE').map((p) => {
      const forecast = P.sum(fcBy[p.id] || [], 'monthlyQty'), orders = P.sum(soBy[p.id] || [], 'qty'), wip = P.sum(wipBy[p.id] || [], 'plannedQty');
      const available = P.svc.inv.available(p.id), quarantine = P.svc.inv.onHand(p.id, { status: 'QUARANTINE' });
      const net = Math.max(0, Math.round(orders + (forecast / 30) * coverDays() - available - quarantine - wip));
      const formula = approved(p.id)[0] || null;
      return { id: p.id, product: p, forecast, orders, available, quarantine, wip, cover: forecast ? Math.round(((available + quarantine) / forecast) * 30) : null, net, formula, batches: formula && net ? Math.ceil(net / formula.batchSize) : 0 };
    });
  }
  const planLineNeeds = (l) => { const f = formulaOf(l.formulaId); return f ? (f.lines || []).map((m) => ({ productId: m.productId, uom: m.uom, qty: r3((m.qty * l.qty) / f.batchSize), source: fLabel(f) })) : []; };
  function requirements() {
    const fromOrders = P.where('productionOrders', (o) => ['DRAFT', 'PLANNED'].includes(o.status)).flatMap((o) => (o.materials || []).map((m) => ({ productId: m.productId, uom: m.uom, qty: m.theoreticalQty, source: o.no })));
    const fromPlans = P.where('productionPlans', (p) => p.status === 'APPROVED').flatMap((p) => (p.lines || []).filter((l) => !l.productionOrderId)).flatMap(planLineNeeds);
    const by = P.groupBy(fromOrders.concat(fromPlans), 'productId');
    return Object.keys(by).map((productId) => {
      const required = r3(P.sum(by[productId], 'qty')), available = P.svc.inv.available(productId);
      return { id: productId, productId, uom: by[productId][0].uom, required, available, quarantine: P.svc.inv.onHand(productId, { status: 'QUARANTINE' }), shortage: Math.max(0, r3(required - available)), sources: [...new Set(by[productId].map((x) => x.source))].join(', ') };
    });
  }

  function forecastDialog(row) {
    UI.formModal({ title: P.t('pp.editForecast') + ': ' + P.L(row.product.name), fields: [{ name: 'monthlyQty', type: 'number', required: true, min: 0 }], values: { monthlyQty: row.forecast },
      onSubmit: (v) => P.cmd('forecast.update', () => {
        P.requireCan('production_plan.update');
        const cur = P.find('demandForecasts', (f) => f.productId === row.id);
        if (cur) P.update('demandForecasts', cur.id, { monthlyQty: v.monthlyQty }); else P.insert('demandForecasts', { productId: row.id, monthlyQty: v.monthlyQty });
        P.audit('FORECAST_UPDATED', 'product', row.id, { monthlyQty: v.monthlyQty });
      }) });
  }
  function planFromProposals(rows) {
    let plan;
    P.cmd('productionPlan.fromProposals', () => {
      P.requireCan('production_plan.create');
      const picks = rows.filter((r) => r.batches > 0);
      if (!picks.length) P.fail('NO_PROPOSALS');
      plan = P.insert('productionPlans', { no: P.nextNo('KH'), name: P.t('pp.planName', { date: P.fmt.date(P.today()) }), periodFrom: P.today(), periodTo: P.days(30), status: 'DRAFT', statusHistory: [{ status: 'DRAFT', at: P.now(), by: me(), cmd: 'create' }],
        lines: picks.map((r, i) => ({ productId: r.id, formulaId: r.formula.id, qty: r.batches * r.formula.batchSize, plannedDate: P.days(3 + i * 2), productionOrderId: null })) });
      P.audit('PRODUCTIONPLAN.CREATE', 'productionPlan', plan.id);
    });
    if (plan) P.go(P.href('productionPlan', plan.id));
  }
  function planningPage() {
    const rows = demand(), needs = requirements();
    const qty = (key) => ({ key, label: () => P.t('pp.' + key), align: 'right', render: (r) => P.fmt.num(r[key]) });
    return UI.page({
      title: P.t('nav.planning'), subtitle: P.t('pp.sub', { days: coverDays() }),
      actions: [UI.link(P.t('nav.mrp'), '#/portal/mrp'), P.can('production_plan.create') ? UI.btn(P.t('pp.createPlan'), () => planFromProposals(rows), 'primary') : null],
      body: [
        approved().length ? null : UI.note(P.t('pp.noFormula'), 'warn'),
        UI.stats(UI.stat(P.t('pp.below'), rows.filter((r) => r.net > 0).length, null, 'warn'), UI.stat(P.t('pp.batches'), P.sum(rows, 'batches'), null, 'info'), UI.stat(P.t('pp.shortages'), needs.filter((n) => n.shortage > 0).length, null, needs.some((n) => n.shortage > 0) ? 'bad' : null)),
        UI.section(P.t('pp.demand'), UI.table({ key: 'planning', pageSize: 20, rows, rowClass: (r) => (r.net > 0 ? 'row-warn' : ''), cols: [
          { key: 'product', label: () => P.tf('productId'), render: (r) => P.linkTo('product', r.id, P.L(r.product.name)) || P.L(r.product.name), text: (r) => P.L(r.product.name) },
          { key: 'forecast', label: () => P.t('pp.forecast'), align: 'right', render: (r) => [P.fmt.num(r.forecast), ' ', P.can('production_plan.update') ? h('button', { type: 'button', class: 'btn btn-ghost', style: 'padding:0 6px', 'aria-label': P.t('pp.editForecast'), onclick: () => forecastDialog(r) }, P.t('c.edit')) : null] },
          qty('orders'), qty('available'), qty('quarantine'), qty('wip'),
          { key: 'cover', label: () => P.t('pp.cover'), align: 'right', render: (r) => (r.cover == null ? '—' : r.cover < coverDays() ? UI.badge('LOW', String(r.cover), 'warn') : String(r.cover)) },
          { key: 'net', label: () => P.t('pp.net'), align: 'right', render: (r) => (r.net ? h('strong', null, num(r.net, r.product.uom)) : '—') },
          { key: 'formula', label: () => P.t('pp.formula'), render: (r) => (r.formula ? fLabel(r.formula) : UI.badge('NO', P.t('pp.none'), 'neutral')) },
          { key: 'batches', label: () => P.t('pp.proposed'), align: 'right', render: (r) => (r.batches ? r.batches + ' × ' + P.fmt.num(r.formula.batchSize) : '—') },
          { key: 'x', label: '', render: (r) => (r.formula && P.can('production_order.create') ? UI.btn(P.t('pp.createOrder'), () => P.createEntity('productionOrder', { formulaId: r.formula.id, plannedQty: r.formula.batchSize }), 'ghost') : '') },
        ] })),
      ],
    });
  }
  const needCols = () => [
    { key: 'productId', label: () => P.tf('material'), render: (r) => pName(r.productId), text: (r) => pName(r.productId) },
    { key: 'required', label: () => P.t('mrp.required'), align: 'right', render: (r) => num(r.required, r.uom) },
    { key: 'available', label: () => P.t('pp.available'), align: 'right', render: (r) => num(r.available, r.uom) },
    { key: 'quarantine', label: () => P.t('pp.quarantine'), align: 'right', render: (r) => num(r.quarantine, r.uom) },
    { key: 'shortage', label: () => P.t('mrp.shortage'), align: 'right', render: (r) => (r.shortage > 0 ? UI.badge('FAILED', num(r.shortage, r.uom), 'bad') : UI.badge('OK', P.t('mrp.enough'), 'good')) },
  ];
  function formulaSection(f) {
    const rows = (f.lines || []).map((m) => { const available = P.svc.inv.available(m.productId); return { id: m.productId, productId: m.productId, uom: m.uom, required: m.qty, available, quarantine: P.svc.inv.onHand(m.productId, { status: 'QUARANTINE' }), shortage: Math.max(0, r3(m.qty - available)), feasible: m.qty ? Math.floor(available / m.qty) : 0 }; });
    const feasible = rows.length ? Math.min(...rows.map((r) => r.feasible)) : 0;
    return UI.section(P.t('mrp.perFormula', { product: pName(f.productId), formula: fLabel(f), size: P.fmt.num(f.batchSize), uom: f.uom || '' }),
      [UI.kv([[P.t('mrp.feasible'), UI.badge(feasible ? 'OK' : 'FAILED', String(feasible), feasible ? 'good' : 'bad')]]), UI.table({ key: 'mrp:' + f.id, search: false, pageSize: 30, rows, rowClass: (r) => (r.shortage > 0 ? 'row-bad' : ''), cols: needCols() })]);
  }
  function mrpPage() {
    const needs = requirements(), formulas = approved();
    return UI.page({
      title: P.t('nav.mrp'), subtitle: P.t('mrp.sub'), actions: [UI.link(P.t('nav.planning'), '#/portal/production-planning')],
      body: [
        UI.section(P.t('mrp.open'), needs.length ? UI.table({ key: 'mrp:open', search: false, pageSize: 30, rows: needs, rowClass: (r) => (r.shortage > 0 ? 'row-bad' : ''), cols: needCols().concat([{ key: 'sources', label: () => P.t('mrp.sources') }]) }) : UI.empty(P.t('mrp.noOpen'))),
        formulas.length ? formulas.map(formulaSection) : UI.note(P.t('pp.noFormula'), 'warn'),
      ],
    });
  }
  P.page({ path: 'production-planning', perm: 'production_plan.read', render: planningPage, nav: { section: 'mfg', order: 1, label: 'nav.planning' } });
  P.page({ path: 'mrp', perm: 'production_plan.read', render: mrpPage, nav: { section: 'mfg', order: 3, label: 'nav.mrp' } });

  // ---- production orders --------------------------------------------------
  function snapshot(vals) {
    const f = formulaOf(vals.formulaId);
    if (!f || f.status !== 'APPROVED') P.fail('FORMULA_NOT_APPROVED');
    if (!(vals.plannedQty > 0)) P.fail('QTY_POSITIVE');
    const k = vals.plannedQty / f.batchSize;
    return Object.assign(vals, {
      productId: f.productId, uom: f.uom, formulaCode: f.code, formulaVersion: f.version, yieldMinPct: f.yieldMinPct, yieldMaxPct: f.yieldMaxPct, allocations: [],
      materials: (f.lines || []).map((l) => ({ productId: l.productId, uom: l.uom, isActive: !!l.isActive, theoreticalQty: r3(l.qty * k) })),
      record: { dispensing: [], dispensedAt: null, lineClearance: null, steps: (f.steps || []).map((s) => ({ no: s.no, name: s.name, critical: !!s.critical, ipc: s.ipc || null, equipmentId: s.equipmentId || null, status: 'PENDING' })) },
    });
  }
  function createOrder(vals) {
    const row = snapshot(Object.assign({ warehouseId: 'wh_rm', outputWarehouseId: 'wh_fg', plannedStart: P.days(1), status: 'DRAFT' }, vals));
    row.no = P.nextNo('LSX');
    row.statusHistory = [{ status: row.status, at: P.now(), by: me(), cmd: 'create' }];
    const created = P.insert('productionOrders', row);
    P.audit('PRODUCTIONORDER.CREATE', 'productionOrder', created.id, { formula: row.formulaCode, version: row.formulaVersion });
    return created;
  }
  const rec = (o) => o.record || { dispensing: [], steps: [] };
  const dispensed = (o) => !!rec(o).dispensedAt;
  const nextStep = (o) => rec(o).steps.find((s) => s.status === 'PENDING');
  const awaiting = (o) => rec(o).steps.find((s) => s.status === 'DONE' && s.critical && !s.verifiedBy);
  const producers = (o) => [...new Set(rec(o).dispensing.map((d) => d.by).concat(rec(o).steps.flatMap((s) => [s.performedBy, s.verifiedBy]), [rec(o).lineClearance && rec(o).lineClearance.by, o.completedBy]).filter(Boolean))];
  const equip = (o, s) => (s.equipmentId && P.svc.equip ? P.svc.equip.usable(s.equipmentId, { orderId: o.id }) : { ok: true });
  const formulaText = (o) => (o.formulaCode ? o.formulaCode + ' v' + o.formulaVersion : fLabel(formulaOf(o.formulaId)));

  // potency adjustment: an active ingredient is weighed as theoretical × 100 / lot assay
  function target(m, a) {
    const lot = lotOf(a.lotId);
    const assay = m.isActive && lot.assay ? lot.assay : null;
    const targetQty = assay ? r3((a.qty * 100) / assay) : a.qty;
    if (targetQty > P.svc.inv.lotAvailable(lot)) P.fail('INSUFFICIENT_STOCK', { lot: lot.lotNo, onHand: P.fmt.num(P.svc.inv.lotAvailable(lot)), requested: P.fmt.num(targetQty) });
    return { productId: m.productId, uom: m.uom, lotId: a.lotId, isActive: m.isActive, assay, theoreticalQty: a.qty, targetQty };
  }
  const allocate = (o) => (o.materials || []).flatMap((m) => P.svc.inv.allocateFEFO(m.productId, m.theoreticalQty, o.warehouseId).map((a) => target(m, a)));
  const reserve = (o, allocs) => P.svc.inv.reserve('productionOrder', o.id, allocs.map((a) => ({ lotId: a.lotId, qty: a.targetQty })));
  function release(o) {
    const allocs = allocate(o);
    reserve(o, allocs);
    Object.assign(o, { allocations: allocs, registrationWarning: !P.svc.reg.valid(o.productId), releasedBy: me(), releasedAt: P.now() });
  }
  function reallocate(o) {
    P.svc.inv.release('productionOrder', o.id);
    let allocs;
    try { allocs = allocate(o); } catch (e) { reserve(o, o.allocations || []); throw e; }
    reserve(o, allocs);
    o.allocations = allocs;
  }

  const tolerance = () => P.setting('dispenseTolerancePct', 2);
  const inputLine = (i, a) => (i.lines || []).find((l) => l.lotId === a.lotId);
  function checkDispense(o, i) {
    if (dispensed(o)) P.fail('ALREADY_DISPENSED');
    if (!(o.allocations || []).length) P.fail('NOT_RESERVED');
    const missing = o.allocations.find((a) => { const l = inputLine(i, a); return !l || l.qty == null || l.qty <= 0; });
    if (missing) P.fail('DISPENSE_LINE_MISSING', { lot: lotNo(missing.lotId) });
    const wrong = o.allocations.find((a) => P.norm(inputLine(i, a).scannedLot || '').trim() !== P.norm(lotNo(a.lotId)));
    if (wrong) P.fail('LOT_MISMATCH', { scanned: inputLine(i, wrong).scannedLot || '', expected: lotNo(wrong.lotId) });
    const off = o.allocations.find((a) => Math.abs(inputLine(i, a).qty - a.targetQty) / a.targetQty > tolerance() / 100);
    if (off) P.fail('WEIGHT_OUT_OF_TOLERANCE', { lot: lotNo(off.lotId), actual: P.fmt.num(inputLine(i, off).qty), target: P.fmt.num(off.targetQty), tol: tolerance() });
  }
  function dispense(o, i) {
    const lines = o.allocations.map((a) => Object.assign({}, a, { qty: Number(inputLine(i, a).qty), by: me(), at: P.now() }));
    P.svc.inv.post({ type: 'ISSUE_PRODUCTION', warehouseId: o.warehouseId, sourceType: 'productionOrder', sourceId: o.id, key: 'po:' + o.id + ':issue', note: o.no, lines: lines.map((l) => ({ lotId: l.lotId, qty: -l.qty })) });
    P.svc.inv.release('productionOrder', o.id);
    o.record.dispensing = lines;
    o.record.dispensedAt = P.now();
  }
  function checkStep(o, i) {
    const s = nextStep(o);
    if (!s) P.fail('NO_PENDING_STEP');
    if (!dispensed(o)) P.fail('DISPENSING_REQUIRED');
    if (!rec(o).lineClearance) P.fail('LINE_CLEARANCE_REQUIRED');
    const wait = awaiting(o);
    if (wait) P.fail('VERIFICATION_PENDING', { step: wait.no });
    const u = equip(o, s);
    if (!u.ok) { P.audit('EQUIPMENT_BLOCKED', 'productionOrder', o.id, { step: s.no, equipmentId: s.equipmentId, reason: u.reason }); P.fail('EQUIPMENT_NOT_USABLE', { equipment: eqLabel(s.equipmentId), reason: u.text || u.reason }); }
    if (s.ipc && i.ipcResult == null) P.fail('IPC_RESULT_REQUIRED', { test: P.L(s.ipc.name) });
  }
  function executeStep(o, i) {
    const s = nextStep(o);
    const out = !!s.ipc && ((s.ipc.min != null && i.ipcResult < s.ipc.min) || (s.ipc.max != null && i.ipcResult > s.ipc.max));
    Object.assign(s, { status: 'DONE', performedBy: me(), performedAt: P.now(), ipcResult: s.ipc ? i.ipcResult : null, ipcPass: s.ipc ? !out : null, remark: i.remark || null });
    if (s.equipmentId && P.svc.equip) P.svc.equip.markInUse(s.equipmentId, o.id);
    if (!out) return;
    const dev = raise({ title: both('br.devIpc', (loc) => ({ step: s.no + ' ' + P.L(s.name, loc), test: P.L(s.ipc.name, loc), value: i.ipcResult + ' ' + (s.ipc.unit || '') })), description: limitText(s.ipc), severity: s.critical ? 'CRITICAL' : 'MAJOR', category: 'IPC', productionOrderId: o.id, productId: o.productId });
    s.deviationId = dev.id;
  }
  function checkVerify(o) {
    const s = awaiting(o);
    if (!s) P.fail('NO_STEP_TO_VERIFY');
    if (s.performedBy === me()) P.fail('VERIFIER_SAME_AS_PERFORMER');
  }
  function checkComplete(o, i) {
    if (!dispensed(o)) P.fail('DISPENSING_REQUIRED');
    const open = rec(o).steps.filter((s) => s.status !== 'DONE' || (s.critical && !s.verifiedBy)).length;
    if (open) P.fail('STEPS_INCOMPLETE', { n: open });
    if (!(i.outputQty > 0)) P.fail('OUTPUT_REQUIRED');
    const y = yieldOf(o, i.outputQty);
    if (y.out && !i.deviationReason) P.fail('YIELD_OUT_OF_LIMITS', { yield: y.pct, min: o.yieldMinPct, max: o.yieldMaxPct });
  }
  const yieldOf = (o, qty) => { const pct = r2((qty / o.plannedQty) * 100); return { pct, out: (o.yieldMinPct != null && pct < o.yieldMinPct) || (o.yieldMaxPct != null && pct > o.yieldMaxPct) }; };
  // idempotent: a completed order returns its existing batch and never posts output twice
  function completeBatch(o, i) {
    if (o.batchId) return P.get('productionBatches', o.batchId);
    checkComplete(o, i);
    const product = P.get('products', o.productId) || {}, y = yieldOf(o, i.outputQty);
    const materialCost = Math.round(P.sum(rec(o).dispensing, (d) => d.qty * ((lotOf(d.lotId) || {}).unitCost || 0)));
    const batchId = P.id('bat'), batchNo = P.nextNo('TP'), expiryDate = P.days((product.shelfLifeMonths || 24) * 30);
    const lot = P.svc.inv.createLot({ lotNo: batchNo, productId: o.productId, warehouseId: o.outputWarehouseId, uom: o.uom, mfgDate: P.today(), expiryDate, unitCost: Math.round(materialCost / i.outputQty), batchId });
    Object.assign(o, { batchId, outputQty: i.outputQty, yieldPct: y.pct, completedBy: me(), completedAt: P.now(), completionNote: i.note || null });
    const batch = P.insert('productionBatches', {
      id: batchId, batchNo, productId: o.productId, productionOrderId: o.id, formulaVersionId: o.formulaId, mfgDate: P.today(), expiryDate, qty: i.outputQty, uom: o.uom, status: 'PENDING_QC', lotId: lot.id,
      producedBy: (rec(o).steps[0] || {}).performedBy || me(), producers: producers(o), releasedBy: null, theoreticalQty: o.plannedQty, yieldPct: y.pct, materialCost,
      consumptions: rec(o).dispensing.map((d) => ({ materialLotId: d.lotId, productId: d.productId, plannedQty: d.theoreticalQty, qty: d.qty })), statusHistory: [{ status: 'PENDING_QC', at: P.now(), by: me(), cmd: 'complete' }],
    });
    P.svc.inv.post({ type: 'OUTPUT_PRODUCTION', warehouseId: o.outputWarehouseId, sourceType: 'productionOrder', sourceId: o.id, key: 'po:' + o.id + ':output', note: batchNo, lines: [{ lotId: lot.id, qty: i.outputQty }] });
    if (y.out) raise({ title: both('br.devYield', () => ({ yield: y.pct, min: o.yieldMinPct, max: o.yieldMaxPct })), description: i.deviationReason, severity: 'MAJOR', category: 'YIELD', productionOrderId: o.id, batchId, lotId: lot.id, productId: o.productId });
    if (P.svc.equip) P.svc.equip.release(o.id);
    P.notify({ role: 'QC_ANALYST', key: 'ntf.batchCompleted', params: { batch: batchNo }, link: P.href('productionBatch', batchId) });
    P.emit('BatchCompleted', { batchId, lotId: lot.id });
    return batch;
  }
  P.svc.mfg = { demand, requirements, createOrder, completeBatch, producers, approvedFormulas: approved };

  // ---- batch record view --------------------------------------------------
  const signed = (by, at) => (by ? [P.userName(by), h('div', { class: 'hint' }, P.fmt.datetime(at))] : '—');
  const variance = (actual, plan) => (actual == null ? '—' : (actual - plan >= 0 ? '+' : '') + P.fmt.num(r3(actual - plan)) + (plan ? ' (' + P.fmt.pct((actual - plan) / plan, 2) + ')' : ''));
  function dispensingTable(o) {
    const done = dispensed(o);
    return UI.table({ key: 'disp:' + o.id, search: false, pageSize: 50, rows: done ? rec(o).dispensing : o.allocations || [], cols: [
      { key: 'productId', label: () => P.tf('material'), render: (d) => [pName(d.productId), d.isActive ? [' ', UI.badge('ACTIVE', P.t('po.active'), 'info')] : null] },
      { key: 'lotId', label: () => P.tf('lotId'), render: (d) => P.linkTo('inventoryLot', d.lotId, lotNo(d.lotId)) || lotNo(d.lotId) },
      { key: 'assay', label: () => P.t('po.assay'), align: 'right', render: (d) => (d.assay ? P.fmt.num(d.assay) : '—') },
      { key: 'theoreticalQty', label: () => P.t('po.theoretical'), align: 'right', render: (d) => num(d.theoreticalQty, d.uom) },
      { key: 'targetQty', label: () => P.t('po.target'), align: 'right', render: (d) => num(d.targetQty, d.uom) },
      { key: 'qty', label: () => P.t('po.actual'), align: 'right', render: (d) => (done ? num(d.qty, d.uom) : '—') },
      { key: 'var', label: () => P.t('po.variance'), align: 'right', render: (d) => (done ? variance(d.qty, d.theoreticalQty) : '—') },
      { key: 'by', label: () => P.t('br.performed'), render: (d) => signed(d.by, d.at) },
    ] });
  }
  function dispenseDialog(o) {
    UI.formModal({
      title: P.t('cmd.productionOrder.dispense'), intro: P.t('br.dispenseIntro', { tol: tolerance() }),
      fields: [{ name: 'lines', type: 'lines', required: true, label: () => P.t('br.dispensing'), fields: [
        { name: 'material', type: 'computed', value: (l) => pName(l.productId) }, { name: 'lotNo', type: 'computed', value: (l) => lotNo(l.lotId) },
        { name: 'targetQty', type: 'computed', label: () => P.t('po.target'), value: (l) => (l.targetQty == null ? '' : num(l.targetQty, l.uom)) },
        { name: 'scannedLot', label: () => P.t('br.scanned'), required: true }, { name: 'qty', type: 'number', label: () => P.t('po.actual'), required: true },
      ] }],
      values: { lines: (o.allocations || []).map((a) => ({ productId: a.productId, lotId: a.lotId, uom: a.uom, targetQty: a.targetQty, scannedLot: '', qty: a.targetQty })) },
      onSubmit: (v) => UI.esign({ meaning: 'performed', entityType: 'productionOrder', entityId: o.id, onSigned: () => P.exec('productionOrder', 'dispense', o, v) }),
    });
  }
  function clearanceDialog(o) {
    const check = (n) => ({ name: 'c' + n, type: 'bool', label: () => P.t('br.c' + n), wide: true });
    UI.formModal({ title: P.t('cmd.productionOrder.lineClearance'), fields: [check(1), check(2), check(3), { name: 'note', type: 'textarea' }], onSubmit: (v) => P.exec('productionOrder', 'lineClearance', o, v) });
  }
  function stepDialog(o, s) {
    const u = equip(o, s);
    const fields = [
      s.equipmentId ? { type: 'note', kind: u.ok ? 'good' : 'bad', text: u.ok ? P.t('br.equipOk', { equipment: eqLabel(s.equipmentId) }) : P.t('br.equipBlocked', { equipment: eqLabel(s.equipmentId), reason: u.text || u.reason }) } : null,
      s.ipc ? { name: 'ipcResult', type: 'number', required: true, label: () => P.L(s.ipc.name) + ' (' + limitText(s.ipc) + ')', hint: () => P.t('br.ipcHint') } : null,
      { name: 'remark', type: 'textarea' },
    ].filter(Boolean);
    const run = (v) => P.exec('productionOrder', 'executeStep', o, v);
    UI.formModal({ title: P.t('br.step', { no: s.no }) + ': ' + P.L(s.name), fields, onSubmit: (v) => (s.critical ? UI.esign({ meaning: 'performed', entityType: 'productionOrder', entityId: o.id, onSigned: () => run(v) }) : run(v)) });
  }
  const verifyDialog = (o) => UI.esign({ meaning: 'verified', entityType: 'productionOrder', entityId: o.id, onSigned: () => P.exec('productionOrder', 'verifyStep', o, {}) });
  function stepAction(o, s, live) {
    if (!live) return '';
    if (s === awaiting(o)) return s.performedBy === me() ? h('span', { class: 'muted' }, P.t('br.needOther')) : UI.btn(P.t('br.verify'), () => verifyDialog(o), 'primary');
    return s === nextStep(o) && !awaiting(o) ? UI.btn(P.t('br.execute'), () => stepDialog(o, s), 'primary') : '';
  }
  function equipCell(o, s) {
    if (!s.equipmentId) return '—';
    if (s.status === 'DONE' || !P.svc.equip) return eqLabel(s.equipmentId);
    const u = equip(o, s);
    return [eqLabel(s.equipmentId), ' ', u.ok ? UI.badge('OK', P.ts('CLEAN'), 'good') : UI.badge('BLOCKED', u.text)];
  }
  const ipcCell = (s) => (!s.ipc ? '—' : [P.L(s.ipc.name), h('div', { class: 'hint' }, limitText(s.ipc))]);
  const resultCell = (s) => (s.ipcResult == null ? '—' : [P.fmt.num(s.ipcResult), ' ', UI.badge(s.ipcPass ? 'PASS' : 'FAIL'), s.deviationId ? [' ', P.linkTo('deviation', s.deviationId) || ''] : null]);
  function stepsTable(o, live) {
    return UI.table({ key: 'steps:' + o.id, search: false, pageSize: 50, rows: rec(o).steps, cols: [
      { key: 'no', label: () => P.tf('no'), render: (s) => String(s.no) },
      { key: 'name', label: () => P.t('br.steps'), render: (s) => [P.L(s.name), s.critical ? [' ', UI.badge('CRITICAL', P.t('br.critical'), 'warn')] : null] },
      { key: 'equipmentId', label: () => P.tf('equipmentId'), render: (s) => equipCell(o, s) },
      { key: 'ipc', label: () => P.t('br.ipc'), render: ipcCell }, { key: 'ipcResult', label: () => P.tf('ipcResult'), render: resultCell },
      { key: 'performedBy', label: () => P.t('br.performed'), render: (s) => signed(s.performedBy, s.performedAt) },
      { key: 'verifiedBy', label: () => P.t('br.verified'), render: (s) => (s.critical ? signed(s.verifiedBy, s.verifiedAt) : '') },
      { key: 'status', label: () => P.tf('status'), render: (s) => UI.badge(s.status) },
      { key: 'x', label: '', render: (s) => stepAction(o, s, live) },
    ] });
  }
  function recordView(o, readonly) {
    const live = !readonly && o.status === 'IN_PROGRESS' && P.can('production_order.execute');
    const lc = rec(o).lineClearance;
    const devs = P.where('deviations', (d) => d.productionOrderId === o.id);
    return [
      UI.section(P.t('br.dispensing'), [dispensed(o) ? null : UI.note(P.t('br.notDispensed')), dispensingTable(o)], live && !dispensed(o) ? [UI.btn(P.t('cmd.productionOrder.dispense'), () => dispenseDialog(o), 'primary')] : null),
      UI.section(P.t('br.lineClearance'), lc ? UI.kv([[P.t('br.performed'), signed(lc.by, lc.at)], [P.tf('note'), lc.note]]) : UI.note(P.t('br.noClearance'), 'warn'), live && !lc ? [UI.btn(P.t('cmd.productionOrder.lineClearance'), () => clearanceDialog(o), 'primary')] : null),
      UI.section(P.t('br.steps'), stepsTable(o, live)),
      devs.length ? UI.section(P.t('br.deviations'), relOr('deviation', devs, ['no', 'title', 'severity', 'status'])) : null,
    ];
  }
  function materialsTab(o) {
    const by = P.groupBy(rec(o).dispensing, 'productId'), reservedBy = P.groupBy(o.allocations || [], 'productId');
    return UI.section(null, UI.table({ key: 'mat:' + o.id, search: false, pageSize: 50, rows: o.materials || [], cols: [
      { key: 'productId', label: () => P.tf('material'), render: (m) => [pName(m.productId), m.isActive ? [' ', UI.badge('ACTIVE', P.t('po.active'), 'info')] : null] },
      { key: 'theoreticalQty', label: () => P.t('po.theoretical'), align: 'right', render: (m) => num(m.theoreticalQty, m.uom) },
      { key: 'available', label: () => P.t('pp.available'), align: 'right', render: (m) => num(P.svc.inv.available(m.productId, o.warehouseId), m.uom) },
      { key: 'reserved', label: () => P.t('po.reserved'), align: 'right', render: (m) => (reservedBy[m.productId] ? num(r3(P.sum(reservedBy[m.productId], 'targetQty')), m.uom) : '—') },
      { key: 'actual', label: () => P.t('po.actual'), align: 'right', render: (m) => (by[m.productId] ? num(r3(P.sum(by[m.productId], 'qty')), m.uom) : '—') },
      { key: 'var', label: () => P.t('po.variance'), align: 'right', render: (m) => (by[m.productId] ? variance(r3(P.sum(by[m.productId], 'qty')), m.theoreticalQty) : '—') },
    ] }));
  }

  const formulaOptions = () => approved().map((f) => ({ value: f.id, label: pName(f.productId) + ' — ' + fLabel(f) }));
  P.entity({
    key: 'productionOrder', collection: 'productionOrders', path: 'production-orders', nav: { section: 'mfg', order: 4 }, subtitle: 'po.sub',
    perm: { read: 'production_order.read', create: 'production_order.create', update: 'production_order.create' },
    title: (r) => r.no + ' — ' + pName(r.productId), sub: (r) => formulaText(r), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'PLANNED', 'RELEASED', 'IN_PROGRESS', 'COMPLETED', 'CLOSED'],
    editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'productId', 'formulaId', 'plannedQty', 'plannedStart', 'batchId', 'yieldPct', 'status'],
    fields: [
      { name: 'no', auto: true },
      { name: 'formulaId', type: 'select', options: formulaOptions, required: true, noEdit: true, render: formulaText, onChange: (obj) => { const f = formulaOf(obj.formulaId); if (f) obj.plannedQty = f.batchSize; } },
      { name: 'productId', type: 'ref', collection: 'products', auto: true },
      { name: 'plannedQty', type: 'number', required: true, min: 1, render: (r) => num(r.plannedQty, r.uom) }, { name: 'plannedStart', type: 'date', default: () => P.days(1) },
      { name: 'warehouseId', label: () => P.tf('materialWarehouseId'), type: 'ref', collection: 'warehouses', filter: (w) => w.type === 'RAW', required: true, default: 'wh_rm' },
      { name: 'outputWarehouseId', type: 'ref', collection: 'warehouses', filter: (w) => w.type === 'FINISHED', required: true, default: 'wh_fg' },
      { name: 'note', type: 'textarea' },
      { name: 'batchId', type: 'ref', collection: 'productionBatches', auto: true }, { name: 'outputQty', type: 'number', auto: true },
      { name: 'yieldPct', auto: true, render: (r) => (r.yieldPct == null ? '' : P.fmt.num(r.yieldPct) + '%') }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (vals) => { snapshot(vals); },
    beforeUpdate: (vals, row) => { row.materials = snapshot({ formulaId: row.formulaId, plannedQty: vals.plannedQty }).materials; },
    banner: (r) => [
      OPEN_ORDER.slice(0, 2).includes(r.status) && (formulaOf(r.formulaId) || {}).status !== 'APPROVED' ? UI.note(P.t('po.formulaChanged'), 'bad') : null,
      OPEN_ORDER.includes(r.status) && !P.svc.reg.valid(r.productId) ? UI.note(P.t('po.regWarning'), 'warn') : null,
    ],
    extraKv: (r) => [[P.t('po.yieldLimits'), r.yieldMinPct != null ? r.yieldMinPct + '% – ' + r.yieldMaxPct + '%' : null]],
    commands: [
      { name: 'plan', from: ['DRAFT'], to: 'PLANNED', perm: 'production_order.create', primary: true, guard: (r) => { if ((formulaOf(r.formulaId) || {}).status !== 'APPROVED') P.fail('FORMULA_NOT_APPROVED'); } },
      { name: 'release', from: ['PLANNED'], to: 'RELEASED', perm: 'production_order.release', primary: true, confirm: true,
        guard: (r) => { if ((formulaOf(r.formulaId) || {}).status !== 'APPROVED') P.fail('FORMULA_NOT_APPROVED'); regOk(r.productId); allocate(r); }, run: release },
      { name: 'reallocate', from: ['RELEASED', 'IN_PROGRESS'], perm: 'production_order.release', confirm: true, show: (r) => !dispensed(r), run: reallocate },
      { name: 'start', from: ['RELEASED'], to: 'IN_PROGRESS', perm: 'production_order.execute', primary: true, guard: (r) => { if (!(r.allocations || []).length && (r.materials || []).length) P.fail('NOT_RESERVED'); }, run: (r) => { r.startedAt = P.now(); r.startedBy = me(); } },
      { name: 'dispense', from: ['IN_PROGRESS'], perm: 'production_order.execute', show: () => false, guard: checkDispense, run: dispense },
      { name: 'lineClearance', from: ['IN_PROGRESS'], perm: 'production_order.execute', show: () => false,
        guard: (r, i) => { if (!(i.c1 && i.c2 && i.c3)) P.fail('LINE_CLEARANCE_INCOMPLETE'); },
        run: (r, i) => { r.record.lineClearance = { by: me(), at: P.now(), note: i.note || null }; if (P.svc.equip) [...new Set(r.record.steps.map((s) => s.equipmentId).filter(Boolean))].forEach((id) => P.svc.equip.logClearance(id, r.id, r.no)); } },
      { name: 'executeStep', from: ['IN_PROGRESS'], perm: 'production_order.execute', show: () => false, guard: checkStep, run: executeStep },
      { name: 'verifyStep', from: ['IN_PROGRESS'], perm: 'production_order.execute', show: () => false, guard: checkVerify, run: (r) => { Object.assign(awaiting(r), { verifiedBy: me(), verifiedAt: P.now() }); } },
      { name: 'complete', from: ['IN_PROGRESS'], to: 'COMPLETED', perm: 'production_order.complete', primary: true,
        show: (r) => dispensed(r) && !nextStep(r) && !awaiting(r),
        intro: (r) => P.t('po.completeIntro', { planned: num(r.plannedQty, r.uom), min: r.yieldMinPct, max: r.yieldMaxPct }),
        form: [{ name: 'outputQty', type: 'number', required: true, min: 0 }, { name: 'deviationReason', type: 'textarea' }, { name: 'note', type: 'textarea' }],
        guard: checkComplete, run: completeBatch },
      { name: 'close', from: ['COMPLETED'], to: 'CLOSED', perm: 'production_order.close', guard: (r) => { const b = P.get('productionBatches', r.batchId); if (b && ['PENDING_QC', 'PENDING_QA', 'IN_PROCESS'].includes(b.status)) P.fail('ORDER_BATCH_OPEN', { batch: b.batchNo }); } },
      { name: 'cancel', from: ['DRAFT', 'PLANNED', 'RELEASED'], to: 'CANCELLED', perm: 'production_order.cancel', reason: true, danger: true, run: (r) => { P.svc.inv.release('productionOrder', r.id); r.allocations = []; } },
    ],
    tabs: [
      { key: 'materials', render: materialsTab },
      { key: 'batchRecord', count: (r) => rec(r).steps.filter((s) => s.status === 'DONE').length + ' / ' + rec(r).steps.length, render: (r) => recordView(r, false) },
    ],
  });

  // ---- plans --------------------------------------------------------------
  function ordersFromPlan(plan) {
    for (const l of plan.lines.filter((x) => !x.productionOrderId)) l.productionOrderId = createOrder({ formulaId: l.formulaId, plannedQty: l.qty, plannedStart: l.plannedDate, planId: plan.id }).id;
  }
  P.entity({
    key: 'productionPlan', collection: 'productionPlans', path: 'production-plans', nav: { section: 'mfg', order: 2 }, number: { field: 'no', prefix: 'KH' },
    perm: { read: 'production_plan.read', create: 'production_plan.create', update: 'production_plan.update' },
    title: (r) => r.no + ' — ' + (r.name || ''), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'APPROVED', 'CLOSED'], editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'name', 'periodFrom', 'periodTo', 'lines', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'name', required: true }, { name: 'periodFrom', type: 'date', required: true, default: () => P.today() }, { name: 'periodTo', type: 'date', required: true, default: () => P.days(30) },
      { name: 'lines', type: 'lines', required: true, newLine: () => ({ plannedDate: P.days(3) }), fields: [
        { name: 'productId', type: 'ref', collection: 'products', filter: (p) => p.type === 'FINISHED', required: true },
        { name: 'formulaId', type: 'select', required: true, options: (v, line) => approved(line && line.productId).map((f) => ({ value: f.id, label: fLabel(f) })), render: (l) => fLabel(formulaOf(l.formulaId)) || l.formulaId },
        { name: 'qty', type: 'number', required: true, label: () => P.tf('plannedQty') }, { name: 'plannedDate', type: 'date' },
        { name: 'productionOrderId', type: 'computed', value: (l) => (l.productionOrderId ? P.linkTo('productionOrder', l.productionOrderId, P.labelOf('productionOrders', l.productionOrderId).split(' ')[0]) : '—') },
      ] },
      { name: 'status', type: 'select', auto: true },
    ],
    commands: [
      { name: 'approve', from: ['DRAFT'], to: 'APPROVED', perm: 'production_plan.approve', primary: true, guard: (r) => { if (!(r.lines || []).length) P.fail('NO_LINES'); if (r.lines.some((l) => (formulaOf(l.formulaId) || {}).status !== 'APPROVED')) P.fail('FORMULA_NOT_APPROVED'); } },
      { name: 'createOrders', from: ['APPROVED'], perm: 'production_order.create', primary: true, confirm: true, show: (r) => r.lines.some((l) => !l.productionOrderId), run: ordersFromPlan },
      { name: 'close', from: ['APPROVED'], to: 'CLOSED', perm: 'production_plan.approve' },
      { name: 'cancel', from: ['DRAFT', 'APPROVED'], to: 'CANCELLED', perm: 'production_plan.approve', reason: true, danger: true },
    ],
  });

  // ---- batches ------------------------------------------------------------
  const orderOf = (b) => P.get('productionOrders', b.productionOrderId);
  const consCost = (c) => c.qty * ((lotOf(c.materialLotId) || {}).unitCost || 0);
  const batchCost = (b) => Math.round(P.sum(b.consumptions || [], consCost));
  function consumptionTab(b) {
    return UI.section(null, [UI.table({ key: 'cons:' + b.id, search: false, pageSize: 50, rows: b.consumptions || [], cols: [
      { key: 'productId', label: () => P.tf('material'), render: (c) => pName(c.productId) },
      { key: 'materialLotId', label: () => P.tf('lotId'), render: (c) => P.linkTo('inventoryLot', c.materialLotId, lotNo(c.materialLotId)) || lotNo(c.materialLotId) },
      { key: 'supplier', label: () => P.tf('supplierId'), render: (c) => P.labelOf('suppliers', (lotOf(c.materialLotId) || {}).supplierId) || '—' },
      { key: 'plannedQty', label: () => P.t('po.theoretical'), align: 'right', render: (c) => P.fmt.num(c.plannedQty) }, { key: 'qty', label: () => P.t('po.actual'), align: 'right', render: (c) => P.fmt.num(c.qty) },
      { key: 'var', label: () => P.t('po.variance'), align: 'right', render: (c) => variance(c.qty, c.plannedQty) },
      { key: 'unitCost', label: () => P.tf('unitCost'), align: 'right', render: (c) => P.fmt.money((lotOf(c.materialLotId) || {}).unitCost) },
      { key: 'cost', label: () => P.tf('amount'), align: 'right', render: (c) => P.fmt.money(Math.round(consCost(c))) },
    ] }), h('div', { class: 'lines-foot' }, P.t('bt.materialCost') + ': ' + P.fmt.money(batchCost(b)))]);
  }
  function genealogyTab(b) {
    const g = P.svc.trace ? P.svc.trace.genealogy(b.lotId) : null;
    if (!g) return UI.section(null, UI.empty());
    return [
      UI.section(P.t('bt.backward'), UI.table({ key: 'gb:' + b.id, search: false, pageSize: 50, rows: g.backward, cols: [
        { key: 'lot', label: () => P.tf('lotId'), render: (x) => lotNo(x.lotId) }, { key: 'productId', label: () => P.tf('material'), render: (x) => pName(x.productId) },
        { key: 'supplier', label: () => P.tf('supplierId'), render: (x) => P.labelOf('suppliers', x.supplierId) || '—' }, { key: 'supplierLot', label: () => P.tf('supplierLot'), render: (x) => x.supplierLot || '—' },
        { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (x) => P.fmt.num(x.qty) },
      ] }), [UI.link(P.t('bt.fullTrace'), '#/portal/traceability/' + b.lotId)]),
      UI.section(P.t('bt.forward'), UI.table({ key: 'gf:' + b.id, search: false, pageSize: 50, rows: g.stock.map((s) => ({ id: 's' + s.lotId, where: P.labelOf('warehouses', s.warehouseId), qty: s.qty, status: s.status })).concat(g.shipments.map((s) => ({ id: s.deliveryId + s.lotId, where: s.no + ' → ' + P.labelOf('dealerAccounts', s.dealerAccountId), qty: s.qty, status: s.status, date: s.date }))), cols: [
        { key: 'where', label: () => P.tf('warehouseId') + ' / ' + P.tf('dealerAccountId') }, { key: 'date', label: () => P.tf('date'), render: (x) => P.fmt.date(x.date) },
        { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (x) => P.fmt.num(x.qty) }, { key: 'status', label: () => P.tf('status'), render: (x) => UI.badge(x.status) },
      ] })),
    ];
  }
  function qualityTab(b) {
    const o = orderOf(b);
    const people = b.producers || [b.producedBy].filter(Boolean);
    return [
      UI.section(null, UI.kv([[P.tf('status'), UI.badge(b.status)], [P.tf('lotId'), [lotNo(b.lotId), ' ', UI.badge((lotOf(b.lotId) || {}).status)]], [P.t('bt.producers'), people.map(P.userName).join(', ')], [P.tf('releasedBy'), P.userName(b.releasedBy)], [P.tf('releasedAt'), P.fmt.date(b.releasedAt)]])),
      UI.section(P.t('bt.inspections'), relOr('qualityInspection', P.where('qualityInspections', (q) => q.batchId === b.id), ['no', 'type', 'analystId', 'status'])),
      UI.section(P.t('br.deviations'), relOr('deviation', P.where('deviations', (d) => d.batchId === b.id || (o && d.productionOrderId === o.id)), ['no', 'title', 'severity', 'status'])),
    ];
  }
  function costTab(b) {
    const cost = batchCost(b), unit = b.qty ? Math.round(cost / b.qty) : 0, std = (P.get('products', b.productId) || {}).standardCost || 0;
    return UI.section(null, [UI.kv([[P.t('bt.materialCost'), P.fmt.money(cost)], [P.tf('qty'), num(b.qty, b.uom)], [P.t('bt.unitCost'), P.fmt.money(unit)], [P.t('bt.standardCost'), P.fmt.money(std)],
      [P.t('bt.costVariance'), std ? UI.badge(unit > std ? 'HIGH' : 'OK', P.fmt.money(unit - std) + ' (' + P.fmt.pct((unit - std) / std, 1) + ')', unit > std ? 'warn' : 'good') : null]]), UI.note(P.t('bt.costMethod'))]);
  }
  P.entity({
    key: 'productionBatch', collection: 'productionBatches', path: 'batches', nav: { section: 'mfg', order: 5 }, subtitle: 'bt.sub', create: false, edit: false,
    perm: { read: 'production_order.read' },
    title: (r) => r.batchNo, sub: (r) => pName(r.productId), statusField: 'status', states: ['PENDING_QC', 'PENDING_QA', 'RELEASED'],
    columns: ['batchNo', 'productId', 'mfgDate', 'expiryDate', 'qty', 'yieldPct', 'producedBy', 'status'],
    fields: [
      { name: 'batchNo' }, { name: 'productId', type: 'ref', collection: 'products' }, { name: 'productionOrderId', type: 'ref', collection: 'productionOrders' },
      { name: 'formulaVersionId', render: (r) => { const o = orderOf(r); return o ? formulaText(o) : fLabel(formulaOf(r.formulaVersionId)); } },
      { name: 'mfgDate', type: 'date' }, { name: 'expiryDate', type: 'date' }, { name: 'qty', type: 'number', render: (r) => num(r.qty, r.uom) },
      { name: 'yieldPct', render: (r) => (r.yieldPct == null ? '' : P.fmt.num(r.yieldPct) + '%') },
      { name: 'lotId', render: (r) => P.linkTo('inventoryLot', r.lotId, lotNo(r.lotId)) || lotNo(r.lotId) },
      { name: 'producedBy', type: 'user' }, { name: 'releasedBy', type: 'user' }, { name: 'releasedAt', type: 'date' }, { name: 'status', type: 'select' },
    ],
    tabs: [
      { key: 'batchRecord', render: (r) => (orderOf(r) ? recordView(orderOf(r), true) : UI.section(null, UI.note(P.t('br.legacy')))) },
      { key: 'consumption', render: consumptionTab }, { key: 'genealogy', render: genealogyTab }, { key: 'quality', render: qualityTab }, { key: 'cost', render: costTab },
    ],
  });

  // ---- shift and downtime records -----------------------------------------
  const supervisors = () => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m && m.status === 'ACTIVE' && P.rolesCan(m.roles, 'production_order.execute'); }).map((u) => ({ value: u.id, label: u.name }));
  P.entity({
    key: 'shiftRecord', collection: 'shiftRecords', path: 'shift-records', nav: { section: 'mfg', order: 6 }, subtitle: 'sh.sub', detail: false,
    perm: { read: 'production_order.read', create: 'production_order.execute', update: 'production_order.execute' },
    title: (r) => P.fmt.date(r.date) + ' ' + P.ts(r.shift), rowClass: (r) => (r.downtimeMinutes >= 60 ? 'row-warn' : ''),
    columns: ['date', 'shift', 'equipmentId', 'productionOrderId', 'supervisorId', 'headcount', 'outputQty', 'downtimeMinutes', 'downtimeReason', 'note'],
    listTop: (rows) => { const recent = rows.filter((r) => r.date >= P.days(-30)); return UI.stats(UI.stat(P.t('sh.shifts30'), recent.length), UI.stat(P.t('sh.output30'), P.fmt.num(P.sum(recent, 'outputQty'))), UI.stat(P.t('sh.downtime30'), P.fmt.num(P.sum(recent, 'downtimeMinutes')), null, 'warn')); },
    fields: [
      { name: 'date', type: 'date', required: true, default: () => P.today() }, { name: 'shift', type: 'select', options: ['MORNING', 'AFTERNOON', 'NIGHT'], required: true, default: 'MORNING' },
      { name: 'equipmentId', type: 'ref', collection: 'equipment', render: (r) => (r.equipmentId ? eqLabel(r.equipmentId) : '') },
      { name: 'productionOrderId', type: 'ref', collection: 'productionOrders', filter: (o) => ['RELEASED', 'IN_PROGRESS', 'COMPLETED'].includes(o.status) },
      { name: 'supervisorId', type: 'select', options: supervisors, required: true, render: (r) => P.userName(r.supervisorId) }, { name: 'headcount', type: 'number', min: 0 }, { name: 'outputQty', type: 'number', min: 0 },
      { name: 'downtimeMinutes', type: 'number', min: 0, default: 0 }, { name: 'downtimeReason', type: 'select', options: ['BREAKDOWN', 'CHANGEOVER', 'MATERIAL_WAIT', 'CLEANING', 'POWER_CUT'], show: (v) => v.downtimeMinutes > 0 },
      { name: 'note', type: 'textarea' },
    ],
  });

  // ---- sample data --------------------------------------------------------
  const D = P.days;
  const step = (no, vi, en, equipmentId, critical, ipc) => ({ no, name: L(vi, en), equipmentId: equipmentId || null, critical: !!critical, ipc: ipc || null, status: 'PENDING' });
  const mat = (productId, theoreticalQty, uom, isActive) => ({ productId, theoreticalQty, uom, isActive: !!isActive });
  const PO = (id, no, productId, formulaId, code, qty, uom, status, start, materials, steps) => ({ id, no, productId, formulaId, formulaCode: code, formulaVersion: 1, plannedQty: qty, uom, status, plannedStart: D(start), warehouseId: 'wh_rm', outputWarehouseId: 'wh_fg', yieldMinPct: 97, yieldMaxPct: 101, materials, allocations: [], createdBy: 'u_plan', record: { dispensing: [], dispensedAt: null, lineClearance: null, steps }, statusHistory: [] });
  P.store.seed('productionOrders', () => [
    PO('po1', 'LSX-2611-0007', 'p_amox', 'f_amox_v1', 'CT-AMOX50', 800, 'GOI', 'PLANNED', 2, [mat('m_amox', 400, 'KG', true), mat('m_lact', 400, 'KG'), mat('k_bag', 800, 'CAI')], [
      step(1, 'Cân và rây nguyên liệu', 'Weigh and sieve materials', 'eq_balance'),
      step(2, 'Trộn đồng nhất 20 phút', 'Blend for 20 minutes', 'eq_mixer', true, { name: L('Độ đồng đều hàm lượng', 'Blend uniformity'), min: 95, max: 105, unit: '%' }),
      step(3, 'Đóng gói 1 kg và hàn miệng túi', 'Fill 1 kg pouches and seal', 'eq_filler', true, { name: L('Khối lượng tịnh', 'Net weight'), min: 995, max: 1010, unit: 'g' }),
      step(4, 'In số lô, hạn dùng và đóng thùng', 'Print batch and expiry, pack cartons'),
    ]),
    PO('po2', 'LSX-2611-0008', 'p_tylo', 'f_tylo_v1', 'CT-TYLO20', 5000, 'LO', 'DRAFT', 6, [mat('m_tylo', 100, 'KG', true), mat('m_pg', 150, 'KG'), mat('m_wfi', 300, 'L'), mat('k_vial', 5000, 'CAI')], [
      step(1, 'Cân nguyên liệu', 'Weigh materials', 'eq_balance'),
      step(2, 'Pha chế và lọc vô trùng', 'Compound and sterile-filter', 'eq_mixer', true, { name: L('pH dung dịch', 'Solution pH'), min: 5.5, max: 7.5, unit: '' }),
      step(3, 'Chiết lọ 100 ml và đóng nút', 'Fill 100 ml vials and stopper', 'eq_filler', true, { name: L('Thể tích chiết', 'Fill volume'), min: 100, max: 103, unit: 'ml' }),
      step(4, 'Tiệt trùng cuối 121 °C', 'Terminal sterilization at 121 °C', 'eq_autoclave', true, { name: L('Nhiệt độ giữ', 'Hold temperature'), min: 121, max: 124, unit: '°C' }),
      step(5, 'Soi lọ, dán nhãn và đóng hộp', 'Inspect vials, label and pack'),
    ]),
  ]);
  P.store.seed('productionPlans', () => [{ id: 'pl1', no: 'KH-2611-0002', name: 'Kế hoạch sản xuất nửa cuối tháng', periodFrom: D(0), periodTo: D(15), status: 'APPROVED', createdBy: 'u_plan', statusHistory: [],
    lines: [{ productId: 'p_amox', formulaId: 'f_amox_v1', qty: 800, plannedDate: D(2), productionOrderId: 'po1' }, { productId: 'p_tylo', formulaId: 'f_tylo_v1', qty: 5000, plannedDate: D(6), productionOrderId: 'po2' }, { productId: 'p_enro', formulaId: 'f_enro_v1', qty: 1000, plannedDate: D(10), productionOrderId: null }] }]);
  P.store.seed('demandForecasts', [['p_amox', 2600], ['p_enro', 800], ['p_tylo', 1800], ['p_flor', 500], ['p_iver', 900], ['p_ade', 700], ['p_elec', 450], ['p_keta', 90], ['p_nd', 400], ['p_iod', 150]].map(([productId, monthlyQty]) => ({ id: 'fc_' + productId, productId, monthlyQty })));
  const SH = (id, date, shift, equipmentId, supervisorId, headcount, outputQty, downtimeMinutes, downtimeReason, note) => ({ id, date: D(date), shift, equipmentId, supervisorId, headcount, outputQty, downtimeMinutes, downtimeReason: downtimeReason || null, note: note || null });
  P.store.seed('shiftRecords', () => [
    SH('sh1', -6, 'MORNING', 'eq_mixer', 'u_op', 4, 0, 25, 'CHANGEOVER', 'Chuyển từ K-Lyte sang Amoxi-K, vệ sinh loại A'), SH('sh2', -6, 'AFTERNOON', 'eq_filler', 'u_op2', 6, 2000, 0, null, 'Đóng gói lô TP2611-004'),
    SH('sh3', -3, 'MORNING', 'eq_filler', 'u_op2', 5, 1450, 75, 'BREAKDOWN', 'Cảm biến đếm gói báo lệch, đã lập lệnh bảo trì'), SH('sh4', -1, 'MORNING', 'eq_mixer', 'u_op', 4, 0, 40, 'MATERIAL_WAIT', 'Chờ QC xuất xưởng lô Amoxicillin NL2611-044'),
  ]);
})(window.P);
