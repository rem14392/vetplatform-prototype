// Scenario test for the warehouse and factory tablet app: node tools/scenario-factory.js
const { P, location, problems } = require('./env');
let failed = problems.length;
for (const p of problems) console.log('  FAIL ' + p);
const F = P.factory;
const as = (u) => { P.session.userId = u; P.session.tenantId = 't1'; P.session.app = 'factory'; };
const check = (name, cond) => { console.log((cond ? '  ok   ' : '  FAIL ') + name); if (!cond) failed++; };
const expectFail = (name, code, fn) => {
  let got = null;
  const orig = P.errText;
  P.errText = (e) => { got = e.code || 'UNEXPECTED:' + e.message; return got; };
  const r = fn();
  P.errText = orig;
  check(name + ' -> ' + code + (got && got !== code ? ' (got ' + got + ')' : ''), r === false && got === code);
};
const lot = (id) => P.get('inventoryLots', id);
const order = () => P.get('productionOrders', 'po_fx1');
const stepNo = (no) => order().record.steps.find((s) => s.no === no);
const exec = (key, name, id, input) => P.exec(key, name, P.get(P.entities[key].collection, id), input);
const rendered = [];
const visit = (path) => {
  for (const locale of ['vi', 'en']) {
    P.locale = locale;
    location.hash = '#/factory/' + path;
    const before = P.renderErrors || 0;
    P.render();
    if ((P.renderErrors || 0) > before) rendered.push(path + ' (' + locale + ')');
  }
  P.locale = 'vi';
};

console.log('Tabs follow permissions');
as('u_wh');
check('warehouse operator gets the warehouse tabs', ['scan', 'receive', 'transfer', 'pick', 'count'].every((t) => F.tabs().includes(t)));
check('warehouse operator gets no production or QC tab', !F.tabs().includes('production') && !F.tabs().includes('qc'));
as('u_op'); check('production operator gets production and equipment, not receiving', F.tabs().includes('production') && F.tabs().includes('equipment') && !F.tabs().includes('receive') && !F.tabs().includes('qc'));
as('u_qc'); check('QC analyst gets QC, not production', F.tabs().includes('qc') && !F.tabs().includes('production'));
as('u_mt'); check('maintenance gets scan and equipment only', F.tabs().join() === 'scan,equipment');

console.log('Scan resolution');
as('u_wh');
check('lot number resolves to the lot', F.scan('TP2609-011').kind === 'lot' && F.scan(' tp2609-011 ').row.id === 'l_amox_a');
check('purchase order resolves to receiving', F.scan('PO-2611-0001').href === '#/factory/receive/po1');
check('warehouse code resolves to the location', F.scan('lạnh').kind === 'location' && F.scan('LANH').row.id === 'wh_cold');
check('delivery number resolves to picking', F.scan('GH-2611-0018').href === '#/factory/pick/dl4');
expectFail('unknown code rejected', 'SCAN_UNKNOWN', () => F.scan('ZZ-0000'));
expectFail('empty scan rejected', 'SCAN_EMPTY', () => F.scan('  '));
expectFail('production order refused for a warehouse operator', 'SCAN_NO_TASK', () => F.scan('LSX-2611-0006'));
as('u_op');
check('production order resolves', F.scan('LSX-2611-0006').kind === 'productionOrder' && F.scan('LSX-2611-0006').row.id === 'po_fx1');
check('equipment code resolves', F.scan('TB-TR01').href === '#/factory/equipment/eq_mixer');
check('released lot is green and usable', F.lotInfo(lot('l_amox_a')).kind === 'good' && F.lotInfo(lot('l_amox_a')).usable);
check('quarantine lot is amber and not usable', F.lotInfo(lot('lm_amox_b')).kind === 'warn' && !F.lotInfo(lot('lm_amox_b')).usable);
check('rejected and expired lots are red', F.lotInfo(lot('lm_lact_r')).kind === 'bad' && F.lotInfo(lot('l_elec_b')).state === 'EXPIRED' && F.lotInfo(lot('l_elec_b')).kind === 'bad');
for (const u of ['u_wh', 'u_whm', 'u_op', 'u_op2', 'u_qc', 'u_mt']) { as(u); visit(''); }

