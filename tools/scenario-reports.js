// Scenario test for the reporting dashboards: node tools/scenario-reports.js
const { P, location, problems } = require('./env');
let failed = 0;
const as = (u, t) => { P.session.userId = u; P.session.tenantId = t || 't1'; P.session.app = 'portal'; };
const check = (name, cond) => { console.log((cond ? '  ok   ' : '  FAIL ') + name); if (!cond) failed++; };
const expectFail = (name, code, fn) => {
  let got = null;
  const orig = P.errText;
  P.errText = (e) => { got = e.code || 'UNEXPECTED:' + e.message; return got; };
  const r = fn();
  P.errText = orig;
  check(name + ' -> ' + code + (got && got !== code ? ' (got ' + got + ')' : ''), r === false && got === code);
};
const near = (a, b) => Math.abs(a - b) < 0.01;
const kpi = P.reports.kpi, keys = P.reports.dashboards();
const RANGES = ['M1', 'M3', 'M6'];
const textOf = (node) => (node == null ? '' : node.nodeType === 3 ? String(node.text) : (node.children || []).map(textOf).join(' '));
const headers = (key) => P.reports.tables(key).flatMap((t) => t.cols.map((c) => P.lbl(c.label)));
const cells = (key) => P.reports.tables(key).flatMap((t) => t.rows.slice(0, 3).flatMap((r) => t.cols.map((c) => c.text(r))));
const renders = (key) => { try { return textOf(P.reports.render(key)).length > 0; } catch (e) { console.log('       ' + key + ': ' + e.stack.split('\n').slice(0, 3).join(' | ')); return false; } };
const routed = (path) => { const before = P.renderErrors || 0; location.hash = '#/portal/' + path; P.render(); return (P.renderErrors || 0) === before; };

console.log('Module load');
check('all scripts loaded', problems.length === 0);
check('ten dashboards registered', keys.length === 10);

console.log('Revenue reconciles across dashboards');
as('u_owner');
for (const range of RANGES) {
  const f = { range }, total = kpi.revenue(f).total;
  check('executive revenue = sum by dealer (' + range + ')', (total > 0 || range === 'M1') && near(total, P.sum(kpi.revenueByDealer(f), 'amount')));
  check('revenue by person, product and region agree (' + range + ')', [kpi.revenueByPerson(f), kpi.revenueByProduct(f), kpi.revenueByRegion(f)].every((rows) => near(total, P.sum(rows, 'amount'))));
}
const salesTable = P.reports.tables('sales', { range: 'M6' }).find((t) => t.name === 'sales-by-dealer');
check('sales dashboard table carries the same revenue', near(P.sum(salesTable.rows, 'amount'), kpi.revenue({ range: 'M6' }).total));
check('territory filter narrows revenue', kpi.revenue({ range: 'M6', territoryId: 'tr_ch' }).total < kpi.revenue({ range: 'M6' }).total);
check('three revenue figures are distinct', (() => { const r = kpi.riskFigures(); return r.portfolioRevenue > r.highRiskRevenue && r.highRiskRevenue > r.revenueAtRisk && r.revenueAtRisk > 0; })());

console.log('Receivables and inventory tie back to the ledgers');
check('executive AR = P.svc.fin.exposure()', near(kpi.receivables().total, P.svc.fin.exposure()) && kpi.receivables().total > 0);
check('executive overdue AR = P.svc.fin.overdue()', near(kpi.receivables().overdue, P.svc.fin.overdue()));
const lots = P.all('inventoryLots'), stock = kpi.inventory();
check('on hand = sum of lot quantities', near(stock.onHand, P.sum(lots, 'qty')));
check('available = sum of lot availability', near(stock.available, P.sum(lots, P.svc.inv.lotAvailable)));
check('quarantined = sum of quarantine lots', near(stock.quarantined, P.sum(lots.filter((l) => l.status === 'QUARANTINE'), 'qty')));
check('reserved = active reservations', near(stock.reserved, P.sum(P.where('inventoryReservations', (r) => r.status === 'ACTIVE'), 'qty')));
check('value = sum of quantity x unit cost', near(stock.value, P.sum(lots, (l) => l.qty * l.unitCost)));
const le2 = new Set(P.where('warehouses', (w) => w.legalEntityId === 'le2').map((w) => w.id));
check('legal-entity filter narrows stock', le2.size > 0 && near(kpi.inventory({ legalEntityId: 'le2' }).onHand, P.sum(lots.filter((l) => le2.has(l.warehouseId)), 'qty')) && kpi.inventory({ legalEntityId: 'le2' }).onHand < stock.onHand);

