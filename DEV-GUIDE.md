# Prototype developer guide

A clickable, no-build prototype of the platform specified in `../docs/requirements-final.md`. Plain browser scripts, no libraries, data in `localStorage`. Everything hangs off the global `P`.

Read these before writing a module: `js/core/*.js` (about 900 lines in total), `js/data/seed-core.js` (the shared data shapes), and the reference modules `js/modules/dnm-dealers.js`, `dnm-assignment.js`, `dnm-continuity.js`.

## Run and test

```text
open index.html in a browser (or: python -m http.server 8765 in this folder)
node tools/smoke.js              renders every route for every persona in vi and en
node tools/scenario-dnm.js       contract scenarios for the dealer-network modules
MODULES=erp-sales,erp-finance node tools/smoke.js    load core + dnm + only the listed modules
```

`tools/env.js` loads the app into a fake DOM; use it for your own `tools/scenario-<area>.js`.

## Hard rules

1. Every user-facing string comes from `P.i18n.add({ key: ['Tiếng Việt', 'English'] })`. Vietnamese with full diacritics, natural business wording. No hardcoded text, no key shown raw. The smoke test must report `missing translation keys: 0`.
2. Labels must be lazy: `label: () => P.t('x')`, never `label: P.t('x')` at definition time (the language can change at runtime).
3. Stock changes only through `P.svc.inv.post`. Journals only through `P.svc.fin.post` / `P.svc.billing.*`. Never edit `lot.qty` or a posted journal directly.
4. State changes are commands with `from`, `perm`, `guard`, `run`, `to`. Never let a form edit a status field.
5. Enforce the contracts of `requirements-final.md` chapter 4 in guards and services, and throw domain errors with `P.fail('CODE', params)` plus an `err.CODE` translation in both languages.
6. Only create or edit the files assigned to you. Do not touch `js/core`, `js/data`, `index.html`, `css` or another module. If the core lacks something, work around it in your file and report it.
7. Code style: no comments unless a non-obvious "why" needs one short line; at most one level of loop nesting (extract helpers, use maps); no employer or client name, or abbreviation of one, in any identifier, file name or text.
8. Sample data is fictional, Vietnamese veterinary-medicine flavoured, and dated relative to today with `P.days(n)`.

## Core API

