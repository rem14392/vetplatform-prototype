// Scenario test for the manufacturing, quality and maintenance contracts: node tools/scenario-mfg.js
process.env.MODULES = 'erp-mfg,erp-quality,erp-maint';
const { P, location, problems } = require('./env');
let failed = problems.length;
for (const p of problems) console.log('  FAIL ' + p);
const as = (u) => { P.session.userId = u; P.session.tenantId = 't1'; };
const check = (name, cond) => { console.log((cond ? '  ok   ' : '  FAIL ') + name); if (!cond) failed++; };
const expectFail = (name, code, fn) => {
  let got = null;
  const orig = P.errText;
  P.errText = (e) => { got = e.code || 'UNEXPECTED:' + e.message; return got; };
  const r = fn();
  P.errText = orig;
  check(name + ' -> ' + code + (got && got !== code ? ' (got ' + got + ')' : ''), r === false && got === code);
};
const L = (vi, en) => ({ vi, en });
const lot = (id) => P.get('inventoryLots', id);
const exec = (key, name, row, input) => P.exec(key, name, P.get(P.entities[key].collection, row.id), input);
const reservations = (o) => P.svc.inv.reservations('productionOrder', o.id);
const event = (type, match) => P.db.outboxMessages.find((m) => m.eventType === type && match(m.payload));

const formula = (id, status) => ({ id, tenantId: 't1', code: 'CT-KB-' + id, productId: 'p_amox', version: 1, status, batchSize: 2000, uom: 'GOI', yieldMinPct: 97, yieldMaxPct: 101, createdBy: 'u_ra', approvedBy: 'u_qa',
  lines: [{ productId: 'm_amox', qty: 1000, uom: 'KG', isActive: true }, { productId: 'm_lact', qty: 1000, uom: 'KG', isActive: false }, { productId: 'k_bag', qty: 2000, uom: 'CAI', isActive: false }],
  steps: [
    { no: 1, name: L('Cân và rây', 'Weigh and sieve'), critical: false, ipc: null, equipmentId: 'eq_balance' },
    { no: 2, name: L('Trộn', 'Blend'), critical: true, ipc: { name: L('Độ đồng đều', 'Uniformity'), min: 95, max: 105, unit: '%' }, equipmentId: 'eq_mixer' },
    { no: 3, name: L('Tiệt trùng bao bì', 'Sterilize packaging'), critical: false, ipc: null, equipmentId: 'eq_autoclave' },
    { no: 4, name: L('Đóng gói', 'Fill'), critical: true, ipc: { name: L('Khối lượng tịnh', 'Net weight'), min: 995, max: 1010, unit: 'g' }, equipmentId: 'eq_filler' },
  ] });
P.db.formulas = (P.db.formulas || []).concat([formula('f_scn', 'APPROVED'), formula('f_scn_draft', 'DRAFT')]);

console.log('Order from an approved formula (MFG-001)');
as('u_plan');
expectFail('draft formula rejected', 'FORMULA_NOT_APPROVED', () => P.cmd('t', () => P.svc.mfg.createOrder({ formulaId: 'f_scn_draft', plannedQty: 800 })));
let big, order;
P.cmd('t', () => { big = P.svc.mfg.createOrder({ formulaId: 'f_scn', plannedQty: 2000 }); order = P.svc.mfg.createOrder({ formulaId: 'f_scn', plannedQty: 800 }); });
check('order snapshots theoretical quantities', order.materials.find((m) => m.productId === 'm_amox').theoreticalQty === 400 && order.record.steps.length === 4);

