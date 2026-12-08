// Scenario test for the dealer-network contracts: node tools/scenario-dnm.js
const { P } = require('./env');
let failed = 0;
const as = (u, t) => { P.session.userId = u; P.session.tenantId = t || 't1'; };
const check = (name, cond) => { console.log((cond ? '  ok   ' : '  FAIL ') + name); if (!cond) failed++; };
const expectFail = (name, code, fn) => {
  let got = null;
  const orig = P.errText;
  P.errText = (e) => { got = e.code || 'UNEXPECTED:' + e.message; return got; };
  const r = fn();
  P.errText = orig;
  check(name + ' -> ' + code + (got && got !== code ? ' (got ' + got + ')' : ''), r === false && got === code);
};
const openWork = ['OPEN', 'IN_PROGRESS', 'OVERDUE'];

console.log('Tenant isolation and agent multi-tenancy');
as('u_agent', 't1'); check('agent sees only assigned dealers in t1', [...P.visibleDealerIds()].sort().join() === 'd11,d12');
check('agent cannot read t2 dealer from t1 context', !P.get('dealerAccounts', 't2d1'));
as('u_agent', 't2'); check('agent sees only t2 dealer after switching', [...P.visibleDealerIds()].join() === 't2d1' && !P.get('dealerAccounts', 'd11'));
as('u_s2'); check('sales rep cannot see unassigned dealer', !P.canSeeDealer('d1') && P.canSeeDealer('d7'));
as('u_dealer'); check('dealer user sees only own account', [...P.visibleDealerIds()].join() === 'd1');

console.log('Assignment contracts');
as('u_sd');
expectFail('second primary rejected', 'PRIMARY_CONFLICT', () => P.cmd('t', () => P.dnm.applyAssignment({ dealerAccountId: 'd8', assigneeUserId: 'u_s3', role: 'PRIMARY' })));
expectFail('agent outside agreement territory rejected', 'AGREEMENT_SCOPE', () => P.cmd('t', () => P.dnm.applyAssignment({ dealerAccountId: 'd9', assigneeUserId: 'u_agent', role: 'BACKUP' })));
check('atomic reassignment', P.cmd('t', () => P.dnm.applyAssignment({ dealerAccountId: 'd9', assigneeUserId: 'u_s3', role: 'PRIMARY', replace: true, reason: 'WORKLOAD' })) && P.svc.dealer.primary('d9').assigneeUserId === 'u_s3');
check('history preserved', P.where('salesAssignments', (a) => a.dealerAccountId === 'd9' && a.status === 'ENDED' && a.assigneeUserId === 'u_s2').length === 1);

console.log('Export protection');
as('u_s1'); expectFail('read-only user cannot export', 'EXPORT_DENIED', () => P.exportCsv('dealers', 'dealer.export', [], []));
check('denied export audited', P.all('auditEvents').some((a) => a.action === 'EXPORT_DENIED'));

console.log('Planned offboarding and handover');
as('u_hr');
let off;
P.cmd('t', () => { off = P.dnm.startOffboarding({ userId: 'u_s1', reason: 'RESIGNATION', mode: 'PLANNED', effectiveDate: P.days(30) }); });
const ho = P.get('handoverCases', off.handoverCaseId);
const hd = () => P.where('handoverDealers', (x) => x.handoverCaseId === ho.id);
check('snapshot taken with 6 dealers', off.snapshot.dealers === 6 && hd().length === 6);
check('employee marked resigning', P.find('employees', (e) => e.userId === 'u_s1').status === 'RESIGNING');
P.exec('offboardingCase', 'restrict', off);
as('u_s1'); check('restricted user is read-only', P.can('dealer.read') && !P.can('activity.create'));
as('u_am');
P.exec('handoverCase', 'assessRisk', ho);
P.exec('handoverCase', 'assignSuccessors', ho);
expectFail('transfer blocked without successors', 'SUCCESSOR_MISSING', () => P.exec('handoverCase', 'transfer', ho));
for (const x of hd()) P.update('handoverDealers', x.id, { successorUserId: x.dealerAccountId === 'd6' ? 'u_s3' : 'u_s2' });
check('transfer', P.exec('handoverCase', 'transfer', ho) === true);
check('primary moved to successor', P.svc.dealer.primary('d1').assigneeUserId === 'u_s2' && P.svc.dealer.primary('d6').assigneeUserId === 'u_s3');
check('open commitments moved', P.where('relationshipCommitments', (c) => c.responsibleUserId === 'u_s1' && openWork.includes(c.status)).length === 0);
check('old touchpoints still attributed to departing rep', P.where('relationshipTouchpoints', (t) => t.dealerAccountId === 'd1' && t.performedBy === 'u_s1').length >= 6);
P.exec('handoverCase', 'communicate', ho);
const comms = P.where('handoverCommunications', (m) => m.handoverCaseId === ho.id);
check('dealer notices in recipient language', comms.length === 6 && comms.every((m) => m.locale === 'vi' && m.message.startsWith('Kính gửi')));
P.exec('handoverCase', 'submit', ho);
as('u_sd'); expectFail('completion blocked by open tasks', 'OPEN_TASKS', () => P.exec('handoverCase', 'complete', ho));
for (const x of hd()) { x.checklist.forEach((c) => { c.done = true; }); P.update('handoverDealers', x.id, { accepted: true, status: 'COMPLETED' }); }
as('u_s2'); expectFail('successor cannot approve completion', 'FORBIDDEN', () => P.exec('handoverCase', 'complete', ho));
as('u_sd'); check('completion', P.exec('handoverCase', 'complete', ho) === true && P.get('handoverCases', ho.id).status === 'COMPLETED');
as('u_hr'); check('revoke access independent of handover', P.exec('offboardingCase', 'revoke', off) === true);
as('u_s1'); check('revoked user has no active membership', !P.activeMembership());
as('u_owner'); check('dealer and history remain', !!P.get('dealerAccounts', 'd1') && P.where('salesAssignments', (a) => a.dealerAccountId === 'd1').length >= 3);

console.log('Agent termination affects one tenant only');
as('u_sd');
const ag = P.get('agentAgreements', 'ag1');
check('terminate', P.exec('agentAgreement', 'terminate', ag, { reason: 'test', effectiveDate: P.today(), emergency: true }) === true);
check('t1 membership revoked', P.membership('u_agent', 't1').status === 'REVOKED');
check('t2 membership untouched', P.membership('u_agent', 't2').status === 'ACTIVE' && P.db.agentAgreements.find((a) => a.id === 'ag2').status === 'ACTIVE');
check('audit trail present', P.all('auditEvents').some((a) => a.action === 'ACCESS_REVOKED'));

console.log(failed ? '\n' + failed + ' FAILED' : '\nall scenarios passed');
process.exit(failed ? 1 : 0);
