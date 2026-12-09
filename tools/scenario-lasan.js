// Scenario test for the LaSan Group demo tenant: node tools/scenario-lasan.js
const { P, win, location } = require('./env');
let failed = 0;
const as = (u, t) => { P.session.userId = u; P.session.tenantId = t; P.session.app = 'portal'; };
const check = (name, cond) => { console.log((cond ? '  ok   ' : '  FAIL ') + name); if (!cond) failed++; };
const render = (hash) => { const before = P.renderErrors || 0; location.hash = hash; P.render(); return (P.renderErrors || 0) === before; };

console.log('LaSan demo tenant');
as('u4_owner', 't4');
const products = P.all('products').filter((p) => p.type === 'FINISHED');
check('fifteen products, each in an enabled class', products.length === 15 && products.every((p) => P.industry.classes().includes(p.productClass)));
const index = P.svc.continuity.tenantIndex();
check('index covers the fifteen LaSan dealers only', index.rows.length === 15 && index.rows.every((x) => x.dealer.tenantId === 't4') && index.score > 0 && index.score < 100);
const huy = P.svc.continuity.personImpact('u4_s1');
check('simulation: Huy alone holds the four Long An – Tiền Giang dealers', huy.noBackup === 4 && ['l4d1', 'l4d2', 'l4d3', 'l4d4'].every((id) => huy.rows.some((r) => r.dealer.id === id)));
check('screens render for LaSan', ['#/portal/continuity', '#/portal/continuity/simulate/u4_s1', '#/portal/dealer-map', '#/portal/products', '#/portal/dealers', '#/portal/promotions', '#/portal/admin/tenant'].every(render));
as('u_owner', 't1');
check('the demo notice is shown in both languages', !!(P.db.tenants.find((t) => t.id === 't4').demoNotice || {}).en);
check('other tenants see no LaSan data', P.all('dealerAccounts').every((d) => d.tenantId === 't1') && !P.all('products').some((p) => p.id.startsWith('p4_')));
const groups = P.personOptions(P.db.users, 'u_owner', (u) => u.name);
const lasanGroup = groups.find((g) => g.getAttribute('label') === 'LaSan Group');
check('the person picker groups people by company, LaSan first', groups[0] === lasanGroup && groups.length === P.db.tenants.length + 1 && !!lasanGroup && lasanGroup.children.length === P.db.users.filter((u) => u.memberships[0].tenantId === 't4').length && [...lasanGroup.children].every((o) => /^(u4_|mx4_)/.test(o.value)));

console.log('LaSan merges into data a browser already saved');
const saved = JSON.parse(JSON.stringify(P.db));
for (const name of Object.keys(saved)) if (Array.isArray(saved[name])) saved[name] = saved[name].filter((r) => r.tenantId !== 't4' && r.id !== 't4');
win.localStorage.setItem('vp.db.v3', JSON.stringify(saved));
P.store.init();
const lasanDealers = () => P.db.dealerAccounts.filter((d) => d.id.startsWith('l4d')).length;
check('LaSan appears without a reset', P.db.tenants.some((t) => t.id === 't4') && lasanDealers() === 15);
win.localStorage.setItem('vp.db.v3', JSON.stringify(P.db));
P.store.init();
check('loading again adds nothing twice', lasanDealers() === 15 && P.db.dealerAccounts.length === new Set(P.db.dealerAccounts.map((d) => d.id)).size);
const names = (t) => P.signInPeople(t).map((u) => u.name);
check('the sign-in screen features LaSan people when LaSan is shown', ['Nguyễn Hải Đăng', 'Trần Gia Huy', 'Võ Văn Bảy'].every((n) => names('t4').includes(n)) && P.signInPeople('t4').every((u) => u.memberships[0].tenantId === 't4'));
check('An Khang keeps its own featured people', ['Trần Minh Khang', 'Nguyễn Văn Tâm', 'Châu Văn Lợi'].every((n) => names('t1').includes(n)) && !names('t1').includes('Nguyễn Hải Đăng'));

console.log('A changed demo pack refreshes what a browser saved');
const stale = JSON.parse(JSON.stringify(P.db));
stale.users.find((u) => u.id === 'u4_owner').name = 'Lâm Hoài Nam';
delete stale._packs;
win.localStorage.setItem('vp.db.v3', JSON.stringify(stale));
P.store.init();
check('the owner shows the current name without a reset', P.user('u4_owner').name === 'Nguyễn Hải Đăng');
P.user('u4_owner').name = 'Edited in this browser';
win.localStorage.setItem('vp.db.v3', JSON.stringify(P.db));
P.store.init();
check('a pack already applied leaves saved rows alone', P.user('u4_owner').name === 'Edited in this browser');

console.log('LaSan risk story and guided demo');
as('u4_owner', 't4');
const high = P.all('dealerAccounts').filter((d) => d.id.startsWith('l4d') && ['HIGH', 'CRITICAL'].includes(P.svc.risk.dependency(d.id).level)).map((d) => d.id).sort();
check('only Huy\'s four dealers are high risk', high.join() === 'l4d1,l4d2,l4d3,l4d4');
const steps = P.tour.steps('t4');
const rendersAs = (st) => { P.session.signedOut = false; P.session.userId = st.user; P.session.tenantId = 't4'; P.session.app = st.app || 'portal'; return render(st.hash) && !!P.activeMembership(); };
check('every guided-demo step opens without an error', steps.length === 10 && steps.every(rendersAs));
P.tour.start('t4');
check('the tour opens step one as the owner, with its panel', P.session.userId === 'u4_owner' && P.tour.active() && !!P.tour.panel());
check('other companies have no tour', !P.tour.has('t1'));

console.log(failed ? '\n' + failed + ' FAILED' : '\nall scenarios passed');
process.exit(failed ? 1 : 0);