console.log('Release with FEFO reservation');
exec('productionOrder', 'plan', big);
expectFail('short stock blocks release', 'INSUFFICIENT_STOCK', () => exec('productionOrder', 'release', big));
check('failed release reserves nothing', reservations(big).length === 0 && P.get('productionOrders', big.id).status === 'PLANNED');
exec('productionOrder', 'plan', order);
check('release', exec('productionOrder', 'release', order) === true && P.get('productionOrders', order.id).status === 'RELEASED');
const amox = order.allocations.find((a) => a.productId === 'm_amox');
check('three lots reserved', reservations(order).length === 3 && amox.lotId === 'lm_amox_a');
check('active ingredient adjusted by lot assay', amox.theoreticalQty === 400 && amox.targetQty === 403.633);
check('reserved stock is no longer available', Math.round(P.svc.inv.lotAvailable(lot('lm_amox_a')) * 1000) / 1000 === 76.367);

console.log('Dispensing with lot verification');
as('u_op');
exec('productionOrder', 'start', order);
expectFail('step blocked before dispensing', 'DISPENSING_REQUIRED', () => exec('productionOrder', 'executeStep', order, {}));
const lines = (wrong) => order.allocations.map((a) => ({ lotId: a.lotId, scannedLot: wrong && a.lotId === 'lm_amox_a' ? 'NL2611-044' : lot(a.lotId).lotNo, qty: a.targetQty }));
expectFail('wrong lot scanned', 'LOT_MISMATCH', () => exec('productionOrder', 'dispense', order, { lines: lines(true) }));
expectFail('weight out of tolerance', 'WEIGHT_OUT_OF_TOLERANCE', () => exec('productionOrder', 'dispense', order, { lines: lines().map((l) => Object.assign(l, { qty: l.qty * 1.1 })) }));
check('dispense', exec('productionOrder', 'dispense', order, { lines: lines() }) === true);
check('consumption posted against real lots', lot('lm_amox_a').qty === 76.367 && P.all('stockTransactions').some((t) => t.type === 'ISSUE_PRODUCTION' && t.sourceId === order.id && t.lines.length === 3));
check('reservations consumed', reservations(order).length === 0);
check('actual stored apart from theoretical', order.record.dispensing[0].theoreticalQty === 400 && order.record.dispensing[0].qty === 403.633 && order.materials[0].theoreticalQty === 400);

console.log('Batch record execution');
expectFail('line clearance required first', 'LINE_CLEARANCE_REQUIRED', () => exec('productionOrder', 'executeStep', order, {}));
expectFail('incomplete clearance rejected', 'LINE_CLEARANCE_INCOMPLETE', () => exec('productionOrder', 'lineClearance', order, { c1: true, c2: true }));
exec('productionOrder', 'lineClearance', order, { c1: true, c2: true, c3: true });
check('step 1', exec('productionOrder', 'executeStep', order, {}) === true && P.get('equipment', 'eq_balance').cleanStatus === 'IN_USE');
expectFail('IPC result required', 'IPC_RESULT_REQUIRED', () => exec('productionOrder', 'executeStep', order, {}));
check('step 2 (critical)', exec('productionOrder', 'executeStep', order, { ipcResult: 99.2 }) === true);
expectFail('next step waits for verification', 'VERIFICATION_PENDING', () => exec('productionOrder', 'executeStep', order, {}));
expectFail('performer cannot verify own step', 'VERIFIER_SAME_AS_PERFORMER', () => exec('productionOrder', 'verifyStep', order, {}));
as('u_op2'); check('second person verifies', exec('productionOrder', 'verifyStep', order, {}) === true && order.record.steps[1].verifiedBy === 'u_op2');
as('u_op');
check('autoclave reported unusable', P.svc.equip.usable('eq_autoclave').ok === false && P.svc.equip.usable('eq_autoclave').reason === 'OUT_OF_CALIBRATION');
expectFail('step blocked by equipment out of calibration', 'EQUIPMENT_NOT_USABLE', () => exec('productionOrder', 'executeStep', order, {}));
check('blocked attempt audited', P.all('auditEvents').some((a) => a.action === 'EQUIPMENT_BLOCKED' && a.entityId === order.id));
as('u_mt'); check('record calibration', exec('equipment', 'recordCalibration', { id: 'eq_autoclave' }, { date: P.today(), result: 'PASS', validTo: P.days(365), certificateNo: 'HC-TEST' }) === true && P.svc.equip.usable('eq_autoclave').ok);
as('u_op'); check('step 3 after calibration', exec('productionOrder', 'executeStep', order, {}) === true);
check('step 4 with IPC out of limit', exec('productionOrder', 'executeStep', order, { ipcResult: 1020 }) === true && order.record.steps[3].ipcPass === false);
const dev = P.get('deviations', order.record.steps[3].deviationId);
check('deviation raised automatically', !!dev && dev.severity === 'CRITICAL' && dev.status === 'OPEN' && dev.productionOrderId === order.id);
expectFail('completion blocked until verified', 'STEPS_INCOMPLETE', () => exec('productionOrder', 'complete', order, { outputQty: 790 }));
as('u_owner'); exec('productionOrder', 'verifyStep', order, {});

