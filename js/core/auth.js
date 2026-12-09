(function (P) {
  // scope: all = whole tenant, team = own + direct reports, assigned = own dealers only
  const ROLES = {
    PLATFORM_ADMIN: { scope: 'none', perms: ['platform.*'] },
    TENANT_OWNER: { scope: 'all', perms: ['*'] },
    TENANT_ADMIN: { scope: 'all', perms: ['tenant.*', 'audit.read', 'report.read', 'approval.*', 'document.*', 'notification.*', 'integration.*', 'i18n.*', 'observe.read', 'employee.read', 'dealer.read', 'product.read'] },
    COMPLIANCE_OFFICER: { scope: 'all', perms: ['audit.read', 'report.read', 'dealer.read', 'dealer_contact.read', 'quality.read', 'document.read', 'observe.read', 'data.export_approve'] },
    SALES_DIRECTOR: { scope: 'all', perms: ['dealer.*', 'dealer_contact.*', 'assignment.*', 'agent.*', 'agent_agreement.*', 'territory.*', 'activity.*', 'risk.*', 'retention.*', 'offboarding.*', 'handover.*', 'crm.*', 'sales_order.*', 'pricing.*', 'product.read', 'inventory.read', 'delivery.read', 'commission.read', 'commission.approve', 'loyalty.*', 'campaign.*', 'case.*', 'employee.read', 'report.read', 'data.export', 'approval.*', 'document.read', 'target.*', 'finance.read_ar'] },
    AREA_MANAGER: { scope: 'team', perms: ['dealer.read', 'dealer.create', 'dealer.update', 'dealer_contact.read', 'dealer_contact.create', 'dealer_contact.update', 'dealer_contact.reveal_pii', 'assignment.read', 'assignment.create', 'assignment.update', 'assignment.reassign', 'agent.read', 'territory.read', 'activity.*', 'risk.read', 'risk.override', 'retention.*', 'offboarding.read', 'handover.read', 'handover.manage', 'handover.approve', 'handover.complete', 'crm.*', 'sales_order.create', 'sales_order.read', 'sales_order.approve', 'sales_order.confirm', 'pricing.read', 'pricing.approve_discount', 'product.read', 'inventory.read', 'delivery.read', 'loyalty.read', 'campaign.read', 'case.*', 'report.read', 'approval.*', 'target.read', 'employee.read'] },
    SALES_REP: { scope: 'assigned', perms: ['dealer.read', 'dealer.update', 'dealer_contact.read', 'dealer_contact.create', 'dealer_contact.update', 'assignment.read', 'activity.read', 'activity.create', 'activity.update_own', 'risk.read_own', 'crm.*', 'sales_order.create', 'sales_order.read', 'pricing.read', 'product.read', 'delivery.read', 'loyalty.read', 'campaign.read', 'case.read', 'case.create', 'handover.read', 'target.read', 'commission.read_own', 'retention.read'] },
    INDEPENDENT_AGENT: { scope: 'assigned', perms: ['dealer.read', 'dealer.request', 'dealer_contact.read', 'dealer_contact.create', 'assignment.read', 'activity.read', 'activity.create', 'activity.update_own', 'crm.*', 'sales_order.create', 'sales_order.read', 'pricing.read', 'product.read', 'loyalty.read', 'campaign.read', 'case.read', 'case.create', 'commission.read_own', 'handover.read'] },
    DEALER_CARE: { scope: 'all', perms: ['dealer.read', 'dealer_contact.read', 'activity.read', 'activity.create', 'activity.update_own', 'case.*', 'loyalty.*', 'campaign.*', 'sales_order.read', 'product.read', 'risk.read_own', 'retention.read', 'retention.create', 'handover.read', 'delivery.read', 'report.read'] },
    FINANCE_CONTROLLER: { scope: 'all', perms: ['finance.*', 'payment.*', 'costing.*', 'commission.*', 'payroll.approve', 'sales_order.read', 'purchase_order.read', 'purchase_order.approve', 'dealer.read', 'pricing.read', 'product.read', 'inventory.read', 'supplier.read', 'loyalty.read', 'report.read', 'approval.*', 'data.export', 'risk.read', 'delivery.read'] },
    ACCOUNTANT: { scope: 'all', perms: ['finance.read', 'finance.read_ar', 'finance.journal.create', 'finance.invoice.*', 'finance.bill.*', 'payment.create', 'sales_order.read', 'purchase_order.read', 'dealer.read', 'supplier.read', 'product.read', 'inventory.read', 'report.read', 'delivery.read', 'commission.read', 'commission.calculate'] },
    PROCUREMENT_OFFICER: { scope: 'all', perms: ['supplier.*', 'purchase_requisition.*', 'purchase_order.create', 'purchase_order.read', 'purchase_order.issue', 'inventory.read', 'product.read', 'quality.read', 'report.read'] },
    PROCUREMENT_MANAGER: { scope: 'all', perms: ['supplier.*', 'purchase_requisition.*', 'purchase_order.*', 'inventory.read', 'product.read', 'quality.read', 'report.read', 'approval.*'] },
    WAREHOUSE_OPERATOR: { scope: 'all', perms: ['inventory.read', 'inventory.receive', 'inventory.transfer', 'inventory.count', 'inventory.pick', 'delivery.read', 'delivery.ship', 'purchase_order.read', 'product.read', 'production_order.read'] },
    WAREHOUSE_MANAGER: { scope: 'all', perms: ['inventory.*', 'delivery.*', 'purchase_order.read', 'product.read', 'production_order.read', 'report.read', 'approval.*', 'sales_order.read'] },
    PRODUCTION_PLANNER: { scope: 'all', perms: ['production_plan.*', 'production_order.create', 'production_order.read', 'production_order.release', 'formula.read', 'inventory.read', 'product.read', 'sales_order.read', 'maintenance.read', 'quality.read', 'report.read', 'costing.read'] },
    PRODUCTION_OPERATOR: { scope: 'all', perms: ['production_order.read', 'production_order.execute', 'production_order.complete', 'formula.read', 'inventory.read', 'inventory.pick', 'product.read', 'maintenance.read', 'deviation.create', 'deviation.read'] },
    QC_ANALYST: { scope: 'all', perms: ['quality.read', 'quality.inspect', 'quality.quarantine', 'deviation.read', 'deviation.create', 'inventory.read', 'product.read', 'formula.read', 'production_order.read', 'maintenance.read', 'case.read'] },
    QA_APPROVER: { scope: 'all', perms: ['quality.*', 'deviation.*', 'capa.*', 'change_control.*', 'recall.*', 'formula.read', 'formula.approve', 'inventory.read', 'product.read', 'production_order.read', 'supplier.read', 'supplier.qualify', 'maintenance.read', 'case.read', 'case.update', 'document.*', 'report.read', 'approval.*', 'delivery.read', 'dealer.read'] },
    REGULATORY_OFFICER: { scope: 'all', perms: ['product.*', 'product_registration.*', 'formula.read', 'formula.create', 'quality.read', 'recall.read', 'document.*', 'dealer.read', 'report.read', 'inventory.read', 'inventory.controlled'] },
    HR_MANAGER: { scope: 'all', perms: ['employee.*', 'hr.*', 'payroll.*', 'offboarding.*', 'handover.read', 'report.read', 'approval.*', 'training.*'] },
    MAINTENANCE_TECH: { scope: 'all', perms: ['maintenance.*', 'inventory.read', 'product.read', 'production_order.read'] },
    DEALER_OWNER: { scope: 'dealer', perms: ['portal.*'] },
    DEALER_STAFF: { scope: 'dealer', perms: ['portal.read', 'portal.order', 'portal.case'] },
  };

  P.roles = {
    all: ROLES,
    grant(role, perms) { if (ROLES[role]) ROLES[role].perms.push(...perms); },
    define(role, def) { ROLES[role] = def; },
  };

  const SKEY = 'vp.session';
  P.session = JSON.parse(localStorage.getItem(SKEY) || 'null') || { userId: 'u_owner', tenantId: 't1', app: 'portal', offline: false };
  const persist = () => localStorage.setItem(SKEY, JSON.stringify(P.session));

  P.user = (id) => (P.db.users || []).find((u) => u.id === id);
  P.userName = (id) => { const u = P.user(id); return u ? u.name : id === 'system' ? P.t('c.system') : id || ''; };
  P.me = () => P.user(P.session.userId) || {};
  P.membership = (userId, tenantId) => {
    const u = P.user(userId || P.session.userId);
    return u ? (u.memberships || []).find((m) => m.tenantId === (tenantId || P.session.tenantId)) : null;
  };
  P.activeMembership = () => { const m = P.membership(); return m && m.status === 'ACTIVE' ? m : null; };
  P.myRoles = () => { const m = P.activeMembership(); return m ? m.roles : []; };
  P.hasRole = (r) => P.myRoles().includes(r);
  P.usersInTenant = () => (P.db.users || []).filter((u) => (u.memberships || []).some((m) => m.tenantId === P.session.tenantId));
  P.usersWithRole = (role) => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m && m.status === 'ACTIVE' && m.roles.includes(role); });

  const match = (granted, perm) => granted === '*' || granted === perm || (granted.endsWith('.*') && perm.startsWith(granted.slice(0, -1)));
  P.rolesCan = (roles, perm) => roles.some((r) => ROLES[r] && ROLES[r].perms.some((g) => match(g, perm)));
  const readOnly = (perm) => /(^|\.)read(_\w+)?$/.test(perm);
  // a restricted member (notice period) keeps read access only
  P.can = (perm) => { if (!perm) return true; const m = P.activeMembership(); if (m && m.restricted && !readOnly(perm)) return false; return P.rolesCan(P.myRoles(), perm); };
  P.canAny = (perms) => perms.some(P.can);
  P.requireCan = (perm) => {
    if (!P.can(perm)) {
      P.audit('ACCESS_DENIED', 'permission', perm);
      P.fail('FORBIDDEN', { perm });
    }
  };
  // separation of duties: the current user must differ from the people named in these fields
  P.sod = (row, fields) => {
    for (const f of fields) if (row[f] && row[f] === P.session.userId) P.fail('SOD_VIOLATION', { field: P.tf(f) });
  };

  P.dataScope = () => {
    const scopes = P.myRoles().map((r) => (ROLES[r] ? ROLES[r].scope : 'none'));
    for (const s of ['all', 'team', 'assigned', 'dealer']) if (scopes.includes(s)) return s;
    return 'none';
  };
  P.teamUserIds = () => {
    const me = P.session.userId;
    const ids = [me];
    for (const u of P.usersInTenant()) if (u.managerId === me) ids.push(u.id);
    for (const u of P.usersInTenant()) if (ids.includes(u.managerId) && !ids.includes(u.id)) ids.push(u.id);
    return ids;
  };
  // dealer accounts the current user may see (assignment-based access)
  P.visibleDealerIds = () => {
    const scope = P.dataScope();
    const all = P.all('dealerAccounts');
    if (scope === 'all') return new Set(all.map((d) => d.id));
    if (scope === 'dealer') { const m = P.membership(); return new Set(m && m.dealerAccountId ? [m.dealerAccountId] : []); }
    if (scope === 'none') return new Set();
    const users = scope === 'team' ? P.teamUserIds() : [P.session.userId];
    const ids = new Set();
    for (const a of P.all('salesAssignments')) if (a.status === 'ACTIVE' && users.includes(a.assigneeUserId)) ids.add(a.dealerAccountId);
    for (const h of P.all('handoverDealers')) if (users.includes(h.successorUserId) && h.status !== 'COMPLETED') ids.add(h.dealerAccountId);
    return ids;
  };
  P.canSeeDealer = (id) => P.visibleDealerIds().has(id);

  P.auth = {
    switchUser(userId) {
      const u = P.user(userId);
      if (!u) return;
      P.session.userId = userId;
      const active = (u.memberships || []).filter((m) => m.status === 'ACTIVE');
      if (!active.some((m) => m.tenantId === P.session.tenantId)) P.session.tenantId = (active[0] || u.memberships[0] || { tenantId: 't1' }).tenantId;
      const m = P.membership();
      const dealerApp = P.dealerApps.includes(P.session.app);
      P.session.app = m && m.type === 'DEALER' ? (dealerApp ? P.session.app : 'dealer') : dealerApp ? 'portal' : P.session.app;
      if (u.locale && !localStorage.getItem('vp.localePinned')) P.locale = u.locale;
      persist();
      location.hash = '#/' + P.session.app;
      P.render();
    },
    switchTenant(tenantId) {
      P.session.tenantId = tenantId;
      persist();
      P.audit('TENANT_SWITCHED', 'tenant', tenantId);
      location.hash = '#/' + P.session.app;
      P.render();
    },
    switchApp(app) {
      P.session.app = app;
      persist();
      location.hash = '#/' + app;
      P.render();
    },
    setOffline(v) { P.session.offline = v; persist(); P.render(); },
    // revoke every session of a user for the active tenant
    revoke(userId, reason) {
      const m = P.membership(userId);
      if (m) { m.status = 'REVOKED'; m.revokedAt = P.now(); }
      P.audit('ACCESS_REVOKED', 'user', userId, { reason });
      P.emit('EmployeeAccessRevoked', { userId, reason });
    },
    persist,
  };
})(window.P);
