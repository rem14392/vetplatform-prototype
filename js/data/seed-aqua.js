// Third sample tenant: a fictional aquaculture input company in the Mekong Delta. All names are fictional.
(function (P) {
  const S = P.store.seed, D = P.days;
  const G = { global: true };
  const L = (vi, en) => ({ vi, en });
  const T3 = { tenantId: 't3' };
  const t3 = (rows) => rows.map((r) => Object.assign({}, T3, r));

  S('tenants', [
    { id: 't3', code: 'SAOBIEN', name: 'Sao Biển Aqua', legalName: 'Công ty CP Vật Tư Thủy Sản Sao Biển (dữ liệu mẫu)', productClasses: ['COMPOUND_FEED', 'FEED_ADDITIVE', 'AQUA_ENVIRONMENT', 'VET_DRUG'], speciesGroups: ['AQUACULTURE'],
      defaultLocale: 'vi', currency: 'VND', timezone: 'Asia/Ho_Chi_Minh', status: 'ACTIVE', brand: { color: '#0b5e7a', accent: '#5ad1c8', logo: null },
      settings: { registrationBlock: 'HARD', licenseBlock: 'NONE', discountApprovalPct: 6, allowNegativeStock: false, monitoringWindows: [30, 60, 90], strategicNeedsBackup: true, commissionBasis: 'INVOICE', gpsCheckIn: true,
        riskWeights: { singleContact: 25, coverage: 20, corporate: 15, digital: 10, concentration: 10, backup: 10, continuity: 10 }, riskLevels: { MEDIUM: 40, HIGH: 60, CRITICAL: 80 } } },
  ], G);

  const emp = (roles) => [{ tenantId: 't3', type: 'EMPLOYEE', roles, status: 'ACTIVE' }];
  S('users', [
    { id: 'u3_owner', name: 'Huỳnh Thanh Tùng', email: 'tung@saobien.example', locale: 'vi', memberships: emp(['TENANT_OWNER']) },
    { id: 'u3_am', name: 'Trương Mỹ Linh', email: 'linh@saobien.example', locale: 'vi', managerId: 'u3_owner', memberships: emp(['AREA_MANAGER']) },
    { id: 'u3_s1', name: 'Lê Hoàng Phúc', email: 'phuc@saobien.example', locale: 'vi', managerId: 'u3_am', memberships: emp(['SALES_REP']) },
    { id: 'u3_s2', name: 'Nguyễn Thị Diễm', email: 'diem@saobien.example', locale: 'vi', managerId: 'u3_am', memberships: emp(['SALES_REP']) },
    { id: 'u3_s3', name: 'Thạch Văn Sang', email: 'sang@saobien.example', locale: 'vi', managerId: 'u3_am', memberships: emp(['SALES_REP']) },
    { id: 'u3_care', name: 'Đoàn Ngọc Hân', email: 'han@saobien.example', locale: 'vi', memberships: emp(['DEALER_CARE']) },
    { id: 'u3_tech', name: 'KS. Phạm Minh Trí', email: 'tri@saobien.example', locale: 'vi', memberships: emp(['DEALER_CARE']) },
  ], G);

  S('legalEntities', t3([{ id: 'le_t3', code: 'SBA', name: 'Công ty CP Vật Tư Thủy Sản Sao Biển', taxId: '1900000031', address: 'TP Bạc Liêu, Bạc Liêu' }]));
  S('territories', t3([
    { id: 'tr3_sw', code: 'VBTN', name: L('Ven biển Tây Nam', 'Southwest coast'), managerUserId: 'u3_am' },
    { id: 'tr3_e', code: 'VBPD', name: L('Ven biển phía Đông', 'Eastern coast'), managerUserId: 'u3_am' },
    { id: 'tr3_r', code: 'VCT', name: L('Vùng nuôi cá tra', 'Pangasius belt'), managerUserId: 'u3_am' },
  ]));

  S('productLines', t3([
    { id: 'pl3_feed', code: 'TA', name: L('Thức ăn thủy sản', 'Aquafeed') }, { id: 'pl3_add', code: 'PG', name: L('Phụ gia và khoáng', 'Additives and minerals') },
    { id: 'pl3_env', code: 'MT', name: L('Xử lý môi trường ao nuôi', 'Pond environment') }, { id: 'pl3_med', code: 'TTS', name: L('Thuốc thủy sản', 'Aquaculture drugs') },
  ]));
  const SHRIMP = ['WHITELEG_SHRIMP', 'TIGER_SHRIMP'], FISH = ['PANGASIUS', 'TILAPIA'];
  const AP = (id, code, vi, en, line, cls, form, uom, pack, price, cost, species, extra) => Object.assign({ tenantId: 't3', id, code, name: L(vi, en), type: 'FINISHED', productLineId: line, productClass: cls, dosageForm: form, uom, pack, listPrice: price, standardCost: cost,
    storage: 'AMBIENT', shelfLifeMonths: 12, status: 'ACTIVE', restricted: false, prescription: false, species, withdrawalDays: 0 }, extra || {});
  S('products', [
    AP('p3_s40', 'SB-TOM40', 'Sao Biển Tôm 40 đạm, bao 25 kg', 'Sao Biển Shrimp 40% protein, 25 kg bag', 'pl3_feed', 'COMPOUND_FEED', 'PELLET', 'BAO', 'Bao 25 kg', 980000, 760000, SHRIMP, { shelfLifeMonths: 6 }),
    AP('p3_s35', 'SB-TOM35', 'Sao Biển Tôm 35 đạm, bao 25 kg', 'Sao Biển Shrimp 35% protein, 25 kg bag', 'pl3_feed', 'COMPOUND_FEED', 'PELLET', 'BAO', 'Bao 25 kg', 860000, 665000, SHRIMP, { shelfLifeMonths: 6 }),
    AP('p3_f28', 'SB-CA28', 'Sao Biển Cá 28 đạm viên nổi, bao 25 kg', 'Sao Biển Fish 28% protein floating, 25 kg bag', 'pl3_feed', 'COMPOUND_FEED', 'PELLET', 'BAO', 'Bao 25 kg', 345000, 268000, FISH, { shelfLifeMonths: 6 }),
    AP('p3_min', 'SB-KHOANG', 'Khoáng tạt ao Sao Biển Mineral, bao 10 kg', 'Sao Biển Mineral pond minerals, 10 kg bag', 'pl3_add', 'FEED_ADDITIVE', 'GRANULE', 'BAO', 'Bao 10 kg', 420000, 250000, SHRIMP),
    AP('p3_vitc', 'SB-VITC', 'Vitamin C trộn thức ăn, gói 1 kg', 'Vitamin C feed supplement, 1 kg', 'pl3_add', 'FEED_ADDITIVE', 'POWDER', 'GOI', 'Gói 1 kg', 185000, 96000, SHRIMP.concat(FISH)),
    AP('p3_bzt', 'SB-BZT', 'Men vi sinh xử lý đáy ao Bio-Đáy, 1 kg', 'Bio-Đáy pond-bottom probiotic, 1 kg', 'pl3_env', 'AQUA_ENVIRONMENT', 'POWDER', 'GOI', 'Gói 1 kg', 260000, 128000, SHRIMP),
    AP('p3_yuc', 'SB-YUCCA', 'Yucca hấp thu khí độc, can 5 lít', 'Yucca toxic gas absorber, 5 L', 'pl3_env', 'AQUA_ENVIRONMENT', 'LIQUID', 'CAN', 'Can 5 lít', 540000, 290000, SHRIMP.concat(FISH)),
    AP('p3_bkc', 'SB-BKC', 'BKC 80% sát trùng nước ao, can 5 lít', 'BKC 80% pond water disinfectant, 5 L', 'pl3_env', 'AQUA_ENVIRONMENT', 'LIQUID', 'CAN', 'Can 5 lít', 690000, 380000, SHRIMP.concat(FISH)),
    AP('p3_oxy', 'SB-OXY', 'Oxytetracycline trộn thức ăn thủy sản, 1 kg', 'Oxytetracycline aquafeed premix, 1 kg', 'pl3_med', 'VET_DRUG', 'POWDER', 'GOI', 'Gói 1 kg', 320000, 170000, FISH,
      { prescription: true, activeIngredient: 'Oxytetracycline HCl', strength: '500 mg/g', withdrawalDays: 30 }),
  ]);
  const REG = (id, productId, no, authority, to) => ({ tenantId: 't3', id, productId, registrationNo: no, authority, validFrom: D(-900), validTo: D(to), status: 'ACTIVE' });
  S('productRegistrations', [
    REG('r3_1', 'p3_s40', 'TS-SB-201', 'Cục Thủy sản', 640), REG('r3_2', 'p3_s35', 'TS-SB-202', 'Cục Thủy sản', 640), REG('r3_3', 'p3_f28', 'TS-SB-203', 'Cục Thủy sản', 410),
    REG('r3_4', 'p3_min', 'TS-SB-301', 'Cục Thủy sản', 300), REG('r3_5', 'p3_vitc', 'TS-SB-302', 'Cục Thủy sản', 55), REG('r3_6', 'p3_bzt', 'TS-SB-401', 'Cục Thủy sản', 720),
    REG('r3_7', 'p3_yuc', 'TS-SB-402', 'Cục Thủy sản', 520), REG('r3_8', 'p3_bkc', 'TS-SB-403', 'Cục Thủy sản', 480), REG('r3_9', 'p3_oxy', 'TY-SB-501', 'Cục Thú y', 260),
  ]);

  // ---- dealers: coastal shrimp shops and pangasius-belt stores -----------------
  const DEALERS = [
    [1, 'Đại lý Thủy Sản Ba Khía', 'STRATEGIC', 'tr3_sw', 'Bạc Liêu', 'Giá Rai', 9.24, 105.45, 'Ba Khía'],
    [2, 'Vật Tư Nuôi Tôm Năm Căn', 'STRATEGIC', 'tr3_sw', 'Cà Mau', 'Năm Căn', 8.76, 104.99, 'Hai Năm Căn'],
    [3, 'Cửa hàng Tôm Giống Đất Mũi', 'KEY', 'tr3_sw', 'Cà Mau', 'TP Cà Mau', 9.18, 105.15, 'Ba Đất Mũi'],
    [4, 'Thủy Sản Vĩnh Châu Xanh', 'KEY', 'tr3_sw', 'Sóc Trăng', 'Vĩnh Châu', 9.33, 105.98, 'Lâm Vĩnh Châu'],
    [5, 'Đại lý Ao Tôm An Biên', 'STANDARD', 'tr3_sw', 'Kiên Giang', 'An Biên', 9.82, 105.06, 'Út An Biên'],
    [6, 'Thủy Sản Cồn Ngao', 'KEY', 'tr3_e', 'Bến Tre', 'Bình Đại', 10.19, 106.69, 'Sáu Cồn Ngao'],
    [7, 'Vật Tư Thủy Sản Duyên Hải', 'STRATEGIC', 'tr3_e', 'Trà Vinh', 'Duyên Hải', 9.63, 106.49, 'Kim Duyên Hải'],
    [8, 'Đại lý Tôm Cá Gò Công', 'STANDARD', 'tr3_e', 'Tiền Giang', 'Gò Công', 10.36, 106.67, 'Tư Gò Công'],
    [9, 'Thức Ăn Cá Hồng Ngự', 'STRATEGIC', 'tr3_r', 'Đồng Tháp', 'Hồng Ngự', 10.81, 105.34, 'Bảy Hồng Ngự'],
    [10, 'Vật Tư Cá Tra Châu Phú', 'KEY', 'tr3_r', 'An Giang', 'Châu Phú', 10.57, 105.18, 'Chín Châu Phú'],
    [11, 'Thủy Sản Thốt Nốt', 'STANDARD', 'tr3_r', 'Cần Thơ', 'Thốt Nốt', 10.27, 105.53, 'Mười Thốt Nốt'],
  ];
  const REVENUE = { 1: 820e6, 2: 760e6, 3: 380e6, 4: 450e6, 5: 160e6, 6: 340e6, 7: 690e6, 8: 150e6, 9: 980e6, 10: 520e6, 11: 210e6 };
  const TREND = { 1: 1, 2: 0.96, 3: 1.02, 4: 0.9, 5: 1, 6: 1.03, 7: 1.01, 8: 0.97, 9: 1.04, 10: 1, 11: 0.92 };
  const did = (n) => 'a3d' + n;
  S('dealerParties', DEALERS.map(([n, name]) => ({ id: 'ap' + n, legalName: name, taxId: '19' + String(10000000 + n * 1013), registrationNo: 'ĐKKD-3' + String(n).padStart(3, '0') })), G);
  S('dealerAccounts', DEALERS.map(([n, name, cls, terr, prov, dist, lat, lng]) => ({ tenantId: 't3', id: did(n), dealerPartyId: 'ap' + n, code: 'SB-' + String(n).padStart(4, '0'), name, classification: cls, territoryId: terr,
    province: prov, district: dist, address: dist + ', ' + prov, status: 'ACTIVE', riskLevel: n <= 5 ? 'HIGH' : 'LOW', creditLimit: REVENUE[n] * 1.5, paymentTermDays: 30, lat, lng, onboardedAt: D(-700 + n * 25), portalActive: n === 7 || n === 9 })));
  S('dealerContacts', DEALERS.flatMap(([n, , , , , , , , owner]) => [
    { tenantId: 't3', id: 'c3_' + n, dealerAccountId: did(n), fullName: owner, contactType: 'OWNER', phone: '09' + String(30000000 + n * 811).slice(0, 8), email: 'chu' + n + '@daily-thuysan.example', isDecisionMaker: true, isPrimary: true, preferredLocale: 'vi', status: 'ACTIVE', consent: ['phone', 'zalo'] },
  ].concat(n >= 6 ? [{ tenantId: 't3', id: 'c3_' + n + 'b', dealerAccountId: did(n), fullName: 'Kỹ thuật ao ' + owner.split(' ').pop(), contactType: 'TECHNICAL', phone: '09' + String(40000000 + n * 613).slice(0, 8), isDecisionMaker: false, isPrimary: false, preferredLocale: 'vi', status: 'ACTIVE', consent: ['phone'] }] : [])));

  // Lê Hoàng Phúc alone holds the five southwest-coast dealers; the others have backups and care
  const AS = (id, n, user, role, from) => ({ tenantId: 't3', id, dealerAccountId: did(n), assigneeUserId: user, assigneeType: 'EMPLOYEE', role, status: 'ACTIVE', effectiveFrom: D(from), effectiveTo: null, assignedBy: 'u3_am', reason: 'INITIAL' });
  const primary = (n) => (n <= 5 ? 'u3_s1' : n <= 8 ? 'u3_s2' : 'u3_s3');
  S('salesAssignments', DEALERS.map(([n]) => AS('a3p' + n, n, primary(n), 'PRIMARY', -600 + n * 20)).concat([
    AS('a3b6', 6, 'u3_s3', 'BACKUP', -200), AS('a3b7', 7, 'u3_s3', 'BACKUP', -220), AS('a3b9', 9, 'u3_s2', 'BACKUP', -240), AS('a3b10', 10, 'u3_s2', 'BACKUP', -180),
    AS('a3c7', 7, 'u3_care', 'CUSTOMER_CARE', -300), AS('a3c9', 9, 'u3_care', 'CUSTOMER_CARE', -300), AS('a3m9', 9, 'u3_am', 'AREA_MANAGER', -400), AS('a3t6', 6, 'u3_tech', 'TECHNICAL_SUPPORT', -150),
  ]));

  const SUBJECTS = ['Kiểm tra tồn kho thức ăn tôm tại cửa hàng', 'Tư vấn xử lý đáy ao mùa mưa', 'Trao đổi chương trình chiết khấu vụ nuôi mới', 'Nhắc công nợ cuối vụ', 'Giới thiệu men vi sinh Bio-Đáy'];
  const KINDS = ['DEALER_VISIT', 'PHONE_CALL', 'MESSAGING', 'MEETING', 'CONSULTATION'];
  const tp = (id, n, by, daysAgo, k) => ({ tenantId: 't3', id, dealerAccountId: did(n), performedBy: by, type: KINDS[k % 5], channel: KINDS[k % 5] === 'DEALER_VISIT' ? 'IN_PERSON' : KINDS[k % 5] === 'MESSAGING' ? 'ZALO' : 'PHONE',
    occurredAt: new Date(Date.now() - daysAgo * 864e5).toISOString(), subject: SUBJECTS[k % 5], summary: SUBJECTS[k % 5], outcome: 'Đại lý ghi nhận, hẹn làm việc tiếp.', visibility: 'TEAM', source: 'MOBILE' });
  const own = DEALERS.flatMap(([n]) => [0, 1, 2, 3, 4].map((j) => tp('t3tp' + n + '_' + j, n, primary(n), 6 + n + j * 17, n + j)));
  const shared = [[6, 'u3_tech', 14], [6, 'u3_s3', 40], [7, 'u3_care', 9], [7, 'u3_s3', 33], [9, 'u3_am', 21], [9, 'u3_care', 12], [10, 'u3_s2', 27], [8, 'u3_care', 60]]
    .map(([n, by, ago], i) => tp('t3tx' + i, n, by, ago, i + 2));
  S('relationshipTouchpoints', own.concat(shared));
  S('relationshipContacts', DEALERS.map(([n]) => ({ tenantId: 't3', id: 'rc3_' + n, dealerAccountId: did(n), contactId: 'c3_' + n, internalUserId: primary(n), strength: n <= 5 ? 5 : 4, lastInteractionAt: D(-(6 + n)) })));
  S('relationshipCommitments', t3([
    { id: 'cm3_1', dealerAccountId: did(2), description: 'Đổi 30 bao Tôm 40 đạm bị ẩm', dueDate: D(-4), status: 'OVERDUE', responsibleUserId: 'u3_s1', createdBy: 'u3_s1' },
    { id: 'cm3_2', dealerAccountId: did(1), description: 'Hỗ trợ hội thảo kỹ thuật nuôi tôm vụ mới', dueDate: D(18), status: 'OPEN', responsibleUserId: 'u3_s1', createdBy: 'u3_s1' },
    { id: 'cm3_3', dealerAccountId: did(9), description: 'Giao thử 20 bao thức ăn cá viên nổi', dueDate: D(7), status: 'IN_PROGRESS', responsibleUserId: 'u3_s3', createdBy: 'u3_s3' },
  ]));

  S('salesSummaries', () => {
    const now = new Date();
    return DEALERS.flatMap(([n]) => [6, 5, 4, 3, 2, 1].map((i) => {
      const m = new Date(now.getFullYear(), now.getMonth() - i, 1);
      return { tenantId: 't3', id: 'ss3_' + n + '_' + i, dealerAccountId: did(n), month: m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0'),
        revenue: Math.round((REVENUE[n] * Math.pow(TREND[n], 6 - i) * (0.95 + ((n * 5 + i * 7) % 10) / 100)) / 1e5) * 1e5, source: 'IMPORT', verified: true };
    }));
  });
  S('continuitySnapshots', () => {
    const now = new Date();
    return [36, 38, 41, 43, 45, 47].map((score, i, all) => {
      const m = new Date(now.getFullYear(), now.getMonth() - (all.length - i), 1);
      return { tenantId: 't3', id: 'cs3_' + i, month: m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0'), score };
    });
  });
})(window.P);