console.log('Completion and yield reconciliation');
as('u_op');
expectFail('yield outside limits needs a deviation', 'YIELD_OUT_OF_LIMITS', () => exec('productionOrder', 'complete', order, { outputQty: 700 }));
check('complete', exec('productionOrder', 'complete', order, { outputQty: 790 }) === true && P.get('productionOrders', order.id).status === 'COMPLETED');
const batch = P.get('productionBatches', order.batchId);
const fg = lot(batch.lotId);
check('batch row in the shared shape', batch.status === 'PENDING_QC' && batch.productionOrderId === order.id && batch.consumptions.length === 3 && batch.consumptions[0].materialLotId === 'lm_amox_a' && batch.consumptions[0].plannedQty === 400 && batch.consumptions[0].qty === 403.633);
check('finished lot in quarantine with output posted', fg.status === 'QUARANTINE' && fg.qty === 790 && fg.batchId === batch.id && batch.yieldPct === 98.75);
check('BatchCompleted emitted and consumed', (event('BatchCompleted', (p) => p.batchId === batch.id && p.lotId === fg.id) || {}).status === 'PUBLISHED');
let again;
P.cmd('t', () => { again = P.svc.mfg.completeBatch(P.get('productionOrders', order.id), { outputQty: 790 }); });
check('completion is idempotent', again.id === batch.id && lot(fg.id).qty === 790 && P.where('productionBatches', (b) => b.productionOrderId === order.id).length === 1);
expectFail('second completion rejected', 'INVALID_TRANSITION', () => exec('productionOrder', 'complete', order, { outputQty: 790 }));
check('equipment needs cleaning after the batch', P.get('equipment', 'eq_mixer').cleanStatus === 'DIRTY' && P.svc.equip.usable('eq_mixer').reason === 'NOT_CLEAN');
expectFail('quarantined lot cannot ship', 'LOT_NOT_RELEASED', () => P.cmd('t', () => P.svc.inv.post({ type: 'SHIPMENT', lines: [{ lotId: fg.id, qty: -10 }] })));

console.log('QC inspection');
const insp = P.find('qualityInspections', (q) => q.batchId === batch.id && q.type === 'FINISHED');
check('finished inspection created from the event', !!insp && insp.status === 'PENDING' && insp.specificationId === 'spec_amox_fg');
as('u_qa'); expectFail('release blocked before inspection passes', 'INSPECTION_NOT_PASSED', () => exec('productionBatch', 'qaRelease', batch));
as('u_qc');
exec('qualityInspection', 'sample', insp, { sampleQty: 6 });
check('sample withdrawn and retained', lot(fg.id).qty === 784 && !!P.find('retainedSamples', (s) => s.lotId === fg.id));
const good = { APP: 'PASS', ASSAY: 100.2, MOIST: 3.4, PH: 5.1, NETW: 1001 };
const results = (vals) => P.get('qualityInspections', insp.id).results.map((t) => ({ code: t.code, value: typeof vals[t.code] === 'number' ? vals[t.code] : null, conform: typeof vals[t.code] === 'string' ? vals[t.code] : null }));
expectFail('missing result rejected', 'RESULT_MISSING', () => exec('qualityInspection', 'recordResults', insp, { results: results({ APP: 'PASS' }) }));
check('results recorded', exec('qualityInspection', 'recordResults', insp, { results: results(good) }) === true && P.get('qualityInspections', insp.id).status === 'PASSED');
check('batch waits for QA', P.get('productionBatches', batch.id).status === 'PENDING_QA');