```js
// i18n
P.i18n.add({ 'key': ['vi', 'en'] })      P.t(key, params, locale?)     P.tAny([keys])
P.tf('fieldName')  -> 'f.fieldName'      P.ts('CODE') -> 'st.CODE'     P.L({vi,en})   P.lbl(fnOrString)
P.fmt.money(n, cur) .num .compact .pct .date .datetime .rel            P.norm(s) (diacritic-insensitive)

// data (every read is filtered by the active tenant)
P.store.seed('collection', rowsOrFn, { global? })   // call again to append; rows default to tenant t1
P.all(c)  P.where(c, fn)  P.find(c, fn)  P.get(c, id)  P.insert(c, row)  P.update(c, id, patch)  P.remove(c, id)
P.nextNo('SO')  P.id('x')  P.now()  P.today()  P.days(n)  P.daysBetween(a, b)  P.sum(rows, fnOrKey)  P.groupBy(rows, fnOrKey)
P.fail(code, params)  P.audit(action, entityType, entityId, meta)  P.emit(type, payload)  P.on(type, fn)
P.notify({ to | role, key, params, link })     // rendered later in the recipient's language
P.cmd('name', fn)       // wraps a user action: one trace, localized error toast, save, re-render
P.onBoot(fn)            // runs after the store is loaded

// auth
P.session {userId, tenantId, app, offline}   P.me()   P.user(id)   P.userName(id)   P.membership(userId?)
P.can(perm)  P.canAny([..])  P.requireCan(perm)  P.hasRole(r)  P.sod(row, ['createdBy'])   // separation of duties
P.roles.grant('ROLE', ['x.y'])   P.usersInTenant()   P.usersWithRole(r)   P.dataScope()   P.teamUserIds()
P.visibleDealerIds()  P.canSeeDealer(id)        // always scope dealer-related rows with this
P.tenant()  P.setting(key, fallback)

// UI (P.ui) – all return DOM nodes; P.h(tag, attrs, ...children)
page({title, subtitle, actions, body, back})  section(title, body, actions)  grid(2|3|4, ...)  kv([[label, value]])
table({key, cols:[{key, label, render, value, text, align}], rows, onRow, search, pageSize, rowClass})
tabs([{key, label, count, render}], stateKey)  stats(stat(label, value, hint, kind)...)  bars([{label, value, kind}], {fmt})
badge(CODE, label?, kind?)  yesno(bool)  score(0..100)  stepper(states, current)  timeline([{at, title, by, body}])
note(text, 'info|warn|bad|good')  empty(text)  btn(label, onclick, 'primary|danger|ghost')  link(label, href)  spark(values)
formModal({title, fields, values, onSubmit, intro})  confirm({title, text, onYes, reason, danger})  esign({meaning, entityType, entityId, onSigned})
toast(text, kind)  modal({title, body, footer, wide})  close()
P.vs(key, init) / P.vsSet(key, v)       // view state that survives re-render
P.exportCsv(name, perm, cols, rows)     // export permission is separate from read; denials are audited

// field types for forms and entities
text | textarea | number | money | date | bool | select {options, optPrefix} | ref {collection, filter, optionLabel}
| multi {options|collection} | i18n ({vi,en}) | user | lines {fields, newLine, footer} | computed {value} | note | heading
// field flags: required, default, show(vals), hint, wide, min, readonly, auto (never in forms), noCreate, noEdit, hidden, badge, render(row), label

// pages, navigation, entities
P.page({ app, path, perm, render(params), nav: { section, order, label: 'i18n.key' } })
P.entity({ key, collection, path, app, nav:{section, order}, perm:{read, create, update}, title(row), sub(row), subtitle:'i18n.key',
  columns, fields, statusField, initial, states (for the stepper), number:{field, prefix}, scope(row), rowClass(row),
  defaults(), beforeCreate(vals), afterCreate(row), beforeUpdate, afterUpdate, editable(row), create:false, edit:false, detail:false,
  banner(row), extraKv(row), overview(row), tabs:[{key, label?, count?, show?, render(row)}], listActions:[{label(), perm, run, kind}],
  commands:[{ name, from, to, perm, sod, guard(row, input), form | confirm | reason | danger | esign:'performed|verified|approved|released', run(row, input), event, primary, show(row) }] })
P.entities.<key>.tabs.push({...})        // add a tab to another module's entity page (e.g. dealerAccount, employee, product)
P.createEntity(key, preset, after)  P.editEntity(key, row)  P.runCommand(key, name, row)  P.exec(key, name, row, input) // no dialogs
P.href(key, id)  P.linkTo(key, id, text?)  P.rel(key, rows, columnNames, tableOpts)  P.cols(key, names)  P.label(row, coll)  P.labelOf(coll, id)  P.go(href)
```

Label key conventions: entity `ent.<key>` and `ent.<key>.pl`; field `f.<name>`; status or option `st.<CODE>`; command `cmd.<entityKey>.<name>` (falls back to `cmd.<name>`); tab `tab.<key>`; error `err.<CODE>`; role `role.<ROLE>`; approval type `apr.type.<TYPE>`.

Apps: `portal` (default), `mobile`, `factory`, `dealer`. Portal nav sections: `home, dnm, crp, sales, supply, mfg, quality, fin, people, admin`.

## Shared services (`P.svc`)

