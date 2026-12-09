(function (P) {
  const UI = P.ui, h = P.h, S = (...a) => P.svgEl(...a);
  P.i18n.add({
    'nav.dealerMap': ['Bản đồ đại lý', 'Dealer map'],
    'map.sub': ['Mỗi chấm là một đại lý; chấm càng lớn doanh số càng cao. Màu cho biết đại lý sẽ được giữ tốt đến đâu nếu người phụ trách chính nghỉ ngày mai.', 'Each dot is a dealer; bigger means more sales. The colour shows how well the dealer would be kept if its primary salesperson left tomorrow.'],
    'map.subNoRisk': ['Mỗi chấm là một đại lý; chấm càng lớn doanh số càng cao.', 'Each dot is a dealer; bigger means more sales.'],
    'map.south': ['Miền Nam', 'The South'], 'map.all': ['Cả nước', 'Whole country'],
    'map.allRegions': ['Mọi khu vực', 'All regions'],
    'map.lg.good': ['Sẵn sàng (≥ 75)', 'Ready (75+)'], 'map.lg.warn': ['Một phần (50–74)', 'Partly (50–74)'], 'map.lg.bad': ['Chưa sẵn sàng (< 50)', 'Not ready (under 50)'], 'map.lg.off': ['Ngừng giao dịch', 'Not trading'],
    'map.plant': ['Nhà máy', 'Plant'], 'map.schematic': ['Bản đồ minh họa, không theo tỷ lệ chính xác', 'Schematic map, not to exact scale'],
    'map.byRegion': ['Doanh thu có nguy cơ theo khu vực', 'Revenue at risk by region'],
    'map.pick': ['Chọn một chấm trên bản đồ để xem đại lý.', 'Pick a dot on the map to see the dealer.'],
    'map.primary': ['Phụ trách chính', 'Primary'],
    'map.ifLeft': ['Nếu {name} nghỉ ngày mai', 'If {name} left tomorrow'],
    'map.open': ['Mở hồ sơ đại lý', 'Open dealer'],
    'map.hs': ['QĐ. Hoàng Sa', 'Hoàng Sa Is.'], 'map.ts': ['QĐ. Trường Sa', 'Trường Sa Is.'],
  });

  // simplified mainland outline, [lng, lat]
  const OUTLINE = [[102.14, 22.4], [102.48, 22.77], [103.03, 22.44], [103.52, 22.6], [104.01, 22.52], [104.36, 22.7], [104.8, 22.82], [105.33, 23.36], [105.85, 22.97], [106.25, 22.97], [106.69, 22.87], [106.55, 22.35], [106.7, 21.97], [107.35, 21.6], [107.98, 21.54],
    [107.4, 21.25], [106.8, 20.8], [106.6, 20.45], [106.2, 20.0], [105.95, 19.65], [105.75, 19.1], [105.78, 18.75], [105.9, 18.45], [106.3, 18.05], [106.55, 17.55], [106.9, 17.1], [107.35, 16.7], [107.8, 16.35], [108.2, 16.05], [108.55, 15.6], [108.85, 15.25], [109.05, 14.5], [109.25, 13.75], [109.3, 13.1], [109.45, 12.6], [109.2, 12.25], [109.2, 11.85], [109.05, 11.55], [108.85, 11.3], [108.55, 11.05], [108.05, 10.8], [107.55, 10.55], [107.08, 10.33], [106.75, 10.05], [106.65, 9.8], [106.4, 9.55], [106.2, 9.35], [105.75, 9.2], [105.35, 8.85], [104.75, 8.58],
    [104.8, 8.9], [104.85, 9.4], [104.95, 9.85], [105.1, 10.05], [104.95, 10.25], [104.6, 10.3], [104.45, 10.42], [104.95, 10.65], [105.1, 10.95], [105.45, 10.95], [105.85, 10.85], [106.15, 10.95], [106.2, 11.25], [105.88, 11.75], [106.4, 11.97], [106.8, 12.1], [107.4, 12.25], [107.55, 12.45], [107.5, 12.8], [107.6, 13.1], [107.45, 13.6], [107.45, 14.2], [107.55, 14.7],
    [107.5, 15.2], [107.2, 15.8], [107.4, 16.1], [107.15, 16.25], [106.75, 16.45], [106.6, 16.62], [106.55, 16.95], [106.2, 17.3], [106.0, 17.65], [105.65, 17.95], [105.55, 18.2], [105.2, 18.55], [104.5, 18.95], [103.9, 19.3], [104.3, 19.7], [104.55, 20.0], [104.65, 20.35], [104.35, 20.45], [103.7, 20.65], [103.25, 20.8], [102.9, 21.2], [102.85, 21.7], [102.6, 21.95], [102.15, 22.2]];
  const ISLANDS = [{ at: [103.97, 10.23], rx: 0.13, ry: 0.22 }, { at: [106.6, 8.68], rx: 0.05, ry: 0.04 }];
  const ARCHIPELAGOS = [{ key: 'map.hs', at: [112.0, 16.5], dots: [[0, 0], [0.4, 0.25], [-0.35, 0.3], [0.2, -0.35], [0.65, -0.1]] }, { key: 'map.ts', at: [114.2, 9.9], dots: [[0, 0], [0.5, 0.5], [-0.4, 0.7], [0.8, -0.4], [-0.6, -0.5], [0.3, 1.1]] }];
  const CITIES = [['Hà Nội', 105.85, 21.03], ['Đà Nẵng', 108.2, 16.05], ['TP. Hồ Chí Minh', 106.66, 10.76], ['Cần Thơ', 105.78, 10.03], ['Buôn Ma Thuột', 108.04, 12.67]];
  const PLANT = [106.5, 10.85];
  P.geo = { OUTLINE, CITIES };
  const VIEWS = { south: { lng: [103.6, 109.7], lat: [8.3, 13.3] }, all: { lng: [101.8, 115.4], lat: [8.2, 23.6] } };

  const level = (score) => (score >= 75 ? 'good' : score >= 50 ? 'warn' : 'bad');
  const trading = (d) => ['ACTIVE', 'REACTIVATED'].includes(d.status);

  function dealerRows() {
    const ids = P.visibleDealerIds();
    const cont = P.svc.continuity;
    const withRisk = cont && P.can('risk.read');
    return P.where('dealerAccounts', (d) => ids.has(d.id) && d.lat != null && d.lng != null).map((d) => {
      const revenue = Math.round(P.svc.rev.avg(d.id, 4));
      const score = withRisk && trading(d) ? cont.readiness(d.id).score : null;
      return { dealer: d, revenue, score, atStake: score == null ? 0 : Math.round(revenue * (1 - score / 100)), kind: !trading(d) ? 'off' : score == null ? 'brand' : level(score) };
    });
  }

  function mapSvg(rows, view, selectedId, onPick) {
    const v = VIEWS[view];
    const W = 640, k = W / (v.lng[1] - v.lng[0]), H = Math.round((v.lat[1] - v.lat[0]) * k);
    const x = (lng) => (lng - v.lng[0]) * k, y = (lat) => (v.lat[1] - lat) * k;
    const d = OUTLINE.map((p, i) => (i ? 'L' : 'M') + x(p[0]).toFixed(1) + ' ' + y(p[1]).toFixed(1)).join(' ') + ' Z';
    const maxRev = Math.max(1, ...rows.map((r) => r.revenue));
    const radius = (r) => (view === 'all' ? 3 : 6) + (view === 'all' ? 6 : 14) * Math.sqrt(r.revenue / maxRev);
    const dots = rows.slice().sort((a, b) => b.revenue - a.revenue).map((r) => {
      const label = r.dealer.name + ', ' + r.dealer.province + (r.score != null ? ', ' + r.score + '/100' : '');
      const c = S('circle', { cx: x(r.dealer.lng), cy: y(r.dealer.lat), r: radius(r), class: 'map-dot map-' + r.kind + (r.dealer.id === selectedId ? ' on' : ''), tabindex: 0, role: 'button', 'aria-label': label, 'aria-pressed': r.dealer.id === selectedId ? 'true' : 'false' }, S('title', null, label));
      c.addEventListener('click', () => onPick(r.dealer.id));
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(r.dealer.id); } });
      return c;
    });
    const sel = rows.find((r) => r.dealer.id === selectedId);
    const fs = view === 'all' ? 9 : 11;
    return S('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'map-svg', role: 'group', 'aria-label': P.t('nav.dealerMap') },
      S('rect', { x: 0, y: 0, width: W, height: H, class: 'map-sea' }),
      S('path', { d, class: 'map-land' }),
      ISLANDS.map((i) => S('ellipse', { cx: x(i.at[0]), cy: y(i.at[1]), rx: i.rx * k, ry: i.ry * k, class: 'map-land' })),
      ARCHIPELAGOS.map((a) => S('g', { class: 'map-arch' }, a.dots.map((p) => S('circle', { cx: x(a.at[0] + p[0] * 0.5), cy: y(a.at[1] + p[1] * 0.5), r: view === 'all' ? 1.8 : 2.4 })), S('text', { x: x(a.at[0]), y: y(a.at[1]) + (view === 'all' ? 16 : 20), 'text-anchor': 'middle', class: 'map-city', 'font-size': fs }, P.t(a.key)))),
      dots,
      CITIES.map(([name, lng, lat]) => S('g', { class: 'map-place' }, S('circle', { cx: x(lng), cy: y(lat), r: 2.5 }), S('text', { x: x(lng) + 7, y: y(lat) + 4, class: 'map-city', 'font-size': fs }, name))),
      S('g', { class: 'map-plant' }, S('rect', { x: x(PLANT[0]) - 6, y: y(PLANT[1]) - 6, width: 12, height: 12, rx: 3 }), S('text', { x: x(PLANT[0]) - 10, y: y(PLANT[1]) + 4, 'text-anchor': 'end', class: 'map-city', 'font-size': fs }, P.t('map.plant'))),
      sel ? S('text', { x: x(sel.dealer.lng), y: y(sel.dealer.lat) - radius(sel) - 6, 'text-anchor': 'middle', class: 'map-label' }, sel.dealer.name) : null);
  }

  function dealerCard(r) {
    if (!r) return UI.empty(P.t('map.pick'), null, { icon: 'pin' });
    const d = r.dealer, p = P.svc.dealer.primary(d.id);
    return h('div', { class: 'map-card' },
      h('div', { class: 'card-row' }, h('strong', null, d.name), UI.badge(d.classification, null, 'neutral')),
      h('p', { class: 'muted' }, d.address),
      UI.kv([
        [P.t('map.primary'), p ? UI.person(p.assigneeUserId) : UI.badge('NO', P.t('c.none'), 'bad')],
        [P.t('cont.revenue'), P.fmt.vnd(r.revenue)],
        r.score != null ? [P.t('cont.readiness'), UI.badge('READINESS', r.score + '/100', level(r.score))] : null,
        r.score != null ? [P.t('cont.atStake'), P.fmt.vnd(r.atStake)] : null,
      ]),
      h('div', { class: 'actions', style: 'margin-top:12px' },
        UI.btn(P.t('map.open'), () => P.go(P.href('dealerAccount', d.id)), 'primary'),
        p && r.score != null ? UI.btn(P.t('map.ifLeft', { name: P.userName(p.assigneeUserId) }), () => P.go('#/portal/continuity/simulate/' + p.assigneeUserId), 'ghost') : null));
  }

  function regionChart(rows) {
    const groups = P.groupBy(rows.filter((r) => trading(r.dealer)), (r) => r.dealer.territoryId);
    const fmt = P.fmt.compact;
    return UI.stackBars(Object.keys(groups).map((id) => {
      const g = groups[id], revenue = P.sum(g, 'revenue'), risk = P.sum(g, 'atStake');
      return { label: P.labelOf('territories', id), value: fmt(risk) + ' / ' + fmt(revenue), parts: [{ value: revenue - risk, kind: 'good', label: P.t('cont.lg.safe') }, { value: risk, kind: 'bad', label: P.t('cont.atStake') }] };
    }), { fmt, legend: [{ kind: 'good', label: P.t('cont.lg.safe') }, { kind: 'bad', label: P.t('cont.atStake') }] });
  }

  function mapPage() {
    const view = P.vs('map.view', 'south');
    const region = P.vs('map.region', '');
    const all = dealerRows();
    const rows = region ? all.filter((r) => r.dealer.territoryId === region) : all;
    const selectedId = P.vs('map.sel', null);
    const pick = (id) => { P.vsSet('map.sel', id === selectedId ? null : id); P.render(); };
    const withRisk = all.some((r) => r.score != null);
    const territories = [...new Set(all.map((r) => r.dealer.territoryId))];
    const chip = (value, label) => h('button', { type: 'button', class: 'chip' + (region === value ? ' on' : ''), 'aria-pressed': region === value ? 'true' : 'false', onclick: () => { P.vsSet('map.region', value); P.render(); } }, label);
    const legend = h('div', { class: 'ch-legend map-legend' }, (withRisk ? ['good', 'warn', 'bad', 'off'] : ['off']).map((k) => h('span', null, h('i', { class: 'ch-key map-' + k }), P.t('map.lg.' + k))));
    return UI.page({
      title: P.t('nav.dealerMap'), subtitle: P.t(withRisk ? 'map.sub' : 'map.subNoRisk'),
      actions: [h('div', { class: 'seg seg-light', role: 'group' }, ['south', 'all'].map((v) => h('button', { type: 'button', class: v === view ? 'on' : '', 'aria-pressed': v === view ? 'true' : 'false', onclick: () => { P.vsSet('map.view', v); P.render(); } }, P.t('map.' + v))))],
      body: [
        h('div', { class: 'chips' }, chip('', P.t('map.allRegions')), territories.map((id) => chip(id, P.labelOf('territories', id)))),
        h('div', { class: 'map-layout' },
          UI.section(null, [mapSvg(rows, view, selectedId, pick), legend, h('p', { class: 'hint' }, P.t('map.schematic'))]),
          h('div', null,
            UI.section(null, dealerCard(all.find((r) => r.dealer.id === selectedId))),
            withRisk ? UI.section(P.t('map.byRegion'), regionChart(rows)) : null)),
      ],
    });
  }

  P.page({ path: 'dealer-map', perm: 'dealer.read', render: mapPage, nav: { section: 'dnm', order: 1.5, label: 'nav.dealerMap' } });
})(window.P);