console.log('QA batch release (GMP-003, GMP-004)');
as('u_op'); expectFail('operator has no release permission', 'FORBIDDEN', () => exec('productionBatch', 'qaRelease', batch));
as('u_qc'); expectFail('QC analyst has no release permission', 'FORBIDDEN', () => exec('productionBatch', 'qaRelease', batch));
as('u_owner'); expectFail('a producer cannot release the batch', 'RELEASER_NOT_INDEPENDENT', () => exec('productionBatch', 'qaRelease', batch));
as('u_qa'); expectFail('open critical deviation blocks release', 'OPEN_CRITICAL_DEVIATION', () => exec('productionBatch', 'qaRelease', batch));
exec('deviation', 'investigate', dev, { ownerUserId: 'u_qa' });
expectFail('closure needs a root cause', 'ROOT_CAUSE_REQUIRED', () => exec('deviation', 'close', dev));
exec('deviation', 'conclude', dev, { investigation: 'Kiểm tra lại 100% khối lượng gói.', rootCause: 'Đầu chiết số 2 chưa hiệu chỉnh sau vệ sinh.' });
expectFail('critical deviation needs a CAPA', 'CAPA_REQUIRED', () => exec('deviation', 'close', dev));
exec('deviation', 'openCapa', dev, { title: L('Hiệu chỉnh đầu chiết sau vệ sinh', 'Adjust filling heads after cleaning'), type: 'CORRECTIVE_ACTION', ownerUserId: 'u_mt', dueDate: P.days(14) });
check('deviation closed', exec('deviation', 'close', dev) === true && P.get('deviations', dev.id).status === 'CLOSED');
check('QA releases', exec('productionBatch', 'qaRelease', batch) === true);
check('batch and lot released', P.get('productionBatches', batch.id).status === 'RELEASED' && P.get('productionBatches', batch.id).releasedBy === 'u_qa' && lot(fg.id).status === 'RELEASED');
check('BatchReleased emitted', !!event('BatchReleased', (p) => p.batchId === batch.id && p.lotId === fg.id));
check('released lot can ship', P.cmd('t', () => P.svc.inv.checkLine('SHIPMENT', { lotId: fg.id, qty: -10 })) !== false);

