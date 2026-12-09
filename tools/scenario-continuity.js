// Scenario test for the core value screens and the decision assistant: node tools/scenario-continuity.js
const { P, location } = require('./env');
let failed = 0;
const as = (u, t) => { P.session.userId = u; P.session.tenantId = t || 't1'; P.session.app = 'portal'; };
const check = (name, cond) => { console.log((cond ? '  ok   ' : '  FAIL ') + name); if (!cond) failed++; };
const C = P.svc.continuity, A = P.svc.assistant;
const render = (hash) => { const before = P.renderErrors || 0; location.hash = hash; P.render(); return (P.renderErrors || 0) === before; };
const texts = (answer) => JSON.stringify(answer);

console.log('Continuity readiness');
as('u_owner');
const d1 = C.readiness('d1'), d7 = C.readiness('d7');
check('single-person dealer scores low, well-covered dealer scores high', C.readiness('d5').score < 60 && d7.score >= 75);
check('every failed check names a concrete fix', d1.checks.filter((c) => !c.ok).every((c) => typeof C.fixes[c.key] === 'function'));
const before = C.tenantIndex();
check('index is revenue weighted and between 0 and 100', before.score > 0 && before.score < 100 && before.atStake + before.protectedRevenue === before.revenue);
const tam = C.personImpact('u_s1');
check('departure simulation lists the six primary dealers', tam.rows.length === 6 && tam.atStake > 0 && tam.noBackup >= 4);
check('simulation changes no data', P.find('employees', (e) => e.userId === 'u_s1').status === 'ACTIVE' && P.where('offboardingCases', (c) => c.userId === 'u_s1').length === 0);
check('people are ranked by revenue that could be lost', C.salespeople()[0].userId === 'u_s1');

console.log('Fixing a gap moves the numbers');
as('u_sd');
P.cmd('t', () => P.dnm.applyAssignment({ dealerAccountId: 'd1', assigneeUserId: 'u_s3', role: 'BACKUP', reason: 'WORKLOAD' }));
as('u_owner');
check('assigning a backup raises the dealer readiness by its weight', C.readiness('d1').score === d1.score + 25);
check('the tenant index rises and exposed revenue falls', C.tenantIndex().score > before.score && C.tenantIndex().atStake < before.atStake);
check('the simulated loss for the salesperson falls', C.personImpact('u_s1').atStake < tam.atStake);

console.log('Access');
as('u_s1'); check('a sales rep cannot open the cockpit', !P.can('risk.read'));
as('u_agent'); check('an agent cannot use the assistant', !P.can('assistant.use'));
as('u_am'); check('an area manager sees only the team portfolio', C.tenantIndex().rows.every((r) => P.canSeeDealer(r.dealer.id)));

console.log('Assistant: market sizing');
as('u_owner');
const vi = A.answer('Tôi muốn mở thị trường miền Bắc. Cần bao nhiêu nhân viên kinh doanh và chiến lược bán hàng thế nào?', {});
const en = A.answer('I want to enter the Northern market. How many salespeople do I need and what should the sales strategy be?', {});
check('Vietnamese and English questions reach the same analysis', vi.intent === 'market_sizing' && en.intent === 'market_sizing' && texts(vi) === texts(en));
const reps = vi.blocks[0].params.reps.n;
check('team size follows the stated workload model', reps === Math.ceil((600 * 1.8) / 120));
check('assumptions and low confidence are stated', vi.assumptions.length >= 4 && vi.confidence === 'LOW');
check('strategy includes continuity rules', vi.blocks.some((b) => b.title === 'ai.m.rules'));
check('a different coverage changes the answer', A.answer('thị trường miền Bắc phủ 40%', {}).blocks[0].params.reps.n > reps);
check('unknown market is not invented', A.answer('thị trường Lào cần bao nhiêu nhân viên kinh doanh', {}).blocks[0].key === 'ai.noMarket');

