(function (P) {
  const UI = P.ui, h = P.h, T = P.t;
  const K = (P.kernel = P.kernel || {});
  const add = (map) => { const fresh = {}; for (const k in map) if (!P.i18n.has(k)) fresh[k] = map[k]; P.i18n.add(fresh); };
  add({
    'nav.ko.health': ['Sức khỏe hệ thống', 'System health'], 'nav.ko.traces': ['Vết xử lý', 'Traces'], 'nav.ko.metrics': ['Chỉ số', 'Metrics'], 'nav.ko.alerts': ['Cảnh báo', 'Alerts'], 'nav.ko.logs': ['Nhật ký hệ thống', 'Logs'],
    'ko.scope': ['Trang này chỉ hiển thị dữ liệu vận hành của {tenant}. Dữ liệu đo lường chỉ chứa định danh ẩn danh, không chứa nội dung kinh doanh.', 'This page shows operational data of {tenant} only. Telemetry carries opaque identifiers, never business content.'],
    'ko.h.sub': ['Tín hiệu vàng tính trực tiếp từ các vết xử lý thật của hệ thống.', 'Golden signals computed live from the real traces of this system.'],
    'ko.h.requests': ['Số yêu cầu', 'Requests'], 'ko.h.errorRate': ['Tỷ lệ lỗi hệ thống', 'Server error rate'], 'ko.h.p50': ['P50', 'P50'], 'ko.h.p95': ['P95', 'P95'], 'ko.h.errors': ['Lỗi', 'Errors'], 'ko.h.rejected': ['Bị từ chối (nghiệp vụ)', 'Rejected (domain)'],
    'ko.h.outboxPending': ['Outbox chờ gửi', 'Outbox pending'], 'ko.h.outboxFailed': ['Outbox thất bại', 'Outbox failed'], 'ko.h.outboxLag': ['Độ trễ outbox', 'Outbox lag'], 'ko.h.i18nMissing': ['Khóa dịch bị thiếu', 'Missing translations'],
    'ko.h.denied': ['Từ chối phân quyền', 'Authorization denials'], 'ko.h.isolation': ['Thử vượt ranh giới doanh nghiệp', 'Tenant-isolation attempts'], 'ko.h.exportDenied': ['Xuất dữ liệu bị từ chối', 'Export denials'], 'ko.h.negativeStock': ['Thử xuất âm kho', 'Negative-stock attempts'],
    'ko.h.signals': ['Tín hiệu vàng theo lệnh', 'Golden signals per command'], 'ko.h.command': ['Lệnh', 'Command'], 'ko.h.slo': ['Mục tiêu mức dịch vụ (SLO)', 'Service level objectives'], 'ko.h.sli': ['Chỉ báo', 'Indicator'], 'ko.h.target': ['Mục tiêu', 'Target'],
    'ko.h.current': ['Hiện tại', 'Current'], 'ko.h.budget': ['Ngân sách lỗi đã dùng', 'Error budget used'], 'ko.h.simulated': ['mô phỏng', 'simulated'], 'ko.h.noData': ['chưa có dữ liệu', 'no data'],
    'ko.h.jobs': ['Tác vụ nền', 'Background jobs'], 'ko.h.job': ['Tác vụ', 'Job'], 'ko.h.interval': ['Chu kỳ', 'Interval'], 'ko.h.lastRun': ['Lần chạy gần nhất', 'Last heartbeat'], 'ko.h.runs': ['Số lần chạy', 'Runs'], 'ko.h.failures': ['Lỗi', 'Failures'],
    'ko.h.minutes': ['{n} phút', '{n} min'], 'ko.h.runNow': ['Chạy ngay', 'Run now'], 'ko.h.pause': ['Tạm dừng', 'Pause'], 'ko.h.resume': ['Tiếp tục', 'Resume'], 'ko.h.failRun': ['Mô phỏng lần chạy lỗi', 'Simulate a failed run'],
    'ko.h.integrations': ['Tình trạng tích hợp', 'Integration health'], 'ko.h.security': ['Tín hiệu bảo mật', 'Security signals'], 'ko.h.probe': ['Thử truy cập dữ liệu doanh nghiệp khác', 'Probe another tenant’s data'],
    'ko.h.probeBlocked': ['Đã chặn: không đọc được dữ liệu của doanh nghiệp khác. Lần thử đã được ghi nhật ký.', 'Blocked: another tenant’s data could not be read. The attempt was audited.'],
    'ko.h.probeLeak': ['RÒ RỈ: đọc được dữ liệu của doanh nghiệp khác!', 'LEAK: another tenant’s data was readable!'], 'ko.h.revocations': ['Thu hồi phiên và quyền', 'Session and access revocations'],
    'ko.slo.AVAILABILITY': ['Độ sẵn sàng API (không lỗi 5xx), theo tháng', 'API availability (non-5xx), monthly'], 'ko.slo.READ_P95': ['Độ trễ đọc P95', 'Read latency P95'], 'ko.slo.WRITE_P95': ['Độ trễ ghi P95', 'Write latency P95'],
    'ko.slo.CRITICAL': ['Lệnh trọng yếu thành công (ghi sổ, xuất xưởng, thu hồi)', 'Critical command success (posting, release, revocation)'], 'ko.slo.OUTBOX_DELAY': ['Độ trễ phát hành outbox P95', 'Outbox publish delay P95'],
    'ko.slo.REVOCATION': ['Thu hồi truy cập lan tới mọi phiên', 'Access-revocation propagation to all sessions'], 'ko.slo.NOTIFICATION': ['Độ trễ gửi thông báo P95', 'Notification dispatch delay P95'], 'ko.slo.JOBS': ['Tác vụ định kỳ hoàn tất đúng hạn', 'Scheduled jobs completed on time'],
    'ko.p.title': ['Toàn nền tảng (chỉ số tổng hợp)', 'Platform-wide view (aggregates only)'], 'ko.p.sub': ['Chỉ có số đếm theo doanh nghiệp. Chi tiết chẩn đoán chỉ mở khi doanh nghiệp cấp quyền hỗ trợ còn hiệu lực.', 'Per-tenant counts only. Diagnostic detail opens only while the tenant has granted support access.'],
    'ko.p.grant': ['Quyền hỗ trợ', 'Support grant'], 'ko.p.none': ['Chưa được cấp', 'Not granted'], 'ko.p.until': ['Đến {at}', 'Until {at}'], 'ko.p.diag': ['Chẩn đoán cho {tenant} (theo quyền hỗ trợ)', 'Diagnostics for {tenant} (under support grant)'],
    'st.OK': ['Bình thường', 'OK'], 'st.ERROR': ['Lỗi', 'Error'], 'st.PAUSED': ['Tạm dừng', 'Paused'], 'st.FIRING': ['Đang báo động', 'Firing'], 'st.SILENCED': ['Đã tắt tiếng', 'Silenced'], 'st.ACKNOWLEDGED': ['Đã tiếp nhận', 'Acknowledged'],
    'st.HEALTHY': ['Hoạt động tốt', 'Healthy'], 'st.DEGRADED': ['Suy giảm', 'Degraded'], 'st.DOWN': ['Gián đoạn', 'Down'], 'st.DISABLED': ['Đã tắt', 'Disabled'],
    'err.SIMULATED_OUTAGE': ['Dịch vụ tạm thời không phản hồi (sự cố mô phỏng). Vui lòng thử lại.', 'The service is temporarily unavailable (simulated incident). Please try again.'],
  });
  P.roles.grant('TENANT_ADMIN', ['observe.manage']);

  const col = (key, label, extra) => Object.assign({ key, label: () => (label ? T(label) : '') }, extra || {});
  const ago = (hours) => new Date(Date.now() - hours * 36e5).toISOString();
  const pre = (text) => h('pre', { style: 'margin:0;padding:10px;background:var(--surface-2);border-radius:4px;font-size:12px;overflow:auto;max-height:520px;white-space:pre-wrap;word-break:break-all' }, text);
  const select = (value, options, onchange, blank) => h('select', { class: 'inp menu', onchange: (e) => { onchange(e.target.value); P.render(); } }, blank ? h('option', { value: '' }, blank) : null, options.map((o) => h('option', { value: o.value, selected: String(o.value) === String(value) }, o.label)));
  const liveInput = (key, value, set, attrs) => h('input', Object.assign({ class: 'inp', value: value || '', 'data-focus': key, oninput: (e) => { set(e.target.value); P.keepFocus(key, e.target); P.render(); } }, attrs || {}));
  const traceHref = (id) => '#/portal/observe/traces/' + id;
  K.oui = { col, pre, select, liveInput, traceHref, add, ago };

  // ---- sample telemetry ------------------------------------------------------
  const hexOf = (n, len) => { let out = '', x = ((n + 1) * 2654435761) % 4294967296; while (out.length < len) { out += x.toString(16).padStart(8, '0'); x = (x * 69069 + 12345) % 4294967296; } return out.slice(0, len); };
  const OPS = [['query.dealers.list', 70], ['query.salesOrder.detail', 95], ['salesOrder.confirm', 190], ['assignment.create', 150], ['journalEntry.post', 270], ['inventoryLot.release', 230], ['touchpoint.record', 120], ['export.dealers', 380], ['offboardingCase.revoke', 160], ['query.inventory.onHand', 115]];
  const USERS = ['u_s1', 'u_s2', 'u_am', 'u_fin', 'u_qa', 'u_wh', 'u_sd', 'u_s3'];
  const FAILS = { 7: 'FORBIDDEN', 19: 'INSUFFICIENT_STOCK' };
  function seedTrace(i, tenantId) {
    const [name, base] = OPS[i % OPS.length];
    const parts = [['http.server ' + name, 6 + (i % 5)], ['db.transaction', i === 25 ? 420 : base * 0.6 + ((i * 7) % 40)]].concat(name.startsWith('query.') ? [] : [['outbox.insert', 1.2], ['worker.consume', 3 + ((i * 3) % 9)]]);
    const spans = parts.map(([n, ms], j) => ({ id: hexOf(i * 10 + j, 16), name: n, ms: Math.round(ms * 10) / 10, attrs: {} }));
    return { id: hexOf(1000 + i + (tenantId === 't2' ? 500 : 0), 32), name, tenantId, userId: tenantId === 't2' ? 'u_owner2' : USERS[i % USERS.length], app: 'portal', locale: i % 4 === 3 ? 'en' : 'vi', startedAt: ago(0.3 + i * 0.7), status: FAILS[i] ? 'ERROR' : 'OK', error: FAILS[i], spans, attrs: {}, durationMs: Math.round(P.sum(spans, 'ms') * 10) / 10 };
  }
  P.store.seed('traces', () => Array.from({ length: 48 }, (_, i) => seedTrace(i, 't1')).concat(Array.from({ length: 9 }, (_, i) => seedTrace(i, 't2'))));
  const JOB = (code, vi, en, intervalMin) => ({ id: 'job_' + code.replace(/\W/g, '_'), code, name: { vi, en }, intervalMin, lastRunAt: ago(intervalMin / 150), lastStatus: 'OK', runs: 380 + (intervalMin % 37), failures: 0, paused: false });
  P.store.seed('backgroundJobs', () => [
    JOB('outbox.relay', 'Phát hành thông điệp outbox', 'Outbox relay', 1), JOB('notification.dispatch', 'Gửi thông báo', 'Notification dispatch', 5), JOB('risk.recalculate', 'Tính lại điểm rủi ro đại lý', 'Dealer risk recalculation', 60),
    JOB('commitment.overdue.scan', 'Quét cam kết quá hạn', 'Overdue commitment scan', 60), JOB('license.expiry.scan', 'Quét giấy phép và số đăng ký sắp hết hạn', 'License and registration expiry scan', 720),
    JOB('lot.expiry.scan', 'Quét lô hết hạn', 'Lot expiry scan', 720), JOB('report.daily', 'Tổng hợp báo cáo ngày', 'Daily report build', 1440), JOB('backup.verify', 'Kiểm tra bản sao lưu', 'Backup verification', 1440),
  ]);
  for (const c of ['observeState', 'alertStates', 'alertEvents']) P.store.seed(c, []);

  // ---- incident simulation state ---------------------------------------------
  const DEFAULT = { failNext: 0, outboxStalled: false, stalledAt: null, clearedAt: null };
  const peek = () => (P.db.observeState || []).find((s) => s.tenantId === P.session.tenantId) || DEFAULT;
  const setState = (patch) => { const cur = P.find('observeState', () => true); return cur ? P.update('observeState', cur.id, patch) : P.insert('observeState', Object.assign({}, DEFAULT, patch)); };
  const coreCmd = P.cmd;
  P.cmd = (name, fn) => coreCmd(name, () => {
    const s = peek();
    if (s.failNext > 0 && !name.startsWith('observe.')) {
      setState({ failNext: s.failNext - 1 });
      P.trace.span('http.client upstream', 5000, { 'app.simulated': true });
      P.fail('SIMULATED_OUTAGE');
    }
    return fn();
  });
  const coreEmit = P.emit;
  P.emit = (type, payload) => { const msg = coreEmit(type, payload); if (peek().outboxStalled && msg.status === 'PUBLISHED') msg.status = 'PENDING'; return msg; };

  // ---- golden signals, SLOs, jobs ---------------------------------------------
  const SERVER = ['UNEXPECTED', 'SIMULATED_OUTAGE'];
  const serverError = (t) => t.status === 'ERROR' && SERVER.includes(t.error);
  const pctl = (values, p) => { const s = values.slice().sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.max(0, Math.ceil(p * s.length) - 1))] : null; };
  const summary = (id, traces) => {
    const ms = traces.map((t) => t.durationMs || 0), server = traces.filter(serverError).length;
    return { id, count: traces.length, errors: server, rejected: traces.filter((t) => t.status === 'ERROR').length - server, errorRate: traces.length ? server / traces.length : 0, p50: pctl(ms, 0.5), p95: pctl(ms, 0.95) };
  };
  const signals = (traces) => { const by = P.groupBy(traces, 'name'); return Object.keys(by).sort().map((name) => summary(name, by[name])); };
  const recentErrorRate = () => {
    const since = peek().clearedAt || '';
    const recent = P.where('traces', (t) => t.startedAt > since).slice(0, 20);
    return recent.length < 3 ? 0 : recent.filter(serverError).length / recent.length;
  };
  function outbox() {
    const s = peek(), msgs = P.all('outboxMessages');
    const pending = msgs.filter((m) => m.status === 'PENDING');
    const oldest = pending.map((m) => m.occurredAt).sort()[0];
    const lagSec = s.outboxStalled ? (Date.now() - new Date(s.stalledAt)) / 1000 : oldest ? (Date.now() - new Date(oldest)) / 1000 : 0;
    return { pending: pending.length, failed: msgs.filter((m) => m.status === 'FAILED').length, dead: msgs.filter((m) => m.status === 'DEAD_LETTER').length, lagSec: Math.round(lagSec), stalled: s.outboxStalled };
  }
  function tick() {
    const now = Date.now(), stalled = peek().outboxStalled;
    for (const j of P.all('backgroundJobs')) {
      const last = new Date(j.lastRunAt).getTime(), slots = Math.floor((now - last) / (j.intervalMin * 6e4));
      if (slots < 1 || j.paused || (stalled && j.code === 'outbox.relay')) continue;
      j.runs += slots;
      j.lastRunAt = new Date(last + slots * j.intervalMin * 6e4).toISOString();
    }
  }
  const jobState = (j) => (j.paused ? 'PAUSED' : (peek().outboxStalled && j.code === 'outbox.relay') || Date.now() - new Date(j.lastRunAt) > 2 * j.intervalMin * 6e4 ? 'OVERDUE' : j.lastStatus === 'FAILED' ? 'FAILED' : 'OK');
  function slos() {
    const traces = P.all('traces'), jobs = P.all('backgroundJobs');
    const reads = traces.filter((t) => t.name.startsWith('query.')), writes = traces.filter((t) => !t.name.startsWith('query.'));
    const critical = traces.filter((t) => /(post|release|revoke)/i.test(t.name));
    const ratio = (list) => (list.length ? 1 - list.filter(serverError).length / list.length : null);
    const runs = P.sum(jobs, 'runs'), late = P.sum(jobs, 'failures') + jobs.filter((j) => jobState(j) === 'OVERDUE').length;
    const rows = [
      { id: 'AVAILABILITY', unit: 'ratio', target: 0.995, value: ratio(traces) }, { id: 'READ_P95', unit: 'ms', target: 300, value: pctl(reads.map((t) => t.durationMs), 0.95) }, { id: 'WRITE_P95', unit: 'ms', target: 500, value: pctl(writes.map((t) => t.durationMs), 0.95) },
      { id: 'CRITICAL', unit: 'ratio', target: 0.999, value: ratio(critical) }, { id: 'OUTBOX_DELAY', unit: 's', target: 60, value: Math.max(1.4, outbox().lagSec) },
      { id: 'REVOCATION', unit: 's', target: 60, value: 4, simulated: true }, { id: 'NOTIFICATION', unit: 's', target: 300, value: 18, simulated: true }, { id: 'JOBS', unit: 'ratio', target: 0.99, value: runs ? 1 - late / runs : null },
    ];
    return rows.map((r) => {
      const burn = r.value == null ? 0 : r.unit === 'ratio' ? (1 - r.value) / (1 - r.target) : r.value / r.target;
      return Object.assign(r, { burn, ok: burn <= 1 });
    });
  }
  function security() {
    const events = P.all('auditEvents'), n = (action) => events.filter((a) => a.action === action).length;
    const hourAgo = ago(1);
    return { denied: n('ACCESS_DENIED'), exportDenied: n('EXPORT_DENIED'), negativeStock: n('NEGATIVE_STOCK_ATTEMPT'), isolation: n('ISOLATION_VIOLATION_ATTEMPT'), revocations: n('ACCESS_REVOKED') + n('SESSIONS_REVOKED'),
      deniedLastHour: events.filter((a) => ['ACCESS_DENIED', 'EXPORT_DENIED', 'ISOLATION_VIOLATION_ATTEMPT'].includes(a.action) && a.occurredAt > hourAgo).length };
  }
  const manage = () => P.can('observe.manage');
  K.obs = {
    state: peek, signals, summary, slos, outbox, tick, jobState, security, recentErrorRate, serverError,
    // asks for a row of another tenant through the normal read path and records the outcome
    probeIsolation() {
      const other = (P.db.dealerAccounts || []).find((d) => d.tenantId !== P.session.tenantId);
      const blocked = !other || !P.get('dealerAccounts', other.id);
      P.audit('ISOLATION_VIOLATION_ATTEMPT', 'dealerAccount', null, { blocked });
      return blocked;
    },
    runJob(id, failed) {
      P.requireCan('observe.manage');
      const j = P.get('backgroundJobs', id) || P.fail('NOT_FOUND');
      P.trace.span('job.run ' + j.code, 40);
      return P.update('backgroundJobs', id, { runs: j.runs + 1, failures: j.failures + (failed ? 1 : 0), lastStatus: failed ? 'FAILED' : 'OK', lastRunAt: P.now() });
    },
    pauseJob(id, paused) { P.requireCan('observe.manage'); return P.update('backgroundJobs', id, { paused, lastRunAt: paused ? (P.get('backgroundJobs', id) || {}).lastRunAt : P.now() }); },
    incident: {
      failNext(n) { P.requireCan('observe.manage'); P.audit('INCIDENT_SIMULATED', 'observe', null, { kind: 'FAIL_COMMANDS', count: n }); return setState({ failNext: n }); },
      stall() { P.requireCan('observe.manage'); P.audit('INCIDENT_SIMULATED', 'observe', null, { kind: 'OUTBOX_STALLED' }); return setState({ outboxStalled: true, stalledAt: P.now() }); },
      resume() {
        P.requireCan('observe.manage');
        for (const m of P.where('outboxMessages', (x) => x.status === 'PENDING')) m.status = 'PUBLISHED';
        return setState({ outboxStalled: false, stalledAt: null });
      },
      clear() { P.requireCan('observe.manage'); return setState({ failNext: 0, clearedAt: P.now() }); },
    },
  };
  P.onBoot(tick);

  // ---- tenant-facing health page ----------------------------------------------
  const ms = (v) => (v == null ? '—' : P.fmt.num(v, 0) + ' ms');
  const sloValue = (r, v) => (v == null ? T('ko.h.noData') : r.unit === 'ratio' ? P.fmt.pct(v, 2) : r.unit === 'ms' ? ms(v) : P.fmt.num(v, 1) + ' s');
  const budget = (r) => { const kind = r.burn > 1 ? 'bad' : r.burn >= 0.6 ? 'warn' : 'good'; return h('div', { style: 'display:flex;align-items:center;gap:8px' }, h('div', { class: 'bar-track', style: 'flex:1;min-width:120px' }, h('div', { class: 'bar-fill bar-' + kind, style: 'width:' + Math.max(1, Math.min(100, r.burn * 100)) + '%' })), h('span', { class: 'bar-val' }, P.fmt.pct(Math.min(r.burn, 9.99), 0))); };
  const signalCols = () => [col('id', 'ko.h.command', { render: (r) => h('code', null, r.id) }), col('count', 'ko.h.requests', { align: 'right' }), col('errors', 'ko.h.errors', { align: 'right' }), col('rejected', 'ko.h.rejected', { align: 'right' }),
    col('errorRate', 'ko.h.errorRate', { align: 'right', render: (r) => P.fmt.pct(r.errorRate, 1) }), col('p50', 'ko.h.p50', { align: 'right', render: (r) => ms(r.p50) }), col('p95', 'ko.h.p95', { align: 'right', render: (r) => ms(r.p95) })];
  const run = (name, fn) => P.cmd('observe.' + name, fn);
  function jobsSection() {
    const actions = (j) => (!manage() ? '' : UI.menu(T('ko.h.runNow') + '…', [
      { label: T('ko.h.runNow'), run: () => run('job.run', () => { K.obs.runJob(j.id, false); }) }, { label: T('ko.h.failRun'), run: () => run('job.run', () => { K.obs.runJob(j.id, true); }) },
      { label: T(j.paused ? 'ko.h.resume' : 'ko.h.pause'), run: () => run('job.pause', () => { K.obs.pauseJob(j.id, !j.paused); }) },
    ]));
    return UI.section(T('ko.h.jobs'), UI.table({ key: 'ko.jobs', search: false, pageSize: 20, rows: P.all('backgroundJobs'), cols: [
      col('code', 'ko.h.job', { render: (j) => [h('code', null, j.code), h('div', { class: 'muted' }, P.L(j.name))] }), col('intervalMin', 'ko.h.interval', { align: 'right', render: (j) => T('ko.h.minutes', { n: j.intervalMin }) }),
      col('lastRunAt', 'ko.h.lastRun', { render: (j) => P.fmt.datetime(j.lastRunAt) }), col('runs', 'ko.h.runs', { align: 'right' }), col('failures', 'ko.h.failures', { align: 'right' }),
      col('state', 'f.status', { render: (j) => UI.badge(jobState(j)) }), col('x', null, { render: actions }),
    ] }));
  }
  function securitySection() {
    const s = security();
    const probe = () => run('isolation.probe', () => { const blocked = K.obs.probeIsolation(); UI.toast(T(blocked ? 'ko.h.probeBlocked' : 'ko.h.probeLeak'), blocked ? 'warn' : 'bad'); });
    return UI.section(T('ko.h.security'), UI.stats(UI.stat(T('ko.h.denied'), s.denied, null, s.denied ? 'warn' : null), UI.stat(T('ko.h.exportDenied'), s.exportDenied, null, s.exportDenied ? 'warn' : null), UI.stat(T('ko.h.negativeStock'), s.negativeStock),
      UI.stat(T('ko.h.isolation'), s.isolation, null, s.isolation ? 'bad' : null), UI.stat(T('ko.h.revocations'), s.revocations)), [UI.btn(T('ko.h.probe'), probe, 'ghost')]);
  }
  function integrationSection() {
    const rows = P.db.integrationConnections ? P.all('integrationConnections') : [];
    const name = (c) => (P.i18n.has('ka.int.t.' + c.type) ? T('ka.int.t.' + c.type) : c.type);
    return UI.section(T('ko.h.integrations'), UI.table({ key: 'ko.int', search: false, pageSize: 20, rows, cols: [
      col('type', 'f.type', { render: name }), col('status', 'f.status', { render: (c) => UI.badge(c.status) }), col('latencyMs', 'ko.h.p50', { align: 'right', render: (c) => ms(c.latencyMs) }),
      col('lastError', 'ko.h.errors', { render: (c) => (c.lastError ? h('code', null, c.lastError) : '') }), col('lastCheckedAt', 'ko.h.lastRun', { render: (c) => P.fmt.datetime(c.lastCheckedAt) }),
    ] }), P.can('integration.read') && rows.length ? [UI.link(T('c.open'), '#/portal/integrations')] : null);
  }
  function healthPage() {
    tick();
    if (K.obs.evaluate) K.obs.evaluate();
    const traces = P.all('traces'), all = summary('all', traces), ob = outbox(), s = security();
    const missing = P.sum(Object.keys(P.i18n.missing), (k) => P.i18n.missing[k]);
    return UI.page({ title: T('nav.ko.health'), subtitle: T('ko.h.sub'), body: [
      UI.note(T('ko.scope', { tenant: P.tenant().name })),
      UI.stats(UI.stat(T('ko.h.requests'), all.count), UI.stat(T('ko.h.errorRate'), P.fmt.pct(all.errorRate, 1), null, all.errorRate > 0.05 ? 'bad' : null), UI.stat(T('ko.h.p50'), ms(all.p50)), UI.stat(T('ko.h.p95'), ms(all.p95), null, all.p95 > 500 ? 'warn' : null),
        UI.stat(T('ko.h.outboxPending'), ob.pending, ob.stalled ? P.ts('OVERDUE') : null, ob.pending ? 'warn' : null), UI.stat(T('ko.h.outboxFailed'), ob.failed + ob.dead, null, ob.failed + ob.dead ? 'bad' : null), UI.stat(T('ko.h.outboxLag'), P.fmt.num(ob.lagSec) + ' s', null, ob.lagSec > 60 ? 'bad' : null),
        UI.stat(T('ko.h.i18nMissing'), missing, null, missing ? 'warn' : null), UI.stat(T('ko.h.denied'), s.denied + s.exportDenied, null, s.deniedLastHour >= 5 ? 'bad' : null), UI.stat(T('ko.h.isolation'), s.isolation, null, s.isolation ? 'bad' : null)),
      UI.section(T('ko.h.slo'), UI.table({ key: 'ko.slo', search: false, pageSize: 20, rows: slos(), cols: [
        col('id', 'ko.h.sli', { render: (r) => [T('ko.slo.' + r.id), r.simulated ? h('span', { class: 'muted' }, '  (' + T('ko.h.simulated') + ')') : null] }),
        col('target', 'ko.h.target', { align: 'right', render: (r) => (r.unit === 'ratio' ? '≥ ' : '≤ ') + sloValue(r, r.target) }), col('value', 'ko.h.current', { align: 'right', render: (r) => h('strong', null, sloValue(r, r.value)) }),
        col('ok', 'f.status', { render: (r) => UI.badge(r.ok ? 'OK' : 'FAILED') }), col('burn', 'ko.h.budget', { render: budget }),
      ] })),
      UI.section(T('ko.h.signals'), UI.table({ key: 'ko.signals', pageSize: 15, rows: signals(traces), cols: signalCols(), onRow: (r) => { Object.assign(P.vs('ko.tr.f', {}), { name: r.id, status: '', minMs: '' }); P.go('#/portal/observe/traces'); } })),
      UI.grid(2, jobsSection(), integrationSection()), securitySection(),
    ] });
  }

  // ---- platform-wide view for the platform administrator only ------------------
  function platformView() {
    const traces = P.groupBy(P.db.traces || [], 'tenantId'), messages = P.groupBy(P.db.outboxMessages || [], 'tenantId');
    const grantOf = (t) => (K.supportActive ? K.supportActive(t.id) : null);
    const rows = (P.db.tenants || []).map((t) => Object.assign(summary(t.id, traces[t.id] || []), { tenant: t, failed: (messages[t.id] || []).filter((m) => m.status === 'FAILED' || m.status === 'DEAD_LETTER').length, grant: grantOf(t) }));
    return h('div', { class: 'page', style: 'padding-top:0' },
      UI.section(T('ko.p.title'), [UI.note(T('ko.p.sub'), 'warn'), UI.table({ key: 'ko.platform', search: false, rows, cols: [
        col('code', 'f.code', { value: (r) => r.tenant.code }), col('count', 'ko.h.requests', { align: 'right' }), col('errorRate', 'ko.h.errorRate', { align: 'right', render: (r) => P.fmt.pct(r.errorRate, 1) }), col('p95', 'ko.h.p95', { align: 'right', render: (r) => ms(r.p95) }),
        col('failed', 'ko.h.outboxFailed', { align: 'right' }), col('grant', 'ko.p.grant', { render: (r) => (r.grant ? UI.badge('ACTIVE', T('ko.p.until', { at: P.fmt.datetime(r.grant.expiresAt) }), 'warn') : UI.badge('NO', T('ko.p.none'), 'neutral')) }),
      ] })]),
      rows.filter((r) => r.grant).map((r) => UI.section(T('ko.p.diag', { tenant: r.tenant.code }), UI.table({ key: 'ko.platform.' + r.id, search: false, pageSize: 20, rows: signals(traces[r.id] || []), cols: signalCols() }))));
  }
  const platformRoute = P.routes.find((r) => r.app === 'portal' && r.parts.join('/') === 'platform');
  if (platformRoute) { const inner = platformRoute.render; platformRoute.render = (p) => h('div', null, inner(p), platformView()); }

  P.page({ path: 'observe', perm: 'observe.read', render: healthPage, nav: { section: 'admin', order: 80, label: 'nav.ko.health' } });
})(window.P);

