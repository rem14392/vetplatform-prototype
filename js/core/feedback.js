(function (P) {
  const UI = P.ui, h = P.h;
  P.i18n.add({
    'fb.button': ['Góp ý', 'Feedback'],
    'fb.title': ['Góp ý cho màn hình này', 'Feedback on this screen'],
    'fb.screen': ['Màn hình', 'Screen'],
    'fb.kind': ['Loại góp ý', 'Kind'],
    'fb.k.IDEA': ['Ý tưởng', 'Idea'],
    'fb.k.PROBLEM': ['Chưa đúng hoặc khó dùng', 'Wrong or hard to use'],
    'fb.k.QUESTION': ['Câu hỏi', 'Question'],
    'fb.k.LIKE': ['Thích điều này', 'Like this'],
    'fb.text': ['Nội dung', 'Comment'],
    'fb.placeholder': ['Điều gì cần thay đổi, bổ sung hoặc chưa rõ?', 'What should change, be added or is unclear?'],
    'fb.by': ['Người góp ý (không bắt buộc)', 'Your name (optional)'],
    'fb.save': ['Lưu góp ý', 'Save feedback'],
    'fb.saved': ['Đã ghi nhận góp ý. Cảm ơn anh/chị!', 'Feedback saved. Thank you!'],
    'fb.required': ['Vui lòng nhập nội dung góp ý.', 'Please write a comment.'],
    'fb.list': ['Góp ý đã thu thập', 'Collected feedback'],
    'fb.listBtn': ['Góp ý ({n})', 'Feedback ({n})'],
    'fb.export': ['Xuất CSV', 'Export CSV'],
    'fb.clear': ['Xóa tất cả', 'Clear all'],
    'fb.clearConfirm': ['Xóa toàn bộ {n} góp ý trên trình duyệt này? Không thể hoàn tác. Hãy xuất CSV trước nếu cần giữ lại.', 'Delete all {n} comments from this browser? This cannot be undone. Export a CSV first if you need them.'],
    'fb.empty': ['Chưa có góp ý nào.', 'No feedback yet.'],
    'fb.note': ['Góp ý được lưu trên trình duyệt này, không bị xóa khi đặt lại dữ liệu mẫu.', 'Feedback is kept in this browser and survives Reset sample data.'],
    'fb.c.at': ['Thời điểm', 'When'],
    'fb.c.as': ['Đang xem với vai trò', 'Viewed as'],
    'fb.c.app': ['Ứng dụng', 'App'],
    'fb.c.route': ['Đường dẫn', 'Route'],
    'fb.c.lang': ['Ngôn ngữ', 'Language'],
  });

  const KEY = 'vp.feedback', BY = 'vp.feedbackBy';
  const KINDS = ['IDEA', 'PROBLEM', 'QUESTION', 'LIKE'];
  const read = (k, fallback) => { try { const v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { UI.toast(String(e && e.message), 'bad'); } };
  const roleOf = (u) => { const m = (u.memberships || []).find((x) => x.tenantId === P.session.tenantId) || (u.memberships || [])[0]; return m ? m.roles.map((r) => P.tAny(['role.' + r])).join(', ') : ''; };

  // the visible page heading names the screen better than the route does
  const screenName = () => {
    const heading = document.querySelector ? document.querySelector('#content h1') : null;
    return (heading && heading.textContent.trim()) || document.title || location.hash;
  };

  P.feedback = {
    all: () => read(KEY, []),
    add({ kind, text, by, screen }) {
      const body = String(text || '').trim();
      if (!body) return null;
      const me = P.me();
      const entry = { id: 'fb' + Date.now().toString(36), at: new Date().toISOString(), screen: screen || screenName(), route: location.hash || '#/', app: P.session.app, tenant: P.tenant().name || '', userName: me.name || '', role: roleOf(me), locale: P.locale, kind: KINDS.includes(kind) ? kind : 'IDEA', text: body, by: String(by || '').trim() };
      write(KEY, P.feedback.all().concat(entry));
      write(BY, entry.by);
      return entry;
    },
    clear: () => write(KEY, []),
    columns: () => [
      { label: P.t('fb.c.at'), text: (r) => P.fmt.datetime(r.at) },
      { label: P.t('fb.screen'), text: (r) => r.screen },
      { label: P.t('fb.kind'), text: (r) => P.t('fb.k.' + r.kind) },
      { label: P.t('fb.text'), text: (r) => r.text },
      { label: P.t('fb.by'), text: (r) => r.by },
      { label: P.t('fb.c.as'), text: (r) => r.userName + (r.role ? ' (' + r.role + ')' : '') },
      { label: P.t('fb.c.app'), text: (r) => P.t('app.' + r.app) },
      { label: P.t('fb.c.lang'), text: (r) => r.locale },
      { label: P.t('fb.c.route'), text: (r) => r.route },
    ],
    csv() {
      const cols = P.feedback.columns(), esc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      return [cols.map((c) => esc(c.label)).join(',')].concat(P.feedback.all().map((r) => cols.map((c) => esc(c.text(r))).join(','))).join('\r\n');
    },
  };

  function download() {
    if (typeof Blob === 'undefined' || !URL.createObjectURL) return;
    const a = h('a', { href: URL.createObjectURL(new Blob(['﻿' + P.feedback.csv()], { type: 'text/csv' })), download: 'feedback-' + P.today() + '.csv' });
    document.body.appendChild(a); a.click(); a.remove();
  }

  P.feedback.open = () => {
    const screen = screenName();
    let kind = 'IDEA';
    const kinds = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': P.t('fb.kind') });
    const drawKinds = () => {
      kinds.textContent = '';
      for (const k of KINDS) kinds.appendChild(h('button', { type: 'button', role: 'radio', 'aria-checked': k === kind ? 'true' : 'false', class: 'chip' + (k === kind ? ' on' : ''), onclick: () => { kind = k; drawKinds(); } }, P.t('fb.k.' + k)));
    };
    drawKinds();
    const text = h('textarea', { id: 'fb-text', class: 'inp', rows: 5, placeholder: P.t('fb.placeholder') });
    const by = h('input', { id: 'fb-by', class: 'inp', type: 'text', value: read(BY, ''), autocomplete: 'name' });
    const error = h('p', { class: 'fb-error', role: 'alert' });
    const save = () => {
      if (!P.feedback.add({ kind, text: text.value, by: by.value, screen })) { error.textContent = P.t('fb.required'); text.focus(); return; }
      UI.close();
      UI.toast(P.t('fb.saved'));
      P.render();
    };
    UI.modal({
      title: P.t('fb.title'),
      body: h('div', { class: 'fb-form' },
        h('p', { class: 'fb-screen' }, P.icon('layout'), h('span', null, P.t('fb.screen') + ': '), h('strong', null, screen)),
        h('div', { class: 'field' }, h('span', { class: 'si-label' }, P.t('fb.kind')), kinds),
        h('div', { class: 'field' }, h('label', { for: 'fb-text' }, P.t('fb.text')), text, error),
        h('div', { class: 'field' }, h('label', { for: 'fb-by' }, P.t('fb.by')), by)),
      footer: [UI.btn(P.t('c.cancel'), () => UI.close(), 'ghost'), UI.btn(P.t('fb.save'), save, 'primary')],
    });
    text.focus();
  };

  P.feedback.review = () => {
    const rows = P.feedback.all().slice().reverse();
    const item = (r) => h('li', { class: 'fb-item fb-' + r.kind.toLowerCase() },
      h('div', { class: 'fb-meta' }, h('span', { class: 'fb-kind' }, P.t('fb.k.' + r.kind)), h('strong', null, r.screen), h('span', { class: 'muted' }, P.fmt.datetime(r.at))),
      h('p', null, r.text),
      h('small', { class: 'muted' }, [r.by, P.t('fb.c.as') + ': ' + r.userName + (r.role ? ' (' + r.role + ')' : '')].filter(Boolean).join(' · ')));
    UI.modal({
      title: P.t('fb.list'),
      wide: true,
      body: [h('p', { class: 'muted' }, P.t('fb.note')), rows.length ? h('ul', { class: 'fb-list' }, rows.map(item)) : UI.empty(P.t('fb.empty'), null, { icon: 'message' })],
      footer: [
        rows.length ? UI.btn(P.t('fb.clear'), () => UI.confirm({ text: P.t('fb.clearConfirm', { n: rows.length }), danger: true, onYes: () => { P.feedback.clear(); UI.close(); P.render(); } }), 'ghost') : null,
        UI.btn(P.t('fb.export'), download, 'primary', { disabled: !rows.length }),
      ],
    });
  };

  P.feedback.button = (cls) => h('button', { type: 'button', class: 'fb-btn' + (cls ? ' ' + cls : ''), title: P.t('fb.title'), onclick: P.feedback.open }, P.icon('message'), h('span', null, P.t('fb.button')));
})(window.P);