console.log('Assistant: falling dealer');
const dec = A.answer('Vì sao doanh số đại lý Sông Hậu giảm và làm sao giữ chân họ?', {});
check('the dealer is recognised without diacritics too', dec.entity === 'd5' && A.answer('why are Song Hau sales falling', {}).entity === 'd5');
const causes = dec.blocks.find((b) => b.t === 'causes').items;
check('causes are ranked and each cites evidence', causes.length >= 1 && causes.every((c, i) => c.evidence && (i === 0 || causes[i - 1].weight >= c.weight)));
check('a retention plan and confirmable actions are proposed', dec.blocks.some((b) => b.title === 'ai.d.plan') && dec.actions.some((a) => a.id === 'openCase'));
check('the answer makes no change by itself', P.where('retentionCases', (c) => c.createdBy === 'u_owner').length === 0);
check('sources and confidence are attached', dec.sources.includes('revenue') && ['HIGH', 'MEDIUM'].includes(dec.confidence));
as('u_s2'); check('a rep cannot ask about a dealer outside their scope', A.answer('Vì sao doanh số đại lý Sông Hậu giảm?', {}).entity !== 'd5');
check('person-level risk is refused for a rep', A.answer('Nếu Nguyễn Văn Tâm nghỉ việc thì ảnh hưởng thế nào?', {}).refused === true);

console.log('Assistant: departure, overview, brief');
as('u_owner');
const leave = A.answer('Nếu Nguyễn Văn Tâm nghỉ việc thì ảnh hưởng thế nào?', {});
check('departure question uses the simulator figures', leave.entity === 'u_s1' && leave.blocks[0].params.atStake.m === C.personImpact('u_s1').atStake);
check('overview question is not mistaken for a departure', A.answer('Where is our risk of losing customers when someone leaves?', {}).intent === 'continuity_overview');
check('handover brief covers contacts, history and open items', A.answer('Tóm tắt đại lý Hòa Bình cho người kế nhiệm', {}).blocks.length === 5);
check('unrelated question gets the capability list', A.answer('xin chào', {}).intent === 'help');

console.log('Audit, tenant isolation and rendering');
const audits = P.all('auditEvents').length;
A.ask('Vì sao doanh số đại lý Sông Hậu giảm và làm sao giữ chân họ?', {});
A.ask('I want to enter the Northern market. How many salespeople do I need?', {});
const last = P.all('auditEvents').find((a) => a.action === 'ASSISTANT_QUERY');
check('each question is audited with intent only', P.all('auditEvents').length === audits + 2 && last.meta.intent === 'market_sizing' && !JSON.stringify(last).includes('Northern'));
check('conversation is private to the user', A.messages().length === 4 && (as('u_sd'), A.messages().length === 0));
as('u_owner2', 't2'); check('another tenant sees none of it', P.all('assistantMessages').length === 0 && A.answer('Sông Hậu giảm', {}).entity === undefined);
as('u_owner');
for (const locale of ['vi', 'en']) {
  P.locale = locale;
  check('assistant page renders in ' + locale, render('#/portal/assistant'));
  check('cockpit and simulator render in ' + locale, render('#/portal/continuity') && render('#/portal/continuity/simulate/u_s1'));
  P.vsSet('ai.open', true);
  check('drawer renders on a dealer page in ' + locale, render('#/portal/dealers/d5'));
}
check('no translation key is missing', Object.keys(P.i18n.missing).length === 0);

console.log('Aquaculture tenant (PROFILE-004: same continuity rules in every sector)');
as('u3_owner', 't3');
const aqua = P.svc.continuity.tenantIndex();
check('index covers only the aquaculture tenant dealers', aqua.rows.length === 11 && aqua.rows.every((x) => x.dealer.tenantId === 't3') && aqua.score > 0 && aqua.score < 100);
const phuc = P.svc.continuity.personImpact('u3_s1');
check('simulation shows the five coastal dealers only Phúc holds', phuc.rows.length === 5 && phuc.noBackup === 5 && phuc.score < 50);
check('cockpit and simulator render for the aquaculture tenant', render('#/portal/continuity') && render('#/portal/continuity/simulate/u3_s1') && render('#/portal/dealer-map'));
as('u_owner');

console.log(failed ? '\n' + failed + ' FAILED' : '\nall scenarios passed');
process.exit(failed ? 1 : 0);
