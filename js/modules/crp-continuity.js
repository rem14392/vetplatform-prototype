(function (P) {
  const UI = P.ui, h = P.h;
  P.i18n.add({
    'nav.continuity': ['Giữ khách khi nhân sự rời đi', 'Customer continuity'],
    'cont.title': ['Giữ khách khi nhân viên kinh doanh rời đi', 'Keeping customers when a salesperson leaves'],
    'cont.promise': ['Giá trị cốt lõi của nền tảng: rủi ro mất khách khi một nhân viên kinh doanh nghỉ việc phải càng thấp càng tốt, mục tiêu là bằng không. Màn hình này cho biết hôm nay doanh nghiệp đã sẵn sàng đến đâu.', 'The platform’s core value: the risk of losing customers when a salesperson leaves must be as low as possible, with zero as the target. This screen shows how ready the organization is today.'],
    'cont.index': ['Chỉ số liên tục khách hàng', 'Customer continuity index'],
    'cont.level.good': ['Khách hàng đang được bảo vệ tốt', 'Customers are well protected'],
    'cont.level.warn': ['Vẫn còn khách hàng chỉ gắn với một người', 'Some customers still depend on one person'],
    'cont.level.bad': ['Rủi ro mất khách cao nếu nhân sự rời đi', 'High risk of losing customers if someone leaves'],
    'cont.target': ['Mục tiêu từ 75 trở lên', 'Target: 75 or above'],
    'cont.indexHint': ['Mức sẵn sàng bình quân theo doanh thu của mọi đại lý đang hoạt động', 'Revenue-weighted readiness of every active dealer'],
    'cont.exposed': ['Doanh thu / tháng phụ thuộc một người', 'Monthly revenue hanging on one person'],
    'cont.protected': ['Doanh thu / tháng đã được bảo vệ', 'Monthly revenue protected'],
    'cont.unprepared': ['Đại lý chưa sẵn sàng', 'Dealers not ready'],
    'cont.noBackup': ['Đại lý không có người dự phòng', 'Dealers with no backup'],
    'cont.proof': ['Kết quả sau các lần nhân sự rời đi', 'Outcome of past departures'],
    'cont.proofText': ['{kept} / {total} đại lý của người đã rời đi vẫn đang được giữ ổn định trong giai đoạn theo dõi', '{kept} of {total} dealers of people who left are holding steady during monitoring'],
    'cont.proofNone': ['Chưa có lần rời đi nào trong giai đoạn theo dõi', 'No departures are being monitored yet'],
    'cont.people': ['Nếu người này nghỉ ngày mai', 'If this person left tomorrow'],
    'cont.peopleSub': ['Sắp theo doanh thu có nguy cơ mất. Đây là thước đo mức độ sẵn sàng của tổ chức, không phải đánh giá cá nhân.', 'Sorted by revenue that could be lost. This measures how ready the organization is; it is not a judgment of the person.'],
    'cont.simulate': ['Mô phỏng nghỉ việc', 'Simulate departure'],
    'cont.gaps': ['Việc cần làm để giảm rủi ro', 'What to fix to lower the risk'],
    'cont.gapsSub': ['Mỗi dòng là một lỗ hổng cụ thể. Sửa xong, chỉ số tăng ngay.', 'Each line is one concrete gap. Fix it and the index moves immediately.'],
    'cont.noGaps': ['Không còn lỗ hổng nào. Mọi đại lý đều đã sẵn sàng.', 'No gaps left. Every dealer is ready.'],
    'cont.readiness': ['Mức sẵn sàng', 'Readiness'],
    'cont.revenue': ['Doanh thu / tháng', 'Revenue / month'],
    'cont.atStake': ['Có nguy cơ mất', 'Could be lost'],
    'cont.dealers': ['Đại lý phụ trách chính', 'Dealers as primary'],
    'cont.gap': ['Lỗ hổng', 'Gap'], 'cont.fix': ['Khắc phục', 'Fix'],
    'cont.simTitle': ['Nếu {name} nghỉ việc ngày mai', 'If {name} left tomorrow'],
    'cont.simSub': ['Mô phỏng không thay đổi dữ liệu và không ảnh hưởng đến nhân viên. Mọi con số được tính từ phân công, lịch sử tương tác và doanh thu hiện có.', 'The simulation changes nothing and does not affect the employee. Every figure comes from current assignments, interaction history and revenue.'],
    'cont.verdict.ready': ['Tổ chức đã sẵn sàng: hầu hết đại lý có người thay thế và lịch sử đầy đủ.', 'The organization is ready: most dealers have a stand-in and a full history.'],
    'cont.verdict.partial': ['Sẵn sàng một phần: một số đại lý quan trọng vẫn chỉ gắn với một người.', 'Partly ready: some important dealers still hang on one person.'],
    'cont.verdict.exposed': ['Chưa sẵn sàng: phần lớn doanh thu của danh mục này sẽ gặp rủi ro.', 'Not ready: most of this portfolio’s revenue would be at risk.'],
    'cont.wouldLose': ['Điều tổ chức sẽ mất', 'What the organization would lose'],
    'cont.prepare': ['Chuẩn bị ngay', 'Prepare now'],
    'cont.prepareText': ['Đề xuất người dự phòng cho {n} đại lý chưa có, chọn người cùng nhóm đang phụ trách ít đại lý nhất. Bạn xem lại trước khi áp dụng.', 'Proposes a backup for the {n} dealers that have none, choosing the teammate with the lightest portfolio. You review before anything is applied.'],
    'cont.applyBackups': ['Phân công {n} người dự phòng', 'Assign {n} backups'],
    'cont.proposed': ['Đề xuất dự phòng', 'Proposed backup'],
    'cont.applied': ['Đã phân công {n} người dự phòng. Mức sẵn sàng đã được tính lại.', '{n} backups assigned. Readiness has been recalculated.'],
    'cont.record': ['Ghi nhận nghỉ việc thật', 'Record a real departure'],
    'cont.checks': ['Danh mục sẵn sàng', 'Readiness checklist'],
    'cont.dealerLine': ['Nếu {name} nghỉ ngày mai, mức sẵn sàng của đại lý này là {score}/100.', 'If {name} left tomorrow, this dealer’s readiness is {score}/100.'],
    'cont.dealerNoPrimary': ['Đại lý chưa có người phụ trách chính.', 'This dealer has no primary assignee.'],
    'cont.k.backup': ['Có người dự phòng đang hiệu lực', 'An active backup assignee exists'],
    'cont.k.second': ['Ít nhất hai người nội bộ có quan hệ với đại lý', 'At least two internal people know the dealer'],
    'cont.k.documented': ['Lịch sử tương tác được ghi nhận đều đặn', 'Interactions are recorded regularly'],
    'cont.k.portal': ['Đại lý dùng kênh chính thức của công ty (Cổng đại lý, hoặc ứng dụng Cửa hàng có chia sẻ bán ra)', 'The dealer uses an official channel (dealer portal, or the Store app sharing sell-out)'],
    'cont.shopData': ['Bán ra cửa hàng', 'Shop sell-out'], 'cont.shopVisible': ['Thấy ngay từ ngày đầu', 'Visible from day one'], 'cont.shopNone': ['Không có', 'Not available'],
    'cont.k.commitments': ['Không có cam kết nào quá hạn', 'No commitment is overdue'],
    'cont.k.contacts': ['Có từ hai người liên hệ, gồm người quyết định', 'Two or more contacts including the decision maker'],
    'cont.k.care': ['Có chăm sóc đại lý hoặc quản lý khu vực phụ trách', 'Dealer care or an area manager is assigned'],
    'cont.f.backup': ['Phân công dự phòng', 'Assign backup'], 'cont.f.second': ['Hẹn quản lý gặp đại lý', 'Schedule a manager introduction'],
    'cont.f.documented': ['Ghi nhận tương tác', 'Record interaction'], 'cont.f.portal': ['Mời dùng Cổng đại lý', 'Invite to the dealer portal'],
    'cont.f.commitments': ['Xem cam kết', 'Review commitments'], 'cont.f.contacts': ['Thêm người liên hệ', 'Add a contact'], 'cont.f.care': ['Phân công chăm sóc', 'Assign dealer care'],
    'cont.introTask': ['Gặp giới thiệu: quản lý làm quen trực tiếp với chủ đại lý {dealer}', 'Introduction visit: manager meets the owner of {dealer} in person'],
    'cont.taskCreated': ['Đã tạo việc cho {name}', 'Task created for {name}'],
    'cont.portalInvited': ['Đã mời đại lý dùng Cổng đại lý', 'Dealer invited to the dealer portal'],
    'cont.homeStrip': ['Chỉ số liên tục khách hàng {score}/100. {exposed} doanh thu mỗi tháng còn phụ thuộc một người.', 'Customer continuity index {score}/100. {exposed} of monthly revenue still hangs on one person.'],
    'cont.open': ['Mở bảng điều khiển', 'Open the cockpit'],
    'tab.continuity': ['Sẵn sàng khi nhân sự rời đi', 'Departure readiness'], 'tab.departureImpact': ['Nếu nghỉ việc', 'If they left'],
    'cont.trend': ['Chỉ số trong 12 tháng', 'The index over 12 months'],
    'cont.trendSub': ['Ghi nhận cuối mỗi tháng; điểm cuối cùng là hôm nay.', 'Recorded at each month end; the last point is today.'],
    'cont.target75': ['Mục tiêu 75', 'Target 75'],
    'cont.byPerson': ['Doanh thu theo người phụ trách chính', 'Revenue by primary salesperson'],
    'cont.byPersonSub': ['Phần màu đỏ là doanh thu có nguy cơ mất nếu người đó nghỉ ngày mai.', 'The red part is the revenue at risk if that person left tomorrow.'],
    'cont.lg.safe': ['Đã được bảo vệ', 'Protected'],
  });

  const CHECKS = [
    { key: 'backup', weight: 25 }, { key: 'second', weight: 20 }, { key: 'documented', weight: 15 }, { key: 'portal', weight: 15 },
    { key: 'commitments', weight: 10 }, { key: 'contacts', weight: 10 }, { key: 'care', weight: 5 },
  ];
  const since = (days) => new Date(Date.now() - days * 864e5).toISOString();
  const shopShares = (dealerId) => !!(P.svc.retail && P.svc.retail.sharing(P.session.tenantId, dealerId).sellOut);
  const recentPeople = (dealerId) => new Set(P.where('relationshipTouchpoints', (t) => t.dealerAccountId === dealerId && t.occurredAt >= since(180)).map((t) => t.performedBy));

  const tests = {
    backup: (d, roles) => roles.has('BACKUP'),
    second: (d) => recentPeople(d.id).size >= 2,
    documented: (d) => { const tps = P.where('relationshipTouchpoints', (t) => t.dealerAccountId === d.id && t.occurredAt >= since(365)); return tps.length >= 3 && tps.some((t) => t.occurredAt >= since(45)); },
    portal: (d) => !!d.portalActive || shopShares(d.id),
    commitments: (d) => !P.find('relationshipCommitments', (c) => c.dealerAccountId === d.id && (c.status === 'OVERDUE' || (['OPEN', 'IN_PROGRESS'].includes(c.status) && c.dueDate < P.today()))),
    contacts: (d) => { const cs = P.where('dealerContacts', (c) => c.dealerAccountId === d.id); return cs.length >= 2 && cs.some((c) => c.isDecisionMaker); },
    care: (d, roles) => roles.has('CUSTOMER_CARE') || roles.has('AREA_MANAGER'),
  };

  // 0-100, higher is safer: how well the organization would keep this dealer if its primary left tomorrow
  function readiness(dealerId) {
    const d = P.get('dealerAccounts', dealerId);
    if (!d) return { score: 0, checks: [] };
    const roles = new Set(P.svc.dealer.activeAssignments(dealerId).map((a) => a.role));
    const checks = CHECKS.map((c) => ({ key: c.key, weight: c.weight, ok: !!tests[c.key](d, roles) }));
    return { dealerAccountId: dealerId, score: P.sum(checks.filter((c) => c.ok), 'weight'), checks };
  }
  const revenueOf = (dealerId) => Math.round(P.svc.rev.avg(dealerId, 4));
  const exposedOf = (dealerId, score) => Math.round(revenueOf(dealerId) * (1 - score / 100));

  function personImpact(userId) {
    const rows = P.svc.dealer.portfolio(userId).filter((a) => a.role === 'PRIMARY').map((a) => {
      const dealer = P.get('dealerAccounts', a.dealerAccountId), r = readiness(a.dealerAccountId);
      return { id: a.dealerAccountId, dealer, readiness: r, revenue: revenueOf(a.dealerAccountId), atStake: exposedOf(a.dealerAccountId, r.score) };
    }).filter((x) => x.dealer).sort((a, b) => b.atStake - a.atStake);
    const revenue = P.sum(rows, 'revenue'), atStake = P.sum(rows, 'atStake');
    const score = revenue ? Math.round(100 - (atStake / revenue) * 100) : rows.length ? Math.round(P.sum(rows, (x) => x.readiness.score) / rows.length) : 100;
    const openStatuses = ['OPEN', 'IN_PROGRESS', 'OVERDUE'];
    return {
      id: userId, userId, rows, revenue, atStake, score,
      noBackup: rows.filter((x) => !x.readiness.checks.find((c) => c.key === 'backup').ok).length,
      unprepared: rows.filter((x) => x.readiness.score < 60).length,
      commitments: P.where('relationshipCommitments', (c) => c.responsibleUserId === userId && openStatuses.includes(c.status)).length,
      soleKnowledge: rows.filter((x) => !x.readiness.checks.find((c) => c.key === 'second').ok).length,
      verdict: score >= 75 ? 'ready' : score >= 50 ? 'partial' : 'exposed',
    };
  }

  const activeVisible = () => { const ids = P.visibleDealerIds(); return P.where('dealerAccounts', (d) => ids.has(d.id) && ['ACTIVE', 'REACTIVATED'].includes(d.status)); };
  function tenantIndex() {
    const rows = activeVisible().map((d) => { const r = readiness(d.id); return { dealer: d, readiness: r, revenue: revenueOf(d.id), atStake: exposedOf(d.id, r.score) }; });
    const revenue = P.sum(rows, 'revenue'), atStake = P.sum(rows, 'atStake');
    return { rows, revenue, atStake, protectedRevenue: revenue - atStake, score: revenue ? Math.round(100 - (atStake / revenue) * 100) : 100, unprepared: rows.filter((x) => x.readiness.score < 60).length, noBackup: rows.filter((x) => !x.readiness.checks[0].ok).length };
  }
  const gapsOf = (row) => row.readiness.checks.filter((c) => !c.ok).map((c) => ({ id: row.dealer.id + ':' + c.key, dealer: row.dealer, key: c.key, gain: Math.round((row.revenue * c.weight) / 100), weight: c.weight }));
  const gaps = (rows) => rows.flatMap(gapsOf).sort((a, b) => b.gain - a.gain);
  function salespeople() {
    const ids = new Set(P.where('salesAssignments', (a) => a.status === 'ACTIVE' && a.role === 'PRIMARY' && P.canSeeDealer(a.dealerAccountId)).map((a) => a.assigneeUserId));
    return [...ids].map(personImpact).filter((p) => p.rows.length).sort((a, b) => b.atStake - a.atStake);
  }
  function postDeparture() {
    const cases = P.all('retentionMonitoringCases').filter((m) => P.canSeeDealer(m.dealerAccountId));
    return { total: cases.length, kept: cases.filter((m) => !m.retentionCaseId && m.status !== 'BREACHED').length };
  }
  // teammate with the lightest portfolio who is not already on this dealer
  function suggestBackup(dealer, excludeUserId) {
    const busy = new Set(P.svc.dealer.activeAssignments(dealer.id).map((a) => a.assigneeUserId));
    const reps = P.usersWithRole('SALES_REP').filter((u) => u.id !== excludeUserId && !busy.has(u.id));
    return reps.sort((a, b) => P.svc.dealer.portfolio(a.id).length - P.svc.dealer.portfolio(b.id).length)[0] || null;
  }
  const managerOf = (dealer) => { const t = P.get('territories', dealer.territoryId); return (t && t.managerUserId) || P.session.userId; };

  const fixes = {
    backup: (d) => P.dnm.assignDialog({ dealerAccountId: d.id, role: 'BACKUP', reason: 'WORKLOAD' }),
    care: (d) => P.dnm.assignDialog({ dealerAccountId: d.id, role: 'CUSTOMER_CARE', reason: 'WORKLOAD' }),
    documented: (d) => P.dnm.touchpointDialog({ dealerAccountId: d.id }),
    contacts: (d) => P.createEntity('dealerContact', { dealerAccountId: d.id }, () => P.render()),
    commitments: () => P.go('#/portal/commitments'),
    second: (d) => P.cmd('continuity.introTask', () => {
      const owner = managerOf(d);
      P.insert('salesTasks', { title: P.t('cont.introTask', { dealer: d.name }), dealerAccountId: d.id, dueDate: P.days(14), assigneeUserId: owner, status: 'OPEN', source: 'CONTINUITY' });
      P.audit('CONTINUITY_FIX', 'dealerAccount', d.id, { fix: 'second' });
      UI.toast(P.t('cont.taskCreated', { name: P.userName(owner) }));
    }),
    portal: (d) => P.cmd('continuity.portalInvite', () => {
      P.requireCan('dealer.update');
      P.update('dealerAccounts', d.id, { portalActive: true, portalInvitedAt: P.now() });
      P.audit('DEALER_PORTAL_INVITED', 'dealerAccount', d.id);
      UI.toast(P.t('cont.portalInvited'));
    }),
  };
  const fixButton = (dealer, key) => UI.btn(P.t('cont.f.' + key), () => fixes[key](dealer), 'ghost');
  const scoreCell = (score) => UI.score(100 - score);
  const readinessBadge = (score) => UI.badge(score >= 75 ? 'OK' : score >= 50 ? 'WATCH' : 'CRITICAL', score + '/100', score >= 75 ? 'good' : score >= 50 ? 'warn' : 'bad');

  P.svc.continuity = { readiness, personImpact, tenantIndex, gaps, salespeople, postDeparture, suggestBackup, fixes };

  function checklist(dealer) {
    const r = readiness(dealer.id);
    return UI.table({ key: 'cont-chk:' + dealer.id, search: false, pageSize: 20, rows: r.checks.map((c) => Object.assign({ id: c.key }, c)), cols: [
      { key: 'ok', label: () => P.tf('status'), render: (c) => UI.badge(c.ok ? 'YES' : 'NO', P.t(c.ok ? 'c.yes' : 'c.no'), c.ok ? 'good' : 'bad') },
      { key: 'key', label: () => P.t('cont.checks'), render: (c) => P.t('cont.k.' + c.key) },
      { key: 'weight', label: () => P.tf('score'), align: 'right', render: (c) => (c.ok ? '+' : '') + (c.ok ? c.weight : 0) + ' / ' + c.weight },
      { key: 'x', label: '', render: (c) => (c.ok ? '' : fixButton(dealer, c.key)) },
    ] });
  }

  function hero(idx, action) {
    const lvl = idx.score >= 75 ? 'good' : idx.score >= 50 ? 'warn' : 'bad';
    return h('section', { class: 'cont-hero cont-hero-' + lvl + (action ? ' compact' : '') },
      UI.gauge(idx.score, action ? 92 : 124, 'cont'),
      h('div', { class: 'cont-hero-text' },
        h('div', { class: 'cont-hero-kicker' }, P.icon('shield'), P.t('cont.index')),
        h('h2', null, P.t('cont.level.' + lvl)),
        h('p', null, P.t('cont.homeStrip', { score: idx.score, exposed: P.fmt.compact(idx.atStake) })),
        h('p', { class: 'muted' }, P.t('cont.indexHint') + ' · ' + P.t('cont.target'))),
      action || null);
  }

  function trendChart(idx) {
    const snaps = P.all('continuitySnapshots').slice().sort((a, b) => P.collate(a.month, b.month)).slice(-11);
    const labels = snaps.map((s) => P.fmt.month(s.month)).concat([P.t('c.today')]);
    return UI.lineChart({ title: P.t('cont.trend'), labels, series: [{ label: P.t('cont.index'), values: snaps.map((s) => s.score).concat([idx.score]) }], min: 0, max: 100, fmt: (v) => String(Math.round(v)), target: { value: 75, label: P.t('cont.target75') } });
  }
  function peopleChart(people) {
    const fmt = P.fmt.compact;
    return UI.stackBars(people.map((p) => ({ label: UI.person(p.userId), value: fmt(p.atStake) + ' / ' + fmt(p.revenue), parts: [{ value: p.revenue - p.atStake, kind: 'good', label: P.t('cont.lg.safe') }, { value: p.atStake, kind: 'bad', label: P.t('cont.atStake') }] })),
      { fmt, legend: [{ kind: 'good', label: P.t('cont.lg.safe') }, { kind: 'bad', label: P.t('cont.atStake') }] });
  }

  function cockpit() {
    const idx = tenantIndex(), people = salespeople(), proof = postDeparture(), todo = gaps(idx.rows);
    return UI.page({
      title: P.t('cont.title'), subtitle: P.t('cont.promise'),
      body: [
        hero(idx),
        UI.stats(
          UI.stat(P.t('cont.exposed'), UI.num(idx.atStake, P.fmt.vnd, 'cont.exposed'), P.t('c.estimate'), 'bad'),
          UI.stat(P.t('cont.protected'), UI.num(idx.protectedRevenue, P.fmt.vnd, 'cont.protected')),
          UI.stat(P.t('cont.unprepared'), [UI.num(idx.unprepared, null, 'cont.unprepared'), ' / ' + idx.rows.length], null, idx.unprepared ? 'warn' : null),
          UI.stat(P.t('cont.noBackup'), UI.num(idx.noBackup, null, 'cont.noBackup'), null, idx.noBackup ? 'bad' : null)),
        UI.grid(2,
          UI.section(P.t('cont.trend'), [h('p', { class: 'muted' }, P.t('cont.trendSub')), trendChart(idx)]),
          UI.section(P.t('cont.byPerson'), [h('p', { class: 'muted' }, P.t('cont.byPersonSub')), people.length ? peopleChart(people) : UI.allClear(P.t('cont.noGaps'))])),
        UI.section(P.t('cont.people'), [h('p', { class: 'muted' }, P.t('cont.peopleSub')), UI.table({ key: 'cont-people', search: false, rows: people, cols: [
          { key: 'name', label: () => P.tf('name'), render: (p) => h('a', { class: 'lnk', href: '#/portal/continuity/simulate/' + p.userId }, UI.person(p.userId)), text: (p) => P.userName(p.userId) },
          { key: 'n', label: () => P.t('cont.dealers'), align: 'right', value: (p) => p.rows.length },
          { key: 'revenue', label: () => P.t('cont.revenue'), align: 'right', value: (p) => p.revenue, render: (p) => h('span', { title: P.fmt.money(p.revenue) }, P.fmt.vnd(p.revenue)) },
          { key: 'atStake', label: () => P.t('cont.atStake'), align: 'right', value: (p) => p.atStake, render: (p) => h('span', { title: P.fmt.money(p.atStake) }, P.fmt.vnd(p.atStake)) },
          { key: 'noBackup', label: () => P.t('cont.noBackup'), align: 'right', value: (p) => p.noBackup },
          { key: 'score', label: () => P.t('cont.readiness'), value: (p) => p.score, render: (p) => readinessBadge(p.score) },
          { key: 'x', label: '', render: (p) => UI.btn(P.t('cont.simulate'), () => P.go('#/portal/continuity/simulate/' + p.userId), 'primary') },
        ] })]),
        UI.section(P.t('cont.gaps'), [h('p', { class: 'muted' }, P.t('cont.gapsSub')), todo.length ? UI.table({ key: 'cont-gaps', rows: todo, pageSize: 8, cols: [
          { key: 'dealer', label: () => P.tf('dealerAccountId'), render: (g) => P.linkTo('dealerAccount', g.dealer.id), text: (g) => g.dealer.name },
          { key: 'key', label: () => P.t('cont.gap'), render: (g) => P.t('cont.k.' + g.key), text: (g) => P.t('cont.k.' + g.key) },
          { key: 'gain', label: () => P.t('cont.protected'), align: 'right', value: (g) => g.gain, render: (g) => '+' + P.fmt.vnd(g.gain) },
          { key: 'x', label: () => P.t('cont.fix'), render: (g) => fixButton(g.dealer, g.key) },
        ] }) : UI.allClear(P.t('cont.noGaps'))]),
        UI.section(P.t('cont.proof'), UI.note(proof.total ? P.t('cont.proofText', proof) : P.t('cont.proofNone'), proof.total && proof.kept === proof.total ? 'good' : 'info'), [UI.link(P.t('c.view'), '#/portal/monitoring')]),
      ],
    });
  }

  function proposals(impact) {
    return impact.rows.filter((x) => !x.readiness.checks[0].ok).map((x) => ({ id: x.id, dealer: x.dealer, backup: suggestBackup(x.dealer, impact.userId) })).filter((x) => x.backup);
  }
  function applyBackups(impact) {
    const plan = proposals(impact);
    UI.confirm({
      title: P.t('cont.prepare'),
      text: plan.map((x) => x.dealer.name + ' → ' + x.backup.name).join('; '),
      yesLabel: P.t('cont.applyBackups', { n: plan.length }),
      onYes: () => P.cmd('continuity.prepare', () => {
        P.requireCan('assignment.create');
        for (const x of plan) P.dnm.applyAssignment({ dealerAccountId: x.dealer.id, assigneeUserId: x.backup.id, role: 'BACKUP', reason: 'WORKLOAD' });
        P.audit('CONTINUITY_PREPARED', 'user', impact.userId, { backups: plan.length });
        UI.toast(P.t('cont.applied', { n: plan.length }));
      }),
    });
  }

  function simulator({ userId }) {
    const impact = personImpact(userId);
    const emp = P.find('employees', (e) => e.userId === userId);
    const plan = proposals(impact);
    const proposed = (x) => { const p = plan.find((y) => y.id === x.id); return p ? p.backup.name : ''; };
    return UI.page({
      back: { href: '#/portal/continuity', label: P.t('nav.continuity') },
      title: [P.t('cont.simTitle', { name: P.userName(userId) }), h('span', { class: 'head-tag' }, readinessBadge(impact.score))],
      subtitle: P.t('cont.simSub'),
      actions: [
        plan.length && P.can('assignment.create') ? UI.btn(P.t('cont.applyBackups', { n: plan.length }), () => applyBackups(impact), 'primary') : null,
        emp && P.can('offboarding.create') ? UI.btn(P.t('cont.record'), () => P.go(P.href('employee', emp.id)), 'ghost') : null,
      ],
      body: [
        UI.note(P.t('cont.verdict.' + impact.verdict), impact.verdict === 'ready' ? 'good' : impact.verdict === 'partial' ? 'warn' : 'bad'),
        UI.stats(
          UI.stat(P.t('cont.dealers'), impact.rows.length),
          UI.stat(P.t('cont.revenue'), P.fmt.compact(impact.revenue)),
          UI.stat(P.t('cont.atStake'), P.fmt.compact(impact.atStake), P.t('c.estimate'), 'bad'),
          UI.stat(P.t('cont.noBackup'), impact.noBackup, null, impact.noBackup ? 'bad' : null),
          UI.stat(P.t('cont.k.second'), impact.rows.length - impact.soleKnowledge + ' / ' + impact.rows.length, null, impact.soleKnowledge ? 'warn' : null),
          UI.stat(P.t('home.overdueCommit'), impact.commitments, null, impact.commitments ? 'warn' : null)),
        plan.length ? UI.note(P.t('cont.prepareText', { n: plan.length })) : null,
        UI.section(P.t('cont.wouldLose'), UI.table({ key: 'cont-sim:' + userId, search: false, pageSize: 50, rows: impact.rows, rowClass: (x) => (x.readiness.score < 50 ? 'row-bad' : x.readiness.score < 75 ? 'row-warn' : ''), cols: [
          { key: 'dealer', label: () => P.tf('dealerAccountId'), render: (x) => P.linkTo('dealerAccount', x.id) },
          { key: 'cls', label: () => P.tf('classification'), render: (x) => UI.badge(x.dealer.classification, null, 'neutral') },
          { key: 'revenue', label: () => P.t('cont.revenue'), align: 'right', render: (x) => h('span', { title: P.fmt.money(x.revenue) }, P.fmt.vnd(x.revenue)) },
          { key: 'atStake', label: () => P.t('cont.atStake'), align: 'right', render: (x) => h('span', { title: P.fmt.money(x.atStake) }, P.fmt.vnd(x.atStake)) },
          { key: 'score', label: () => P.t('cont.readiness'), render: (x) => readinessBadge(x.readiness.score) },
          { key: 'shop', label: () => P.t('cont.shopData'), render: (x) => (shopShares(x.id) ? UI.badge('YES', P.t('cont.shopVisible'), 'good') : h('span', { class: 'muted' }, P.t('cont.shopNone'))) },
          { key: 'gaps', label: () => P.t('cont.gap'), render: (x) => h('div', { class: 'actions' }, x.readiness.checks.filter((c) => !c.ok).slice(0, 3).map((c) => fixButton(x.dealer, c.key))) },
          plan.length ? { key: 'proposed', label: () => P.t('cont.proposed'), render: proposed } : null,
        ] })),
      ],
    });
  }

  P.page({ path: 'continuity', perm: 'risk.read', render: cockpit, nav: { section: 'home', order: 0.1, label: 'nav.continuity' } });
  P.route('portal', 'continuity/simulate/:userId', simulator, 'risk.read');

  P.entities.dealerAccount.tabs.push({
    key: 'continuity', show: () => P.canAny(['risk.read', 'assignment.create']),
    render: (r) => { const p = P.svc.dealer.primary(r.id), s = readiness(r.id).score; return [UI.note(p ? P.t('cont.dealerLine', { name: P.userName(p.assigneeUserId), score: s }) : P.t('cont.dealerNoPrimary'), s >= 75 ? 'good' : s >= 50 ? 'warn' : 'bad'), UI.section(P.t('cont.checks'), checklist(r))]; },
  });
  P.entities.employee.tabs.push({
    key: 'departureImpact', show: (r) => P.can('risk.read') && P.svc.dealer.portfolio(r.userId).some((a) => a.role === 'PRIMARY'),
    render: (r) => { const i = personImpact(r.userId); return UI.section(P.t('cont.simTitle', { name: P.userName(r.userId) }), [UI.note(P.t('cont.verdict.' + i.verdict), i.verdict === 'ready' ? 'good' : i.verdict === 'partial' ? 'warn' : 'bad'), UI.kv([[P.t('cont.revenue'), P.fmt.money(i.revenue)], [P.t('cont.atStake'), P.fmt.money(i.atStake)], [P.t('cont.noBackup'), i.noBackup], [P.t('cont.readiness'), readinessBadge(i.score)]])], [UI.btn(P.t('cont.simulate'), () => P.go('#/portal/continuity/simulate/' + r.userId), 'primary')]); },
  });

  // the core value leads the home page for anyone who may see risk
  const home = P.routes.find((r) => r.app === 'portal' && r.parts.length === 0);
  if (home) {
    const base = home.render;
    home.render = (params) => {
      const page = base(params);
      if (!P.can('risk.read')) return page;
      const idx = tenantIndex();
      const strip = hero(idx, UI.btn(P.t('cont.open'), () => P.go('#/portal/continuity'), 'primary'));
      return h('div', null, strip, page);
    };
  }
})(window.P);