console.log('Incoming inspection and lot disposition (QC-002)');
as('u_wh');
let received;
P.cmd('t', () => { received = P.svc.inv.createLot({ productId: 'm_lact', warehouseId: 'wh_rm', uom: 'KG', mfgDate: P.days(-5), expiryDate: P.days(900), unitCost: 38000, supplierId: 's3' }); P.svc.inv.post({ type: 'RECEIPT', lines: [{ lotId: received.id, qty: 500 }] }); P.emit('GoodsReceived', { goodsReceiptId: 'gr_test', lotIds: [received.id] }); });
const incoming = P.find('qualityInspections', (q) => q.lotId === received.id);
check('incoming inspection created on goods receipt', !!incoming && incoming.type === 'INCOMING' && incoming.specificationId === 'spec_excipient');
as('u_qc');
exec('qualityInspection', 'sample', incoming, { sampleQty: 0.5 });
exec('qualityInspection', 'recordResults', incoming, { results: [{ code: 'ID', conform: 'PASS' }, { code: 'LOD', value: 6.1 }, { code: 'MICRO', value: 20 }] });
const failedInsp = P.get('qualityInspections', incoming.id);
check('failing result opens an OOS investigation', failedInsp.status === 'FAILED' && (P.get('oosInvestigations', failedInsp.oosId) || {}).status === 'OPEN');
expectFail('QC cannot disposition a lot', 'FORBIDDEN', () => exec('qualityInspection', 'releaseLot', incoming, { reason: 'x' }));
as('u_qa');
expectFail('failed lot needs a reasoned QA disposition', 'DISPOSITION_REASON_REQUIRED', () => exec('qualityInspection', 'releaseLot', incoming, {}));
check('reject lot', exec('qualityInspection', 'rejectLot', incoming, { reason: 'Độ ẩm vượt giới hạn' }) === true && lot(received.id).status === 'REJECTED');
const qi1 = P.get('qualityInspections', 'qi1');
as('u_qc'); exec('qualityInspection', 'sample', qi1, { sampleQty: 0.5 });
exec('qualityInspection', 'recordResults', qi1, { results: [{ code: 'ID', conform: 'PASS' }, { code: 'ASSAY', value: 99.3 }, { code: 'WATER', value: 12.9 }, { code: 'PH', value: 4.8 }] });
expectFail('analyst cannot disposition own inspection', 'FORBIDDEN', () => exec('qualityInspection', 'releaseLot', qi1, {}));
as('u_qa'); check('seeded quarantine lot released after passing', exec('qualityInspection', 'releaseLot', qi1, {}) === true && lot('lm_amox_b').status === 'RELEASED');

console.log('Traceability (QC-003)');
const g = P.svc.trace.genealogy('l_amox_a');
check('backward to material lots', g.backward.map((x) => x.lotId).sort().join() === 'lk_bag_a,lm_amox_a,lm_lact_a');
check('backward to suppliers', g.supplierIds.sort().join() === 's1,s3,s4');
check('forward to stock and deliveries', g.stock.length === 1 && g.stock[0].warehouseId === 'wh_fg' && g.shipments.map((s) => s.deliveryId).sort().join() === 'dl1,dl2,dl3');
check('forward to dealers', g.dealerIds.join() === 'd1,d2,d7');
const gm = P.svc.trace.genealogy('lm_amox_a');
check('material lot traces forward to every batch that used it', ['l_amox_a', 'l_amox_b', fg.id].every((id) => gm.lots.some((l) => l.id === id)) && gm.usedIn.length === 3);

