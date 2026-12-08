// Headless smoke test: node tools/smoke.js  — renders every route for every persona in both languages.
const { P, location, problems } = require('./env');
const origError = console.error;
let captured = [];
console.error = (...a) => captured.push(a.map((x) => (x && x.stack ? x.stack.split('\n').slice(0, 3).join(' | ') : String(x))).join(' '));

function visit(label, hash) {
  location.hash = hash;
  captured = [];
  const before = P.renderErrors || 0;
  try { P.render(); } catch (e) { problems.push('RENDER ' + label + ' ' + hash + ': ' + e.stack.split('\n').slice(0, 3).join(' | ')); return; }
  if ((P.renderErrors || 0) > before) problems.push('RENDER ' + label + ' ' + hash + ': ' + captured.join(' ; '));
}
let pages = 0;
for (const locale of ['vi', 'en']) {
  P.locale = locale;
  for (const u of P.db.users) {
    P.session.userId = u.id; P.session.tenantId = u.memberships[0].tenantId;
    for (const app of P.apps) {
      P.session.app = app;
      for (const r of P.routes.filter((x) => x.app === app)) {
        if (r.perm && !P.can(r.perm)) continue;
        if (r.parts.some((s) => s[0] === ':')) continue;
        visit(u.id + '/' + locale, '#/' + app + '/' + r.parts.join('/')); pages++;
      }
    }
  }
}
// detail pages and every tab, as the tenant owner
P.session.userId = 'u_owner'; P.session.tenantId = 't1'; P.session.app = 'portal';
for (const locale of ['vi', 'en']) {
  P.locale = locale;
  for (const key in P.entities) {
    const def = P.entities[key];
    if (def.detail === false || def.app !== 'portal') continue;
    for (const row of P.all(def.collection).slice(0, 4)) {
      const tabs = ['overview'].concat((def.tabs || []).map((t) => t.key), ['history']);
      for (const t of tabs) { P.vsSet('tab:' + key + ':' + row.id, t); visit('detail/' + locale + '/' + t, P.href(key, row.id)); pages++; }
    }
  }
}
// sign-in screen and dealer map in both languages
for (const locale of ['vi', 'en']) {
  P.locale = locale;
  P.session.signedOut = true; visit('signin/' + locale, '#/portal'); pages++;
  P.session.signedOut = false;
  for (const view of ['south', 'all']) { P.vsSet('map.view', view); P.vsSet('map.sel', 'd1'); visit('map/' + view + '/' + locale, '#/portal/dealer-map'); pages++; }
}
console.error = origError;
const missing = Object.keys(P.i18n.missing);
const sameAsVi = Object.keys(P.i18n.dict.vi).filter((k) => /^(ent|cmd|nav|err|tab)\./.test(k) && P.i18n.dict.vi[k] === P.i18n.dict.en[k] && /[^\x00-\x7f]/.test(P.i18n.dict.vi[k]));
console.log('\nroutes: ' + P.routes.length + ', entities: ' + Object.keys(P.entities).length + ', pages rendered: ' + pages);
console.log('missing translation keys: ' + missing.length + (missing.length ? '\n  ' + missing.slice(0, 80).join(', ') : ''));
console.log('keys with no English text: ' + sameAsVi.length + (sameAsVi.length ? '\n  ' + sameAsVi.slice(0, 40).join(', ') : ''));
console.log('problems: ' + problems.length);
for (const p of [...new Set(problems)].slice(0, 60)) console.log('  ' + p);
process.exit(problems.length ? 1 : 0);
