// Scenario test for the Store app (ADR 0005, RETAIL-006..008) and the LaSan dealer portal data: node tools/scenario-store.js
const { P, location } = require('./env');
let failed = 0;
const check = (name, cond) => { console.log((cond ? '  ok   ' : '  FAIL ') + name); if (!cond) failed++; };
const as = (u, app) => { P.session.userId = u; P.session.tenantId = P.user(u).memberships[0].tenantId; P.session.app = app || 'store'; };
const render = (hash) => { const before = P.renderErrors || 0; location.hash = hash; P.render(); return (P.renderErrors || 0) === before; };
const C = P.storeCmd;
const sell = (cart) => { try { return C.sell(Object.assign({ farmerId: null, payment: 'CASH', rx: '' }, cart)); } catch (e) { return e.code; } };
const tryCode = (fn) => { try { fn(); return null; } catch (e) { return e.code; } };

console.log('Shop context');
as('u_dealer');
check('the An Khang dealer opens its own shop', !!P.shop() && P.shop().id === 'shop_hb');
as('u4_d5');
check('the LaSan dealer opens its own shop', !!P.shop() && P.shop().id === 'shop_bt');
as('u_dealer2');
check('a dealer that does not use the app has no shop', !P.shop());
as('u_owner', 'portal');
check('manufacturer staff have no shop, so no shop data', !P.shop() && C.balanceOf('f_hb1') === 0);

console.log('Screens');
as('u_dealer');
const hbSale = P.where('retailSales', (s) => s.shopId === 'shop_hb')[0];
check('every Store screen renders', ['#/store', '#/store/sell', '#/store/stock', '#/store/credit', '#/store/farmers', '#/store/reports', '#/store/sales', '#/store/stock/si_hb_amox', '#/store/farmers/f_hb1', '#/store/sales/' + hbSale.id].every(render));
const ledger = P.groupBy(P.db.shopStockTx, (t) => t.itemId + '|' + t.lotNo);
check('seeded stock never goes below zero', Object.values(ledger).every((rows) => P.sum(rows, 'qty') >= 0));

console.log('Counter sale (RETAIL-006, RETAIL-008)');
const elec = C.stockIndex().get('si_hb_elec');
check('an expired lot stays visible but is not sellable', elec.some((l) => l.expiry < P.today()) && C.onHand(C.stockIndex(), 'si_hb_elec') === P.sum(elec.filter((l) => l.expiry >= P.today()), 'qty'));
check('an empty sale is refused', sell({ lines: [] }) === 'STORE_CART_EMPTY');
check('a prescription drug needs a prescription number', sell({ lines: [{ itemId: 'si_hb_amox', qty: 1 }] }) === 'STORE_RX_REQUIRED');
check('a credit sale needs a named farmer', sell({ lines: [{ itemId: 'si_hb_iver', qty: 1 }], payment: 'CREDIT' }) === 'STORE_CREDIT_NEEDS_FARMER');
check('the counter cannot sell more than unexpired stock', sell({ lines: [{ itemId: 'si_hb_elec', qty: C.onHand(C.stockIndex(), 'si_hb_elec') + 1 }] }) === 'STORE_NOT_ENOUGH');
const before = C.onHand(C.stockIndex(), 'si_hb_elec');
const sale = sell({ lines: [{ itemId: 'si_hb_elec', qty: 2 }] });
check('a cash sale takes the unexpired lot and lowers stock', sale.lines.every((l) => l.lotNo === 'TP2610-012') && C.onHand(C.stockIndex(), 'si_hb_elec') === before - 2);
const owedBefore = C.balanceOf('f_hb4');
const credit = sell({ lines: [{ itemId: 'si_hb_amox', qty: 1 }], farmerId: 'f_hb4', payment: 'CREDIT', rx: 'ĐT-999' });
check('a credit sale adds to the farmer’s balance and keeps the prescription number', C.balanceOf('f_hb4') === owedBefore + credit.total && credit.rxRef === 'ĐT-999');
check('the receipt renders', render('#/store/sales/' + credit.id));

console.log('Credit book (RETAIL-007)');
const lines = P.where('creditEntries', (e) => e.farmerId === 'f_hb4').length;
check('collecting more than is owed is refused', tryCode(() => C.collect('f_hb4', C.balanceOf('f_hb4') + 1, 'CASH')) === 'OVERPAYMENT');
C.collect('f_hb4', 100000, 'CASH');
check('a repayment is a new line and the balance drops', P.where('creditEntries', (e) => e.farmerId === 'f_hb4').length === lines + 1 && C.balanceOf('f_hb4') === owedBefore + credit.total - 100000);

console.log('Roles and isolation');
as('u4_d5s');
check('shop staff can sell and collect but not see reports', P.can('store.sell') && P.can('store.credit') && !P.can('store.report'));
as('u4_d5');
check('the shop owner sees reports', P.can('store.report'));
check('one shop never sees another shop’s farmers or credit book', C.balanceOf('f_hb1') === 0 && C.onHand(C.stockIndex(), 'si_hb_amox') === 0);