console.log('Receiving into quarantine');
as('u_wh');
visit('receive'); visit('receive/po1');
const line = { productId: 'm_amox', qty: 100, supplierLot: 'SM-AMX-TEST', mfgDate: P.days(-5), expiryDate: P.days(700) };
expectFail('supplier lot required', 'SUPPLIER_LOT_REQUIRED', () => F.receive('po1', [Object.assign({}, line, { supplierLot: ' ' })], 'k0'));
const gr = F.receive('po1', [line], 'k1');
const received = gr ? lot(gr.lines[0].lotId) : {};
check('receipt creates a quarantine lot', !!gr && received.status === 'QUARANTINE' && received.qty === 100 && received.supplierLot === 'SM-AMX-TEST');
check('order partially received', P.get('purchaseOrders', 'po1').status === 'PARTIALLY_RECEIVED');
check('repeat with the same key posts nothing twice', F.receive('po1', [line], 'k1').id === gr.id && P.where('goodsReceipts', (g) => g.purchaseOrderId === 'po1').length === 1);
const incoming = P.find('qualityInspections', (q) => q.goodsReceiptId === gr.id);
check('QC notified with an incoming inspection', !!incoming && incoming.status === 'PENDING' && P.db.notifications.some((n) => n.userId === 'u_qc' && n.key === 'ntf.lotsReceived'));
visit('receipt/' + gr.id); visit('lot/' + received.id); visit('lot/l_amox_a'); visit('lot/l_elec_b'); visit('location/wh_cold'); visit('receive/po3');
as('u_op'); expectFail('production operator cannot receive', 'FORBIDDEN', () => F.receive('po1', [line], 'k2'));

console.log('Pick by FEFO with scan-to-confirm');
as('u_wh');
visit('pick'); visit('pick/dl4');
const picks = () => F.pickLines(P.get('deliveries', 'dl4'));
check('pick list is in expiry order', picks().length === 2 && picks()[0].lotId === 'l_iod_a' && picks()[0].expiryDate <= picks()[1].expiryDate);
expectFail('freshly received quarantine lot refused', 'LOT_NOT_RELEASED', () => F.pickScan('dl4', received.lotNo));
expectFail('blocked lot refused', 'LOT_NOT_RELEASED', () => F.pickScan('dl4', 'VX2611-002'));
expectFail('released lot that is not on the list refused', 'PICK_WRONG_LOT', () => F.pickScan('dl4', 'TP2609-011'));
expectFail('unknown label refused', 'SCAN_UNKNOWN', () => F.pickScan('dl4', 'ZZ-0000'));
expectFail('dispatch blocked until every lot is scanned', 'PICK_INCOMPLETE', () => F.dispatch('dl4', {}));
check('earliest-expiry lot accepted', F.pickScan('dl4', 'TP2610-012').lotId === 'l_iod_a' && picks()[0].done && !picks()[1].done);
expectFail('second scan of the same lot refused', 'PICK_ALREADY_CONFIRMED', () => F.pickScan('dl4', 'TP2610-012'));
check('remaining lot accepted', !!F.pickScan('dl4', 'TP2610-006') && picks().every((l) => l.done));
check('confirmation audited', P.all('auditEvents').filter((a) => a.action === 'PICK_CONFIRMED' && a.entityId === 'dl4').length === 2);
check('dispatch posts the shipment', F.dispatch('dl4', { vehicleNo: '62C-123.45' }) === true && P.get('deliveries', 'dl4').status === 'DISPATCHED' && lot('l_iod_a').qty === 380 && lot('l_ade_a').qty === 1800);
check('cold-chain temperature logged in transit', F.logTemperature('dl5', { temperature: 5.1 }) === true && P.get('deliveries', 'dl5').temperatureLog.length === 2);
visit('pick/dl4'); visit('pick/dl5');

console.log('Transfer');
visit('transfer');
expectFail('quarantine lot cannot be moved', 'LOT_NOT_RELEASED', () => F.transferScan('NL2611-044'));
const before = P.all('stockTransfers').length;
expectFail('cold-chain product only into the cold store', 'COLD_CHAIN_REQUIRED', () => F.transfer({ lotId: 'l_nd_a', toWarehouseId: 'wh_fg', qty: 10 }));
check('refused transfer leaves no document', P.all('stockTransfers').length === before);
check('scan selects the lot', F.transferScan('TP2609-002').id === 'l_iver_a');
visit('transfer');
const moved = F.transfer({ lotId: 'l_iver_a', toWarehouseId: 'wh_ct', qty: 100 });
check('dispatch posts the transfer out', !!moved && moved.status === 'IN_TRANSIT' && lot('l_iver_a').qty === 2500);
check('destination receives the same lot number', F.receiveTransfer(moved.id) === true && P.find('inventoryLots', (l) => l.warehouseId === 'wh_ct' && l.lotNo === 'TP2609-002').qty === 100);

