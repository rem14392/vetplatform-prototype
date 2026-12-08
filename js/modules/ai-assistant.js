// Decision assistant. In this prototype the answers are computed by rules over the sample data;
// in production the same grounded facts are handed to a language model that writes the answer.
(function (P) {
  const UI = P.ui, h = P.h;
  P.roles.grant('SALES_DIRECTOR', ['assistant.use']);
  P.roles.grant('AREA_MANAGER', ['assistant.use']);
  P.roles.grant('SALES_REP', ['assistant.use']);
  P.roles.grant('DEALER_CARE', ['assistant.use']);
  P.roles.grant('FINANCE_CONTROLLER', ['assistant.use']);

  P.i18n.add({
    'nav.assistant': ['Trợ lý AI ra quyết định', 'AI decision assistant'],
    'ai.title': ['Trợ lý AI ra quyết định', 'AI decision assistant'],
    'ai.sub': ['Hỏi bằng tiếng Việt hoặc tiếng Anh. Trợ lý chỉ dùng dữ liệu bạn được phép xem, nêu rõ căn cứ và giả định, và không tự thực hiện thay đổi nào: mọi hành động đều do bạn xác nhận.', 'Ask in Vietnamese or English. The assistant uses only data you are allowed to see, shows its evidence and assumptions, and never changes anything on its own: every action is confirmed by you.'],
    'ai.proto': ['Bản mẫu: câu trả lời được tính bằng quy tắc trên dữ liệu mẫu. Ở bản chính thức, mô hình ngôn ngữ viết câu trả lời từ đúng các số liệu này.', 'Prototype: answers are computed by rules over the sample data. In production a language model writes the answer from these same figures.'],
    'ai.placeholder': ['Ví dụ: Vì sao doanh số đại lý Sông Hậu giảm?', 'For example: Why are Sông Hậu’s sales falling?'],
    'ai.send': ['Hỏi', 'Ask'], 'ai.open': ['Hỏi trợ lý AI', 'Ask the AI assistant'], 'ai.close': ['Đóng', 'Close'], 'ai.clear': ['Xóa hội thoại', 'Clear conversation'],
    'ai.try': ['Gợi ý câu hỏi', 'Try asking'],
    'ai.evidence': ['Căn cứ', 'Evidence'], 'ai.assumptions': ['Giả định', 'Assumptions'], 'ai.sources': ['Nguồn dữ liệu', 'Data used'],
    'ai.confidence': ['Độ tin cậy', 'Confidence'], 'ai.advisory': ['Chỉ mang tính tư vấn. Người có thẩm quyền quyết định.', 'Advisory only. An authorized person decides.'],
    'ai.actions': ['Hành động đề xuất (cần bạn xác nhận)', 'Suggested actions (you confirm each one)'],
    'ai.fullPage': ['Mở toàn trang', 'Open full page'],
    'ai.q.market': ['Tôi muốn mở thị trường miền Bắc. Cần bao nhiêu nhân viên kinh doanh và chiến lược bán hàng thế nào?', 'I want to enter the Northern market. How many salespeople do I need and what should the sales strategy be?'],
    'ai.q.decline': ['Vì sao doanh số đại lý {dealer} giảm và làm sao giữ chân họ?', 'Why are {dealer}’s sales falling and how do we keep them?'],
    'ai.q.leave': ['Nếu {name} nghỉ việc thì ảnh hưởng thế nào?', 'What happens if {name} leaves?'],
    'ai.q.overview': ['Hiện tại rủi ro mất khách khi nhân sự rời đi nằm ở đâu?', 'Where is our risk of losing customers when someone leaves?'],
    'ai.q.brief': ['Tóm tắt đại lý {dealer} cho người kế nhiệm', 'Brief a successor on {dealer}'],
    'ai.conf.HIGH': ['Cao: dựa trên dữ liệu giao dịch và tương tác đầy đủ', 'High: based on complete transaction and interaction data'],
    'ai.conf.MEDIUM': ['Trung bình: một phần dữ liệu là số nhập từ bảng tính hoặc còn thiếu', 'Medium: part of the data is imported or incomplete'],
    'ai.conf.LOW': ['Thấp: dựa trên ước tính thị trường, cần kiểm chứng trước khi quyết định', 'Low: based on market estimates; verify before deciding'],
    'ai.src.revenue': ['Doanh thu theo tháng (hóa đơn và số nhập)', 'Monthly revenue (invoices and imported summaries)'],
    'ai.src.touchpoints': ['Lịch sử tương tác', 'Interaction history'], 'ai.src.assignments': ['Phân công phụ trách', 'Sales assignments'],
    'ai.src.cases': ['Yêu cầu hỗ trợ và khiếu nại', 'Service cases and complaints'], 'ai.src.receivables': ['Công nợ phải thu', 'Receivables'],
    'ai.src.commitments': ['Cam kết với đại lý', 'Commitments to dealers'], 'ai.src.licenses': ['Giấy chứng nhận buôn bán', 'Trading licenses'],
    'ai.src.market': ['Hồ sơ thị trường (ước tính mẫu)', 'Market profiles (sample estimates)'], 'ai.src.readiness': ['Mức sẵn sàng khi nhân sự rời đi', 'Departure readiness'],
    'ai.src.contacts': ['Người liên hệ của đại lý', 'Dealer contacts'], 'ai.src.orders': ['Đơn bán hàng', 'Sales orders'],
    'ai.help': ['Tôi có thể giúp các việc sau. Hãy chọn một gợi ý hoặc tự đặt câu hỏi.', 'Here is what I can help with. Pick a suggestion or ask in your own words.'],
    'ai.help.1': ['Tính số nhân viên kinh doanh và đề xuất chiến lược khi mở thị trường mới', 'Size the sales team and propose a strategy for a new market'],
    'ai.help.2': ['Tìm nguyên nhân doanh số một đại lý giảm và lập kế hoạch giữ chân', 'Find why a dealer’s sales are falling and plan how to keep them'],
    'ai.help.3': ['Mô phỏng ảnh hưởng nếu một nhân viên kinh doanh nghỉ việc', 'Simulate the impact if a salesperson leaves'],
    'ai.help.4': ['Chỉ ra nơi tổ chức đang phụ thuộc vào một người', 'Show where the organization depends on one person'],
    'ai.help.5': ['Tóm tắt một đại lý cho người kế nhiệm', 'Brief a successor on a dealer'],
    'ai.denied': ['Câu hỏi này cần quyền xem rủi ro của tổ chức, nên tôi không thể trả lời cho tài khoản của bạn.', 'This question needs permission to see organizational risk, so I cannot answer it for your account.'],
    'ai.noDealer': ['Tôi chưa xác định được đại lý nào trong phạm vi bạn được xem. Các đại lý đang giảm mạnh nhất:', 'I could not match a dealer you are allowed to see. The dealers falling fastest are:'],
    'ai.noDecline': ['Không có đại lý nào trong phạm vi của bạn đang giảm đáng kể.', 'No dealer in your scope is falling noticeably.'],
    'ai.noPerson': ['Tôi chưa xác định được nhân viên kinh doanh nào. Hãy nêu tên, ví dụ:', 'I could not match a salesperson. Name one, for example:'],
    'ai.noMarket': ['Tôi chưa có hồ sơ cho thị trường đó. Các thị trường đã có dữ liệu:', 'I have no profile for that market. Markets with data:'],
    // market sizing
    'ai.m.head': ['Mở thị trường {market}: cần khoảng {reps} nhân viên kinh doanh', 'Entering {market}: about {reps} sales representatives'],
    'ai.m.lead': ['Với mục tiêu phủ {coverage}% trong {outlets} điểm bán thuốc thú y ước tính, tức khoảng {dealers} đại lý trong năm đầu.', 'Targeting {coverage}% of an estimated {outlets} veterinary outlets, which is about {dealers} dealers in year one.'],
    'ai.m.team': ['Đội ngũ đề xuất', 'Proposed team'],
    'ai.m.reps': ['Nhân viên kinh doanh', 'Sales representatives'], 'ai.m.repsNote': ['gồm {extra} người cho việc viếng thăm chung của người dự phòng', 'includes {extra} for joint backup visits'],
    'ai.m.managers': ['Quản lý khu vực', 'Area managers'], 'ai.m.care': ['Chăm sóc đại lý', 'Dealer care staff'], 'ai.m.vets': ['Bác sĩ thú y kỹ thuật', 'Technical veterinarians'],
    'ai.m.agents': ['Trong đó có thể dùng cộng tác viên', 'Of which may be independent agents'], 'ai.m.perRep': ['Đại lý trên mỗi nhân viên', 'Dealers per representative'],
    'ai.m.revenue': ['Doanh thu năm đầu ước tính / tháng', 'Estimated year-one revenue / month'],
    'ai.m.strategy': ['Chiến lược bán hàng', 'Sales strategy'],
    'ai.m.s1': ['Tháng 1 đến 3: tuyển quản lý khu vực trước, rồi {wave1} nhân viên đầu tiên. Tập trung {top} đại lý lớn nhất tại các tỉnh chăn nuôi trọng điểm.', 'Months 1 to 3: hire the area manager first, then the first {wave1} representatives. Focus on the {top} largest dealers in the main livestock provinces.'],
    'ai.m.s2': ['Tháng 4 đến 8: mở rộng lên {dealers} đại lý, tổ chức hội thảo kỹ thuật với bác sĩ thú y để tạo niềm tin vào công ty chứ không chỉ vào người bán.', 'Months 4 to 8: grow to {dealers} dealers and run technical seminars with veterinarians, so trust attaches to the company and not only to the seller.'],
    'ai.m.s3': ['Tháng 9 đến 12: dùng cộng tác viên cho các tỉnh thưa đại lý, mỗi người có hợp đồng giới hạn địa bàn và một nhân viên chính thức làm dự phòng.', 'Months 9 to 12: use independent agents for sparse provinces, each under a territory-scoped agreement with an employee as backup.'],
    'ai.m.rules': ['Thiết kế để không mất khách khi nhân sự rời đi', 'Designed so customers stay when people leave'],
    'ai.m.r1': ['Không mở đại lý nào mà không có người dự phòng ngay từ ngày đầu.', 'No dealer is opened without a backup assignee from day one.'],
    'ai.m.r2': ['Quản lý khu vực gặp trực tiếp mọi đại lý chiến lược trong 60 ngày đầu.', 'The area manager meets every strategic dealer in person within the first 60 days.'],
    'ai.m.r3': ['Mời đại lý dùng Cổng đại lý trong 30 ngày để có kênh liên lạc trực tiếp với công ty.', 'Dealers are invited to the dealer portal within 30 days, so they have a direct line to the company.'],
    'ai.m.r4': ['Mọi lần viếng thăm, cam kết và giá đều ghi vào hệ thống, không nằm trong điện thoại cá nhân.', 'Every visit, commitment and price is recorded in the system, not on a personal phone.'],
    'ai.m.a1': ['Tỷ lệ phủ năm đầu {coverage}% (bạn có thể hỏi lại với tỷ lệ khác, ví dụ "phủ 40%")', 'Year-one coverage of {coverage}% (ask again with another figure, for example "40% coverage")'],
    'ai.m.a2': ['Cơ cấu đại lý: 10% chiến lược, 30% trọng điểm, 60% tiêu chuẩn; viếng thăm 4, 2 và 1 lần mỗi tháng', 'Dealer mix: 10% strategic, 30% key, 60% standard; visited 4, 2 and 1 times a month'],
    'ai.m.a3': ['Mỗi nhân viên thực hiện 6 lần viếng thăm mỗi ngày, 20 ngày mỗi tháng', 'Each representative makes 6 visits a day, 20 days a month'],
    'ai.m.a4': ['Doanh thu mỗi đại lý lấy theo bình quân hiện tại của công ty, năm đầu đạt 50%', 'Revenue per dealer uses the company’s current average, reaching 50% in year one'],
    'ai.m.a5': ['Số điểm bán của thị trường là ước tính mẫu, cần thay bằng số khảo sát thực tế', 'The market’s outlet count is a sample estimate; replace it with real survey data'],
    // dealer decline
    'ai.d.head': ['{dealer}: doanh thu thay đổi {pct} so với đầu kỳ', '{dealer}: revenue changed {pct} against the start of the period'],
    'ai.d.stable': ['{dealer} không giảm doanh thu trong kỳ ({pct}). Dưới đây là các rủi ro vẫn cần theo dõi.', '{dealer} is not falling in this period ({pct}). These are the risks still worth watching.'],
    'ai.d.trend': ['Doanh thu 5 tháng gần nhất', 'Revenue, last 5 months'],
    'ai.d.causes': ['Nguyên nhân có khả năng nhất', 'Most likely causes'],
    'ai.d.c.departure': ['Người phụ trách chính đã rời đi hoặc vừa thay đổi', 'The primary assignee left or was changed recently'],
    'ai.d.e.departure': ['{name} từng là đầu mối chính; quan hệ chưa được chuyển giao trọn vẹn', '{name} was the main contact; the relationship has not fully transferred'],
    'ai.d.c.service': ['Vấn đề dịch vụ chưa được giải quyết', 'Unresolved service problems'],
    'ai.d.e.service': ['{open} yêu cầu đang mở, {late} quá hạn, {quality} khiếu nại chất lượng', '{open} open cases, {late} overdue, {quality} quality complaints'],
    'ai.d.c.fulfilment': ['Giao hàng không ổn định', 'Unreliable deliveries'],
    'ai.d.e.fulfilment': ['{complaints} phản ánh về giao hàng, {failed} lần giao thất bại', '{complaints} delivery complaints, {failed} failed deliveries'],
    'ai.d.c.financial': ['Công nợ quá hạn đang cản trở đặt hàng', 'Overdue receivables are blocking orders'],
    'ai.d.e.financial': ['Nợ quá hạn {overdue} trên dư nợ {exposure}', 'Overdue {overdue} of {exposure} outstanding'],
    'ai.d.c.engagement': ['Công ty đã ít tiếp xúc với đại lý', 'The company has been out of touch'],
    'ai.d.e.engagement': ['Lần tương tác gần nhất cách đây {days} ngày', 'Last interaction was {days} days ago'],
    'ai.d.c.license': ['Giấy chứng nhận buôn bán thuốc thú y hết hiệu lực', 'The veterinary trading license is not valid'],
    'ai.d.e.license': ['Đơn thuốc kê đơn hoặc thuốc kiểm soát đang phải chờ phê duyệt', 'Orders for prescription or restricted products are waiting for approval'],
    'ai.d.c.commitments': ['Công ty chưa giữ lời hứa với đại lý', 'The company has not kept its promises'],
    'ai.d.e.commitments': ['{n} cam kết đã quá hạn', '{n} commitments are overdue'],
    'ai.d.c.dependency': ['Quan hệ phụ thuộc vào một người', 'The relationship depends on one person'],
    'ai.d.e.dependency': ['Điểm phụ thuộc {score}/100; không có người dự phòng: {noBackup}', 'Dependency score {score}/100; no backup: {noBackup}'],
    'ai.d.c.external': ['Chưa thấy nguyên nhân nội bộ: có thể do đối thủ, giá hoặc mùa vụ', 'No internal cause found: possibly a competitor, price or season'],
    'ai.d.e.external': ['Cần gặp trực tiếp chủ đại lý để xác định', 'A visit to the owner is needed to find out'],
    'ai.d.plan': ['Kế hoạch giữ chân', 'Retention plan'],
    'ai.d.p.visit': ['Trong 7 ngày: quản lý khu vực gặp trực tiếp chủ đại lý, nghe nguyên nhân từ chính họ.', 'Within 7 days: the area manager meets the owner in person and hears the cause first-hand.'],
    'ai.d.p.service': ['Đóng các yêu cầu hỗ trợ đang mở và báo lại kết quả cho đại lý.', 'Close the open service cases and report the outcome to the dealer.'],
    'ai.d.p.fulfilment': ['Cam kết lịch giao cố định và theo dõi 4 đơn kế tiếp.', 'Commit to a fixed delivery schedule and track the next four orders.'],
    'ai.d.p.financial': ['Thống nhất lịch trả nợ để mở lại hạn mức, trong khung chính sách đã duyệt.', 'Agree a repayment schedule to reopen the credit line, within approved policy.'],
    'ai.d.p.license': ['Hỗ trợ đại lý gia hạn giấy chứng nhận để đặt lại đầy đủ danh mục.', 'Help the dealer renew the license so the full range can be ordered again.'],
    'ai.d.p.commitments': ['Thực hiện ngay các cam kết quá hạn hoặc giải thích rõ với đại lý.', 'Deliver the overdue commitments now, or explain them openly to the dealer.'],
    'ai.d.p.backup': ['Phân công người dự phòng và giới thiệu thêm một đầu mối của công ty.', 'Assign a backup and introduce a second company contact.'],
    'ai.d.p.case': ['Mở hồ sơ giữ chân theo kịch bản "{playbook}" để theo dõi đến khi phục hồi.', 'Open a retention case with the "{playbook}" playbook and track it until recovery.'],
    // departure and overview
    'ai.l.head': ['Nếu {name} nghỉ việc ngày mai: {atStake} doanh thu mỗi tháng có nguy cơ mất', 'If {name} left tomorrow: {atStake} of monthly revenue could be lost'],
    'ai.l.lead': ['{name} phụ trách chính {n} đại lý với doanh thu {revenue} mỗi tháng. Mức sẵn sàng của tổ chức: {score}/100.', '{name} is primary for {n} dealers worth {revenue} a month. Organizational readiness: {score}/100.'],
    'ai.l.top': ['Đại lý có nguy cơ cao nhất', 'Dealers most at risk'],
    'ai.l.todo': ['Việc nên làm trước', 'What to do first'],
    'ai.l.t1': ['Phân công người dự phòng cho {n} đại lý chưa có.', 'Assign a backup to the {n} dealers that have none.'],
    'ai.l.t2': ['Cho quản lý gặp {n} đại lý hiện chỉ một người biết.', 'Have a manager meet the {n} dealers only one person knows.'],
    'ai.l.t3': ['Hoàn tất {n} cam kết đang mở trước khi có thay đổi nhân sự.', 'Close the {n} open commitments before any staffing change.'],
    'ai.l.ok': ['Danh mục này đã được chuẩn bị tốt. Tiếp tục duy trì.', 'This portfolio is well prepared. Keep it that way.'],
    'ai.o.head': ['Chỉ số liên tục khách hàng: {score}/100', 'Customer continuity index: {score}/100'],
    'ai.o.lead': ['{exposed} trong {revenue} doanh thu mỗi tháng còn phụ thuộc một người. {noBackup} đại lý chưa có người dự phòng.', '{exposed} of {revenue} monthly revenue still hangs on one person. {noBackup} dealers have no backup.'],
    'ai.o.people': ['Phụ thuộc lớn nhất', 'Largest dependencies'],
    'ai.o.gaps': ['Ba việc có tác dụng nhất', 'The three most effective fixes'],
    // handover brief
    'ai.b.head': ['Tóm tắt bàn giao: {dealer}', 'Handover brief: {dealer}'],
    'ai.b.who': ['Người cần biết', 'People to know'], 'ai.b.recent': ['Tương tác gần đây', 'Recent interactions'],
    'ai.b.open': ['Việc còn dang dở', 'Open items'], 'ai.b.money': ['Thương mại', 'Commercial'],
    'ai.b.commitments': ['Cam kết đang mở', 'Open commitments'], 'ai.b.orders': ['Đơn hàng đang mở', 'Open orders'], 'ai.b.cases': ['Yêu cầu hỗ trợ đang mở', 'Open service cases'],
    'ai.b.decision': ['người quyết định', 'decision maker'], 'ai.b.none': ['Không có', 'None'],
    // actions
    'ai.act.openCase': ['Mở hồ sơ giữ chân', 'Open a retention case'], 'ai.act.backup': ['Phân công dự phòng', 'Assign a backup'],
    'ai.act.visit': ['Tạo việc: quản lý gặp đại lý', 'Create task: manager visit'], 'ai.act.simulate': ['Mở mô phỏng nghỉ việc', 'Open the departure simulator'],
    'ai.act.cockpit': ['Mở bảng điều khiển liên tục', 'Open the continuity cockpit'], 'ai.act.dealer': ['Mở hồ sơ đại lý', 'Open the dealer'],
    'ai.act.territory': ['Tạo địa bàn {market}', 'Create the {market} territory'], 'ai.act.done': ['Đã thực hiện', 'Done'],
    'ai.visitTask': ['Quản lý gặp trực tiếp chủ đại lý {dealer} để tìm nguyên nhân giảm mua', 'Manager visits the owner of {dealer} to find why purchases fell'],
    'err.TERRITORY_EXISTS': ['Địa bàn này đã tồn tại', 'This territory already exists'],
  });

  P.store.seed('marketProfiles', [
    { id: 'mk_north', code: 'MB', name: { vi: 'Miền Bắc', en: 'the North' }, words: ['mien bac', 'phia bac', 'north', 'ha noi', 'hanoi'], outlets: 2400, provinces: 25 },
    { id: 'mk_central', code: 'MT', name: { vi: 'Miền Trung', en: 'the Central region' }, words: ['mien trung', 'central', 'da nang'], outlets: 1100, provinces: 14 },
    { id: 'mk_highlands', code: 'TN', name: { vi: 'Tây Nguyên', en: 'the Central Highlands' }, words: ['tay nguyen', 'highlands'], outlets: 520, provinces: 5 },
    { id: 'mk_mekong', code: 'DBSCL', name: { vi: 'Đồng bằng sông Cửu Long', en: 'the Mekong Delta' }, words: ['cuu long', 'mien tay', 'mekong'], outlets: 1900, provinces: 13 },
    { id: 'mk_southeast', code: 'DNB', name: { vi: 'Đông Nam Bộ', en: 'the Southeast' }, words: ['dong nam bo', 'southeast'], outlets: 1300, provinces: 6 },
  ]);
  P.store.seed('assistantMessages', []);

  // value markers so numbers are formatted in the reader's language at render time
  const money = (m) => ({ m }), num = (n) => ({ n }), pct = (p) => ({ p }), key = (k, params) => ({ k, params }), str = (s) => ({ s });
  const show = (v) => (v == null ? '' : typeof v !== 'object' ? String(v) : 'm' in v ? P.fmt.money(v.m) : 'n' in v ? P.fmt.num(v.n) : 'p' in v ? (v.p > 0 ? '+' : '') + P.fmt.pct(v.p / 100) : 'k' in v ? P.t(v.k, resolve(v.params)) : P.L(v.s));
  const resolve = (params) => { const out = {}; for (const k in params || {}) out[k] = show(params[k]); return out; };

  const GENERIC = new Set(['thu', 'y', 'dai', 'ly', 'vat', 'tu', 'nong', 'nghiep', 'chan', 'nuoi', 'cong', 'ty', 'vet', 'supplies', 'the', 'cua', 'hang']);
  const words = (s) => P.norm(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !GENERIC.has(w));
  const hits = (name, q) => words(name).filter((w) => new RegExp('\\b' + w + '\\b').test(q)).length;
  function best(rows, nameOf, q) {
    const scored = rows.map((r) => ({ r, n: hits(nameOf(r), q) })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n);
    return scored.length && (scored.length === 1 || scored[0].n > scored[1].n) ? scored[0].r : null;
  }
  const visibleDealers = () => { const ids = P.visibleDealerIds(); return P.where('dealerAccounts', (d) => ids.has(d.id) && d.status !== 'ARCHIVED'); };
  const findDealer = (q, ctx) => best(visibleDealers(), (d) => d.name + ' ' + d.code, q) || (ctx.dealerId && P.canSeeDealer(ctx.dealerId) ? P.get('dealerAccounts', ctx.dealerId) : null);
  const findPerson = (q, ctx) => { const people = P.svc.continuity.salespeople(); const p = best(people, (x) => P.userName(x.userId), q); return p ? p.userId : ctx.userId && people.some((x) => x.userId === ctx.userId) ? ctx.userId : null; };

  function trend(dealerId) {
    const m = P.svc.rev.monthly(dealerId, 6).slice(0, 5);
    const early = (m[0].revenue + m[1].revenue) / 2, late = (m[3].revenue + m[4].revenue) / 2;
    return { months: m, early, late, pct: early ? Math.round(((late - early) / early) * 100) : 0 };
  }
  const dim = (health, k) => (health.dimensions.find((d) => d.key === k) || { inputs: {} }).inputs;
  const factor = (dep, k) => (dep.factors.find((f) => f.key === k) || { inputs: {} }).inputs;

  function causesOf(d) {
    const health = P.svc.risk.health(d.id), dep = P.svc.risk.dependency(d.id);
    const service = dim(health, 'service'), ful = dim(health, 'fulfilment'), cont = factor(dep, 'continuity');
    const overdue = P.svc.fin.overdue(d.id), exposure = P.svc.fin.exposure(d.id);
    const monitor = P.find('retentionMonitoringCases', (m) => m.dealerAccountId === d.id);
    const ended = P.find('salesAssignments', (a) => a.dealerAccountId === d.id && a.role === 'PRIMARY' && a.status === 'ENDED' && P.daysBetween(a.effectiveTo) <= 120);
    const leaver = monitor ? monitor.departingUserId : ended ? ended.assigneeUserId : cont.primaryLeaving ? cont.primaryUserId : null;
    const days = cont.daysSinceInteraction || 0, late = cont.overdueCommitments || 0, noBackup = !factor(dep, 'backup').hasBackup;
    const list = [
      leaver ? { key: 'departure', weight: 32, params: { name: str(P.userName(leaver)) } } : null,
      service.openCases || service.overdueCases || service.qualityComplaints ? { key: 'service', weight: Math.min(30, 8 * (service.openCases || 0) + 10 * (service.overdueCases || 0) + 14 * (service.qualityComplaints || 0)), params: { open: num(service.openCases || 0), late: num(service.overdueCases || 0), quality: num(service.qualityComplaints || 0) } } : null,
      ful.deliveryComplaints || ful.failedDeliveries ? { key: 'fulfilment', weight: Math.min(26, 13 * ((ful.deliveryComplaints || 0) + (ful.failedDeliveries || 0))), params: { complaints: num(ful.deliveryComplaints || 0), failed: num(ful.failedDeliveries || 0) } } : null,
      overdue > 0 ? { key: 'financial', weight: 22, params: { overdue: money(overdue), exposure: money(exposure) } } : null,
      days > 30 ? { key: 'engagement', weight: Math.min(25, 10 + Math.round((days - 30) / 3)), params: { days: num(days) } } : null,
      !P.svc.reg.licenseValid(d.id) ? { key: 'license', weight: 20, params: {} } : null,
      late ? { key: 'commitments', weight: Math.min(20, 9 * late), params: { n: num(late) } } : null,
      dep.score >= 60 ? { key: 'dependency', weight: 14, params: { score: num(dep.score), noBackup: key(noBackup ? 'c.yes' : 'c.no') } } : null,
    ].filter(Boolean).sort((a, b) => b.weight - a.weight);
    return { list: list.length ? list : [{ key: 'external', weight: 10, params: {} }], noBackup, health };
  }

  function dealerDecline(q, ctx) {
    const d = findDealer(q, ctx);
    if (!d) {
      const falling = visibleDealers().filter((x) => x.status === 'ACTIVE').map((x) => ({ d: x, t: trend(x.id) })).filter((x) => x.t.pct <= -10).sort((a, b) => a.t.pct - b.t.pct).slice(0, 4);
      return { intent: 'dealer_decline', blocks: [{ t: 'p', key: falling.length ? 'ai.noDealer' : 'ai.noDecline' }], chips: falling.map((x) => ({ key: 'ai.q.decline', params: { dealer: x.d.name } })), confidence: 'MEDIUM' };
    }
    const tr = trend(d.id), c = causesOf(d), top = c.list.slice(0, 4);
    const playbook = top[0].key === 'departure' ? 'pb_departure' : ['service', 'fulfilment'].includes(top[0].key) ? 'pb_service' : 'pb_decline';
    const steps = [{ key: 'ai.d.p.visit' }].concat(top.filter((x) => P.i18n.has('ai.d.p.' + x.key)).map((x) => ({ key: 'ai.d.p.' + x.key })), c.noBackup ? [{ key: 'ai.d.p.backup' }] : [], [{ key: 'ai.d.p.case', params: { playbook: str((P.get('retentionPlaybooks', playbook) || {}).name || playbook) } }]);
    return {
      intent: 'dealer_decline', entity: d.id, confidence: c.health.dimensions.some((x) => x.source === 'IMPORT') ? 'MEDIUM' : 'HIGH',
      blocks: [
        { t: 'h', key: tr.pct <= -5 ? 'ai.d.head' : 'ai.d.stable', params: { dealer: str(d.name), pct: pct(tr.pct) } },
        { t: 'bars', title: 'ai.d.trend', rows: tr.months.map((m) => ({ label: m.month, value: m.revenue })) },
        { t: 'causes', title: 'ai.d.causes', items: top.map((x) => ({ key: 'ai.d.c.' + x.key, evidence: { key: 'ai.d.e.' + x.key, params: x.params }, weight: x.weight })) },
        { t: 'list', title: 'ai.d.plan', ordered: true, items: steps },
      ],
      sources: ['revenue', 'touchpoints', 'cases', 'receivables', 'commitments', 'assignments', 'licenses'],
      actions: [{ id: 'openCase', params: { dealerId: d.id } }, c.noBackup ? { id: 'backup', params: { dealerId: d.id } } : null, { id: 'visit', params: { dealerId: d.id } }, { id: 'dealer', params: { dealerId: d.id } }].filter(Boolean),
    };
  }

  function marketSizing(q) {
    const profiles = P.all('marketProfiles');
    const market = profiles.find((m) => m.words.some((w) => q.includes(w)));
    if (!market) return { intent: 'market_sizing', blocks: [{ t: 'p', key: 'ai.noMarket' }, { t: 'list', items: profiles.map((m) => ({ text: m.name })) }], confidence: 'LOW' };
    const cov = q.match(/(\d{1,2})\s*%/), fixed = q.match(/(\d{2,5})\s*(dai ly|dealers?)/);
    const coverage = cov ? Math.min(90, Number(cov[1])) : 25;
    const dealers = fixed ? Number(fixed[1]) : Math.round((market.outlets * coverage) / 100);
    const base = Math.ceil((dealers * 1.6) / 120), reps = Math.ceil((dealers * 1.8) / 120);
    const active = visibleDealers().filter((d) => d.status === 'ACTIVE');
    const perDealer = active.length ? P.sum(active, (d) => P.svc.rev.avg(d.id, 4)) / active.length : 0;
    return {
      intent: 'market_sizing', entity: market.id, confidence: 'LOW',
      blocks: [
        { t: 'h', key: 'ai.m.head', params: { market: str(market.name), reps: num(reps) } },
        { t: 'p', key: 'ai.m.lead', params: { coverage: num(fixed ? Math.round((dealers / market.outlets) * 100) : coverage), outlets: num(market.outlets), dealers: num(dealers) } },
        { t: 'facts', title: 'ai.m.team', rows: [
          ['ai.m.reps', key('ai.m.repsNote', { extra: num(reps - base) }), num(reps)], ['ai.m.managers', null, num(Math.ceil(reps / 7))],
          ['ai.m.care', null, num(Math.max(1, Math.ceil(dealers / 250)))], ['ai.m.vets', null, num(Math.max(1, Math.ceil(dealers / 300)))],
          ['ai.m.agents', null, num(Math.floor(reps * 0.3))], ['ai.m.perRep', null, num(Math.round(dealers / reps))], ['ai.m.revenue', null, money(Math.round(perDealer * dealers * 0.5))],
        ] },
        { t: 'list', title: 'ai.m.strategy', ordered: true, items: [{ key: 'ai.m.s1', params: { wave1: num(Math.max(2, Math.ceil(reps / 3))), top: num(Math.round(dealers * 0.1)) } }, { key: 'ai.m.s2', params: { dealers: num(dealers) } }, { key: 'ai.m.s3' }] },
        { t: 'list', title: 'ai.m.rules', items: [{ key: 'ai.m.r1' }, { key: 'ai.m.r2' }, { key: 'ai.m.r3' }, { key: 'ai.m.r4' }] },
      ],
      assumptions: [{ key: 'ai.m.a1', params: { coverage: num(coverage) } }, { key: 'ai.m.a2' }, { key: 'ai.m.a3' }, { key: 'ai.m.a4' }, { key: 'ai.m.a5' }],
      sources: ['market', 'revenue', 'assignments'],
      actions: [{ id: 'territory', params: { marketId: market.id } }],
    };
  }

  const OVERVIEW = /\b(rui ro|risk\w*|du phong|backup|san sang|ready|readiness|lien tuc|continuity|phu thuoc|depend\w*)\b/;
  const denied = (intent) => ({ intent, blocks: [{ t: 'p', key: 'ai.denied' }], confidence: 'HIGH', refused: true });

  function departureImpact(q, ctx) {
    if (!P.can('risk.read')) return denied('departure_impact');
    const userId = findPerson(q, ctx);
    if (!userId && OVERVIEW.test(q)) return overview();
    if (!userId) return { intent: 'departure_impact', blocks: [{ t: 'p', key: 'ai.noPerson' }], chips: P.svc.continuity.salespeople().slice(0, 3).map((p) => ({ key: 'ai.q.leave', params: { name: P.userName(p.userId) } })), confidence: 'HIGH' };
    const i = P.svc.continuity.personImpact(userId), name = str(P.userName(userId));
    const todo = [i.noBackup ? { key: 'ai.l.t1', params: { n: num(i.noBackup) } } : null, i.soleKnowledge ? { key: 'ai.l.t2', params: { n: num(i.soleKnowledge) } } : null, i.commitments ? { key: 'ai.l.t3', params: { n: num(i.commitments) } } : null].filter(Boolean);
    return {
      intent: 'departure_impact', entity: userId, confidence: 'MEDIUM',
      blocks: [
        { t: 'h', key: 'ai.l.head', params: { name, atStake: money(i.atStake) } },
        { t: 'p', key: 'ai.l.lead', params: { name, n: num(i.rows.length), revenue: money(i.revenue), score: num(i.score) } },
        { t: 'facts', title: 'ai.l.top', rows: i.rows.slice(0, 4).map((x) => [null, str(x.dealer.name + ' (' + x.readiness.score + '/100)'), money(x.atStake)]) },
        { t: 'list', title: 'ai.l.todo', ordered: true, items: todo.length ? todo : [{ key: 'ai.l.ok' }] },
      ],
      sources: ['assignments', 'readiness', 'revenue', 'touchpoints', 'commitments'],
      actions: [{ id: 'simulate', params: { userId } }],
    };
  }

  function overview() {
    if (!P.can('risk.read')) return denied('continuity_overview');
    const idx = P.svc.continuity.tenantIndex(), people = P.svc.continuity.salespeople().slice(0, 3), gaps = P.svc.continuity.gaps(idx.rows).slice(0, 3);
    return {
      intent: 'continuity_overview', confidence: 'MEDIUM',
      blocks: [
        { t: 'h', key: 'ai.o.head', params: { score: num(idx.score) } },
        { t: 'p', key: 'ai.o.lead', params: { exposed: money(idx.atStake), revenue: money(idx.revenue), noBackup: num(idx.noBackup) } },
        { t: 'facts', title: 'ai.o.people', rows: people.map((p) => [null, str(P.userName(p.userId) + ' (' + p.score + '/100)'), money(p.atStake)]) },
        { t: 'facts', title: 'ai.o.gaps', rows: gaps.map((g) => [null, key('cont.k.' + g.key), str(g.dealer.name)]) },
      ],
      sources: ['readiness', 'assignments', 'revenue', 'touchpoints'],
      actions: [{ id: 'cockpit', params: {} }],
    };
  }

  function handoverBrief(q, ctx) {
    const d = findDealer(q, ctx);
    if (!d) return { intent: 'handover_brief', blocks: [{ t: 'p', key: 'ai.noDealer' }], chips: visibleDealers().slice(0, 3).map((x) => ({ key: 'ai.q.brief', params: { dealer: x.name } })), confidence: 'HIGH' };
    const open = ['OPEN', 'IN_PROGRESS', 'OVERDUE'];
    const contacts = P.where('dealerContacts', (c) => c.dealerAccountId === d.id);
    const tps = P.where('relationshipTouchpoints', (t) => t.dealerAccountId === d.id).sort((a, b) => (a.occurredAt < b.occurredAt ? 1 : -1)).slice(0, 3);
    const commits = P.where('relationshipCommitments', (c) => c.dealerAccountId === d.id && open.includes(c.status));
    const orders = P.where('salesOrders', (o) => o.dealerAccountId === d.id && !['COMPLETED', 'CANCELLED'].includes(o.status));
    const cases = P.where('serviceCases', (c) => c.dealerAccountId === d.id && !['RESOLVED', 'CLOSED'].includes(c.status));
    const none = [{ key: 'ai.b.none' }];
    return {
      intent: 'handover_brief', entity: d.id, confidence: 'HIGH',
      blocks: [
        { t: 'h', key: 'ai.b.head', params: { dealer: str(d.name) } },
        { t: 'list', title: 'ai.b.who', items: contacts.length ? contacts.map((c) => ({ text: c.fullName + ' — ' + P.ts(c.contactType), note: c.isDecisionMaker ? { key: 'ai.b.decision' } : null })) : none },
        { t: 'list', title: 'ai.b.recent', items: tps.length ? tps.map((t) => ({ text: t.occurredAt.slice(0, 10) + '  ' + t.subject + ' (' + P.userName(t.performedBy) + ')' })) : none },
        { t: 'facts', title: 'ai.b.open', rows: [['ai.b.commitments', str(commits.map((c) => c.description).slice(0, 2).join('; ')), num(commits.length)], ['ai.b.orders', str(orders.map((o) => o.no).join(', ')), num(orders.length)], ['ai.b.cases', str(cases.map((c) => c.subject).slice(0, 1).join('')), num(cases.length)]] },
        { t: 'facts', title: 'ai.b.money', rows: [['dealer.exposure', null, money(P.svc.fin.exposure(d.id))], ['dealer.overdue', null, money(P.svc.fin.overdue(d.id))], ['cont.readiness', null, str(P.svc.continuity.readiness(d.id).score + '/100')]] },
      ],
      sources: ['contacts', 'touchpoints', 'commitments', 'orders', 'cases', 'receivables', 'readiness'],
      actions: [{ id: 'dealer', params: { dealerId: d.id } }],
    };
  }

  const help = () => ({ intent: 'help', blocks: [{ t: 'p', key: 'ai.help' }, { t: 'list', items: [1, 2, 3, 4, 5].map((n) => ({ key: 'ai.help.' + n })) }], confidence: 'HIGH' });

  const INTENTS = [
    { re: /\b(tom tat|summar\w*|brief|ban giao|handover|ke nhiem|successor)\b/, run: handoverBrief },
    { re: /\b(nghi viec|nghi|roi di|leaves?|left|resigns?|quits?|departs?)\b/, run: departureImpact },
    { re: /\b(thi truong|market|mo rong|expand|enter|bao nhieu nhan vien|how many (sales|rep)\w*|mien bac|north\w*|mien trung|tay nguyen|tuyen)\b/, run: marketSizing },
    { re: /\b(giam|sut|drop\w*|declin\w*|fall\w*|falling|tai sao|vi sao|why|nguyen nhan|giu chan|retain|keep|mat khach|churn)\b/, run: dealerDecline },
    { re: OVERVIEW, run: overview },
  ];
  function answer(text, ctx) {
    const q = P.norm(text);
    const intent = INTENTS.find((i) => i.re.test(q));
    return intent ? intent.run(q, ctx || {}) : help();
  }

  const mine = () => P.where('assistantMessages', (m) => m.userId === P.session.userId).slice().reverse();
  // the question text stays with the user; the audit trail keeps only intent and entity
  function ask(text, ctx) {
    let result = null;
    P.cmd('assistant.ask', () => {
      P.requireCan('assistant.use');
      result = answer(text, ctx);
      P.insert('assistantMessages', { userId: P.session.userId, role: 'user', text });
      P.insert('assistantMessages', { userId: P.session.userId, role: 'assistant', answer: result });
      P.trace.span('assistant.ground ' + result.intent, 18);
      P.audit('ASSISTANT_QUERY', 'assistant', result.entity || null, { intent: result.intent, refused: !!result.refused });
    });
    return result;
  }

  const visitTask = (d) => P.cmd('assistant.visitTask', () => {
    const t = P.get('territories', d.territoryId), owner = (t && t.managerUserId) || P.session.userId;
    P.insert('salesTasks', { title: P.t('ai.visitTask', { dealer: d.name }), dealerAccountId: d.id, dueDate: P.days(7), assigneeUserId: owner, status: 'OPEN', source: 'ASSISTANT' });
    P.audit('ASSISTANT_ACTION', 'dealerAccount', d.id, { action: 'visit' });
    UI.toast(P.t('cont.taskCreated', { name: P.userName(owner) }));
  });
  const ACTIONS = {
    openCase: { label: () => P.t('ai.act.openCase'), perm: 'retention.create', run: (p) => UI.confirm({ title: P.t('ai.act.openCase'), text: P.labelOf('dealerAccounts', p.dealerId), onYes: () => { let rc; P.cmd('assistant.openCase', () => { P.requireCan('retention.create'); rc = P.svc.risk.openCase({ dealerAccountId: p.dealerId, trigger: 'MANUAL', manual: true, sourceType: 'assistant' }); P.audit('ASSISTANT_ACTION', 'dealerAccount', p.dealerId, { action: 'openCase' }); }); if (rc) P.go(P.href('retentionCase', rc.id)); } }) },
    backup: { label: () => P.t('ai.act.backup'), perm: 'assignment.create', run: (p) => P.dnm.assignDialog({ dealerAccountId: p.dealerId, role: 'BACKUP', reason: 'WORKLOAD' }) },
    visit: { label: () => P.t('ai.act.visit'), perm: 'activity.create', run: (p) => visitTask(P.get('dealerAccounts', p.dealerId)) },
    dealer: { label: () => P.t('ai.act.dealer'), run: (p) => P.go(P.href('dealerAccount', p.dealerId)) },
    simulate: { label: () => P.t('ai.act.simulate'), perm: 'risk.read', run: (p) => P.go('#/portal/continuity/simulate/' + p.userId) },
    cockpit: { label: () => P.t('ai.act.cockpit'), perm: 'risk.read', run: () => P.go('#/portal/continuity') },
    territory: { label: (p) => P.t('ai.act.territory', { market: P.L(P.get('marketProfiles', p.marketId).name) }), perm: 'territory.create', run: (p) => { const m = P.get('marketProfiles', p.marketId); UI.confirm({ title: P.t('ai.act.territory', { market: P.L(m.name) }), onYes: () => P.cmd('assistant.territory', () => { P.requireCan('territory.create'); if (P.find('territories', (t) => t.code === m.code)) P.fail('TERRITORY_EXISTS'); P.insert('territories', { code: m.code, name: m.name, managerUserId: null }); P.audit('ASSISTANT_ACTION', 'territory', m.code, { action: 'territory' }); UI.toast(P.t('ai.act.done')); }) }); } },
  };

  const line = (it) => (it.text != null ? [P.L(it.text), it.note ? h('span', { class: 'muted' }, '  (' + show(key(it.note.key, it.note.params)) + ')') : null] : show(key(it.key, it.params)));
  const BLOCKS = {
    h: (b) => h('h3', { class: 'ai-h' }, show(key(b.key, b.params))),
    p: (b) => h('p', null, show(key(b.key, b.params))),
    list: (b) => [b.title ? h('h4', null, P.t(b.title)) : null, h(b.ordered ? 'ol' : 'ul', { class: 'ai-list' }, b.items.map((it) => h('li', null, line(it))))],
    facts: (b) => [b.title ? h('h4', null, P.t(b.title)) : null, h('table', { class: 'ai-facts' }, h('tbody', null, b.rows.map((r) => h('tr', null, h('td', null, r[0] ? P.t(r[0]) : show(r[1]), r[0] && r[1] ? h('div', { class: 'hint' }, show(r[1])) : null), h('td', { class: 'r' }, show(r[2]))))))],
    bars: (b) => [h('h4', null, P.t(b.title)), UI.bars(b.rows, { fmt: P.fmt.compact })],
    causes: (b) => [h('h4', null, P.t(b.title)), h('ol', { class: 'ai-list' }, b.items.map((c) => h('li', null, h('strong', null, P.t(c.key)), h('div', { class: 'ai-weight' }, h('div', { style: 'width:' + Math.min(100, c.weight * 3) + '%' })), h('div', { class: 'hint' }, P.t('ai.evidence') + ': ' + show(key(c.evidence.key, c.evidence.params))))))],
  };
  function bubble(m, send) {
    if (m.role === 'user') return h('div', { class: 'ai-msg ai-user' }, m.text);
    const a = m.answer;
    const acts = (a.actions || []).filter((x) => ACTIONS[x.id] && P.can(ACTIONS[x.id].perm));
    return h('div', { class: 'ai-msg ai-bot' },
      a.blocks.map((b) => BLOCKS[b.t](b)),
      a.chips && a.chips.length ? h('div', { class: 'ai-chips' }, a.chips.map((c) => { const text = P.t(c.key, c.params); return UI.btn(text, () => send(text), 'ghost'); })) : null,
      a.assumptions ? [h('h4', null, P.t('ai.assumptions')), h('ul', { class: 'ai-list hint' }, a.assumptions.map((x) => h('li', null, show(key(x.key, x.params)))))] : null,
      acts.length ? [h('h4', null, P.t('ai.actions')), h('div', { class: 'ai-chips' }, acts.map((x) => UI.btn(ACTIONS[x.id].label(x.params), () => ACTIONS[x.id].run(x.params), 'primary')))] : null,
      a.sources ? h('div', { class: 'ai-foot' }, h('div', null, P.t('ai.sources') + ': ' + a.sources.map((s) => P.t('ai.src.' + s)).join(', ')), h('div', null, P.t('ai.confidence') + ': ' + P.t('ai.conf.' + a.confidence)), h('div', null, P.t('ai.advisory'))) : null);
  }

  function context() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const ctx = {};
    if (parts[1] === 'dealers' && parts[2]) ctx.dealerId = parts[2];
    if (parts[1] === 'employees' && parts[2]) ctx.userId = (P.get('employees', parts[2]) || {}).userId;
    if (parts[1] === 'continuity' && parts[3]) ctx.userId = parts[3];
    return ctx;
  }
  function suggestions(ctx) {
    const d = ctx.dealerId ? P.get('dealerAccounts', ctx.dealerId) : visibleDealers().find((x) => x.id === 'd5') || visibleDealers()[0];
    const risk = P.can('risk.read'), person = risk ? P.svc.continuity.salespeople()[0] : null;
    return [
      P.can('report.read') ? P.t('ai.q.market') : null,
      d ? P.t('ai.q.decline', { dealer: d.name }) : null,
      person ? P.t('ai.q.leave', { name: P.userName(ctx.userId || person.userId) }) : null,
      risk ? P.t('ai.q.overview') : null,
      d ? P.t('ai.q.brief', { dealer: d.name }) : null,
    ].filter(Boolean);
  }

  function chat(compact) {
    const ctx = context(), msgs = mine();
    const send = (text) => { if (text && text.trim()) ask(text.trim(), ctx); };
    const input = h('input', { class: 'inp', type: 'text', placeholder: P.t('ai.placeholder'), 'aria-label': P.t('ai.title'), 'data-focus': 'ai-input' });
    const form = h('form', { class: 'ai-form', onsubmit: (e) => { e.preventDefault(); P.keepFocus('ai-input', input); send(input.value); } }, input, h('button', { class: 'btn btn-primary', type: 'submit' }, P.icon('send'), P.t('ai.send')));
    const log = h('div', { class: 'ai-log', id: 'ai-log' }, UI.note(P.t('ai.proto'), 'warn'), msgs.length ? msgs.map((m) => bubble(m, send)) : h('p', { class: 'muted' }, P.t('ai.sub')));
    setTimeout(() => { const el = document.getElementById('ai-log'); if (el) el.scrollTop = el.scrollHeight; }, 0);
    return h('div', { class: 'ai-chat' + (compact ? ' compact' : '') }, log,
      compact && msgs.length ? null : h('div', { class: 'ai-suggest' }, h('span', { class: 'hint' }, P.t('ai.try')), h('div', { class: 'ai-chips' }, suggestions(ctx).map((s) => UI.btn(s, () => send(s), 'ghost')))),
      form);
  }
  const clear = () => P.cmd('assistant.clear', () => { for (const m of mine()) P.remove('assistantMessages', m.id); });

  P.svc.assistant = { answer, ask, messages: mine, actions: ACTIONS };

  P.page({ path: 'assistant', perm: 'assistant.use', nav: { section: 'home', order: 0.2, label: 'nav.assistant' }, render: () => UI.page({ title: P.t('ai.title'), subtitle: P.t('ai.sub'), actions: [UI.btn(P.t('ai.clear'), clear, 'ghost')], body: UI.section(null, chat(false)) }) });

  // floating launcher and drawer on every portal page
  (P.portalExtras = P.portalExtras || []).push(() => {
    if (!P.can('assistant.use') || location.hash.startsWith('#/portal/assistant')) return null;
    const open = P.vs('ai.open', false);
    const toggle = (v) => { P.vsSet('ai.open', v); P.render(); };
    if (!open) return h('button', { type: 'button', class: 'ai-fab', 'aria-label': P.t('ai.open'), onclick: () => toggle(true) }, P.icon('sparkles'), h('span', null, P.t('ai.open')));
    return h('aside', { class: 'ai-drawer', 'aria-label': P.t('ai.title') },
      h('header', null, h('strong', { class: 'ai-title' }, h('span', { class: 'ai-avatar' }, P.icon('sparkles')), P.t('ai.title')), h('div', { class: 'actions' }, UI.link(P.t('ai.fullPage'), '#/portal/assistant'), UI.btn(P.t('ai.close'), () => toggle(false), 'ghost'))),
      chat(true));
  });
})(window.P);
