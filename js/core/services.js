// Cross-module application interfaces. Modules call these instead of touching each other's data.
(function (P) {
  const svc = (P.svc = {});

  P.tenant = () => (P.db.tenants || []).find((t) => t.id === P.session.tenantId) || {};
  P.setting = (key, fallback) => { const s = P.tenant().settings || {}; return s[key] === undefined ? fallback : s[key]; };

  // ---- approvals ----------------------------------------------------------
  const handlers = {};
  svc.approval = {
    handle(type, h) { handlers[type] = h; },
    request({ type, entityKey, entityId, title, amount, note, perm, payload }) {
      const open = P.find('approvalRequests', (a) => a.type === type && a.entityId === entityId && a.status === 'PENDING');
      if (open) return open;
      const row = P.insert('approvalRequests', { no: P.nextNo('APR'), type, entityKey, entityId, title, amount: amount || null, note: note || null, payload: payload || null, perm: perm || 'approval.act', status: 'PENDING', requestedBy: P.session.userId, requestedAt: P.now() });
      const approvers = P.usersInTenant().filter((u) => u.id !== P.session.userId && P.rolesCan((P.membership(u.id) || { roles: [] }).roles, row.perm));
      P.notify({ to: approvers.map((u) => u.id), key: 'ntf.approvalRequested', params: { title }, link: '#/portal/approvals' });
      return row;
    },
    decide(id, decision, reason) {
      const row = P.get('approvalRequests', id);
      if (!row || row.status !== 'PENDING') P.fail('INVALID_TRANSITION', { from: row ? P.ts(row.status) : '', cmd: P.ts(decision) });
      P.requireCan(row.perm);
      P.sod(row, ['requestedBy']);
      P.update('approvalRequests', id, { status: decision, decidedBy: P.session.userId, decidedAt: P.now(), decisionReason: reason || null });
      P.audit('APPROVAL_' + decision, row.entityKey, row.entityId, { type: row.type, reason });
      const hd = handlers[row.type];
      if (hd && decision === 'APPROVED' && hd.approved) hd.approved(row);
      if (hd && decision === 'REJECTED' && hd.rejected) hd.rejected(row);
      P.notify({ to: row.requestedBy, key: decision === 'APPROVED' ? 'ntf.approvalApproved' : 'ntf.approvalRejected', params: { title: row.title }, link: row.entityKey ? P.href(row.entityKey, row.entityId) : null });
    },
    cancel(id, reason) {
      const row = P.get('approvalRequests', id);
      if (!row || row.status !== 'PENDING') return null;
      if (row.requestedBy !== P.session.userId) P.requireCan(row.perm);
      P.update('approvalRequests', id, { status: 'CANCELLED', decidedBy: P.session.userId, decidedAt: P.now(), decisionReason: reason || null });
      P.audit('APPROVAL_CANCELLED', row.entityKey, row.entityId, { type: row.type, reason });
      return row;
    },
    pendingFor: (entityId) => P.find('approvalRequests', (a) => a.entityId === entityId && a.status === 'PENDING'),
  };

  // ---- inventory ledger ---------------------------------------------------
  const RELEASED_ONLY = ['ISSUE_PRODUCTION', 'SHIPMENT', 'TRANSFER_OUT'];
  const expired = (lot) => lot.expiryDate && lot.expiryDate < P.today();
  const reservedQty = (lotId) => P.sum(P.where('inventoryReservations', (r) => r.lotId === lotId && r.status === 'ACTIVE'), 'qty');
  svc.inv = {
    createLot(data) {
      return P.insert('inventoryLots', Object.assign({ lotNo: P.nextNo('LOT'), qty: 0, status: 'QUARANTINE', statusHistory: [{ status: 'QUARANTINE', at: P.now(), by: P.session.userId, cmd: 'create' }] }, data));
    },
    setLotStatus(lotId, status, reason) {
      const lot = P.get('inventoryLots', lotId);
      if (!lot) P.fail('NOT_FOUND');
      const from = lot.status;
      (lot.statusHistory = lot.statusHistory || []).push({ status, at: P.now(), by: P.session.userId, cmd: 'disposition', reason: reason || null });
      P.update('inventoryLots', lotId, { status });
      P.audit('LOT_STATUS_CHANGED', 'inventoryLot', lotId, { from, to: status, reason });
      P.emit('LotStatusChanged', { lotId, from, to: status });
      return lot;
    },
    // lines: [{ lotId, qty }] with signed quantities; the only way stock ever changes
    post({ type, warehouseId, sourceType, sourceId, lines, note, key }) {
      if (key) { const dup = P.find('stockTransactions', (t) => t.idempotencyKey === key); if (dup) return dup; }
      const checked = lines.map((l) => svc.inv.checkLine(type, l));
      for (const c of checked) P.update('inventoryLots', c.lot.id, { qty: Math.round((c.lot.qty + c.qty) * 1000) / 1000 });
      const tx = P.insert('stockTransactions', {
        no: P.nextNo('STK'), type, warehouseId: warehouseId || (checked[0] && checked[0].lot.warehouseId), sourceType, sourceId, note: note || null, idempotencyKey: key || null, occurredAt: P.now(), status: 'POSTED',
        lines: checked.map((c) => ({ productId: c.lot.productId, lotId: c.lot.id, qty: c.qty, uom: c.lot.uom, unitCost: c.lot.unitCost || 0 })),
      });
      P.trace.span('inventory.PostStockTransaction ' + type, 6);
      P.emit('StockPosted', { transactionId: tx.id, type });
      return tx;
    },
    checkLine(type, line) {
      const lot = P.get('inventoryLots', line.lotId);
      if (!lot) P.fail('NOT_FOUND');
      const qty = Number(line.qty);
      if (qty < 0) {
        if (RELEASED_ONLY.includes(type) && lot.status !== 'RELEASED') P.fail('LOT_NOT_RELEASED', { lot: lot.lotNo, status: P.ts(lot.status) });
        if (RELEASED_ONLY.includes(type) && expired(lot)) P.fail('LOT_EXPIRED', { lot: lot.lotNo });
        if (lot.qty + qty < 0 && !P.setting('allowNegativeStock', false)) {
          P.audit('NEGATIVE_STOCK_ATTEMPT', 'inventoryLot', lot.id, { requested: qty, onHand: lot.qty });
          P.fail('INSUFFICIENT_STOCK', { lot: lot.lotNo, onHand: P.fmt.num(lot.qty), requested: P.fmt.num(-qty) });
        }
      }
      return { lot, qty };
    },
    lots: (productId, opts) => P.where('inventoryLots', (l) => l.productId === productId && (!opts || !opts.warehouseId || l.warehouseId === opts.warehouseId) && (!opts || !opts.status || l.status === opts.status)),
    onHand: (productId, opts) => P.sum(svc.inv.lots(productId, opts), 'qty'),
    lotAvailable: (lot) => (lot.status === 'RELEASED' && !expired(lot) ? Math.max(0, lot.qty - reservedQty(lot.id)) : 0),
    available: (productId, warehouseId) => P.sum(svc.inv.lots(productId, { warehouseId }), svc.inv.lotAvailable),
    // first-expired-first-out allocation over released, unexpired lots
    allocateFEFO(productId, qty, warehouseId) {
      const lots = svc.inv.lots(productId, { warehouseId }).filter((l) => svc.inv.lotAvailable(l) > 0).sort((a, b) => P.collate(a.expiryDate || '9999', b.expiryDate || '9999'));
      const out = [];
      let need = qty;
      for (const lot of lots) {
        if (need <= 0) break;
        const take = Math.min(need, svc.inv.lotAvailable(lot));
        out.push({ lotId: lot.id, qty: take });
        need = Math.round((need - take) * 1000) / 1000;
      }
      if (need > 0) P.fail('INSUFFICIENT_STOCK', { lot: P.labelOf('products', productId), onHand: P.fmt.num(qty - need), requested: P.fmt.num(qty) });
      return out;
    },
    reserve(sourceType, sourceId, allocations) {
      for (const a of allocations) P.insert('inventoryReservations', { sourceType, sourceId, lotId: a.lotId, productId: P.get('inventoryLots', a.lotId).productId, qty: a.qty, status: 'ACTIVE' });
    },
    release(sourceType, sourceId) {
      for (const r of P.where('inventoryReservations', (x) => x.sourceType === sourceType && x.sourceId === sourceId && x.status === 'ACTIVE')) P.update('inventoryReservations', r.id, { status: 'RELEASED' });
    },
    reservations: (sourceType, sourceId) => P.where('inventoryReservations', (x) => x.sourceType === sourceType && x.sourceId === sourceId && x.status === 'ACTIVE'),
    expireLots() {
      for (const lot of P.where('inventoryLots', (l) => expired(l) && ['RELEASED', 'QUARANTINE'].includes(l.status))) { lot.status = 'EXPIRED'; (lot.statusHistory = lot.statusHistory || []).push({ status: 'EXPIRED', at: P.now(), by: 'system', cmd: 'expiry' }); }
    },
  };

  // ---- general ledger -----------------------------------------------------
  const round = (n) => Math.round((Number(n) || 0) * 100) / 100;
  svc.fin = {
    account: (code) => P.find('accounts', (a) => a.code === code),
    requireOpen(date) { const p = svc.fin.periodFor(date); if (!p) P.fail('PERIOD_NOT_FOUND', { date: P.fmt.date(date) }); if (p.status === 'CLOSED') P.fail('PERIOD_CLOSED', { period: p.code }); return p; },
    periodFor: (date) => P.find('accountingPeriods', (p) => p.startDate <= date && date <= p.endDate),
    // balanced, immutable, posted at most once per source and purpose
    post({ sourceType, sourceId, purpose, date, description, lines, legalEntityId, currency }) {
      purpose = purpose || 'MAIN';
      const dup = P.find('journalEntries', (j) => j.sourceType === sourceType && j.sourceId === sourceId && j.purpose === purpose && sourceId);
      if (dup) return dup;
      date = date || P.today();
      const period = svc.fin.periodFor(date);
      if (!period) P.fail('PERIOD_NOT_FOUND', { date: P.fmt.date(date) });
      if (period.status === 'CLOSED') P.fail('PERIOD_CLOSED', { period: period.code });
      const clean = lines.filter((l) => round(l.debit) || round(l.credit)).map((l) => ({ account: l.account, debit: round(l.debit), credit: round(l.credit), costCenter: l.costCenter || null, partnerId: l.partnerId || null, memo: l.memo || null }));
      for (const l of clean) if (!svc.fin.account(l.account)) P.fail('ACCOUNT_NOT_FOUND', { account: l.account });
      const dr = round(P.sum(clean, 'debit')), cr = round(P.sum(clean, 'credit'));
      if (dr !== cr || !clean.length) P.fail('UNBALANCED_JOURNAL', { debit: P.fmt.money(dr), credit: P.fmt.money(cr) });
      const je = P.insert('journalEntries', { no: P.nextNo('JE'), legalEntityId: legalEntityId || 'le1', periodId: period.id, postingDate: date, sourceType, sourceId, purpose, description, currency: currency || 'VND', total: dr, status: 'POSTED', postedAt: P.now(), postedBy: P.session.userId, lines: clean });
      P.trace.span('finance.PostJournal', 7);
      P.audit('JOURNAL_POSTED', 'journalEntry', je.id, { sourceType, sourceId, total: dr });
      P.emit('JournalEntryPosted', { id: je.id, sourceType, sourceId });
      return je;
    },
    reverse(id, reason) {
      const je = P.get('journalEntries', id);
      if (!je || je.status !== 'POSTED') P.fail('INVALID_TRANSITION', { from: je ? P.ts(je.status) : '', cmd: P.t('cmd.reverse') });
      const rev = svc.fin.post({ sourceType: 'journalEntry', sourceId: je.id, purpose: 'REVERSAL', description: P.t('fin.reversalOf', { no: je.no }) + (reason ? ' — ' + reason : ''), lines: je.lines.map((l) => ({ account: l.account, debit: l.credit, credit: l.debit, partnerId: l.partnerId, costCenter: l.costCenter })), legalEntityId: je.legalEntityId });
      P.update('journalEntries', id, { status: 'REVERSED', reversedBy: rev.id });
      return rev;
    },
    lines: (filter) => P.where('journalEntries', (j) => j.status === 'POSTED' || j.status === 'REVERSED').flatMap((j) => j.lines.map((l) => Object.assign({ entry: j }, l))).filter(filter || (() => true)),
    balance: (code, toDate) => round(P.sum(svc.fin.lines((l) => l.account.startsWith(code) && (!toDate || l.entry.postingDate <= toDate)), (l) => l.debit - l.credit)),
    // receivables
    openInvoices: (dealerAccountId) => P.where('customerInvoices', (i) => (!dealerAccountId || i.dealerAccountId === dealerAccountId) && ['POSTED', 'PARTIALLY_PAID'].includes(i.status)),
    outstanding: (inv) => round(inv.total - (inv.paid || 0)),
    exposure: (dealerAccountId) => P.sum(svc.fin.openInvoices(dealerAccountId), svc.fin.outstanding),
    overdue: (dealerAccountId) => P.sum(svc.fin.openInvoices(dealerAccountId).filter((i) => i.dueDate < P.today()), svc.fin.outstanding),
  };

  // ---- billing: the only write paths for receivables and payables ----------
  const r2 = (n) => Math.round(Number(n) || 0);
  svc.billing = {
    // invoice a delivered shipment: revenue + VAT, then cost of goods sold
    invoiceDelivery(deliveryId, date) {
      const dup = P.find('customerInvoices', (i) => i.deliveryId === deliveryId && i.status !== 'CANCELLED');
      if (dup) return dup;
      const dl = P.get('deliveries', deliveryId);
      if (!dl) P.fail('NOT_FOUND');
      svc.fin.requireOpen(date || P.today());
      const so = P.get('salesOrders', dl.salesOrderId) || { lines: [] };
      const priceOf = (productId) => so.lines.find((l) => l.productId === productId) || { price: 0, discountPct: 0, taxPct: 0 };
      const lines = dl.lines.map((l) => { const p = priceOf(l.productId); return { productId: l.productId, lotId: l.lotId, qty: l.qty, price: p.price, discountPct: p.discountPct || 0, taxPct: p.taxPct || 0 }; });
      const subtotal = P.sum(lines, (l) => l.qty * l.price), discount = r2(P.sum(lines, (l) => (l.qty * l.price * l.discountPct) / 100));
      const tax = r2(P.sum(lines, (l) => (l.qty * l.price * (1 - l.discountPct / 100) * l.taxPct) / 100));
      const total = r2(subtotal - discount + tax);
      date = date || P.today();
      const due = new Date(date); due.setDate(due.getDate() + (so.paymentTermDays || 30));
      const no = P.nextNo('HD');
      const inv = P.insert('customerInvoices', { no, salesOrderId: dl.salesOrderId, deliveryId, dealerAccountId: dl.dealerAccountId, legalEntityId: so.legalEntityId || 'le1', date, dueDate: due.toISOString().slice(0, 10), currency: so.currency || 'VND', lines, subtotal, discount, tax, total, paid: 0, status: 'POSTED', eInvoiceNo: '1C26TAK-' + no.slice(-4), statusHistory: [{ status: 'POSTED', at: P.now(), by: P.session.userId, cmd: 'post' }] });
      svc.fin.post({ sourceType: 'customerInvoice', sourceId: inv.id, date, description: no + ' ' + P.labelOf('dealerAccounts', dl.dealerAccountId), lines: [{ account: '131', debit: total, partnerId: dl.dealerAccountId }, { account: '511', credit: subtotal }, { account: '521', debit: discount }, { account: '3331', credit: tax }] });
      const cogs = r2(P.sum(dl.lines, (l) => l.qty * ((P.get('inventoryLots', l.lotId) || {}).unitCost || 0)));
      if (cogs) svc.fin.post({ sourceType: 'customerInvoice', sourceId: inv.id, purpose: 'COGS', date, description: no + ' COGS', lines: [{ account: '632', debit: cogs }, { account: '155', credit: cogs }] });
      P.emit('CustomerInvoicePosted', { invoiceId: inv.id, dealerAccountId: inv.dealerAccountId, total });
      return inv;
    },
    receive(invoiceId, amount, method, date, key) {
      if (key) { const dup = P.find('receipts', (x) => x.idempotencyKey === key); if (dup) return dup; }
      const inv = P.get('customerInvoices', invoiceId);
      if (!inv || !['POSTED', 'PARTIALLY_PAID'].includes(inv.status)) P.fail('INVALID_TRANSITION', { from: inv ? P.ts(inv.status) : '', cmd: P.t('cmd.receive') });
      amount = r2(amount);
      if (amount <= 0 || amount > svc.fin.outstanding(inv)) P.fail('OVERPAYMENT', { outstanding: P.fmt.money(svc.fin.outstanding(inv)) });
      svc.fin.requireOpen(date || P.today());
      const rc = P.insert('receipts', { no: P.nextNo('PT'), invoiceId, dealerAccountId: inv.dealerAccountId, amount, method: method || 'BANK', date: date || P.today(), idempotencyKey: key || null, status: 'POSTED' });
      svc.fin.post({ sourceType: 'receipt', sourceId: rc.id, date: rc.date, description: rc.no + ' ' + inv.no, lines: [{ account: rc.method === 'CASH' ? '111' : '112', debit: amount }, { account: '131', credit: amount, partnerId: inv.dealerAccountId }] });
      const paid = r2((inv.paid || 0) + amount);
      P.update('customerInvoices', inv.id, { paid, status: paid >= inv.total ? 'PAID' : 'PARTIALLY_PAID' });
      P.emit('CustomerPaymentReceived', { invoiceId, receiptId: rc.id, dealerAccountId: inv.dealerAccountId, amount });
      return rc;
    },
    // supplier bill after matching: stock value + deductible VAT against payables
    postBill({ supplierId, purchaseOrderId, goodsReceiptId, subtotal, taxPct, date, dueDate, billNo }) {
      const dup = goodsReceiptId ? P.find('supplierBills', (b) => b.goodsReceiptId === goodsReceiptId && b.status !== 'CANCELLED') : null;
      if (dup) return dup;
      const tax = r2((subtotal * (taxPct || 0)) / 100), total = r2(subtotal + tax);
      svc.fin.requireOpen(date || P.today());
      const bill = P.insert('supplierBills', { no: P.nextNo('HDM'), supplierBillNo: billNo || null, supplierId, purchaseOrderId: purchaseOrderId || null, goodsReceiptId: goodsReceiptId || null, date: date || P.today(), dueDate: dueDate || P.days(30), subtotal: r2(subtotal), tax, total, paid: 0, status: 'POSTED' });
      svc.fin.post({ sourceType: 'supplierBill', sourceId: bill.id, date: bill.date, description: bill.no + ' ' + P.labelOf('suppliers', supplierId), lines: [{ account: '152', debit: r2(subtotal) }, { account: '133', debit: tax }, { account: '331', credit: total, partnerId: supplierId }] });
      P.emit('SupplierInvoicePosted', { billId: bill.id, supplierId, total });
      return bill;
    },
    payBill(billId, amount, method, date) {
      const bill = P.get('supplierBills', billId);
      if (!bill || !['POSTED', 'PARTIALLY_PAID'].includes(bill.status)) P.fail('INVALID_TRANSITION', { from: bill ? P.ts(bill.status) : '', cmd: P.t('cmd.pay') });
      amount = r2(amount);
      if (amount <= 0 || amount > bill.total - (bill.paid || 0)) P.fail('OVERPAYMENT', { outstanding: P.fmt.money(bill.total - (bill.paid || 0)) });
      svc.fin.requireOpen(date || P.today());
      const pay = P.insert('supplierPayments', { no: P.nextNo('PC'), billId, supplierId: bill.supplierId, amount, method: method || 'BANK', date: date || P.today(), status: 'POSTED', createdBy: P.session.userId });
      svc.fin.post({ sourceType: 'supplierPayment', sourceId: pay.id, date: pay.date, description: pay.no + ' ' + bill.no, lines: [{ account: '331', debit: amount, partnerId: bill.supplierId }, { account: pay.method === 'CASH' ? '111' : '112', credit: amount }] });
      const paid = r2((bill.paid || 0) + amount);
      P.update('supplierBills', bill.id, { paid, status: paid >= bill.total ? 'PAID' : 'PARTIALLY_PAID' });
      return pay;
    },
  };

  // ---- pricing ------------------------------------------------------------
  const listActive = (l) => l.status === 'ACTIVE' && (!l.validFrom || l.validFrom <= P.today()) && (!l.validTo || l.validTo >= P.today());
  svc.price = {
    // dealer-specific list, then classification list, then base list
    resolve(dealerAccountId, productId) {
      const dealer = P.get('dealerAccounts', dealerAccountId) || {};
      const lists = P.where('priceLists', listActive);
      const ranked = [lists.find((l) => l.dealerAccountId === dealerAccountId), lists.find((l) => l.classification && l.classification === dealer.classification && !l.dealerAccountId), lists.find((l) => !l.dealerAccountId && !l.classification)].filter(Boolean);
      for (const list of ranked) {
        const item = (list.items || []).find((i) => i.productId === productId);
        if (item) return { price: item.price, priceListId: list.id, priceListName: P.L(list.name) };
      }
      const product = P.get('products', productId) || {};
      return { price: product.listPrice || 0, priceListId: null, priceListName: P.t('c.listPrice') };
    },
  };

  // ---- regulatory checks --------------------------------------------------
  svc.reg = {
    registration: (productId) => P.where('productRegistrations', (r) => r.productId === productId).sort((a, b) => P.collate(b.validTo, a.validTo))[0],
    valid(productId) { const r = svc.reg.registration(productId); return !!r && r.status === 'ACTIVE' && r.validTo >= P.today(); },
    license: (dealerAccountId) => P.where('dealerLicenses', (l) => l.dealerAccountId === dealerAccountId).sort((a, b) => P.collate(b.validTo, a.validTo))[0],
    licenseValid(dealerAccountId) { const l = svc.reg.license(dealerAccountId); return !!l && l.status === 'VALID' && l.validTo >= P.today(); },
  };

  // ---- revenue history (imported summaries + posted invoices) --------------
  svc.rev = {
    // [{ month: 'YYYY-MM', revenue }] oldest first
    monthly(dealerAccountId, months) {
      months = months || 6;
      const out = [];
      const d = new Date();
      for (let i = months - 1; i >= 0; i--) {
        const m = new Date(d.getFullYear(), d.getMonth() - i, 1);
        const code = m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0');
        const imported = P.sum(P.where('salesSummaries', (s) => s.dealerAccountId === dealerAccountId && s.month === code), 'revenue');
        const invoiced = P.sum(P.where('customerInvoices', (v) => v.dealerAccountId === dealerAccountId && v.status !== 'CANCELLED' && (v.date || '').slice(0, 7) === code), 'total');
        out.push({ month: code, revenue: imported || invoiced });
      }
      return out;
    },
    last(dealerAccountId) { const m = svc.rev.monthly(dealerAccountId, 2); return m[0].revenue; },
    avg(dealerAccountId, months) { const m = svc.rev.monthly(dealerAccountId, months || 6).slice(0, -1); return m.length ? P.sum(m, 'revenue') / m.length : 0; },
  };

  // ---- dealer helpers -----------------------------------------------------
  svc.dealer = {
    activeAssignments: (dealerAccountId) => P.where('salesAssignments', (a) => a.dealerAccountId === dealerAccountId && a.status === 'ACTIVE'),
    primary: (dealerAccountId) => P.find('salesAssignments', (a) => a.dealerAccountId === dealerAccountId && a.status === 'ACTIVE' && a.role === 'PRIMARY'),
    portfolio: (userId) => P.where('salesAssignments', (a) => a.assigneeUserId === userId && a.status === 'ACTIVE'),
  };
})(window.P);