console.log('Recall (QC-004)');
as('u_qa');
let recall, mock;
P.cmd('t', () => { recall = P.svc.qms.openRecall({ sourceLotId: 'l_amox_a', title: 'Thu hồi Amoxi-K lô TP2609-011', reason: 'Khiếu nại vón cục', classification: 'CLASS_II' }); mock = P.svc.qms.openRecall({ sourceLotId: 'l_tylo_a', title: 'Diễn tập', reason: 'Diễn tập', classification: 'CLASS_III', mock: true }); });
check('recall lists affected dealers d1, d2, d7', recall.dealerIds.join() === 'd1,d2,d7' && recall.dealers.length === 3 && P.sum(recall.dealers, 'shippedQty') === 600);
check('recall lists affected stock and shipments', recall.affectedStock[0].qty === 1400 && recall.shipments.length === 3);
as('u_ra'); expectFail('approval needs recall.approve', 'FORBIDDEN', () => exec('recall', 'approve', recall));
as('u_qa'); check('approve', exec('recall', 'approve', recall) === true);
check('affected lot and batch recalled', lot('l_amox_a').status === 'RECALLED' && P.get('productionBatches', 'b1').status === 'RECALLED');
expectFail('recalled lot cannot ship', 'LOT_NOT_RELEASED', () => P.cmd('t', () => P.svc.inv.post({ type: 'SHIPMENT', lines: [{ lotId: 'l_amox_a', qty: -1 }] })));
const approved = event('RecallApproved', (p) => p.recallId === recall.id);
check('RecallApproved emitted with lots and dealers', !!approved && approved.payload.lotIds.join() === 'l_amox_a' && approved.payload.dealerIds.join() === 'd1,d2,d7');
check('dealer user notified', P.db.notifications.some((n) => n.userId === 'u_dealer' && n.key === 'ntf.recallDealer'));
exec('recall', 'startExecution', recall);
check('dealer notices in the contact language', recall.dealers.every((d) => d.notifiedAt) && recall.dealers.find((d) => d.dealerAccountId === 'd7').notice.startsWith('Dear'));
exec('recall', 'reconcile', recall);
expectFail('closure blocked until quantities reconcile', 'RECALL_UNRECONCILED', () => exec('recall', 'close', recall));
expectFail('cannot account for more than shipped', 'RECALL_QTY_EXCEEDS', () => exec('recall', 'recordDealer', recall, { id: 'd1|l_amox_a', returnedQty: 400 }));
exec('recall', 'recordDealer', recall, { id: 'd1|l_amox_a', returnedQty: 250, consumedQty: 50 });
exec('recall', 'recordDealer', recall, { id: 'd7|l_amox_a', returnedQty: 200 });
exec('recall', 'recordDealer', recall, { id: 'd2|l_amox_a', returnedQty: 60, disposedQty: 40 });
check('returns posted to the recalled lot', lot('l_amox_a').qty === 1910 && lot('l_amox_a').status === 'RECALLED');
expectFail('closure blocked while recalled stock remains', 'RECALL_STOCK_REMAINING', () => exec('recall', 'close', recall));
exec('recall', 'scrapStock', recall, { reason: 'Hủy theo biên bản' });
check('close', exec('recall', 'close', recall) === true && lot('l_amox_a').qty === 0 && P.get('recalls', recall.id).status === 'CLOSED');
exec('recall', 'approve', mock);
check('mock recall leaves lots untouched', lot('l_tylo_a').status === 'RELEASED' && !event('RecallApproved', (p) => p.recallId === mock.id));

console.log('Pages render after the flow');
as('u_owner'); P.session.app = 'portal';
const before = P.renderErrors || 0;
const pages = ['#/portal/production-planning', '#/portal/mrp', '#/portal/disposition', '#/portal/batch-release', '#/portal/traceability/' + fg.id, '#/portal/traceability/lm_amox_a'];
const tabs = { productionOrder: [order.id, ['overview', 'materials', 'batchRecord', 'history']], productionBatch: [batch.id, ['overview', 'batchRecord', 'consumption', 'genealogy', 'quality', 'cost', 'coa', 'history']], recall: [recall.id, ['overview', 'affected', 'recallDealers', 'reconciliation']], qualityInspection: [insp.id, ['overview']], deviation: [dev.id, ['overview', 'capas']], equipment: ['eq_autoclave', ['calibrations', 'cleaning', 'workOrders']] };
const quiet = console.error;
const errors = [];
console.error = (...a) => errors.push(a.map((x) => (x && x.stack ? x.stack.split('\n').slice(0, 2).join(' | ') : String(x))).join(' '));
const visits = pages.map((hash) => ({ hash })).concat(Object.keys(tabs).flatMap((key) => tabs[key][1].map((tab) => ({ hash: P.href(key, tabs[key][0]), tabKey: 'tab:' + key + ':' + tabs[key][0], tab }))));
const visit = (v) => { if (v.tabKey) P.vsSet(v.tabKey, v.tab); location.hash = v.hash; P.render(); };
const renderAll = (locale) => { P.locale = locale; visits.forEach(visit); };
['vi', 'en'].forEach(renderAll);
console.error = quiet;
for (const e of [...new Set(errors)].slice(0, 10)) console.log('  ' + e);
check('no render errors', (P.renderErrors || 0) === before);
check('no missing translations', Object.keys(P.i18n.missing).length === 0 || !console.log('  ' + Object.keys(P.i18n.missing).join(', ')));

console.log(failed ? '\n' + failed + ' FAILED' : '\nall scenarios passed');
process.exit(failed ? 1 : 0);