console.log('Cycle count');
visit('count'); visit('count/kk1');
expectFail('incomplete count rejected', 'COUNT_INCOMPLETE', () => F.countSubmit('kk1', { l_nd_a: 898 }));
check('count submitted', F.countSubmit('kk1', { l_nd_a: 898, l_nd_b: 600 }) === true && P.get('stockCounts', 'kk1').status === 'COUNTED');
visit('count/kk1');
check('variance sent for approval', F.countPropose('kk1') === true && P.get('stockCounts', 'kk1').status === 'RECONCILING');
const adj = P.get('stockAdjustments', P.get('stockCounts', 'kk1').adjustmentId);
check('stock unchanged until the adjustment is approved', adj.status === 'PENDING_APPROVAL' && adj.lines[0].qty === -2 && lot('l_nd_a').qty === 900 && !!P.svc.approval.pendingFor(adj.id));
visit('count/kk1');

console.log('Dispensing with scan verification');
as('u_op');
visit('production'); visit('production/po_fx1'); visit('production/po1');
check('start', F.startOrder('po_fx1') === true && order().status === 'IN_PROGRESS');
visit('production/po_fx1');
expectFail('quarantine material lot refused', 'LOT_NOT_RELEASED', () => F.dispenseScan('po_fx1', 'NL2611-044'));
expectFail('lot that is not reserved refused', 'LOT_MISMATCH', () => F.dispenseScan('po_fx1', 'NL2608-031'));
expectFail('dispensing blocked until every lot is scanned', 'LOT_MISMATCH', () => F.dispense('po_fx1'));
for (const a of order().allocations) F.dispenseScan('po_fx1', lot(a.lotId).lotNo);
visit('production/po_fx1');
check('dispense posts the issue', F.dispense('po_fx1') === true && lot('lm_enro_a').qty === 59.396 && P.svc.inv.reservations('productionOrder', 'po_fx1').length === 0);
visit('production/po_fx1');
expectFail('incomplete line clearance rejected', 'LINE_CLEARANCE_INCOMPLETE', () => F.clearance('po_fx1', { c1: true, c2: true, c3: false }));
check('line clearance', F.clearance('po_fx1', { c1: true, c2: true, c3: true }) === true);

console.log('Step blocked by equipment out of calibration');
as('u_mt'); exec('equipment', 'recordCalibration', 'eq_balance', { date: P.today(), result: 'FAIL' });
as('u_op');
check('step card reports the equipment block', F.stepCheck('po_fx1').step.no === 1 && F.stepCheck('po_fx1').equipment.reason === 'OUT_OF_CALIBRATION');
visit('production/po_fx1'); visit('equipment'); visit('equipment/eq_balance');
expectFail('step blocked', 'EQUIPMENT_NOT_USABLE', () => F.executeStep('po_fx1', {}));
check('blocked step stays pending', stepNo(1).status === 'PENDING');
as('u_mt'); exec('equipment', 'recordCalibration', 'eq_balance', { date: P.today(), result: 'PASS', validTo: P.days(365), certificateNo: 'HC-TEST' });
as('u_op'); check('step 1 after recalibration', F.stepCheck('po_fx1').equipment.ok && F.executeStep('po_fx1', {}) === true && stepNo(1).status === 'DONE');

console.log('Offline blocks signed writes');
P.session.offline = true;
visit('production/po_fx1');
expectFail('step signature blocked offline', 'OFFLINE_GMP_BLOCKED', () => F.executeStep('po_fx1', { ipcResult: 45 }));
check('nothing recorded offline', stepNo(2).status === 'PENDING');
check('scanning still works offline', F.scan('TB-TR01').kind === 'equipment' && F.scan('NL2607-012').kind === 'lot');
as('u_wh'); expectFail('stock posting blocked offline', 'OFFLINE_GMP_BLOCKED', () => F.receive('po1', [line], 'k3'));
P.session.offline = false;

