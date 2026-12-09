// Fills every area a sample company has no data for with An Khang's records, remapped to that company's own products, dealers and people.
(function (P) {
  const VERSION = 'mirror-1';
  const SOURCE = 't1';
  const SKIP = new Set(['auditEvents', 'offlineQueue', 'assistantMessages', 'observeState', 'pickConfirmations', 'inboxMessages']);
  const CAP = 120;
  const L = (vi, en) => ({ vi, en });
  const FAMILY = ['Trịnh', 'Mạc', 'Đinh', 'Lưu', 'Tạ', 'Hà', 'Châu', 'Kha', 'Vương', 'Quách', 'La', 'Thái', 'Diệp', 'Giang', 'Tôn', 'Văn', 'Lục', 'Bế'];
  const MIDDLE = ['Văn', 'Thị', 'Minh', 'Công', 'Thanh', 'Hữu', 'Ngọc', 'Quang'];
  const GIVEN = ['Hậu', 'Thu', 'Minh', 'Bảo Anh', 'Vinh', 'Ngọc', 'Trí', 'Liễu', 'Thành', 'Hằng', 'Phước', 'Mỹ', 'Khải', 'Hà', 'Lộc', 'Diễm', 'Tín', 'Kim', 'Danh', 'Hoài', 'Sơn', 'Yến', 'Phát', 'Nhung'];

  const RM = (t, id, code, vi, en, type, uom, cost, cls) => ({ tenantId: t, id, code, name: L(vi, en), type, uom, standardCost: cost, storage: 'AMBIENT', status: 'ACTIVE', lotTracked: true, materialClass: cls });
  const MATERIALS = {
    t4: [
      ['mx4_m1', 'NL-CLT', 'Chloramine T (hoạt chất)', 'Chloramine T (active)', 'RAW', 'KG', 180000, 'API'], ['mx4_m2', 'NL-EDTA', 'EDTA 2Na', 'EDTA disodium', 'RAW', 'KG', 95000, 'API'],
      ['mx4_m3', 'NL-GLU', 'Glutaraldehyde 50%', 'Glutaraldehyde 50%', 'RAW', 'L', 120000, 'API'], ['mx4_m4', 'NL-BAC', 'Bacillus subtilis 10^10 CFU/g', 'Bacillus subtilis 10^10 CFU/g', 'RAW', 'KG', 420000, 'API'],
      ['mx4_m5', 'NL-DEX', 'Dextrose (chất mang)', 'Dextrose (carrier)', 'RAW', 'KG', 18000, 'EXCIPIENT'], ['mx4_m6', 'NL-ENZ', 'Enzyme protease, amylase', 'Protease and amylase enzymes', 'RAW', 'KG', 360000, 'API'],
      ['mx4_m7', 'NL-H2O', 'Nước tinh khiết', 'Purified water', 'RAW', 'L', 2000, 'EXCIPIENT'],
      ['mx4_k1', 'BB-GOI1', 'Túi giấy bạc 1 kg in nhãn LaSan', 'Printed foil pouch 1 kg', 'PACKAGING', 'CAI', 2800, 'PACKAGING'], ['mx4_k2', 'BB-CHAI1', 'Chai nhựa 1 lít + nhãn', 'Plastic bottle 1 L with label', 'PACKAGING', 'CAI', 5200, 'PACKAGING'],
      ['mx4_k3', 'BB-THUNG', 'Thùng carton 20 chai', 'Carton for 20 bottles', 'PACKAGING', 'CAI', 9000, 'PACKAGING'],
    ],
    t3: [
      ['mx3_m1', 'NL-BCA', 'Bột cá 60% đạm', 'Fish meal 60% protein', 'RAW', 'KG', 32000, 'API'], ['mx3_m2', 'NL-DNL', 'Khô dầu đậu nành', 'Soybean meal', 'RAW', 'KG', 14000, 'API'],
      ['mx3_m3', 'NL-BMI', 'Bột mì', 'Wheat flour', 'RAW', 'KG', 9500, 'EXCIPIENT'], ['mx3_m4', 'NL-PRE', 'Premix khoáng thủy sản', 'Aquaculture mineral premix', 'RAW', 'KG', 68000, 'API'],
      ['mx3_m5', 'NL-DAU', 'Dầu cá', 'Fish oil', 'RAW', 'L', 41000, 'EXCIPIENT'],
      ['mx3_k1', 'BB-BAO25', 'Bao PP 25 kg in sẵn', 'Printed PP bag 25 kg', 'PACKAGING', 'CAI', 4500, 'PACKAGING'], ['mx3_k2', 'BB-CAN5', 'Can nhựa 5 lít', 'Plastic can 5 L', 'PACKAGING', 'CAI', 9500, 'PACKAGING'],
    ],
    t2: [
      ['mx2_m1', 'NL-NGO', 'Bắp hạt', 'Maize', 'RAW', 'KG', 7200, 'API'], ['mx2_m2', 'NL-DNL', 'Khô dầu đậu nành', 'Soybean meal', 'RAW', 'KG', 14000, 'API'],
      ['mx2_m3', 'NL-CAM', 'Cám gạo', 'Rice bran', 'RAW', 'KG', 6500, 'EXCIPIENT'], ['mx2_m4', 'NL-PRE', 'Premix vitamin khoáng', 'Vitamin and mineral premix', 'RAW', 'KG', 72000, 'API'],
      ['mx2_k1', 'BB-BAO25', 'Bao PP 25 kg in sẵn', 'Printed PP bag 25 kg', 'PACKAGING', 'CAI', 4500, 'PACKAGING'],
    ],
  };
  const FEED = (id, code, vi, en, cls, pack, price) => ({ tenantId: 't2', id, code, name: L(vi, en), type: 'FINISHED', productClass: cls, dosageForm: 'POWDER', uom: 'BAO', pack, listPrice: price, standardCost: Math.round(price * 0.82),
    storage: 'AMBIENT', shelfLifeMonths: 6, status: 'ACTIVE', restricted: false, prescription: false, species: cls === 'COMPOUND_FEED' ? ['PIG'] : ['PIG', 'CHICKEN'], withdrawalDays: 0 });
  const T2_PRODUCTS = [
    FEED('mx2_p1', 'PD-HEO1', 'Thức ăn hỗn hợp heo con PĐ-01', 'Piglet starter feed PĐ-01', 'COMPOUND_FEED', 'Bao 25 kg', 520000),
    FEED('mx2_p2', 'PD-HEO3', 'Thức ăn hỗn hợp heo thịt PĐ-03', 'Finishing pig feed PĐ-03', 'COMPOUND_FEED', 'Bao 25 kg', 360000),
    FEED('mx2_p3', 'PD-GAD', 'Thức ăn gà đẻ PĐ-G5', 'Layer feed PĐ-G5', 'COMPOUND_FEED', 'Bao 25 kg', 340000),
    FEED('mx2_p4', 'PD-DD', 'Cám đậm đặc heo PĐ-D8', 'Pig concentrate PĐ-D8', 'COMPOUND_FEED', 'Bao 25 kg', 610000),
    FEED('mx2_p5', 'PD-PRM', 'Premix heo thịt 1 kg', 'Finishing-pig premix 1 kg', 'PREMIX', 'Gói 1 kg', 85000),
    FEED('mx2_p6', 'PD-ACD', 'Axit hữu cơ bổ sung thức ăn', 'Organic acid feed additive', 'FEED_ADDITIVE', 'Bao 20 kg', 950000),
  ];
  const FORMER_DEALERS = { t4: ['Thủy Sản Vĩnh Châu An', 'Vật Tư Tôm Duyên Hải'], t3: ['Đại lý Cá Tra Hồng Ngự', 'Thủy Sản Châu Phú Lợi'], t2: ['Cám Chăn Nuôi Đức Hòa', 'Đại lý Thức Ăn Bến Lức'] };
  const TARGETS = [{ tenant: 't4', extra: [] }, { tenant: 't3', extra: [] }, { tenant: 't2', extra: T2_PRODUCTS }];

  const isRow = (v) => v && typeof v === 'object' && !Array.isArray(v);
  const STATUS_GROUPS = { dealerAccounts: ['CHURNED', 'INACTIVE'], inventoryLots: ['QUARANTINE', 'BLOCKED'] };
  const groupOf = (name, row) => (name === 'products' ? row.type || '' : (STATUS_GROUPS[name] || []).includes(row.status) ? row.status : '');
  const primaryRole = (u, t) => { const m = (u.memberships || []).find((x) => x.tenantId === t); return m ? m.roles[0] : null; };
  const inTenant = (u, t) => (u.memberships || []).some((m) => m.tenantId === t && m.type !== 'PLATFORM');

  P.store.afterSeed(() => {
    if (P.db._mirror !== VERSION) { stripMirror(); P.db._mirror = VERSION; }
    for (const target of TARGETS) mirror(target);
  });

  function stripMirror() {
    for (const name of Object.keys(P.db).filter((k) => Array.isArray(P.db[k]))) P.db[name] = P.db[name].filter((r) => !String(r.id || '').startsWith('mx'));
  }

  function mirror({ tenant, extra }) {
    const pre = 'mx' + tenant.slice(1) + '_';
    addMissing('products', (MATERIALS[tenant] || []).map((m) => RM(tenant, ...m)).concat(extra));
    const names = collectionNames();
    const ids = new Map([[SOURCE, tenant]]);
    const clone = [];
    for (const name of names) planCollection(name, tenant, pre, ids, clone);
    mapUsers(tenant, pre, ids);
    const words = dictionary(tenant, ids);
    for (const { name, rows } of clone) P.db[name].push(...rows.map((r) => copy(r, tenant, pre, ids, words)));
  }

  function addMissing(name, rows) {
    const have = new Set(P.db[name].map((r) => r.id));
    for (const r of rows) if (!have.has(r.id)) P.db[name].push(Object.assign({ createdAt: P.now(), rev: 1 }, r));
  }
  const collectionNames = () => Object.keys(P.db).filter((k) => Array.isArray(P.db[k]) && !P.store.isGlobal(k) && !SKIP.has(k));

  // a group the target already has maps by position; an empty group is cloned
  function planCollection(name, tenant, pre, ids, clone) {
    const source = P.groupBy(P.db[name].filter((r) => r.tenantId === SOURCE), (r) => groupOf(name, r));
    const target = P.groupBy(P.db[name].filter((r) => r.tenantId === tenant), (r) => groupOf(name, r));
    for (const g in source) {
      const mine = target[g] || [];
      if (mine.length) source[g].forEach((r, i) => ids.set(r.id, mine[i % mine.length].id));
      else { const rows = source[g].slice(0, CAP); rows.forEach((r) => ids.set(r.id, pre + r.id)); clone.push({ name, rows }); }
    }
  }

  function mapUsers(tenant, pre, ids) {
    const byRole = P.groupBy(P.db.users.filter((u) => inTenant(u, tenant)), (u) => primaryRole(u, tenant));
    const owner = (byRole.TENANT_OWNER || [])[0];
    const source = P.db.users.filter((u) => inTenant(u, SOURCE) && !String(u.id).startsWith('mx'));
    let n = 0;
    for (const u of source) {
      const role = primaryRole(u, SOURCE);
      if (!byRole[role] && role !== 'PLATFORM_ADMIN' && role !== 'INDEPENDENT_AGENT') byRole[role] = [newUser(u, role, tenant, pre, ids, n++)];
      const list = byRole[role] || [owner];
      ids.set(u.id, list[source.filter((x) => primaryRole(x, SOURCE) === role).indexOf(u) % list.length].id);
    }
  }
  function newUser(u, role, tenant, pre, ids, n) {
    const taken = new Set(P.db.users.map((x) => x.name));
    const name = freshName(taken, tenant.charCodeAt(1) * 5 + n);
    const domain = ((P.db.users.find((x) => primaryRole(x, tenant) === 'TENANT_OWNER') || {}).email || '@sample.example').split('@')[1];
    const m = u.memberships.find((x) => x.tenantId === SOURCE);
    const membership = Object.assign({}, m, { tenantId: tenant, dealerAccountId: m.dealerAccountId ? ids.get(m.dealerAccountId) : undefined });
    const user = { id: pre + u.id, name, email: 'staff' + (n + 1) + '@' + domain, locale: 'vi', memberships: [membership], createdAt: P.now(), rev: 1 };
    P.db.users.push(user);
    return user;
  }

  function freshName(taken, seed) {
    for (let i = seed; ; i += 7) {
      const name = FAMILY[i % FAMILY.length] + ' ' + MIDDLE[(i * 3) % MIDDLE.length] + ' ' + GIVEN[(i * 5) % GIVEN.length];
      if (!taken.has(name)) return name;
    }
  }

  function dictionary(tenant, ids) {
    const pairs = [];
    const add = (from, to) => { if (from && to && from !== to && from.length > 3) pairs.push([from, to]); };
    const label = (v, loc) => (isRow(v) ? v[loc] || v.vi : v);
    for (const name of ['products', 'dealerAccounts', 'warehouses', 'legalEntities', 'territories', 'productLines', 'suppliers']) {
      for (const r of P.db[name].filter((x) => x.tenantId === SOURCE)) addNames(r, P.db[name].find((x) => x.id === ids.get(r.id)), add, label);
    }
    const former = (FORMER_DEALERS[tenant] || []).slice();
    for (const d of P.db.dealerAccounts.filter((x) => x.tenantId === SOURCE && String(ids.get(x.id)).startsWith('mx'))) add(d.name, former.shift() || d.name);
    for (const u of P.db.users.filter((x) => inTenant(x, SOURCE))) add(u.name, (P.db.users.find((x) => x.id === ids.get(u.id)) || {}).name);
    const t = P.db.tenants.find((x) => x.id === tenant);
    add('An Khang Vet', t.name); add('An Khang', t.name);
    return pairs.sort((a, b) => b[0].length - a[0].length);
  }
  function addNames(src, dst, add, label) {
    if (!dst || dst === src) return;
    add(label(src.name, 'vi'), label(dst.name, 'vi')); add(label(src.name, 'en'), label(dst.name, 'en')); add(src.code, dst.code);
  }

  function copy(row, tenant, pre, ids, words) {
    const out = remap(row, ids, words);
    out.tenantId = tenant;
    out.id = pre + row.id;
    return out;
  }
  function remap(v, ids, words) {
    if (typeof v === 'string') return ids.has(v) ? ids.get(v) : scrub(v, words);
    if (Array.isArray(v)) return v.map((x) => remap(x, ids, words));
    if (!isRow(v)) return v;
    const out = {};
    for (const k in v) out[k] = remap(v[k], ids, words);
    return out;
  }
  function scrub(text, words) {
    let s = text;
    for (const [from, to] of words) if (s.includes(from)) s = s.split(from).join(to);
    return s;
  }
})(window.P);