```js
svc.approval.request({type, entityKey, entityId, title, amount, perm, payload})  .handle(type, {approved(req), rejected(req)})  .decide(id, 'APPROVED'|'REJECTED', reason)  .pendingFor(entityId)
svc.inv.createLot({productId, warehouseId, uom, mfgDate, expiryDate, unitCost, supplierId, ...})   // starts in QUARANTINE with qty 0
svc.inv.post({type, warehouseId, sourceType, sourceId, lines:[{lotId, qty(signed)}], note, key})   // RECEIPT, ISSUE_PRODUCTION, OUTPUT_PRODUCTION, SHIPMENT, TRANSFER_OUT, TRANSFER_IN, ADJUSTMENT, RETURN_SUPPLIER, RETURN_CUSTOMER, SCRAP, COUNT
svc.inv.setLotStatus(lotId, status, reason)  .lots(productId, {warehouseId, status})  .onHand  .available  .lotAvailable(lot)
svc.inv.allocateFEFO(productId, qty, warehouseId) -> [{lotId, qty}]   .reserve(sourceType, sourceId, allocations)  .release(sourceType, sourceId)  .reservations(...)
svc.fin.post({sourceType, sourceId, purpose, date, description, lines:[{account, debit, credit, partnerId, costCenter}]})   // balanced, period-checked, idempotent per source+purpose
svc.fin.reverse(journalId, reason)  .balance(accountPrefix, toDate)  .lines(filter)  .exposure(dealerId)  .overdue(dealerId)  .openInvoices(dealerId)  .outstanding(inv)  .periodFor(date)
svc.billing.invoiceDelivery(deliveryId, date)  .receive(invoiceId, amount, 'BANK'|'CASH', date, key)  .postBill({supplierId, purchaseOrderId, goodsReceiptId, subtotal, taxPct, date, dueDate, billNo})  .payBill(billId, amount, method, date)
svc.price.resolve(dealerAccountId, productId) -> {price, priceListId, priceListName}
svc.reg.valid(productId)  .registration(productId)  .licenseValid(dealerAccountId)  .license(dealerAccountId)
svc.rev.monthly(dealerId, months)  .avg(dealerId, months)        svc.dealer.primary(id)  .activeAssignments(id)  .portfolio(userId)
P.dnm.coverage(dealerId)  .concentration(dealerId)  .applyAssignment({...})  .recordTouchpoint({...})  .touchpointFields()  .startOffboarding({...})
```

Lot quality statuses: `QUARANTINE, RELEASED, REJECTED, BLOCKED, EXPIRED, RECALLED`. Only `RELEASED`, unexpired lots can be issued, shipped or transferred.

## Module ownership and shared contracts