(function (P) {
  const UI = P.ui, h = P.h, T = P.t, K = P.kernel;
  const { col, pre, select, liveInput, traceHref, add, ago } = K.oui;
  add({
    'ko.tr.sub': ['Mỗi thao tác của người dùng là một vết xử lý, đi xuyên qua cơ sở dữ liệu, outbox và các bộ xử lý nền.', 'Each user action is one trace across the database, the outbox and background consumers.'],
    'ko.tr.name': ['Tên thao tác', 'Operation'], 'ko.tr.user': ['Người dùng (mã ẩn danh)', 'User (opaque ID)'], 'ko.tr.tenant': ['Doanh nghiệp', 'Tenant'], 'ko.tr.locale': ['Ngôn ngữ', 'Locale'], 'ko.tr.duration': ['Thời lượng', 'Duration'],
    'ko.tr.time': ['Bắt đầu', 'Started'], 'ko.tr.anyStatus': ['Mọi trạng thái', 'Any status'], 'ko.tr.namePh': ['Lọc theo tên thao tác', 'Filter by operation name'], 'ko.tr.anyDuration': ['Mọi thời lượng', 'Any duration'], 'ko.tr.slower': ['Chậm hơn {n} ms', 'Slower than {n} ms'],
    'ko.tr.notFound': ['Vết xử lý không còn được lưu hoặc không thuộc doanh nghiệp này.', 'The trace is no longer retained or does not belong to this tenant.'], 'ko.tr.waterfall': ['Thác thời gian của các span', 'Span waterfall'], 'ko.tr.attrs': ['Thuộc tính', 'Attributes'],
    'ko.tr.traceId': ['Mã vết', 'Trace ID'], 'ko.tr.errorCode': ['Mã lỗi', 'Error code'], 'ko.tr.spans': ['Số span', 'Spans'], 'ko.tr.spanId': ['Mã span', 'Span ID'], 'ko.tr.audit': ['Sự kiện kiểm toán cùng mã truy vết', 'Audit events sharing this correlation ID'],
    'ko.tr.events': ['Thông điệp outbox cùng vết', 'Outbox messages in this trace'], 'ko.tr.openAudit': ['Mở trong nhật ký kiểm toán', 'Open in the audit log'], 'ko.tr.noAudit': ['Không có sự kiện kiểm toán nào gắn với vết này', 'No audit event is linked to this trace'],
    'ko.tr.privacy': ['Không có dữ liệu cá nhân hay dữ liệu kinh doanh trong dữ liệu đo lường: thuộc tính span chỉ mang định danh ẩn danh. Tên, số điện thoại, email, giá và ghi chú bị loại trước khi xuất.', 'No personal or business data in telemetry: span attributes carry opaque identifiers only. Names, phone numbers, emails, prices and notes are removed before export.'],
    'ko.tr.redaction': ['Thử bộ lọc che dữ liệu', 'Redaction demo'], 'ko.tr.raw': ['Dữ liệu thô mà mã nguồn cố ghi', 'What the code tried to record'], 'ko.tr.scrubbed': ['Dữ liệu thực sự được xuất', 'What is actually exported'],
    'ko.m.sub': ['Chỉ số nền tảng và chỉ số kinh doanh tính trực tiếp từ dữ liệu. Mã người dùng, đại lý, đơn hàng không bao giờ là nhãn của chỉ số.', 'Platform and business metrics computed live from the data. User, dealer and order identifiers are never metric labels.'],
    'ko.m.platform': ['Chỉ số nền tảng', 'Platform metrics'], 'ko.m.business': ['Chỉ số kinh doanh', 'Business metrics'], 'ko.m.metric': ['Chỉ số', 'Metric'], 'ko.m.value': ['Giá trị', 'Value'], 'ko.m.meaning': ['Ý nghĩa', 'Meaning'], 'ko.m.na': ['phân hệ chưa nạp', 'module not loaded'],
    'ko.b.active_users': ['Người dùng đang hoạt động', 'Active users'], 'ko.b.active_dealers': ['Đại lý đang hoạt động', 'Active dealers'], 'ko.b.dealers_without_primary': ['Đại lý chưa có người phụ trách chính', 'Dealers without a primary'],
    'ko.b.strategic_dealers_without_backup': ['Đại lý chiến lược thiếu người dự phòng', 'Strategic dealers without a backup'], 'ko.b.touchpoints.recorded': ['Tương tác ghi nhận trong 30 ngày', 'Touchpoints recorded in 30 days'], 'ko.b.commitments.overdue': ['Cam kết quá hạn', 'Overdue commitments'],
    'ko.b.dealer_risk_high.count': ['Đại lý rủi ro cao hoặc nghiêm trọng', 'High or critical risk dealers'], 'ko.b.offboarding.cases.open': ['Hồ sơ nghỉ việc đang mở', 'Open offboarding cases'], 'ko.b.handover.open': ['Hồ sơ bàn giao đang mở', 'Open handover cases'],
    'ko.b.sales_orders.created': ['Đơn bán hàng đã tạo', 'Sales orders created'], 'ko.b.sales_orders.confirmed': ['Đơn bán hàng đã xác nhận trở lên', 'Sales orders confirmed or beyond'], 'ko.b.stock.negative_attempts': ['Lần thử xuất âm kho', 'Negative-stock attempts'],
    'ko.b.lots.expiring': ['Lô hết hạn trong 60 ngày', 'Lots expiring within 60 days'], 'ko.b.lots.in_quarantine': ['Lô đang biệt trữ', 'Lots in quarantine'], 'ko.b.production.batches.completed': ['Lô sản xuất đã xuất xưởng', 'Production batches released'],
    'ko.b.deviations.open': ['Sai lệch đang mở', 'Open deviations'], 'ko.b.registrations.expiring': ['Số đăng ký hết hạn trong 60 ngày', 'Registrations expiring within 60 days'], 'ko.b.licenses.expiring': ['Giấy chứng nhận đại lý hết hạn trong 30 ngày', 'Dealer licenses expiring within 30 days'],
    'ko.b.calibrations.overdue': ['Thiết bị quá hạn hiệu chuẩn', 'Calibrations overdue'], 'ko.b.ar.overdue.amount': ['Công nợ phải thu quá hạn', 'Overdue receivables'], 'ko.b.documents.unacknowledged': ['Xác nhận đọc tài liệu còn thiếu', 'Document acknowledgements outstanding'],
    'ko.al.sub': ['Mỗi cảnh báo có người chịu trách nhiệm, mức độ, sổ tay xử lý và trạng thái tính từ dữ liệu thật.', 'Every alert has an owner, a severity, a runbook and a state evaluated from live data.'],
    'ko.al.rules': ['Danh mục quy tắc', 'Rule catalogue'], 'ko.al.history': ['Lịch sử cảnh báo', 'Alert history'], 'ko.al.rule': ['Quy tắc', 'Rule'], 'ko.al.severity': ['Mức độ', 'Severity'], 'ko.al.owner': ['Chịu trách nhiệm', 'Owner'], 'ko.al.runbook': ['Sổ tay xử lý', 'Runbook'],
    'ko.al.value': ['Giá trị hiện tại', 'Current value'], 'ko.al.state': ['Trạng thái', 'State'], 'ko.al.since': ['Từ lúc', 'Since'], 'ko.al.ack': ['Tiếp nhận', 'Acknowledge'], 'ko.al.silence': ['Tắt tiếng', 'Silence'], 'ko.al.hours': ['Số giờ tắt tiếng', 'Silence for (hours)'],
    'ko.al.event': ['Sự kiện', 'Event'], 'ko.al.evaluate': ['Đánh giá lại ngay', 'Evaluate now'], 'ko.al.firingCount': ['{n} cảnh báo đang báo động', '{n} alerts firing'], 'ko.al.allClear': ['Không có cảnh báo nào đang báo động', 'No alert is firing'],
    'ko.al.kind.platform': ['Nền tảng (gọi trực)', 'Platform (pages on-call)'], 'ko.al.kind.business': ['Nghiệp vụ (thông báo trong ứng dụng)', 'Business (in-app notification)'],
    'ko.own.sre': ['Vận hành nền tảng', 'Platform operations'], 'ko.own.security': ['An toàn thông tin', 'Security'], 'ko.own.integration': ['Nhóm tích hợp', 'Integration team'], 'ko.own.sales': ['Điều hành kinh doanh', 'Sales operations'], 'ko.own.quality': ['Chất lượng và đăng ký thuốc', 'Quality and regulatory'],
    'ko.r.SLO_BURN': ['Đốt ngân sách lỗi của SLO độ sẵn sàng', 'Availability SLO error-budget burn'], 'ko.r.HIGH_ERROR_RATE': ['Tỷ lệ lỗi 5xx tăng cao (trên 5% trong 20 yêu cầu gần nhất)', 'Elevated 5xx rate (above 5% of the last 20 requests)'],
    'ko.r.LATENCY': ['Độ trễ ghi P95 vượt 500 ms', 'Write latency P95 above 500 ms'], 'ko.r.DB_SATURATION': ['Cơ sở dữ liệu bão hòa hoặc trễ sao chép', 'Database saturation or replication lag'],
    'ko.r.OUTBOX_BACKLOG': ['Outbox tồn đọng, thất bại hoặc bộ phát hành bị treo', 'Outbox backlog, failures or stalled relay'], 'ko.r.DEAD_LETTER': ['Thư chết tăng', 'Dead-letter growth'], 'ko.r.JOB_MISSED': ['Tác vụ nền lỗi hoặc lỡ lịch', 'Job failures or missed schedules'],
    'ko.r.INTEGRATION_OUTAGE': ['Gián đoạn tích hợp (hóa đơn điện tử, ngân hàng, nhắn tin…)', 'Integration outage (e-invoice, bank, messaging…)'], 'ko.r.CREDENTIAL_EXPIRY': ['Thông tin xác thực quá 1 năm chưa đổi', 'Credential not rotated for over a year'],
    'ko.r.BACKUP_FAILURE': ['Kiểm tra sao lưu thất bại', 'Backup verification failed'], 'ko.r.AUTHZ_SPIKE': ['Tăng đột biến từ chối phân quyền hoặc thử vượt ranh giới doanh nghiệp', 'Spike in authorization denials or tenant-isolation attempts'],
    'ko.r.TELEMETRY_DOWN': ['Đường ống đo lường ngừng hoạt động', 'Telemetry pipeline down'], 'ko.r.NO_PRIMARY': ['Đại lý chiến lược hoặc rủi ro nghiêm trọng không có người phụ trách chính', 'Strategic or critical dealer without a primary'],
    'ko.r.REG_EXPIRING': ['Số đăng ký lưu hành sắp hết hạn', 'Product registrations expiring'], 'ko.r.LOT_EXPIRY': ['Lô hàng cận hạn dùng', 'Lots near expiry'], 'ko.r.HANDOVER_OVERDUE': ['Bàn giao quá 30 ngày chưa hoàn tất', 'Handover open for more than 30 days'],
    'ko.r.CALIBRATION': ['Thiết bị quá hạn hiệu chuẩn', 'Calibration overdue'],
    'ko.ev.FIRED': ['Bắt đầu báo động', 'Fired'], 'ko.ev.RESOLVED': ['Đã tự phục hồi', 'Resolved'], 'ko.ev.ACKNOWLEDGED': ['Đã tiếp nhận', 'Acknowledged'], 'ko.ev.SILENCED': ['Đã tắt tiếng', 'Silenced'],
    'ko.inc.title': ['Mô phỏng sự cố', 'Simulate an incident'], 'ko.inc.sub': ['Dùng để thấy cảnh báo bật lên rồi tự phục hồi. Mọi thao tác mô phỏng đều được ghi nhật ký.', 'Use these to watch an alert fire and then recover. Every simulation is audited.'],
    'ko.inc.fail': ['Làm lỗi {n} lệnh kế tiếp', 'Fail the next {n} commands'], 'ko.inc.stall': ['Treo bộ phát hành outbox', 'Stall the outbox relay'], 'ko.inc.resume': ['Cho bộ phát hành chạy lại', 'Resume the relay'], 'ko.inc.probe': ['Chạy {n} lệnh thăm dò', 'Run {n} probe commands'],
    'ko.inc.clear': ['Kết thúc sự cố', 'End the incident'], 'ko.inc.state': ['Còn {n} lệnh sẽ lỗi · bộ phát hành: {relay}', '{n} commands still set to fail · relay: {relay}'], 'ko.inc.relayOk': ['đang chạy', 'running'], 'ko.inc.relayStalled': ['đang treo', 'stalled'],
    'ntf.alertFired': ['Cảnh báo vận hành: {alert}', 'Operational alert: {alert}'],
    'ko.log.sub': ['Nhật ký có cấu trúc suy ra từ vết xử lý và sự kiện kiểm toán. Mỗi dòng mang trace_id; thông điệp bằng tiếng Anh dành cho người vận hành và không được dịch; giá trị nhạy cảm đã được che.', 'Structured logs derived from traces and audit events. Every line carries a trace_id; messages are in English for operators and are not localized; sensitive values are masked.'],
    'ko.log.anyLevel': ['Mọi mức', 'Any level'], 'ko.log.filter': ['Lọc theo nội dung hoặc trace_id', 'Filter by text or trace_id'], 'ko.log.lines': ['{n} dòng', '{n} lines'],
  });

  // ---- redaction ---------------------------------------------------------------
  const SENSITIVE = /(name|phone|email|address|price|total|amount|note|reason|formula|token|secret|password|credential)/i;
  const scrub = (text) => String(text).replace(/([\w.]*(?:name|phone|email|address|price|total|amount|note|formula|token|secret|password)[\w.]*)=("[^"]*"|\S+)/gi, '$1=[REDACTED]').replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[EMAIL]').replace(/\b0\d{9,10}\b/g, '[PHONE]');
  const redact = (obj) => Object.fromEntries(Object.keys(obj || {}).map((k) => [k, SENSITIVE.test(k) ? '[REDACTED]' : typeof obj[k] === 'string' ? scrub(obj[k]) : obj[k]]));
  K.obs.scrub = scrub; K.obs.redact = redact;

  // ---- trace explorer ------------------------------------------------------------
  const ms = (v) => (v == null ? '—' : P.fmt.num(v, 1) + ' ms');
  const statusTag = (t) => [UI.badge(t.status), t.error ? [' ', h('code', null, t.error)] : null];
  function tracesPage() {
    const f = Object.assign(P.vs('ko.tr.f', {}), {});
    for (const k of ['name', 'status', 'minMs']) f[k] = f[k] || '';
    const rows = P.where('traces', (t) => (!f.status || t.status === f.status) && (!f.name || P.norm(t.name).includes(P.norm(f.name))) && (!f.minMs || t.durationMs >= Number(f.minMs)));
    const bar = h('div', { class: 'actions', style: 'margin-bottom:10px' },
      select(f.status, ['OK', 'ERROR'].map((s) => ({ value: s, label: P.ts(s) })), (v) => { f.status = v; }, T('ko.tr.anyStatus')),
      select(f.minMs, [100, 200, 500].map((n) => ({ value: n, label: T('ko.tr.slower', { n }) })), (v) => { f.minMs = v; }, T('ko.tr.anyDuration')),
      liveInput('ko.tr.name', f.name, (v) => { f.name = v; }, { placeholder: T('ko.tr.namePh'), style: 'max-width:260px' }));
    return UI.page({ title: T('nav.ko.traces'), subtitle: T('ko.tr.sub'), body: [UI.note(T('ko.scope', { tenant: P.tenant().name })), bar, UI.section(null, UI.table({ key: 'ko.traces', search: false, pageSize: 15, rows, onRow: (t) => P.go(traceHref(t.id)), cols: [
      col('startedAt', 'ko.tr.time', { render: (t) => P.fmt.datetime(t.startedAt) }), col('name', 'ko.tr.name', { render: (t) => UI.link(t.name, traceHref(t.id)) }), col('userId', 'ko.tr.user', { render: (t) => h('code', null, t.userId || '—') }),
      col('tenantId', 'ko.tr.tenant', { render: (t) => h('code', null, t.tenantId) }), col('locale', 'ko.tr.locale'), col('durationMs', 'ko.tr.duration', { align: 'right', render: (t) => ms(t.durationMs) }), col('status', 'f.status', { render: statusTag }),
    ] }))] });
  }
  function waterfall(tr) {
    const total = Math.max(1, P.sum(tr.spans, 'ms'));
    let offset = 0;
    return h('div', { class: 'wf' }, tr.spans.map((s, i) => {
      const last = i === tr.spans.length - 1 && tr.status === 'ERROR';
      const row = h('div', { class: 'wf-row' }, h('div', null, s.name), h('div', null, h('div', { class: 'wf-bar', style: 'margin-left:' + (offset / total) * 100 + '%;width:' + (s.ms / total) * 100 + '%' + (last ? ';background:var(--red)' : '') })), h('div', { class: 'r' }, ms(s.ms)));
      offset += s.ms;
      return row;
    }));
  }
  function redactionDemo() {
    const st = P.vs('ko.redact', { text: 'dealer.name="Thú Y Hòa Bình" contact.phone=0912345678 contact.email=loi@hoabinhvet.example order.total=171300000 app.dealer.id=d1 app.locale=vi' });
    return UI.section(T('ko.tr.redaction'), [UI.note(T('ko.tr.privacy'), 'warn'), h('div', { class: 'field' }, h('label', null, T('ko.tr.raw')), liveInput('ko.redact', st.text, (v) => { st.text = v; })), h('div', { class: 'field', style: 'margin-top:8px' }, h('label', null, T('ko.tr.scrubbed')), pre(scrub(st.text)))]);
  }
  function tracePage(p) {
    const tr = P.find('traces', (t) => t.id === p.id);
    const back = { href: '#/portal/observe/traces', label: T('nav.ko.traces') };
    if (!tr) return UI.page({ back, title: T('err.NOT_FOUND'), body: UI.empty(T('ko.tr.notFound')) });
    const audits = P.where('auditEvents', (a) => a.correlationId === tr.id), events = P.where('outboxMessages', (m) => m.correlationId === tr.id);
    const openAudit = () => { Object.assign(P.vs('ka.aud.f', { actor: '', action: '', entityType: '', from: '', corr: '' }), { actor: '', action: '', entityType: '', from: '', corr: tr.id }); P.go('#/portal/audit'); };
    return UI.page({ back, title: [tr.name, h('span', { class: 'head-tag' }, UI.badge(tr.status))], subtitle: tr.id, body: [
      UI.section(T('ko.tr.attrs'), UI.kv([[T('ko.tr.traceId'), h('code', null, tr.id)], [T('ko.tr.time'), P.fmt.datetime(tr.startedAt)], [T('ko.tr.duration'), ms(tr.durationMs)], [T('ko.tr.errorCode'), tr.error ? h('code', null, tr.error) : null],
        ['app.tenant.id', h('code', null, tr.tenantId)], ['app.user.id', h('code', null, tr.userId || '—')], ['app.locale', tr.locale], ['app.module', tr.name.split('.')[0]], [T('ko.tr.spans'), tr.spans.length]])),
      UI.section(T('ko.tr.waterfall'), waterfall(tr)),
      UI.section(T('ko.tr.spans'), UI.table({ key: 'ko.spans.' + tr.id, search: false, pageSize: 40, rows: tr.spans, cols: [col('id', 'ko.tr.spanId', { render: (s) => h('code', null, s.id) }), col('name', 'ko.tr.name'), col('ms', 'ko.tr.duration', { align: 'right', render: (s) => ms(s.ms) }), col('attrs', 'ko.tr.attrs', { render: (s) => h('code', null, JSON.stringify(redact(s.attrs))) })] })),
      UI.grid(2,
        UI.section(T('ko.tr.audit'), audits.length ? UI.table({ key: 'ko.tr.aud.' + tr.id, search: false, rows: audits, cols: [col('occurredAt', 'ko.tr.time', { render: (a) => P.fmt.datetime(a.occurredAt) }), col('action', 'ko.al.event', { render: (a) => h('code', null, a.action) }), col('entityType', 'f.type')] }) : UI.empty(T('ko.tr.noAudit')), audits.length && P.can('audit.read') ? [UI.btn(T('ko.tr.openAudit'), openAudit, 'ghost')] : null),
        UI.section(T('ko.tr.events'), UI.table({ key: 'ko.tr.evt.' + tr.id, search: false, rows: events, cols: [col('eventType', 'ko.al.event', { render: (m) => h('code', null, m.eventType) }), col('status', 'f.status', { render: (m) => UI.badge(m.status) })] }))),
      redactionDemo(),
    ] });
  }

  // ---- metrics -------------------------------------------------------------------
  const n = (c, fn) => (P.db[c] ? P.where(c, fn || (() => true)).length : null);
  const audits = (action) => P.where('auditEvents', (a) => a.action === action).length;
  const within = (date, days) => !!date && P.daysBetween(P.today(), date) <= days;
  const openCase = (c) => !['COMPLETED', 'CANCELLED', 'EXCEPTION_APPROVED', 'CLOSED'].includes(c.status);
  const backupMissing = (d) => d.classification === 'STRATEGIC' && !P.svc.dealer.activeAssignments(d.id).some((a) => a.role === 'BACKUP');
  const activeDealer = (d) => d.status === 'ACTIVE';
  const ackGap = () => (K.i18n && P.db.documentAcks ? P.where('controlledDocuments', (d) => d.status === 'EFFECTIVE').length : null);
  const platformMetrics = () => {
    const all = K.obs.summary('all', P.all('traces')), ob = K.obs.outbox(), sec = K.obs.security(), jobs = P.all('backgroundJobs'), batches = P.db.importBatches ? P.all('importBatches') : [];
    return [
      ['http.server.request.count', all.count], ['http.server.request.errors', all.errors], ['http.server.request.duration.p50', ms(all.p50)], ['http.server.request.duration.p95', ms(all.p95)],
      ['outbox.pending.count', ob.pending], ['outbox.oldest.age', ob.lagSec + ' s'], ['outbox.publish.failures', ob.failed], ['dead_letter.count', ob.dead],
      ['job.failures', P.sum(jobs, 'failures')], ['job.lag', jobs.filter((j) => K.obs.jobState(j) === 'OVERDUE').length], ['integration.failures', n('integrationConnections', (c) => c.status === 'DOWN')], ['webhook.delivery.failures', n('webhookDeliveries', (d) => d.status === 'FAILED')],
      ['auth.session.revocations', sec.revocations], ['authz.denied.count', sec.denied + sec.exportDenied], ['tenant_isolation.violation_attempts', sec.isolation], ['i18n.missing_translation.count', P.sum(Object.keys(P.i18n.missing), (k) => P.i18n.missing[k])],
      ['import.rows.processed', P.sum(batches, (b) => (b.summary || {}).created)], ['import.rows.failed', P.sum(batches, (b) => (b.summary || {}).errors)], ['export.requests', n('dataExports')],
    ].map(([id, value]) => ({ id, value }));
  };
  const businessMetrics = () => [
    ['active_users', P.usersInTenant().filter((u) => P.membership(u.id).status === 'ACTIVE').length], ['active_dealers', n('dealerAccounts', activeDealer)],
    ['dealers_without_primary', n('dealerAccounts', (d) => activeDealer(d) && !P.svc.dealer.primary(d.id))], ['strategic_dealers_without_backup', n('dealerAccounts', (d) => activeDealer(d) && backupMissing(d))],
    ['touchpoints.recorded', n('relationshipTouchpoints', (t) => t.occurredAt > ago(720))], ['commitments.overdue', n('relationshipCommitments', (c) => c.status === 'OVERDUE' || (['OPEN', 'IN_PROGRESS'].includes(c.status) && c.dueDate < P.today()))],
    ['dealer_risk_high.count', n('dealerAccounts', (d) => ['HIGH', 'CRITICAL'].includes(d.riskLevel))], ['offboarding.cases.open', n('offboardingCases', openCase)], ['handover.open', n('handoverCases', openCase)],
    ['sales_orders.created', n('salesOrders')], ['sales_orders.confirmed', n('salesOrders', (o) => !['DRAFT', 'CANCELLED', 'PENDING_APPROVAL'].includes(o.status))], ['stock.negative_attempts', audits('NEGATIVE_STOCK_ATTEMPT')],
    ['lots.expiring', n('inventoryLots', (l) => l.qty > 0 && l.status === 'RELEASED' && within(l.expiryDate, 60))], ['lots.in_quarantine', n('inventoryLots', (l) => l.status === 'QUARANTINE')],
    ['production.batches.completed', n('productionBatches', (b) => b.status === 'RELEASED')], ['deviations.open', n('deviations', openCase)], ['registrations.expiring', n('productRegistrations', (r) => within(r.validTo, 60))],
    ['licenses.expiring', n('dealerLicenses', (l) => within(l.validTo, 30))], ['calibrations.overdue', n('equipment', (e) => !!e.calibrationDueDate && e.calibrationDueDate < P.today())],
    ['ar.overdue.amount', P.db.customerInvoices ? P.fmt.money(P.svc.fin.overdue()) : null], ['documents.unacknowledged', ackGap()],
  ].map(([id, value]) => ({ id, value }));
  const metricValue = (r) => (r.value == null ? h('span', { class: 'muted' }, '— ' + T('ko.m.na')) : h('strong', null, typeof r.value === 'number' ? P.fmt.num(r.value) : r.value));
  const metricsPage = () => UI.page({ title: T('nav.ko.metrics'), subtitle: T('ko.m.sub'), body: [UI.note(T('ko.scope', { tenant: P.tenant().name })), UI.grid(2,
    UI.section(T('ko.m.platform'), UI.table({ key: 'ko.m.p', search: false, pageSize: 40, rows: platformMetrics(), cols: [col('id', 'ko.m.metric', { render: (r) => h('code', null, r.id) }), col('value', 'ko.m.value', { align: 'right', render: metricValue })] })),
    UI.section(T('ko.m.business'), UI.table({ key: 'ko.m.b', search: false, pageSize: 40, rows: businessMetrics(), cols: [col('label', 'ko.m.meaning', { render: (r) => [T('ko.b.' + r.id), h('div', null, h('code', { class: 'muted' }, r.id))] }), col('value', 'ko.m.value', { align: 'right', render: metricValue })] })))] });

  // ---- alerts ----------------------------------------------------------------------
  const slo = (id) => K.obs.slos().find((s) => s.id === id);
  const count = (list) => ({ firing: list.length > 0, value: list.length });
  const rows = (c, fn) => (P.db[c] ? P.where(c, fn) : []);
  const R = (code, severity, owner, kind, check) => ({ id: code, code, severity, owner, kind, runbook: 'RB-' + (kind === 'platform' ? 'OPS' : 'BIZ') + '-' + String(code.length * 7 + code.charCodeAt(0)).padStart(3, '0'), check });
  const RULES = [
    R('SLO_BURN', 'CRITICAL', 'sre', 'platform', () => { const s = slo('AVAILABILITY'); return { firing: s.burn > 1, value: Math.round(s.burn * 100), unit: '%' }; }),
    R('HIGH_ERROR_RATE', 'CRITICAL', 'sre', 'platform', () => { const r = K.obs.recentErrorRate(); return { firing: r > 0.05, value: Math.round(r * 100), unit: '%' }; }),
    R('LATENCY', 'HIGH', 'sre', 'platform', () => { const s = slo('WRITE_P95'); return { firing: s.burn > 1, value: Math.round(s.value || 0), unit: ' ms' }; }),
    R('DB_SATURATION', 'HIGH', 'sre', 'platform', () => ({ firing: false, value: 31, unit: '%' })),
    R('OUTBOX_BACKLOG', 'HIGH', 'sre', 'platform', () => { const o = K.obs.outbox(); return { firing: o.stalled || o.failed > 0 || o.lagSec > 60, value: o.pending + o.failed }; }),
    R('DEAD_LETTER', 'MEDIUM', 'integration', 'platform', () => ({ firing: K.obs.outbox().dead > 0, value: K.obs.outbox().dead })),
    R('JOB_MISSED', 'HIGH', 'sre', 'platform', () => count(P.all('backgroundJobs').filter((j) => ['OVERDUE', 'FAILED'].includes(K.obs.jobState(j)) && j.code !== 'backup.verify'))),
    R('INTEGRATION_OUTAGE', 'HIGH', 'integration', 'platform', () => count(rows('integrationConnections', (c) => c.status === 'DOWN'))),
    R('CREDENTIAL_EXPIRY', 'MEDIUM', 'security', 'platform', () => count(rows('integrationConnections', (c) => c.enabled && c.rotatedAt < ago(24 * 365)))),
    R('BACKUP_FAILURE', 'CRITICAL', 'sre', 'platform', () => count(P.all('backgroundJobs').filter((j) => j.code === 'backup.verify' && K.obs.jobState(j) !== 'OK'))),
    R('AUTHZ_SPIKE', 'HIGH', 'security', 'platform', () => { const v = K.obs.security().deniedLastHour; return { firing: v >= 5, value: v }; }),
    R('TELEMETRY_DOWN', 'MEDIUM', 'sre', 'platform', () => ({ firing: false, value: 0 })),
    R('NO_PRIMARY', 'HIGH', 'sales', 'business', () => count(rows('dealerAccounts', (d) => activeDealer(d) && (d.classification === 'STRATEGIC' || d.riskLevel === 'CRITICAL') && !P.svc.dealer.primary(d.id)))),
    R('HANDOVER_OVERDUE', 'MEDIUM', 'sales', 'business', () => count(rows('handoverCases', (c) => openCase(c) && c.createdAt < ago(720)))),
    R('REG_EXPIRING', 'MEDIUM', 'quality', 'business', () => count(rows('productRegistrations', (r) => r.status === 'ACTIVE' && within(r.validTo, 60)))),
    R('LOT_EXPIRY', 'MEDIUM', 'quality', 'business', () => count(rows('inventoryLots', (l) => l.qty > 0 && l.status === 'RELEASED' && within(l.expiryDate, 60)))),
    R('CALIBRATION', 'MEDIUM', 'quality', 'business', () => count(rows('equipment', (e) => !!e.calibrationDueDate && e.calibrationDueDate < P.today()))),
  ];
  const stateOf = (code) => P.find('alertStates', (s) => s.ruleCode === code);
  const record = (rule, type, extra) => P.insert('alertEvents', Object.assign({ ruleCode: rule.code, type, at: P.now(), by: type === 'FIRED' || type === 'RESOLVED' ? 'system' : P.session.userId }, extra || {}));
  const putState = (code, patch) => { const cur = stateOf(code); return cur ? P.update('alertStates', cur.id, patch) : P.insert('alertStates', Object.assign({ ruleCode: code, state: 'OK' }, patch)); };
  function transition(rule) {
    const res = rule.check(), cur = stateOf(rule.code);
    if (res.firing && (!cur || cur.state !== 'FIRING')) {
      putState(rule.code, { state: 'FIRING', since: P.now(), ackBy: null, ackAt: null, ackReason: null });
      record(rule, 'FIRED', { value: res.value });
      if (rule.kind === 'business') P.notify({ role: 'TENANT_ADMIN', key: 'ntf.alertFired', params: { alert: rule.code }, link: '#/portal/observe/alerts' });
    } else if (!res.firing && cur && cur.state === 'FIRING') {
      putState(rule.code, { state: 'OK', since: P.now() });
      record(rule, 'RESOLVED', { value: res.value });
    }
    const now = stateOf(rule.code) || { state: 'OK' };
    const silenced = !!now.silencedUntil && now.silencedUntil > P.now();
    return Object.assign({}, rule, res, { since: now.since, ackBy: now.ackBy, display: !res.firing ? 'OK' : silenced ? 'SILENCED' : now.ackAt ? 'ACKNOWLEDGED' : 'FIRING' });
  }
  K.obs.rules = RULES;
  K.obs.evaluate = () => RULES.map(transition);
  K.obs.ack = (code, reason) => {
    P.requireCan('observe.manage');
    const cur = stateOf(code);
    if (!cur || cur.state !== 'FIRING') P.fail('INVALID_TRANSITION', { from: P.ts('OK'), cmd: T('ko.al.ack') });
    P.update('alertStates', cur.id, { ackBy: P.session.userId, ackAt: P.now(), ackReason: reason });
    record({ code }, 'ACKNOWLEDGED', { reason });
    P.audit('ALERT_ACKNOWLEDGED', 'alertRule', code, { reason });
  };
  K.obs.silence = (code, hours, reason) => {
    P.requireCan('observe.manage');
    putState(code, { silencedUntil: new Date(Date.now() + (Number(hours) || 1) * 36e5).toISOString(), silenceReason: reason });
    record({ code }, 'SILENCED', { reason, value: Number(hours) || 1 });
    P.audit('ALERT_SILENCED', 'alertRule', code, { hours: Number(hours) || 1, reason });
  };
  K.obs.probe = (times) => { for (let i = 0; i < times; i++) P.cmd('synthetic.probe', () => { P.trace.span('db.query SELECT 1', 4); P.emit('SyntheticProbeCompleted', { sequence: i }); }); };

  const KIND = { OK: 'good', FIRING: 'bad', ACKNOWLEDGED: 'warn', SILENCED: 'neutral' };
  const can = () => P.can('observe.manage');
  const run = (name, fn) => P.cmd('observe.' + name, fn);
  function incidentSection() {
    const s = K.obs.state(), inc = K.obs.incident;
    return UI.section(T('ko.inc.title'), [UI.note(T('ko.inc.sub'), 'warn'), h('p', null, T('ko.inc.state', { n: s.failNext, relay: T(s.outboxStalled ? 'ko.inc.relayStalled' : 'ko.inc.relayOk') })),
      h('div', { class: 'actions' }, UI.btn(T('ko.inc.fail', { n: 3 }), () => run('incident.fail', () => { inc.failNext(3); }), 'danger'),
        s.outboxStalled ? UI.btn(T('ko.inc.resume'), () => run('incident.resume', () => { inc.resume(); })) : UI.btn(T('ko.inc.stall'), () => run('incident.stall', () => { inc.stall(); }), 'danger'),
        UI.btn(T('ko.inc.probe', { n: 5 }), () => K.obs.probe(5), 'primary'), UI.btn(T('ko.inc.clear'), () => run('incident.clear', () => { inc.clear(); if (K.obs.state().outboxStalled) inc.resume(); }), 'ghost'))]);
  }
  function alertsPage() {
    K.obs.tick();
    const list = K.obs.evaluate(), firing = list.filter((a) => a.firing);
    const ack = (a) => UI.confirm({ title: T('ko.al.ack'), text: T('ko.r.' + a.code), reason: true, onYes: (reason) => run('alert.ack', () => { K.obs.ack(a.code, reason); UI.toast(T('c.saved')); }) });
    const silence = (a) => UI.formModal({ title: T('ko.al.silence'), intro: T('ko.r.' + a.code), fields: [{ name: 'hours', label: () => T('ko.al.hours'), type: 'number', min: 1, default: 2, required: true }, { name: 'reason', type: 'textarea', required: true }], onSubmit: (v) => run('alert.silence', () => { K.obs.silence(a.code, v.hours, v.reason); UI.toast(T('c.saved')); }) });
    const actions = (a) => (!can() || !a.firing ? '' : h('div', { class: 'actions' }, a.display === 'FIRING' ? UI.btn(T('ko.al.ack'), () => ack(a), 'primary') : null, a.display !== 'SILENCED' ? UI.btn(T('ko.al.silence'), () => silence(a), 'ghost') : null));
    const table = (kind) => UI.section(T('ko.al.kind.' + kind), UI.table({ key: 'ko.al.' + kind, search: false, pageSize: 30, rows: list.filter((a) => a.kind === kind), rowClass: (a) => (a.display === 'FIRING' ? 'row-bad' : a.firing ? 'row-warn' : ''), cols: [
      col('code', 'ko.al.rule', { render: (a) => [h('strong', null, T('ko.r.' + a.code)), h('div', null, h('code', { class: 'muted' }, a.code))] }), col('severity', 'ko.al.severity', { render: (a) => UI.badge(a.severity) }), col('owner', 'ko.al.owner', { render: (a) => T('ko.own.' + a.owner) }),
      col('runbook', 'ko.al.runbook', { render: (a) => h('code', null, a.runbook) }), col('value', 'ko.al.value', { align: 'right', render: (a) => P.fmt.num(a.value) + (a.unit || '') }),
      col('display', 'ko.al.state', { render: (a) => [UI.badge(a.display, null, KIND[a.display]), a.ackBy ? h('div', { class: 'muted' }, P.userName(a.ackBy)) : null] }), col('since', 'ko.al.since', { render: (a) => (a.firing ? P.fmt.datetime(a.since) : '') }), col('x', null, { render: actions }),
    ] }));
    const history = UI.section(T('ko.al.history'), UI.table({ key: 'ko.al.hist', rows: P.all('alertEvents'), cols: [
      col('at', 'ko.al.since', { render: (e) => P.fmt.datetime(e.at) }), col('ruleCode', 'ko.al.rule', { value: (e) => T('ko.r.' + e.ruleCode) }), col('type', 'ko.al.event', { render: (e) => UI.badge(e.type, T('ko.ev.' + e.type), e.type === 'FIRED' ? 'bad' : e.type === 'RESOLVED' ? 'good' : 'neutral') }),
      col('by', 'f.performedBy', { value: (e) => P.userName(e.by) }), col('reason', 'f.reason'),
    ] }));
    return UI.page({ title: T('nav.ko.alerts'), subtitle: T('ko.al.sub'), actions: [UI.btn(T('ko.al.evaluate'), () => P.render(), 'ghost')], body: [
      UI.note(firing.length ? T('ko.al.firingCount', { n: firing.length }) : T('ko.al.allClear'), firing.length ? 'bad' : 'good'), can() ? incidentSection() : null, table('platform'), table('business'), history] });
  }

  // ---- structured logs ------------------------------------------------------------
  const NO_TRACE = '0'.repeat(32);
  const traceLine = (t) => ({ ts: t.startedAt, level: K.obs.serverError(t) ? 'ERROR' : t.status === 'ERROR' ? 'WARN' : 'INFO', event: 'command.' + (t.status === 'ERROR' ? 'failed' : 'completed'), msg: t.status === 'ERROR' ? 'command rejected' : 'command completed', trace_id: t.id, span_id: (t.spans[0] || {}).id || null, tenant_id: t.tenantId, module: t.name.split('.')[0], operation: t.name, user_id: t.userId || null, duration_ms: t.durationMs, error_code: t.error || null });
  const auditLine = (a) => ({ ts: a.occurredAt, level: /DENIED|ATTEMPT|REVOKED|FAILED/.test(a.action) ? 'WARN' : 'INFO', event: 'audit.' + a.action.toLowerCase(), msg: 'audit event recorded', trace_id: a.correlationId || NO_TRACE, span_id: null, tenant_id: a.tenantId, module: 'audit', entity_type: a.entityType, entity_id: a.entityId || null, user_id: a.actorUserId || null, meta: redact(a.meta) });
  K.obs.logLines = () => P.all('traces').slice(0, 80).map(traceLine).concat(P.all('auditEvents').slice(0, 80).map(auditLine)).sort((a, b) => (a.ts < b.ts ? 1 : -1));
  function logsPage() {
    const f = P.vs('ko.log.f', { level: '', q: '' });
    const lines = K.obs.logLines().map((l) => ({ level: l.level, text: JSON.stringify(l) })).filter((l) => (!f.level || l.level === f.level) && (!f.q || P.norm(l.text).includes(P.norm(f.q))));
    return UI.page({ title: T('nav.ko.logs'), subtitle: T('ko.log.sub'), body: [UI.note(T('ko.scope', { tenant: P.tenant().name })),
      h('div', { class: 'actions', style: 'margin-bottom:10px' }, select(f.level, ['INFO', 'WARN', 'ERROR'].map((v) => ({ value: v, label: v })), (v) => { f.level = v; }, T('ko.log.anyLevel')), liveInput('ko.log.q', f.q, (v) => { f.q = v; }, { placeholder: T('ko.log.filter'), style: 'max-width:320px' }), h('span', { class: 'muted' }, T('ko.log.lines', { n: lines.length }))),
      UI.section(null, lines.length ? pre(lines.map((l) => l.text).join('\n')) : UI.empty())] });
  }

  P.page({ path: 'observe/traces', perm: 'observe.read', render: tracesPage, nav: { section: 'admin', order: 81, label: 'nav.ko.traces' } });
  P.page({ path: 'observe/traces/:id', perm: 'observe.read', render: tracePage });
  P.page({ path: 'observe/metrics', perm: 'observe.read', render: metricsPage, nav: { section: 'admin', order: 82, label: 'nav.ko.metrics' } });
  P.page({ path: 'observe/alerts', perm: 'observe.read', render: alertsPage, nav: { section: 'admin', order: 83, label: 'nav.ko.alerts' } });
  P.page({ path: 'observe/logs', perm: 'observe.read', render: logsPage, nav: { section: 'admin', order: 84, label: 'nav.ko.logs' } });
  P.onBoot(() => { if (P.activeMembership && P.activeMembership()) K.obs.evaluate(); });
})(window.P);