console.log('Sharing with manufacturers (RETAIL-003..005, RETAIL-010)');
const R = P.svc.retail;
as('u_owner', 'portal');
const hb = R.sellOutReport('t1', 'd1');
check('An Khang sees Hòa Bình sell-out of its own products only', hb.sellOut && hb.rows.length === 6 && hb.lines.every((l) => /^p_/.test(l.productId)));
check('shared rows carry no farmer, cost or sale identity', hb.lines.every((l) => Object.keys(l).sort().join() === 'date,itemId,productId,qty,value'));
check('Dealer 360 shows the Sell-out and stock tab', render(P.href('dealerAccount', 'd1')) && P.entities.dealerAccount.tabs.some((t) => t.key === 'sellOut' && t.show({ id: 'd1' })));
P.vsSet('tab:dealerAccount:d1', 'sellOut');
check('the tab renders', render(P.href('dealerAccount', 'd1')));
check('a dealer without a shop has no such tab', !P.entities.dealerAccount.tabs.find((t) => t.key === 'sellOut').show({ id: 'd2' }));
check('the shop sharing sell-out counts as an official channel in readiness', P.svc.continuity.readiness('d1').checks.find((c) => c.key === 'portal').ok);
check('dealer health has a shop sell-out factor, explained', P.svc.risk.health('d1').dimensions.some((x) => x.key === 'sellOut' && x.source === 'SHARED' && x.explain[0] === 'risk.h.sellOut'));
check('a dealer without shared sell-out has no such factor', !P.svc.risk.health('d2').dimensions.some((x) => x.key === 'sellOut'));
P.session.userId = 'u_owner'; P.session.tenantId = 't2'; P.session.app = 'portal';
check('Phú Điền receives nothing from Hòa Bình, which shares only with An Khang', !R.sharing('t2', 'd1').shop && R.sharedSellOut('t2', 'd1', 30).length === 0);
as('u4_owner', 'portal');
const bt = R.sellOutReport('t4', 'l4d5');
check('LaSan sees Ba Tri Thịnh sell-out and stock', bt.sellOut && bt.stock && bt.rows.every((r) => r.onHand != null));
check('value shared only from the day the shop allowed it', bt.lines.some((l) => l.value == null) && bt.lines.some((l) => l.value != null));
check('the departure simulation shows the shop data', render('#/portal/continuity/simulate/' + P.svc.dealer.primary('l4d5').assigneeUserId));

as('u4_d5s');
check('shop staff cannot change sharing', tryCode(() => R.setShare('t4', { sellOut: false })) === 'FORBIDDEN');
as('u4_d5');
check('the sharing screen renders', render('#/store/share'));
check('stock cannot be shared without quantities', tryCode(() => { R.setShare('t4', { sellOut: false }); R.setShare('t4', { stock: true }); }) === 'STORE_SHARE_NEEDS_SELLOUT');
const changes = P.where('shopShares', (x) => x.shopId === 'shop_bt').length;
check('every change is a new history row and is audited', changes === 3 && P.db.auditEvents.some((a) => a.action === 'SHOP_SHARE_CHANGED' && a.entityId === 'shop_bt'));
as('u4_owner', 'portal');
const off = R.sellOutReport('t4', 'l4d5');
check('after the shop stops sharing, history up to that day stays', !off.sellOut && !off.stock && off.lines.length > 0 && off.lines.filter((l) => l.date < P.today()).length === bt.lines.filter((l) => l.date < P.today()).length);
check('readiness and health no longer count the shop', !P.svc.risk.health('l4d5').dimensions.some((x) => x.key === 'sellOut'));
P.vsSet('tab:dealerAccount:l4d5', 'sellOut');
check('the tab says sharing is off and still renders', render(P.href('dealerAccount', 'l4d5')));
as('u4_d5');
R.setShare('t4', { sellOut: true, value: true, stock: true });
check('the shop can switch sharing back on', R.sharing('t4', 'l4d5').stock);

console.log('LaSan dealer portal');
as('u4_d5', 'dealer');
check('dealer portal screens render with LaSan data', ['#/dealer', '#/dealer/catalog', '#/dealer/orders', '#/dealer/invoices', '#/dealer/loyalty', '#/dealer/support', '#/dealer/profile'].every(render));
check('the dealer has its orders, invoices, loyalty and a support case', P.where('salesOrders', (o) => o.dealerAccountId === 'l4d5').length === 3 && P.where('customerInvoices', (i) => i.dealerAccountId === 'l4d5').length === 2
  && P.where('loyaltyAccounts', (a) => a.dealerAccountId === 'l4d5').length === 1 && P.where('serviceCases', (c) => c.dealerAccountId === 'l4d5').length === 1);
check('LaSan dealer prices come from the LaSan price lists', P.svc.price.resolve('l4d5', 'p4_gw').priceListId === 'pr4_strat');

console.log(failed ? '\n' + failed + ' FAILED' : '\nall scenarios passed');
process.exit(failed ? 1 : 0);