| File | Owns (entity key → collection → portal path) |
|---|---|
| `crp-risk.js` | risk dashboard page `risk`; `retentionCase` → `retentionCases` → `retention-cases`; `playbook` → `retentionPlaybooks`; monitoring cases; risk assessments and events. Writes `dealerAccounts.riskLevel`. |
| `crp-engage.js` | `serviceCase` → `serviceCases` → `cases`; loyalty (`loyalty`), campaigns, surveys, announcements, adverse events |
| `crp-continuity.js` | continuity cockpit `continuity`, departure simulator `continuity/simulate/:userId`, readiness tabs; `P.svc.continuity` (`readiness`, `personImpact`, `tenantIndex`, `gaps`, `salespeople`) |
| `ai-assistant.js` | assistant page `assistant` and portal drawer; `P.svc.assistant` (`answer`, `ask`); collections `assistantMessages`, `marketProfiles` |
| `erp-product.js` | `product` → `products` → `products`; `productRegistration` → `productRegistrations` → `registrations`; `formula` → `formulas` → `formulas`; `priceList` → `priceLists` → `price-lists`; promotions |
| `erp-procure.js` | `supplier` → `suppliers` → `suppliers`; `purchaseRequisition`; `purchaseOrder` → `purchaseOrders` → `purchase-orders`; `goodsReceipt` → `goodsReceipts` → `goods-receipts`; `supplierBill` → `supplierBills` → `bills` (creation by matching) |
| `erp-inventory.js` | `inventoryLot` → `inventoryLots` → `lots`; `warehouse` → `warehouses`; `stockTransaction` → `stockTransactions` → `stock-transactions`; transfers, counts, adjustments, controlled-substance ledger |
| `erp-mfg.js` | `productionPlan`; `productionOrder` → `productionOrders` → `production-orders`; `productionBatch` → `productionBatches` → `batches`; batch records |
| `erp-quality.js` | `qualityInspection` → `qualityInspections` → `inspections`; specifications, deviations, CAPA, change control, QA release, CoA, stability, `recall` → `recalls`, traceability page `traceability` |
| `erp-maint.js` | `equipment` → `equipment`; calibrations; maintenance work orders |
| `erp-sales.js` | leads, opportunities, `quotation`; `salesOrder` → `salesOrders` → `sales-orders`; returns; sales targets |
| `erp-distribution.js` | `delivery` → `deliveries` → `deliveries`; proof of delivery; cold chain |
| `erp-commission.js` | commission policies, calculations, statements |
| `erp-finance.js` | accounts, `journalEntry` → `journalEntries` → `journals`; `customerInvoice` → `customerInvoices` → `invoices`; receipts; supplier payments; periods; bank; tax; fixed assets; statements; costing |
| `erp-hr.js` | contracts, attendance, leave, payroll, training (adds tabs to `employee`) |
| `kernel-admin.js` | tenant settings, organization, users and roles, audit log, documents, import, exports, localization admin, integrations, notification templates |
| `kernel-observe.js` | system health: traces, metrics, SLOs, alerts |
| `reports.js` | dashboards of chapter 19 |
| `apps/*.js` | sales mobile, warehouse/factory, dealer portal |

Events other modules may rely on (emit them with exactly these payloads):

```text
DealerAssignmentChanged {dealerAccountId, role, assigneeUserId}     TouchpointRecorded {dealerAccountId, type, touchpointId}
OffboardingStarted {offboardingCaseId, userId, reason}              HandoverInitiated / HandoverCompleted {handoverCaseId, departingUserId, dealerIds}
GoodsReceived {goodsReceiptId, lotIds}                              LotStatusChanged {lotId, from, to}        StockPosted {transactionId, type}
BatchCompleted {batchId, lotId}     BatchReleased {batchId, lotId}  RecallApproved {recallId, lotIds, dealerIds}
SalesOrderConfirmed {salesOrderId, dealerAccountId}                 SalesOrderDelivered {salesOrderId, deliveryId, dealerAccountId}
CustomerInvoicePosted {invoiceId, dealerAccountId, total}           CustomerPaymentReceived {invoiceId, dealerAccountId, amount}
QualityComplaintRaised {caseId, dealerAccountId, productId, lotId}  DealerRiskChanged {dealerAccountId, from, to}
```

Cross-module data shapes that are not in `seed-core.js`:

```text
formulas            {id, code, productId, version, status: DRAFT|IN_REVIEW|APPROVED|SUPERSEDED|OBSOLETE, batchSize, uom, yieldMinPct, yieldMaxPct,
                     lines:[{productId, qty, uom, isActive}], steps:[{no, name:{vi,en}, critical, ipc:{name:{vi,en}, min, max, unit}|null, equipmentId|null}], createdBy, approvedBy}
qualityInspections  {id, no, type: INCOMING|IN_PROCESS|FINISHED, lotId, batchId, productId, status: PENDING|IN_PROGRESS|PASSED|FAILED, results:[...], analystId}
supplierBills       {id, no, supplierId, purchaseOrderId, goodsReceiptId, date, dueDate, subtotal, tax, total, paid, status: POSTED|PARTIALLY_PAID|PAID}
equipment           {id, code, name:{vi,en}, type, status: ACTIVE|UNDER_MAINTENANCE|RETIRED, calibrationDueDate, qualificationDueDate, cleanStatus: CLEAN|DIRTY|IN_USE}
```
