// Every rendered field label, column, detail label and measure has an explanation in both languages.
const { P, location, byId } = require('./env');
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) pass++; else { fail++; console.log('  FAIL ' + msg); } };

const text = (n) => (n.nodeType === 3 ? n.text : (n.children || []).map(text).join(''));
const own = (n) => (n.children || []).filter((c) => c.nodeType === 3).map((c) => c.text).join('').trim();
const isLabel = (n) => n.tagName === 'th' || n.tagName === 'dt' || /(^| )(stat-label|si-label)( |$)/.test(n.className || '') || (n.tagName === 'label' && /(^| )field( |$)/.test((n.parentNode && n.parentNode.className) || ''));
function labelOf(n) {
  const sort = (n.children || []).find((c) => c.nodeType === 1 && c.className === 'th-sort');
  if (sort) return own(sort);
  const first = (n.children || []).find((c) => c.nodeType === 1);
  return own(n) || (first && first.tagName === 'span' ? text(first) : '');
}
const known = {};
const labelled = (t) => { const set = known[P.locale] || (known[P.locale] = new Set(Object.keys(P.i18n.dict.vi).filter((k) => !k.startsWith('help.')).map((k) => P.t(k)))); return set.has(t); };

const missing = {};
function check(n, where) {
  if (!n || n.nodeType !== 1) return;
  if (isLabel(n)) {
    const t = labelOf(n).replace(/\s*\*$/, '').trim();
    if (t && !P.help.find(t) && labelled(t)) missing[P.locale + ': ' + t] = where;
  }
  for (const c of n.children || []) check(c, where);
}
function visit(hash) { location.hash = hash; try { P.render(); } catch (e) { return; } check(byId.app, hash); }

for (const locale of ['vi', 'en']) {
  P.locale = locale;
  for (const u of P.db.users) {
    P.session.userId = u.id; P.session.tenantId = u.memberships[0].tenantId;
    for (const app of P.apps) {
      P.session.app = app;
      for (const r of P.routes.filter((x) => x.app === app && (!x.perm || P.can(x.perm)) && !x.parts.some((s) => s[0] === ':'))) visit('#/' + app + '/' + r.parts.join('/'));
    }
  }
  P.session.userId = 'u_owner'; P.session.tenantId = 't1'; P.session.app = 'portal';
  for (const key of Object.keys(P.entities).filter((k) => P.entities[k].detail !== false && P.entities[k].app === 'portal')) {
    const row = P.all(P.entities[key].collection)[0];
    if (row) visit(P.href(key, row.id));
  }
}
const gaps = Object.keys(missing);
ok(!gaps.length, gaps.length + ' rendered labels have no explanation: ' + gaps.slice(0, 25).join(' | '));
if (process.env.DUMP) require('fs').writeFileSync(process.env.DUMP, JSON.stringify(gaps));

const dict = P.i18n.dict;
const fieldKeys = Object.keys(dict.vi).filter((k) => /^(f|cmd)\./.test(k));
const noHelp = fieldKeys.filter((k) => !P.help.find(P.t(k, null, 'en')) && !dict.vi['help.' + k]);
ok(!noHelp.length, noHelp.length + ' field or command labels have no explanation: ' + noHelp.slice(0, 25).join(', '));

const helpKeys = Object.keys(dict.vi).filter((k) => k.startsWith('help.'));
const untranslated = helpKeys.filter((k) => !dict.en[k] || dict.en[k] === dict.vi[k]);
ok(!untranslated.length, 'explanations without English: ' + untranslated.slice(0, 10).join(', '));
const orphan = helpKeys.filter((k) => !P.i18n.has(k.slice(5)));
ok(!orphan.length, 'explanations for labels that do not exist: ' + orphan.slice(0, 10).join(', '));

P.locale = 'en';
ok(/dealer/i.test(P.help.find('Dealer') || ''), 'the Dealer label explains itself');
P.locale = 'vi';
ok(!!P.help.find('Đại lý *'), 'a required-field marker does not hide the explanation');
ok(P.help.find('+ ' + P.t('cmd.approve')) === P.help.find(P.t('cmd.approve')), 'a leading plus on a button is ignored');

console.log('\nhelp: ' + helpKeys.length + ' explanations; ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
