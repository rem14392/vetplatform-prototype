(function (P) {
  const UI = P.ui, h = P.h, svc = P.svc;

  P.i18n.add({
    'mob.tab.today': ['Hôm nay', 'Today'], 'mob.tab.dealers': ['Đại lý', 'Dealers'], 'mob.tab.orders': ['Đơn hàng', 'Orders'], 'mob.tab.tasks': ['Công việc', 'Tasks'], 'mob.tab.more': ['Thêm', 'More'],
    'mob.hello': ['Chào {name}', 'Hello {name}'], 'mob.portfolio': ['{n} đại lý phụ trách', '{n} dealers in your portfolio'],
    'mob.planned': ['Viếng thăm hôm nay', 'Visits today'], 'mob.lateCommitments': ['Cam kết quá hạn', 'Overdue commitments'], 'mob.alerts': ['Cảnh báo', 'Alerts'],
    'mob.quick': ['Thao tác nhanh', 'Quick actions'], 'mob.newVisit': ['Ghi nhận viếng thăm', 'Record a visit'], 'mob.newOrder': ['Tạo đơn hàng', 'New order'], 'mob.newTask': ['Thêm việc', 'Add task'], 'mob.newCommitment': ['Thêm cam kết', 'Add commitment'],
    'mob.plan': ['Kế hoạch viếng thăm', 'Visit plan'], 'mob.planEmpty': ['Hôm nay chưa có lịch hẹn nào đến hạn', 'Nothing is due today'],
    'mob.suggested': ['Nên ghé thăm', 'Worth a visit'], 'mob.daysSince': ['{n} ngày chưa tương tác', 'No contact for {n} days'], 'mob.neverVisited': ['Chưa có tương tác nào', 'No interaction yet'],
    'mob.due': ['Hạn {date}', 'Due {date}'], 'mob.lastContact': ['Tương tác gần nhất: {when}', 'Last contact: {when}'],
    'mob.alert.risk': ['Mức rủi ro {level}', 'Risk level {level}'], 'mob.alert.licenseExpired': ['Giấy chứng nhận buôn bán thuốc thú y đã hết hiệu lực', 'The veterinary trading license is no longer valid'],
    'mob.alert.licenseSoon': ['Giấy chứng nhận hết hạn sau {n} ngày', 'The trading license expires in {n} days'], 'mob.alert.overdue': ['Nợ quá hạn {amount}', 'Overdue receivables {amount}'],
    'mob.more': ['và {n} mục khác', 'and {n} more'], 'mob.noAlerts': ['Không có cảnh báo nào cho đại lý của bạn', 'No alerts for your dealers'],
    'mob.pickVisit': ['Chọn đại lý để ghi nhận viếng thăm', 'Choose the dealer you are visiting'], 'mob.pickOrder': ['Chọn đại lý để tạo đơn hàng', 'Choose the dealer to order for'],
    'mob.noDealers': ['Không có đại lý nào phù hợp', 'No dealers match'], 'mob.dealerCount': ['{n} đại lý', '{n} dealers'],
    'mob.d.overview': ['Tổng quan', 'Overview'], 'mob.d.activity': ['Tương tác', 'Activity'], 'mob.d.purchases': ['Mua hàng', 'Purchases'], 'mob.d.prices': ['Bảng giá', 'Prices'],
    'mob.contacts': ['Người liên hệ', 'Contacts'], 'mob.call': ['Gọi', 'Call'], 'mob.callPlaceholder': ['Bản mẫu: ứng dụng sẽ mở trình gọi điện tới {name}. Số điện thoại không hiển thị đầy đủ trên thiết bị.', 'Prototype: the app would open the dialer for {name}. The full number is never shown on the device.'],
    'mob.noPhoneConsent': ['Chưa đồng ý nhận cuộc gọi', 'No consent for phone calls'], 'mob.decisionMaker': ['Người quyết định', 'Decision maker'],
    'mob.riskCoverage': ['Rủi ro và độ phủ quan hệ', 'Risk and relationship coverage'], 'mob.riskScore': ['Điểm phụ thuộc cá nhân', 'Dependency score'], 'mob.coverage': ['Vai trò phụ trách', 'Account team roles'],
    'mob.coverageFull': ['Đủ các vai trò cần có', 'All required roles are filled'], 'mob.coverageMissing': ['Còn thiếu: {roles}', 'Missing: {roles}'],
    'mob.concentration': ['{pct} số lần tương tác trong 12 tháng do {name} thực hiện', '{pct} of interactions in the last 12 months were by {name}'],
    'mob.license': ['Giấy chứng nhận buôn bán', 'Trading license'], 'mob.licenseNone': ['Chưa có giấy chứng nhận', 'No license on file'], 'mob.validTo': ['hiệu lực đến {date}', 'valid until {date}'],
    'mob.exposure': ['Dư nợ hiện tại', 'Current exposure'], 'mob.overdueAmount': ['Nợ quá hạn', 'Overdue'], 'mob.creditLimit': ['Hạn mức tín dụng', 'Credit limit'],
    'mob.openCommitments': ['Cam kết đang mở', 'Open commitments'], 'mob.noCommitments': ['Không có cam kết nào đang mở', 'No open commitments'],
    'mob.recent': ['Tương tác gần đây', 'Recent interactions'], 'mob.noActivity': ['Chưa có tương tác nào được ghi nhận', 'No interactions recorded yet'],
    'mob.revenue6': ['Doanh thu 6 tháng', 'Revenue, last 6 months'], 'mob.recentOrders': ['Đơn hàng gần đây', 'Recent orders'], 'mob.noOrders': ['Chưa có đơn hàng nào', 'No orders yet'],
    'mob.priceFor': ['Giá áp dụng cho {dealer}', 'Prices that apply to {dealer}'], 'mob.priceList': ['Bảng giá: {name}', 'Price list: {name}'],
    'mob.regInvalid': ['Số đăng ký hết hiệu lực', 'Registration not valid'], 'mob.prescription': ['Thuốc kê đơn', 'Prescription'], 'mob.restricted': ['Kiểm soát đặc biệt', 'Restricted'],
    'mob.visitTitle': ['Ghi nhận viếng thăm', 'Record a visit'], 'mob.checkIn': ['Ghi nhận vị trí', 'Check in'], 'mob.checkedIn': ['Đã ghi nhận vị trí lúc {time}, cách đại lý khoảng {m} m', 'Checked in at {time}, about {m} m from the dealer'],
    'mob.gpsNotice': ['Vị trí chỉ được ghi một lần tại thời điểm bạn bấm ghi nhận. Ứng dụng không theo dõi vị trí của bạn ở bất kỳ thời điểm nào khác.', 'Your location is captured once, at the moment you check in. The app never tracks your position at any other time.'],
    'mob.gpsUnavailable': ['Đại lý chưa có tọa độ, không thể ghi nhận vị trí', 'The dealer has no coordinates, so a check-in is not possible'], 'mob.checkInAgain': ['Ghi nhận lại', 'Check in again'],
    'mob.saveVisit': ['Lưu viếng thăm', 'Save visit'], 'mob.visitSaved': ['Đã lưu viếng thăm', 'Visit saved'],
    'mob.orderTitle': ['Tạo đơn hàng', 'New order'], 'mob.agentScope': ['Chỉ hiển thị các dòng sản phẩm thuộc hợp đồng cộng tác của bạn.', 'Only the product lines in your agent agreement are shown.'],
    'mob.noAgreement': ['Bạn không có hợp đồng cộng tác đang hiệu lực nên chưa thể đặt hàng.', 'You have no active agent agreement, so you cannot place orders.'],
    'mob.avail': ['Còn {n}', '{n} available'], 'mob.outOfStock': ['Hết hàng', 'Out of stock'], 'mob.orderDiscount': ['Chiết khấu cho cả đơn (%)', 'Discount for the whole order (%)'],
    'mob.orderLines': ['{n} mặt hàng', '{n} items'], 'mob.submitOrder': ['Gửi đơn hàng', 'Submit order'], 'mob.orderEmpty': ['Chọn ít nhất một sản phẩm', 'Add at least one product'],
    'mob.willNeedApproval': ['Đơn này sẽ cần phê duyệt trước khi được xác nhận:', 'This order will need approval before it is confirmed:'],
    'mob.orderConfirmed': ['Đơn hàng đã được xác nhận', 'The order is confirmed'], 'mob.orderPending': ['Đơn hàng đang chờ phê duyệt', 'The order is waiting for approval'],
    'mob.pendingWhy': ['Lý do cần phê duyệt', 'Why approval is needed'], 'mob.orderBlocked': ['Đơn chưa gửi được: {reason}', 'The order could not be submitted: {reason}'],
    'mob.draftHint': ['Đơn đang ở trạng thái nháp và chưa được gửi xác nhận.', 'The order is a draft and has not been submitted yet.'], 'mob.resubmit': ['Gửi xác nhận', 'Submit for confirmation'],
    'mob.orderLinesTitle': ['Chi tiết đơn', 'Order lines'], 'mob.deliveries': ['Giao hàng', 'Deliveries'], 'mob.noDeliveries': ['Chưa có phiếu giao hàng', 'No deliveries yet'], 'mob.seller': ['Người bán: {name}', 'Seller: {name}'],
    'mob.allOrders': ['Mọi trạng thái', 'All statuses'], 'mob.tasks': ['Việc cần làm', 'Tasks'], 'mob.commitments': ['Cam kết với đại lý', 'Commitments to dealers'], 'mob.noTasks': ['Không còn việc nào đang mở', 'No open tasks'],
    'mob.complete': ['Hoàn tất', 'Done'], 'mob.kept': ['Đã thực hiện', 'Kept'], 'mob.taskTitle': ['Nội dung công việc', 'What needs doing'], 'mob.commitmentText': ['Nội dung cam kết', 'What was promised'], 'mob.dealer': ['Đại lý', 'Dealer'], 'mob.dueDate': ['Hạn', 'Due date'],
    'mob.waiting': ['Chờ đồng bộ', 'Waiting to sync'], 'mob.queued': ['Đã lưu trên thiết bị, sẽ gửi khi có kết nối', 'Saved on the device; it will be sent when you are back online'],
    'mob.offlineNote': ['Đang ngoại tuyến. Bạn vẫn xem được dữ liệu đã lưu trên thiết bị; thay đổi mới sẽ chờ đồng bộ.', 'You are offline. Cached data stays readable and new changes wait to be synced.'],
    'mob.offlineQueued': ['Đang ngoại tuyến. {n} thay đổi đang chờ đồng bộ.', 'You are offline. {n} changes are waiting to sync.'],
    'mob.syncPrompt': ['Đã có kết nối. {n} thay đổi đang chờ đồng bộ.', 'You are back online. {n} changes are waiting to sync.'], 'mob.syncNow': ['Đồng bộ ngay', 'Sync now'],
    'mob.sync': ['Đồng bộ', 'Synchronization'], 'mob.syncSub': ['Thay đổi tạo khi mất kết nối được gửi lại theo đúng thứ tự, mỗi thay đổi kèm một khóa chống trùng do thiết bị tạo ra.', 'Changes made offline are replayed in order, each with an idempotency key generated on the device.'],
    'mob.online': ['Trực tuyến', 'Online'], 'mob.offline': ['Ngoại tuyến', 'Offline'], 'mob.queueDepth': ['Đang chờ đồng bộ', 'Waiting to sync'], 'mob.needReview': ['Cần xem lại', 'Needs review'],
    'mob.lastSync': ['Đồng bộ gần nhất', 'Last sync'], 'mob.never': ['Chưa đồng bộ', 'Not yet'], 'mob.report': ['Kết quả đồng bộ', 'Sync report'],
    'mob.reportText': ['{synced} thay đổi đã gửi thành công, {rejected} bị từ chối', '{synced} changes sent, {rejected} rejected'], 'mob.nothingToSync': ['Không có thay đổi nào cần đồng bộ', 'There is nothing to sync'],
    'mob.synced': ['Đã đồng bộ', 'Synced'], 'mob.rejected': ['Bị từ chối', 'Rejected'], 'mob.retry': ['Gửi lại', 'Retry'], 'mob.discard': ['Bỏ', 'Discard'], 'mob.clearSynced': ['Xóa lịch sử đã đồng bộ', 'Clear synced history'],
    'mob.syncOffline': ['Cần có kết nối để đồng bộ', 'A connection is needed to sync'], 'mob.queueEmpty': ['Hàng đợi trống', 'The queue is empty'], 'mob.openSync': ['Xem hàng đợi', 'Open queue'],
    'mob.q.VISIT': ['Viếng thăm', 'Visit'], 'mob.q.ORDER': ['Đơn hàng', 'Order'], 'mob.q.TASK_DONE': ['Hoàn tất công việc', 'Task completed'], 'mob.q.COMMITMENT_DONE': ['Thực hiện cam kết', 'Commitment kept'], 'mob.q.TASK_ADD': ['Việc mới', 'New task'], 'mob.q.COMMITMENT_ADD': ['Cam kết mới', 'New commitment'],
    'mob.wiped': ['Hàng đợi ngoại tuyến đã bị xóa vì quyền truy cập bị thu hồi', 'The offline queue was wiped because access was revoked'],
    'mob.account': ['Tài khoản', 'Account'], 'mob.language': ['Ngôn ngữ', 'Language'], 'mob.languageSaved': ['Đã lưu ngôn ngữ vào hồ sơ của bạn', 'The language was saved to your profile'],
    'mob.notifications': ['Thông báo', 'Notifications'], 'mob.noNotifications': ['Bạn chưa có thông báo nào', 'You have no notifications'], 'mob.markRead': ['Đánh dấu đã đọc', 'Mark all as read'],
    'mob.targets': ['Chỉ tiêu và hoa hồng của tôi', 'My targets and commission'], 'mob.target': ['Chỉ tiêu tháng {month}', 'Target for {month}'], 'mob.achieved': ['Đã đạt', 'Achieved'], 'mob.noTarget': ['Chưa được giao chỉ tiêu tháng này', 'No target set for this month'],
    'mob.commission': ['Hoa hồng', 'Commission'], 'mob.noCommission': ['Chưa có kỳ hoa hồng nào', 'No commission periods yet'], 'mob.agreementRate': ['Tỷ lệ theo hợp đồng cộng tác: {pct}%', 'Rate in your agent agreement: {pct}%'],
    'mob.ownOnly': ['Chỉ hiển thị số liệu của riêng bạn.', 'Only your own figures are shown.'],
    'mob.signOut': ['Đăng xuất', 'Sign out'], 'mob.signOutText': ['Khi đăng xuất, dữ liệu của doanh nghiệp lưu trên thiết bị sẽ bị xóa. Hãy đồng bộ các thay đổi đang chờ trước.', 'Signing out wipes the organization’s data from this device. Sync any waiting changes first.'],
    'mob.signOutPlaceholder': ['Bản mẫu: hãy đổi người dùng trên thanh bản mẫu thay cho đăng xuất.', 'Prototype: switch persona in the prototype bar instead of signing out.'],
    'err.SYNC_DEALER_REASSIGNED': ['Đại lý {dealer} đã được chuyển cho người khác phụ trách trong lúc bạn ngoại tuyến. Thay đổi được giữ lại để bạn xem và báo cho quản lý.', 'Dealer {dealer} was reassigned to someone else while you were offline. The change is kept for you to review with your manager.'],
    'err.SYNC_AUTH_EXPIRED': ['Phiên làm việc đã hết hiệu lực hoặc bạn không còn quyền thực hiện thao tác này. Hãy đăng nhập lại rồi gửi lại.', 'Your session expired or you are no longer allowed to do this. Sign in again, then retry.'],
  });

  const QUEUE = 'offlineQueue';
  const OPEN_WORK = ['OPEN', 'IN_PROGRESS', 'OVERDUE'];
  P.store.seed(QUEUE, []);

  const me = () => P.session.userId;
  const money = (n) => P.fmt.money(n);
  const product = (id) => P.get('products', id) || {};
  const pname = (id) => P.L(product(id).name) || id || '';
  const dealerName = (id) => P.labelOf('dealerAccounts', id);
  const go = (path) => P.go('#/mobile/' + path);
  const canRisk = () => P.canAny(['risk.read', 'risk.read_own']);
  const mask = (v) => (v ? String(v).replace(/.(?=.{3})/g, '•') : '');

  // ---- portfolio and catalog ----------------------------------------------
  const dealers = () => { const ids = P.visibleDealerIds(); return P.where('dealerAccounts', (d) => ids.has(d.id)).sort((a, b) => P.collate(a.name, b.name)); };
  const myDealer = (id) => { const d = P.get('dealerAccounts', id); return d && P.canSeeDealer(d.id) ? d : null; };
  const isAgent = () => (P.membership() || {}).type === 'AGENT';
  const agreement = () => P.find('agentAgreements', (a) => a.agentUserId === me() && a.status === 'ACTIVE' && a.effectiveFrom <= P.today() && (!a.effectiveTo || a.effectiveTo >= P.today()));
  function sellable() {
    const lines = isAgent() ? (agreement() || { productLineIds: [] }).productLineIds : null;
    return P.where('products', (p) => p.type === 'FINISHED' && p.status === 'ACTIVE' && (!lines || lines.includes(p.productLineId)));
  }
  const stockWarehouse = () => (P.find('warehouses', (w) => w.type === 'FINISHED' && w.storage !== 'COLD') || {}).id;
  const myTasks = () => P.where('salesTasks', (t) => t.assigneeUserId === me() && t.status === 'OPEN').sort((a, b) => P.collate(a.dueDate, b.dueDate));
  const myCommitments = () => P.where('relationshipCommitments', (c) => c.responsibleUserId === me() && OPEN_WORK.includes(c.status)).sort((a, b) => P.collate(a.dueDate, b.dueDate));
  const isLate = (c) => c.status === 'OVERDUE' || c.dueDate < P.today();
  function lastTouchMap() {
    const last = {};
    for (const t of P.all('relationshipTouchpoints')) if (!last[t.dealerAccountId] || t.occurredAt > last[t.dealerAccountId]) last[t.dealerAccountId] = t.occurredAt;
    return last;
  }

  // the same approval reasons the order service applies, recomputed for display only
  function holds(dealer, lines, total) {
    const out = [];
    const pct = Math.max(0, ...lines.map((l) => l.discountPct || 0)), limit = P.setting('discountApprovalPct', 8);
    if (pct > limit) out.push({ type: 'SALES_DISCOUNT', params: { pct, limit } });
    const controlled = lines.filter((l) => product(l.productId).prescription || product(l.productId).restricted);
    if (P.setting('licenseBlock', 'APPROVAL') === 'APPROVAL' && controlled.length && !svc.reg.licenseValid(dealer.id)) out.push({ type: 'LICENSE_EXCEPTION', params: { products: controlled.map((l) => product(l.productId).code).join(', ') } });
    const exposure = svc.fin.exposure(dealer.id), overdue = svc.fin.overdue(dealer.id);
    if (P.setting('creditCheck', true) && (exposure + total > (dealer.creditLimit || 0) || overdue > 0)) out.push({ type: 'CREDIT_OVERRIDE', params: { exposure: money(exposure), total: money(total), limit: money(dealer.creditLimit || 0), overdue: money(overdue) } });
    return out;
  }
  const holdText = (x) => P.t('so.hold.' + x.type, x.params);

  // ---- write handlers shared by the online path and the offline replay -----
  function applyCommand(key, name, id) {
    const def = P.entities[key], c = def.commands.find((x) => x.name === name), row = P.get(def.collection, id);
    if (!row) P.fail('NOT_FOUND');
    if (c.perm) P.requireCan(c.perm);
    const from = row[def.statusField];
    if (c.from && !c.from.includes(from)) P.fail('INVALID_TRANSITION', { from: P.ts(from), cmd: P.tAny(['cmd.' + key + '.' + name, 'cmd.' + name]) });
    if (c.guard) c.guard(row, {});
    if (c.run) c.run(row, {});
    P.setStatus(def.collection, row.id, c.to, name);
    P.audit((key + '.' + name).toUpperCase(), key, row.id, { from, to: c.to, source: 'MOBILE' });
    return row.id;
  }
  function createRow(key, vals, idemKey) {
    const def = P.entities[key];
    P.requireCan(def.perm.create);
    if (vals.dealerAccountId && !P.canSeeDealer(vals.dealerAccountId)) P.fail('NOT_FOUND');
    const row = P.insert(def.collection, Object.assign({}, vals, { status: def.initial, idempotencyKey: idemKey, source: 'MOBILE', statusHistory: [{ status: def.initial, at: P.now(), by: me(), cmd: 'create' }] }));
    P.audit((key + '.create').toUpperCase(), key, row.id, { source: 'MOBILE' });
    if (def.afterCreate) def.afterCreate(row);
    return row.id;
  }
  const byKey = (collection, key) => (P.find(collection, (r) => r.idempotencyKey === key) || {}).id;
  const alreadyIn = (collection, id, statuses) => { const r = P.get(collection, id); return r && statuses.includes(r.status) ? r.id : null; };
  function placeOrder(p, key) {
    const o = svc.sales.createOrder(Object.assign({}, p, { source: 'MOBILE' }), key);
    if (o.status === 'DRAFT') svc.sales.confirm(o.id);
    return o.id;
  }
  const HANDLERS = {
    VISIT: { perm: 'activity.create', ownToast: true, done: (p, key) => byKey('relationshipTouchpoints', key), run: (p, key) => P.dnm.recordTouchpoint(Object.assign({}, p, { source: 'MOBILE', idempotencyKey: key })).id },
    ORDER: { perm: 'sales_order.create', ownToast: true, done: (p, key) => (P.find('salesOrders', (o) => o.idempotencyKey === key && o.status !== 'DRAFT') || {}).id, run: placeOrder },
    TASK_DONE: { perm: 'activity.update_own', done: (p) => alreadyIn('salesTasks', p.id, ['COMPLETED']), run: (p) => applyCommand('salesTask', 'complete', p.id) },
    COMMITMENT_DONE: { perm: 'activity.update_own', done: (p) => alreadyIn('relationshipCommitments', p.id, ['COMPLETED']), run: (p) => applyCommand('commitment', 'complete', p.id) },
    TASK_ADD: { perm: 'activity.create', done: (p, key) => byKey('salesTasks', key), run: (p, key) => createRow('salesTask', Object.assign({ assigneeUserId: me() }, p), key) },
    COMMITMENT_ADD: { perm: 'activity.create', done: (p, key) => byKey('relationshipCommitments', key), run: (p, key) => createRow('commitment', Object.assign({ responsibleUserId: me() }, p), key) },
  };

  // ---- offline queue ------------------------------------------------------
  const myQueue = (status) => P.where(QUEUE, (q) => q.userId === me() && (!status || q.status === status)).sort((a, b) => a.seq - b.seq);
  const graceEnd = () => new Date(Date.now() + P.setting('offlineGraceHours', 72) * 36e5).toISOString();
  function enqueue(type, payload, meta) {
    P.requireCan(HANDLERS[type].perm);
    if (meta.dealerAccountId && !P.canSeeDealer(meta.dealerAccountId)) P.fail('NOT_FOUND');
    const seq = Math.max(0, ...P.all(QUEUE).map((q) => q.seq || 0)) + 1;
    return P.insert(QUEUE, { userId: me(), type, key: meta.key || P.id('idem'), payload, dealerAccountId: meta.dealerAccountId || null, label: meta.label || '', status: 'PENDING', seq, queuedAt: P.now(), authExpiresAt: graceEnd() });
  }
  function wipeQueue(userId, reason) {
    const rows = P.where(QUEUE, (q) => q.userId === userId);
    for (const q of rows) P.remove(QUEUE, q.id);
    if (rows.length) P.audit('OFFLINE_QUEUE_WIPED', 'user', userId, { count: rows.length, reason });
    return rows.length;
  }
  P.on('EmployeeAccessRevoked', (e) => wipeQueue(e.userId, 'ACCESS_REVOKED'));
  const stillMember = (q) => { const m = P.membership(q.userId, q.tenantId); return !!m && m.status === 'ACTIVE'; };
  P.onBoot(() => { P.db[QUEUE] = (P.db[QUEUE] || []).filter(stillMember); });

  function attempt(name, fn) {
    P.trace.start(name);
    try { const result = fn(); P.trace.end(); return { ok: true, result }; } catch (e) {
      P.trace.end(e);
      if (!e.domain) console.error(e);
      return { ok: false, error: { code: e.domain ? e.code : 'UNEXPECTED', params: e.params || null } };
    }
  }
  function checkConflicts(item, hd) {
    if (item.authExpiresAt < P.now() || !P.can(hd.perm)) P.fail('SYNC_AUTH_EXPIRED');
    if (item.dealerAccountId && !P.canSeeDealer(item.dealerAccountId)) P.fail('SYNC_DEALER_REASSIGNED', { dealer: dealerName(item.dealerAccountId) });
  }
  function replay(item) {
    const hd = HANDLERS[item.type];
    const res = attempt('mobile.sync.' + item.type.toLowerCase(), () => {
      const prior = hd.done(item.payload, item.key);
      if (prior) return prior;
      checkConflicts(item, hd);
      return hd.run(item.payload, item.key);
    });
    P.update(QUEUE, item.id, res.ok ? { status: 'SYNCED', resultId: res.result, error: null, syncedAt: P.now() } : { status: 'REJECTED', error: res.error, syncedAt: P.now() });
    return res.ok;
  }
  function sync() {
    const report = { at: P.now(), synced: 0, rejected: 0, discarded: 0, offline: !!P.session.offline, itemIds: [] };
    if (!P.activeMembership()) report.discarded = wipeQueue(me(), 'ACCESS_REVOKED');
    else if (!report.offline) {
      const pending = myQueue('PENDING');
      report.itemIds = pending.map((q) => q.id);
      report.synced = pending.map(replay).filter(Boolean).length;
      report.rejected = pending.length - report.synced;
      if (pending.length) P.audit('OFFLINE_SYNC', 'user', me(), { synced: report.synced, rejected: report.rejected });
    }
    P.vsSet('mob.report:' + me(), report);
    P.store.save();
    return report;
  }
  const lastReport = () => P.vs('mob.report:' + me(), null);
  function syncNow() {
    const r = sync();
    UI.toast(r.itemIds.length ? P.t('mob.reportText', { synced: r.synced, rejected: r.rejected }) : P.t('mob.nothingToSync'), r.rejected ? 'warn' : 'good');
    go('more/sync');
    P.render();
  }

  // one entry point for every write: queued when offline, executed through the services when online
  function write(type, payload, meta) {
    meta = meta || {};
    if (P.session.offline) {
      let item = null;
      const ok = P.cmd('mobile.queue.' + type.toLowerCase(), () => { item = enqueue(type, payload, meta); UI.toast(P.t('mob.queued'), 'warn'); });
      return { ok, queued: true, item };
    }
    const key = meta.key || P.id('idem');
    let result = null, error = null;
    const ok = P.cmd('mobile.' + type.toLowerCase(), () => {
      try { result = HANDLERS[type].run(payload, key); } catch (e) { error = e; throw e; }
      if (!HANDLERS[type].ownToast) UI.toast(P.t('c.saved'));
    });
    return { ok, queued: false, result, key, error: error && error.domain ? { code: error.code, params: error.params || null } : null };
  }
  const errorText = (err) => P.tAny(['err.' + err.code], err.params || undefined);
  const waitingIds = (type) => new Set(myQueue('PENDING').filter((q) => q.type === type).map((q) => q.payload.id));

  P.mobile = { dealers, products: sellable, write, sync, queue: myQueue, wipeQueue, holds, notifications: () => P.where('notifications', (n) => n.userId === me()).map((n) => ({ id: n.id, text: P.t(n.key, n.params), read: n.read, at: n.createdAt })) };

  // ---- small phone building blocks ----------------------------------------
  const card = (...kids) => h('div', { class: 'card' }, kids);
  const linkCard = (href, ...kids) => h('a', { class: 'card', href }, kids);
  const row = (...kids) => h('div', { class: 'card-row' }, kids);
  const title = (text) => h('div', { class: 'card-title' }, text);
  const small = (...text) => h('div', { class: 'muted', style: 'font-size:12px' }, text);
  const big = (label, onclick, kind, disabled) => h('button', { type: 'button', class: 'btn btn-big' + (kind ? ' btn-' + kind : ''), onclick, disabled: !!disabled }, label);
  const block = (heading, body, action) => h('section', { style: 'margin-bottom:16px' }, h('div', { class: 'card-row', style: 'margin-bottom:6px' }, h('h2', { style: 'font-size:14px;margin:0' }, heading), action || null), body);
  const pair = (...kids) => h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px' }, kids);
  const waitingTag = () => UI.badge('WAITING', P.t('mob.waiting'), 'warn');
  function syncBanner() {
    const n = myQueue('PENDING').length;
    if (P.session.offline) return UI.note(n ? P.t('mob.offlineQueued', { n }) : P.t('mob.offlineNote'), 'warn');
    return n ? h('div', { class: 'note note-warn' }, P.t('mob.syncPrompt', { n }), ' ', UI.btn(P.t('mob.syncNow'), syncNow, 'primary')) : null;
  }
  const screen = (def) => UI.page({ title: def.title, subtitle: def.subtitle, back: def.back, actions: def.actions, body: [syncBanner(), def.body] });
  const notFound = (back) => UI.page({ title: P.t('err.NOT_FOUND'), back, body: UI.empty(P.t('c.notFoundHint')) });
  const backTo = (path, key) => ({ href: '#/mobile/' + path, label: P.t(key) });

  // ---- today --------------------------------------------------------------
  function licenseAlert(d) {
    const lic = svc.reg.license(d.id);
    if (!lic || lic.status !== 'VALID' || lic.validTo < P.today()) return { dealer: d, kind: 'bad', text: P.t('mob.alert.licenseExpired') };
    const left = P.daysBetween(P.today(), lic.validTo);
    return left <= 30 ? { dealer: d, kind: 'warn', text: P.t('mob.alert.licenseSoon', { n: left }) } : null;
  }
  function alertsFor(d) {
    if (!['ACTIVE', 'REACTIVATED', 'INACTIVE'].includes(d.status)) return [];
    const overdue = svc.fin.overdue(d.id);
    return [
      canRisk() && ['HIGH', 'CRITICAL'].includes(d.riskLevel) ? { dealer: d, kind: 'bad', text: P.t('mob.alert.risk', { level: P.ts(d.riskLevel) }) } : null,
      licenseAlert(d),
      overdue > 0 ? { dealer: d, kind: 'bad', text: P.t('mob.alert.overdue', { amount: money(overdue) }) } : null,
    ].filter(Boolean);
  }
  const alertCard = (a) => linkCard('#/mobile/dealers/' + a.dealer.id, row(title(a.dealer.name), UI.badge('ALERT', '!', a.kind)), small(a.text));
  const doneButton = (type, r, label, text) => (waitingIds(type).has(r.id) ? waitingTag() : UI.btn(label, () => write(type, { id: r.id }, { dealerAccountId: r.dealerAccountId, label: text }), 'ghost'));
  const taskCard = (t) => card(
    row(title(t.title), t.dueDate < P.today() ? UI.badge('OVERDUE') : null),
    small(t.dealerAccountId ? dealerName(t.dealerAccountId) + ' · ' : '', P.t('mob.due', { date: P.fmt.date(t.dueDate) })),
    h('div', { class: 'actions', style: 'margin-top:8px' }, t.dealerAccountId && P.canSeeDealer(t.dealerAccountId) ? UI.link(P.t('mob.newVisit'), '#/mobile/dealers/' + t.dealerAccountId + '/visit') : null, doneButton('TASK_DONE', t, P.t('mob.complete'), t.title)));
  const commitmentCard = (c) => card(
    row(title(c.description), isLate(c) ? UI.badge('OVERDUE') : UI.badge(c.status)),
    small(dealerName(c.dealerAccountId) + ' · ', P.t('mob.due', { date: P.fmt.date(c.dueDate) })),
    h('div', { class: 'actions', style: 'margin-top:8px' }, doneButton('COMMITMENT_DONE', c, P.t('mob.kept'), c.description)));
  function suggestions(mine) {
    const last = lastTouchMap();
    const days = (d) => (last[d.id] ? P.daysBetween(last[d.id].slice(0, 10), P.today()) : 999);
    return mine.filter((d) => ['ACTIVE', 'REACTIVATED'].includes(d.status) && days(d) > 14).sort((a, b) => days(b) - days(a)).slice(0, 3)
      .map((d) => linkCard('#/mobile/dealers/' + d.id, title(d.name), small(days(d) === 999 ? P.t('mob.neverVisited') : P.t('mob.daysSince', { n: days(d) }))));
  }
  function todayPage() {
    const mine = dealers();
    const plan = myTasks().filter((t) => t.dueDate <= P.today());
    const late = myCommitments().filter(isLate);
    const alerts = mine.flatMap(alertsFor);
    const visits = suggestions(mine);
    return screen({
      title: P.t('mob.hello', { name: P.me().name || '' }), subtitle: P.fmt.date(P.today()) + ' · ' + P.t('mob.portfolio', { n: mine.length }),
      body: [
        UI.stats(UI.stat(P.t('mob.planned'), plan.length, null, 'info'), UI.stat(P.t('mob.lateCommitments'), late.length, null, late.length ? 'bad' : null), UI.stat(P.t('mob.alerts'), alerts.length, null, alerts.length ? 'warn' : null)),
        block(P.t('mob.quick'), [
          pair(big(P.t('mob.newVisit'), () => go('pick/visit'), 'primary'), big(P.t('mob.newOrder'), () => go('pick/order'))),
          pair(big(P.t('mob.newTask'), addTask), big(P.t('mob.sync'), () => go('more/sync')))]),
        block(P.t('mob.plan'), plan.length ? plan.map(taskCard) : UI.empty(P.t('mob.planEmpty'), null, { icon: 'calendar' })),
        visits.length ? block(P.t('mob.suggested'), visits) : null,
        late.length ? block(P.t('mob.lateCommitments'), late.map(commitmentCard)) : null,
        block(P.t('mob.alerts'), alerts.length ? [alerts.slice(0, 8).map(alertCard), alerts.length > 8 ? small(P.t('mob.more', { n: alerts.length - 8 })) : null] : UI.allClear(P.t('mob.noAlerts'))),
      ],
    });
  }

  // ---- dealers ------------------------------------------------------------
  function dealerCards(suffix) {
    const st = P.vs('mob.search', { q: '' });
    const q = P.norm(st.q), last = lastTouchMap();
    const rows = dealers().filter((d) => !q || P.norm([d.name, d.code, d.province, d.district].join(' ')).includes(q));
    const tone = (d) => (canRisk() ? UI.kind(d.riskLevel) : UI.kind(d.status));
    const quick = (d) => {
      const contact = P.can('dealer_contact.read') ? P.find('dealerContacts', (c) => c.dealerAccountId === d.id && c.status === 'ACTIVE' && (c.consent || []).includes('phone')) : null;
      return h('div', { class: 'dc-actions' },
        P.can('activity.create') ? h('a', { class: 'dc-act', href: '#/mobile/dealers/' + d.id + '/visit' }, P.icon('pin'), h('span', null, P.t('mob.newVisit'))) : null,
        P.can('sales_order.create') ? h('a', { class: 'dc-act', href: '#/mobile/dealers/' + d.id + '/order' }, P.icon('cart'), h('span', null, P.t('mob.newOrder'))) : null,
        contact ? h('button', { type: 'button', class: 'dc-act', onclick: () => UI.toast(P.t('mob.callPlaceholder', { name: contact.fullName }), 'warn') }, P.icon('phone'), h('span', null, P.t('mob.call'))) : null);
    };
    const cardOf = (d) => h('div', { class: 'card dealer-card tone-' + tone(d) },
      h('a', { class: 'dc-main', href: '#/mobile/dealers/' + d.id + suffix },
        UI.avatar(d.name, 'avatar-lg'),
        h('div', { class: 'dc-text' },
          row(title(d.name), canRisk() ? UI.badge(d.riskLevel) : UI.badge(d.status)),
          small(d.district + ', ' + d.province + ' · ' + P.ts(d.classification)),
          small(last[d.id] ? P.t('mob.lastContact', { when: P.fmt.rel(last[d.id]) }) : P.t('mob.neverVisited')))),
      suffix ? null : quick(d));
    return [
      h('input', { class: 'inp', type: 'search', style: 'margin-bottom:8px', placeholder: P.t('c.search'), value: st.q, 'data-focus': 'mob.search', oninput: (e) => { st.q = e.target.value; P.keepFocus('mob.search', e.target); P.render(); } }),
      small(P.t('mob.dealerCount', { n: rows.length })),
      h('div', { style: 'margin-top:8px' }, rows.length ? rows.map(cardOf) : UI.empty(P.t('mob.noDealers'))),
    ];
  }
  const dealersPage = () => screen({ title: P.t('mob.tab.dealers'), body: dealerCards('') });
  const pickPage = (p) => (p.mode === 'order'
    ? screen({ title: P.t('mob.newOrder'), subtitle: P.t('mob.pickOrder'), back: backTo('', 'mob.tab.today'), body: dealerCards('/order') })
    : screen({ title: P.t('mob.newVisit'), subtitle: P.t('mob.pickVisit'), back: backTo('', 'mob.tab.today'), body: dealerCards('/visit') }));

  function contactCard(c) {
    const consent = (c.consent || []).includes('phone');
    return card(
      row(title(c.fullName), UI.badge(c.contactType, null, 'neutral')),
      small(mask(c.phone), c.isDecisionMaker ? ' · ' + P.t('mob.decisionMaker') : ''),
      h('div', { class: 'actions', style: 'margin-top:8px' }, consent ? UI.btn(P.t('mob.call'), () => UI.toast(P.t('mob.callPlaceholder', { name: c.fullName }), 'warn')) : small(P.t('mob.noPhoneConsent'))));
  }
  function riskCard(d) {
    const cov = P.dnm.coverage(d.id), con = P.dnm.concentration(d.id);
    const lic = svc.reg.license(d.id);
    const latest = canRisk() && svc.risk ? svc.risk.latest(d.id) : null;
    return card(UI.kv([
      canRisk() ? [P.tf('riskLevel'), UI.badge(d.riskLevel)] : null,
      latest ? [P.t('mob.riskScore'), UI.score(latest.score)] : null,
      [P.t('mob.coverage'), cov.required.map((x) => UI.badge(x, null, cov.missing.includes(x) ? 'bad' : 'good'))],
      [P.t('mob.license'), lic ? [UI.badge(lic.validTo < P.today() ? 'EXPIRED' : lic.status), ' ', P.t('mob.validTo', { date: P.fmt.date(lic.validTo) })] : P.t('mob.licenseNone')],
      [P.t('mob.exposure'), money(svc.fin.exposure(d.id))], [P.t('mob.overdueAmount'), money(svc.fin.overdue(d.id))], [P.t('mob.creditLimit'), money(d.creditLimit || 0)],
    ]),
    small(cov.missing.length ? P.t('mob.coverageMissing', { roles: cov.missing.map(P.ts).join(', ') }) : P.t('mob.coverageFull')),
    con.total ? small(P.t('mob.concentration', { pct: P.fmt.pct(con.share), name: P.userName(con.topUserId) })) : null);
  }
  function overviewTab(d) {
    const contacts = P.can('dealer_contact.read') ? P.where('dealerContacts', (c) => c.dealerAccountId === d.id && c.status === 'ACTIVE') : [];
    const open = P.where('relationshipCommitments', (c) => c.dealerAccountId === d.id && OPEN_WORK.includes(c.status));
    return [
      block(P.t('mob.riskCoverage'), riskCard(d)),
      block(P.t('mob.contacts'), contacts.length ? contacts.map(contactCard) : UI.empty()),
      block(P.t('mob.openCommitments'), open.length ? open.map((c) => (c.responsibleUserId === me() ? commitmentCard(c) : card(title(c.description), small(P.userName(c.responsibleUserId) + ' · ', P.t('mob.due', { date: P.fmt.date(c.dueDate) }))))) : UI.allClear(P.t('mob.noCommitments'))),
    ];
  }
  const seesTouchpoint = (t) => t.visibility !== 'MANAGERS' || P.dataScope() !== 'assigned' || t.performedBy === me();
  function activityTab(d) {
    const waiting = myQueue('PENDING').filter((q) => q.type === 'VISIT' && q.dealerAccountId === d.id);
    const rows = P.where('relationshipTouchpoints', (t) => t.dealerAccountId === d.id && seesTouchpoint(t)).sort((a, b) => (a.occurredAt < b.occurredAt ? 1 : -1)).slice(0, 12);
    return [
      waiting.map((q) => card(row(title(q.payload.subject), waitingTag()), small(P.fmt.datetime(q.queuedAt)))),
      block(P.t('mob.recent'), rows.length ? UI.timeline(rows.map((t) => ({ at: t.occurredAt, title: [UI.badge(t.type, null, 'neutral'), ' ', t.subject], by: P.userName(t.performedBy), body: t.outcome }))) : UI.empty(P.t('mob.noActivity'))),
    ];
  }
  const orderCard = (o) => linkCard('#/mobile/orders/' + o.id, row(title(o.no), UI.badge(o.status)), small(dealerName(o.dealerAccountId) + ' · ' + P.fmt.date(o.orderDate)), row(small(P.t('mob.orderLines', { n: o.lines.length })), h('strong', null, money(o.total))));
  const byNewest = (a, b) => P.collate(b.orderDate + (b.createdAt || ''), a.orderDate + (a.createdAt || ''));
  function purchasesTab(d) {
    const months = svc.rev.monthly(d.id, 6);
    const orders = P.can('sales_order.read') ? P.where('salesOrders', (o) => o.dealerAccountId === d.id).sort(byNewest).slice(0, 8) : [];
    return [
      block(P.t('mob.revenue6'), card(UI.bars(months.map((m) => ({ label: m.month, value: m.revenue })), { fmt: P.fmt.compact }))),
      block(P.t('mob.recentOrders'), orders.length ? orders.map(orderCard) : UI.empty(P.t('mob.noOrders'))),
    ];
  }
  function priceCard(d) {
    return (p) => {
      const r = svc.price.resolve(d.id, p.id);
      return card(row(title(P.L(p.name)), h('strong', null, money(r.price))), small(p.code + ' · ' + (p.pack || '') + ' · ' + P.t('mob.priceList', { name: r.priceListName })), productTags(p));
    };
  }
  const productTags = (p) => h('div', { class: 'actions', style: 'margin-top:4px' },
    svc.reg.valid(p.id) ? null : UI.badge('EXPIRED', P.t('mob.regInvalid')), p.prescription ? UI.badge('RX', P.t('mob.prescription'), 'info') : null, p.restricted ? UI.badge('RESTRICTED', P.t('mob.restricted'), 'warn') : null);
  const pricesTab = (d) => [small(P.t('mob.priceFor', { dealer: d.name })), h('div', { style: 'margin-top:8px' }, sellable().map(priceCard(d)))];
  function dealerPage(p) {
    const d = myDealer(p.id);
    if (!d) return notFound(backTo('dealers', 'mob.tab.dealers'));
    return screen({
      title: [d.name, h('span', { class: 'head-tag' }, UI.badge(d.status))], subtitle: d.code + ' · ' + d.address + ' · ' + P.ts(d.classification), back: backTo('dealers', 'mob.tab.dealers'),
      body: [
        pair(P.can('activity.create') ? big(P.t('mob.newVisit'), () => go('dealers/' + d.id + '/visit'), 'primary') : null, P.can('sales_order.create') ? big(P.t('mob.newOrder'), () => go('dealers/' + d.id + '/order')) : null),
        UI.tabs([
          { key: 'overview', label: P.t('mob.d.overview'), render: () => overviewTab(d) }, { key: 'activity', label: P.t('mob.d.activity'), render: () => activityTab(d) },
          { key: 'purchases', label: P.t('mob.d.purchases'), render: () => purchasesTab(d) }, { key: 'prices', label: P.t('mob.d.prices'), render: () => pricesTab(d) },
        ], 'mob.dealer:' + d.id),
      ],
    });
  }

  // ---- record a visit -----------------------------------------------------
  function simulatedPosition(d) {
    const lat = d.lat + 0.0003, lng = d.lng - 0.0002;
    const north = (lat - d.lat) * 111320, east = (lng - d.lng) * 111320 * Math.cos((d.lat * Math.PI) / 180);
    return { lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5, at: P.now(), distanceM: Math.round(Math.sqrt(north * north + east * east)) };
  }
  function checkInBox(d, state) {
    const box = h('div', { class: 'card' });
    const draw = () => {
      box.textContent = '';
      const pos = state[d.id];
      const kids = d.lat == null ? [small(P.t('mob.gpsUnavailable'))] : [
        pos ? UI.note(P.t('mob.checkedIn', { time: P.fmt.datetime(pos.at), m: pos.distanceM }), 'good') : null,
        small(P.t('mob.gpsNotice')),
        h('div', { style: 'margin-top:8px' }, big(P.t(pos ? 'mob.checkInAgain' : 'mob.checkIn'), () => { state[d.id] = simulatedPosition(d); draw(); }, pos ? 'ghost' : 'primary')),
      ];
      for (const k of kids.filter(Boolean)) box.appendChild(k);
    };
    draw();
    return box;
  }
  function saveVisit(d, v, state) {
    const payload = { dealerAccountId: d.id, type: v.type, channel: v.channel, contactId: v.contactId || null, subject: v.subject, summary: v.summary || null, outcome: v.outcome || null, followUpDate: v.followUpDate || null, commitment: v.commitment || null, commitmentDue: v.commitmentDue || null, occurredAt: P.now(), visibility: 'TEAM', checkIn: state[d.id] || null };
    const res = write('VISIT', payload, { dealerAccountId: d.id, label: d.name + ' — ' + v.subject });
    if (!res.ok) return;
    delete state[d.id];
    if (!res.queued) UI.toast(P.t('mob.visitSaved'));
    P.vsSet('tab:mob.dealer:' + d.id, 'activity');
    go('dealers/' + d.id);
    P.render();
  }
  function visitPage(p) {
    const d = myDealer(p.id);
    if (!d || !P.can('activity.create')) return notFound(backTo('dealers', 'mob.tab.dealers'));
    const state = P.vs('mob.checkin', {});
    const fields = P.dnm.touchpointFields().filter((f) => !['dealerAccountId', 'occurredAt', 'visibility'].includes(f.name));
    const form = UI.form({ inline: true, fields, values: { dealerAccountId: d.id }, submitLabel: P.t('mob.saveVisit'), onSubmit: (v) => saveVisit(d, v, state) });
    return screen({ title: P.t('mob.visitTitle'), subtitle: d.name, back: { href: '#/mobile/dealers/' + d.id, label: d.name }, body: [P.setting('gpsCheckIn', false) ? checkInBox(d, state) : null, card(form.node)] });
  }

  // ---- create an order ----------------------------------------------------
  const newCart = () => ({ key: P.id('idem'), qty: {}, discountPct: 0 });
  const cartOf = (d) => { const all = P.vs('mob.carts', {}); return (all[d.id] = all[d.id] || newCart()); };
  const cartLines = (d, cart) => sellable().filter((p) => cart.qty[p.id] > 0).map((p) => ({ productId: p.id, qty: cart.qty[p.id], price: svc.price.resolve(d.id, p.id).price, discountPct: cart.discountPct || 0, taxPct: P.setting('defaultVatPct', 5) }));
  function setQty(cart, productId, qty) {
    cart.qty[productId] = Math.max(0, Math.round(Number(qty) || 0));
    P.render();
  }
  function pickerCard(d, cart, warehouseId) {
    const hardBlock = P.setting('registrationBlock', 'HARD') === 'HARD';
    return (p) => {
      const price = svc.price.resolve(d.id, p.id), avail = svc.sales.availableFor(p.id, warehouseId), qty = cart.qty[p.id] || 0;
      const blocked = hardBlock && !svc.reg.valid(p.id);
      return card(
        row(title(P.L(p.name)), h('strong', null, money(price.price))),
        small(p.code + ' · ' + (p.pack || '') + ' · ' + price.priceListName),
        row(h('div', { class: 'actions' }, avail > 0 ? UI.badge('STOCK', P.t('mob.avail', { n: P.fmt.num(avail) }), avail >= qty ? 'good' : 'warn') : UI.badge('STOCK', P.t('mob.outOfStock'), 'bad'), productTags(p)),
          blocked ? null : h('div', { class: 'actions' },
            UI.btn('−', () => setQty(cart, p.id, qty - 1), 'ghost'),
            h('input', { class: 'inp num', type: 'number', min: 0, style: 'width:64px', value: qty || '', 'aria-label': P.tf('qty'), onchange: (e) => setQty(cart, p.id, e.target.value) }),
            UI.btn('+', () => setQty(cart, p.id, qty + 1), 'ghost'))));
    };
  }
  function submitOrder(d, cart, lines) {
    const payload = { dealerAccountId: d.id, lines: lines.map((l) => ({ productId: l.productId, qty: l.qty, discountPct: l.discountPct })) };
    const res = write('ORDER', payload, { dealerAccountId: d.id, key: cart.key, label: d.name + ' — ' + money(svc.sales.totals(lines).total) });
    const created = res.queued ? null : P.find('salesOrders', (o) => o.idempotencyKey === cart.key);
    if (!res.ok && !created) return;
    delete P.vs('mob.carts', {})[d.id];
    if (res.queued) { go('orders'); P.render(); return; }
    P.vsSet('mob.orderErr:' + created.id, res.error);
    if (res.ok) UI.toast(P.t(created.status === 'CONFIRMED' ? 'mob.orderConfirmed' : 'mob.orderPending'), created.status === 'CONFIRMED' ? 'good' : 'warn');
    go('orders/' + created.id);
    P.render();
  }
  function orderFormPage(p) {
    const d = myDealer(p.id);
    if (!d || !P.can('sales_order.create')) return notFound(backTo('dealers', 'mob.tab.dealers'));
    const back = { href: '#/mobile/dealers/' + d.id, label: d.name };
    if (isAgent() && !agreement()) return screen({ title: P.t('mob.orderTitle'), subtitle: d.name, back, body: UI.note(P.t('mob.noAgreement'), 'bad') });
    const cart = cartOf(d), lines = cartLines(d, cart), t = svc.sales.totals(lines), pending = lines.length ? holds(d, lines, t.total) : [];
    return screen({
      title: P.t('mob.orderTitle'), subtitle: d.name, back,
      body: [
        isAgent() ? UI.note(P.t('mob.agentScope')) : null,
        sellable().map(pickerCard(d, cart, stockWarehouse())),
        card(h('label', { style: 'display:block;font-size:12px;font-weight:600;margin-bottom:3px' }, P.t('mob.orderDiscount')),
          h('input', { class: 'inp num', type: 'number', min: 0, max: 100, value: cart.discountPct || '', onchange: (e) => { cart.discountPct = Math.min(100, Math.max(0, Number(e.target.value) || 0)); P.render(); } })),
        card(title(P.t('mob.orderLines', { n: lines.length })), small(P.t('so.totals', { subtotal: money(t.subtotal), discount: money(t.discount), tax: money(t.tax), total: money(t.total) })), row(h('span', null, P.t('c.total')), h('strong', { style: 'font-size:18px' }, money(t.total)))),
        pending.length ? UI.note([P.t('mob.willNeedApproval'), h('ul', null, pending.map((x) => h('li', null, holdText(x))))], 'warn') : null,
        big(lines.length ? P.t('mob.submitOrder') : P.t('mob.orderEmpty'), () => submitOrder(d, cart, lines), 'primary', !lines.length),
      ],
    });
  }

  // ---- orders -------------------------------------------------------------
  function pendingReasons(o) {
    const dealer = P.get('dealerAccounts', o.dealerAccountId);
    const live = {};
    for (const x of dealer ? holds(dealer, o.lines, o.total) : []) live[x.type] = x;
    return P.where('approvalRequests', (a) => a.entityId === o.id && a.status === 'PENDING').map((a) => h('li', null, h('strong', null, P.tAny(['apr.type.' + a.type]) + ': '), live[a.type] ? holdText(live[a.type]) : a.note || ''));
  }
  function resubmit(o) {
    let error = null;
    const ok = P.cmd('mobile.order.submit', () => { try { svc.sales.confirm(o.id); } catch (e) { error = e; throw e; } });
    P.vsSet('mob.orderErr:' + o.id, error && error.domain ? { code: error.code, params: error.params || null } : null);
    if (ok) UI.toast(P.t(o.status === 'CONFIRMED' ? 'mob.orderConfirmed' : 'mob.orderPending'), o.status === 'CONFIRMED' ? 'good' : 'warn');
    P.render();
  }
  function orderStatusNotes(o) {
    const err = P.vs('mob.orderErr:' + o.id, null);
    if (o.status === 'DRAFT') return [err ? UI.note(P.t('mob.orderBlocked', { reason: errorText(err) }), 'bad') : UI.note(P.t('mob.draftHint')), P.session.offline ? UI.note(P.t('err.OFFLINE'), 'warn') : big(P.t('mob.resubmit'), () => resubmit(o), 'primary')];
    if (o.status === 'PENDING_APPROVAL') return [UI.note([h('strong', null, P.t('mob.orderPending')), h('div', null, P.t('mob.pendingWhy')), h('ul', null, pendingReasons(o))], 'warn')];
    return o.status === 'CONFIRMED' ? [UI.note(P.t('mob.orderConfirmed'), 'good')] : [];
  }
  const lineCard = (l) => card(row(title(pname(l.productId)), h('strong', null, money(l.qty * l.price * (1 - (l.discountPct || 0) / 100)))), small(P.fmt.num(l.qty) + ' × ' + money(l.price) + (l.discountPct ? ' · −' + l.discountPct + '%' : '')));
  function orderPage(p) {
    const o = P.get('salesOrders', p.id);
    if (!svc.sales.visible(o)) return notFound(backTo('orders', 'mob.tab.orders'));
    const dls = P.where('deliveries', (d) => d.salesOrderId === o.id);
    return screen({
      title: [o.no, h('span', { class: 'head-tag' }, UI.badge(o.status))], subtitle: dealerName(o.dealerAccountId) + ' · ' + P.fmt.date(o.orderDate) + ' · ' + P.t('mob.seller', { name: P.userName(o.salesUserId) }), back: backTo('orders', 'mob.tab.orders'),
      body: [
        orderStatusNotes(o),
        block(P.t('mob.orderLinesTitle'), [o.lines.map(lineCard), card(small(P.t('so.totals', { subtotal: money(o.subtotal), discount: money(o.discount), tax: money(o.tax), total: money(o.total) })), row(h('span', null, P.t('c.total')), h('strong', { style: 'font-size:18px' }, money(o.total))))]),
        block(P.t('mob.deliveries'), dls.length ? dls.map((d) => card(row(title(d.no), UI.badge(d.status)), small(P.fmt.date(d.deliveredAt || d.shippedAt || d.plannedDate)))) : UI.empty(P.t('mob.noDeliveries'))),
      ],
    });
  }
  const queuedCard = (q) => card(row(title(q.label), q.status === 'REJECTED' ? UI.badge('REJECTED', P.t('mob.rejected')) : waitingTag()), small(P.t('mob.q.' + q.type) + ' · ' + P.fmt.datetime(q.queuedAt)), q.error ? small(errorText(q.error)) : null);
  function ordersPage() {
    const ids = P.visibleDealerIds();
    const all = P.where('salesOrders', (o) => ids.has(o.dealerAccountId)).sort(byNewest);
    const flt = P.vs('mob.orderFilter', { status: '' });
    const statuses = [...new Set(all.map((o) => o.status))];
    const rows = flt.status ? all.filter((o) => o.status === flt.status) : all;
    const waiting = myQueue().filter((q) => q.type === 'ORDER' && q.status !== 'SYNCED');
    return screen({
      title: P.t('mob.tab.orders'),
      body: [
        P.can('sales_order.create') ? h('div', { style: 'margin-bottom:10px' }, big(P.t('mob.newOrder'), () => go('pick/order'), 'primary')) : null,
        waiting.map(queuedCard),
        h('select', { class: 'inp', style: 'margin-bottom:10px', 'aria-label': P.tf('status'), onchange: (e) => { flt.status = e.target.value; P.render(); } }, h('option', { value: '' }, P.t('mob.allOrders')), statuses.map((s) => h('option', { value: s, selected: s === flt.status }, P.ts(s)))),
        rows.length ? rows.slice(0, 30).map(orderCard) : UI.empty(P.t('mob.noOrders')),
      ],
    });
  }

  // ---- tasks and commitments ----------------------------------------------
  const dealerField = (required) => ({ name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', label: () => P.t('mob.dealer'), required, filter: (d) => P.canSeeDealer(d.id) });
  const dueField = (days) => ({ name: 'dueDate', type: 'date', label: () => P.t('mob.dueDate'), required: true, default: () => P.days(days) });
  function addTask() {
    UI.formModal({ title: P.t('mob.newTask'), fields: [{ name: 'title', label: () => P.t('mob.taskTitle'), required: true, wide: true }, dealerField(false), dueField(7)],
      onSubmit: (v) => write('TASK_ADD', { title: v.title, dealerAccountId: v.dealerAccountId || null, dueDate: v.dueDate }, { dealerAccountId: v.dealerAccountId, label: v.title }) });
  }
  function addCommitment() {
    UI.formModal({ title: P.t('mob.newCommitment'), fields: [dealerField(true), { name: 'description', type: 'textarea', label: () => P.t('mob.commitmentText'), required: true }, dueField(14)],
      onSubmit: (v) => write('COMMITMENT_ADD', { dealerAccountId: v.dealerAccountId, description: v.description, dueDate: v.dueDate }, { dealerAccountId: v.dealerAccountId, label: v.description }) });
  }
  function tasksPage() {
    const tasks = myTasks(), commitments = myCommitments();
    const adds = myQueue('PENDING').filter((q) => q.type === 'TASK_ADD' || q.type === 'COMMITMENT_ADD');
    const canAdd = P.can('activity.create');
    return screen({
      title: P.t('mob.tab.tasks'),
      body: [
        adds.map(queuedCard),
        block(P.t('mob.tasks'), tasks.length ? tasks.map(taskCard) : UI.empty(P.t('mob.noTasks')), canAdd ? UI.btn('+ ' + P.t('mob.newTask'), addTask) : null),
        block(P.t('mob.commitments'), commitments.length ? commitments.map(commitmentCard) : UI.allClear(P.t('mob.noCommitments')), canAdd ? UI.btn('+ ' + P.t('mob.newCommitment'), addCommitment) : null),
      ],
    });
  }

  // ---- more: language, sync, targets, notifications -----------------------
  function setLanguage(locale) {
    P.me().locale = locale;
    P.audit('LOCALE_CHANGED', 'user', me(), { locale });
    P.store.save();
    UI.toast(P.t('mob.languageSaved', null, locale));
    P.i18n.set(locale);
  }
  const languageCard = () => card(title(P.t('mob.language')), h('div', { class: 'actions', style: 'margin-top:8px' }, P.i18n.locales.map((l) => UI.btn(l === 'vi' ? 'Tiếng Việt' : 'English', () => setLanguage(l), l === P.locale ? 'primary' : ''))));
  function syncCard() {
    const rep = lastReport();
    return card(
      row(title(P.t('mob.sync')), P.session.offline ? UI.badge('OFFLINE', P.t('mob.offline'), 'warn') : UI.badge('ONLINE', P.t('mob.online'), 'good')),
      UI.kv([[P.t('mob.queueDepth'), String(myQueue('PENDING').length)], [P.t('mob.needReview'), String(myQueue('REJECTED').length)], [P.t('mob.lastSync'), rep ? P.fmt.datetime(rep.at) : P.t('mob.never')]]),
      h('div', { class: 'actions', style: 'margin-top:8px' }, UI.btn(P.t('mob.syncNow'), syncNow, 'primary', { disabled: !!P.session.offline }), UI.link(P.t('mob.openSync'), '#/mobile/more/sync')));
  }
  function achieved(month) {
    const mine = new Set(P.where('salesOrders', (o) => o.salesUserId === me()).map((o) => o.id));
    return P.sum(P.where('customerInvoices', (i) => i.status !== 'CANCELLED' && (i.date || '').slice(0, 7) === month && mine.has(i.salesOrderId)), (i) => i.subtotal - (i.discount || 0));
  }
  function targetCard() {
    const month = P.today().slice(0, 7), target = P.find('salesTargets', (t) => t.userId === me() && t.month === month);
    const done = achieved(month), ratio = target && target.targetAmount ? done / target.targetAmount : 0;
    const rows = P.canAny(['commission.read_own', 'commission.read']) ? P.where('commissionCalculations', (c) => c.userId === me()).slice(0, 4) : [];
    const ag = isAgent() ? agreement() : null;
    return card(
      title(P.t('mob.target', { month })), small(P.t('mob.ownOnly')),
      target ? [UI.kv([[P.t('mob.target', { month }), money(target.targetAmount)], [P.t('mob.achieved'), money(done) + ' (' + P.fmt.pct(ratio) + ')']]), UI.score(Math.min(100, Math.round(ratio * 100)))] : small(P.t('mob.noTarget')),
      h('div', { class: 'card-title', style: 'margin-top:10px' }, P.t('mob.commission')),
      ag ? small(P.t('mob.agreementRate', { pct: ag.commissionPct })) : null,
      rows.length ? rows.map((c) => row(h('span', null, c.period), h('span', null, money(c.amount), ' ', UI.badge(c.status)))) : small(P.t('mob.noCommission')));
  }
  function notificationCard() {
    const rows = P.where('notifications', (n) => n.userId === me()).slice(0, 8);
    const markRead = () => { for (const n of P.where('notifications', (x) => x.userId === me())) n.read = true; P.store.save(); P.render(); };
    return card(
      row(title(P.t('mob.notifications')), rows.some((n) => !n.read) ? UI.btn(P.t('mob.markRead'), markRead, 'ghost') : null),
      rows.length ? rows.map((n) => h('div', { style: 'padding:6px 0;border-top:1px solid var(--line)' + (n.read ? '' : ';font-weight:600') }, P.t(n.key, n.params), small(P.fmt.datetime(n.createdAt)))) : small(P.t('mob.noNotifications')));
  }
  function morePage() {
    const m = P.membership() || { roles: [] };
    return screen({
      title: P.t('mob.tab.more'),
      body: [
        card(title(P.me().name || ''), small(m.roles.map((r) => P.tAny(['role.' + r])).join(', ') + ' · ' + (P.tenant().name || ''))),
        languageCard(), syncCard(), P.can('target.read') || P.can('commission.read_own') ? targetCard() : null, notificationCard(),
        big(P.t('mob.signOut'), () => UI.confirm({ title: P.t('mob.signOut'), text: P.t('mob.signOutText'), onYes: () => UI.toast(P.t('mob.signOutPlaceholder'), 'warn') }), 'danger'),
      ],
    });
  }
  function retryItem(q) {
    P.update(QUEUE, q.id, { status: 'PENDING', error: null, authExpiresAt: graceEnd() });
    P.render();
  }
  function discardItem(q) {
    P.remove(QUEUE, q.id);
    P.audit('OFFLINE_ITEM_DISCARDED', 'user', me(), { type: q.type, key: q.key });
    P.render();
  }
  function clearSynced() {
    for (const q of myQueue('SYNCED')) P.remove(QUEUE, q.id);
    P.render();
  }
  const reviewCard = (q) => card(
    row(title(q.label), UI.badge('REJECTED', P.t('mob.rejected'))), small(P.t('mob.q.' + q.type) + ' · ' + P.fmt.datetime(q.queuedAt)),
    q.error ? UI.note(errorText(q.error), 'bad') : null,
    h('div', { class: 'actions' }, UI.btn(P.t('mob.retry'), () => retryItem(q)), UI.btn(P.t('mob.discard'), () => UI.confirm({ text: q.label, danger: true, onYes: () => discardItem(q) }), 'danger')));
  const syncedCard = (q) => card(row(title(q.label), UI.badge('SYNCED', P.t('mob.synced'), 'good')), small(P.t('mob.q.' + q.type) + ' · ' + P.fmt.datetime(q.syncedAt)));
  function syncPage() {
    const pending = myQueue('PENDING'), review = myQueue('REJECTED'), synced = myQueue('SYNCED').reverse().slice(0, 10), rep = lastReport();
    return UI.page({
      title: P.t('mob.sync'), subtitle: P.t('mob.syncSub'), back: backTo('more', 'mob.tab.more'),
      body: [
        P.session.offline ? UI.note(P.t('mob.syncOffline'), 'warn') : null,
        UI.stats(UI.stat(P.t('mob.queueDepth'), pending.length, null, pending.length ? 'warn' : null), UI.stat(P.t('mob.needReview'), review.length, null, review.length ? 'bad' : null)),
        h('div', { style: 'margin-bottom:12px' }, big(P.t('mob.syncNow'), syncNow, 'primary', P.session.offline)),
        rep ? block(P.t('mob.report'), UI.note(P.fmt.datetime(rep.at) + ' — ' + (rep.itemIds.length ? P.t('mob.reportText', { synced: rep.synced, rejected: rep.rejected }) : P.t('mob.nothingToSync')), rep.rejected ? 'warn' : 'good')) : null,
        review.length ? block(P.t('mob.needReview'), review.map(reviewCard)) : null,
        block(P.t('mob.queueDepth'), pending.length ? pending.map(queuedCard) : UI.empty(P.t('mob.queueEmpty'))),
        synced.length ? block(P.t('mob.synced'), synced.map(syncedCard), UI.btn(P.t('mob.clearSynced'), clearSynced, 'ghost')) : null,
      ],
    });
  }

  const PERM = 'dealer.read';
  P.page({ app: 'mobile', path: '', perm: PERM, render: todayPage, nav: { section: 'tab', order: 1, label: 'mob.tab.today' } });
  P.page({ app: 'mobile', path: 'dealers', perm: PERM, render: dealersPage, nav: { section: 'tab', order: 2, label: 'mob.tab.dealers' } });
  P.page({ app: 'mobile', path: 'orders', perm: PERM, render: ordersPage, nav: { section: 'tab', order: 3, label: 'mob.tab.orders' } });
  P.page({ app: 'mobile', path: 'tasks', perm: PERM, render: tasksPage, nav: { section: 'tab', order: 4, label: 'mob.tab.tasks' } });
  P.page({ app: 'mobile', path: 'more', perm: PERM, render: morePage, nav: { section: 'tab', order: 5, label: () => { const n = myQueue('PENDING').length; return P.t('mob.tab.more') + (n ? ' (' + n + ')' : ''); } } });
  P.page({ app: 'mobile', path: 'more/sync', perm: PERM, render: syncPage });
  P.page({ app: 'mobile', path: 'pick/:mode', perm: PERM, render: pickPage });
  P.page({ app: 'mobile', path: 'dealers/:id', perm: PERM, render: dealerPage });
  P.page({ app: 'mobile', path: 'dealers/:id/visit', perm: PERM, render: visitPage });
  P.page({ app: 'mobile', path: 'dealers/:id/order', perm: PERM, render: orderFormPage });
  P.page({ app: 'mobile', path: 'orders/:id', perm: PERM, render: orderPage });
})(window.P);
