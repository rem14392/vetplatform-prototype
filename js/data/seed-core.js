// Shared sample data. All names are fictional. Rows default to tenant t1 unless tenantId is set.
(function (P) {
  const S = P.store.seed, D = P.days;
  const G = { global: true };
  const L = (vi, en) => ({ vi, en });

  S('tenants', [
    { id: 't1', code: 'ANKHANG', name: 'An Khang Vet', legalName: 'Công ty CP Dược Thú Y An Khang (dữ liệu mẫu)', productClasses: ['VET_DRUG', 'VET_BIOLOGICAL'], speciesGroups: ['LIVESTOCK', 'POULTRY'], defaultLocale: 'vi', currency: 'VND', timezone: 'Asia/Ho_Chi_Minh', status: 'ACTIVE',
      settings: { registrationBlock: 'HARD', licenseBlock: 'APPROVAL', discountApprovalPct: 8, allowNegativeStock: false, monitoringWindows: [30, 60, 90], strategicNeedsBackup: true, commissionBasis: 'INVOICE', gpsCheckIn: true,
        riskWeights: { singleContact: 25, coverage: 20, corporate: 15, digital: 10, concentration: 10, backup: 10, continuity: 10 }, riskLevels: { MEDIUM: 40, HIGH: 60, CRITICAL: 80 } } },
    { id: 't2', code: 'PHUDIEN', name: 'Phú Điền Feed', legalName: 'Công ty TNHH Thức Ăn Chăn Nuôi Phú Điền (dữ liệu mẫu)', productClasses: ['COMPOUND_FEED', 'PREMIX', 'FEED_ADDITIVE'], speciesGroups: ['LIVESTOCK', 'POULTRY'], defaultLocale: 'vi', currency: 'VND', timezone: 'Asia/Ho_Chi_Minh', status: 'ACTIVE', brand: { color: '#8a4b12', accent: '#ffd166', logo: null },
      settings: { registrationBlock: 'SOFT', licenseBlock: 'NONE', discountApprovalPct: 5, monitoringWindows: [30, 60, 90], riskWeights: { singleContact: 25, coverage: 20, corporate: 15, digital: 10, concentration: 10, backup: 10, continuity: 10 }, riskLevels: { MEDIUM: 40, HIGH: 60, CRITICAL: 80 } } },
  ], G);

  S('legalEntities', [
    { id: 'le1', code: 'AKV', name: 'Công ty CP Dược Thú Y An Khang', taxId: '0300000001', address: 'KCN Tân Đô, Long An' },
    { id: 'le2', code: 'AKD', name: 'Công ty TNHH Phân Phối An Khang', taxId: '0300000002', address: 'Quận Ninh Kiều, Cần Thơ' },
    { id: 'le_t2', tenantId: 't2', code: 'PDF', name: 'Công ty TNHH Phú Điền', taxId: '0300000009', address: 'Biên Hòa, Đồng Nai' },
  ]);
  S('departments', [
    { id: 'dep_sales', code: 'KD', name: L('Phòng Kinh doanh', 'Sales') }, { id: 'dep_care', code: 'CS', name: L('Chăm sóc đại lý', 'Dealer care') },
    { id: 'dep_fin', code: 'TC', name: L('Tài chính kế toán', 'Finance') }, { id: 'dep_proc', code: 'MH', name: L('Mua hàng', 'Procurement') },
    { id: 'dep_wh', code: 'KHO', name: L('Kho vận', 'Warehouse and logistics') }, { id: 'dep_prod', code: 'SX', name: L('Sản xuất', 'Production') },
    { id: 'dep_qc', code: 'QC', name: L('Kiểm nghiệm', 'Quality control') }, { id: 'dep_qa', code: 'QA', name: L('Đảm bảo chất lượng', 'Quality assurance') },
    { id: 'dep_ra', code: 'RA', name: L('Đăng ký thuốc', 'Regulatory affairs') }, { id: 'dep_hr', code: 'NS', name: L('Nhân sự', 'Human resources') }, { id: 'dep_bod', code: 'BGD', name: L('Ban giám đốc', 'Management') },
  ]);
  S('factories', [{ id: 'fac1', code: 'NM1', name: L('Nhà máy Long An (GMP)', 'Long An plant (GMP)'), legalEntityId: 'le1' }]);
  S('warehouses', [
    { id: 'wh_rm', code: 'NL', name: L('Kho nguyên liệu', 'Raw material warehouse'), type: 'RAW', storage: 'AMBIENT', legalEntityId: 'le1' },
    { id: 'wh_fg', code: 'TP', name: L('Kho thành phẩm Long An', 'Finished goods, Long An'), type: 'FINISHED', storage: 'AMBIENT', legalEntityId: 'le1' },
    { id: 'wh_cold', code: 'LANH', name: L('Kho lạnh 2–8 °C', 'Cold store 2–8 °C'), type: 'FINISHED', storage: 'COLD', legalEntityId: 'le1' },
    { id: 'wh_ct', code: 'CT', name: L('Kho chi nhánh Cần Thơ', 'Cần Thơ branch warehouse'), type: 'FINISHED', storage: 'AMBIENT', legalEntityId: 'le2' },
  ]);

  const emp = (roles, extra) => [Object.assign({ tenantId: 't1', type: 'EMPLOYEE', roles, status: 'ACTIVE' }, extra || {})];
  S('users', [
    { id: 'u_owner', name: 'Trần Minh Khang', email: 'khang@ankhang.example', locale: 'vi', memberships: emp(['TENANT_OWNER']) },
    { id: 'u_sd', name: 'Lê Thị Hương', email: 'huong@ankhang.example', locale: 'vi', managerId: 'u_owner', memberships: emp(['SALES_DIRECTOR']) },
    { id: 'u_am', name: 'Phạm Quốc Bảo', email: 'bao@ankhang.example', locale: 'vi', managerId: 'u_sd', memberships: emp(['AREA_MANAGER']) },
    { id: 'u_s1', name: 'Nguyễn Văn Tâm', email: 'tam@ankhang.example', locale: 'vi', managerId: 'u_am', memberships: emp(['SALES_REP']) },
    { id: 'u_s2', name: 'Đỗ Thị Lan', email: 'lan@ankhang.example', locale: 'vi', managerId: 'u_am', memberships: emp(['SALES_REP']) },
    { id: 'u_s3', name: 'Huỳnh Gia Huy', email: 'huy@ankhang.example', locale: 'en', managerId: 'u_am', memberships: emp(['SALES_REP']) },
    { id: 'u_agent', name: 'Võ Thành Đạt', email: 'dat.vo@agent.example', locale: 'vi', managerId: 'u_am', memberships: [{ tenantId: 't1', type: 'AGENT', roles: ['INDEPENDENT_AGENT'], status: 'ACTIVE' }, { tenantId: 't2', type: 'AGENT', roles: ['INDEPENDENT_AGENT'], status: 'ACTIVE' }] },
    { id: 'u_care', name: 'Bùi Thị Mai', email: 'mai@ankhang.example', locale: 'vi', memberships: emp(['DEALER_CARE']) },
    { id: 'u_tech', name: 'BSTY. Lâm Hoàng Nam', email: 'nam@ankhang.example', locale: 'vi', memberships: emp(['DEALER_CARE']) },
    { id: 'u_fin', name: 'Hoàng Văn Sơn', email: 'son@ankhang.example', locale: 'vi', memberships: emp(['FINANCE_CONTROLLER']) },
    { id: 'u_acc', name: 'Tạ Thị Bích', email: 'bich@ankhang.example', locale: 'vi', managerId: 'u_fin', memberships: emp(['ACCOUNTANT']) },
    { id: 'u_proc', name: 'Đặng Thị Thu', email: 'thu@ankhang.example', locale: 'vi', memberships: emp(['PROCUREMENT_OFFICER']) },
    { id: 'u_procm', name: 'Quách Văn Long', email: 'long@ankhang.example', locale: 'vi', memberships: emp(['PROCUREMENT_MANAGER']) },
    { id: 'u_wh', name: 'Lý Văn Hùng', email: 'hung@ankhang.example', locale: 'vi', memberships: emp(['WAREHOUSE_OPERATOR']) },
    { id: 'u_whm', name: 'Cao Thị Diệp', email: 'diep@ankhang.example', locale: 'vi', memberships: emp(['WAREHOUSE_MANAGER']) },
    { id: 'u_plan', name: 'Trịnh Quang Huy', email: 'qhuy@ankhang.example', locale: 'vi', memberships: emp(['PRODUCTION_PLANNER']) },
    { id: 'u_op', name: 'Mai Văn Phúc', email: 'phuc@ankhang.example', locale: 'vi', memberships: emp(['PRODUCTION_OPERATOR']) },
    { id: 'u_op2', name: 'Lưu Thị Kim', email: 'kim@ankhang.example', locale: 'vi', memberships: emp(['PRODUCTION_OPERATOR']) },
    { id: 'u_qc', name: 'Ngô Thị Yến', email: 'yen@ankhang.example', locale: 'vi', memberships: emp(['QC_ANALYST']) },
    { id: 'u_qa', name: 'DS. Vũ Đức Anh', email: 'anh@ankhang.example', locale: 'en', memberships: emp(['QA_APPROVER']) },
    { id: 'u_ra', name: 'Phan Thị Ngọc', email: 'ngoc@ankhang.example', locale: 'vi', memberships: emp(['REGULATORY_OFFICER']) },
    { id: 'u_hr', name: 'Dương Thị Hoa', email: 'hoa@ankhang.example', locale: 'vi', memberships: emp(['HR_MANAGER']) },
    { id: 'u_mt', name: 'Kiều Văn Tài', email: 'tai@ankhang.example', locale: 'vi', memberships: emp(['MAINTENANCE_TECH']) },
    { id: 'u_admin', name: 'Tô Minh Đức', email: 'duc@ankhang.example', locale: 'vi', memberships: emp(['TENANT_ADMIN']) },
    { id: 'u_dealer', name: 'Châu Văn Lợi', email: 'loi@hoabinhvet.example', locale: 'vi', memberships: [{ tenantId: 't1', type: 'DEALER', roles: ['DEALER_OWNER'], status: 'ACTIVE', dealerAccountId: 'd1' }] },
    { id: 'u_dealer2', name: 'Susan Trương', email: 'susan@greenfarm.example', locale: 'en', memberships: [{ tenantId: 't1', type: 'DEALER', roles: ['DEALER_STAFF'], status: 'ACTIVE', dealerAccountId: 'd7' }] },
    { id: 'u_owner2', name: 'Lâm Phú Điền', email: 'dien@phudien.example', locale: 'vi', memberships: [{ tenantId: 't2', type: 'EMPLOYEE', roles: ['TENANT_OWNER'], status: 'ACTIVE' }] },
    { id: 'u_plat', name: 'Platform Operations', email: 'ops@platform.example', locale: 'en', memberships: [{ tenantId: 't1', type: 'PLATFORM', roles: ['PLATFORM_ADMIN'], status: 'ACTIVE' }] },
  ], G);

  const E = (id, userId, code, departmentId, jobTitle, hire, status) => ({ id, userId, code, departmentId, jobTitle, hireDate: hire, status: status || 'ACTIVE', legalEntityId: 'le1', baseSalary: 12e6 + (code.charCodeAt(4) % 7) * 3e6 });
  S('employees', [
    E('e_owner', 'u_owner', 'NV-001', 'dep_bod', L('Tổng giám đốc', 'General director'), '2012-03-01'), E('e_sd', 'u_sd', 'NV-002', 'dep_sales', L('Giám đốc kinh doanh', 'Sales director'), '2014-06-15'),
    E('e_am', 'u_am', 'NV-010', 'dep_sales', L('Quản lý khu vực ĐBSCL', 'Mekong Delta area manager'), '2016-02-01'), E('e_s1', 'u_s1', 'NV-021', 'dep_sales', L('Nhân viên kinh doanh', 'Sales representative'), '2017-09-10'),
    E('e_s2', 'u_s2', 'NV-022', 'dep_sales', L('Nhân viên kinh doanh', 'Sales representative'), '2019-04-01'), E('e_s3', 'u_s3', 'NV-023', 'dep_sales', L('Nhân viên kinh doanh', 'Sales representative'), '2024-08-01'),
    E('e_care', 'u_care', 'NV-030', 'dep_care', L('Chuyên viên chăm sóc đại lý', 'Dealer care specialist'), '2020-01-06'), E('e_tech', 'u_tech', 'NV-031', 'dep_care', L('Bác sĩ thú y kỹ thuật', 'Technical veterinarian'), '2018-05-20'),
    E('e_fin', 'u_fin', 'NV-040', 'dep_fin', L('Kế toán trưởng', 'Finance controller'), '2013-01-10'), E('e_acc', 'u_acc', 'NV-041', 'dep_fin', L('Kế toán tổng hợp', 'General accountant'), '2021-03-01'),
    E('e_proc', 'u_proc', 'NV-050', 'dep_proc', L('Nhân viên mua hàng', 'Procurement officer'), '2019-07-01'), E('e_procm', 'u_procm', 'NV-051', 'dep_proc', L('Trưởng phòng mua hàng', 'Procurement manager'), '2015-07-01'),
    E('e_wh', 'u_wh', 'NV-060', 'dep_wh', L('Thủ kho', 'Warehouse operator'), '2018-11-01'), E('e_whm', 'u_whm', 'NV-061', 'dep_wh', L('Quản lý kho', 'Warehouse manager'), '2016-10-01'),
    E('e_plan', 'u_plan', 'NV-070', 'dep_prod', L('Trưởng ca kế hoạch sản xuất', 'Production planner'), '2015-09-01'), E('e_op', 'u_op', 'NV-071', 'dep_prod', L('Công nhân pha chế', 'Compounding operator'), '2019-02-11'),
    E('e_op2', 'u_op2', 'NV-072', 'dep_prod', L('Công nhân đóng gói', 'Packaging operator'), '2021-06-01'), E('e_qc', 'u_qc', 'NV-080', 'dep_qc', L('Kiểm nghiệm viên', 'QC analyst'), '2018-08-01'),
    E('e_qa', 'u_qa', 'NV-081', 'dep_qa', L('Trưởng phòng QA', 'Head of QA'), '2014-04-01'), E('e_ra', 'u_ra', 'NV-082', 'dep_ra', L('Chuyên viên đăng ký thuốc', 'Regulatory affairs officer'), '2017-01-15'),
    E('e_hr', 'u_hr', 'NV-090', 'dep_hr', L('Trưởng phòng nhân sự', 'HR manager'), '2015-05-05'), E('e_mt', 'u_mt', 'NV-091', 'dep_prod', L('Kỹ thuật viên bảo trì', 'Maintenance technician'), '2020-09-01'),
    E('e_admin', 'u_admin', 'NV-095', 'dep_bod', L('Quản trị hệ thống', 'System administrator'), '2022-02-01'),
  ]);

  S('territories', [
    { id: 'tr_mk', code: 'DBSCL', name: L('Đồng bằng sông Cửu Long', 'Mekong Delta'), managerUserId: 'u_am' },
    { id: 'tr_se', code: 'DNB', name: L('Đông Nam Bộ', 'Southeast'), managerUserId: 'u_am' },
    { id: 'tr_ch', code: 'TN', name: L('Tây Nguyên', 'Central Highlands'), managerUserId: 'u_sd' },
    { id: 'tr_t2', tenantId: 't2', code: 'DNB', name: L('Đông Nam Bộ', 'Southeast') },
  ]);

  S('productLines', [
    { id: 'pl_ab', code: 'KS', name: L('Kháng sinh', 'Antibiotics') }, { id: 'pl_par', code: 'KST', name: L('Trị ký sinh trùng', 'Antiparasitics') },
    { id: 'pl_nut', code: 'DD', name: L('Vitamin và bổ trợ', 'Vitamins and supplements') }, { id: 'pl_vac', code: 'VX', name: L('Vắc-xin', 'Vaccines') }, { id: 'pl_dis', code: 'ST', name: L('Sát trùng', 'Disinfectants') },
  ]);
  const FG = (id, code, vi, en, line, form, pack, price, cost, extra) => Object.assign({ id, code, name: L(vi, en), type: 'FINISHED', productLineId: line, dosageForm: form, uom: 'CHAI', pack, listPrice: price, standardCost: cost, storage: 'AMBIENT', shelfLifeMonths: 24, status: 'ACTIVE', restricted: false, prescription: false, productClass: 'VET_DRUG', species: ['PIG', 'CHICKEN', 'DUCK'], withdrawalDays: 7 }, extra || {});
  const RM = (id, code, vi, en, type, uom, cost, extra) => Object.assign({ id, code, name: L(vi, en), type, uom, standardCost: cost, storage: 'AMBIENT', status: 'ACTIVE', lotTracked: true }, extra || {});
  S('products', [
    FG('p_amox', 'AK-AMOX50', 'Amoxi-K 50% bột hòa tan 1 kg', 'Amoxi-K 50% soluble powder 1 kg', 'pl_ab', 'POWDER', 'Gói 1 kg', 680000, 390000, { uom: 'GOI', prescription: true, activeIngredient: 'Amoxicillin trihydrate', strength: '500 mg/g' }),
    FG('p_enro', 'AK-ENRO10', 'Enro-K 10% dung dịch uống 1 lít', 'Enro-K 10% oral solution 1 L', 'pl_ab', 'ORAL_SOLUTION', 'Chai 1 lít', 520000, 285000, { prescription: true, activeIngredient: 'Enrofloxacin', strength: '100 mg/ml' }),
    FG('p_tylo', 'AK-TYLO20', 'Tylo-K 200 tiêm 100 ml', 'Tylo-K 200 injectable 100 ml', 'pl_ab', 'INJECTABLE', 'Lọ 100 ml', 145000, 72000, { uom: 'LO', prescription: true, activeIngredient: 'Tylosin tartrate', strength: '200 mg/ml', withdrawalDays: 21 }),
    FG('p_flor', 'AK-FLOR30', 'Flor-K 30% tiêm 100 ml', 'Flor-K 30% injectable 100 ml', 'pl_ab', 'INJECTABLE', 'Lọ 100 ml', 198000, 104000, { uom: 'LO', prescription: true, activeIngredient: 'Florfenicol', strength: '300 mg/ml', withdrawalDays: 30 }),
    FG('p_iver', 'AK-IVER1', 'Iver-K 1% tiêm 50 ml', 'Iver-K 1% injectable 50 ml', 'pl_par', 'INJECTABLE', 'Lọ 50 ml', 96000, 41000, { uom: 'LO', activeIngredient: 'Ivermectin', strength: '10 mg/ml', withdrawalDays: 28 }),
    FG('p_ade', 'AK-ADE', 'Vita-K ADE tiêm 100 ml', 'Vita-K ADE injectable 100 ml', 'pl_nut', 'INJECTABLE', 'Lọ 100 ml', 88000, 37000, { uom: 'LO', activeIngredient: 'Vitamin A, D3, E', withdrawalDays: 0 }),
    FG('p_elec', 'AK-ELEC', 'Điện giải K-Lyte 1 kg', 'K-Lyte electrolyte 1 kg', 'pl_nut', 'POWDER', 'Gói 1 kg', 115000, 52000, { uom: 'GOI', activeIngredient: 'Na, K, glucose, vitamin C', withdrawalDays: 0 }),
    FG('p_keta', 'AK-KETA', 'Keta-K 10% tiêm 10 ml', 'Keta-K 10% injectable 10 ml', 'pl_ab', 'INJECTABLE', 'Lọ 10 ml', 210000, 98000, { uom: 'LO', restricted: true, prescription: true, activeIngredient: 'Ketamine HCl', strength: '100 mg/ml', productLineId: 'pl_par' }),
    FG('p_nd', 'AK-VXND', 'Vắc-xin Newcastle K-ND 1000 liều', 'K-ND Newcastle vaccine 1000 doses', 'pl_vac', 'VACCINE', 'Lọ 1000 liều', 165000, 80000, { uom: 'LO', storage: 'COLD', shelfLifeMonths: 18, productClass: 'VET_BIOLOGICAL', species: ['CHICKEN'], withdrawalDays: 0 }),
    FG('p_iod', 'AK-IOD', 'K-Iodine sát trùng 5 lít', 'K-Iodine disinfectant 5 L', 'pl_dis', 'TOPICAL', 'Can 5 lít', 430000, 215000, { uom: 'CAN', activeIngredient: 'PVP Iodine 10%', withdrawalDays: 0 }),
    RM('m_amox', 'NL-AMOX', 'Amoxicillin trihydrate (hoạt chất)', 'Amoxicillin trihydrate (API)', 'RAW', 'KG', 720000, { materialClass: 'API' }),
    RM('m_enro', 'NL-ENRO', 'Enrofloxacin (hoạt chất)', 'Enrofloxacin (API)', 'RAW', 'KG', 950000, { materialClass: 'API' }),
    RM('m_tylo', 'NL-TYLO', 'Tylosin tartrate (hoạt chất)', 'Tylosin tartrate (API)', 'RAW', 'KG', 1350000, { materialClass: 'API' }),
    RM('m_keta', 'NL-KETA', 'Ketamine HCl (hoạt chất kiểm soát đặc biệt)', 'Ketamine HCl (controlled API)', 'RAW', 'KG', 5200000, { materialClass: 'API', restricted: true }),
    RM('m_lact', 'NL-LACT', 'Lactose monohydrate (tá dược)', 'Lactose monohydrate (excipient)', 'RAW', 'KG', 38000, { materialClass: 'EXCIPIENT' }),
    RM('m_pg', 'NL-PG', 'Propylene glycol (tá dược)', 'Propylene glycol (excipient)', 'RAW', 'KG', 56000, { materialClass: 'EXCIPIENT' }),
    RM('m_wfi', 'NL-WFI', 'Nước cất pha tiêm', 'Water for injection', 'RAW', 'L', 4000, { materialClass: 'EXCIPIENT' }),
    RM('k_bag', 'BB-BAG1', 'Túi nhôm 1 kg in sẵn', 'Printed aluminium pouch 1 kg', 'PACKAGING', 'CAI', 3200, { materialClass: 'PACKAGING' }),
    RM('k_vial', 'BB-VIAL100', 'Lọ thủy tinh 100 ml + nút cao su', 'Glass vial 100 ml with stopper', 'PACKAGING', 'CAI', 4100, { materialClass: 'PACKAGING' }),
    RM('k_bot', 'BB-BOT1L', 'Chai HDPE 1 lít + nhãn', 'HDPE bottle 1 L with label', 'PACKAGING', 'CAI', 6800, { materialClass: 'PACKAGING' }),
  ]);
  const REG = (id, productId, no, to, status) => ({ id, productId, registrationNo: no, authority: 'Cục Thú y', validFrom: D(-1500), validTo: to, status: status || 'ACTIVE' });
  S('productRegistrations', [
    REG('r1', 'p_amox', 'LA-AK-101', D(410)), REG('r2', 'p_enro', 'LA-AK-102', D(38)), REG('r3', 'p_tylo', 'LA-AK-103', D(620)), REG('r4', 'p_flor', 'LA-AK-104', D(-12), 'EXPIRED'),
    REG('r5', 'p_iver', 'LA-AK-105', D(300)), REG('r6', 'p_ade', 'LA-AK-106', D(900)), REG('r7', 'p_elec', 'LA-AK-107', D(700)), REG('r8', 'p_keta', 'LA-AK-108', D(240)),
    REG('r9', 'p_nd', 'LA-AK-109', D(500)), REG('r10', 'p_iod', 'LA-AK-110', D(820)),
  ]);

  const SUP = (id, code, name, cat, status, country, validTo) => ({ id, code, name, category: cat, status, country, qualificationValidTo: validTo, paymentTermDays: 30, contactName: 'Phòng kinh doanh', phone: '028 0000 ' + code.slice(-4) });
  S('suppliers', [
    SUP('s1', 'NCC-0001', 'Công ty TNHH Hóa Dược Sao Mai (mẫu)', 'API', 'QUALIFIED', 'VN', D(200)), SUP('s2', 'NCC-0002', 'Zhejiang Meditech Trading (sample)', 'API', 'QUALIFIED', 'CN', D(25)),
    SUP('s3', 'NCC-0003', 'Công ty CP Tá Dược Miền Nam (mẫu)', 'EXCIPIENT', 'QUALIFIED', 'VN', D(330)), SUP('s4', 'NCC-0004', 'Bao Bì Tân Phát (mẫu)', 'PACKAGING', 'QUALIFIED', 'VN', D(150)),
    SUP('s5', 'NCC-0005', 'Indo Pharma Chem (sample)', 'API', 'QUALIFYING', 'IN', null), SUP('s6', 'NCC-0006', 'Thủy Tinh Y Tế Bình Dương (mẫu)', 'PACKAGING', 'DISQUALIFIED', 'VN', D(-40)),
  ]);

  const LOT = (id, lotNo, productId, wh, qty, uom, mfg, exp, status, cost, extra) => Object.assign({ id, lotNo, productId, warehouseId: wh, qty, uom, mfgDate: D(mfg), expiryDate: D(exp), status, unitCost: cost, statusHistory: [] }, extra || {});
  S('inventoryLots', [
    LOT('l_amox_a', 'TP2609-011', 'p_amox', 'wh_fg', 1400, 'GOI', -60, 660, 'RELEASED', 388000, { batchId: 'b1' }), LOT('l_amox_b', 'TP2611-004', 'p_amox', 'wh_fg', 2000, 'GOI', -6, 714, 'QUARANTINE', 391000, { batchId: 'b2' }),
    LOT('l_enro_a', 'TP2607-020', 'p_enro', 'wh_fg', 620, 'CHAI', -130, 590, 'RELEASED', 283000), LOT('l_enro_b', 'TP2504-007', 'p_enro', 'wh_fg', 90, 'CHAI', -590, 20, 'RELEASED', 279000),
    LOT('l_tylo_a', 'TP2608-015', 'p_tylo', 'wh_fg', 3100, 'LO', -95, 625, 'RELEASED', 71500), LOT('l_flor_a', 'TP2606-009', 'p_flor', 'wh_fg', 1250, 'LO', -160, 560, 'RELEASED', 103500),
    LOT('l_iver_a', 'TP2609-002', 'p_iver', 'wh_fg', 2600, 'LO', -70, 650, 'RELEASED', 40800), LOT('l_ade_a', 'TP2610-006', 'p_ade', 'wh_fg', 1900, 'LO', -40, 680, 'RELEASED', 36900),
    LOT('l_elec_a', 'TP2610-018', 'p_elec', 'wh_ct', 800, 'GOI', -35, 685, 'RELEASED', 51800), LOT('l_elec_b', 'TP2604-003', 'p_elec', 'wh_fg', 150, 'GOI', -740, -10, 'RELEASED', 50500),
    LOT('l_keta_a', 'TP2609-021', 'p_keta', 'wh_fg', 340, 'LO', -65, 655, 'RELEASED', 97500), LOT('l_nd_a', 'VX2610-001', 'p_nd', 'wh_cold', 900, 'LO', -30, 510, 'RELEASED', 79500),
    LOT('l_nd_b', 'VX2611-002', 'p_nd', 'wh_cold', 600, 'LO', -4, 536, 'BLOCKED', 79800), LOT('l_iod_a', 'TP2610-012', 'p_iod', 'wh_fg', 420, 'CAN', -45, 675, 'RELEASED', 214000),
    LOT('l_tylo_ct', 'TP2608-016', 'p_tylo', 'wh_ct', 700, 'LO', -92, 628, 'RELEASED', 71500),
    LOT('lm_amox_a', 'NL2608-031', 'm_amox', 'wh_rm', 480, 'KG', -100, 990, 'RELEASED', 718000, { supplierId: 's1', supplierLot: 'SM-AMX-2231', assay: 99.1 }), LOT('lm_amox_b', 'NL2611-044', 'm_amox', 'wh_rm', 500, 'KG', -8, 1080, 'QUARANTINE', 722000, { supplierId: 's2', supplierLot: 'ZJ-0091-A', assay: null }),
    LOT('lm_enro_a', 'NL2607-012', 'm_enro', 'wh_rm', 160, 'KG', -140, 950, 'RELEASED', 948000, { supplierId: 's2', supplierLot: 'ZJ-ENR-771', assay: 99.4 }), LOT('lm_tylo_a', 'NL2609-005', 'm_tylo', 'wh_rm', 95, 'KG', -75, 1000, 'RELEASED', 1348000, { supplierId: 's1', supplierLot: 'SM-TYL-118', assay: 98.6 }),
    LOT('lm_keta_a', 'NL2609-019', 'm_keta', 'wh_rm', 12.5, 'KG', -70, 1020, 'RELEASED', 5190000, { supplierId: 's1', supplierLot: 'SM-KET-014', assay: 99.8 }),
    LOT('lm_lact_a', 'NL2610-002', 'm_lact', 'wh_rm', 3200, 'KG', -50, 1040, 'RELEASED', 37800, { supplierId: 's3', supplierLot: 'TD-L-5520' }), LOT('lm_lact_r', 'NL2610-040', 'm_lact', 'wh_rm', 600, 'KG', -20, 1070, 'REJECTED', 38200, { supplierId: 's3', supplierLot: 'TD-L-5601' }),
    LOT('lm_pg_a', 'NL2609-028', 'm_pg', 'wh_rm', 1800, 'KG', -80, 1010, 'RELEASED', 55600, { supplierId: 's3', supplierLot: 'TD-PG-3310' }), LOT('lm_wfi_a', 'NL2611-001', 'm_wfi', 'wh_rm', 5000, 'L', -10, 80, 'RELEASED', 4000),
    LOT('lk_bag_a', 'BB2610-007', 'k_bag', 'wh_rm', 24000, 'CAI', -45, 1500, 'RELEASED', 3180, { supplierId: 's4' }), LOT('lk_vial_a', 'BB2609-003', 'k_vial', 'wh_rm', 38000, 'CAI', -85, 1500, 'RELEASED', 4080, { supplierId: 's4' }), LOT('lk_bot_a', 'BB2610-010', 'k_bot', 'wh_rm', 9000, 'CAI', -40, 1500, 'RELEASED', 6750, { supplierId: 's4' }),
  ]);

  // ---- dealers ------------------------------------------------------------
  S('dealerParties', [
    ['dp1', 'Hộ kinh doanh Thuốc Thú Y Hòa Bình', '1800100101'], ['dp2', 'Công ty TNHH Thú Y Miền Tây Xanh', '1800100102'], ['dp3', 'Cửa hàng Vật Tư Chăn Nuôi Tám Hiền', '1800100103'], ['dp4', 'Đại lý Thú Y Phước Lộc', '1800100104'],
    ['dp5', 'Công ty TNHH Nông Nghiệp Sông Hậu', '1800100105'], ['dp6', 'Hộ kinh doanh Thú Y Út Mười', '1800100106'], ['dp7', 'GreenFarm Vet Supplies Co., Ltd', '3600100107'], ['dp8', 'Đại lý Thuốc Thú Y Đồng Xanh', '3600100108'],
    ['dp9', 'Cửa hàng Thú Y Bảy Nhân', '3600100109'], ['dp10', 'Công ty TNHH Chăn Nuôi Thịnh Vượng', '3700100110'], ['dp11', 'Đại lý Thú Y Tây Nguyên Xanh', '6000100111'], ['dp12', 'Hộ kinh doanh Thú Y Buôn Hồ', '6000100112'],
    ['dp13', 'Cửa hàng Thú Y Kim Ngân', '1800100113'], ['dp14', 'Đại lý Vật Tư Thú Y Hai Lúa', '1800100114'],
  ].map(([id, legalName, taxId]) => ({ id, legalName, taxId, registrationNo: 'ĐKKD-' + taxId.slice(-4) })), G);

  const DA = (n, name, cls, terr, prov, dist, status, risk, credit, lat, lng, extra) => Object.assign({ id: 'd' + n, dealerPartyId: 'dp' + n, code: 'ĐL-' + String(n).padStart(4, '0'), name, classification: cls, territoryId: terr, province: prov, district: dist, address: dist + ', ' + prov, status, riskLevel: risk, creditLimit: credit, paymentTermDays: 30, lat, lng, onboardedAt: D(-900 + n * 40), portalActive: false }, extra || {});
  S('dealerAccounts', [
    DA(1, 'Thú Y Hòa Bình', 'STRATEGIC', 'tr_mk', 'Cần Thơ', 'Ninh Kiều', 'ACTIVE', 'CRITICAL', 600e6, 10.034, 105.787, { portalActive: true }), DA(2, 'Thú Y Miền Tây Xanh', 'STRATEGIC', 'tr_mk', 'Vĩnh Long', 'Long Hồ', 'ACTIVE', 'HIGH', 500e6, 10.236, 105.98),
    DA(3, 'Vật Tư Chăn Nuôi Tám Hiền', 'KEY', 'tr_mk', 'Đồng Tháp', 'Cao Lãnh', 'ACTIVE', 'HIGH', 300e6, 10.46, 105.632), DA(4, 'Thú Y Phước Lộc', 'KEY', 'tr_mk', 'An Giang', 'Châu Thành', 'ACTIVE', 'MEDIUM', 250e6, 10.44, 105.39),
    DA(5, 'Nông Nghiệp Sông Hậu', 'STRATEGIC', 'tr_mk', 'Hậu Giang', 'Vị Thanh', 'ACTIVE', 'HIGH', 550e6, 9.784, 105.47), DA(6, 'Thú Y Út Mười', 'STANDARD', 'tr_mk', 'Sóc Trăng', 'Mỹ Xuyên', 'ACTIVE', 'MEDIUM', 120e6, 9.56, 105.99),
    DA(7, 'GreenFarm Vet Supplies', 'STRATEGIC', 'tr_se', 'Đồng Nai', 'Trảng Bom', 'ACTIVE', 'LOW', 700e6, 10.95, 107.0, { portalActive: true }), DA(8, 'Thú Y Đồng Xanh', 'KEY', 'tr_se', 'Đồng Nai', 'Xuân Lộc', 'ACTIVE', 'LOW', 280e6, 10.93, 107.4),
    DA(9, 'Thú Y Bảy Nhân', 'STANDARD', 'tr_se', 'Bình Phước', 'Chơn Thành', 'ACTIVE', 'MEDIUM', 100e6, 11.43, 106.61), DA(10, 'Chăn Nuôi Thịnh Vượng', 'KEY', 'tr_se', 'Bình Dương', 'Phú Giáo', 'INACTIVE', 'HIGH', 260e6, 11.3, 106.78),
    DA(11, 'Thú Y Tây Nguyên Xanh', 'KEY', 'tr_ch', 'Đắk Lắk', 'Buôn Ma Thuột', 'ACTIVE', 'MEDIUM', 240e6, 12.68, 108.05), DA(12, 'Thú Y Buôn Hồ', 'STANDARD', 'tr_ch', 'Đắk Lắk', 'Buôn Hồ', 'ACTIVE', 'LOW', 90e6, 12.92, 108.27),
    DA(13, 'Thú Y Kim Ngân', 'STANDARD', 'tr_mk', 'Kiên Giang', 'Rạch Giá', 'VERIFYING', 'LOW', 80e6, 10.01, 105.08), DA(14, 'Vật Tư Thú Y Hai Lúa', 'STANDARD', 'tr_mk', 'Bạc Liêu', 'Hòa Bình', 'CHURNED', 'CRITICAL', 110e6, 9.28, 105.72),
    { id: 't2d1', tenantId: 't2', dealerPartyId: 'dp3', code: 'PD-0007', name: 'Tám Hiền (thức ăn chăn nuôi)', classification: 'KEY', territoryId: 'tr_t2', province: 'Đồng Tháp', district: 'Cao Lãnh', address: 'Cao Lãnh, Đồng Tháp', status: 'ACTIVE', riskLevel: 'LOW', creditLimit: 900e6, paymentTermDays: 15 },
    { id: 't2d2', tenantId: 't2', dealerPartyId: 'dp8', code: 'PD-0012', name: 'Đồng Xanh Feed', classification: 'STANDARD', territoryId: 'tr_t2', province: 'Đồng Nai', district: 'Xuân Lộc', address: 'Xuân Lộc, Đồng Nai', status: 'ACTIVE', riskLevel: 'LOW', creditLimit: 400e6, paymentTermDays: 15 },
  ]);

  const names = ['Châu Văn Lợi', 'Trần Thị Sáu', 'Nguyễn Văn Tám', 'Lê Phước Lộc', 'Phan Sông Hậu', 'Võ Văn Út', 'Susan Trương', 'Đinh Đồng Xanh', 'Bảy Nhân', 'Lý Thịnh', 'Y Wang Niê', 'H’Lan Êban', 'Kim Ngân', 'Hai Lúa'];
  const contacts = [];
  names.forEach((full, i) => {
    const n = i + 1;
    contacts.push({ id: 'c' + n, dealerAccountId: 'd' + n, fullName: full, contactType: 'OWNER', phone: '09' + String(10000000 + n * 731).slice(0, 8), email: 'lienhe' + n + '@daily.example', isDecisionMaker: true, isPrimary: true, preferredLocale: n === 7 ? 'en' : 'vi', status: 'ACTIVE', consent: ['phone', 'zalo'].concat(n % 3 !== 0 ? ['email'] : [], n % 2 === 0 ? ['sms'] : []) });
    if (n % 2 === 1) contacts.push({ id: 'c' + n + 'b', dealerAccountId: 'd' + n, fullName: 'Kế toán ' + full.split(' ').pop(), contactType: 'ACCOUNTANT', phone: '09' + String(20000000 + n * 517).slice(0, 8), email: 'ketoan' + n + '@daily.example', isDecisionMaker: false, isPrimary: false, preferredLocale: 'vi', status: 'ACTIVE', consent: ['phone', 'email'] });
  });
  S('dealerContacts', contacts);

  S('dealerLicenses', Array.from({ length: 14 }, (_, i) => {
    const n = i + 1;
    const validTo = n === 3 ? D(-20) : n === 6 ? D(22) : D(200 + n * 30);
    return { id: 'lic' + n, dealerAccountId: 'd' + n, licenseNo: 'GCN-TY-' + (2200 + n), issuedBy: 'Chi cục Chăn nuôi và Thú y', scope: 'Buôn bán thuốc thú y', validFrom: D(-1200), validTo, status: n === 3 ? 'EXPIRED' : n === 13 ? 'PENDING' : 'VALID' };
  }));

  const AS = (id, dealer, user, role, from, extra) => Object.assign({ id, dealerAccountId: dealer, assigneeUserId: user, assigneeType: user === 'u_agent' ? 'AGENT' : 'EMPLOYEE', role, status: 'ACTIVE', effectiveFrom: D(from), effectiveTo: null, assignedBy: 'u_am', reason: 'INITIAL' }, extra || {});
  S('salesAssignments', [
    AS('a1', 'd1', 'u_s1', 'PRIMARY', -820), AS('a2', 'd2', 'u_s1', 'PRIMARY', -780), AS('a3', 'd3', 'u_s1', 'PRIMARY', -700), AS('a4', 'd4', 'u_s1', 'PRIMARY', -640), AS('a5', 'd5', 'u_s1', 'PRIMARY', -600), AS('a6', 'd6', 'u_s1', 'PRIMARY', -500),
    AS('a7', 'd7', 'u_s2', 'PRIMARY', -560), AS('a8', 'd8', 'u_s2', 'PRIMARY', -520), AS('a9', 'd9', 'u_s2', 'PRIMARY', -400), AS('a10', 'd10', 'u_s2', 'PRIMARY', -380),
    AS('a11', 'd11', 'u_agent', 'PRIMARY', -300, { agreementId: 'ag1' }), AS('a12', 'd12', 'u_agent', 'PRIMARY', -280, { agreementId: 'ag1' }),
    AS('a13', 'd13', 'u_s2', 'PRIMARY', -20), AS('a14', 'd14', 'u_s2', 'PRIMARY', -400),
    AS('a15', 'd7', 'u_s3', 'BACKUP', -200), AS('a16', 'd7', 'u_care', 'CUSTOMER_CARE', -300), AS('a17', 'd7', 'u_tech', 'TECHNICAL_SUPPORT', -300), AS('a18', 'd7', 'u_am', 'AREA_MANAGER', -560),
    AS('a19', 'd2', 'u_care', 'CUSTOMER_CARE', -100), AS('a20', 'd8', 'u_s3', 'BACKUP', -150), AS('a21', 'd4', 'u_s2', 'BACKUP', -90), AS('a22', 'd1', 'u_am', 'AREA_MANAGER', -820),
    { id: 'a0', dealerAccountId: 'd1', assigneeUserId: 'u_s2', assigneeType: 'EMPLOYEE', role: 'PRIMARY', status: 'ENDED', effectiveFrom: D(-1100), effectiveTo: D(-820), assignedBy: 'u_sd', reason: 'TERRITORY_RESTRUCTURING' },
    { id: 't2a1', tenantId: 't2', dealerAccountId: 't2d1', assigneeUserId: 'u_agent', assigneeType: 'AGENT', role: 'PRIMARY', status: 'ACTIVE', effectiveFrom: D(-200), effectiveTo: null, assignedBy: 'u_owner2', reason: 'INITIAL', agreementId: 'ag2' },
  ]);

  S('agentAgreements', [
    { id: 'ag1', no: 'HĐCT-2025-014', agentUserId: 'u_agent', status: 'ACTIVE', effectiveFrom: D(-300), effectiveTo: D(65), productLineIds: ['pl_ab', 'pl_nut', 'pl_par'], territoryIds: ['tr_ch'], dealerScope: 'ASSIGNED_ONLY', commissionPct: 4, canCreateDealer: false, dataAccess: 'ASSIGNED_DEALERS', conflictDeclared: true, conflictNote: 'Đang cộng tác với Phú Điền Feed (thức ăn chăn nuôi, không cạnh tranh trực tiếp).' },
    { id: 'ag2', tenantId: 't2', no: 'PD-CTV-031', agentUserId: 'u_agent', status: 'ACTIVE', effectiveFrom: D(-200), effectiveTo: D(165), productLineIds: [], territoryIds: ['tr_t2'], dealerScope: 'ASSIGNED_ONLY', commissionPct: 2.5, canCreateDealer: false, dataAccess: 'ASSIGNED_DEALERS', conflictDeclared: true },
  ]);

  // interactions: dealers 1-6 are handled almost entirely by one person
  const tps = [], rels = [];
  const kinds = ['DEALER_VISIT', 'PHONE_CALL', 'MEETING', 'MESSAGING', 'CONSULTATION'];
  let k = 0;
  const TP = (dealer, by, daysAgo, type, subject, outcome) => tps.push({ id: 'tp' + ++k, dealerAccountId: dealer, performedBy: by, type, channel: type === 'DEALER_VISIT' ? 'IN_PERSON' : type === 'MESSAGING' ? 'ZALO' : 'PHONE', occurredAt: new Date(Date.now() - daysAgo * 864e5).toISOString(), subject, summary: subject, outcome: outcome || 'Đại lý ghi nhận, hẹn làm việc tiếp.', visibility: 'TEAM', source: 'MOBILE' });
  for (let n = 1; n <= 12; n++) {
    const owner = n <= 6 ? 'u_s1' : n <= 10 ? 'u_s2' : 'u_agent';
    const gap = n === 10 ? 75 : n === 5 ? 34 : 9 + n;
    for (let j = 0; j < 6; j++) TP('d' + n, owner, gap + j * (12 + n), kinds[(n + j) % 5], ['Viếng thăm định kỳ, kiểm tra tồn kho tại quầy', 'Tư vấn phác đồ hô hấp trên heo', 'Trao đổi chương trình chiết khấu quý', 'Nhắc công nợ đến hạn', 'Giới thiệu sản phẩm mới'][(n + j) % 5]);
    rels.push({ id: 'rc' + n, dealerAccountId: 'd' + n, contactId: 'c' + n, internalUserId: owner, strength: n <= 6 ? 5 : 4, lastInteractionAt: D(-gap) });
  }
  TP('d7', 'u_s3', 20, 'DEALER_VISIT', 'Viếng thăm cùng quản lý khu vực'); TP('d7', 'u_care', 12, 'PHONE_CALL', 'Khảo sát hài lòng sau giao hàng'); TP('d7', 'u_tech', 30, 'CONSULTATION', 'Tập huấn sử dụng vắc-xin đúng cách'); TP('d7', 'u_am', 45, 'MEETING', 'Họp kế hoạch năm với chủ đại lý');
  TP('d2', 'u_care', 25, 'PHONE_CALL', 'Tiếp nhận phản ánh giao hàng trễ'); TP('d1', 'u_am', 120, 'MEETING', 'Ký phụ lục hợp đồng đại lý');
  rels.push({ id: 'rc7b', dealerAccountId: 'd7', contactId: 'c7', internalUserId: 'u_am', strength: 4, lastInteractionAt: D(-45) }, { id: 'rc7c', dealerAccountId: 'd7', contactId: 'c7b', internalUserId: 'u_care', strength: 3, lastInteractionAt: D(-12) }, { id: 'rc7d', dealerAccountId: 'd7', contactId: 'c7', internalUserId: 'u_tech', strength: 3, lastInteractionAt: D(-30) });
  S('relationshipTouchpoints', tps);
  S('relationshipContacts', rels);

  const CM = (id, dealer, desc, due, status, user) => ({ id, dealerAccountId: dealer, description: desc, dueDate: D(due), status, responsibleUserId: user, createdBy: user });
  S('relationshipCommitments', [
    CM('cm1', 'd1', 'Hỗ trợ bảng hiệu mới cho cửa hàng', 12, 'OPEN', 'u_s1'), CM('cm2', 'd1', 'Đổi 40 chai Enro-K cận hạn', -5, 'OVERDUE', 'u_s1'), CM('cm3', 'd2', 'Tổ chức hội thảo kỹ thuật cho 30 hộ chăn nuôi', 25, 'IN_PROGRESS', 'u_s1'),
    CM('cm4', 'd3', 'Xin duyệt chiết khấu thêm 2% đơn quý IV', 6, 'OPEN', 'u_s1'), CM('cm5', 'd5', 'Giao bù 10 thùng Tylo-K thiếu', -2, 'OVERDUE', 'u_s1'), CM('cm6', 'd7', 'Tập huấn bảo quản vắc-xin cho nhân viên đại lý', 15, 'OPEN', 'u_tech'),
    CM('cm7', 'd8', 'Cập nhật bảng giá mới', -30, 'COMPLETED', 'u_s2'), CM('cm8', 'd11', 'Khảo sát nhu cầu mùa khô', 20, 'OPEN', 'u_agent'),
  ]);

  // six months of imported sales summaries; some dealers trend down
  const trend = { 1: 1, 2: 0.97, 3: 0.9, 4: 1.02, 5: 0.86, 6: 1, 7: 1.05, 8: 1.01, 9: 0.98, 10: 0.6, 11: 1.03, 12: 1, 13: 0, 14: 0.35 };
  const base = { 1: 450e6, 2: 380e6, 3: 210e6, 4: 160e6, 5: 420e6, 6: 70e6, 7: 620e6, 8: 190e6, 9: 60e6, 10: 180e6, 11: 150e6, 12: 55e6, 13: 0, 14: 90e6 };
  S('salesSummaries', () => {
    const rows = [];
    const now = new Date();
    for (let n = 1; n <= 14; n++) for (let i = 6; i >= 1; i--) {
      const m = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const month = m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0');
      rows.push({ id: 'ss' + n + '_' + i, dealerAccountId: 'd' + n, month, revenue: Math.round((base[n] * Math.pow(trend[n], 6 - i) * (0.94 + ((n * 7 + i * 3) % 12) / 100)) / 1e5) * 1e5, source: 'IMPORT', verified: n % 4 !== 0 });
    }
    return rows;
  });

  // month-end continuity index, recorded since the platform went live
  const indexHistory = [38, 40, 41, 44, 46, 47, 50, 53, 55, 58, 61];
  S('continuitySnapshots', () => {
    const now = new Date();
    return indexHistory.map((score, i) => {
      const m = new Date(now.getFullYear(), now.getMonth() - (indexHistory.length - i), 1);
      return { id: 'cs' + i, month: m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0'), score };
    });
  });

  // ---- pricing ------------------------------------------------------------
  const fg = ['p_amox', 'p_enro', 'p_tylo', 'p_flor', 'p_iver', 'p_ade', 'p_elec', 'p_keta', 'p_nd', 'p_iod'];
  const listPrice = { p_amox: 680000, p_enro: 520000, p_tylo: 145000, p_flor: 198000, p_iver: 96000, p_ade: 88000, p_elec: 115000, p_keta: 210000, p_nd: 165000, p_iod: 430000 };
  const PLst = (id, code, vi, en, factor, extra) => Object.assign({ id, code, name: L(vi, en), status: 'ACTIVE', validFrom: D(-120), validTo: D(245), currency: 'VND', items: fg.map((p) => ({ productId: p, price: Math.round((listPrice[p] * factor) / 500) * 500 })) }, extra || {});
  S('priceLists', [
    PLst('pr_base', 'BG-2026', 'Bảng giá đại lý 2026', 'Dealer price list 2026', 0.9), PLst('pr_strat', 'BG-2026-CL', 'Bảng giá đại lý chiến lược', 'Strategic dealer price list', 0.84, { classification: 'STRATEGIC' }),
    PLst('pr_d7', 'BG-GF', 'Giá riêng GreenFarm', 'GreenFarm contract prices', 0.81, { dealerAccountId: 'd7' }), PLst('pr_old', 'BG-2025', 'Bảng giá đại lý 2025', 'Dealer price list 2025', 0.88, { status: 'EXPIRED', validFrom: D(-485), validTo: D(-121) }),
  ]);

  // ---- finance foundation -------------------------------------------------
  const AC = (code, vi, en, type) => ({ id: 'acc' + code, code, name: L(vi, en), type });
  S('accounts', [
    AC('111', 'Tiền mặt', 'Cash on hand', 'ASSET'), AC('112', 'Tiền gửi ngân hàng', 'Cash in bank', 'ASSET'), AC('131', 'Phải thu khách hàng', 'Trade receivables', 'ASSET'), AC('133', 'Thuế GTGT được khấu trừ', 'Deductible VAT', 'ASSET'),
    AC('152', 'Nguyên liệu, vật liệu', 'Raw materials', 'ASSET'), AC('154', 'Chi phí SXKD dở dang', 'Work in progress', 'ASSET'), AC('155', 'Thành phẩm', 'Finished goods', 'ASSET'), AC('211', 'Tài sản cố định', 'Fixed assets', 'ASSET'), AC('214', 'Hao mòn TSCĐ', 'Accumulated depreciation', 'ASSET'),
    AC('331', 'Phải trả người bán', 'Trade payables', 'LIABILITY'), AC('3331', 'Thuế GTGT phải nộp', 'VAT payable', 'LIABILITY'), AC('334', 'Phải trả người lao động', 'Payroll payable', 'LIABILITY'), AC('338', 'Phải trả khác (hoa hồng, bảo hiểm)', 'Other payables (commission, insurance)', 'LIABILITY'),
    AC('411', 'Vốn đầu tư của chủ sở hữu', 'Owner’s equity', 'EQUITY'), AC('421', 'Lợi nhuận chưa phân phối', 'Retained earnings', 'EQUITY'),
    AC('511', 'Doanh thu bán hàng', 'Sales revenue', 'REVENUE'), AC('521', 'Các khoản giảm trừ doanh thu', 'Sales deductions', 'REVENUE'), AC('711', 'Thu nhập khác', 'Other income', 'REVENUE'),
    AC('621', 'Chi phí nguyên vật liệu trực tiếp', 'Direct materials', 'EXPENSE'), AC('622', 'Chi phí nhân công trực tiếp', 'Direct labor', 'EXPENSE'), AC('627', 'Chi phí sản xuất chung', 'Manufacturing overhead', 'EXPENSE'),
    AC('632', 'Giá vốn hàng bán', 'Cost of goods sold', 'EXPENSE'), AC('641', 'Chi phí bán hàng', 'Selling expenses', 'EXPENSE'), AC('642', 'Chi phí quản lý doanh nghiệp', 'Administrative expenses', 'EXPENSE'), AC('811', 'Chi phí khác', 'Other expenses', 'EXPENSE'),
  ]);
  S('accountingPeriods', () => {
    const now = new Date(), rows = [];
    for (let i = -2; i <= 1; i++) {
      const s = new Date(now.getFullYear(), now.getMonth() + i, 1), e = new Date(now.getFullYear(), now.getMonth() + i + 1, 0);
      const f = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      rows.push({ id: 'per' + (i + 2), code: f(s).slice(0, 7), startDate: f(s), endDate: f(e), status: i < -1 ? 'CLOSED' : 'OPEN', legalEntityId: 'le1' });
    }
    return rows;
  });

  // ---- one finished batch already sold, so traceability and recall have real data
  S('productionBatches', [
    { id: 'b1', batchNo: 'TP2609-011', productId: 'p_amox', productionOrderId: null, formulaVersionId: null, mfgDate: D(-60), expiryDate: D(660), qty: 2000, uom: 'GOI', status: 'RELEASED', lotId: 'l_amox_a', producedBy: 'u_op', releasedBy: 'u_qa', releasedAt: D(-52),
      consumptions: [{ materialLotId: 'lm_amox_a', productId: 'm_amox', plannedQty: 1000, qty: 1009 }, { materialLotId: 'lm_lact_a', productId: 'm_lact', plannedQty: 1000, qty: 1001 }, { materialLotId: 'lk_bag_a', productId: 'k_bag', plannedQty: 2000, qty: 2012 }] },
    { id: 'b2', batchNo: 'TP2611-004', productId: 'p_amox', productionOrderId: null, formulaVersionId: null, mfgDate: D(-6), expiryDate: D(714), qty: 2000, uom: 'GOI', status: 'PENDING_QC', lotId: 'l_amox_b', producedBy: 'u_op', releasedBy: null,
      consumptions: [{ materialLotId: 'lm_amox_a', productId: 'm_amox', plannedQty: 1000, qty: 1010 }, { materialLotId: 'lm_lact_a', productId: 'm_lact', plannedQty: 1000, qty: 1000 }, { materialLotId: 'lk_bag_a', productId: 'k_bag', plannedQty: 2000, qty: 2008 }] },
  ]);

  const line = (productId, qty, price, discountPct) => ({ productId, qty, price, discountPct: discountPct || 0, taxPct: 5 });
  const totals = (lines) => { const subtotal = P.sum(lines, (l) => l.qty * l.price), discount = P.sum(lines, (l) => (l.qty * l.price * l.discountPct) / 100), tax = P.sum(lines, (l) => (l.qty * l.price * (1 - l.discountPct / 100) * l.taxPct) / 100); return { subtotal, discount, tax: Math.round(tax), total: Math.round(subtotal - discount + tax) }; };
  const SO = (id, no, dealer, daysAgo, status, user, lines, extra) => Object.assign({ id, no, dealerAccountId: dealer, orderDate: D(-daysAgo), status, salesUserId: user, warehouseId: 'wh_fg', legalEntityId: 'le1', currency: 'VND', paymentTermDays: 30, lines, statusHistory: [] }, totals(lines), extra || {});
  S('salesOrders', [
    SO('so1', 'SO-2609-0041', 'd1', 48, 'COMPLETED', 'u_s1', [line('p_amox', 300, 571000), line('p_tylo', 400, 122000)]), SO('so2', 'SO-2610-0007', 'd7', 40, 'COMPLETED', 'u_s2', [line('p_amox', 200, 551000), line('p_nd', 100, 133500)]),
    SO('so3', 'SO-2610-0029', 'd2', 22, 'INVOICED', 'u_s1', [line('p_amox', 100, 571000), line('p_enro', 60, 437000)]), SO('so4', 'SO-2611-0003', 'd5', 5, 'CONFIRMED', 'u_s1', [line('p_tylo', 500, 122000), line('p_iver', 300, 80500)]),
    SO('so5', 'SO-2611-0008', 'd3', 2, 'DRAFT', 'u_s1', [line('p_enro', 80, 468000), line('p_ade', 120, 79000, 10)]), SO('so6', 'SO-2611-0009', 'd11', 1, 'DRAFT', 'u_agent', [line('p_iver', 150, 86500), line('p_elec', 60, 103500)]),
  ]);
  const DL = (id, no, so, dealer, daysAgo, lines) => ({ id, no, salesOrderId: so, dealerAccountId: dealer, warehouseId: 'wh_fg', status: 'DELIVERED', shippedAt: D(-daysAgo), deliveredAt: D(-daysAgo + 1), lines, pod: { receivedBy: 'Chủ đại lý', at: D(-daysAgo + 1), note: 'Nhận đủ hàng' }, coldChain: false, statusHistory: [] });
  S('deliveries', [
    DL('dl1', 'GH-2609-0033', 'so1', 'd1', 46, [{ productId: 'p_amox', lotId: 'l_amox_a', qty: 300 }, { productId: 'p_tylo', lotId: 'l_tylo_a', qty: 400 }]),
    DL('dl2', 'GH-2610-0005', 'so2', 'd7', 38, [{ productId: 'p_amox', lotId: 'l_amox_a', qty: 200 }, { productId: 'p_nd', lotId: 'l_nd_a', qty: 100 }]),
    DL('dl3', 'GH-2610-0021', 'so3', 'd2', 20, [{ productId: 'p_amox', lotId: 'l_amox_a', qty: 100 }, { productId: 'p_enro', lotId: 'l_enro_a', qty: 60 }]),
  ]);
  const INV = (id, no, soId, dlId, dealer, daysAgo, paidRatio) => {
    const so = [['so1', [line('p_amox', 300, 571000), line('p_tylo', 400, 122000)]], ['so2', [line('p_amox', 200, 551000), line('p_nd', 100, 133500)]], ['so3', [line('p_amox', 100, 571000), line('p_enro', 60, 437000)]]].find((x) => x[0] === soId)[1];
    const t = totals(so);
    const paid = Math.round(t.total * paidRatio);
    return Object.assign({ id, no, salesOrderId: soId, deliveryId: dlId, dealerAccountId: dealer, legalEntityId: 'le1', date: D(-daysAgo), dueDate: D(-daysAgo + 30), currency: 'VND', lines: so, paid, status: paidRatio >= 1 ? 'PAID' : paidRatio > 0 ? 'PARTIALLY_PAID' : 'POSTED', eInvoiceNo: '1C26TAK-' + no.slice(-4), statusHistory: [] }, t);
  };
  S('customerInvoices', [INV('iv1', 'HD-2609-0033', 'so1', 'dl1', 'd1', 45, 0.4), INV('iv2', 'HD-2610-0005', 'so2', 'dl2', 'd7', 37, 1), INV('iv3', 'HD-2610-0021', 'so3', 'dl3', 'd2', 19, 0)]);

  for (const name of ['auditEvents', 'traces', 'outboxMessages', 'notifications', 'approvalRequests', 'inventoryReservations', 'stockTransactions', 'journalEntries', 'electronicSignatures', 'handoverDealers', 'receipts', 'supplierBills', 'supplierPayments']) S(name, []);
})(window.P);