console.log('IPC out of limits and second-person verification');
as('u_op');
expectFail('IPC result required', 'IPC_RESULT_REQUIRED', () => F.executeStep('po_fx1', {}));
check('operator with valid training gets no warning', F.stepCheck('po_fx1').untrained.length === 0);
check('step 2 with an out-of-limit result', F.executeStep('po_fx1', { ipcResult: 62 }) === true && stepNo(2).ipcPass === false);
const dev = P.get('deviations', stepNo(2).deviationId);
check('deviation raised automatically', !!dev && dev.category === 'IPC' && dev.status === 'OPEN' && dev.productionOrderId === 'po_fx1');
check('performer is told to hand over', F.stepCheck('po_fx1').awaiting && !F.stepCheck('po_fx1').canVerify);
visit('production/po_fx1');
expectFail('performer cannot verify', 'VERIFIER_SAME_AS_PERFORMER', () => F.verifyStep('po_fx1'));
expectFail('next step waits for the verifier', 'VERIFICATION_PENDING', () => F.executeStep('po_fx1', { ipcResult: 10.8 }));
as('u_op2');
check('second person may verify and gets a training warning', F.stepCheck('po_fx1').canVerify && F.stepCheck('po_fx1').untrained.includes('GMP'));
visit(''); visit('production'); visit('production/po_fx1');
check('second person verifies', F.verifyStep('po_fx1') === true && stepNo(2).verifiedBy === 'u_op2' && stepNo(2).performedBy === 'u_op');
as('u_op');
const manual = F.raiseDeviation('po_fx1', 3, { text: 'Rò nhẹ tại van đáy bồn pha chế', severity: 'MINOR' });
check('deviation recorded from the step', !!manual && manual.productionOrderId === 'po_fx1' && manual.title.en.includes('step 3') && manual.reportedBy === 'u_op');
as('u_qc'); expectFail('QC analyst cannot execute a step', 'FORBIDDEN', () => F.executeStep('po_fx1', { ipcResult: 10.8 }));

console.log('Completion with yield');
as('u_op'); F.executeStep('po_fx1', { ipcResult: 10.8 });
as('u_op2'); F.verifyStep('po_fx1');
as('u_op'); F.executeStep('po_fx1', { ipcResult: 1004 });
as('u_op2'); F.verifyStep('po_fx1');
as('u_op'); F.executeStep('po_fx1', {});
visit('production/po_fx1');
expectFail('yield outside limits needs an explanation', 'YIELD_OUT_OF_LIMITS', () => F.complete('po_fx1', { outputQty: 900 }));
check('complete', F.complete('po_fx1', { outputQty: 985 }) === true && order().status === 'COMPLETED' && order().yieldPct === 98.5);
const batch = P.get('productionBatches', order().batchId);
check('output is in quarantine', lot(batch.lotId).status === 'QUARANTINE' && lot(batch.lotId).qty === 985);
visit('production/po_fx1');

console.log('QC sampling and results');
as('u_wh'); expectFail('warehouse operator cannot sample', 'FORBIDDEN', () => F.sample(incoming.id, 0.5));
as('u_qc');
visit('qc'); visit('qc/' + incoming.id);
check('sample deducted through the stock ledger', F.sample(incoming.id, 0.5) === true && lot(received.id).qty === 99.5 && P.get('qualityInspections', incoming.id).status === 'IN_PROGRESS');
visit('qc/' + incoming.id);
expectFail('missing result rejected', 'RESULT_MISSING', () => F.submitResults(incoming.id, { results: [{ code: 'ID', conform: 'PASS' }] }));
const results = [{ code: 'ID', conform: 'PASS' }, { code: 'ASSAY', value: 99.3 }, { code: 'WATER', value: 12.9 }, { code: 'PH', value: 4.8 }];
check('results submitted', F.submitResults(incoming.id, { results }) === true && P.get('qualityInspections', incoming.id).status === 'PASSED');
check('lot stays in quarantine until QA decides', lot(received.id).status === 'QUARANTINE');
visit('qc/' + incoming.id); visit('qc/qi2'); visit('qc/qi4');

console.log('Equipment');
check('equipment needs cleaning after the batch', P.svc.equip.usable('eq_mixer').reason === 'NOT_CLEAN');
expectFail('QC analyst cannot log cleaning', 'FORBIDDEN', () => F.clean('eq_mixer', {}));
as('u_op');
visit('equipment/eq_mixer');
check('cleaning logged', F.clean('eq_mixer', { cleaningMethod: 'IPA 70%' }) === true && P.svc.equip.usable('eq_mixer').ok && P.where('cleaningLogs', (c) => c.equipmentId === 'eq_mixer' && c.type === 'CLEANING').length === 2);
visit('equipment/eq_mixer'); visit('equipment/eq_autoclave');

console.log('Rendering');
check('every visited screen rendered' + (rendered.length ? ': ' + rendered.join(', ') : ''), rendered.length === 0 && !P.renderErrors);
const missing = Object.keys(P.i18n.missing);
check('no missing translation keys' + (missing.length ? ': ' + missing.join(', ') : ''), missing.length === 0);

console.log(failed ? '\n' + failed + ' FAILED' : '\nall scenarios passed');
process.exit(failed ? 1 : 0);
