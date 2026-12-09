// Lists screens that render with no data, per company: node tools/audit-empty.js
const { P, location } = require('./env');
const UI = P.ui;
let empties = 0, tables = 0, filled = 0;
const origEmpty = UI.empty, origTable = UI.table;
UI.empty = (...a) => { empties++; return origEmpty(...a); };
UI.table = (o) => { tables++; if ((o.rows || []).length) filled++; else empties++; return origTable(o); };
const people = { t1: 'u_owner', t2: 'u_owner2', t3: 'u3_owner', t4: 'u4_owner' };
const report = {};
for (const [tenant, user] of Object.entries(people)) {
  P.session.userId = user; P.session.tenantId = tenant; P.session.app = 'portal'; P.session.signedOut = false;
  const empty = [];
  for (const n of P.navItems.filter((x) => x.app === 'portal' && P.can(x.perm) && (!x.show || x.show()))) {
    empties = 0; tables = 0; filled = 0;
    location.hash = n.href; P.render();
    if (empties && !filled) empty.push(n.href.replace('#/portal/', '') + ' (' + (typeof n.label === 'function' ? n.label() : P.t(n.label)) + ')');
  }
  report[tenant] = empty;
}
for (const [t, list] of Object.entries(report)) console.log('\n' + t + ': ' + list.length + ' empty screens\n  ' + list.join('\n  '));