console.log('Permission and data scope');
as('u_sd');
check('one dealer moves to a primary outside the area team', P.cmd('t', () => P.dnm.applyAssignment({ dealerAccountId: 'd12', assigneeUserId: 'u_care', role: 'PRIMARY', replace: true, reason: 'REORGANIZATION' })) !== false && P.svc.dealer.primary('d12').assigneeUserId === 'u_care');
as('u_owner');
const ownerDealers = kpi.dealerCounts().total, ownerRevenue = kpi.revenue({ range: 'M6' }).total;
as('u_am');
const teamIds = P.visibleDealerIds();
check('area manager counts fewer dealers than the owner', kpi.dealerCounts().total < ownerDealers && kpi.dealerCounts().total === teamIds.size);
check('area manager revenue covers only team dealers', kpi.revenue({ range: 'M6' }).total < ownerRevenue && kpi.revenueByDealer({ range: 'M6' }).every((r) => teamIds.has(r.id)));
check('area manager opens employee risk but not executive or financial', P.reports.allowed('employeeRisk') && !P.reports.allowed('executive') && !P.reports.allowed('financial'));
check('area manager portfolios list only team dealers', P.sum(kpi.portfolios(), 'dealers') <= teamIds.size);
as('u_agent');
check('agent cannot open the employee-risk dashboard', !P.reports.allowed('employeeRisk') && !P.can('risk.read'));
check('agent is shown the denial instead of figures', textOf(P.reports.render('employeeRisk')).includes(P.t('rep.denied')));
expectFail('agent cannot read employee-risk tables', 'FORBIDDEN', () => P.cmd('t', () => P.reports.tables('employeeRisk')));
check('agent holds no dashboard at all', keys.every((k) => !P.reports.allowed(k)));
as('u_s1');
check('ordinary rep cannot open the employee-risk dashboard', !P.reports.allowed('employeeRisk'));
as('u_fin');
check('finance controller sees financial but not dealer network', P.reports.allowed('financial') && !P.reports.allowed('network'));

console.log('Every dashboard renders');
as('u_owner');
for (const locale of ['vi', 'en']) { P.locale = locale; check('all dashboards render for the owner (' + locale + ')', keys.every(renders)); }
for (const range of RANGES) { P.vsSet('rep.filter', { range, territoryId: 'tr_mk', legalEntityId: 'le1' }); check('all dashboards render with filters (' + range + ')', keys.every(renders)); }
P.vsSet('rep.filter', undefined);
as('u_owner2', 't2');
// the empty-tenant checks need t2 without the mirrored sample rows
for (const name of Object.keys(P.db).filter((k) => Array.isArray(P.db[k]))) P.db[name] = P.db[name].filter((r) => !String(r.id || '').startsWith('mx2_'));
check('tenant t2 has almost no data', P.all('inventoryLots').length === 0 && P.all('customerInvoices').length === 0);
check('all dashboards render for tenant t2', keys.every(renders));
check('all dashboard routes render for tenant t2', ['reports', 'reports/kpi-definitions'].concat(keys.map(P.reports.path)).every(routed));
check('empty tenant yields zero figures, not errors', kpi.revenue().total === 0 && kpi.inventory().value === 0 && kpi.receivables().total === 0 && kpi.dealerCounts().total === 2);

console.log('Export protection');
as('u_am');
const before = P.all('auditEvents').filter((a) => a.action === 'EXPORT_DENIED').length;
const spec = P.reports.tables('network')[0];
expectFail('export without data.export is denied', 'EXPORT_DENIED', () => P.reports.exportTable(spec));
check('denied export is audited', P.all('auditEvents').filter((a) => a.action === 'EXPORT_DENIED' && a.entityType === 'report-' + spec.name).length === 1 && P.all('auditEvents').filter((a) => a.action === 'EXPORT_DENIED').length === before + 1);
as('u_sd');
check('export with data.export succeeds and is audited', P.reports.exportTable(P.reports.tables('network')[0]) === true && P.all('auditEvents').some((a) => a.action === 'BULK_EXPORT' && a.entityType === 'report-' + spec.name));
check('export is recorded with the locale used', P.all('dataExports')[0].name === 'report-' + spec.name && P.all('dataExports')[0].locale === P.locale);

console.log('Localization');
as('u_owner');
P.locale = 'vi'; const vi = keys.map(headers), viCells = cells('executive'), viDefs = P.reports.definitions();
P.locale = 'en'; const en = keys.map(headers), enCells = cells('executive'), enDefs = P.reports.definitions();
check('switching locale changes every table header', keys.every((k, i) => vi[i].length === en[i].length && vi[i].length > 0 && vi[i].every((x, j) => x && en[i][j] && x !== en[i][j])));
check('exported values are formatted per locale', viCells.join('|') !== enCells.join('|'));
check('no raw key shown', Object.keys(P.i18n.missing).length === 0);

console.log('KPI definitions');
check('every KPI has a bilingual name, a formula and a version', enDefs.length >= 40 && enDefs.every((d, i) => d.nameVi && d.nameEn && d.nameVi !== d.nameEn && d.formula && viDefs[i].formula !== d.formula && d.version >= 1));
check('KPI codes are unique', new Set(enDefs.map((d) => d.code)).size === enDefs.length);
check('definitions page renders', routed('reports/kpi-definitions') && P.reports.tables('kpi-definitions')[0].rows.length === enDefs.length);

console.log(failed ? '\n' + failed + ' FAILED' : '\nall scenarios passed');
process.exit(failed ? 1 : 0);
