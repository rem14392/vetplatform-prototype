(function (P) {
  const UI = P.ui, h = P.h;
  P.roles.grant('SALES_DIRECTOR', ['report.executive']);
  P.roles.grant('FINANCE_CONTROLLER', ['report.executive']);

  P.i18n.add({
    'nav.reports': ['Báo cáo', 'Reports'],
    'rep.nav.executive': ['Báo cáo điều hành', 'Executive dashboard'], 'rep.nav.sales': ['Báo cáo quản lý bán hàng', 'Sales management report'],
    'rep.nav.network': ['Báo cáo mạng lưới đại lý', 'Dealer network report'], 'rep.nav.employeeRisk': ['Báo cáo rủi ro nhân sự', 'Employee risk report'],
    'rep.nav.retention': ['Báo cáo giữ chân đại lý', 'Retention report'], 'rep.nav.manufacturing': ['Báo cáo sản xuất', 'Manufacturing report'],
    'rep.nav.quality': ['Báo cáo chất lượng', 'Quality report'], 'rep.nav.inventory': ['Báo cáo tồn kho', 'Inventory report'],
    'rep.nav.regulatory': ['Báo cáo pháp chế', 'Regulatory report'], 'rep.nav.financial': ['Báo cáo tài chính', 'Financial report'],
    'rep.index': ['Báo cáo và phân tích', 'Reports and analytics'],
    'rep.index.sub': ['Chỉ hiển thị các báo cáo bạn có quyền xem. Số liệu đại lý giới hạn theo phạm vi được phân công.', 'Only the reports you are allowed to see are listed. Dealer figures are limited to your assigned scope.'],
    'rep.index.none': ['Bạn chưa được cấp quyền xem báo cáo nào.', 'You have not been given access to any report.'],
    'rep.open': ['Mở báo cáo', 'Open report'],
    'rep.kpiDefs': ['Định nghĩa chỉ số', 'KPI definitions'],
    'rep.kpiDefs.sub': ['Mỗi chỉ số có tên song ngữ, công thức và phiên bản. Thay đổi công thức phải tăng phiên bản.', 'Every KPI has a bilingual name, a formula and a version. A formula change requires a new version.'],
    'rep.d.executive': ['Tổng quan điều hành', 'Executive overview'],
    'rep.d.executive.sub': ['Doanh thu, biên lợi nhuận, công nợ, tồn kho, sản xuất và sức khỏe mạng lưới đại lý.', 'Revenue, margin, receivables and payables, inventory, production and the health of the dealer network.'],
    'rep.d.sales': ['Quản lý bán hàng', 'Sales management'],
    'rep.d.sales.sub': ['Doanh thu theo người, đại lý, sản phẩm và địa bàn; tần suất viếng thăm, độ phủ, chỉ tiêu và mức đáp ứng đơn hàng.', 'Revenue by person, dealer, product and region; visit frequency, coverage, targets and order fulfilment.'],
    'rep.d.network': ['Mạng lưới đại lý', 'Dealer network'],
    'rep.d.network.sub': ['Phân bố theo địa bàn, phân hạng, tăng trưởng, mức độ tương tác, độ phủ quan hệ và giấy chứng nhận.', 'Distribution by territory, classification, growth, inactivity, relationship coverage and license status.'],
    'rep.d.employeeRisk': ['Rủi ro phụ thuộc nhân sự', 'Employee dependency risk'],
    'rep.d.employeeRisk.sub': ['Chỉ báo về tính liên tục kinh doanh, không phải đánh giá cá nhân. Chỉ người có quyền xem rủi ro mới thấy trang này.', 'A business-continuity indicator, not a judgment of any person. Only people allowed to read risk data can see this page.'],
    'rep.d.retention': ['Giữ chân đại lý', 'Dealer retention'],
    'rep.d.retention.sub': ['Tỷ lệ giữ chân, rời bỏ và quay lại; sức khỏe đại lý, chiến dịch, mức hài lòng và thời gian xử lý khiếu nại.', 'Retention, churn and reactivation; dealer health, campaigns, satisfaction and complaint resolution time.'],
    'rep.d.manufacturing': ['Sản xuất', 'Manufacturing'],
    'rep.d.manufacturing.sub': ['Kế hoạch so với thực tế, sản lượng, tiêu hao nguyên liệu, hiệu suất, dừng máy và trạng thái lô.', 'Plan versus actual, output, material consumption, yield, downtime and batch status.'],
    'rep.d.quality': ['Chất lượng', 'Quality'],
    'rep.d.quality.sub': ['Tỷ lệ không đạt, sai lệch và CAPA đang mở, kết quả ngoài tiêu chuẩn, thời gian xuất xưởng lô, khiếu nại và chất lượng nhà cung cấp.', 'Rejection rate, open deviations and CAPA, out-of-specification results, batch release lead time, complaints and supplier quality.'],
    'rep.d.inventory': ['Tồn kho', 'Inventory'],
    'rep.d.inventory.sub': ['Tồn thực tế, khả dụng, đã giữ chỗ và biệt trữ theo sản phẩm và kho; lô cận hạn, hàng chậm luân chuyển và giá trị tồn.', 'On hand, available, reserved and quarantined stock by product and warehouse; expiring lots, slow movers and valuation.'],
    'rep.d.regulatory': ['Pháp chế và tuân thủ', 'Regulatory and compliance'],
    'rep.d.regulatory.sub': ['Số đăng ký lưu hành và giấy chứng nhận đại lý theo hạn, hiệu chuẩn thiết bị, thuốc kiểm soát đặc biệt và thu hồi.', 'Registrations and dealer licenses by expiry, equipment calibration, controlled substances and recalls.'],
    'rep.d.financial': ['Tài chính', 'Financial'],
    'rep.d.financial.sub': ['Tóm tắt cân đối số phát sinh, kết quả kinh doanh, tuổi nợ phải thu và phải trả, thuế GTGT và tình trạng khóa sổ.', 'Trial balance and income statement summaries, receivable and payable aging, VAT and closing status.'],
    'rep.filters': ['Bộ lọc báo cáo', 'Report filters'],
    'rep.f.range': ['Khoảng thời gian', 'Date range'], 'rep.f.territoryId': ['Địa bàn', 'Territory'], 'rep.f.legalEntityId': ['Pháp nhân', 'Legal entity'],
    'rep.range.M1': ['Tháng này', 'This month'], 'rep.range.M3': ['3 tháng gần nhất', 'Last 3 months'], 'rep.range.M6': ['6 tháng gần nhất', 'Last 6 months'],
    'rep.allTerritories': ['Mọi địa bàn', 'All territories'], 'rep.allEntities': ['Mọi pháp nhân', 'All legal entities'],
    'rep.export': ['Xuất CSV', 'Export CSV'], 'rep.noRows': ['Không có dữ liệu trong phạm vi đã chọn', 'No data in the selected scope'],
    'rep.denied': ['Bạn không có quyền xem báo cáo này.', 'You are not allowed to see this report.'],
    'rep.unassigned': ['Chưa phân công', 'Unassigned'], 'rep.imported': ['Số liệu nhập (không có chi tiết sản phẩm)', 'Imported summaries (no product detail)'],
    'rep.noTerritory': ['Chưa gán địa bàn', 'No territory'], 'rep.noLicense': ['Chưa có giấy chứng nhận', 'No license on file'], 'rep.never': ['Chưa từng tương tác', 'Never contacted'],
    'rep.n.scope': ['Số liệu đại lý chỉ gồm {n} đại lý thuộc phạm vi bạn hoặc nhóm của bạn được phân công.', 'Dealer figures cover only the {n} dealers assigned to you or your team.'],
    'rep.n.entityRevenue': ['Số liệu doanh thu nhập từ hệ thống cũ không gắn pháp nhân nên không được tính khi lọc theo pháp nhân.', 'Imported revenue summaries carry no legal entity and are left out while a legal entity is selected.'],
    'rep.n.entityLedger': ['Báo cáo sổ cái trong bản mẫu là số hợp nhất. Bộ lọc pháp nhân áp dụng cho tuổi nợ phải thu và tình trạng khóa sổ.', 'Ledger statements in this prototype are consolidated. The legal-entity filter applies to receivable aging and closing status.'],
    'rep.n.noAccess': ['Bạn không có quyền xem các số liệu vận hành này.', 'You are not allowed to see these operational figures.'],
    'rep.n.controlled': ['Số dư thuốc kiểm soát đặc biệt chỉ hiển thị cho người có quyền quản lý sổ kiểm soát.', 'Controlled-substance balances are shown only to people allowed to manage the controlled ledger.'],
    'rep.n.threeFigures': ['Ba con số luôn được báo cáo tách biệt: doanh thu danh mục, doanh thu của đại lý rủi ro cao và doanh thu rủi ro ước tính.', 'Three figures are always reported separately: portfolio revenue, revenue of high-risk dealers and estimated revenue at risk.'],
    'rep.n.balanced': ['Bảng cân đối số phát sinh kỳ {period} cân: Nợ {debit}, Có {credit}.', 'The trial balance for {period} balances: debit {debit}, credit {credit}.'],
    'rep.n.unbalanced': ['Bảng cân đối số phát sinh kỳ {period} KHÔNG cân: Nợ {debit}, Có {credit}.', 'The trial balance for {period} does NOT balance: debit {debit}, credit {credit}.'],
    'rep.n.noLedger': ['Chưa có kỳ kế toán hoặc phân hệ tài chính chưa hoạt động.', 'There is no accounting period yet, or the finance module is not active.'],
    'rep.k.revenue': ['Doanh thu', 'Revenue'], 'rep.k.grossMargin': ['Biên lợi nhuận gộp', 'Gross margin'], 'rep.k.receivables': ['Phải thu khách hàng', 'Receivables'],
    'rep.k.payables': ['Phải trả nhà cung cấp', 'Payables'], 'rep.k.revenueAtRisk': ['Doanh thu rủi ro (ước tính)', 'Revenue at risk (estimate)'],
    'rep.k.activeDealers': ['Đại lý đang hoạt động', 'Active dealers'], 'rep.k.totalDealers': ['Tổng số đại lý', 'Total dealers'], 'rep.k.newDealers': ['Đại lý mới trong kỳ', 'New dealers in the period'],
    'rep.k.churnedDealers': ['Đại lý đã rời bỏ', 'Churned dealers'], 'rep.k.retentionRate': ['Tỷ lệ giữ chân', 'Retention rate'], 'rep.k.churnRate': ['Tỷ lệ rời bỏ', 'Churn rate'],
    'rep.k.reactivationRate': ['Tỷ lệ quay lại', 'Reactivation rate'], 'rep.k.highRiskDealers': ['Đại lý rủi ro cao', 'High-risk dealers'],
    'rep.k.portfolioRevenue': ['Doanh thu danh mục / tháng', 'Portfolio revenue / month'], 'rep.k.highRiskRevenue': ['Doanh thu của đại lý rủi ro cao / tháng', 'Revenue of high-risk dealers / month'],
    'rep.k.top5': ['Tỷ trọng 5 đại lý lớn nhất', 'Share of the top 5 dealers'], 'rep.k.opex': ['Chi phí bán hàng và quản lý', 'Selling and administrative expenses'],
    'rep.k.inventoryValue': ['Giá trị tồn kho', 'Inventory value'], 'rep.k.output': ['Sản lượng sản xuất', 'Production output'], 'rep.k.yield': ['Hiệu suất trung bình', 'Average yield'],
    'rep.k.supplierScore': ['Điểm nhà cung cấp trung bình', 'Average supplier score'], 'rep.k.target': ['Mức đạt chỉ tiêu', 'Target achievement'], 'rep.k.coverage': ['Độ phủ tương tác', 'Contact coverage'],
    'rep.k.fulfilment': ['Tỷ lệ đáp ứng đơn hàng', 'Order fulfilment'], 'rep.k.relationCoverage': ['Độ phủ vai trò quan hệ', 'Relationship role coverage'],
    'rep.k.licenseAction': ['Giấy chứng nhận cần xử lý', 'Licenses needing action'], 'rep.k.noPrimary': ['Chưa có người phụ trách chính', 'Without a primary assignee'],
    'rep.k.strategicNoBackup': ['Đại lý chiến lược thiếu dự phòng', 'Strategic dealers without a backup'], 'rep.k.singlePerson': ['Phụ thuộc một người', 'Single-person dependency'],
    'rep.k.highDependency': ['Danh mục phụ thuộc cao', 'High-dependency portfolios'], 'rep.k.noBackup': ['Đại lý thiếu người dự phòng', 'Dealers without a backup'],
    'rep.k.openOffboarding': ['Hồ sơ thôi việc đang mở', 'Open offboarding cases'], 'rep.k.handoverTasks': ['Việc bàn giao chưa xong', 'Pending handover tasks'],
    'rep.k.postDeparture': ['Giữ chân sau khi nhân sự rời đi', 'Post-departure retention'], 'rep.k.atRisk': ['Đại lý có nguy cơ', 'Dealers at risk'],
    'rep.k.recovery': ['Tỷ lệ phục hồi', 'Recovery rate'], 'rep.k.satisfaction': ['Điểm hài lòng trung bình', 'Average satisfaction'], 'rep.k.responseRate': ['Tỷ lệ trả lời khảo sát', 'Survey response rate'],
    'rep.k.loyalty': ['Đại lý tham gia thân thiết', 'Loyalty enrolment'], 'rep.k.pointsEarned': ['Điểm tích trong kỳ', 'Points earned in the period'], 'rep.k.pointsRedeemed': ['Điểm đã đổi trong kỳ', 'Points redeemed in the period'],
    'rep.k.resolution': ['Thời gian xử lý khiếu nại', 'Complaint resolution time'], 'rep.k.slaMet': ['Xử lý đúng hạn cam kết', 'Resolved within the service level'], 'rep.k.openCases': ['Yêu cầu đang mở', 'Open cases'],
    'rep.k.batches': ['Lô đã sản xuất', 'Batches produced'], 'rep.k.attainment': ['Mức hoàn thành kế hoạch', 'Plan attainment'], 'rep.k.downtime': ['Thời gian dừng máy', 'Downtime'],
    'rep.k.rejection': ['Tỷ lệ kiểm nghiệm không đạt', 'Inspection rejection rate'], 'rep.k.oos': ['Tỷ lệ ngoài tiêu chuẩn (OOS)', 'Out-of-specification rate'],
    'rep.k.openDeviations': ['Sai lệch đang mở', 'Open deviations'], 'rep.k.openCapa': ['CAPA đang mở', 'Open CAPA'], 'rep.k.releaseLead': ['Thời gian xuất xưởng lô', 'Batch release lead time'],
    'rep.k.quarantined': ['Giá trị hàng biệt trữ', 'Quarantined stock value'], 'rep.k.expiring': ['Giá trị lô hết hạn trong 90 ngày', 'Value expiring within 90 days'], 'rep.k.slow': ['Sản phẩm chậm luân chuyển', 'Slow-moving products'],
    'rep.k.regAction': ['Số đăng ký đã hoặc sắp hết hạn (90 ngày)', 'Registrations expired or expiring (90 days)'], 'rep.k.calibration': ['Thiết bị cần hiệu chuẩn', 'Equipment calibration due'],
    'rep.k.openRecalls': ['Đợt thu hồi đang mở', 'Open recalls'], 'rep.k.profit': ['Lợi nhuận trong kỳ', 'Profit for the period'], 'rep.k.openPeriods': ['Kỳ kế toán đang mở', 'Open accounting periods'],
    'rep.h.growth': ['{pct} so với kỳ trước', '{pct} against the previous period'], 'rep.h.noPrevious': ['Chưa có kỳ trước để so sánh', 'No previous period to compare'],
    'rep.h.onInvoiced': ['Tính trên doanh thu đã xuất hóa đơn', 'On invoiced revenue'], 'rep.h.overdue': ['Quá hạn {amount}', '{amount} overdue'], 'rep.h.ofTotal': ['Trên tổng số {n}', 'Out of {n}'],
    'rep.h.batches': ['{n} lô, {qty} đơn vị', '{n} batches, {qty} units'], 'rep.h.units': ['{qty} đơn vị thành phẩm', '{qty} finished units'], 'rep.h.minutes': ['{n} phút', '{n} minutes'], 'rep.h.orders': ['{n} lệnh sản xuất', '{n} production orders'], 'rep.h.shifts': ['{n} ca đã ghi nhận', '{n} shifts recorded'],
    'rep.h.hours': ['{n} giờ', '{n} hours'], 'rep.h.daysAvg': ['{n} ngày', '{n} days'], 'rep.h.points': ['{n} điểm', '{n} points'], 'rep.h.cases': ['{n} hồ sơ đã có kết quả', '{n} cases with an outcome'],
    'rep.h.monitored': ['{n} đại lý đang theo dõi', '{n} dealers monitored'], 'rep.h.products': ['Không xuất kho trong 90 ngày', 'No outbound movement in 90 days'],
    'rep.h.overdueCount': ['{n} quá hạn', '{n} overdue'], 'rep.h.lots': ['{n} lô', '{n} lots'], 'rep.h.mock': ['Gồm cả diễn tập', 'Including mock recalls'], 'rep.h.inspections': ['{n} phiếu đã có kết quả', '{n} completed inspections'],
    'rep.s.financeOps': ['Tài chính và vận hành', 'Finance and operations'], 'rep.s.dealerBase': ['Mạng lưới đại lý', 'Dealer base'], 'rep.s.riskFigures': ['Ba số liệu doanh thu theo rủi ro', 'The three revenue figures'],
    'rep.s.map': ['Bản đồ phân bố đại lý', 'Dealer distribution map'], 'rep.s.coverage': ['Độ phủ quan hệ', 'Relationship coverage'], 'rep.s.engagement': ['Hài lòng, thân thiết và khiếu nại', 'Satisfaction, loyalty and complaints'],
    'rep.s.controlled': ['Thuốc kiểm soát đặc biệt', 'Controlled substances'], 'rep.s.continuity': ['Bàn giao và tính liên tục', 'Handover and continuity'],
    'rep.t.revenueByMonth': ['Doanh thu theo tháng (6 tháng)', 'Revenue by month (6 months)'], 'rep.t.concentration': ['Mức tập trung doanh thu theo đại lý', 'Revenue concentration by dealer'],
    'rep.t.suppliers': ['Hiệu quả nhà cung cấp', 'Supplier performance'], 'rep.t.people': ['Theo nhân viên kinh doanh', 'By salesperson'], 'rep.t.byDealer': ['Doanh thu theo đại lý', 'Revenue by dealer'],
    'rep.t.byProduct': ['Doanh thu theo sản phẩm', 'Revenue by product'], 'rep.t.byRegion': ['Doanh thu và độ phủ theo địa bàn', 'Revenue and coverage by region'],
    'rep.t.quotations': ['Báo giá chưa chốt', 'Outstanding quotations'], 'rep.t.fulfilment': ['Mức đáp ứng đơn hàng', 'Order fulfilment'], 'rep.t.territories': ['Phân bố theo địa bàn', 'Distribution by territory'],
    'rep.t.classification': ['Cơ cấu phân hạng', 'Classification mix'], 'rep.t.licenses': ['Tình trạng giấy chứng nhận', 'License status'], 'rep.t.inactivity': ['Thời gian chưa tương tác', 'Time since last contact'],
    'rep.t.growth': ['Tăng trưởng mạng lưới (6 tháng)', 'Network growth (6 months)'], 'rep.t.dealers': ['Danh sách đại lý (thay thế bản đồ)', 'Dealer list (map alternative)'],
    'rep.t.portfolios': ['Danh mục theo người phụ trách', 'Portfolios by assignee'], 'rep.t.noBackup': ['Đại lý thiếu người dự phòng', 'Dealers without a backup'],
    'rep.t.offboarding': ['Hồ sơ thôi việc đang mở', 'Open offboarding cases'], 'rep.t.postDeparture': ['Theo dõi sau khi nhân sự rời đi', 'Post-departure monitoring'],
    'rep.t.health': ['Phân bố sức khỏe đại lý', 'Dealer health distribution'], 'rep.t.healthTrend': ['Điểm sức khỏe trung bình theo tháng', 'Average health score by month'],
    'rep.t.atRisk': ['Đại lý có nguy cơ', 'Dealers at risk'], 'rep.t.campaigns': ['Hiệu quả chiến dịch', 'Campaign performance'], 'rep.t.retentionCases': ['Hồ sơ giữ chân', 'Retention cases'],
    'rep.t.complaints': ['Khiếu nại và yêu cầu theo nhóm', 'Cases by category'], 'rep.t.plan': ['Kế hoạch so với thực tế', 'Plan versus actual'], 'rep.t.batches': ['Sản lượng và hiệu suất theo lô', 'Output and yield by batch'],
    'rep.t.consumption': ['Tiêu hao nguyên liệu so với định mức', 'Material consumption versus plan'], 'rep.t.downtime': ['Dừng máy theo nguyên nhân', 'Downtime by reason'],
    'rep.t.batchStatus': ['Trạng thái lô sản xuất', 'Batch status'], 'rep.t.inspections': ['Kiểm nghiệm theo loại', 'Inspections by type'], 'rep.t.deviations': ['Sai lệch đang mở', 'Open deviations'],
    'rep.t.capas': ['CAPA đang mở', 'Open CAPA'], 'rep.t.age': ['Sai lệch và CAPA theo tuổi', 'Deviations and CAPA by age'], 'rep.t.qualityComplaints': ['Khiếu nại chất lượng theo sản phẩm và lô', 'Quality complaints by product and lot'],
    'rep.t.supplierQuality': ['Chất lượng nhà cung cấp', 'Supplier quality'], 'rep.t.stock': ['Tồn kho theo sản phẩm và kho', 'Stock by product and warehouse'],
    'rep.t.expiring': ['Lô cận hạn và hết hạn', 'Expiring and expired lots'], 'rep.t.expiryWindows': ['Giá trị theo khoảng hạn dùng', 'Value by expiry window'], 'rep.t.slow': ['Hàng chậm luân chuyển', 'Slow movers'],
    'rep.t.valuation': ['Giá trị tồn theo kho', 'Valuation by warehouse'], 'rep.t.registrations': ['Số đăng ký lưu hành theo hạn', 'Registrations by expiry'],
    'rep.t.dealerLicenses': ['Giấy chứng nhận đại lý theo hạn', 'Dealer licenses by expiry'], 'rep.t.regWindows': ['Số đăng ký theo khoảng hạn', 'Registrations by window'],
    'rep.t.licWindows': ['Giấy chứng nhận theo khoảng hạn', 'Licenses by window'], 'rep.t.calibration': ['Hiệu chuẩn thiết bị', 'Equipment calibration'], 'rep.t.controlled': ['Số dư thuốc kiểm soát đặc biệt', 'Controlled-substance balance'],
    'rep.t.recalls': ['Tình trạng thu hồi', 'Recall status'], 'rep.t.trialBalance': ['Tóm tắt bảng cân đối số phát sinh', 'Trial balance summary'], 'rep.t.income': ['Tóm tắt kết quả kinh doanh', 'Income statement summary'],
    'rep.t.arAging': ['Tuổi nợ phải thu', 'Receivable aging'], 'rep.t.apAging': ['Tuổi nợ phải trả', 'Payable aging'], 'rep.t.vat': ['Tóm tắt thuế GTGT', 'VAT summary'], 'rep.t.closing': ['Tình trạng khóa sổ', 'Closing status'],
    'rep.c.month': ['Tháng', 'Month'], 'rep.c.revenue': ['Doanh thu', 'Revenue'], 'rep.c.share': ['Tỷ trọng', 'Share'], 'rep.c.cumulative': ['Lũy kế', 'Cumulative share'], 'rep.c.dealer': ['Đại lý', 'Dealer'],
    'rep.c.code': ['Mã', 'Code'], 'rep.c.person': ['Nhân viên', 'Person'], 'rep.c.dealers': ['Số đại lý', 'Dealers'], 'rep.c.visits': ['Lượt viếng thăm', 'Visits'], 'rep.c.touchpoints': ['Lượt tương tác', 'Touchpoints'],
    'rep.c.visitFrequency': ['Viếng thăm / đại lý / tháng', 'Visits per dealer per month'], 'rep.c.target': ['Chỉ tiêu', 'Target'], 'rep.c.achieved': ['Đã đạt', 'Achieved'], 'rep.c.achievement': ['Tỷ lệ đạt', 'Achievement'],
    'rep.c.pending': ['Cam kết đang mở', 'Pending commitments'], 'rep.c.overdue': ['Quá hạn', 'Overdue'], 'rep.c.territory': ['Địa bàn', 'Territory'], 'rep.c.classification': ['Phân hạng', 'Classification'],
    'rep.c.lastContact': ['Tương tác gần nhất', 'Last contact'], 'rep.c.product': ['Sản phẩm', 'Product'], 'rep.c.qty': ['Số lượng', 'Quantity'], 'rep.c.covered': ['Đại lý đã tương tác', 'Dealers contacted'],
    'rep.c.coverage': ['Độ phủ', 'Coverage'], 'rep.c.no': ['Số chứng từ', 'Number'], 'rep.c.status': ['Trạng thái', 'Status'], 'rep.c.total': ['Giá trị', 'Value'], 'rep.c.validUntil': ['Hiệu lực đến', 'Valid until'],
    'rep.c.daysLeft': ['Số ngày còn lại', 'Days left'], 'rep.c.ordered': ['Đã đặt', 'Ordered'], 'rep.c.delivered': ['Đã giao', 'Delivered'], 'rep.c.fulfilment': ['Tỷ lệ đáp ứng', 'Fulfilment'], 'rep.c.orderDate': ['Ngày đặt', 'Order date'],
    'rep.c.active': ['Đang hoạt động', 'Active'], 'rep.c.new': ['Mới trong kỳ', 'New in period'], 'rep.c.highRisk': ['Rủi ro cao', 'High risk'], 'rep.c.noPrimary': ['Chưa có phụ trách chính', 'No primary'],
    'rep.c.roleCoverage': ['Độ phủ vai trò', 'Role coverage'], 'rep.c.province': ['Tỉnh / thành', 'Province'], 'rep.c.riskLevel': ['Mức rủi ro', 'Risk level'], 'rep.c.primary': ['Phụ trách chính', 'Primary assignee'],
    'rep.c.idle': ['Số ngày chưa tương tác', 'Days since contact'], 'rep.c.license': ['Giấy chứng nhận', 'License'], 'rep.c.added': ['Đại lý mới', 'New dealers'], 'rep.c.base': ['Tổng số đại lý', 'Dealer base'],
    'rep.c.strategic': ['Chiến lược', 'Strategic'], 'rep.c.portfolio': ['Doanh thu danh mục / tháng', 'Portfolio revenue / month'], 'rep.c.topShare': ['Tỷ trọng đại lý lớn nhất', 'Largest dealer share'],
    'rep.c.noBackup': ['Thiếu dự phòng', 'No backup'], 'rep.c.single': ['Phụ thuộc một người', 'Single person'], 'rep.c.highRiskRevenue': ['Doanh thu đại lý rủi ro cao', 'High-risk dealer revenue'],
    'rep.c.atRisk': ['Doanh thu rủi ro (ước tính)', 'Revenue at risk (estimate)'], 'rep.c.dependency': ['Mức phụ thuộc', 'Dependency'], 'rep.c.monthly': ['Doanh thu / tháng', 'Revenue / month'],
    'rep.c.reason': ['Lý do', 'Reason'], 'rep.c.effective': ['Ngày hiệu lực', 'Effective date'], 'rep.c.tasks': ['Việc bàn giao chưa xong', 'Open handover tasks'], 'rep.c.departed': ['Người đã rời đi', 'Departed person'],
    'rep.c.successor': ['Người kế nhiệm', 'Successor'], 'rep.c.started': ['Bắt đầu', 'Started'], 'rep.c.baseline': ['Doanh thu gốc / tháng', 'Baseline revenue / month'], 'rep.c.current': ['Doanh thu tháng gần nhất', 'Latest month revenue'],
    'rep.c.retained': ['Còn mua hàng', 'Still buying'], 'rep.c.health': ['Điểm sức khỏe', 'Health score'], 'rep.c.healthStatus': ['Tình trạng sức khỏe', 'Health status'], 'rep.c.change': ['Thay đổi doanh thu', 'Revenue change'],
    'rep.c.assessments': ['Số lần đánh giá', 'Assessments'], 'rep.c.campaign': ['Chiến dịch', 'Campaign'], 'rep.c.type': ['Loại', 'Type'], 'rep.c.targeted': ['Mục tiêu', 'Targeted'], 'rep.c.reached': ['Đã gửi', 'Reached'],
    'rep.c.participating': ['Tham gia', 'Participating'], 'rep.c.declined': ['Từ chối', 'Declined'], 'rep.c.participation': ['Tỷ lệ tham gia', 'Participation'], 'rep.c.trigger': ['Nguồn kích hoạt', 'Trigger'],
    'rep.c.outcome': ['Kết quả', 'Outcome'], 'rep.c.opened': ['Ngày mở', 'Opened'], 'rep.c.daysOpen': ['Số ngày', 'Days'], 'rep.c.category': ['Nhóm', 'Category'], 'rep.c.cases': ['Số yêu cầu', 'Cases'],
    'rep.c.open': ['Đang mở', 'Open'], 'rep.c.hours': ['Giờ xử lý trung bình', 'Average hours to resolve'], 'rep.c.sla': ['Đúng hạn cam kết', 'Within service level'], 'rep.c.planned': ['Kế hoạch', 'Planned'],
    'rep.c.actual': ['Thực tế', 'Actual'], 'rep.c.attainment': ['Hoàn thành', 'Attainment'], 'rep.c.yield': ['Hiệu suất', 'Yield'], 'rep.c.plannedStart': ['Ngày dự kiến', 'Planned start'], 'rep.c.batch': ['Số lô', 'Batch'],
    'rep.c.mfgDate': ['Ngày sản xuất', 'Manufactured'], 'rep.c.uom': ['Đơn vị', 'Unit'], 'rep.c.theoretical': ['Sản lượng lý thuyết', 'Theoretical output'], 'rep.c.leadTime': ['Ngày đến khi xuất xưởng', 'Days to release'],
    'rep.c.material': ['Nguyên liệu', 'Material'], 'rep.c.variance': ['Chênh lệch', 'Variance'], 'rep.c.variancePct': ['Chênh lệch %', 'Variance %'], 'rep.c.events': ['Số lần', 'Events'], 'rep.c.minutes': ['Số phút', 'Minutes'],
    'rep.c.count': ['Số lượng', 'Count'], 'rep.c.completed': ['Đã có kết quả', 'Completed'], 'rep.c.failed': ['Không đạt', 'Failed'], 'rep.c.rejection': ['Tỷ lệ không đạt', 'Rejection rate'], 'rep.c.title': ['Tiêu đề', 'Title'],
    'rep.c.severity': ['Mức độ', 'Severity'], 'rep.c.age': ['Tuổi (ngày)', 'Age (days)'], 'rep.c.dueDate': ['Hạn', 'Due date'], 'rep.c.owner': ['Người phụ trách', 'Owner'], 'rep.c.lot': ['Số lô', 'Lot'],
    'rep.c.complaints': ['Khiếu nại', 'Complaints'], 'rep.c.adverse': ['Phản ứng bất lợi', 'Adverse events'], 'rep.c.supplier': ['Nhà cung cấp', 'Supplier'], 'rep.c.qualifiedTo': ['Đánh giá hiệu lực đến', 'Qualification valid to'],
    'rep.c.lots': ['Số lô nhận', 'Lots received'], 'rep.c.rejected': ['Số lô không đạt', 'Lots rejected'], 'rep.c.onTime': ['Giao đúng hạn', 'On-time delivery'], 'rep.c.score': ['Điểm', 'Score'],
    'rep.c.warehouse': ['Kho', 'Warehouse'], 'rep.c.onHand': ['Tồn thực tế', 'On hand'], 'rep.c.available': ['Khả dụng', 'Available'], 'rep.c.reserved': ['Đã giữ chỗ', 'Reserved'], 'rep.c.quarantined': ['Biệt trữ', 'Quarantined'],
    'rep.c.blocked': ['Phong tỏa hoặc hết hạn', 'Blocked or expired'], 'rep.c.value': ['Giá trị', 'Value'], 'rep.c.expiry': ['Hạn dùng', 'Expiry date'], 'rep.c.window': ['Khoảng hạn', 'Window'],
    'rep.c.lastOut': ['Xuất kho gần nhất', 'Last outbound'], 'rep.c.idleDays': ['Số ngày không xuất', 'Idle days'], 'rep.c.lotCount': ['Số lô', 'Lots'], 'rep.c.regNo': ['Số đăng ký', 'Registration no.'],
    'rep.c.validTo': ['Hiệu lực đến', 'Valid to'], 'rep.c.licenseNo': ['Số giấy chứng nhận', 'License no.'], 'rep.c.equipment': ['Thiết bị', 'Equipment'], 'rep.c.calibrationDue': ['Hạn hiệu chuẩn', 'Calibration due'],
    'rep.c.calState': ['Tình trạng hiệu chuẩn', 'Calibration state'], 'rep.c.bookQty': ['Số dư sổ sách', 'Book balance'], 'rep.c.lastReconciled': ['Đối chiếu gần nhất', 'Last reconciled'],
    'rep.c.recallClass': ['Phân loại', 'Class'], 'rep.c.mock': ['Diễn tập', 'Mock'], 'rep.c.notified': ['Đại lý liên quan', 'Dealers involved'], 'rep.c.shipped': ['Đã giao', 'Shipped'], 'rep.c.returned': ['Đã thu về', 'Returned'],
    'rep.c.accountType': ['Loại tài khoản', 'Account type'], 'rep.c.accounts': ['Số tài khoản', 'Accounts'], 'rep.c.debit': ['Dư Nợ cuối kỳ', 'Closing debit'], 'rep.c.credit': ['Dư Có cuối kỳ', 'Closing credit'],
    'rep.c.period': ['Kỳ', 'Period'], 'rep.c.cogs': ['Giá vốn', 'Cost of goods sold'], 'rep.c.gross': ['Lợi nhuận gộp', 'Gross profit'], 'rep.c.expenses': ['Chi phí khác', 'Other expenses'], 'rep.c.profit': ['Lợi nhuận', 'Profit'],
    'rep.c.vatOutput': ['Thuế GTGT đầu ra', 'Output VAT'], 'rep.c.vatInput': ['Thuế GTGT đầu vào', 'Input VAT'], 'rep.c.vatPayable': ['Thuế GTGT phải nộp', 'VAT payable'], 'rep.c.startDate': ['Từ ngày', 'From'],
    'rep.c.endDate': ['Đến ngày', 'To'], 'rep.c.entity': ['Pháp nhân', 'Legal entity'], 'rep.c.journals': ['Số bút toán', 'Journals'], 'rep.c.nameVi': ['Tên tiếng Việt', 'Vietnamese name'],
    'rep.c.nameEn': ['Tên tiếng Anh', 'English name'], 'rep.c.formula': ['Công thức', 'Formula'], 'rep.c.version': ['Phiên bản', 'Version'], 'rep.c.dashboard': ['Báo cáo', 'Dashboard'],
    'rep.bucket.B0': ['Chưa đến hạn', 'Not yet due'], 'rep.bucket.B30': ['Quá hạn 1–30 ngày', '1–30 days overdue'], 'rep.bucket.B60': ['Quá hạn 31–60 ngày', '31–60 days overdue'],
    'rep.bucket.B90': ['Quá hạn 61–90 ngày', '61–90 days overdue'], 'rep.bucket.B90P': ['Quá hạn trên 90 ngày', 'Over 90 days overdue'],
    'rep.win.expired': ['Đã hết hạn', 'Expired'], 'rep.win.within': ['Trong {n} ngày', 'Within {n} days'], 'rep.win.later': ['Sau {n} ngày', 'Beyond {n} days'], 'rep.win.none': ['Không có hạn', 'No date'],
    'rep.idle.D30': ['Trong 30 ngày', 'Within 30 days'], 'rep.idle.D60': ['31–60 ngày', '31–60 days'], 'rep.idle.D90': ['61–90 ngày', '61–90 days'], 'rep.idle.OVER': ['Trên 90 ngày', 'Over 90 days'],
    'rep.age.D7': ['0–7 ngày', '0–7 days'], 'rep.age.D30': ['8–30 ngày', '8–30 days'], 'rep.age.D90': ['31–90 ngày', '31–90 days'], 'rep.age.OVER': ['Trên 90 ngày', 'Over 90 days'],

    'rep.map.alt': ['Bản đồ {n} đại lý tại {t} địa bàn; {high} đại lý ở mức rủi ro cao hoặc nghiêm trọng. Bảng bên dưới liệt kê đầy đủ.', 'Map of {n} dealers across {t} territories; {high} are at high or critical risk. The table below lists them all.'],
    'rep.map.none': ['Chưa có đại lý nào có tọa độ để hiển thị trên bản đồ.', 'No dealer has coordinates to plot yet.'],
    'rep.map.point': ['{name} — {territory} — rủi ro {level} — doanh thu {revenue}', '{name} — {territory} — {level} risk — revenue {revenue}'],
    'rep.map.group': ['{name}: {n} đại lý', '{name}: {n} dealers'], 'rep.map.size': ['Điểm càng lớn, doanh thu trong kỳ càng cao', 'Larger points mean higher revenue in the period'],
    'rep.map.legend': ['Màu theo mức rủi ro', 'Colour shows the risk level'], 'rep.map.unplotted': ['{n} đại lý chưa có tọa độ', '{n} dealers have no coordinates'],
    'rep.trend.alt': ['{label}: từ {first} đến {last}', '{label}: from {first} to {last}'],
    'kpi.revenue': ['Doanh thu', 'Revenue'], 'kpi.revenue.f': ['Tổng doanh thu thuần đã xuất hóa đơn (trước thuế, sau chiết khấu) cộng số liệu doanh thu nhập từ hệ thống cũ, của các đại lý trong phạm vi, trong kỳ.', 'Net invoiced revenue (before tax, after discount) plus imported sales summaries, for the dealers in scope, within the period.'],
    'kpi.revenue_growth': ['Tăng trưởng doanh thu', 'Revenue growth'], 'kpi.revenue_growth.f': ['(Doanh thu kỳ này − doanh thu kỳ liền trước cùng độ dài) ÷ doanh thu kỳ liền trước.', '(Revenue this period − revenue of the preceding period of equal length) ÷ revenue of the preceding period.'],
    'kpi.gross_margin': ['Biên lợi nhuận gộp', 'Gross margin'], 'kpi.gross_margin.f': ['(Doanh thu đã xuất hóa đơn − giá vốn theo giá lô đã giao) ÷ doanh thu đã xuất hóa đơn.', '(Invoiced revenue − cost of the delivered lots) ÷ invoiced revenue.'],
    'kpi.ar_outstanding': ['Phải thu khách hàng', 'Receivables outstanding'], 'kpi.ar_outstanding.f': ['Tổng (giá trị hóa đơn − đã thu) của hóa đơn đã ghi sổ hoặc thanh toán một phần.', 'Sum of (invoice total − amount received) over posted and partially paid invoices.'],
    'kpi.ar_overdue': ['Phải thu quá hạn', 'Overdue receivables'], 'kpi.ar_overdue.f': ['Phần phải thu của các hóa đơn có hạn thanh toán trước hôm nay.', 'The receivable part of invoices whose due date is before today.'],
    'kpi.ap_outstanding': ['Phải trả nhà cung cấp', 'Payables outstanding'], 'kpi.ap_outstanding.f': ['Tổng (giá trị hóa đơn mua − đã trả) của hóa đơn mua chưa thanh toán hết.', 'Sum of (bill total − amount paid) over supplier bills not yet fully paid.'],
    'kpi.inventory_value': ['Giá trị tồn kho', 'Inventory value'], 'kpi.inventory_value.f': ['Tổng số lượng tồn của từng lô × giá vốn đơn vị của lô.', 'Sum of each lot’s quantity on hand × the lot’s unit cost.'],
    'kpi.production_output': ['Sản lượng sản xuất', 'Production output'], 'kpi.production_output.f': ['Tổng sản lượng các lô có ngày sản xuất trong kỳ.', 'Total quantity of the batches manufactured within the period.'],
    'kpi.active_dealers': ['Đại lý đang hoạt động', 'Active dealers'], 'kpi.active_dealers.f': ['Số đại lý trong phạm vi có trạng thái Đang hoạt động hoặc Đã quay lại.', 'Dealers in scope whose status is Active or Reactivated.'],
    'kpi.dealer_retention_rate': ['Tỷ lệ giữ chân đại lý', 'Dealer retention rate'], 'kpi.dealer_retention_rate.f': ['Đại lý đang hoạt động ÷ đại lý đã từng được kích hoạt (không tính tiềm năng, đang xác minh, lưu trữ).', 'Active dealers ÷ dealers ever activated (leads, dealers in verification and archived dealers excluded).'],
    'kpi.dealer_churn_rate': ['Tỷ lệ rời bỏ', 'Churn rate'], 'kpi.dealer_churn_rate.f': ['Đại lý đã rời bỏ ÷ đại lý đã từng được kích hoạt.', 'Churned dealers ÷ dealers ever activated.'],
    'kpi.dealer_reactivation_rate': ['Tỷ lệ quay lại', 'Reactivation rate'], 'kpi.dealer_reactivation_rate.f': ['Đại lý đã quay lại ÷ (đại lý đã quay lại + đại lý đang rời bỏ).', 'Reactivated dealers ÷ (reactivated dealers + dealers still churned).'],
    'kpi.revenue_at_risk': ['Doanh thu rủi ro (ước tính)', 'Revenue at risk (estimate)'], 'kpi.revenue_at_risk.f': ['Tổng doanh thu bình quân tháng của từng đại lý × hệ số theo mức rủi ro (cấu hình của doanh nghiệp). Là ước tính, không phải dự báo thiệt hại chắc chắn.', 'Sum of each dealer’s average monthly revenue × the share configured for its risk level. An estimate, not a forecast of certain loss.'],
    'kpi.dealer_risk_high': ['Đại lý rủi ro cao', 'High-risk dealers'], 'kpi.dealer_risk_high.f': ['Số đại lý có mức rủi ro Cao hoặc Nghiêm trọng.', 'Dealers whose risk level is High or Critical.'],
    'kpi.portfolio_concentration': ['Mức tập trung danh mục', 'Portfolio concentration'], 'kpi.portfolio_concentration.f': ['Doanh thu của 5 đại lý lớn nhất ÷ tổng doanh thu trong kỳ.', 'Revenue of the five largest dealers ÷ total revenue in the period.'],
    'kpi.supplier_score': ['Điểm nhà cung cấp', 'Supplier score'], 'kpi.supplier_score.f': ['Điểm tổng hợp từ tỷ lệ giao đúng hạn, tỷ lệ lô đạt và chỉ số giá so với giá chuẩn.', 'A weighted score of on-time delivery, lot acceptance and price against standard cost.'],
    'kpi.visit_frequency': ['Tần suất viếng thăm', 'Visit frequency'], 'kpi.visit_frequency.f': ['Số lượt viếng thăm đại lý trong kỳ ÷ số đại lý phụ trách chính ÷ số tháng của kỳ.', 'Dealer visits in the period ÷ dealers held as primary ÷ months in the period.'],
    'kpi.dealer_coverage': ['Độ phủ tương tác', 'Contact coverage'], 'kpi.dealer_coverage.f': ['Đại lý đang hoạt động có ít nhất một lượt tương tác trong kỳ ÷ đại lý đang hoạt động.', 'Active dealers with at least one touchpoint in the period ÷ active dealers.'],
    'kpi.target_achievement': ['Mức đạt chỉ tiêu', 'Target achievement'], 'kpi.target_achievement.f': ['Doanh thu đã xuất hóa đơn của nhân viên trong kỳ ÷ chỉ tiêu của các tháng trong kỳ.', 'The salesperson’s invoiced revenue in the period ÷ the targets of the months in the period.'],
    'kpi.commitments_overdue': ['Cam kết quá hạn', 'Overdue commitments'], 'kpi.commitments_overdue.f': ['Cam kết với đại lý còn mở có hạn trước hôm nay.', 'Open dealer commitments whose due date is before today.'],
    'kpi.quotations_outstanding': ['Báo giá chưa chốt', 'Outstanding quotations'], 'kpi.quotations_outstanding.f': ['Báo giá ở trạng thái Nháp hoặc Đã gửi, tính theo số lượng và giá trị.', 'Quotations in Draft or Sent status, by count and value.'],
    'kpi.order_fulfilment': ['Tỷ lệ đáp ứng đơn hàng', 'Order fulfilment'], 'kpi.order_fulfilment.f': ['Số lượng đã giao ÷ số lượng đã đặt của các đơn đã xác nhận trong kỳ.', 'Quantity delivered ÷ quantity ordered on the confirmed orders of the period.'],
    'kpi.relationship_coverage': ['Độ phủ vai trò quan hệ', 'Relationship role coverage'], 'kpi.relationship_coverage.f': ['Bình quân tỷ lệ vai trò bắt buộc theo phân hạng đã có người đảm nhận.', 'Average share of the roles required by classification that are filled.'],
    'kpi.dealers_without_primary': ['Đại lý chưa có phụ trách chính', 'Dealers without a primary'], 'kpi.dealers_without_primary.f': ['Đại lý đang hoạt động không có phân công phụ trách chính đang hiệu lực.', 'Active dealers with no active primary assignment.'],
    'kpi.strategic_dealers_without_backup': ['Đại lý chiến lược thiếu dự phòng', 'Strategic dealers without a backup'], 'kpi.strategic_dealers_without_backup.f': ['Đại lý chiến lược đang hoạt động không có phân công dự phòng đang hiệu lực.', 'Active strategic dealers with no active backup assignment.'],
    'kpi.dealer_inactivity': ['Thời gian chưa tương tác', 'Dealer inactivity'], 'kpi.dealer_inactivity.f': ['Số ngày từ lượt tương tác gần nhất đến hôm nay, chia nhóm 30, 60, 90 ngày.', 'Days from the latest touchpoint to today, grouped at 30, 60 and 90 days.'],
    'kpi.licenses_expiring': ['Giấy chứng nhận cần xử lý', 'Licenses needing action'], 'kpi.licenses_expiring.f': ['Đại lý đang hoạt động có giấy chứng nhận hết hạn, hết hạn trong 60 ngày, chờ xác nhận hoặc chưa có.', 'Active dealers whose license is expired, expires within 60 days, is pending or is missing.'],
    'kpi.dealer_dependency_high': ['Danh mục phụ thuộc cao', 'High-dependency portfolios'], 'kpi.dealer_dependency_high.f': ['Người phụ trách có từ một nửa số đại lý thiếu dự phòng hoặc phụ thuộc một người (một người giữ từ 80% lượt tương tác).', 'Assignees for whom at least half of the dealers lack a backup or depend on one person (one person holds 80% or more of the touchpoints).'],
    'kpi.dealers_without_backup': ['Đại lý thiếu người dự phòng', 'Dealers without a backup'], 'kpi.dealers_without_backup.f': ['Đại lý có phụ trách chính nhưng không có phân công dự phòng đang hiệu lực.', 'Dealers with a primary assignee but no active backup assignment.'],
    'kpi.high_risk_dealer_revenue': ['Doanh thu của đại lý rủi ro cao', 'Revenue of high-risk dealers'], 'kpi.high_risk_dealer_revenue.f': ['Tổng doanh thu bình quân tháng của các đại lý ở mức rủi ro Cao hoặc Nghiêm trọng.', 'Sum of the average monthly revenue of dealers at High or Critical risk.'],
    'kpi.offboarding_cases_open': ['Hồ sơ thôi việc đang mở', 'Open offboarding cases'], 'kpi.offboarding_cases_open.f': ['Hồ sơ thôi việc chưa hoàn tất hoặc chưa hủy.', 'Offboarding cases that are neither completed nor cancelled.'],
    'kpi.handover_tasks_pending': ['Việc bàn giao chưa xong', 'Pending handover tasks'], 'kpi.handover_tasks_pending.f': ['Số mục kiểm tra chưa hoàn thành trên các đại lý đang bàn giao.', 'Checklist items not yet done on dealers under handover.'],
    'kpi.post_departure_retention_rate': ['Giữ chân sau khi nhân sự rời đi', 'Post-departure retention rate'], 'kpi.post_departure_retention_rate.f': ['Đại lý đang được theo dõi sau bàn giao vẫn ở trạng thái hoạt động ÷ đại lý đang được theo dõi.', 'Monitored dealers still active after the handover ÷ monitored dealers.'],
    'kpi.dealers_at_risk': ['Đại lý có nguy cơ', 'Dealers at risk'], 'kpi.dealers_at_risk.f': ['Đại lý có sức khỏe ở mức Có nguy cơ hoặc Nghiêm trọng, hoặc mức rủi ro Cao trở lên.', 'Dealers whose health is At risk or Critical, or whose risk level is High or above.'],
    'kpi.recovery_rate': ['Tỷ lệ phục hồi', 'Recovery rate'], 'kpi.recovery_rate.f': ['Hồ sơ giữ chân có kết quả Đã giữ chân ÷ hồ sơ đã có kết quả.', 'Retention cases with the outcome Retained ÷ cases with a recorded outcome.'],
    'kpi.campaign_participation': ['Tỷ lệ tham gia chiến dịch', 'Campaign participation'], 'kpi.campaign_participation.f': ['Đại lý tham gia ÷ đại lý đã được gửi thông tin chiến dịch.', 'Participating dealers ÷ dealers the campaign reached.'],
    'kpi.satisfaction_score': ['Điểm hài lòng', 'Satisfaction score'], 'kpi.satisfaction_score.f': ['Bình quân điểm (0–100) của các phản hồi khảo sát đã trả lời trong kỳ.', 'Average score (0–100) of the survey responses answered in the period.'],
    'kpi.loyalty_enrolment': ['Mức tham gia chương trình thân thiết', 'Loyalty enrolment'], 'kpi.loyalty_enrolment.f': ['Đại lý có tài khoản thân thiết ÷ đại lý đang hoạt động.', 'Dealers with a loyalty account ÷ active dealers.'],
    'kpi.complaint_resolution_time': ['Thời gian xử lý khiếu nại', 'Complaint resolution time'], 'kpi.complaint_resolution_time.f': ['Bình quân số giờ từ lúc tạo đến lúc giải quyết của các yêu cầu đã giải quyết.', 'Average hours from creation to resolution over the resolved cases.'],
    'kpi.plan_attainment': ['Mức hoàn thành kế hoạch', 'Plan attainment'], 'kpi.plan_attainment.f': ['Sản lượng thực tế ÷ sản lượng kế hoạch của các lệnh sản xuất đã hoàn thành.', 'Actual output ÷ planned output over the completed production orders.'],
    'kpi.production_yield': ['Hiệu suất sản xuất', 'Production yield'], 'kpi.production_yield.f': ['Sản lượng thực tế ÷ sản lượng lý thuyết của lô, bình quân theo số lô.', 'Actual output ÷ theoretical output of a batch, averaged over batches.'],
    'kpi.material_variance': ['Chênh lệch tiêu hao', 'Material usage variance'], 'kpi.material_variance.f': ['(Lượng dùng thực tế − lượng định mức) ÷ lượng định mức, theo nguyên liệu.', '(Actual consumption − planned consumption) ÷ planned consumption, per material.'],
    'kpi.downtime_minutes': ['Thời gian dừng máy', 'Downtime'], 'kpi.downtime_minutes.f': ['Tổng số phút dừng máy ghi trong nhật ký ca của kỳ.', 'Total downtime minutes in the shift records of the period.'],
    'kpi.rejection_rate': ['Tỷ lệ kiểm nghiệm không đạt', 'Inspection rejection rate'], 'kpi.rejection_rate.f': ['Phiếu kiểm nghiệm không đạt ÷ phiếu đã có kết quả trong kỳ.', 'Failed inspections ÷ inspections completed in the period.'],
    'kpi.oos_rate': ['Tỷ lệ ngoài tiêu chuẩn', 'Out-of-specification rate'], 'kpi.oos_rate.f': ['Phiếu kiểm nghiệm phát sinh điều tra OOS ÷ phiếu đã có kết quả trong kỳ.', 'Inspections that raised an OOS investigation ÷ inspections completed in the period.'],
    'kpi.deviations_open': ['Sai lệch đang mở', 'Open deviations'], 'kpi.deviations_open.f': ['Sai lệch chưa đóng, chia nhóm theo số ngày kể từ khi ghi nhận.', 'Deviations not yet closed, grouped by days since they were raised.'],
    'kpi.capa_overdue': ['CAPA quá hạn', 'Overdue CAPA'], 'kpi.capa_overdue.f': ['CAPA chưa đóng có hạn hoàn thành trước hôm nay.', 'CAPA not yet closed whose due date is before today.'],
    'kpi.batch_release_lead_time': ['Thời gian xuất xưởng lô', 'Batch release lead time'], 'kpi.batch_release_lead_time.f': ['Bình quân số ngày từ ngày sản xuất đến ngày QA xuất xưởng.', 'Average days from manufacturing date to QA release.'],
    'kpi.supplier_rejection_rate': ['Tỷ lệ lô nhà cung cấp không đạt', 'Supplier lot rejection rate'], 'kpi.supplier_rejection_rate.f': ['Số lô nhận từ nhà cung cấp bị từ chối ÷ số lô đã nhận.', 'Received lots that were rejected ÷ lots received from the supplier.'],
    'kpi.stock_available': ['Tồn khả dụng', 'Available stock'], 'kpi.stock_available.f': ['Tồn của lô đã xuất xưởng, còn hạn, trừ phần đã giữ chỗ.', 'Stock of released, unexpired lots minus active reservations.'],
    'kpi.lots_in_quarantine': ['Hàng biệt trữ', 'Stock in quarantine'], 'kpi.lots_in_quarantine.f': ['Số lượng và giá trị của các lô ở trạng thái Biệt trữ.', 'Quantity and value of lots in Quarantine status.'],
    'kpi.lots_expiring': ['Lô cận hạn', 'Expiring lots'], 'kpi.lots_expiring.f': ['Lô còn tồn có hạn dùng trong 30, 60 hoặc 90 ngày, hoặc đã hết hạn.', 'Lots with stock whose expiry falls within 30, 60 or 90 days, or has passed.'],
    'kpi.slow_movers': ['Hàng chậm luân chuyển', 'Slow movers'], 'kpi.slow_movers.f': ['Sản phẩm còn tồn không có giao dịch xuất kho trong 90 ngày.', 'Products with stock and no outbound movement in 90 days.'],
    'kpi.registrations_expiring': ['Số đăng ký sắp hết hạn', 'Registrations expiring'], 'kpi.registrations_expiring.f': ['Số đăng ký lưu hành đã hết hạn hoặc hết hạn trong 90 ngày.', 'Registrations that have expired or expire within 90 days.'],
    'kpi.calibrations_overdue': ['Thiết bị cần hiệu chuẩn', 'Calibrations due'], 'kpi.calibrations_overdue.f': ['Thiết bị đang dùng có hạn hiệu chuẩn đã qua hoặc trong 30 ngày tới.', 'Active equipment whose calibration is overdue or due within 30 days.'],
    'kpi.controlled_balance': ['Số dư thuốc kiểm soát đặc biệt', 'Controlled-substance balance'], 'kpi.controlled_balance.f': ['Số dư sổ sách theo lô của sản phẩm kiểm soát đặc biệt, kèm lần đối chiếu gần nhất.', 'Book balance per lot of restricted products, with the latest reconciliation.'],
    'kpi.recalls_open': ['Đợt thu hồi đang mở', 'Open recalls'], 'kpi.recalls_open.f': ['Đợt thu hồi chưa đóng, kể cả diễn tập.', 'Recalls not yet closed, mock recalls included.'],
    'kpi.net_profit': ['Lợi nhuận trong kỳ', 'Profit for the period'], 'kpi.net_profit.f': ['Doanh thu − giá vốn − chi phí khác, theo sổ cái của các kỳ kế toán trong khoảng thời gian.', 'Revenue − cost of goods sold − other expenses, from the ledger of the accounting periods in the range.'],
    'kpi.vat_payable': ['Thuế GTGT phải nộp', 'VAT payable'], 'kpi.vat_payable.f': ['Thuế GTGT đầu ra − thuế GTGT đầu vào được khấu trừ, theo kỳ kế toán.', 'Output VAT − deductible input VAT, per accounting period.'],
    'kpi.periods_open': ['Kỳ kế toán đang mở', 'Open accounting periods'], 'kpi.periods_open.f': ['Số kỳ kế toán chưa khóa sổ.', 'Accounting periods that are not yet closed.'],
  });

  const num = (n, digits) => (n == null ? '—' : P.fmt.num(n, digits));
  const money = (n) => P.fmt.money(Math.round(n || 0));
  const compact = (n) => P.fmt.compact(Math.round(n || 0));
  const pct = (n, digits) => (n == null ? '—' : P.fmt.pct(n, digits == null ? 1 : digits));
  const shortDate = (d) => (d ? P.fmt.date(d) : '—');
  const day = (d) => String(d || '').slice(0, 10);
  const month = (d) => day(d).slice(0, 7);
  const monthLabel = (m) => m.slice(5) + '/' + m.slice(0, 4);
  const ratio = (a, b) => (b ? a / b : null);
  const mean = (values) => { const v = values.filter((x) => x != null); return v.length ? P.sum(v, (x) => x) / v.length : null; };
  const index = (rows) => Object.fromEntries(rows.map((r) => [r.id, r]));
  const pick = (row, f) => (typeof f === 'function' ? f(row) : row[f]);
  const sumBy = (rows, keyFn, valFn) => rows.reduce((m, r) => { const k = pick(r, keyFn) || ''; m[k] = (m[k] || 0) + (Number(pick(r, valFn)) || 0); return m; }, {});
  const countBy = (rows, keyFn) => sumBy(rows, keyFn, () => 1);
  const label = (collection, id) => (id ? P.labelOf(collection, id) : '');
  const st = (code) => (code ? P.ts(code) : '—');
  const person = (id) => (id ? P.userName(id) : P.t('rep.unassigned'));
  const daysTo = (d) => (d ? P.daysBetween(P.today(), day(d)) : null);
  const daysSince = (d) => (d ? P.daysBetween(day(d), P.today()) : null);

  const col = (key, labelKey, text, extra) => Object.assign({ key, label: () => P.t(labelKey), text, render: text }, extra || {});
  const cText = (key, labelKey) => col(key, labelKey, (r) => (r[key] == null ? '' : String(r[key])));
  const cNum = (key, labelKey, digits) => col(key, labelKey, (r) => num(r[key], digits), { align: 'right' });
  const cMoney = (key, labelKey) => col(key, labelKey, (r) => (r[key] == null ? '—' : money(r[key])), { align: 'right' });
  const cPct = (key, labelKey) => col(key, labelKey, (r) => pct(r[key]), { align: 'right' });
  const cDate = (key, labelKey) => col(key, labelKey, (r) => shortDate(r[key]));
  const cCode = (key, labelKey, kind) => col(key, labelKey, (r) => st(r[key]), { render: (r) => (r[key] ? UI.badge(r[key], null, kind) : '—') });
  const cYes = (key, labelKey) => col(key, labelKey, (r) => P.t(r[key] ? 'c.yes' : 'c.no'), { render: (r) => UI.yesno(r[key]) });
  const T = (name, title, cols, rows, pageSize) => ({ name, title, cols, rows, pageSize: pageSize || 8 });

  const exportTable = (spec) => P.exportCsv('report-' + spec.name, 'data.export', spec.cols.map((c) => ({ label: P.lbl(c.label), text: c.text })), spec.rows);
  const exportBtn = (spec) => UI.btn(P.t('rep.export'), () => exportTable(spec), 'ghost');
  const block = (spec, lead) => UI.section(P.t(spec.title), [lead || null, UI.table({ key: 'rep:' + spec.name, cols: spec.cols, rows: spec.rows, pageSize: spec.pageSize, empty: P.t('rep.noRows') })], [exportBtn(spec)]);
  const chart = (spec, node, lead) => UI.section(P.t(spec.title), [lead || null, spec.rows.length ? node : UI.empty(P.t('rep.noRows'))], [exportBtn(spec)]);
  const bars = (rows, labelKey, valueKey, fmt, kindFn) => UI.bars(rows.map((r) => ({ label: r[labelKey], value: r[valueKey] || 0, kind: kindFn ? kindFn(r) : null })), { fmt: fmt || ((v) => num(v)) });
  const stack = (...kids) => h('div', null, kids);
  function trend(values, text) {
    const first = values.length ? values[0] : 0, last = values.length ? values[values.length - 1] : 0;
    const alt = P.t('rep.trend.alt', { label: text, first: num(first), last: num(last) });
    return h('p', { role: 'img', 'aria-label': alt, title: alt }, UI.spark(values.length > 1 ? values : [first, first]), ' ', h('span', { class: 'muted' }, alt));
  }

  const RANGES = { M1: 1, M3: 3, M6: 6 };
  const DEFAULTS = { range: 'M3', territoryId: '', legalEntityId: '' };
  const ACTIVE = ['ACTIVE', 'REACTIVATED'];
  const NOT_ONBOARDED = ['LEAD', 'VERIFYING', 'ARCHIVED'];
  const HIGH = ['HIGH', 'CRITICAL'];
  const SHARE = { LOW: 0.05, MEDIUM: 0.2, HIGH: 0.45, CRITICAL: 0.7 };
  const LEVEL_KIND = { LOW: 'good', MEDIUM: 'warn', HIGH: 'bad', CRITICAL: 'bad', HEALTHY: 'good', WATCH: 'warn', AT_RISK: 'bad' };
  const monthCode = (back) => { const now = new Date(), m = new Date(now.getFullYear(), now.getMonth() - back, 1); return m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0'); };
  const monthsBack = (n, skip) => Array.from({ length: n }, (_, i) => monthCode((skip || 0) + n - 1 - i));
  const state = () => P.vs('rep.filter', Object.assign({}, DEFAULTS));
  function clean(f) {
    const out = Object.assign({}, DEFAULTS, f || state());
    if (!RANGES[out.range]) out.range = DEFAULTS.range;
    if (out.territoryId && !P.get('territories', out.territoryId)) out.territoryId = '';
    if (out.legalEntityId && !P.get('legalEntities', out.legalEntityId)) out.legalEntityId = '';
    return out;
  }
  const primaryMap = () => Object.fromEntries(P.where('salesAssignments', (a) => a.status === 'ACTIVE' && a.role === 'PRIMARY').map((a) => [a.dealerAccountId, a.assigneeUserId]));
  function context(f, months) {
    const flt = clean(f), visible = P.visibleDealerIds();
    const dealers = P.where('dealerAccounts', (d) => visible.has(d.id) && (!flt.territoryId || d.territoryId === flt.territoryId));
    const list = months || monthsBack(RANGES[flt.range]), from = list[0] + '-01';
    return { f: flt, months: list, monthSet: new Set(list), from, since: (d) => day(d) >= from, dealers, ids: new Set(dealers.map((d) => d.id)), byId: index(dealers), primary: primaryMap() };
  }
  const previous = (c) => context(c.f, monthsBack(c.months.length, c.months.length));
  const lastSix = (c) => context(c.f, monthsBack(6));

  const lineNet = (l) => (l.qty || 0) * (l.price || 0) * (1 - (l.discountPct || 0) / 100);
  const lineCost = (l) => (l.qty || 0) * (l.lotId ? (P.get('inventoryLots', l.lotId) || {}).unitCost || 0 : (P.get('products', l.productId) || {}).standardCost || 0);
  function invoiceEntries(c, v) {
    const seller = (P.get('salesOrders', v.salesOrderId) || {}).salesUserId || c.primary[v.dealerAccountId] || '';
    const lines = v.lines && v.lines.length ? v.lines : [{ productId: '', qty: 1, price: (v.subtotal || 0) - (v.discount || 0) }];
    return lines.map((l) => ({ dealerId: v.dealerAccountId, month: month(v.date), userId: seller, source: 'INVOICE', productId: l.productId || '', qty: l.productId ? l.qty || 0 : 0, amount: lineNet(l), cost: lineCost(l) }));
  }
  function revenueEntries(c) {
    const entity = c.f.legalEntityId;
    const imported = entity ? [] : P.where('salesSummaries', (s) => c.ids.has(s.dealerAccountId) && c.monthSet.has(s.month));
    const invoices = P.where('customerInvoices', (v) => v.status !== 'CANCELLED' && c.ids.has(v.dealerAccountId) && c.monthSet.has(month(v.date)) && (!entity || v.legalEntityId === entity));
    return imported.map((s) => ({ dealerId: s.dealerAccountId, month: s.month, userId: c.primary[s.dealerAccountId] || '', source: 'IMPORT', productId: '', qty: 0, amount: s.revenue || 0, cost: 0 })).concat(invoices.flatMap((v) => invoiceEntries(c, v)));
  }
  function revenueFigures(c) {
    const entries = revenueEntries(c), total = P.sum(entries, 'amount'), before = P.sum(revenueEntries(previous(c)), 'amount');
    const invoiced = entries.filter((e) => e.source === 'INVOICE'), net = P.sum(invoiced, 'amount'), cogs = P.sum(invoiced, 'cost');
    return { entries, total, previous: before, growth: ratio(total - before, before), invoiced: net, imported: total - net, cogs, grossMargin: net - cogs, grossMarginPct: ratio(net - cogs, net) };
  }
  function revenueBy(c, keyFn, entries) {
    const rows = entries || revenueEntries(c), total = P.sum(rows, 'amount'), by = P.groupBy(rows, (e) => pick(e, keyFn) || '');
    return Object.keys(by).map((id) => { const amount = P.sum(by[id], 'amount'); return { id, amount, qty: P.sum(by[id], 'qty'), share: ratio(amount, total) }; }).sort((a, b) => b.amount - a.amount);
  }
  function monthlyRevenue(c) {
    const by = sumBy(revenueEntries(c), 'month', 'amount');
    return c.months.map((m) => ({ id: m, month: monthLabel(m), amount: by[m] || 0 }));
  }
  function concentration(c, entries) {
    const rows = revenueBy(c, 'dealerId', entries);
    let running = 0;
    const top = rows.slice(0, 8).map((r) => { running += r.share || 0; return Object.assign({ name: (c.byId[r.id] || {}).name || r.id, cumulative: running }, r); });
    return { rows: top, top5: rows.length ? P.sum(rows.slice(0, 5), 'share') : null, dealers: rows.length };
  }

  const BUCKETS = ['B0', 'B30', 'B60', 'B90', 'B90P'];
  const openDocs = (collection) => P.where(collection, (x) => ['POSTED', 'PARTIALLY_PAID'].includes(x.status));
  const due = (x) => Math.round(((x.total || 0) - (x.paid || 0)) * 100) / 100;
  const openInvoices = (c) => openDocs('customerInvoices').filter((v) => c.ids.has(v.dealerAccountId) && (!c.f.legalEntityId || v.legalEntityId === c.f.legalEntityId));
  const owed = (docs) => ({ total: P.sum(docs, due), overdue: P.sum(docs.filter((x) => x.dueDate < P.today()), due), count: docs.length });
  const bucketOf = (dueDate) => { const d = P.daysBetween(dueDate, P.today()); return d <= 0 ? 'B0' : d <= 30 ? 'B30' : d <= 60 ? 'B60' : d <= 90 ? 'B90' : 'B90P'; };
  const agingRow = (id, docs) => docs.reduce((row, x) => { row[bucketOf(x.dueDate)] += due(x); row.total += due(x); return row; }, { id, B0: 0, B30: 0, B60: 0, B90: 0, B90P: 0, total: 0 });
  const aging = (docs, key) => { const by = P.groupBy(docs, key); return Object.keys(by).map((id) => agingRow(id, by[id])); };
  const agingCols = (labelKey) => [cText('name', labelKey)].concat(BUCKETS.map((b) => cMoney(b, 'rep.bucket.' + b)), [cMoney('total', 'c.total')]);
  const helper = (name) => (P.fin && typeof P.fin[name] === 'function' ? P.fin[name] : null);
  function receivableAging(c) {
    const fn = helper('arAging'), rows = fn && !c.f.legalEntityId ? fn().rows : aging(openInvoices(c), 'dealerAccountId');
    return rows.filter((r) => c.ids.has(r.id)).map((r) => Object.assign({ name: label('dealerAccounts', r.id) }, r));
  }
  function payableAging() {
    const fn = helper('apAging'), rows = fn ? fn().rows : aging(openDocs('supplierBills'), 'supplierId');
    return rows.map((r) => Object.assign({ name: label('suppliers', r.id) }, r));
  }

  const lotValue = (l) => (l.qty || 0) * (l.unitCost || 0);
  const expired = (l) => !!l.expiryDate && l.expiryDate < P.today();
  const unusable = (l) => l.status !== 'QUARANTINE' && (l.status !== 'RELEASED' || expired(l));
  function lotsIn(c) {
    const wh = index(P.all('warehouses')), entity = c.f.legalEntityId;
    return P.where('inventoryLots', (l) => !entity || (wh[l.warehouseId] || {}).legalEntityId === entity);
  }
  function stockRow(id, lots, reserved) {
    const first = lots[0], product = P.get('products', first.productId) || {};
    return {
      id, productId: first.productId, product: P.L(product.name) || first.productId, code: product.code || '', type: product.type || '', warehouse: label('warehouses', first.warehouseId), uom: first.uom || product.uom || '',
      onHand: P.sum(lots, 'qty'), available: P.sum(lots, P.svc.inv.lotAvailable), reserved: P.sum(lots, (l) => reserved[l.id] || 0), quarantined: P.sum(lots.filter((l) => l.status === 'QUARANTINE'), 'qty'),
      blocked: P.sum(lots.filter(unusable), 'qty'), value: P.sum(lots, lotValue),
    };
  }
  function inventoryFigures(c) {
    const lots = lotsIn(c), reserved = sumBy(P.where('inventoryReservations', (r) => r.status === 'ACTIVE'), 'lotId', 'qty'), by = P.groupBy(lots, (l) => l.productId + '|' + l.warehouseId);
    const rows = Object.keys(by).map((id) => stockRow(id, by[id], reserved)), total = (key) => P.sum(rows, key);
    return { lots, rows, onHand: total('onHand'), available: total('available'), reserved: total('reserved'), quarantined: total('quarantined'), blocked: total('blocked'), value: total('value'), quarantinedValue: P.sum(lots.filter((l) => l.status === 'QUARANTINE'), lotValue) };
  }

  const reactivated = (d) => d.status === 'REACTIVATED' || (d.statusHistory || []).some((s) => s.cmd === 'reactivate');
  function dealerCounts(c) {
    const ds = c.dealers, base = ds.filter((d) => !NOT_ONBOARDED.includes(d.status)).length;
    const active = ds.filter((d) => ACTIVE.includes(d.status)).length, churned = ds.filter((d) => d.status === 'CHURNED').length, back = ds.filter(reactivated).length;
    return { total: ds.length, active, isNew: ds.filter((d) => c.since(d.onboardedAt)).length, churned, inactive: ds.filter((d) => d.status === 'INACTIVE').length, base, reactivated: back,
      retentionRate: ratio(active, base), churnRate: ratio(churned, base), reactivationRate: ratio(back, back + churned) };
  }
  function riskRows(c) {
    const share = P.setting('revenueAtRiskShare', SHARE);
    return c.dealers.filter((d) => !NOT_ONBOARDED.includes(d.status)).map((d) => { const revenue = P.svc.rev.avg(d.id, 4), level = d.riskLevel || 'LOW'; return { id: d.id, dealer: d, level, revenue, high: HIGH.includes(level), atRisk: revenue * (share[level] || 0) }; });
  }
  function riskFigures(c, rows) {
    const list = rows || riskRows(c), high = list.filter((r) => r.high);
    return { portfolioRevenue: P.sum(list, 'revenue'), highRiskRevenue: P.sum(high, 'revenue'), revenueAtRisk: Math.round(P.sum(list, 'atRisk')), highRiskCount: high.length };
  }
  const singlePerson = (dealerId) => { const con = P.dnm && P.dnm.concentration ? P.dnm.concentration(dealerId) : null; return !!con && con.total >= 3 && con.share >= 0.8; };
  const roleHolders = (role) => new Set(P.where('salesAssignments', (a) => a.status === 'ACTIVE' && a.role === role).map((a) => a.dealerAccountId));
  function portfolioRow(userId, rows, backup) {
    const revenue = P.sum(rows, 'revenue'), noBackup = rows.filter((r) => !backup.has(r.id)).length, single = rows.filter((r) => singlePerson(r.id)).length;
    return { id: userId, name: person(userId), dealers: rows.length, strategic: rows.filter((r) => r.dealer.classification === 'STRATEGIC').length, revenue, topShare: revenue ? Math.max(0, ...rows.map((r) => r.revenue)) / revenue : null,
      noBackup, single, highRiskRevenue: P.sum(rows.filter((r) => r.high), 'revenue'), revenueAtRisk: Math.round(P.sum(rows, 'atRisk')), dependency: noBackup * 2 >= rows.length || single * 2 >= rows.length ? 'HIGH' : 'LOW' };
  }
  function portfolios(c, rows) {
    const owned = (rows || riskRows(c)).filter((r) => c.primary[r.id]), by = P.groupBy(owned, (r) => c.primary[r.id]), backup = roleHolders('BACKUP');
    return Object.keys(by).map((userId) => portfolioRow(userId, by[userId], backup)).sort((a, b) => b.revenueAtRisk - a.revenueAtRisk);
  }
  function postDeparture(c) {
    const rows = P.where('retentionMonitoringCases', (m) => c.ids.has(m.dealerAccountId)).map((m) => {
      const d = c.byId[m.dealerAccountId] || {};
      return { id: m.id, no: m.no, dealer: d.name || '', departed: person(m.departingUserId), successor: person(m.successorUserId), startedAt: m.startedAt, baseline: m.baselineRevenue || 0, current: P.svc.rev.monthly(m.dealerAccountId, 2)[0].revenue, retained: ACTIVE.includes(d.status), status: m.status };
    });
    return { rows, rate: ratio(rows.filter((r) => r.retained).length, rows.length) };
  }
  const latestBy = (rows, key, at) => rows.reduce((m, r) => { const cur = m[r[key]]; if (!cur || String(cur[at]) < String(r[at])) m[r[key]] = r; return m; }, {});
  const touchpoints = (c) => P.where('relationshipTouchpoints', (t) => c.ids.has(t.dealerAccountId));
  const lastTouch = (c) => touchpoints(c).reduce((m, t) => { const at = day(t.occurredAt); if (!m[t.dealerAccountId] || m[t.dealerAccountId] < at) m[t.dealerAccountId] = at; return m; }, {});
  const licenseState = (l) => (!l ? 'NONE' : l.status !== 'VALID' ? l.status : l.validTo < P.today() ? 'EXPIRED' : daysTo(l.validTo) <= 60 ? 'EXPIRING' : 'VALID');
  const licenseText = (code) => (code === 'NONE' ? P.t('rep.noLicense') : st(code));
  const latestLicenses = (c) => latestBy(P.where('dealerLicenses', (l) => c.ids.has(l.dealerAccountId)), 'dealerAccountId', 'validTo');
  function supplierRows() {
    const score = P.erp && P.erp.supplierScore, lots = P.groupBy(P.where('inventoryLots', (l) => l.supplierId), 'supplierId');
    return P.all('suppliers').map((s) => {
      const mine = lots[s.id] || [], rejected = mine.filter((l) => l.status === 'REJECTED').length, sc = score ? score(s.id) : {};
      return { id: s.id, name: s.name, category: s.category, status: s.status, validTo: s.qualificationValidTo, lots: mine.length, rejected, rejection: ratio(rejected, mine.length), onTime: sc.onTime == null ? null : sc.onTime, score: sc.score == null ? null : sc.score };
    });
  }

  const batchYield = (b) => (b.yieldPct != null ? b.yieldPct / 100 : b.theoreticalQty ? b.qty / b.theoreticalQty : null);
  const releaseDays = (b) => (b.releasedAt && b.mfgDate ? P.daysBetween(b.mfgDate, day(b.releasedAt)) : null);
  function productionFigures(c) {
    const batches = P.where('productionBatches', (b) => c.since(b.mfgDate));
    return { batches, count: batches.length, output: P.sum(batches, 'qty'), yield: mean(batches.map(batchYield)), leadTime: mean(batches.map(releaseDays)) };
  }
  const windowOf = (dateValue, limits) => {
    const days = daysTo(dateValue);
    if (days == null) return { code: 'NONE', days: null, label: P.t('rep.win.none'), kind: 'neutral' };
    if (days < 0) return { code: 'EXPIRED', days, label: P.t('rep.win.expired'), kind: 'bad' };
    const hit = limits.find((n) => days <= n);
    return hit ? { code: 'D' + hit, days, label: P.t('rep.win.within', { n: hit }), kind: hit === limits[0] ? 'bad' : 'warn' } : { code: 'LATER', days, label: P.t('rep.win.later', { n: limits[limits.length - 1] }), kind: 'good' };
  };
  function windowBars(rows, limits, valueFn) {
    const order = ['EXPIRED'].concat(limits.map((n) => 'D' + n), ['LATER', 'NONE']), by = P.groupBy(rows, 'windowCode');
    return order.filter((code) => by[code]).map((code) => ({ id: code, window: by[code][0].window, kind: by[code][0].windowKind, count: by[code].length, value: P.sum(by[code], valueFn || (() => 1)) }));
  }
  const withWindow = (row, dateValue, limits) => { const w = windowOf(dateValue, limits); return Object.assign(row, { windowCode: w.code, window: w.label, windowKind: w.kind, daysLeft: w.days }); };
  const windowCol = () => col('window', 'rep.c.window', (r) => r.window, { render: (r) => UI.badge(r.windowCode, r.window, r.windowKind) });
  const ageBucket = (days) => (days <= 7 ? 'D7' : days <= 30 ? 'D30' : days <= 90 ? 'D90' : 'OVER');
  const idleBucket = (days) => (days == null ? 'NEVER' : days <= 30 ? 'D30' : days <= 60 ? 'D60' : days <= 90 ? 'D90' : 'OVER');

  const growthHint = (rev) => (rev.growth == null ? P.t('rep.h.noPrevious') : P.t('rep.h.growth', { pct: (rev.growth > 0 ? '+' : '') + pct(rev.growth) }));
  function operatingExpenses(c) {
    const entity = c.f.legalEntityId;
    return P.sum(P.svc.fin.lines((l) => (l.account.startsWith('641') || l.account.startsWith('642')) && c.since(l.entry.postingDate) && (!entity || l.entry.legalEntityId === entity)), (l) => l.debit - l.credit);
  }
  function executive(c) {
    const may = { fin: P.can('finance.read'), ar: P.canAny(['finance.read', 'finance.read_ar']), inv: P.can('inventory.read'), mfg: P.can('production_order.read'), sup: P.can('supplier.read') };
    const rev = revenueFigures(c), dc = dealerCounts(c), risk = riskFigures(c), con = concentration(c, rev.entries);
    const ar = owed(openInvoices(c)), ap = owed(openDocs('supplierBills')), stock = inventoryFigures(c), prod = productionFigures(c), sup = may.sup ? supplierRows() : [];
    const months = T('exec-months', 'rep.t.revenueByMonth', [cText('month', 'rep.c.month'), cMoney('amount', 'rep.c.revenue')], monthlyRevenue(lastSix(c)));
    const top = T('exec-concentration', 'rep.t.concentration', [cText('name', 'rep.c.dealer'), cMoney('amount', 'rep.c.revenue'), cPct('share', 'rep.c.share'), cPct('cumulative', 'rep.c.cumulative')], con.rows);
    const suppliers = T('exec-suppliers', 'rep.t.suppliers', [cText('name', 'rep.c.supplier'), cCode('status', 'rep.c.status'), cPct('onTime', 'rep.c.onTime'), cPct('rejection', 'rep.c.rejection'), cNum('score', 'rep.c.score', 0)], sup);
    const ops = [
      may.fin ? [P.t('rep.k.payables'), money(ap.total) + ' · ' + P.t('rep.h.overdue', { amount: compact(ap.overdue) })] : null,
      may.fin ? [P.t('rep.k.opex'), money(operatingExpenses(c))] : null,
      may.inv ? [P.t('rep.k.inventoryValue'), money(stock.value)] : null,
      may.mfg ? [P.t('rep.k.output'), P.t('rep.h.batches', { n: num(prod.count), qty: num(prod.output) })] : null,
      may.mfg ? [P.t('rep.k.yield'), pct(prod.yield)] : null,
      may.sup ? [P.t('rep.k.supplierScore'), num(mean(sup.map((s) => s.score)), 0)] : null,
    ].filter(Boolean);
    const base = [
      [P.t('rep.k.totalDealers'), num(dc.total)], [P.t('rep.k.activeDealers'), num(dc.active)], [P.t('rep.k.newDealers'), num(dc.isNew)], [P.t('rep.k.churnedDealers'), num(dc.churned)],
      [P.t('rep.k.retentionRate'), pct(dc.retentionRate)], [P.t('rep.k.highRiskDealers'), num(risk.highRiskCount)], [P.t('rep.k.portfolioRevenue'), money(risk.portfolioRevenue)],
      [P.t('rep.k.highRiskRevenue'), money(risk.highRiskRevenue)], [P.t('rep.k.revenueAtRisk'), money(risk.revenueAtRisk)], [P.t('rep.k.top5'), pct(con.top5)],
    ];
    return { tables: [months, top].concat(may.sup ? [suppliers] : []), body: [
      UI.stats(
        UI.stat(P.t('rep.k.revenue'), compact(rev.total), growthHint(rev)),
        may.fin ? UI.stat(P.t('rep.k.grossMargin'), pct(rev.grossMarginPct), P.t('rep.h.onInvoiced')) : UI.stat(P.t('rep.k.activeDealers'), num(dc.active), P.t('rep.h.ofTotal', { n: num(dc.total) })),
        may.ar ? UI.stat(P.t('rep.k.receivables'), compact(ar.total), P.t('rep.h.overdue', { amount: compact(ar.overdue) }), ar.overdue ? 'warn' : null) : null,
        UI.stat(P.t('rep.k.revenueAtRisk'), compact(risk.revenueAtRisk), P.t('c.estimate'), 'bad')),
      c.f.legalEntityId ? UI.note(P.t('rep.n.entityRevenue')) : null,
      UI.grid(2, UI.section(P.t('rep.s.financeOps'), ops.length ? UI.kv(ops) : UI.empty(P.t('rep.n.noAccess'))), UI.section(P.t('rep.s.dealerBase'), [UI.kv(base), h('p', { class: 'muted' }, P.t('rep.n.threeFigures') + ' ' + P.t('c.estimate') + '.')])),
      UI.grid(2, chart(months, bars(months.rows, 'month', 'amount', compact)), block(top)),
      may.sup ? block(suppliers) : null,
    ] };
  }

  const overdueCommitment = (x) => x.status === 'OVERDUE' || x.dueDate < P.today();
  function peopleRows(c, entries, touches) {
    const team = P.dataScope() === 'all' ? null : new Set(P.teamUserIds());
    const revenue = sumBy(entries, 'userId', 'amount'), invoiced = sumBy(entries.filter((e) => e.source === 'INVOICE'), 'userId', 'amount');
    const dealers = countBy(c.dealers.filter((d) => c.primary[d.id]), (d) => c.primary[d.id]), contacts = countBy(touches, 'performedBy'), visits = countBy(touches.filter((t) => t.type === 'DEALER_VISIT'), 'performedBy');
    const targets = sumBy(P.where('salesTargets', (t) => c.monthSet.has(t.month) && (!team || team.has(t.userId))), 'userId', 'targetAmount');
    const open = P.where('relationshipCommitments', (x) => c.ids.has(x.dealerAccountId) && ['OPEN', 'IN_PROGRESS', 'OVERDUE'].includes(x.status));
    const pending = countBy(open, 'responsibleUserId'), late = countBy(open.filter(overdueCommitment), 'responsibleUserId'), total = P.sum(entries, 'amount');
    const ids = [...new Set([dealers, revenue, targets, pending].flatMap(Object.keys))];
    return ids.map((id) => ({ id, name: person(id), dealers: dealers[id] || 0, revenue: revenue[id] || 0, share: ratio(revenue[id] || 0, total), visits: visits[id] || 0, touchpoints: contacts[id] || 0,
      frequency: ratio(visits[id] || 0, (dealers[id] || 0) * c.months.length), target: targets[id] == null ? null : targets[id], achieved: invoiced[id] || 0, achievement: ratio(invoiced[id] || 0, targets[id]), pending: pending[id] || 0, overdue: late[id] || 0 })).sort((a, b) => b.revenue - a.revenue);
  }
  function fulfilmentRows(c) {
    const delivered = sumBy(P.where('deliveries', (d) => d.status === 'DELIVERED').flatMap((d) => (d.lines || []).map((l) => ({ id: d.salesOrderId, qty: l.qty }))), 'id', 'qty');
    return P.where('salesOrders', (o) => c.ids.has(o.dealerAccountId) && c.since(o.orderDate) && !['DRAFT', 'CANCELLED'].includes(o.status)).map((o) => {
      const ordered = P.sum(o.lines || [], 'qty'), done = Math.min(ordered, delivered[o.id] || 0);
      return { id: o.id, no: o.no, dealer: (c.byId[o.dealerAccountId] || {}).name || '', orderDate: o.orderDate, status: o.status, ordered, delivered: done, rate: ratio(done, ordered) };
    });
  }
  function sales(c) {
    const rev = revenueFigures(c), entries = rev.entries, touches = touchpoints(c).filter((t) => c.since(t.occurredAt)), last = lastTouch(c);
    const people = peopleRows(c, entries, touches), contacted = new Set(touches.map((t) => t.dealerAccountId)), touchCount = countBy(touches, 'dealerAccountId');
    const active = c.dealers.filter((d) => ACTIVE.includes(d.status)), covered = active.filter((d) => contacted.has(d.id));
    const byDealer = revenueBy(c, 'dealerId', entries).map((r) => { const d = c.byId[r.id] || {}; return Object.assign(r, { name: d.name || r.id, code: d.code || '', territory: label('territories', d.territoryId), classification: d.classification, lastContact: last[r.id] || null, touchpoints: touchCount[r.id] || 0 }); });
    const byProduct = revenueBy(c, 'productId', entries).map((r) => Object.assign(r, { name: r.id ? label('products', r.id) : P.t('rep.imported'), qty: r.id ? r.qty : null }));
    const regionOf = (list) => countBy(list, (d) => d.territoryId || '');
    const inRegion = regionOf(c.dealers), activeIn = regionOf(active), coveredIn = regionOf(covered), revenueIn = sumBy(entries, (e) => (c.byId[e.dealerId] || {}).territoryId || '', 'amount');
    const byRegion = Object.keys(inRegion).map((id) => ({ id, name: id ? label('territories', id) : P.t('rep.noTerritory'), dealers: inRegion[id], amount: revenueIn[id] || 0, share: ratio(revenueIn[id] || 0, rev.total), covered: coveredIn[id] || 0, coverage: ratio(coveredIn[id] || 0, activeIn[id] || 0) })).sort((a, b) => b.amount - a.amount);
    const quotes = P.where('quotations', (q) => c.ids.has(q.dealerAccountId) && ['DRAFT', 'SENT'].includes(q.status)).map((q) => ({ id: q.id, no: q.no, dealer: (c.byId[q.dealerAccountId] || {}).name || '', status: q.status, total: q.total || 0, validUntil: q.validUntil, daysLeft: daysTo(q.validUntil) }));
    const orders = fulfilmentRows(c), target = P.sum(people, (p) => p.target || 0), achieved = P.sum(people.filter((p) => p.target), 'achieved');
    const tPeople = T('sales-people', 'rep.t.people', [cText('name', 'rep.c.person'), cNum('dealers', 'rep.c.dealers'), cMoney('revenue', 'rep.c.revenue'), cPct('share', 'rep.c.share'), cNum('visits', 'rep.c.visits'), cNum('touchpoints', 'rep.c.touchpoints'), cNum('frequency', 'rep.c.visitFrequency', 1),
      cMoney('target', 'rep.c.target'), cMoney('achieved', 'rep.c.achieved'), cPct('achievement', 'rep.c.achievement'), cNum('pending', 'rep.c.pending'), cNum('overdue', 'rep.c.overdue')], people, 12);
    const tDealer = T('sales-by-dealer', 'rep.t.byDealer', [cText('name', 'rep.c.dealer'), cText('code', 'rep.c.code'), cText('territory', 'rep.c.territory'), cCode('classification', 'rep.c.classification', 'neutral'), cMoney('amount', 'rep.c.revenue'), cPct('share', 'rep.c.share'), cDate('lastContact', 'rep.c.lastContact'), cNum('touchpoints', 'rep.c.touchpoints')], byDealer);
    const tProduct = T('sales-by-product', 'rep.t.byProduct', [cText('name', 'rep.c.product'), cNum('qty', 'rep.c.qty'), cMoney('amount', 'rep.c.revenue'), cPct('share', 'rep.c.share')], byProduct);
    const tRegion = T('sales-by-region', 'rep.t.byRegion', [cText('name', 'rep.c.territory'), cNum('dealers', 'rep.c.dealers'), cMoney('amount', 'rep.c.revenue'), cPct('share', 'rep.c.share'), cNum('covered', 'rep.c.covered'), cPct('coverage', 'rep.c.coverage')], byRegion);
    const tQuotes = T('sales-quotations', 'rep.t.quotations', [cText('no', 'rep.c.no'), cText('dealer', 'rep.c.dealer'), cCode('status', 'rep.c.status'), cMoney('total', 'rep.c.total'), cDate('validUntil', 'rep.c.validUntil'), cNum('daysLeft', 'rep.c.daysLeft')], quotes);
    const tOrders = T('sales-fulfilment', 'rep.t.fulfilment', [cText('no', 'rep.c.no'), cText('dealer', 'rep.c.dealer'), cDate('orderDate', 'rep.c.orderDate'), cCode('status', 'rep.c.status'), cNum('ordered', 'rep.c.ordered'), cNum('delivered', 'rep.c.delivered'), cPct('rate', 'rep.c.fulfilment')], orders);
    return { tables: [tPeople, tDealer, tProduct, tRegion, tQuotes, tOrders], body: [
      UI.stats(
        UI.stat(P.t('rep.k.revenue'), compact(rev.total), growthHint(rev)),
        UI.stat(P.t('rep.k.target'), pct(ratio(achieved, target)), compact(achieved) + ' / ' + compact(target)),
        UI.stat(P.t('rep.k.coverage'), pct(ratio(covered.length, active.length)), P.t('rep.h.ofTotal', { n: num(active.length) })),
        UI.stat(P.t('rep.k.fulfilment'), pct(ratio(P.sum(orders, 'delivered'), P.sum(orders, 'ordered'))), compact(P.sum(quotes, 'total')) + ' · ' + P.t('rep.t.quotations'))),
      c.f.legalEntityId ? UI.note(P.t('rep.n.entityRevenue')) : null,
      block(tPeople),
      UI.grid(2, chart(tRegion, bars(byRegion, 'name', 'amount', compact)), chart(tProduct, bars(byProduct.slice(0, 8), 'name', 'amount', compact))),
      block(tDealer), block(tRegion), block(tProduct),
      UI.grid(2, block(tQuotes), block(tOrders)),
    ] };
  }

  function networkRows(c) {
    const last = lastTouch(c), revenue = sumBy(revenueEntries(c), 'dealerId', 'amount'), licenses = latestLicenses(c), backup = roleHolders('BACKUP');
    return c.dealers.map((d) => {
      const cov = P.dnm && P.dnm.coverage ? P.dnm.coverage(d.id) : null;
      return { id: d.id, name: d.name, code: d.code, territoryId: d.territoryId || '', territory: d.territoryId ? label('territories', d.territoryId) : P.t('rep.noTerritory'), province: d.province || '', classification: d.classification, status: d.status,
        riskLevel: d.riskLevel || 'LOW', revenue: revenue[d.id] || 0, primary: c.primary[d.id] ? person(c.primary[d.id]) : '', hasPrimary: !!c.primary[d.id], hasBackup: backup.has(d.id), coverage: cov ? cov.ratio : null,
        idle: daysSince(last[d.id]), license: licenseState(licenses[d.id]), lat: d.lat, lng: d.lng, onboardedAt: d.onboardedAt, isNew: c.since(d.onboardedAt), active: ACTIVE.includes(d.status) };
    });
  }
  function territoryRows(rows) {
    const by = P.groupBy(rows, 'territoryId');
    return Object.keys(by).map((id) => { const list = by[id]; return { id, name: list[0].territory, dealers: list.length, active: list.filter((r) => r.active).length, isNew: list.filter((r) => r.isNew).length, revenue: P.sum(list, 'revenue'),
      highRisk: list.filter((r) => HIGH.includes(r.riskLevel)).length, noPrimary: list.filter((r) => r.active && !r.hasPrimary).length, coverage: mean(list.map((r) => r.coverage)) }; }).sort((a, b) => b.dealers - a.dealers);
  }
  const NS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, ...kids) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    for (const kid of kids.flat()) if (kid) el.appendChild(typeof kid === 'string' ? document.createTextNode(kid) : kid);
    return el;
  }
  const LEVEL_FILL = { LOW: 'var(--green)', MEDIUM: 'var(--amber)', HIGH: 'var(--red)', CRITICAL: '#5c0d09' };
  const pointStyle = (level) => 'fill:' + (LEVEL_FILL[level] || LEVEL_FILL.LOW) + ';fill-opacity:.82;stroke:' + (level === 'CRITICAL' ? 'var(--ink)' : 'var(--surface)') + ';stroke-width:' + (level === 'CRITICAL' ? 2.5 : 1.5);
  function mapGroup(list, place, width) {
    const xs = list.map((p) => place(p).x), ys = list.map((p) => place(p).y), pad = 24;
    const left = Math.min(...xs) - pad, top = Math.min(...ys) - pad, bottom = Math.max(...ys) + pad, title = P.t('rep.map.group', { name: list[0].territory, n: list.length });
    return svg('g', { role: 'group', 'aria-label': title },
      svg('rect', { x: left, y: top, width: Math.max(...xs) - left + pad, height: bottom - top, rx: 10, style: 'fill:var(--green-tint);fill-opacity:.45;stroke:var(--line);stroke-dasharray:4 3' }),
      svg('text', { x: Math.max(4, Math.min(left, width - 4 - title.length * 6.8)), y: bottom + 15, style: 'font-size:12px;font-weight:600;fill:var(--ink-soft)' }, title));
  }
  function mapPoint(p, place, radius) {
    const at = place(p), title = P.t('rep.map.point', { name: p.name, territory: p.territory, level: st(p.riskLevel), revenue: money(p.revenue) });
    return svg('a', { href: P.href('dealerAccount', p.id), 'aria-label': title }, svg('circle', { cx: at.x, cy: at.y, r: radius(p), style: pointStyle(p.riskLevel) }, svg('title', null, title)));
  }
  function dealerMap(rows) {
    const points = rows.filter((r) => typeof r.lat === 'number' && typeof r.lng === 'number').sort((a, b) => b.revenue - a.revenue);
    if (!points.length) return UI.empty(P.t('rep.map.none'));
    const W = 560, H = 440, PAD = 52, lats = points.map((p) => p.lat), lngs = points.map((p) => p.lng);
    const minLat = Math.min(...lats), minLng = Math.min(...lngs), spanLat = Math.max(0.2, Math.max(...lats) - minLat), spanLng = Math.max(0.2, Math.max(...lngs) - minLng);
    const scale = Math.min((W - 2 * PAD) / spanLng, (H - 2 * PAD) / spanLat), offX = (W - spanLng * scale) / 2, offY = (H - spanLat * scale) / 2, top = Math.max(1, ...points.map((p) => p.revenue));
    const place = (p) => ({ x: Math.round(offX + (p.lng - minLng) * scale), y: Math.round(H - offY - (p.lat - minLat) * scale) });
    const radius = (p) => Math.round(5 + 12 * Math.sqrt(p.revenue / top));
    const groups = P.groupBy(points, 'territoryId'), alt = P.t('rep.map.alt', { n: points.length, t: Object.keys(groups).length, high: points.filter((p) => HIGH.includes(p.riskLevel)).length });
    const swatch = (level) => h('span', { style: 'display:inline-flex;align-items:center;gap:5px' }, svg('svg', { width: 14, height: 14, viewBox: '0 0 14 14', 'aria-hidden': 'true' }, svg('circle', { cx: 7, cy: 7, r: 5, style: pointStyle(level) })), st(level));
    return stack(
      svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': alt, style: 'width:100%;height:auto;max-height:460px;display:block' }, svg('title', null, alt), Object.keys(groups).map((id) => mapGroup(groups[id], place, W)), points.map((p) => mapPoint(p, place, radius))),
      h('div', { class: 'actions', style: 'font-size:13px;margin-top:8px' }, h('span', { class: 'muted' }, P.t('rep.map.legend') + ':'), Object.keys(LEVEL_FILL).map(swatch)),
      h('p', { class: 'muted', style: 'font-size:13px;margin:6px 0 0' }, P.t('rep.map.size') + (points.length < rows.length ? ' · ' + P.t('rep.map.unplotted', { n: rows.length - points.length }) : '')));
  }
  function network(c) {
    const rows = networkRows(c), active = rows.filter((r) => r.active), terr = territoryRows(rows);
    const classes = ['STRATEGIC', 'KEY', 'STANDARD'].map((code) => ({ id: code, name: st(code), dealers: rows.filter((r) => r.classification === code).length, active: active.filter((r) => r.classification === code).length })).filter((r) => r.dealers);
    const licBy = countBy(active, 'license'), LIC_KIND = { VALID: 'good', EXPIRING: 'warn' };
    const licenses = Object.keys(licBy).map((code) => ({ id: code, name: licenseText(code), dealers: licBy[code], kind: LIC_KIND[code] || 'bad' }));
    const idleBy = countBy(active, (r) => idleBucket(r.idle)), IDLE_KIND = { D30: 'good', D60: 'warn' };
    const idle = ['D30', 'D60', 'D90', 'OVER', 'NEVER'].map((code) => ({ id: code, name: code === 'NEVER' ? P.t('rep.never') : P.t('rep.idle.' + code), dealers: idleBy[code] || 0, kind: IDLE_KIND[code] || 'bad' }));
    const growth = monthsBack(6).map((m) => ({ id: m, month: monthLabel(m), added: rows.filter((r) => month(r.onboardedAt) === m).length, base: rows.filter((r) => r.onboardedAt && month(r.onboardedAt) <= m).length }));
    const needAction = active.filter((r) => r.license !== 'VALID').length, strategicNoBackup = active.filter((r) => r.classification === 'STRATEGIC' && !r.hasBackup).length;
    const tTerr = T('net-territories', 'rep.t.territories', [cText('name', 'rep.c.territory'), cNum('dealers', 'rep.c.dealers'), cNum('active', 'rep.c.active'), cNum('isNew', 'rep.c.new'), cMoney('revenue', 'rep.c.revenue'), cNum('highRisk', 'rep.c.highRisk'), cNum('noPrimary', 'rep.c.noPrimary'), cPct('coverage', 'rep.c.roleCoverage')], terr);
    const tClass = T('net-classification', 'rep.t.classification', [cText('name', 'rep.c.classification'), cNum('dealers', 'rep.c.dealers'), cNum('active', 'rep.c.active')], classes);
    const tLic = T('net-licenses', 'rep.t.licenses', [cText('name', 'rep.c.license'), cNum('dealers', 'rep.c.dealers')], licenses);
    const tIdle = T('net-inactivity', 'rep.t.inactivity', [cText('name', 'rep.c.lastContact'), cNum('dealers', 'rep.c.dealers')], idle);
    const tGrowth = T('net-growth', 'rep.t.growth', [cText('month', 'rep.c.month'), cNum('added', 'rep.c.added'), cNum('base', 'rep.c.base')], growth);
    const tDealers = T('net-dealers', 'rep.t.dealers', [cText('name', 'rep.c.dealer'), cText('territory', 'rep.c.territory'), cText('province', 'rep.c.province'), cCode('classification', 'rep.c.classification', 'neutral'), cCode('status', 'rep.c.status'), cCode('riskLevel', 'rep.c.riskLevel'),
      cMoney('revenue', 'rep.c.revenue'), cText('primary', 'rep.c.primary'), cPct('coverage', 'rep.c.roleCoverage'), cNum('idle', 'rep.c.idle'), col('license', 'rep.c.license', (r) => licenseText(r.license))], rows, 10);
    return { tables: [tTerr, tClass, tLic, tIdle, tGrowth, tDealers], body: [
      UI.stats(
        UI.stat(P.t('rep.k.totalDealers'), num(rows.length), P.t('rep.k.newDealers') + ': ' + num(rows.filter((r) => r.isNew).length)),
        UI.stat(P.t('rep.k.activeDealers'), num(active.length)),
        UI.stat(P.t('rep.k.relationCoverage'), pct(mean(active.map((r) => r.coverage)))),
        UI.stat(P.t('rep.k.licenseAction'), num(needAction), null, needAction ? 'warn' : null)),
      UI.grid(2, UI.section(P.t('rep.s.map'), dealerMap(rows)), stack(chart(tClass, bars(classes, 'name', 'dealers')), chart(tLic, bars(licenses, 'name', 'dealers', null, (r) => r.kind)), chart(tIdle, bars(idle, 'name', 'dealers', null, (r) => r.kind)))),
      block(tTerr),
      UI.grid(2,
        UI.section(P.t('rep.s.coverage'), UI.kv([[P.t('rep.k.relationCoverage'), pct(mean(active.map((r) => r.coverage)))], [P.t('rep.k.noPrimary'), num(active.filter((r) => !r.hasPrimary).length)], [P.t('rep.k.strategicNoBackup'), num(strategicNoBackup)], [P.t('rep.k.singlePerson'), num(active.filter((r) => singlePerson(r.id)).length)]])),
        block(tGrowth, trend(growth.map((g) => g.base), P.t('rep.c.base')))),
      block(tDealers),
    ] };
  }

  function offboardingRows() {
    const team = P.dataScope() === 'all' ? null : new Set(P.teamUserIds());
    const tasks = sumBy(P.where('handoverDealers', (x) => x.status !== 'COMPLETED'), 'handoverCaseId', (x) => (x.checklist || []).filter((item) => !item.done).length);
    return P.where('offboardingCases', (o) => !['COMPLETED', 'CANCELLED'].includes(o.status) && (!team || team.has(o.userId))).map((o) => ({ id: o.id, no: o.no, name: person(o.userId), reason: o.reason, effectiveDate: o.effectiveDate, status: o.status, tasks: tasks[o.handoverCaseId] || 0 }));
  }
  function employeeRisk(c) {
    const rows = riskRows(c), figures = riskFigures(c, rows), people = portfolios(c, rows), backup = roleHolders('BACKUP'), offs = offboardingRows(), post = postDeparture(c);
    const noBackup = rows.filter((r) => c.primary[r.id] && !backup.has(r.id)).map((r) => ({ id: r.id, name: r.dealer.name, classification: r.dealer.classification, primary: person(c.primary[r.id]), riskLevel: r.level, revenue: r.revenue }));
    const high = people.filter((p) => p.dependency === 'HIGH').length, tasks = P.sum(P.where('handoverDealers', (x) => x.status !== 'COMPLETED' && c.ids.has(x.dealerAccountId)), (x) => (x.checklist || []).filter((item) => !item.done).length);
    const tPeople = T('risk-portfolios', 'rep.t.portfolios', [cText('name', 'rep.c.person'), cNum('dealers', 'rep.c.dealers'), cNum('strategic', 'rep.c.strategic'), cMoney('revenue', 'rep.c.portfolio'), cPct('topShare', 'rep.c.topShare'), cNum('noBackup', 'rep.c.noBackup'), cNum('single', 'rep.c.single'),
      cMoney('highRiskRevenue', 'rep.c.highRiskRevenue'), cMoney('revenueAtRisk', 'rep.c.atRisk'), cCode('dependency', 'rep.c.dependency')], people, 12);
    const tBackup = T('risk-no-backup', 'rep.t.noBackup', [cText('name', 'rep.c.dealer'), cCode('classification', 'rep.c.classification', 'neutral'), cText('primary', 'rep.c.primary'), cCode('riskLevel', 'rep.c.riskLevel'), cMoney('revenue', 'rep.c.monthly')], noBackup);
    const tOff = T('risk-offboarding', 'rep.t.offboarding', [cText('no', 'rep.c.no'), cText('name', 'rep.c.person'), col('reason', 'rep.c.reason', (r) => st(r.reason)), cDate('effectiveDate', 'rep.c.effective'), cCode('status', 'rep.c.status'), cNum('tasks', 'rep.c.tasks')], offs);
    const tPost = T('risk-post-departure', 'rep.t.postDeparture', [cText('no', 'rep.c.no'), cText('dealer', 'rep.c.dealer'), cText('departed', 'rep.c.departed'), cText('successor', 'rep.c.successor'), cDate('startedAt', 'rep.c.started'), cMoney('baseline', 'rep.c.baseline'), cMoney('current', 'rep.c.current'), cYes('retained', 'rep.c.retained')], post.rows);
    return { tables: [tPeople, tBackup, tOff, tPost], body: [
      UI.stats(
        UI.stat(P.t('rep.k.highDependency'), num(high), P.t('rep.h.ofTotal', { n: num(people.length) }), high ? 'warn' : null),
        UI.stat(P.t('rep.k.noBackup'), num(noBackup.length), null, noBackup.length ? 'warn' : null),
        UI.stat(P.t('rep.k.highRiskRevenue'), compact(figures.highRiskRevenue), null, 'bad'),
        UI.stat(P.t('rep.k.postDeparture'), pct(post.rate), P.t('rep.h.monitored', { n: num(post.rows.length) }))),
      UI.grid(2,
        UI.section(P.t('rep.s.riskFigures'), [UI.kv([[P.t('rep.k.portfolioRevenue'), money(figures.portfolioRevenue)], [P.t('rep.k.highRiskRevenue'), money(figures.highRiskRevenue)], [P.t('rep.k.revenueAtRisk'), money(figures.revenueAtRisk)]]), h('p', { class: 'muted' }, P.t('rep.n.threeFigures') + ' ' + P.t('c.estimate') + '.')]),
        UI.section(P.t('rep.s.continuity'), UI.kv([[P.t('rep.k.openOffboarding'), num(offs.length)], [P.t('rep.k.handoverTasks'), num(tasks)], [P.t('rep.k.postDeparture'), pct(post.rate)]]))),
      block(tPeople), block(tBackup),
      UI.grid(2, block(tOff), block(tPost)),
    ] };
  }

  const hoursBetween = (a, b) => (new Date(b) - new Date(a)) / 36e5;
  function caseRows(c) {
    const by = P.groupBy(P.where('serviceCases', (s) => c.ids.has(s.dealerAccountId) && (c.since(s.createdAt) || !s.resolvedAt)), 'category');
    return Object.keys(by).map((category) => { const list = by[category], done = list.filter((s) => s.resolvedAt); return { id: category, category, cases: list.length, open: list.length - done.length, resolved: done.length, hours: mean(done.map((s) => hoursBetween(s.createdAt, s.resolvedAt))), sla: ratio(done.filter((s) => s.slaMet).length, done.length) }; });
  }
  function campaignRows(c) {
    const by = P.groupBy(P.where('campaignTargets', (t) => c.ids.has(t.dealerAccountId)), 'campaignId');
    return P.all('campaigns').map((cp) => { const list = by[cp.id] || [], count = (codes) => list.filter((t) => codes.includes(t.status)).length, reached = count(['SENT', 'PARTICIPATING', 'DECLINED']);
      return { id: cp.id, name: P.L(cp.name), type: cp.type, status: cp.status, targeted: list.length, reached, participating: count(['PARTICIPATING']), declined: count(['DECLINED']), participation: ratio(count(['PARTICIPATING']), reached) }; });
  }
  function retention(c) {
    const dc = dealerCounts(c), latest = latestBy(P.where('dealerRiskAssessments', (a) => c.ids.has(a.dealerAccountId) && a.health), 'dealerAccountId', 'assessedAt'), assessed = Object.keys(latest).map((id) => latest[id]);
    const healthBy = countBy(assessed, (a) => a.health.status), health = ['HEALTHY', 'WATCH', 'AT_RISK', 'CRITICAL'].map((code) => ({ id: code, name: st(code), dealers: healthBy[code] || 0, kind: LEVEL_KIND[code] }));
    const history = P.groupBy(P.where('dealerRiskAssessments', (a) => c.ids.has(a.dealerAccountId) && a.health), (a) => month(a.assessedAt));
    const trendRows = monthsBack(6).filter((m) => history[m]).map((m) => ({ id: m, month: monthLabel(m), score: Math.round(mean(history[m].map((a) => a.health.score))), assessments: history[m].length }));
    const openCases = new Set(P.where('retentionCases', (r) => !['CLOSED', 'RETAINED'].includes(r.status)).map((r) => r.dealerAccountId));
    const atRisk = c.dealers.filter((d) => !NOT_ONBOARDED.includes(d.status) && (HIGH.includes(d.riskLevel) || (latest[d.id] && ['AT_RISK', 'CRITICAL'].includes(latest[d.id].health.status)))).map((d) => { const a = latest[d.id];
      return { id: d.id, name: d.name, health: a ? a.health.score : null, healthStatus: a ? a.health.status : null, riskLevel: d.riskLevel || 'LOW', change: P.svc.risk && P.svc.risk.revenueTrend ? P.svc.risk.revenueTrend(d.id).change : null, hasCase: openCases.has(d.id) }; });
    const cases = P.where('retentionCases', (r) => c.ids.has(r.dealerAccountId)).map((r) => ({ id: r.id, no: r.no, dealer: (c.byId[r.dealerAccountId] || {}).name || '', trigger: r.trigger, status: r.status, outcome: r.outcome || null, opened: r.createdAt, days: daysSince(r.createdAt) }));
    const decided = cases.filter((r) => r.outcome), recovery = ratio(decided.filter((r) => r.outcome === 'RETAINED').length, decided.length);
    const campaigns = campaignRows(c), complaints = caseRows(c), resolved = P.where('serviceCases', (s) => c.ids.has(s.dealerAccountId) && s.resolvedAt && c.since(s.resolvedAt));
    const answers = P.where('surveyResponses', (r) => c.ids.has(r.dealerAccountId) && c.since(r.sentAt)), answered = answers.filter((r) => r.status === 'ANSWERED');
    const active = c.dealers.filter((d) => ACTIVE.includes(d.status)).length, accounts = P.where('loyaltyAccounts', (a) => c.ids.has(a.dealerAccountId)).length;
    const points = P.where('loyaltyTransactions', (t) => c.ids.has(t.dealerAccountId) && c.since(t.occurredAt)), hours = mean(resolved.map((s) => hoursBetween(s.createdAt, s.resolvedAt)));
    const tHealth = T('ret-health', 'rep.t.health', [cText('name', 'rep.c.healthStatus'), cNum('dealers', 'rep.c.dealers')], health);
    const tTrend = T('ret-health-trend', 'rep.t.healthTrend', [cText('month', 'rep.c.month'), cNum('score', 'rep.c.health', 0), cNum('assessments', 'rep.c.assessments')], trendRows);
    const tRisk = T('ret-at-risk', 'rep.t.atRisk', [cText('name', 'rep.c.dealer'), cNum('health', 'rep.c.health', 0), cCode('healthStatus', 'rep.c.healthStatus'), cCode('riskLevel', 'rep.c.riskLevel'), cPct('change', 'rep.c.change'), cYes('hasCase', 'rep.t.retentionCases')], atRisk);
    const tCamp = T('ret-campaigns', 'rep.t.campaigns', [cText('name', 'rep.c.campaign'), col('type', 'rep.c.type', (r) => st(r.type)), cCode('status', 'rep.c.status'), cNum('targeted', 'rep.c.targeted'), cNum('reached', 'rep.c.reached'), cNum('participating', 'rep.c.participating'), cNum('declined', 'rep.c.declined'), cPct('participation', 'rep.c.participation')], campaigns);
    const tCases = T('ret-cases', 'rep.t.retentionCases', [cText('no', 'rep.c.no'), cText('dealer', 'rep.c.dealer'), col('trigger', 'rep.c.trigger', (r) => st(r.trigger)), cCode('status', 'rep.c.status'), cCode('outcome', 'rep.c.outcome'), cDate('opened', 'rep.c.opened'), cNum('days', 'rep.c.daysOpen')], cases);
    const tComplaints = T('ret-complaints', 'rep.t.complaints', [col('category', 'rep.c.category', (r) => st(r.category)), cNum('cases', 'rep.c.cases'), cNum('open', 'rep.c.open'), cNum('hours', 'rep.c.hours', 1), cPct('sla', 'rep.c.sla')], complaints);
    return { tables: [tHealth, tTrend, tRisk, tCamp, tCases, tComplaints], body: [
      UI.stats(
        UI.stat(P.t('rep.k.retentionRate'), pct(dc.retentionRate), P.t('rep.h.ofTotal', { n: num(dc.base) })),
        UI.stat(P.t('rep.k.churnRate'), pct(dc.churnRate), P.t('rep.k.reactivationRate') + ': ' + pct(dc.reactivationRate), dc.churned ? 'warn' : null),
        UI.stat(P.t('rep.k.atRisk'), num(atRisk.length), null, atRisk.length ? 'bad' : null),
        UI.stat(P.t('rep.k.recovery'), pct(recovery), P.t('rep.h.cases', { n: num(decided.length) }))),
      UI.grid(2, chart(tHealth, bars(health, 'name', 'dealers', null, (r) => r.kind)), block(tTrend, trend(trendRows.map((r) => r.score), P.t('rep.c.health')))),
      UI.section(P.t('rep.s.engagement'), UI.kv([
        [P.t('rep.k.satisfaction'), answered.length ? num(mean(answered.map((r) => r.score)), 0) + ' / 100' : '—'], [P.t('rep.k.responseRate'), pct(ratio(answered.length, answers.length))],
        [P.t('rep.k.loyalty'), pct(ratio(accounts, active))], [P.t('rep.k.pointsEarned'), P.t('rep.h.points', { n: num(P.sum(points.filter((t) => t.type === 'EARN'), 'points')) })],
        [P.t('rep.k.pointsRedeemed'), P.t('rep.h.points', { n: num(Math.abs(P.sum(points.filter((t) => t.type === 'REDEEM'), 'points'))) })], [P.t('rep.k.resolution'), hours == null ? '—' : P.t('rep.h.hours', { n: num(hours, 1) })],
        [P.t('rep.k.slaMet'), pct(ratio(resolved.filter((s) => s.slaMet).length, resolved.length))], [P.t('rep.k.openCases'), num(P.sum(complaints, 'open'))]])),
      block(tRisk), block(tCamp),
      UI.grid(2, block(tCases), block(tComplaints)),
    ] };
  }

  function consumptionRows(batches) {
    const by = P.groupBy(batches.flatMap((b) => b.consumptions || []), 'productId');
    return Object.keys(by).map((id) => { const planned = P.sum(by[id], 'plannedQty'), actual = P.sum(by[id], 'qty'); return { id, name: label('products', id), planned, actual, variance: actual - planned, variancePct: ratio(actual - planned, planned) }; });
  }
  function manufacturing(c) {
    const prod = productionFigures(c);
    const orders = P.where('productionOrders', (o) => c.since(o.plannedStart) || c.since(o.completedAt)).map((o) => ({ id: o.id, no: o.no, product: label('products', o.productId), plannedStart: o.plannedStart, planned: o.plannedQty || 0, actual: o.outputQty == null ? null : o.outputQty,
      attainment: o.outputQty == null ? null : ratio(o.outputQty, o.plannedQty), yieldPct: o.yieldPct == null ? null : o.yieldPct / 100, status: o.status }));
    const done = orders.filter((o) => o.actual != null);
    const batches = prod.batches.map((b) => ({ id: b.id, batchNo: b.batchNo, product: label('products', b.productId), mfgDate: b.mfgDate, qty: b.qty || 0, uom: b.uom || '', theoretical: b.theoreticalQty == null ? null : b.theoreticalQty, yieldPct: batchYield(b), leadTime: releaseDays(b), status: b.status }));
    const used = consumptionRows(prod.batches), shifts = P.where('shiftRecords', (s) => c.since(s.date)), stopped = shifts.filter((s) => s.downtimeMinutes > 0), minutes = P.sum(stopped, 'downtimeMinutes');
    const downBy = P.groupBy(stopped, (s) => s.downtimeReason || 'OTHER');
    const down = Object.keys(downBy).map((code) => ({ id: code, name: st(code), events: downBy[code].length, minutes: P.sum(downBy[code], 'downtimeMinutes'), share: ratio(P.sum(downBy[code], 'downtimeMinutes'), minutes) })).sort((a, b) => b.minutes - a.minutes);
    const statusBy = countBy(P.all('productionBatches'), 'status'), statuses = Object.keys(statusBy).map((code) => ({ id: code, name: st(code), count: statusBy[code], kind: UI.kind(code) === 'neutral' ? null : UI.kind(code) }));
    const tPlan = T('mfg-plan', 'rep.t.plan', [cText('no', 'rep.c.no'), cText('product', 'rep.c.product'), cDate('plannedStart', 'rep.c.plannedStart'), cNum('planned', 'rep.c.planned'), cNum('actual', 'rep.c.actual'), cPct('attainment', 'rep.c.attainment'), cPct('yieldPct', 'rep.c.yield'), cCode('status', 'rep.c.status')], orders);
    const tBatches = T('mfg-batches', 'rep.t.batches', [cText('batchNo', 'rep.c.batch'), cText('product', 'rep.c.product'), cDate('mfgDate', 'rep.c.mfgDate'), cNum('qty', 'rep.c.qty'), cText('uom', 'rep.c.uom'), cNum('theoretical', 'rep.c.theoretical'), cPct('yieldPct', 'rep.c.yield'), cNum('leadTime', 'rep.c.leadTime'), cCode('status', 'rep.c.status')], batches);
    const tUsed = T('mfg-consumption', 'rep.t.consumption', [cText('name', 'rep.c.material'), cNum('planned', 'rep.c.planned'), cNum('actual', 'rep.c.actual'), cNum('variance', 'rep.c.variance'), cPct('variancePct', 'rep.c.variancePct')], used);
    const tDown = T('mfg-downtime', 'rep.t.downtime', [cText('name', 'rep.c.reason'), cNum('events', 'rep.c.events'), cNum('minutes', 'rep.c.minutes'), cPct('share', 'rep.c.share')], down);
    const tStatus = T('mfg-batch-status', 'rep.t.batchStatus', [cText('name', 'rep.c.status'), cNum('count', 'rep.c.count')], statuses);
    return { tables: [tPlan, tBatches, tUsed, tDown, tStatus], body: [
      UI.stats(
        UI.stat(P.t('rep.k.batches'), num(prod.count), P.t('rep.h.units', { qty: num(prod.output) })),
        UI.stat(P.t('rep.k.attainment'), pct(ratio(P.sum(done, 'actual'), P.sum(done, 'planned'))), P.t('rep.h.orders', { n: num(orders.length) })),
        UI.stat(P.t('rep.k.yield'), pct(prod.yield)),
        UI.stat(P.t('rep.k.downtime'), P.t('rep.h.minutes', { n: num(minutes) }), P.t('rep.h.shifts', { n: num(shifts.length) }), minutes ? 'warn' : null)),
      block(tPlan), block(tBatches),
      UI.grid(2, block(tUsed), stack(chart(tDown, bars(down, 'name', 'minutes', null, () => 'warn')), chart(tStatus, bars(statuses, 'name', 'count', null, (r) => r.kind)))),
    ] };
  }

  const openedAt = (r) => r.reportedAt || r.createdAt;
  const openItem = (kind, r) => ({ id: r.id, kind, no: r.no, title: P.L(r.title), severity: r.severity || null, category: r.category || r.type || null, status: r.status, owner: person(r.ownerUserId), age: daysSince(openedAt(r)) || 0, dueDate: r.dueDate, overdue: !!r.dueDate && r.dueDate < P.today() });
  function complaintRows(c) {
    const by = P.groupBy(P.where('serviceCases', (s) => ['PRODUCT_QUALITY', 'ADVERSE_EVENT'].includes(s.category) && c.ids.has(s.dealerAccountId) && c.since(s.createdAt)), (s) => (s.productId || '') + '|' + (s.lotId || ''));
    return Object.keys(by).map((id) => { const list = by[id], first = list[0]; return { id, product: label('products', first.productId), lot: (P.get('inventoryLots', first.lotId) || {}).lotNo || '', complaints: list.length, open: list.filter((s) => !['RESOLVED', 'CLOSED'].includes(s.status)).length, adverse: list.filter((s) => s.category === 'ADVERSE_EVENT').length }; });
  }
  function quality(c) {
    const finished = P.where('qualityInspections', (i) => ['PASSED', 'FAILED'].includes(i.status) && c.since(i.completedAt || i.createdAt)), failed = finished.filter((i) => i.status === 'FAILED');
    const oosIds = new Set(P.all('oosInvestigations').map((o) => o.inspectionId)), oos = finished.filter((i) => i.oosId || oosIds.has(i.id)).length, typeBy = P.groupBy(finished, 'type');
    const types = Object.keys(typeBy).map((code) => { const bad = typeBy[code].filter((i) => i.status === 'FAILED').length; return { id: code, name: st(code), completed: typeBy[code].length, failed: bad, rejection: ratio(bad, typeBy[code].length) }; });
    const devs = P.where('deviations', (d) => d.status !== 'CLOSED').map((d) => openItem('deviation', d)), capas = P.where('capas', (x) => x.status !== 'CLOSED').map((x) => openItem('capa', x));
    const ageBy = (list) => countBy(list, (r) => ageBucket(r.age)), devAge = ageBy(devs), capaAge = ageBy(capas);
    const ages = ['D7', 'D30', 'D90', 'OVER'].map((code) => ({ id: code, name: P.t('rep.age.' + code), deviations: devAge[code] || 0, capas: capaAge[code] || 0, total: (devAge[code] || 0) + (capaAge[code] || 0), kind: code === 'D7' ? 'good' : code === 'D30' ? 'warn' : 'bad' }));
    const lead = mean(P.where('productionBatches', (b) => b.releasedAt && c.since(b.releasedAt)).map(releaseDays)), complaints = complaintRows(c), suppliers = supplierRows(), late = devs.concat(capas).filter((r) => r.overdue).length;
    const itemCols = [cText('no', 'rep.c.no'), cText('title', 'rep.c.title'), col('category', 'rep.c.category', (r) => st(r.category)), cCode('status', 'rep.c.status'), cText('owner', 'rep.c.owner'), cNum('age', 'rep.c.age'), cDate('dueDate', 'rep.c.dueDate'), cYes('overdue', 'rep.c.overdue')];
    const tTypes = T('q-inspections', 'rep.t.inspections', [cText('name', 'rep.c.type'), cNum('completed', 'rep.c.completed'), cNum('failed', 'rep.c.failed'), cPct('rejection', 'rep.c.rejection')], types);
    const tDev = T('q-deviations', 'rep.t.deviations', [cCode('severity', 'rep.c.severity')].concat(itemCols), devs);
    const tCapa = T('q-capa', 'rep.t.capas', itemCols, capas);
    const tAge = T('q-age', 'rep.t.age', [cText('name', 'rep.c.age'), cNum('deviations', 'rep.k.openDeviations'), cNum('capas', 'rep.k.openCapa')], ages);
    const tComplaints = T('q-complaints', 'rep.t.qualityComplaints', [cText('product', 'rep.c.product'), cText('lot', 'rep.c.lot'), cNum('complaints', 'rep.c.complaints'), cNum('open', 'rep.c.open'), cNum('adverse', 'rep.c.adverse')], complaints);
    const tSup = T('q-suppliers', 'rep.t.supplierQuality', [cText('name', 'rep.c.supplier'), col('category', 'rep.c.category', (r) => st(r.category)), cCode('status', 'rep.c.status'), cDate('validTo', 'rep.c.qualifiedTo'), cNum('lots', 'rep.c.lots'), cNum('rejected', 'rep.c.rejected'), cPct('rejection', 'rep.c.rejection')], suppliers);
    return { tables: [tTypes, tDev, tCapa, tAge, tComplaints, tSup], body: [
      UI.stats(
        UI.stat(P.t('rep.k.rejection'), pct(ratio(failed.length, finished.length)), P.t('rep.h.inspections', { n: num(finished.length) }), failed.length ? 'warn' : null),
        UI.stat(P.t('rep.k.oos'), pct(ratio(oos, finished.length))),
        UI.stat(P.t('rep.k.openDeviations'), num(devs.length), P.t('rep.k.openCapa') + ': ' + num(capas.length) + ' · ' + P.t('rep.h.overdueCount', { n: num(late) }), late ? 'bad' : null),
        UI.stat(P.t('rep.k.releaseLead'), lead == null ? '—' : P.t('rep.h.daysAvg', { n: num(lead, 1) }))),
      UI.grid(2, chart(tAge, bars(ages, 'name', 'total', null, (r) => r.kind)), block(tTypes)),
      block(tDev), block(tCapa),
      UI.grid(2, block(tComplaints), block(tSup)),
    ] };
  }

  const OUTBOUND = ['SHIPMENT', 'ISSUE_PRODUCTION', 'TRANSFER_OUT'];
  const issuedLines = (t) => (t.lines || []).filter((l) => l.qty < 0).map((l) => ({ productId: l.productId, at: day(t.occurredAt) }));
  const shippedLines = (d) => (d.lines || []).map((l) => ({ productId: l.productId, at: day(d.shippedAt) }));
  function lastOutbound() {
    const moves = P.where('stockTransactions', (t) => OUTBOUND.includes(t.type)).flatMap(issuedLines).concat(P.where('deliveries', (d) => d.shippedAt).flatMap(shippedLines));
    return moves.reduce((m, x) => { if (!m[x.productId] || m[x.productId] < x.at) m[x.productId] = x.at; return m; }, {});
  }
  function slowRows(lots) {
    const last = lastOutbound(), by = P.groupBy(lots.filter((l) => l.qty > 0), 'productId');
    return Object.keys(by).map((id) => { const first = by[id].map((l) => l.mfgDate).filter(Boolean).sort()[0]; return { id, name: label('products', id), onHand: P.sum(by[id], 'qty'), value: P.sum(by[id], lotValue), lastOut: last[id] || null, idle: daysSince(last[id] || first) }; })
      .filter((r) => r.idle != null && r.idle >= 90).sort((a, b) => b.value - a.value);
  }
  function inventory(c) {
    const stock = inventoryFigures(c), slow = slowRows(stock.lots);
    const expiring = stock.lots.filter((l) => l.qty > 0 && l.expiryDate && daysTo(l.expiryDate) <= 90).map((l) => withWindow({ id: l.id, lotNo: l.lotNo, product: label('products', l.productId), warehouse: label('warehouses', l.warehouseId), expiryDate: l.expiryDate, qty: l.qty, uom: l.uom || '', status: l.status, value: lotValue(l) }, l.expiryDate, [30, 60, 90])).sort((a, b) => a.daysLeft - b.daysLeft);
    const windows = windowBars(expiring, [30, 60, 90], 'value'), whBy = P.groupBy(stock.lots, 'warehouseId');
    const warehouses = Object.keys(whBy).map((id) => ({ id, name: label('warehouses', id), lots: whBy[id].length, value: P.sum(whBy[id], lotValue), share: ratio(P.sum(whBy[id], lotValue), stock.value) })).sort((a, b) => b.value - a.value);
    const tStock = T('inv-stock', 'rep.t.stock', [cText('product', 'rep.c.product'), cText('code', 'rep.c.code'), cText('warehouse', 'rep.c.warehouse'), cText('uom', 'rep.c.uom'), cNum('onHand', 'rep.c.onHand'), cNum('available', 'rep.c.available'), cNum('reserved', 'rep.c.reserved'), cNum('quarantined', 'rep.c.quarantined'), cNum('blocked', 'rep.c.blocked'), cMoney('value', 'rep.c.value')], stock.rows, 12);
    const tExp = T('inv-expiring', 'rep.t.expiring', [cText('lotNo', 'rep.c.lot'), cText('product', 'rep.c.product'), cText('warehouse', 'rep.c.warehouse'), cDate('expiryDate', 'rep.c.expiry'), cNum('daysLeft', 'rep.c.daysLeft'), windowCol(), cCode('status', 'rep.c.status'), cNum('qty', 'rep.c.qty'), cMoney('value', 'rep.c.value')], expiring);
    const tWin = T('inv-expiry-windows', 'rep.t.expiryWindows', [cText('window', 'rep.c.window'), cNum('count', 'rep.c.lotCount'), cMoney('value', 'rep.c.value')], windows);
    const tSlow = T('inv-slow', 'rep.t.slow', [cText('name', 'rep.c.product'), cNum('onHand', 'rep.c.onHand'), cMoney('value', 'rep.c.value'), cDate('lastOut', 'rep.c.lastOut'), cNum('idle', 'rep.c.idleDays')], slow);
    const tValue = T('inv-valuation', 'rep.t.valuation', [cText('name', 'rep.c.warehouse'), cNum('lots', 'rep.c.lotCount'), cMoney('value', 'rep.c.value'), cPct('share', 'rep.c.share')], warehouses);
    return { tables: [tStock, tExp, tWin, tSlow, tValue], body: [
      UI.stats(
        UI.stat(P.t('rep.k.inventoryValue'), compact(stock.value), P.t('rep.h.lots', { n: num(stock.lots.length) })),
        UI.stat(P.t('rep.k.quarantined'), compact(stock.quarantinedValue), null, stock.quarantinedValue ? 'warn' : null),
        UI.stat(P.t('rep.k.expiring'), compact(P.sum(expiring, 'value')), P.t('rep.h.lots', { n: num(expiring.length) }), expiring.length ? 'bad' : null),
        UI.stat(P.t('rep.k.slow'), num(slow.length), P.t('rep.h.products'), slow.length ? 'warn' : null)),
      block(tStock),
      UI.grid(2, chart(tValue, bars(warehouses, 'name', 'value', compact)), chart(tWin, bars(windows, 'window', 'value', compact, (r) => r.kind))),
      block(tExp), block(tSlow),
    ] };
  }

  function controlledRows() {
    const restricted = new Set(P.where('products', (p) => p.restricted).map((p) => p.id)), last = P.all('controlledReconciliations').slice().sort((a, b) => P.collate(b.date, a.date))[0];
    return P.where('inventoryLots', (l) => restricted.has(l.productId)).map((l) => ({ id: l.id, product: label('products', l.productId), lotNo: l.lotNo, warehouse: label('warehouses', l.warehouseId), status: l.status, qty: l.qty, uom: l.uom || '', reconciled: last ? last.date : null, result: last ? last.status : null }));
  }
  function regulatory(c) {
    const REG = [30, 90, 180], seeControlled = P.can('inventory.controlled'), licenses = latestLicenses(c);
    const regs = P.all('productRegistrations').map((r) => withWindow({ id: r.id, regNo: r.registrationNo, product: label('products', r.productId), validTo: r.validTo, status: r.status }, r.validTo, REG)).sort((a, b) => (a.daysLeft || 0) - (b.daysLeft || 0));
    const lics = c.dealers.filter((d) => !NOT_ONBOARDED.includes(d.status) || licenses[d.id]).map((d) => { const l = licenses[d.id] || {}; return withWindow({ id: d.id, dealer: d.name, licenseNo: l.licenseNo || '', validTo: l.validTo || null, state: licenseState(licenses[d.id]) }, l.validTo, REG); }).sort((a, b) => (a.daysLeft == null ? -1e6 : a.daysLeft) - (b.daysLeft == null ? -1e6 : b.daysLeft));
    const equipment = P.where('equipment', (e) => e.status !== 'RETIRED').map((e) => withWindow({ id: e.id, code: e.code, name: P.L(e.name), calibrationDueDate: e.calibrationDueDate, state: P.svc.equip && P.svc.equip.calState ? P.svc.equip.calState(e) : null }, e.calibrationDueDate, [30, 90])).sort((a, b) => (a.daysLeft || 0) - (b.daysLeft || 0));
    const recalls = P.all('recalls').map((r) => ({ id: r.id, no: r.no, title: r.title || '', classification: r.classification, mock: !!r.mock, status: r.status, lots: (r.lotIds || []).length, dealers: (r.dealerIds || []).length, shipped: P.sum(r.dealers || [], 'shippedQty'), returned: P.sum(r.dealers || [], 'returnedQty'), startedAt: r.startedAt || r.createdAt }));
    const controlled = seeControlled ? controlledRows() : [], regWin = windowBars(regs, REG), licWin = windowBars(lics, REG);
    const soon = (list, limit) => list.filter((r) => r.daysLeft != null && r.daysLeft <= limit).length, licAction = lics.filter((r) => r.state !== 'VALID').length, calDue = soon(equipment, 30), openRecalls = recalls.filter((r) => r.status !== 'CLOSED').length;
    const tRegs = T('reg-registrations', 'rep.t.registrations', [cText('regNo', 'rep.c.regNo'), cText('product', 'rep.c.product'), cDate('validTo', 'rep.c.validTo'), cNum('daysLeft', 'rep.c.daysLeft'), windowCol(), cCode('status', 'rep.c.status')], regs);
    const tLics = T('reg-licenses', 'rep.t.dealerLicenses', [cText('dealer', 'rep.c.dealer'), cText('licenseNo', 'rep.c.licenseNo'), cDate('validTo', 'rep.c.validTo'), cNum('daysLeft', 'rep.c.daysLeft'), windowCol(), col('state', 'rep.c.status', (r) => licenseText(r.state))], lics);
    const tRegWin = T('reg-registration-windows', 'rep.t.regWindows', [cText('window', 'rep.c.window'), cNum('count', 'rep.c.count')], regWin);
    const tLicWin = T('reg-license-windows', 'rep.t.licWindows', [cText('window', 'rep.c.window'), cNum('count', 'rep.c.count')], licWin);
    const tCal = T('reg-calibration', 'rep.t.calibration', [cText('code', 'rep.c.code'), cText('name', 'rep.c.equipment'), cDate('calibrationDueDate', 'rep.c.calibrationDue'), cNum('daysLeft', 'rep.c.daysLeft'), windowCol(), cCode('state', 'rep.c.calState')], equipment);
    const tCtl = T('reg-controlled', 'rep.t.controlled', [cText('product', 'rep.c.product'), cText('lotNo', 'rep.c.lot'), cText('warehouse', 'rep.c.warehouse'), cCode('status', 'rep.c.status'), cNum('qty', 'rep.c.bookQty'), cText('uom', 'rep.c.uom'), cDate('reconciled', 'rep.c.lastReconciled'), cCode('result', 'rep.c.outcome')], controlled);
    const tRecalls = T('reg-recalls', 'rep.t.recalls', [cText('no', 'rep.c.no'), cText('title', 'rep.c.title'), cCode('classification', 'rep.c.recallClass', 'neutral'), cYes('mock', 'rep.c.mock'), cCode('status', 'rep.c.status'), cNum('lots', 'rep.c.lotCount'), cNum('dealers', 'rep.c.notified'), cNum('shipped', 'rep.c.shipped'), cNum('returned', 'rep.c.returned'), cDate('startedAt', 'rep.c.started')], recalls);
    return { tables: [tRegs, tLics, tRegWin, tLicWin, tCal, tRecalls].concat(seeControlled ? [tCtl] : []), body: [
      UI.stats(
        UI.stat(P.t('rep.k.regAction'), num(soon(regs, 90)), P.t('rep.h.ofTotal', { n: num(regs.length) }), soon(regs, 90) ? 'bad' : null),
        UI.stat(P.t('rep.k.licenseAction'), num(licAction), P.t('rep.h.ofTotal', { n: num(lics.length) }), licAction ? 'warn' : null),
        UI.stat(P.t('rep.k.calibration'), num(calDue), P.t('rep.h.ofTotal', { n: num(equipment.length) }), calDue ? 'warn' : null),
        UI.stat(P.t('rep.k.openRecalls'), num(openRecalls), P.t('rep.h.mock'), openRecalls ? 'bad' : null)),
      UI.grid(2, chart(tRegWin, bars(regWin, 'window', 'count', null, (r) => r.kind)), chart(tLicWin, bars(licWin, 'window', 'count', null, (r) => r.kind))),
      block(tRegs), block(tLics), block(tCal),
      seeControlled ? block(tCtl) : UI.section(P.t('rep.s.controlled'), UI.note(P.t('rep.n.controlled'), 'warn')),
      block(tRecalls),
    ] };
  }

  const TYPES = ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'];
  function financial(c) {
    const entity = c.f.legalEntityId, trial = helper('trialBalance'), income = helper('incomeStatement'), vatFn = helper('vatSummary');
    const periods = P.where('accountingPeriods', (p) => !entity || p.legalEntityId === entity).sort((a, b) => P.collate(a.startDate, b.startDate)), inRange = periods.filter((p) => p.endDate >= c.from && p.startDate <= P.today()), ids = new Set(inRange.map((p) => p.id));
    const tb = trial ? trial() : { rows: [], debit: 0, credit: 0, balanced: true, period: null }, byType = P.groupBy(tb.rows, (r) => r.account.type);
    const summary = TYPES.filter((code) => byType[code]).map((code) => ({ id: code, name: st(code), accounts: byType[code].filter((r) => r.closing).length, debit: P.sum(byType[code], 'closingDebit'), credit: P.sum(byType[code], 'closingCredit') }));
    const results = income ? inRange.map((p) => { const s = income(p.id); return { id: p.id, period: p.code, revenue: s.revenue, cogs: s.cogs, gross: s.gross, expenses: s.expenses, profit: s.profit }; }) : [];
    const vat = vatFn ? vatFn().filter((v) => v.per && ids.has(v.per.id)).map((v) => ({ id: v.per.id, period: v.per.code, output: v.output, input: v.input, payable: v.payable })) : [];
    const journals = countBy(P.all('journalEntries'), 'periodId'), ar = receivableAging(c), ap = payableAging();
    const closing = periods.map((p) => ({ id: p.id, period: p.code, startDate: p.startDate, endDate: p.endDate, entity: label('legalEntities', p.legalEntityId), status: p.status, journals: journals[p.id] || 0 }));
    const tTb = T('fin-trial-balance', 'rep.t.trialBalance', [cText('name', 'rep.c.accountType'), cNum('accounts', 'rep.c.accounts'), cMoney('debit', 'rep.c.debit'), cMoney('credit', 'rep.c.credit')], summary);
    const tIs = T('fin-income', 'rep.t.income', [cText('period', 'rep.c.period'), cMoney('revenue', 'rep.c.revenue'), cMoney('cogs', 'rep.c.cogs'), cMoney('gross', 'rep.c.gross'), cMoney('expenses', 'rep.c.expenses'), cMoney('profit', 'rep.c.profit')], results);
    const tAr = T('fin-ar-aging', 'rep.t.arAging', agingCols('rep.c.dealer'), ar), tAp = T('fin-ap-aging', 'rep.t.apAging', agingCols('rep.c.supplier'), ap);
    const tVat = T('fin-vat', 'rep.t.vat', [cText('period', 'rep.c.period'), cMoney('output', 'rep.c.vatOutput'), cMoney('input', 'rep.c.vatInput'), cMoney('payable', 'rep.c.vatPayable')], vat);
    const tClose = T('fin-closing', 'rep.t.closing', [cText('period', 'rep.c.period'), cDate('startDate', 'rep.c.startDate'), cDate('endDate', 'rep.c.endDate'), cText('entity', 'rep.c.entity'), cCode('status', 'rep.c.status', null), cNum('journals', 'rep.c.journals')], closing);
    const open = closing.filter((p) => p.status !== 'CLOSED').length, balance = { period: tb.period ? tb.period.code : '', debit: money(tb.debit), credit: money(tb.credit) }, profit = P.sum(results, 'profit');
    return { tables: [tTb, tIs, tAr, tAp, tVat, tClose], body: [
      UI.stats(
        UI.stat(P.t('rep.k.revenue'), compact(P.sum(results, 'revenue')), P.t('rep.c.gross') + ': ' + compact(P.sum(results, 'gross'))),
        UI.stat(P.t('rep.k.profit'), compact(profit), null, profit < 0 ? 'bad' : null),
        UI.stat(P.t('rep.k.receivables'), compact(P.sum(ar, 'total')), P.t('rep.h.overdue', { amount: compact(P.sum(ar, 'total') - P.sum(ar, 'B0')) })),
        UI.stat(P.t('rep.k.payables'), compact(P.sum(ap, 'total')), P.t('rep.k.openPeriods') + ': ' + num(open))),
      entity ? UI.note(P.t('rep.n.entityLedger')) : null,
      tb.period ? UI.note(P.t(tb.balanced ? 'rep.n.balanced' : 'rep.n.unbalanced', balance), tb.balanced ? 'good' : 'bad') : UI.note(P.t('rep.n.noLedger'), 'warn'),
      UI.grid(2, block(tTb), block(tIs)),
      block(tAr), block(tAp),
      UI.grid(2, block(tVat), block(tClose)),
    ] };
  }

  const DASHBOARDS = [
    { key: 'executive', path: 'executive', section: 'home', order: 6, perms: ['report.executive'], filters: ['range', 'territoryId', 'legalEntityId'], build: executive },
    { key: 'sales', path: 'sales', section: 'sales', order: 90, perms: ['report.read', 'target.read', 'dealer.read'], filters: ['range', 'territoryId', 'legalEntityId'], build: sales },
    { key: 'network', path: 'dealer-network', section: 'dnm', order: 90, perms: ['report.read', 'dealer.read', 'assignment.read'], filters: ['range', 'territoryId'], build: network },
    { key: 'employeeRisk', path: 'employee-risk', section: 'crp', order: 90, perms: ['risk.read', 'report.read'], filters: ['territoryId'], build: employeeRisk },
    { key: 'retention', path: 'retention', section: 'crp', order: 91, perms: ['report.read', 'retention.read'], filters: ['range', 'territoryId'], build: retention },
    { key: 'manufacturing', path: 'manufacturing', section: 'mfg', order: 90, perms: ['report.read', 'production_order.read'], filters: ['range'], build: manufacturing },
    { key: 'quality', path: 'quality', section: 'quality', order: 90, perms: ['report.read', 'quality.read'], filters: ['range'], build: quality },
    { key: 'inventory', path: 'inventory', section: 'supply', order: 90, perms: ['report.read', 'inventory.read'], filters: ['legalEntityId'], build: inventory },
    { key: 'regulatory', path: 'regulatory', section: 'quality', order: 91, perms: ['report.read', ['product_registration.read', 'quality.read']], filters: ['territoryId'], build: regulatory },
    { key: 'financial', path: 'financial', section: 'fin', order: 90, perms: ['report.read', 'finance.read'], filters: ['range', 'legalEntityId'], build: financial },
  ];
  const byKey = index(DASHBOARDS.map((d) => Object.assign(d, { id: d.key })));
  const holds = (perm) => (Array.isArray(perm) ? P.canAny(perm) : P.can(perm));
  const allowed = (d) => !!d && d.perms.every(holds);
  const hrefOf = (d) => '#/portal/reports/' + d.path;
  const effective = (d, f) => { const out = clean(f); for (const key of ['territoryId', 'legalEntityId']) if (!d.filters.includes(key)) out[key] = ''; return out; };

  function filterOptions(key) {
    if (key === 'range') return Object.keys(RANGES).map((code) => ({ value: code, label: P.t('rep.range.' + code) }));
    if (key === 'legalEntityId') return [{ value: '', label: P.t('rep.allEntities') }].concat(P.all('legalEntities').map((e) => ({ value: e.id, label: e.name })));
    const visible = P.visibleDealerIds(), mine = new Set(P.where('dealerAccounts', (d) => visible.has(d.id)).map((d) => d.territoryId));
    return [{ value: '', label: P.t('rep.allTerritories') }].concat(P.where('territories', (t) => P.dataScope() === 'all' || mine.has(t.id)).map((t) => ({ value: t.id, label: P.L(t.name) })));
  }
  function filterBar(d) {
    const f = state(), shown = clean(f);
    const select = (key) => h('label', { style: 'display:inline-flex;align-items:center;gap:6px' }, h('span', { class: 'muted' }, P.t('rep.f.' + key)),
      h('select', { class: 'inp menu', onchange: (e) => { f[key] = e.target.value; P.render(); } }, filterOptions(key).map((o) => h('option', { value: o.value, selected: o.value === shown[key] }, o.label))));
    return h('div', { class: 'actions', role: 'group', 'aria-label': P.t('rep.filters'), style: 'margin-bottom:14px' }, d.filters.map(select));
  }
  const denied = () => UI.page({ title: P.t('err.FORBIDDEN_TITLE'), body: UI.section(null, UI.empty(P.t('rep.denied'))), back: { href: '#/portal/reports', label: P.t('rep.index') } });
  function build(key, f) {
    const d = byKey[key];
    if (!allowed(d)) { P.audit('ACCESS_DENIED', 'report', key); P.fail('FORBIDDEN', { perm: d ? String(d.perms[0]) : key }); }
    return d.build(context(effective(d, f)));
  }
  function page(d) {
    if (!allowed(d)) return denied();
    const c = context(effective(d)), built = d.build(c), narrow = P.dataScope() !== 'all';
    return UI.page({ title: P.t('rep.d.' + d.key), subtitle: P.t('rep.d.' + d.key + '.sub'), back: { href: '#/portal/reports', label: P.t('rep.index') }, actions: [UI.link(P.t('rep.kpiDefs'), '#/portal/reports/kpi-definitions')],
      body: [filterBar(d), narrow ? UI.note(P.t('rep.n.scope', { n: num(c.dealers.length) })) : null, built.body] });
  }

  const KPIS = [
    ['revenue', 'executive'], ['revenue_growth', 'executive'], ['gross_margin', 'executive'], ['ar_outstanding', 'executive'], ['ar_overdue', 'financial'], ['ap_outstanding', 'executive'], ['inventory_value', 'executive'], ['production_output', 'executive'],
    ['active_dealers', 'executive'], ['dealer_retention_rate', 'executive'], ['dealer_churn_rate', 'retention'], ['dealer_reactivation_rate', 'retention'], ['revenue_at_risk', 'executive'], ['dealer_risk_high', 'executive'], ['portfolio_concentration', 'executive'], ['supplier_score', 'executive'],
    ['visit_frequency', 'sales'], ['dealer_coverage', 'sales'], ['target_achievement', 'sales'], ['commitments_overdue', 'sales'], ['quotations_outstanding', 'sales'], ['order_fulfilment', 'sales'],
    ['relationship_coverage', 'network'], ['dealers_without_primary', 'network'], ['strategic_dealers_without_backup', 'network'], ['dealer_inactivity', 'network'], ['licenses_expiring', 'network'],
    ['dealer_dependency_high', 'employeeRisk'], ['dealers_without_backup', 'employeeRisk'], ['high_risk_dealer_revenue', 'employeeRisk'], ['offboarding_cases_open', 'employeeRisk'], ['handover_tasks_pending', 'employeeRisk'], ['post_departure_retention_rate', 'employeeRisk'],
    ['dealers_at_risk', 'retention'], ['recovery_rate', 'retention'], ['campaign_participation', 'retention'], ['satisfaction_score', 'retention'], ['loyalty_enrolment', 'retention'], ['complaint_resolution_time', 'retention'],
    ['plan_attainment', 'manufacturing'], ['production_yield', 'manufacturing'], ['material_variance', 'manufacturing'], ['downtime_minutes', 'manufacturing'],
    ['rejection_rate', 'quality'], ['oos_rate', 'quality'], ['deviations_open', 'quality'], ['capa_overdue', 'quality'], ['batch_release_lead_time', 'quality'], ['supplier_rejection_rate', 'quality'],
    ['stock_available', 'inventory'], ['lots_in_quarantine', 'inventory'], ['lots_expiring', 'inventory'], ['slow_movers', 'inventory'],
    ['registrations_expiring', 'regulatory'], ['calibrations_overdue', 'regulatory'], ['controlled_balance', 'regulatory'], ['recalls_open', 'regulatory'],
    ['net_profit', 'financial'], ['vat_payable', 'financial'], ['periods_open', 'financial'],
  ].map(([code, dashboard]) => ({ id: code, code, dashboard, version: 1 }));
  const definitions = () => KPIS.map((k) => Object.assign({ name: P.t('kpi.' + k.code), nameVi: P.t('kpi.' + k.code, null, 'vi'), nameEn: P.t('kpi.' + k.code, null, 'en'), formula: P.t('kpi.' + k.code + '.f'), report: P.t('rep.d.' + k.dashboard) }, k));
  function definitionsTable() {
    return T('kpi-definitions', 'rep.kpiDefs', [cText('code', 'rep.c.code'), cText('nameVi', 'rep.c.nameVi'), cText('nameEn', 'rep.c.nameEn'), cText('report', 'rep.c.dashboard'), cText('formula', 'rep.c.formula'), col('version', 'rep.c.version', (r) => 'v' + r.version)], definitions(), 20);
  }
  const definitionsPage = () => UI.page({ title: P.t('rep.kpiDefs'), subtitle: P.t('rep.kpiDefs.sub'), back: { href: '#/portal/reports', label: P.t('rep.index') }, body: block(definitionsTable()) });
  function indexPage() {
    const mine = DASHBOARDS.filter(allowed);
    const card = (d) => UI.section(P.t('rep.d.' + d.key), [h('p', { class: 'muted', style: 'margin-top:0' }, P.t('rep.d.' + d.key + '.sub')), UI.link(P.t('rep.open'), hrefOf(d))]);
    return UI.page({ title: P.t('rep.index'), subtitle: P.t('rep.index.sub'), actions: [UI.link(P.t('rep.kpiDefs'), '#/portal/reports/kpi-definitions')], body: mine.length ? UI.grid(2, mine.map(card)) : UI.section(null, UI.empty(P.t('rep.index.none'))) });
  }

  P.page({ path: 'reports', perm: 'report.read', render: indexPage, nav: { section: 'home', order: 5, label: 'nav.reports' } });
  P.page({ path: 'reports/kpi-definitions', perm: 'report.read', render: definitionsPage });
  for (const d of DASHBOARDS) {
    P.route('portal', 'reports/' + d.path, () => page(d), d.perms[0]);
    P.nav.add({ app: 'portal', section: d.section, order: d.order, label: 'rep.nav.' + d.key, href: hrefOf(d), perm: d.perms[0], show: () => allowed(d) });
  }

  const kpi = {
    revenue: (f) => revenueFigures(context(f)),
    revenueByDealer: (f) => revenueBy(context(f), 'dealerId'),
    revenueByPerson: (f) => revenueBy(context(f), 'userId'),
    revenueByProduct: (f) => revenueBy(context(f), 'productId'),
    revenueByRegion: (f) => { const c = context(f); return revenueBy(c, (e) => (c.byId[e.dealerId] || {}).territoryId); },
    receivables: (f) => owed(openInvoices(context(f))),
    payables: () => owed(openDocs('supplierBills')),
    inventory: (f) => inventoryFigures(context(f)),
    dealerCounts: (f) => dealerCounts(context(f)),
    riskFigures: (f) => riskFigures(context(f)),
    portfolios: (f) => portfolios(context(f)),
    postDeparture: (f) => postDeparture(context(f)),
    production: (f) => productionFigures(context(f)),
  };
  P.reports = {
    kpi, definitions, exportTable,
    dashboards: () => DASHBOARDS.map((d) => d.key),
    allowed: (key) => allowed(byKey[key]),
    path: (key) => 'reports/' + byKey[key].path,
    tables: (key, f) => (key === 'kpi-definitions' ? [definitionsTable()] : build(key, f).tables),
    render: (key) => page(byKey[key]),
  };
})(window.P);
