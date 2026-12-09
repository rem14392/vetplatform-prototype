(function (P) {
  const h = P.h;
  P.i18n.add({
    'tour.start': ['Demo có hướng dẫn', 'Guided demo'],
    'tour.startHint': ['Đi qua 10 màn hình chính theo đúng câu chuyện. Toàn bộ menu vẫn dùng được bất cứ lúc nào.', 'Walk through the 10 key screens in story order. The full menu stays usable at any time.'],
    'tour.step': ['Bước {n}/{total}', 'Step {n} of {total}'],
    'tour.prev': ['Trước', 'Back'],
    'tour.next': ['Tiếp', 'Next'],
    'tour.done': ['Kết thúc', 'Finish'],
    'tour.exit': ['Thoát hướng dẫn', 'Leave the tour'],
    'tour.again': ['Mở lại màn hình của bước này', 'Reopen this step’s screen'],
  });

  const L = (vi, en) => ({ vi, en });
  const OWNER = 'u4_owner';
  const TOURS = {
    t4: [
      { user: OWNER, hash: '#/portal', title: L('Con số đầu tiên lãnh đạo thấy', 'The first number management sees'),
        say: L('Chỉ số liên tục khách hàng: bao nhiêu doanh thu đang phụ thuộc vào đúng một nhân viên. Ba thẻ lớn bên dưới là việc cần xử lý trước.', 'The customer continuity index: how much revenue depends on exactly one salesperson. The three large cards below are what to act on first.') },
      { user: OWNER, hash: '#/portal/continuity', title: L('Rủi ro được đo, không phải đoán', 'Risk is measured, not guessed'),
        say: L('Doanh thu theo người phụ trách, đại lý chưa có người dự phòng và xu hướng 12 tháng. Mọi con số đều giải thích được.', 'Revenue by person in charge, dealers with no backup and the 12-month trend. Every figure can be explained.') },
      { user: OWNER, hash: '#/portal/dealers', title: L('Rủi ro dồn vào một người', 'The risk sits with one person'),
        say: L('Bốn đại lý rủi ro cao nhất đều do Trần Gia Huy phụ trách một mình. Nhân viên chỉ được phân công có thời hạn, không bao giờ sở hữu đại lý.', 'The four riskiest dealers are all handled by Trần Gia Huy alone. Staff are assigned for a period; nobody ever owns a dealer.') },
      { user: OWNER, hash: '#/portal/dealers/l4d1', title: L('Hồ sơ 360 thuộc về công ty', 'The 360° record belongs to the company'),
        say: L('Liên hệ, lịch sử làm việc, cam kết và công nợ được lưu trên đại lý, không nằm trong điện thoại của ai. Thẻ Rủi ro giải thích từng yếu tố.', 'Contacts, history, commitments and debt are stored on the dealer, not in anyone’s phone. The Risk tab explains each factor.') },
      { user: OWNER, hash: '#/portal/continuity/simulate/u4_s1', title: L('Nếu Huy nghỉ việc ngày mai?', 'What if Huy left tomorrow?'),
        say: L('Mô phỏng trước khi chuyện xảy ra: doanh thu có nguy cơ, đại lý không có người dự phòng và việc nên làm ngay.', 'Simulate it before it happens: revenue at risk, dealers with no backup and what to do now.') },
      { user: 'u4_s1', app: 'mobile', hash: '#/mobile', title: L('Ứng dụng của nhân viên kinh doanh', 'The salesperson’s app'),
        say: L('Mỗi lần thăm, cuộc gọi và lời hứa được ghi vào hồ sơ đại lý ngay tại chỗ, kể cả khi mất sóng.', 'Every visit, call and promise is recorded on the dealer record on the spot, even offline.') },
      { user: 'u4_d5', app: 'dealer', hash: '#/dealer', title: L('Đại lý gắn với công ty, không chỉ với một người', 'The dealer is tied to the company, not one person'),
        say: L('Cổng đại lý: đơn hàng, giao hàng, hóa đơn, điểm thưởng và cả đội ngũ LaSan phục vụ họ, không chỉ một nhân viên.', 'The dealer portal: orders, deliveries, invoices, loyalty points and the whole LaSan team serving them, not one salesperson.') },
      { user: 'u4_d5', app: 'store', hash: '#/store', title: L('Phần mềm cửa hàng cho đại lý', 'Store software for the dealer'),
        say: L('Bán hàng tại quầy, tồn kho theo lô và hạn dùng, sổ công nợ. Dữ liệu thuộc về cửa hàng; chỉ chia sẻ số bán ra khi đại lý đồng ý.', 'Counter sales, stock by lot and expiry, and a credit book. The data belongs to the shop; sell-out is shared only with its consent.') },
      { user: OWNER, hash: '#/portal/delivery-map', title: L('Giao hàng theo thời gian thực', 'Deliveries in real time'),
        say: L('Xe của công ty và đơn của Viettel Post, GHN, GHTK trên một bản đồ. Nhấn ×60 để xe chạy nhanh hơn khi trình bày.', 'Company trucks and Viettel Post, GHN and GHTK parcels on one map. Press ×60 to speed them up while presenting.') },
      { user: OWNER, hash: '#/portal', title: L('Mục tiêu: chỉ số từ 75 trở lên', 'Goal: an index of 75 or more'),
        say: L('Thêm người dự phòng, cho kỹ thuật viên ghé thăm, mời đại lý vào cổng: mỗi việc làm chỉ số tăng ngay trên màn hình này.', 'Add a backup, send a technician, invite the dealer to the portal: each step raises the index right on this screen.') },
    ],
  };

  const KEY = 'vp.tour';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked */ } };

  function open(tenantId, i) {
    const step = TOURS[tenantId][i];
    write({ tenantId, i });
    P.session.signedOut = false;
    P.session.userId = step.user;
    P.session.tenantId = tenantId;
    P.session.app = step.app || 'portal';
    P.auth.persist();
    if (location.hash === step.hash) P.render(); else location.hash = step.hash;
  }

  function panel() {
    const s = read();
    const steps = s && TOURS[s.tenantId];
    if (!steps || !steps[s.i]) return null;
    const step = steps[s.i], last = s.i === steps.length - 1;
    const exit = () => { write(null); P.render(); };
    return h('aside', { class: 'tour' + (P.session.app === 'portal' ? '' : ' tour-right'), 'aria-label': P.t('tour.start'), 'aria-live': 'polite' },
      h('div', { class: 'tour-top' }, h('span', { class: 'tour-n' }, P.t('tour.step', { n: s.i + 1, total: steps.length })),
        h('button', { type: 'button', class: 'tour-x', 'aria-label': P.t('tour.exit'), title: P.t('tour.exit'), onclick: exit }, P.icon('close'))),
      h('div', { class: 'tour-bar' }, h('span', { style: 'width:' + Math.round(((s.i + 1) / steps.length) * 100) + '%' })),
      h('strong', { class: 'tour-title' }, P.L(step.title)),
      h('p', null, P.L(step.say)),
      h('div', { class: 'tour-acts' },
        h('button', { type: 'button', class: 'btn btn-ghost', disabled: s.i === 0, onclick: () => open(s.tenantId, s.i - 1) }, P.t('tour.prev')),
        location.hash === step.hash ? null : h('button', { type: 'button', class: 'btn btn-ghost', onclick: () => open(s.tenantId, s.i) }, P.t('tour.again')),
        h('button', { type: 'button', class: 'btn btn-primary', onclick: last ? exit : () => open(s.tenantId, s.i + 1) }, P.t(last ? 'tour.done' : 'tour.next'))));
  }

  P.tour = {
    has: (tenantId) => !!TOURS[tenantId],
    start: (tenantId) => open(tenantId, 0),
    active: () => !!read(),
    panel,
    steps: (tenantId) => TOURS[tenantId] || [],
  };
})(window.P);
