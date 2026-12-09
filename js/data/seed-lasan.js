// Demo tenant for a sales meeting with LaSan Group, shown with a notice that it is not the company’s own system.
// Company facts, products, compositions, dosages and list prices come from lasangroup.vn; people, dealers, pack sizes and figures are invented.
(function (P) {
  const S = P.store.seed, D = P.days;
  // bump the tag when this data changes, so browsers that saved the old rows get the new ones
  const TAG = 'lasan-3';
  const PACK = { pack: TAG };
  const G = { global: true, pack: TAG };
  const L = (vi, en) => ({ vi, en });
  const t4 = (rows) => rows.map((r) => Object.assign({ tenantId: 't4' }, r));

  S('tenants', [
    { id: 't4', code: 'LASAN', name: 'LaSan Group', legalName: 'Công ty TNHH SX TM La San', productClasses: ['FEED_ADDITIVE', 'AQUA_ENVIRONMENT'], speciesGroups: ['AQUACULTURE'],
      demoNotice: L('Bản demo cho LaSan Group, không phải hệ thống của công ty. Sản phẩm và giá lấy từ lasangroup.vn; con người, đại lý và số liệu là hư cấu.',
        'A demo for LaSan Group, not the company’s own system. Products and prices are from lasangroup.vn; people, dealers and figures are invented.'),
      customSpecies: [
        { code: 'BABYLONIA', group: 'AQUACULTURE', name: L('Ốc hương', 'Spotted babylon'), custom: true },
        { code: 'MARINE_FISH', group: 'AQUACULTURE', name: L('Cá biển', 'Marine fish'), custom: true },
      ],
      defaultLocale: 'vi', currency: 'VND', timezone: 'Asia/Ho_Chi_Minh', status: 'ACTIVE', brand: { color: '#11519b', accent: '#fff400', logo: null },
      settings: { registrationBlock: 'HARD', licenseBlock: 'NONE', discountApprovalPct: 8, allowNegativeStock: false, monitoringWindows: [30, 60, 90], strategicNeedsBackup: true, commissionBasis: 'INVOICE', gpsCheckIn: true,
        riskWeights: { singleContact: 25, coverage: 20, corporate: 15, digital: 10, concentration: 10, backup: 10, continuity: 10 }, riskLevels: { MEDIUM: 40, HIGH: 60, CRITICAL: 80 } } },
  ], G);

  const emp = (roles) => [{ tenantId: 't4', type: 'EMPLOYEE', roles, status: 'ACTIVE' }];
  S('users', [
    { id: 'u4_owner', name: 'Nguyễn Hải Đăng', email: 'dang@lasan.example', locale: 'vi', memberships: emp(['TENANT_OWNER']) },
    { id: 'u4_sd', name: 'Phan Thị Kim Ngân', email: 'ngan@lasan.example', locale: 'vi', managerId: 'u4_owner', memberships: emp(['SALES_DIRECTOR']) },
    { id: 'u4_am1', name: 'Đặng Quốc Việt', email: 'viet@lasan.example', locale: 'vi', managerId: 'u4_sd', memberships: emp(['AREA_MANAGER']) },
    { id: 'u4_am2', name: 'Huỳnh Bảo Châu', email: 'chau@lasan.example', locale: 'vi', managerId: 'u4_sd', memberships: emp(['AREA_MANAGER']) },
    { id: 'u4_s1', name: 'Trần Gia Huy', email: 'huy@lasan.example', locale: 'vi', managerId: 'u4_am1', memberships: emp(['SALES_REP']) },
    { id: 'u4_s2', name: 'Lý Thanh Tâm', email: 'tam@lasan.example', locale: 'vi', managerId: 'u4_am1', memberships: emp(['SALES_REP']) },
    { id: 'u4_s3', name: 'Ngô Văn Lộc', email: 'loc@lasan.example', locale: 'vi', managerId: 'u4_am2', memberships: emp(['SALES_REP']) },
    { id: 'u4_s4', name: 'Kiều Diễm Phương', email: 'phuong@lasan.example', locale: 'vi', managerId: 'u4_am2', memberships: emp(['SALES_REP']) },
    { id: 'u4_s5', name: 'Hồ Thị Thu Hà', email: 'ha@lasan.example', locale: 'vi', managerId: 'u4_sd', memberships: emp(['SALES_REP']) },
    { id: 'u4_tech1', name: 'KS. Mai Thành Đạt', email: 'dat@lasan.example', locale: 'vi', memberships: emp(['DEALER_CARE']) },
    { id: 'u4_tech2', name: 'KS. Võ Ngọc Trâm', email: 'tram@lasan.example', locale: 'vi', memberships: emp(['DEALER_CARE']) },
  ], G);

  S('legalEntities', t4([
    { id: 'le_t4', code: 'LSG', name: 'Công ty TNHH SX TM La San', taxId: 'demo', address: 'Lô E, đường số 2B, KCN Đồng An, P. Bình Hòa, TP. Thuận An, Bình Dương' },
    { id: 'le_t4_la', code: 'LSG-LA', name: 'Chi nhánh Long An', taxId: 'demo', address: 'Châu Thành, Long An' },
  ]), PACK);
  S('territories', t4([
    { id: 'tr4_la', code: 'LA-TG', name: L('Long An – Tiền Giang', 'Long An – Tiền Giang'), managerUserId: 'u4_am1' },
    { id: 'tr4_bt', code: 'BT-TV', name: L('Bến Tre – Trà Vinh', 'Bến Tre – Trà Vinh'), managerUserId: 'u4_am1' },
    { id: 'tr4_mt', code: 'ST-CM', name: L('Sóc Trăng – Bạc Liêu – Cà Mau', 'Sóc Trăng – Bạc Liêu – Cà Mau'), managerUserId: 'u4_am2' },
    { id: 'tr4_tr', code: 'MTR', name: L('Miền Trung và Thanh Hóa', 'Central coast and Thanh Hóa'), managerUserId: 'u4_sd' },
  ]), PACK);

  S('productLines', t4([
    { id: 'pl4_chem', code: 'HC', name: L('Nhóm hóa chất', 'Pond chemicals') },
    { id: 'pl4_bio', code: 'VS', name: L('Nhóm vi sinh – enzyme', 'Probiotics and enzymes') },
    { id: 'pl4_herb', code: 'TD', name: L('Nhóm thảo dược đặc hiệu', 'Herbal specialties') },
    { id: 'pl4_nut', code: 'DD', name: L('Nhóm dinh dưỡng – khoáng chất', 'Nutrition and minerals') },
  ]), PACK);

  const SHRIMP = ['WHITELEG_SHRIMP', 'TIGER_SHRIMP'], ALL = SHRIMP.concat(['PANGASIUS', 'TILAPIA', 'MARINE_FISH']);
  // pack sizes are not published on the website: demo placeholders until confirmed with LaSan
  const LP = (id, code, vi, en, line, cls, form, price, species, ingredient, strength) => ({ tenantId: 't4', id, code, name: L(vi, en), type: 'FINISHED', productLineId: line, productClass: cls, dosageForm: form,
    uom: form === 'LIQUID' ? 'CHAI' : 'GOI', pack: form === 'LIQUID' ? 'Chai 1 lít' : 'Gói 1 kg', listPrice: price, standardCost: Math.round(price * 0.55 / 1000) * 1000,
    storage: 'AMBIENT', shelfLifeMonths: 24, status: 'ACTIVE', restricted: false, prescription: false, species, withdrawalDays: 0, activeIngredient: ingredient, strength });
  S('products', [
    LP('p4_asp', 'LS-ASP', 'ASP – Chất kháng khuẩn thế hệ mới', 'ASP – new-generation antibacterial for pond water', 'pl4_chem', 'AQUA_ENVIRONMENT', 'POWDER', 290000, SHRIMP, 'Chloramine T', '≥ 21,4%'),
    LP('p4_gw', 'LS-GOODWIN', 'GOOD WIN – giảm nhớt, khử phèn, làm sạch nước ao', 'GOOD WIN – reduces pond slime, removes alum, clears water', 'pl4_chem', 'AQUA_ENVIRONMENT', 'LIQUID', 325000, SHRIMP, 'EDTA', '2,42%'),
    LP('p4_cid', 'LS-LASANCID', 'LASANCID – diệt khuẩn, nấm, ngừa đốm đen', 'LASANCID – kills bacteria and fungi, prevents black spot', 'pl4_chem', 'AQUA_ENVIRONMENT', 'LIQUID', 720000, SHRIMP, 'Glutaraldehyde', '≤ 9,03%'),
    LP('p4_pk', 'LS-PARAKILL', 'PARA KILL – Diệt khuẩn, nấm trong môi trường ao nuôi', 'PARA KILL – kills bacteria and fungi in pond water', 'pl4_chem', 'AQUA_ENVIRONMENT', 'LIQUID', 320000, SHRIMP, null, null),
    LP('p4_stop', 'LS-STOPPER', 'STOPPER – đặc trị tảo lam', 'STOPPER – blue-green algae control', 'pl4_chem', 'AQUA_ENVIRONMENT', 'POWDER', 250000, SHRIMP, 'Đồng hữu cơ (Cu)', '≤ 3,46 mg/kg'),
    LP('p4_fb', 'LS-FEEDBACK', 'FEED BACK – sạch nước, giảm nhớt, xử lý khí độc', 'FEED BACK – clean water, less slime, toxic gas control', 'pl4_bio', 'AQUA_ENVIRONMENT', 'LIQUID', 360000, SHRIMP, 'Lipase, protease', 'Lipase ≥ 24.903 UI/kg'),
    LP('p4_lac', 'LS-LACTOSAN', 'LACTOSAN – enzyme tiêu hóa trộn thức ăn', 'LACTOSAN – digestive enzymes for feed', 'pl4_bio', 'FEED_ADDITIVE', 'POWDER', 360000, SHRIMP, 'Protease, amylase, phytase', '3 g/kg thức ăn'),
    LP('p4_aqs', 'LS-AQUASAN', 'AQUA SAN – Chiến binh đường ruột cho tôm', 'AQUA SAN – gut guardian for shrimp', 'pl4_herb', 'FEED_ADDITIVE', 'LIQUID', 270000, SHRIMP, 'Bacillus subtilis, Saccharomyces cerevisiae, Lactobacillus acidophilus', '2 ml/kg thức ăn'),
    LP('p4_bg', 'LS-BEGUN', 'BE GUN – Thảo dược đặc hiệu về gan', 'BE GUN – herbal liver specialty', 'pl4_herb', 'FEED_ADDITIVE', 'LIQUID', 380000, SHRIMP, 'Galactomanno-oligosaccharide', '85,5 mg/kg'),
    LP('p4_nano', 'LS-NANOLIFE', 'NANO LIFE – Cung cấp đầy đủ khoáng chất cho tôm cá', 'NANO LIFE – complete minerals for shrimp and fish', 'pl4_herb', 'FEED_ADDITIVE', 'LIQUID', 450000, ALL, 'Ca, Mg, K, Na, P, Zn, Mn, Cu, Fe, Se dạng nano', '1 ml/kg thức ăn'),
    LP('p4_amin', 'LS-AMIN100', 'AMIN 100 – Hỗ trợ tiêu hóa cho tôm hiệu quả', 'AMIN 100 – shrimp digestion support', 'pl4_nut', 'FEED_ADDITIVE', 'POWDER', 225000, SHRIMP, 'Axit amin, enzyme tiêu hóa, prebiotic, probiotic', '3–6 g/kg thức ăn'),
    LP('p4_emz', 'LS-EMZYMEMAX', 'EMZYME MAX – Siêu tăng trưởng, vỗ béo cho tôm', 'EMZYME MAX – growth and fattening for shrimp', 'pl4_nut', 'FEED_ADDITIVE', 'POWDER', 260000, SHRIMP, 'Enzyme tiêu hóa, dưỡng chất thiết yếu', null),
    LP('p4_hp', 'LS-HAPHEN', 'HẠ PHÈN – hạ phèn, lắng tụ chất lơ lửng', 'HẠ PHÈN – lowers alum, settles suspended solids', 'pl4_nut', 'AQUA_ENVIRONMENT', 'POWDER', 135000, ALL, null, '500 g/4.000 m³ nước'),
    LP('p4_lam', 'LS-LAMIROL', 'LAMIROL – cứng vỏ, chắc thịt', 'LAMIROL – harder shells, firmer meat', 'pl4_nut', 'FEED_ADDITIVE', 'LIQUID', 225000, SHRIMP, 'Canxi, phốt pho', '2–3 ml/kg thức ăn'),
    LP('p4_one', 'LS-LASANONE', 'LASAN ONE – Bí quyết nuôi tôm lớn nhanh', 'LASAN ONE – vitamins for fast-growing shrimp', 'pl4_nut', 'FEED_ADDITIVE', 'LIQUID', 300000, SHRIMP, 'Vitamin B1, B2', '1 lít/tấn thức ăn'),
  ], PACK);
  S('productRegistrations', ['asp', 'gw', 'cid', 'pk', 'stop', 'fb', 'lac', 'aqs', 'bg', 'nano', 'amin', 'emz', 'hp', 'lam', 'one'].map((k, i) => ({
    tenantId: 't4', id: 'r4_' + k, productId: 'p4_' + k, registrationNo: 'DEMO-LS-' + String(101 + i), authority: 'Cục Thủy sản', validFrom: D(-800), validTo: D(i === 3 ? 45 : 300 + i * 30), status: 'ACTIVE' })), PACK);

  // invented dealers: the Mekong shrimp coast served from the Long An branch, plus the central coast and Thanh Hóa projects
  const DEALERS = [
    [1, 'Đại lý Thủy Sản Cần Giuộc Phát', 'STRATEGIC', 'tr4_la', 'Long An', 'Cần Giuộc', 10.58, 106.67, 'Ba Cần Giuộc'],
    [2, 'Vật Tư Tôm Cần Đước', 'KEY', 'tr4_la', 'Long An', 'Cần Đước', 10.5, 106.6, 'Tư Cần Đước'],
    [3, 'Thủy Sản Gò Công Đông', 'KEY', 'tr4_la', 'Tiền Giang', 'Gò Công Đông', 10.35, 106.77, 'Năm Gò Công'],
    [4, 'Đại lý Tôm Tân Phú Đông', 'STANDARD', 'tr4_la', 'Tiền Giang', 'Tân Phú Đông', 10.27, 106.73, 'Sáu Tân Phú'],
    [5, 'Thủy Sản Ba Tri Thịnh', 'STRATEGIC', 'tr4_bt', 'Bến Tre', 'Ba Tri', 10.04, 106.59, 'Bảy Ba Tri'],
    [6, 'Vật Tư Ao Nuôi Thạnh Phú', 'KEY', 'tr4_bt', 'Bến Tre', 'Thạnh Phú', 9.95, 106.54, 'Tám Thạnh Phú'],
    [7, 'Đại lý Thủy Sản Cầu Ngang', 'STANDARD', 'tr4_bt', 'Trà Vinh', 'Cầu Ngang', 9.8, 106.45, 'Chín Cầu Ngang'],
    [8, 'Thủy Sản Mỹ Xuyên Lợi', 'KEY', 'tr4_mt', 'Sóc Trăng', 'Mỹ Xuyên', 9.55, 105.98, 'Mười Mỹ Xuyên'],
    [9, 'Đại lý Tôm Hòa Bình', 'STRATEGIC', 'tr4_mt', 'Bạc Liêu', 'Hòa Bình', 9.28, 105.63, 'Út Hòa Bình'],
    [10, 'Vật Tư Thủy Sản Đông Hải', 'STANDARD', 'tr4_mt', 'Bạc Liêu', 'Đông Hải', 9.12, 105.5, 'Hai Đông Hải'],
    [11, 'Thủy Sản Đầm Dơi Phát', 'KEY', 'tr4_mt', 'Cà Mau', 'Đầm Dơi', 8.99, 105.2, 'Ba Đầm Dơi'],
    [12, 'Đại lý Ao Tôm Cái Nước', 'STANDARD', 'tr4_mt', 'Cà Mau', 'Cái Nước', 8.94, 105.01, 'Tư Cái Nước'],
    [13, 'Thủy Sản Hoằng Hóa', 'KEY', 'tr4_tr', 'Thanh Hóa', 'Hoằng Hóa', 19.85, 105.86, 'Lê Hoằng Hóa'],
    [14, 'Vật Tư Ốc Hương Vạn Ninh', 'KEY', 'tr4_tr', 'Khánh Hòa', 'Vạn Ninh', 12.72, 109.23, 'Phan Vạn Ninh'],
    [15, 'Thủy Sản Ninh Hải', 'STANDARD', 'tr4_tr', 'Ninh Thuận', 'Ninh Hải', 11.63, 109.08, 'Đỗ Ninh Hải'],
  ];
  const REVENUE = { 1: 420e6, 2: 310e6, 3: 280e6, 4: 120e6, 5: 390e6, 6: 240e6, 7: 110e6, 8: 260e6, 9: 450e6, 10: 130e6, 11: 300e6, 12: 140e6, 13: 210e6, 14: 190e6, 15: 90e6 };
  const TREND = { 1: 1.02, 2: 0.97, 3: 0.93, 4: 1, 5: 1.03, 6: 1, 7: 0.95, 8: 1.01, 9: 1.04, 10: 0.98, 11: 1.02, 12: 0.96, 13: 1.06, 14: 1.03, 15: 1.01 };
  const did = (n) => 'l4d' + n;
  S('dealerParties', DEALERS.map(([n, name]) => ({ id: 'lp' + n, legalName: name, taxId: 'demo-' + n, registrationNo: 'ĐKKD-L' + String(n).padStart(3, '0') })), G);
  S('dealerAccounts', DEALERS.map(([n, name, cls, terr, prov, dist, lat, lng]) => ({ tenantId: 't4', id: did(n), dealerPartyId: 'lp' + n, code: 'LS-' + String(n).padStart(4, '0'), name, classification: cls, territoryId: terr,
    province: prov, district: dist, address: dist + ', ' + prov, status: 'ACTIVE', riskLevel: n <= 4 ? 'HIGH' : 'LOW', creditLimit: REVENUE[n] * 1.5, paymentTermDays: 30, lat, lng, onboardedAt: D(n >= 13 ? -420 + n * 10 : -650 + n * 20), portalActive: n === 5 || n === 9 })), PACK);
  S('dealerContacts', DEALERS.flatMap(([n, , , , , , , , owner]) => [
    { tenantId: 't4', id: 'c4_' + n, dealerAccountId: did(n), fullName: owner, contactType: 'OWNER', phone: '09' + String(50000000 + n * 733).slice(0, 8), email: 'chu' + n + '@daily-lasan.example', isDecisionMaker: true, isPrimary: true, preferredLocale: 'vi', status: 'ACTIVE', consent: ['phone', 'zalo'] },
  ].concat(n >= 5 ? [{ tenantId: 't4', id: 'c4_' + n + 'b', dealerAccountId: did(n), fullName: 'Kỹ thuật ao ' + owner.split(' ').pop(), contactType: 'TECHNICAL', phone: '09' + String(60000000 + n * 521).slice(0, 8), isDecisionMaker: false, isPrimary: false, preferredLocale: 'vi', status: 'ACTIVE', consent: ['phone'] }] : [])), PACK);

  // Trần Gia Huy alone holds the four Long An – Tiền Giang dealers; elsewhere the aquatic-hospital engineers are a second touchpoint
  const AS = (id, n, user, role, from) => ({ tenantId: 't4', id, dealerAccountId: did(n), assigneeUserId: user, assigneeType: 'EMPLOYEE', role, status: 'ACTIVE', effectiveFrom: D(from), effectiveTo: null, assignedBy: 'u4_sd', reason: 'INITIAL' });
  const primary = (n) => (n <= 4 ? 'u4_s1' : n <= 7 ? 'u4_s2' : n <= 10 ? 'u4_s3' : n <= 12 ? 'u4_s4' : 'u4_s5');
  S('salesAssignments', DEALERS.map(([n]) => AS('l4p' + n, n, primary(n), 'PRIMARY', n >= 13 ? -380 + n * 10 : -560 + n * 18)).concat([
    AS('l4b5', 5, 'u4_s1', 'BACKUP', -220), AS('l4b6', 6, 'u4_s1', 'BACKUP', -210), AS('l4b8', 8, 'u4_s4', 'BACKUP', -200), AS('l4b9', 9, 'u4_s4', 'BACKUP', -240), AS('l4b11', 11, 'u4_s3', 'BACKUP', -190),
    AS('l4t5', 5, 'u4_tech1', 'TECHNICAL_SUPPORT', -300), AS('l4t6', 6, 'u4_tech1', 'TECHNICAL_SUPPORT', -260), AS('l4t9', 9, 'u4_tech2', 'TECHNICAL_SUPPORT', -320), AS('l4t11', 11, 'u4_tech2', 'TECHNICAL_SUPPORT', -280),
    AS('l4t13', 13, 'u4_tech1', 'TECHNICAL_SUPPORT', -200), AS('l4t14', 14, 'u4_tech2', 'TECHNICAL_SUPPORT', -180),
    AS('l4m9', 9, 'u4_am2', 'AREA_MANAGER', -400), AS('l4m5', 5, 'u4_am1', 'AREA_MANAGER', -380),
    AS('l4b13', 13, 'u4_s4', 'BACKUP', -150), AS('l4b14', 14, 'u4_s3', 'BACKUP', -140),
  ]), PACK);

  const SUBJECTS = ['Kiểm tra tồn kho hóa chất xử lý nước', 'Bệnh viện thủy sản: soi mẫu tôm, tư vấn phác đồ', 'Giới thiệu AQUA SAN cho vụ nuôi mới', 'Nhắc công nợ cuối vụ', 'Hướng dẫn dùng HẠ PHÈN đầu mùa mưa'];
  const KINDS = ['DEALER_VISIT', 'CONSULTATION', 'PHONE_CALL', 'MESSAGING', 'MEETING'];
  const tp = (id, n, by, daysAgo, k) => ({ tenantId: 't4', id, dealerAccountId: did(n), performedBy: by, type: KINDS[k % 5], channel: KINDS[k % 5] === 'DEALER_VISIT' ? 'IN_PERSON' : KINDS[k % 5] === 'MESSAGING' ? 'ZALO' : 'PHONE',
    occurredAt: new Date(Date.now() - daysAgo * 864e5).toISOString(), subject: SUBJECTS[k % 5], summary: SUBJECTS[k % 5], outcome: 'Đại lý ghi nhận, hẹn làm việc tiếp.', visibility: 'TEAM', source: 'MOBILE' });
  const own = DEALERS.flatMap(([n]) => [0, 1, 2, 3, 4].map((j) => tp('l4tp' + n + '_' + j, n, primary(n), 5 + n + j * 16, n + j)));
  const shared = [[5, 'u4_tech1', 11], [6, 'u4_tech1', 19], [9, 'u4_tech2', 8], [11, 'u4_tech2', 15], [9, 'u4_am2', 26], [5, 'u4_am1', 31], [8, 'u4_s4', 22], [6, 'u4_s1', 37], [13, 'u4_tech1', 12], [14, 'u4_tech2', 20],
    [7, 'u4_am1', 9], [7, 'u4_tech1', 24], [10, 'u4_am2', 13], [10, 'u4_tech2', 29], [12, 'u4_am2', 17], [15, 'u4_tech1', 10], [8, 'u4_am2', 18], [13, 'u4_s4', 30], [14, 'u4_s3', 34]]
    .map(([n, by, ago], i) => tp('l4tx' + i, n, by, ago, i + 1));
  S('relationshipTouchpoints', own.concat(shared), PACK);
  // outside Huy's patch a second LaSan person also knows the dealer, so the risk story centres on him
  const SECOND = { 5: 'u4_tech1', 6: 'u4_tech1', 7: 'u4_am1', 8: 'u4_am2', 9: 'u4_tech2', 10: 'u4_am2', 11: 'u4_tech2', 12: 'u4_tech2', 13: 'u4_tech1', 14: 'u4_tech2', 15: 'u4_tech1' };
  const rc = (id, n, user, strength, ago) => ({ tenantId: 't4', id, dealerAccountId: did(n), contactId: 'c4_' + n, internalUserId: user, strength, lastInteractionAt: D(-ago) });
  S('relationshipContacts', DEALERS.map(([n]) => rc('rc4_' + n, n, primary(n), n <= 4 ? 5 : 4, 5 + n)).concat(Object.keys(SECOND).map((n) => rc('rc4_' + n + 'b', +n, SECOND[n], 3, 12 + +n))), PACK);
  S('relationshipCommitments', t4([
    { id: 'cm4_1', dealerAccountId: did(1), description: 'Gửi kỹ sư bệnh viện thủy sản xuống kiểm tra ao bị phân trắng', dueDate: D(-3), status: 'OVERDUE', responsibleUserId: 'u4_s1', createdBy: 'u4_s1' },
    { id: 'cm4_2', dealerAccountId: did(3), description: 'Đổi 20 chai PARA KILL giao nhầm lô', dueDate: D(6), status: 'OPEN', responsibleUserId: 'u4_s1', createdBy: 'u4_s1' },
    { id: 'cm4_3', dealerAccountId: did(9), description: 'Hội nghị chuyển giao kỹ thuật nuôi tôm cho hộ nuôi Hòa Bình', dueDate: D(14), status: 'IN_PROGRESS', responsibleUserId: 'u4_tech2', createdBy: 'u4_am2' },
    { id: 'cm4_4', dealerAccountId: did(14), description: 'Hỗ trợ quy trình ương ốc hương giống mùa lạnh', dueDate: D(21), status: 'OPEN', responsibleUserId: 'u4_tech2', createdBy: 'u4_s5' },
  ]), PACK);

  S('promotions', t4([
    { id: 'km4_1', code: 'KM-LS-0001', name: L('Hội nghị khách hàng: mua 5 sản phẩm giảm 10%', 'Farmer conference: 10% off five products'), type: 'DISCOUNT_PCT', discountPct: 10, minQty: 5, classification: null,
      productIds: ['p4_aqs', 'p4_bg', 'p4_nano', 'p4_fb', 'p4_lac'], validFrom: D(-10), validTo: D(50), budget: 120e6, description: 'Áp dụng tại các hội nghị chuyển giao kỹ thuật cho bà con nuôi tôm.', status: 'ACTIVE', createdBy: 'u4_sd', approvedBy: 'u4_owner', statusHistory: [] },
  ]), PACK);

  S('salesSummaries', () => {
    const now = new Date();
    return DEALERS.flatMap(([n]) => [6, 5, 4, 3, 2, 1].map((i) => {
      const m = new Date(now.getFullYear(), now.getMonth() - i, 1);
      return { tenantId: 't4', id: 'ss4_' + n + '_' + i, dealerAccountId: did(n), month: m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0'),
        revenue: Math.round((REVENUE[n] * Math.pow(TREND[n], 6 - i) * (0.95 + ((n * 3 + i * 7) % 10) / 100)) / 1e5) * 1e5, source: 'IMPORT', verified: true };
    }));
  }, PACK);
  S('continuitySnapshots', () => {
    const now = new Date();
    return [49, 52, 55, 58, 61, 63].map((score, i, all) => {
      const m = new Date(now.getFullYear(), now.getMonth() - (all.length - i), 1);
      return { tenantId: 't4', id: 'cs4_' + i, month: m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0'), score };
    });
  }, PACK);
})(window.P);
