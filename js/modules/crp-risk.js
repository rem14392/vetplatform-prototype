(function (P) {
  const UI = P.ui, h = P.h;
  P.roles.grant('AREA_MANAGER', ['risk.assess']);

  P.i18n.add({
    'ent.retentionCase': ['Hồ sơ giữ chân', 'Retention case'], 'ent.retentionCase.pl': ['Hồ sơ giữ chân đại lý', 'Retention cases'],
    'ent.playbook': ['Kịch bản giữ chân', 'Playbook'], 'ent.playbook.pl': ['Kịch bản giữ chân', 'Retention playbooks'],
    'ent.monitoringCase': ['Hồ sơ theo dõi', 'Monitoring case'], 'ent.monitoringCase.pl': ['Theo dõi sau bàn giao', 'Post-departure monitoring'],
    'risk.nav': ['Rủi ro đại lý', 'Dealer risk'], 'risk.nav.portfolios': ['Rủi ro danh mục nhân sự', 'Portfolio risk'], 'risk.nav.events': ['Sự kiện rủi ro', 'Risk events'], 'risk.nav.reactivation': ['Mời đại lý quay lại', 'Reactivation'],
    'risk.title': ['Rủi ro phụ thuộc và sức khỏe đại lý', 'Dealer dependency risk and health'],
    'risk.sub': ['Điểm số là chỉ báo quản trị, tính riêng cho từng đại lý của doanh nghiệp. Hệ thống không tự chấm dứt quan hệ, không áp biện pháp thương mại hay tài chính, và không dùng để đánh giá cá nhân.', 'Scores are management indicators, calculated per dealer account of this organization. The platform never ends a relationship, never applies commercial or financial penalties, and is not used to judge individuals.'],
    'risk.seasonNote': ['Mức giảm doanh thu cần được đọc cùng yếu tố mùa vụ và tình trạng hàng hóa trước khi kết luận.', 'Read any revenue decline against seasonality and product availability before drawing conclusions.'],
    'risk.recalcAll': ['Tính lại tất cả', 'Recalculate all'], 'risk.recalc': ['Tính lại', 'Recalculate'], 'risk.recalculated': ['Đã đánh giá lại {n} đại lý', '{n} dealers reassessed'],
    'risk.export': ['Xuất bảng rủi ro', 'Export risk table'],
    'risk.assessed': ['Đại lý được đánh giá', 'Dealers assessed'], 'risk.highCount': ['Rủi ro cao và nghiêm trọng', 'High and critical'], 'risk.avgScore': ['Điểm phụ thuộc trung bình', 'Average dependency score'],
    'risk.singlePerson': ['Phụ thuộc một người', 'Single-person dependency'], 'risk.noBackup': ['Không có người dự phòng', 'Without backup'], 'risk.openCases': ['Hồ sơ giữ chân đang mở', 'Open retention cases'],
    'risk.distribution': ['Phân bố mức rủi ro', 'Risk level distribution'], 'risk.healthDistribution': ['Phân bố sức khỏe đại lý', 'Dealer health distribution'], 'risk.dealers': ['Đại lý theo mức rủi ro', 'Dealers by risk'],
    'risk.dependency': ['Điểm phụ thuộc quan hệ', 'Relationship dependency score'], 'risk.health': ['Sức khỏe đại lý', 'Dealer health'], 'risk.trend': ['Xu hướng doanh thu 6 tháng', 'Revenue trend, 6 months'],
    'risk.revenue': ['Doanh thu bình quân / tháng', 'Average revenue / month'], 'risk.primary': ['Phụ trách chính', 'Primary assignee'], 'risk.change': ['Thay đổi', 'Change'],
    'risk.fig.portfolio': ['Doanh thu danh mục / tháng', 'Portfolio revenue / month'], 'risk.fig.highRisk': ['Doanh thu của đại lý rủi ro cao', 'Revenue of high-risk dealers'], 'risk.fig.atRisk': ['Doanh thu rủi ro (ước tính)', 'Revenue at risk (estimate)'],
    'risk.fig.title': ['Ba con số doanh thu tách biệt', 'Three separate revenue figures'],
    'risk.fig.note': ['Doanh thu rủi ro là ước tính theo tỷ lệ cấu hình cho từng mức rủi ro, không phải dự báo thiệt hại chắc chắn và không trùng với doanh thu danh mục hay doanh thu của đại lý rủi ro cao.', 'Revenue at risk is an estimate from the configured share per risk level. It is not a forecast of certain loss, and it is distinct from portfolio revenue and from the revenue of high-risk dealers.'],
    'risk.notAssessed': ['Đại lý chưa được đánh giá rủi ro', 'This dealer has not been assessed yet'],
    'risk.model': ['Mô hình {v}, lần đánh giá thứ {n}', 'Model {v}, assessment no. {n}'], 'risk.computed': ['Theo mô hình', 'Computed by the model'], 'risk.computedLevel': ['Mức theo mô hình', 'Computed level'],
    'risk.overridden': ['Đã được quản lý điều chỉnh', 'Overridden by a manager'],
    'risk.overrideText': ['{name} đặt mức {level} thay cho mức {computed} của mô hình. Lý do: {reason}', '{name} set the level to {level} in place of the computed {computed}. Reason: {reason}'],
    'risk.override': ['Điều chỉnh mức rủi ro', 'Override risk level'], 'risk.clearOverride': ['Bỏ điều chỉnh', 'Clear override'],
    'risk.overrideIntro': ['Việc điều chỉnh được ghi nhật ký kèm lý do và luôn hiển thị là mức do quản lý đặt.', 'The override is audited with its reason and is always shown as set by a manager.'],
    'risk.openCase': ['Mở hồ sơ giữ chân', 'Open retention case'],
    'risk.factors': ['Các yếu tố cấu thành điểm phụ thuộc', 'Dependency score factors'], 'risk.healthDims': ['Các chiều sức khỏe đại lý', 'Dealer health dimensions'],
    'risk.factor': ['Yếu tố', 'Factor'], 'risk.weight': ['Trọng số', 'Weight'], 'risk.value': ['Giá trị', 'Value'], 'risk.contribution': ['Đóng góp', 'Contribution'], 'risk.explain': ['Diễn giải', 'Explanation'],
    'risk.dimension': ['Chiều đánh giá', 'Dimension'], 'risk.source': ['Nguồn dữ liệu', 'Data source'], 'risk.src.IMPORT': ['Số liệu tổng hợp nhập vào', 'Imported summaries'], 'risk.src.LIVE': ['Dữ liệu vận hành', 'Live operational data'],
    'risk.recommended': ['Hành động đề xuất', 'Recommended actions'], 'risk.noActions': ['Không có hành động nào cần ưu tiên', 'No action needs priority'],
    'risk.history': ['Lịch sử đánh giá', 'Assessment history'], 'risk.events': ['Sự kiện rủi ro', 'Risk events'], 'risk.eventsSub': ['Mỗi sự kiện là một đầu vào có thể truy vết của lần đánh giá kế tiếp.', 'Every event is a traceable input to the next assessment.'],
    'risk.version': ['Lần', 'Version'], 'risk.assessedAt': ['Thời điểm đánh giá', 'Assessed at'], 'risk.trigger': ['Tác nhân', 'Trigger'], 'risk.modelVersion': ['Phiên bản mô hình', 'Model version'], 'risk.inputs': ['Chỉ số đầu vào', 'Input indicators'],
    'risk.assessmentNo': ['Đánh giá số {n}', 'Assessment no. {n}'], 'risk.event': ['Sự kiện', 'Event'], 'risk.sourceEvent': ['Sự kiện nguồn', 'Source event'], 'risk.linked': ['Lần đánh giá', 'Assessment'], 'risk.pending': ['Chờ đánh giá', 'Awaiting assessment'],
    'risk.f.singleContact': ['Phụ thuộc một đầu mối liên hệ', 'Single-person contact dependency'], 'risk.f.coverage': ['Thiếu độ phủ quan hệ', 'Relationship coverage deficiency'], 'risk.f.corporate': ['Thiếu gắn kết cấp doanh nghiệp', 'Corporate engagement deficiency'],
    'risk.f.digital': ['Thiếu gắn kết qua kênh số', 'Digital engagement deficiency'], 'risk.f.concentration': ['Tập trung tương tác', 'Interaction concentration'], 'risk.f.backup': ['Thiếu người dự phòng', 'Backup assignment deficiency'], 'risk.f.continuity': ['Thiếu tính liên tục quan hệ', 'Relationship continuity deficiency'],
    'risk.x.single1': ['Chỉ {name} có quan hệ với người liên hệ của đại lý', 'Only {name} holds a relationship with the dealer’s contacts'],
    'risk.x.singleN': ['{n} người nội bộ có quan hệ với người liên hệ của đại lý', '{n} internal people hold a relationship with the dealer’s contacts'],
    'risk.x.coverageMissing': ['Còn thiếu vai trò: {roles}', 'Missing roles: {roles}'], 'risk.x.coverageFull': ['Đủ các vai trò cần có theo phân hạng', 'Every role required for the classification is filled'],
    'risk.x.corporate': ['{n} lần tương tác trong 12 tháng do người khác ngoài phụ trách chính thực hiện; {m} vai trò cấp doanh nghiệp được phân công', '{n} interactions in 12 months by people other than the primary; {m} corporate roles assigned'],
    'risk.x.digitalOn': ['Đại lý đang dùng Cổng đại lý', 'The dealer uses the dealer portal'], 'risk.x.digitalNoUser': ['Cổng đại lý đã bật nhưng chưa có người dùng hoạt động', 'The portal is enabled but has no active user'],
    'risk.x.digitalOff': ['Chưa dùng Cổng đại lý; có thể liên lạc qua Zalo hoặc email', 'No portal use; reachable by Zalo or email'], 'risk.x.digitalNone': ['Không có kênh số nào kết nối trực tiếp với doanh nghiệp', 'No digital channel connects the dealer to the organization'],
    'risk.x.concentration': ['{pct}% số lần tương tác trong 12 tháng do {name} thực hiện', '{pct}% of interactions in 12 months were by {name}'], 'risk.x.concentrationFew': ['Mới có {n} lần tương tác trong 12 tháng, chưa đủ để đánh giá', 'Only {n} interactions in 12 months, too few to judge'],
    'risk.x.backupOk': ['Đã có người dự phòng', 'A backup is assigned'], 'risk.x.backupNone': ['Chưa có người dự phòng', 'No backup is assigned'], 'risk.x.backupOptional': ['Chưa có người dự phòng (phân hạng tiêu chuẩn không bắt buộc)', 'No backup is assigned (not mandatory for standard dealers)'],
    'risk.x.noPrimary': ['Đại lý không có người phụ trách chính', 'The dealer has no primary assignee'], 'risk.x.leaving': ['{name} đang rời đi hoặc bị hạn chế truy cập', '{name} is leaving or has restricted access'],
    'risk.x.continuity': ['{changes} lần đổi phụ trách chính trong 12 tháng; {days} ngày từ lần tương tác gần nhất; {overdue} cam kết quá hạn', '{changes} primary changes in 12 months; {days} days since the last interaction; {overdue} overdue commitments'],
    'risk.d.commercial': ['Hoạt động mua hàng', 'Commercial activity'], 'risk.d.engagement': ['Mức độ tương tác', 'Engagement'], 'risk.d.relationship': ['Ổn định quan hệ', 'Relationship stability'], 'risk.d.service': ['Chất lượng dịch vụ', 'Service quality'],
    'risk.d.sellOut': ['Bán ra tại cửa hàng', 'Shop sell-out'], 'risk.src.SHARED': ['Cửa hàng chia sẻ', 'Shared by the shop'],
    'risk.h.sellOut': ['Bán ra tại cửa hàng 14 ngày gần nhất thay đổi {pct}% so với 14 ngày trước, theo số liệu cửa hàng chia sẻ', 'Shop sell-out in the last 14 days changed {pct}% against the prior 14 days, from data the shop shares'],
    'risk.act.h.sellOut': ['Hỏi đại lý về sức bán: bán ra giảm thường xảy ra trước khi đơn hàng giảm', 'Ask the dealer how products are selling: sell-out usually falls before orders do'],
    'risk.d.fulfilment': ['Giao hàng', 'Fulfilment'], 'risk.d.financial': ['Tài chính', 'Financial'], 'risk.d.concentration': ['Mức tập trung', 'Concentration'],
    'risk.h.commercial': ['Doanh thu 3 tháng gần nhất thay đổi {pct}% so với 3 tháng trước; {cancelled} đơn bị hủy trong 90 ngày', 'Revenue of the last 3 months changed {pct}% against the prior 3; {cancelled} orders cancelled in 90 days'],
    'risk.h.commercialNone': ['Chưa có lịch sử mua hàng', 'No purchase history yet'],
    'risk.h.engagement': ['{days} ngày từ lần tương tác gần nhất; {n} lần tương tác trong 90 ngày', '{days} days since the last interaction; {n} interactions in 90 days'], 'risk.h.engagementNone': ['Chưa ghi nhận lần tương tác nào', 'No interaction recorded'],
    'risk.h.relationship': ['{changes} lần đổi phụ trách chính trong 6 tháng', '{changes} primary changes in 6 months'],
    'risk.h.service': ['{open} yêu cầu đang mở, {late} quá hạn xử lý, {quality} khiếu nại chất lượng trong 6 tháng; điểm hài lòng: {sat}', '{open} open cases, {late} past SLA, {quality} quality complaints in 6 months; satisfaction score: {sat}'],
    'risk.h.fulfilment': ['{complaints} phản ánh về giao hàng và {failed} lần giao không thành trong 6 tháng', '{complaints} delivery complaints and {failed} failed deliveries in 6 months'],
    'risk.h.financial': ['Dư nợ {exposureAmt}, trong đó quá hạn {overdueAmt}', 'Exposure {exposureAmt}, of which {overdueAmt} is overdue'],
    'risk.h.concentration': ['{pct}% tương tác thuộc về một người', '{pct}% of interactions are held by one person'],
    'risk.act.singleContact': ['Giới thiệu thêm đầu mối nội bộ với chủ đại lý và kế toán đại lý', 'Introduce more internal contacts to the dealer’s owner and accountant'],
    'risk.act.coverage': ['Phân công đủ các vai trò cần có theo phân hạng', 'Fill every role required for the classification'],
    'risk.act.corporate': ['Lên lịch quản lý khu vực hoặc chăm sóc đại lý làm việc trực tiếp', 'Schedule direct contact by the area manager or dealer care'],
    'risk.act.digital': ['Mời đại lý dùng Cổng đại lý và nhận thông báo chính thức', 'Invite the dealer to the portal and to official announcements'],
    'risk.act.concentration': ['Chia sẻ lịch viếng thăm cho người dự phòng và chăm sóc đại lý', 'Share the visit plan with the backup and dealer care'],
    'risk.act.backup': ['Phân công người dự phòng', 'Assign a backup'], 'risk.act.continuity': ['Xác nhận người kế nhiệm và các cam kết còn dang dở', 'Confirm the successor and the outstanding commitments'],
    'risk.act.h.commercial': ['Tìm nguyên nhân giảm mua, có xét mùa vụ và tình trạng hàng', 'Find out why purchases dropped, allowing for seasonality and stock'],
    'risk.act.h.engagement': ['Liên hệ lại đại lý trong tuần này', 'Get back in touch with the dealer this week'], 'risk.act.h.relationship': ['Ổn định người phụ trách và thông báo chính thức cho đại lý', 'Stabilize the assignee and tell the dealer officially'],
    'risk.act.h.service': ['Xử lý dứt điểm các yêu cầu và khiếu nại đang mở', 'Close out the open cases and complaints'], 'risk.act.h.fulfilment': ['Rà soát việc giao hàng với bộ phận kho vận', 'Review deliveries with logistics'],
    'risk.act.h.financial': ['Trao đổi kế hoạch thanh toán với đại lý', 'Agree a payment plan with the dealer'], 'risk.act.h.concentration': ['Mở rộng số người làm việc với đại lý', 'Widen the group of people working with the dealer'],
    'risk.in.internalPeople': ['Số người nội bộ có quan hệ', 'Internal people with a relationship'], 'risk.in.coverageRatio': ['Tỷ lệ vai trò đã có', 'Share of required roles filled'], 'risk.in.missingRoles': ['Vai trò còn thiếu', 'Missing roles'],
    'risk.in.corporateTouchpoints': ['Tương tác cấp doanh nghiệp (12 tháng)', 'Corporate interactions (12 months)'], 'risk.in.corporateRoles': ['Vai trò cấp doanh nghiệp', 'Corporate roles assigned'], 'risk.in.portalActive': ['Cổng đại lý đã bật', 'Dealer portal enabled'],
    'risk.in.portalUsers': ['Người dùng cổng đang hoạt động', 'Active portal users'], 'risk.in.concentrationShare': ['Tỷ trọng tương tác của một người (%)', 'Interaction share of one person (%)'], 'risk.in.interactions12m': ['Tương tác trong 12 tháng', 'Interactions in 12 months'],
    'risk.in.hasBackup': ['Có người dự phòng', 'Backup assigned'], 'risk.in.primaryUserId': ['Phụ trách chính', 'Primary assignee'], 'risk.in.primaryLeaving': ['Phụ trách chính đang rời đi', 'Primary is leaving'],
    'risk.in.primaryChanges12m': ['Số lần đổi phụ trách chính (12 tháng)', 'Primary changes (12 months)'], 'risk.in.daysSinceInteraction': ['Số ngày từ lần tương tác gần nhất', 'Days since last interaction'], 'risk.in.overdueCommitments': ['Cam kết quá hạn', 'Overdue commitments'],
    'risk.in.revenueChangePct': ['Thay đổi doanh thu (%)', 'Revenue change (%)'], 'risk.in.cancelledOrders': ['Đơn bị hủy (90 ngày)', 'Cancelled orders (90 days)'], 'risk.in.interactions90': ['Tương tác trong 90 ngày', 'Interactions in 90 days'],
    'risk.in.openCases': ['Yêu cầu đang mở', 'Open cases'], 'risk.in.overdueCases': ['Yêu cầu quá hạn xử lý', 'Cases past SLA'], 'risk.in.qualityComplaints': ['Khiếu nại chất lượng (6 tháng)', 'Quality complaints (6 months)'], 'risk.in.satisfaction': ['Điểm hài lòng', 'Satisfaction score'],
    'risk.in.deliveryComplaints': ['Phản ánh giao hàng (6 tháng)', 'Delivery complaints (6 months)'], 'risk.in.failedDeliveries': ['Giao hàng không thành', 'Failed deliveries'], 'risk.in.exposure': ['Dư nợ', 'Exposure'], 'risk.in.overdue': ['Nợ quá hạn', 'Overdue'], 'risk.in.creditLimit': ['Hạn mức tín dụng', 'Credit limit'],
    'risk.ev.MANUAL': ['Tính lại thủ công', 'Manual recalculation'], 'risk.ev.BASELINE': ['Đánh giá ban đầu', 'Baseline assessment'], 'risk.ev.OVERRIDE_CLEARED': ['Bỏ điều chỉnh của quản lý', 'Override cleared'], 'risk.ev.CASE_CLOSED': ['Đóng hồ sơ giữ chân', 'Retention case closed'],
    'risk.ev.PRIMARY_REMOVED': ['Mất người phụ trách chính', 'Primary assignment removed'], 'risk.ev.PRIMARY_CHANGED': ['Đổi người phụ trách chính', 'Primary assignee changed'], 'risk.ev.BACKUP_MISSING': ['Thiếu người dự phòng', 'Backup missing'],
    'risk.ev.BACKUP_ASSIGNED': ['Có người dự phòng mới', 'Backup assigned'], 'risk.ev.ASSIGNMENT_CHANGED': ['Thay đổi phân công', 'Assignment changed'], 'risk.ev.OFFBOARDING_INITIATED': ['Người phụ trách bắt đầu nghỉ việc', 'Offboarding initiated'],
    'risk.ev.INTERACTION': ['Ghi nhận tương tác', 'Interaction recorded'], 'risk.ev.COMPLAINT_LOGGED': ['Đại lý khiếu nại', 'Complaint logged'], 'risk.ev.PURCHASE': ['Hóa đơn mới', 'New invoice'], 'risk.ev.REVENUE_DECLINE': ['Doanh thu sụt giảm', 'Revenue decline'],
    'risk.ev.QUALITY_COMPLAINT': ['Khiếu nại chất lượng sản phẩm', 'Product quality complaint'], 'risk.ev.COMPLAINT_ESCALATED': ['Khiếu nại chuyển cấp trên', 'Complaint escalated'], 'risk.ev.RETENTION_CASE_CREATED': ['Mở hồ sơ giữ chân', 'Retention case created'],
    'risk.ev.DEALER_CHURNED': ['Đại lý rời bỏ', 'Dealer churned'], 'risk.ev.INACTIVITY': ['Lâu không tương tác', 'Interaction inactivity'], 'risk.ev.LICENSE_EXPIRY': ['Giấy chứng nhận hết hạn', 'Trading license expired'],
    'risk.ev.HANDOVER_COMPLETED': ['Hoàn tất bàn giao', 'Handover completed'], 'risk.ev.RISK_OVERRIDDEN': ['Quản lý điều chỉnh mức rủi ro', 'Risk level overridden'],
    'risk.evd.PRIMARY_REMOVED': ['Đại lý không còn người phụ trách chính', 'The dealer has no primary assignee any more'], 'risk.evd.PRIMARY_CHANGED': ['Người phụ trách chính mới: {name}', 'New primary assignee: {name}'],
    'risk.evd.BACKUP_MISSING': ['Đại lý không còn người dự phòng', 'The dealer has no backup any more'], 'risk.evd.BACKUP_ASSIGNED': ['Người dự phòng mới: {name}', 'New backup: {name}'],
    'risk.evd.ASSIGNMENT_CHANGED': ['Thay đổi phân công vai trò {role}', 'Assignment changed for role {role}'], 'risk.evd.OFFBOARDING_INITIATED': ['{name} ({role}) bắt đầu thủ tục nghỉ việc', '{name} ({role}) has started offboarding'],
    'risk.evd.INTERACTION': ['Loại tương tác: {kind}', 'Interaction type: {kind}'], 'risk.evd.COMPLAINT_LOGGED': ['Đại lý nêu khiếu nại trong lần tương tác', 'The dealer raised a complaint during an interaction'],
    'risk.evd.PURCHASE': ['Hóa đơn {totalAmt}; doanh thu 3 tháng thay đổi {pct}%', 'Invoice of {totalAmt}; 3-month revenue changed {pct}%'], 'risk.evd.REVENUE_DECLINE': ['Doanh thu giảm {pct}% so với mức bình quân trước đó', 'Revenue is down {pct}% against the prior average'],
    'risk.evd.QUALITY_COMPLAINT': ['Khiếu nại chất lượng về {productId}', 'Quality complaint about {productId}'], 'risk.evd.COMPLAINT_ESCALATED': ['Yêu cầu chăm sóc được chuyển cấp {level}', 'A service case was escalated to level {level}'],
    'risk.evd.RETENTION_CASE_CREATED': ['Hồ sơ {no}', 'Case {no}'], 'risk.evd.DEALER_CHURNED': ['Đại lý được đánh dấu đã rời bỏ', 'The dealer was marked as churned'], 'risk.evd.INACTIVITY': ['{days} ngày không có tương tác', '{days} days without any interaction'],
    'risk.evd.LICENSE_EXPIRY': ['Giấy chứng nhận buôn bán thuốc thú y hết hạn, ảnh hưởng đơn hàng thuốc kê đơn', 'The veterinary trading license expired, which affects prescription orders'],
    'risk.evd.HANDOVER_COMPLETED': ['Danh mục của {name} đã bàn giao; bắt đầu theo dõi 30/60/90 ngày', 'The portfolio of {name} was handed over; 30/60/90-day monitoring started'], 'risk.evd.RISK_OVERRIDDEN': ['{name} đặt mức {level}', '{name} set the level to {level}'],
    'pf.title': ['Rủi ro danh mục theo nhân sự', 'Portfolio risk by person'],
    'pf.sub': ['Chỉ báo về tính liên tục kinh doanh nếu một người vắng mặt. Đây không phải đánh giá về cá nhân và không dùng cho quyết định nhân sự.', 'A business-continuity indicator of what happens if a person is unavailable. It is not a judgment of the person and is not used for employment decisions.'],
    'pf.person': ['Người phụ trách', 'Person'], 'pf.dealers': ['Đại lý', 'Dealers'], 'pf.strategic': ['Chiến lược', 'Strategic'], 'pf.concentration': ['Tập trung doanh thu', 'Revenue concentration'],
    'pf.commitments': ['Cam kết đang mở', 'Open commitments'], 'pf.handoverTasks': ['Việc bàn giao còn lại', 'Handover tasks open'], 'pf.detail': ['Danh mục của {name}', 'Portfolio of {name}'], 'pf.pick': ['Chọn một dòng để xem từng đại lý', 'Select a row to see each dealer'],
    'rc.sub': ['Từ tín hiệu rủi ro đến kết quả giữ chân: nguyên nhân gốc, quản lý chịu trách nhiệm, kịch bản và hành động được theo dõi đến khi đánh giá lại.', 'From risk signal to retention outcome: root cause, responsible manager, playbook and tracked actions, through to reassessment.'],
    'rc.noPunitive': ['Kết quả của hồ sơ không tự động thay đổi giá, hạn mức tín dụng hay trạng thái đại lý. Mọi ưu đãi tuân theo chính sách thương mại đã được duyệt.', 'A case outcome never changes prices, credit limits or the dealer status automatically. Every incentive follows the approved commercial policy.'],
    'rc.suggested': ['Kịch bản đề xuất cho tình huống này: {name}', 'Suggested playbook for this situation: {name}'],
    'rc.actions': ['Hành động giữ chân', 'Retention actions'], 'rc.progress': ['Tiến độ', 'Progress'], 'rc.riskAtOpen': ['Rủi ro khi mở hồ sơ', 'Risk when opened'], 'rc.riskAtClose': ['Rủi ro khi đóng hồ sơ', 'Risk when closed'],
    'rc.riskText': ['Điểm {score}, mức {level}, sức khỏe {health}', 'Score {score}, level {level}, health {health}'], 'rc.late': ['Trễ hạn', 'Late'], 'rc.done': ['Xong', 'Done'], 'rc.skip': ['Bỏ qua', 'Skip'], 'rc.begin': ['Bắt đầu', 'Start'],
    'rc.auto.threshold': ['Điểm phụ thuộc đạt {score}, vượt ngưỡng rủi ro cao. Hồ sơ được mở tự động.', 'The dependency score reached {score}, above the high-risk threshold. The case was opened automatically.'],
    'rc.auto.monitoring': ['Doanh thu giảm {pct}% tại mốc {day} ngày sau bàn giao. Hồ sơ được mở tự động.', 'Revenue is down {pct}% at the {day}-day checkpoint after handover. The case was opened automatically.'],
    'rc.auto.reactivation': ['Quy trình mời đại lý quay lại mua hàng.', 'Workflow to win the dealer back.'],
    'pb.sub': ['Chuỗi hành động chuẩn cho từng tình huống. Chọn kịch bản trong hồ sơ giữ chân sẽ tạo sẵn các hành động kèm hạn và người thực hiện.', 'Standard action sequences per situation. Selecting a playbook in a retention case creates its actions with due dates and owners.'],
    'pb.actionCount': ['Số hành động', 'Actions'],
    'mon.sub': ['Sau khi bàn giao xong, từng đại lý của danh mục cũ được theo dõi tại các mốc 30, 60 và 90 ngày. Vượt ngưỡng giảm doanh thu sẽ tự mở hồ sơ giữ chân.', 'After a handover each dealer of the former portfolio is watched at 30, 60 and 90 days. Breaching the revenue decline threshold opens a retention case automatically.'],
    'mon.next': ['Mốc kế tiếp', 'Next checkpoint'], 'mon.dayN': ['Mốc {n} ngày', 'Day {n}'], 'mon.revChange': ['Doanh thu so với bình quân trước', 'Revenue vs prior average'], 'mon.cancellations': ['Đơn hủy', 'Cancellations'],
    'mon.engagement': ['Tương tác từ khi bàn giao', 'Interactions since handover'], 'mon.complaints': ['Khiếu nại chưa xử lý', 'Unresolved complaints'], 'mon.payment': ['Nợ quá hạn', 'Payment delays'], 'mon.retention': ['Tình trạng giữ chân', 'Retention status'],
    'mon.orders': ['Đơn hàng từ khi bàn giao', 'Orders since handover'], 'mon.checkpoints': ['Các mốc kiểm tra', 'Checkpoints'], 'mon.current': ['Chỉ số hiện tại', 'Current indicators'], 'mon.evaluatedAt': ['Đánh giá lúc', 'Evaluated at'],
    'mon.early': ['đánh giá sớm', 'evaluated early'], 'mon.threshold': ['Ngưỡng giảm doanh thu: {pct}%', 'Revenue decline threshold: {pct}%'], 'mon.evaluateConfirm': ['Đánh giá mốc kế tiếp theo số liệu hiện tại? Nếu doanh thu giảm quá ngưỡng, hồ sơ giữ chân sẽ được mở tự động.', 'Evaluate the next checkpoint on current figures? If revenue is down beyond the threshold a retention case opens automatically.'],
    'react.sub': ['Đại lý đã rời bỏ hoặc ngừng mua. Bắt đầu quy trình sẽ mở hồ sơ giữ chân với kịch bản mời quay lại.', 'Dealers that churned or stopped buying. Starting the workflow opens a retention case with the win-back playbook.'],
    'react.start': ['Bắt đầu mời quay lại', 'Start reactivation'], 'react.lastPurchase': ['Tháng mua gần nhất', 'Last purchase month'], 'react.case': ['Hồ sơ', 'Case'],
    'cmd.retentionCase.diagnose': ['Xác định nguyên nhân gốc', 'Record root cause'], 'cmd.retentionCase.applyPlaybook': ['Chọn kịch bản', 'Select playbook'], 'cmd.retentionCase.addAction': ['Thêm hành động', 'Add action'],
    'cmd.retentionCase.start': ['Bắt đầu thực hiện', 'Start work'], 'cmd.retentionCase.startAction': ['Bắt đầu hành động', 'Start action'], 'cmd.retentionCase.completeAction': ['Hoàn tất hành động', 'Complete action'], 'cmd.retentionCase.skipAction': ['Bỏ qua hành động', 'Skip action'],
    'cmd.retentionCase.recordOutcome': ['Ghi nhận kết quả', 'Record outcome'], 'cmd.retentionCase.reopen': ['Tiếp tục xử lý', 'Resume work'], 'cmd.retentionCase.close': ['Đóng và đánh giá lại', 'Close and reassess'], 'cmd.retentionCase.reactivateDealer': ['Kích hoạt lại đại lý', 'Reactivate dealer'],
    'cmd.playbook.activate': ['Đưa vào sử dụng', 'Activate'], 'cmd.playbook.deactivate': ['Ngừng sử dụng', 'Deactivate'], 'cmd.monitoringCase.evaluate': ['Đánh giá mốc kiểm tra', 'Evaluate checkpoint'],
    'f.trigger': ['Nguồn phát sinh', 'Trigger'], 'f.summary': ['Tóm tắt', 'Summary'], 'f.responsibleManagerId': ['Quản lý chịu trách nhiệm', 'Responsible manager'], 'f.rootCause': ['Nguyên nhân gốc', 'Root cause'], 'f.rootCauseNote': ['Diễn giải nguyên nhân', 'Root cause detail'],
    'f.playbookId': ['Kịch bản', 'Playbook'], 'f.outcome': ['Kết quả', 'Outcome'], 'f.outcomeNote': ['Ghi chú kết quả', 'Outcome note'], 'f.triggers': ['Áp dụng cho', 'Applies to'], 'f.actions': ['Hành động', 'Actions'],
    'f.offsetDays': ['Hạn (ngày)', 'Due in (days)'], 'f.ownerRole': ['Người thực hiện', 'Owner'], 'f.actionId': ['Hành động', 'Action'], 'f.result': ['Kết quả thực hiện', 'Result'], 'f.successorUserId': ['Người kế nhiệm', 'Successor'],
    'f.startedAt': ['Bắt đầu theo dõi', 'Monitoring since'], 'f.baselineRevenue': ['Doanh thu bình quân trước bàn giao', 'Average revenue before handover'], 'f.handoverNo': ['Hồ sơ bàn giao', 'Handover'],
    'st.RISK_THRESHOLD': ['Vượt ngưỡng rủi ro', 'Risk threshold'], 'st.MONITORING_BREACH': ['Vượt ngưỡng sau bàn giao', 'Monitoring breach'], 'st.REACTIVATION': ['Mời quay lại', 'Reactivation'],
    'st.REP_DEPARTURE': ['Người phụ trách rời đi', 'Representative departure'], 'st.RELATIONSHIP_GAP': ['Quan hệ quá mỏng', 'Thin relationship'], 'st.PRICING_POLICY': ['Giá và chính sách', 'Pricing and policy'], 'st.SERVICE_ISSUE': ['Dịch vụ', 'Service'],
    'st.DELIVERY_ISSUE': ['Giao hàng', 'Delivery'], 'st.QUALITY_ISSUE': ['Chất lượng sản phẩm', 'Product quality'], 'st.PAYMENT_TERMS': ['Điều khoản thanh toán', 'Payment terms'], 'st.COMPETITOR': ['Đối thủ cạnh tranh', 'Competitor'],
    'st.MGMT_VISIT': ['Quản lý thăm đại lý', 'Management visit'], 'st.POLICY_REVIEW': ['Rà soát chính sách thương mại', 'Commercial policy review'], 'st.TECH_SUPPORT': ['Hỗ trợ kỹ thuật', 'Technical support'], 'st.DEALER_TRAINING': ['Tập huấn đại lý', 'Dealer training'],
    'st.LOYALTY_BENEFIT': ['Quyền lợi thân thiết', 'Loyalty benefit'], 'st.SERVICE_IMPROVEMENT': ['Cải thiện dịch vụ', 'Service improvement'], 'st.SENIOR_ENGAGEMENT': ['Lãnh đạo tiếp xúc', 'Senior-level engagement'],
    'st.DIRECTOR': ['Giám đốc kinh doanh', 'Sales director'], 'st.DONE': ['Đã xong', 'Done'], 'st.SKIPPED': ['Bỏ qua', 'Skipped'], 'st.PASSED': ['Đạt', 'Passed'], 'st.BREACHED': ['Vượt ngưỡng', 'Breached'],
    'st.HEALTHY': ['Khỏe mạnh', 'Healthy'], 'st.WATCH': ['Cần theo dõi', 'Watch'], 'st.CLEARED': ['Đã bỏ', 'Cleared'],
    'tab.risk': ['Rủi ro', 'Risk'],
    'err.RISK_LEVEL_INVALID': ['Mức rủi ro không hợp lệ', 'The risk level is not valid'], 'err.RISK_OVERRIDE_REASON': ['Phải ghi lý do khi điều chỉnh mức rủi ro', 'A reason is required to override the risk level'],
    'err.RETENTION_CASE_OPEN': ['Đại lý đã có hồ sơ giữ chân đang mở ({no})', 'The dealer already has an open retention case ({no})'],
    'err.RETENTION_NO_ROOT_CAUSE': ['Cần xác định nguyên nhân gốc và quản lý chịu trách nhiệm trước khi bắt đầu', 'Record the root cause and the responsible manager before starting'],
    'err.RETENTION_NO_ACTIONS': ['Cần chọn kịch bản hoặc thêm hành động trước khi bắt đầu', 'Select a playbook or add an action before starting'],
    'err.RETENTION_ACTION_STATE': ['Hành động không ở trạng thái cho phép thao tác này', 'The action is not in a state that allows this'],
    'err.RETENTION_ACTIONS_OPEN': ['Còn {n} hành động chưa xong nên chưa thể ghi nhận đã giữ chân', '{n} actions are still open, so the dealer cannot be recorded as retained'],
    'err.OUTCOME_INVALID': ['Kết quả không hợp lệ', 'The outcome is not valid'], 'err.PLAYBOOK_INACTIVE': ['Kịch bản không còn được sử dụng', 'The playbook is not active'],
    'err.REACTIVATION_NOT_ELIGIBLE': ['Chỉ mời quay lại đại lý đã rời bỏ hoặc ngừng mua (hiện tại: {status})', 'Only churned or inactive dealers can be reactivated (current: {status})'],
    'err.MONITORING_DONE': ['Mọi mốc kiểm tra đã được đánh giá', 'Every checkpoint has been evaluated'],
    'ntf.riskThreshold': ['Đại lý {dealer} vượt ngưỡng rủi ro cao (điểm {score})', 'Dealer {dealer} crossed the high-risk threshold (score {score})'],
    'ntf.retentionCase': ['Hồ sơ giữ chân {no} cho đại lý {dealer}', 'Retention case {no} for dealer {dealer}'],
    'ntf.monitoringBreach': ['Doanh thu của {dealer} giảm {pct}% sau bàn giao', 'Revenue of {dealer} is down {pct}% after handover'],
  });
  UI.setKind('BREACHED', 'bad'); UI.setKind('SKIPPED', 'neutral'); UI.setKind('CLEARED', 'neutral');

  const MODEL = 'RDS-1.0';
  const LEVELS = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  const WEIGHTS = { singleContact: 25, coverage: 20, corporate: 15, digital: 10, concentration: 10, backup: 10, continuity: 10 };
  const HEALTH_WEIGHTS = { commercial: 25, engagement: 15, relationship: 15, service: 15, fulfilment: 10, financial: 15, concentration: 5, sellOut: 15 };
  const AT_RISK_SHARE = { LOW: 0.05, MEDIUM: 0.2, HIGH: 0.45, CRITICAL: 0.7 };
  const CORPORATE_ROLES = ['AREA_MANAGER', 'CUSTOMER_CARE', 'TECHNICAL_SUPPORT'];
  const TRIGGERS = ['RISK_THRESHOLD', 'MONITORING_BREACH', 'COMPLAINT', 'MANUAL', 'REACTIVATION'];
  const CAUSES = ['REP_DEPARTURE', 'RELATIONSHIP_GAP', 'PRICING_POLICY', 'SERVICE_ISSUE', 'DELIVERY_ISSUE', 'QUALITY_ISSUE', 'PAYMENT_TERMS', 'COMPETITOR', 'OTHER'];
  const ACTION_TYPES = ['MGMT_VISIT', 'POLICY_REVIEW', 'TECH_SUPPORT', 'DEALER_TRAINING', 'LOYALTY_BENEFIT', 'SERVICE_IMPROVEMENT', 'SENIOR_ENGAGEMENT'];
  const OWNER_ROLES = ['MANAGER', 'PRIMARY', 'CUSTOMER_CARE', 'TECHNICAL_SUPPORT', 'DIRECTOR'];
  const OUTCOMES = ['RETAINED', 'AT_RISK', 'CHURNED'];
  const SEVERITY = { PRIMARY_REMOVED: 'bad', PRIMARY_CHANGED: 'warn', BACKUP_MISSING: 'warn', OFFBOARDING_INITIATED: 'bad', COMPLAINT_LOGGED: 'warn', REVENUE_DECLINE: 'bad', QUALITY_COMPLAINT: 'bad', COMPLAINT_ESCALATED: 'bad', RETENTION_CASE_CREATED: 'warn', DEALER_CHURNED: 'bad', INACTIVITY: 'warn', LICENSE_EXPIRY: 'warn' };
  const LEVEL_KIND = { LOW: 'good', MEDIUM: 'warn', HIGH: 'bad', CRITICAL: 'bad', HEALTHY: 'good', WATCH: 'warn', AT_RISK: 'bad' };
  const DAY = 864e5;

  const rank = (level) => LEVELS.indexOf(level);
  const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));
  const since = (days) => new Date(Date.now() - days * DAY).toISOString();
  const weights = () => P.setting('riskWeights', WEIGHTS);
  const thresholds = () => P.setting('riskLevels', { MEDIUM: 40, HIGH: 60, CRITICAL: 80 });
  const levelOf = (score) => { const t = thresholds(); return score >= t.CRITICAL ? 'CRITICAL' : score >= t.HIGH ? 'HIGH' : score >= t.MEDIUM ? 'MEDIUM' : 'LOW'; };
  const healthOf = (score) => { const t = P.setting('healthLevels', { HEALTHY: 70, WATCH: 50, AT_RISK: 30 }); return score >= t.HEALTHY ? 'HEALTHY' : score >= t.WATCH ? 'WATCH' : score >= t.AT_RISK ? 'AT_RISK' : 'CRITICAL'; };
  const canRead = () => P.canAny(['risk.read', 'risk.read_own']);
  const assessable = (d) => !['LEAD', 'VERIFYING', 'ARCHIVED'].includes(d.status);
  const activeMember = (userId) => { const m = P.membership(userId); return !!m && m.status === 'ACTIVE'; };
  const leaving = (userId) => { const m = P.membership(userId); return !m || m.status !== 'ACTIVE' || !!m.restricted || !!P.find('offboardingCases', (c) => c.userId === userId && !['COMPLETED', 'CANCELLED'].includes(c.status)); };
  const touchpoints = (dealerId, days) => { const from = since(days); return P.where('relationshipTouchpoints', (t) => t.dealerAccountId === dealerId && t.occurredAt >= from); };
  const lastTouchDays = (dealerId) => { const at = P.where('relationshipTouchpoints', (t) => t.dealerAccountId === dealerId).map((t) => t.occurredAt).sort().pop(); return at ? Math.max(0, Math.floor((Date.now() - new Date(at)) / DAY)) : null; };
  const primaryChanges = (dealerId, days) => P.where('salesAssignments', (a) => a.dealerAccountId === dealerId && a.role === 'PRIMARY' && a.status === 'ENDED' && a.effectiveTo >= P.days(-days)).length;
  const hasRole = (dealerId, role) => P.svc.dealer.activeAssignments(dealerId).some((a) => a.role === role);
  const fmtParam = (k, v) => (Array.isArray(v) ? v.map((x) => P.ts(x)).join(', ') || P.t('c.none') : /Amt$/.test(k) ? P.fmt.money(v) : k === 'productId' ? P.labelOf('products', v) : v);
  const fmtParams = (params) => { const out = {}; for (const k in params || {}) out[k] = fmtParam(k, params[k]); return out; };
  const explain = (e) => (e ? P.t(e[0], fmtParams(e[1])) : '');
  const denied = (perm) => UI.page({ title: P.t('err.FORBIDDEN_TITLE'), body: UI.section(null, UI.empty(P.t('err.FORBIDDEN', { perm }))) });
  const userCol = (name) => ({ key: name, label: () => P.tf(name), render: (r) => P.userName(r[name]), text: (r) => P.userName(r[name]) });

  // ---- relationship dependency score (spec 7.2) ---------------------------
  const F = {
    singleContact(d) {
      const people = [...new Set(P.where('relationshipContacts', (x) => x.dealerAccountId === d.id).map((x) => x.internalUserId))].filter(activeMember);
      const n = people.length;
      return { value: [100, 100, 55, 25][n] || 0, explain: n === 1 ? ['risk.x.single1', { name: P.userName(people[0]) }] : ['risk.x.singleN', { n }], inputs: { internalPeople: n } };
    },
    coverage(d) {
      const cov = P.dnm.coverage(d.id);
      return { value: clamp((1 - cov.ratio) * 100), explain: cov.missing.length ? ['risk.x.coverageMissing', { roles: cov.missing }] : ['risk.x.coverageFull', {}], inputs: { coverageRatio: Math.round(cov.ratio * 100) / 100, missingRoles: cov.missing } };
    },
    corporate(d) {
      const primary = P.svc.dealer.primary(d.id);
      const n = touchpoints(d.id, 365).filter((t) => !primary || t.performedBy !== primary.assigneeUserId).length;
      const m = P.svc.dealer.activeAssignments(d.id).filter((a) => CORPORATE_ROLES.includes(a.role)).length;
      return { value: clamp(100 - 25 * n - 25 * m), explain: ['risk.x.corporate', { n, m }], inputs: { corporateTouchpoints: n, corporateRoles: m } };
    },
    digital(d) {
      const users = P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m && m.status === 'ACTIVE' && m.dealerAccountId === d.id; }).length;
      const reachable = P.where('dealerContacts', (c) => c.dealerAccountId === d.id && (c.consent || []).some((x) => x === 'zalo' || x === 'email')).length;
      const on = !!d.portalActive;
      return { value: on ? (users ? 0 : 50) : reachable ? 75 : 100, explain: [on ? (users ? 'risk.x.digitalOn' : 'risk.x.digitalNoUser') : reachable ? 'risk.x.digitalOff' : 'risk.x.digitalNone', {}], inputs: { portalActive: on, portalUsers: users } };
    },
    concentration(d) {
      const con = P.dnm.concentration(d.id);
      const inputs = { concentrationShare: Math.round(con.share * 100), interactions12m: con.total };
      if (con.total < 3) return { value: 50, explain: ['risk.x.concentrationFew', { n: con.total }], inputs };
      return { value: clamp((con.share - 0.5) * 200), explain: ['risk.x.concentration', { pct: Math.round(con.share * 100), name: P.userName(con.topUserId) }], inputs };
    },
    backup(d) {
      const has = hasRole(d.id, 'BACKUP');
      const optional = d.classification === 'STANDARD';
      return { value: has ? 0 : optional ? 50 : 100, explain: [has ? 'risk.x.backupOk' : optional ? 'risk.x.backupOptional' : 'risk.x.backupNone', {}], inputs: { hasBackup: has } };
    },
    continuity(d) {
      const primary = P.svc.dealer.primary(d.id);
      if (!primary) return { value: 100, explain: ['risk.x.noPrimary', {}], inputs: { primaryUserId: null } };
      const userId = primary.assigneeUserId;
      if (leaving(userId)) return { value: 100, explain: ['risk.x.leaving', { name: P.userName(userId) }], inputs: { primaryUserId: userId, primaryLeaving: true } };
      const changes = primaryChanges(d.id, 365), days = lastTouchDays(d.id);
      const overdue = P.where('relationshipCommitments', (c) => c.dealerAccountId === d.id && c.status === 'OVERDUE').length;
      return { value: clamp(35 * changes + (days == null || days > 45 ? 30 : 0) + 15 * Math.min(2, overdue)), explain: ['risk.x.continuity', { changes, days: days == null ? '—' : days, overdue }], inputs: { primaryUserId: userId, primaryLeaving: false, primaryChanges12m: changes, daysSinceInteraction: days, overdueCommitments: overdue } };
    },
  };
  function weigh(parts, table) {
    const total = P.sum(parts, (p) => table[p.key] || 0) || 1;
    for (const p of parts) { p.weight = table[p.key] || 0; p.contribution = Math.round(((p.value * p.weight) / total) * 10) / 10; }
    return Math.round(P.sum(parts, (p) => (p.value * p.weight) / total));
  }
  function dependency(dealerId) {
    const d = P.get('dealerAccounts', dealerId);
    if (!d) P.fail('NOT_FOUND');
    const table = weights();
    const factors = Object.keys(F).map((key) => Object.assign({ key }, F[key](d)));
    const score = weigh(factors, table);
    return { dealerAccountId: dealerId, modelVersion: MODEL, score, level: levelOf(score), factors, weights: table, thresholds: thresholds() };
  }

  // ---- dealer health (spec 7.3) -------------------------------------------
  function revenueTrend(dealerId) {
    const months = P.svc.rev.monthly(dealerId, 7).slice(0, 6);
    const prior = P.sum(months.slice(0, 3), 'revenue') / 3, recent = P.sum(months.slice(3), 'revenue') / 3;
    return { series: months.map((m) => m.revenue), prior, recent, change: prior ? (recent - prior) / prior : 0 };
  }
  const H = {
    commercial(d) {
      const t = revenueTrend(d.id), pct = Math.round(t.change * 100);
      const cancelled = P.where('salesOrders', (o) => o.dealerAccountId === d.id && o.status === 'CANCELLED' && o.orderDate >= P.days(-90)).length;
      const source = P.find('salesSummaries', (s) => s.dealerAccountId === d.id) ? 'IMPORT' : 'LIVE';
      const none = !t.prior && !t.recent;
      return { value: none ? 50 : clamp(Math.min(100, 100 + t.change * 200) - 10 * cancelled), explain: none ? ['risk.h.commercialNone', {}] : ['risk.h.commercial', { pct, cancelled }], source, inputs: { revenueChangePct: pct, cancelledOrders: cancelled } };
    },
    engagement(d) {
      const days = lastTouchDays(d.id), n = touchpoints(d.id, 90).length;
      const base = days == null ? 0 : days <= 14 ? 100 : 100 - ((days - 14) * 100) / 76;
      return { value: clamp(base + (d.portalActive ? 10 : 0)), explain: days == null ? ['risk.h.engagementNone', {}] : ['risk.h.engagement', { days, n }], source: 'LIVE', inputs: { interactions90: n } };
    },
    relationship(d) {
      const primary = P.svc.dealer.primary(d.id);
      const changes = primaryChanges(d.id, 180);
      const gone = !!primary && leaving(primary.assigneeUserId);
      const why = !primary ? ['risk.x.noPrimary', {}] : gone ? ['risk.x.leaving', { name: P.userName(primary.assigneeUserId) }] : ['risk.h.relationship', { changes }];
      return { value: clamp(100 - (primary ? 0 : 60) - 30 * changes - (gone ? 50 : 0)), explain: why, source: 'LIVE', inputs: {} };
    },
    service(d) {
      const cases = P.where('serviceCases', (c) => c.dealerAccountId === d.id);
      const open = cases.filter((c) => !['RESOLVED', 'CLOSED'].includes(c.status));
      const late = open.filter((c) => c.slaDueAt && c.slaDueAt < P.now()).length;
      const from = since(180);
      const quality = cases.filter((c) => ['PRODUCT_QUALITY', 'ADVERSE_EVENT'].includes(c.category) && c.createdAt >= from).length;
      const sat = P.svc.engage && P.svc.engage.satisfaction ? P.svc.engage.satisfaction(d.id) : null;
      const base = clamp(100 - 15 * open.length - 20 * late - 15 * quality);
      return { value: sat == null ? base : clamp(base * 0.6 + sat * 0.4), explain: ['risk.h.service', { open: open.length, late, quality, sat: sat == null ? '—' : sat }], source: 'LIVE', inputs: { openCases: open.length, overdueCases: late, qualityComplaints: quality, satisfaction: sat } };
    },
    fulfilment(d) {
      const from = since(180);
      const complaints = P.where('serviceCases', (c) => c.dealerAccountId === d.id && c.category === 'DELIVERY' && c.createdAt >= from).length;
      const deliveries = P.where('deliveries', (x) => x.dealerAccountId === d.id);
      const failed = deliveries.filter((x) => ['FAILED', 'RETURNED'].includes(x.status)).length;
      return { value: clamp(100 - 25 * complaints - 30 * failed), explain: ['risk.h.fulfilment', { complaints, failed }], source: deliveries.length ? 'LIVE' : 'IMPORT', inputs: { deliveryComplaints: complaints, failedDeliveries: failed } };
    },
    financial(d) {
      const exposure = P.svc.fin.exposure(d.id), overdue = P.svc.fin.overdue(d.id);
      const value = clamp(100 - (exposure ? (overdue / exposure) * 70 : 0) - (d.creditLimit && exposure > d.creditLimit ? 30 : 0));
      return { value, explain: ['risk.h.financial', { exposureAmt: exposure, overdueAmt: overdue }], source: 'LIVE', inputs: { exposure, overdue, creditLimit: d.creditLimit || 0 } };
    },
    concentration(d) {
      const con = P.dnm.concentration(d.id), pct = Math.round(con.share * 100);
      return { value: con.total < 3 ? 50 : clamp(100 - (con.share - 0.5) * 200), explain: ['risk.h.concentration', { pct }], source: 'LIVE', inputs: {} };
    },
    // only while the dealer's shop shares sell-out; falling sell-out shows before falling orders
    sellOut(d) {
      const r = P.svc.retail && P.svc.retail.sellOutReport(P.session.tenantId, d.id);
      if (!r || !r.sellOut || r.change == null) return null;
      const pct = Math.round(r.change * 100);
      return { value: clamp(100 + r.change * 200), explain: ['risk.h.sellOut', { pct }], source: 'SHARED', inputs: { sellOutChangePct: pct } };
    },
  };
  function health(dealerId) {
    const d = P.get('dealerAccounts', dealerId);
    if (!d) P.fail('NOT_FOUND');
    const dimensions = Object.keys(H).map((key) => { const x = H[key](d); return x && Object.assign({ key }, x); }).filter(Boolean);
    const score = weigh(dimensions, P.setting('healthWeights', HEALTH_WEIGHTS));
    return { score, status: healthOf(score), dimensions };
  }
  const recommend = (dep, hl) => dep.factors.filter((f) => f.value >= 60).map((f) => 'risk.act.' + f.key).concat(hl.dimensions.filter((x) => x.value < 50).map((x) => 'risk.act.h.' + x.key));

  // ---- versioned assessments ----------------------------------------------
  const latest = (dealerId) => P.find('dealerRiskAssessments', (a) => a.dealerAccountId === dealerId);
  const latestMap = () => { const map = {}; for (const a of P.all('dealerRiskAssessments')) if (!map[a.dealerAccountId]) map[a.dealerAccountId] = a; return map; };
  const activeOverride = (dealerId) => P.find('dealerRiskOverrides', (o) => o.dealerAccountId === dealerId && o.status === 'ACTIVE');
  const factorValue = (a, key) => ((a.factors || []).find((f) => f.key === key) || { value: 0 }).value;
  function linkEvents(dealerId, row) {
    for (const e of P.where('riskEvents', (x) => x.dealerAccountId === dealerId && !x.assessmentId)) e.assessmentId = row.id;
    return row;
  }
  // an assessment only records and informs; it never changes status, credit, pricing or assignments
  function assess(dealerId, opts) {
    opts = opts || {};
    const dealer = P.get('dealerAccounts', dealerId);
    if (!dealer) P.fail('NOT_FOUND');
    const dep = dependency(dealerId), hl = health(dealerId), prev = latest(dealerId), ov = activeOverride(dealerId);
    const level = ov ? ov.level : dep.level;
    if (prev && opts.onlyIfChanged && prev.score === dep.score && prev.level === level && prev.health.score === hl.score) return linkEvents(dealerId, prev);
    const inputs = Object.assign({ weights: dep.weights, thresholds: dep.thresholds }, ...dep.factors.map((f) => f.inputs), ...hl.dimensions.map((x) => x.inputs));
    const row = P.insert('dealerRiskAssessments', {
      dealerAccountId: dealerId, assessedAt: P.now(), modelVersion: MODEL, assessmentVersion: prev ? prev.assessmentVersion + 1 : 1, trigger: opts.trigger || 'MANUAL', inputs,
      score: dep.score, computedLevel: dep.level, level, overridden: !!ov, overrideReason: ov ? ov.reason : null, factors: dep.factors, health: hl, recommendedActions: recommend(dep, hl), createdBy: opts.silent ? 'system' : P.session.userId,
    });
    linkEvents(dealerId, row);
    const from = dealer.riskLevel;
    if (from !== level) P.update('dealerAccounts', dealerId, { riskLevel: level });
    if (opts.silent) return row;
    P.audit('RISK_ASSESSED', 'dealerAccount', dealerId, { assessmentId: row.id, score: dep.score, level, trigger: row.trigger });
    if (from !== level) P.emit('DealerRiskChanged', { dealerAccountId: dealerId, from, to: level });
    if (rank(level) >= rank('HIGH') && rank(from) < rank('HIGH')) thresholdCrossed(dealer, row);
    return row;
  }
  const managersOf = (dealer) => [...new Set([managerFor(dealer)].concat(P.usersWithRole('SALES_DIRECTOR').map((u) => u.id)))].filter(Boolean);
  function thresholdCrossed(dealer, row) {
    P.notify({ to: managersOf(dealer), key: 'ntf.riskThreshold', params: { dealer: dealer.name, score: row.score }, link: P.href('dealerAccount', dealer.id) });
    const rc = openCase({ dealerAccountId: dealer.id, trigger: 'RISK_THRESHOLD', summaryKey: 'rc.auto.threshold', summaryParams: { score: row.score }, sourceType: 'dealerRiskAssessment', sourceId: row.id });
    row.retentionCaseId = rc.id;
  }
  function endOverride(dealerId) {
    const ov = activeOverride(dealerId);
    if (ov) P.update('dealerRiskOverrides', ov.id, { status: 'CLEARED', clearedAt: P.now(), clearedBy: P.session.userId });
    return ov;
  }
  function override(dealerId, level, reason) {
    P.requireCan('risk.override');
    const d = P.get('dealerAccounts', dealerId);
    if (!d || !P.canSeeDealer(dealerId)) P.fail('NOT_FOUND');
    if (!LEVELS.includes(level)) P.fail('RISK_LEVEL_INVALID');
    const why = String(reason || '').trim();
    if (!why) P.fail('RISK_OVERRIDE_REASON');
    endOverride(dealerId);
    const computed = dependency(dealerId).level;
    P.insert('dealerRiskOverrides', { dealerAccountId: dealerId, level, computedLevel: computed, reason: why, status: 'ACTIVE', overriddenBy: P.session.userId, overriddenAt: P.now() });
    P.audit('RISK_OVERRIDDEN', 'dealerAccount', dealerId, { from: d.riskLevel, to: level, computed, reason: why });
    record('RISK_OVERRIDDEN', dealerId, null, { level: [level], name: P.userName(P.session.userId) });
    return assess(dealerId, { trigger: 'RISK_OVERRIDDEN' });
  }
  function clearOverride(dealerId) {
    P.requireCan('risk.override');
    if (!endOverride(dealerId)) P.fail('NOT_FOUND');
    P.audit('RISK_OVERRIDE_CLEARED', 'dealerAccount', dealerId);
    return assess(dealerId, { trigger: 'OVERRIDE_CLEARED' });
  }
  function assessAll() {
    P.requireCan('risk.assess');
    const rows = P.where('dealerAccounts', (d) => P.canSeeDealer(d.id) && assessable(d));
    for (const d of rows) assess(d.id, { trigger: 'MANUAL' });
    return rows.length;
  }

  // ---- risk events --------------------------------------------------------
  function record(type, dealerAccountId, msg, details) {
    return P.insert('riskEvents', { type, dealerAccountId, severity: SEVERITY[type] || 'info', occurredAt: P.now(), sourceEvent: msg ? msg.eventType : null, sourceEventId: msg ? msg.id : null, correlationId: (msg && msg.correlationId) || P.trace.current(), details: details || {}, assessmentId: null });
  }
  function signal(type, dealerAccountId, msg, details) {
    const d = P.get('dealerAccounts', dealerAccountId);
    if (!d) return null;
    const ev = record(type, dealerAccountId, msg, details);
    if (assessable(d)) assess(d.id, { trigger: type, onlyIfChanged: true });
    return ev;
  }
  const assignmentEvent = (p) => (p.role === 'PRIMARY' ? (p.assigneeUserId ? 'PRIMARY_CHANGED' : 'PRIMARY_REMOVED') : p.role === 'BACKUP' ? (p.assigneeUserId ? 'BACKUP_ASSIGNED' : 'BACKUP_MISSING') : 'ASSIGNMENT_CHANGED');
  P.on('DealerAssignmentChanged', (p, msg) => signal(assignmentEvent(p), p.dealerAccountId, msg, { name: p.assigneeUserId ? P.userName(p.assigneeUserId) : '', role: [p.role] }));
  P.on('OffboardingStarted', (p, msg) => { for (const a of P.svc.dealer.portfolio(p.userId)) signal('OFFBOARDING_INITIATED', a.dealerAccountId, msg, { name: P.userName(p.userId), role: [a.role] }); });
  P.on('TouchpointRecorded', (p, msg) => signal(p.type === 'COMPLAINT' ? 'COMPLAINT_LOGGED' : 'INTERACTION', p.dealerAccountId, msg, { kind: [p.type], touchpointId: p.touchpointId }));
  P.on('CustomerInvoicePosted', (p, msg) => {
    const pct = Math.round(revenueTrend(p.dealerAccountId).change * 100);
    const down = pct <= -P.setting('revenueDeclinePct', 25);
    signal(down ? 'REVENUE_DECLINE' : 'PURCHASE', p.dealerAccountId, msg, { invoiceId: p.invoiceId, totalAmt: p.total, pct: down ? -pct : pct });
  });
  P.on('QualityComplaintRaised', (p, msg) => signal('QUALITY_COMPLAINT', p.dealerAccountId, msg, { caseId: p.caseId, productId: p.productId, lotId: p.lotId }));
  P.on('ServiceCaseEscalated', (p, msg) => signal('COMPLAINT_ESCALATED', p.dealerAccountId, msg, { caseId: p.caseId, level: p.level }));
  P.on('DealerChurned', (p, msg) => signal('DEALER_CHURNED', p.id, msg, {}));

  // ---- retention cases ----------------------------------------------------
  const liveCase = (dealerId) => P.find('retentionCases', (c) => c.dealerAccountId === dealerId && c.status !== 'CLOSED');
  const managerFor = (dealer) => {
    const t = P.get('territories', dealer.territoryId), p = P.svc.dealer.primary(dealer.id);
    return (t && t.managerUserId) || (p && (P.user(p.assigneeUserId) || {}).managerId) || (P.usersWithRole('SALES_DIRECTOR')[0] || {}).id || null;
  };
  const riskSnap = (dealerId) => { const a = latest(dealerId); return a ? { score: a.score, level: a.level, health: a.health.score, assessmentId: a.id } : null; };
  const suggestFor = (trigger) => P.find('retentionPlaybooks', (p) => p.status === 'ACTIVE' && (p.triggers || []).includes(trigger));
  function announceCase(rc) {
    const dealer = P.labelOf('dealerAccounts', rc.dealerAccountId);
    record('RETENTION_CASE_CREATED', rc.dealerAccountId, null, { no: rc.no, retentionCaseId: rc.id });
    P.notify({ to: rc.responsibleManagerId, key: 'ntf.retentionCase', params: { no: rc.no, dealer }, link: P.href('retentionCase', rc.id) });
    P.emit('RetentionCaseCreated', { retentionCaseId: rc.id, dealerAccountId: rc.dealerAccountId, trigger: rc.trigger });
  }
  // system-opened case; returns the live case when the dealer already has one
  function openCase(v) {
    const dealer = P.get('dealerAccounts', v.dealerAccountId);
    if (!dealer) P.fail('NOT_FOUND');
    const existing = liveCase(dealer.id);
    if (existing) return existing;
    const pb = suggestFor(v.trigger);
    const by = v.manual ? P.session.userId : 'system';
    const rc = P.insert('retentionCases', {
      no: P.nextNo('RC'), dealerAccountId: dealer.id, trigger: v.trigger, summary: v.summary || null, summaryKey: v.summaryKey || null, summaryParams: v.summaryParams || null, sourceType: v.sourceType || null, sourceId: v.sourceId || null,
      responsibleManagerId: managerFor(dealer), suggestedPlaybookId: pb ? pb.id : null, dueDate: P.days(30), actions: [], riskAtOpen: riskSnap(dealer.id), status: 'OPEN', createdBy: by, statusHistory: [{ status: 'OPEN', at: P.now(), by, cmd: 'create' }],
    });
    P.audit('RETENTIONCASE.AUTO_CREATE', 'retentionCase', rc.id, { trigger: v.trigger, sourceType: v.sourceType, sourceId: v.sourceId });
    announceCase(rc);
    return rc;
  }
  const ownerFor = (role, rc) => {
    const assigned = (r) => (P.svc.dealer.activeAssignments(rc.dealerAccountId).find((a) => a.role === r) || {}).assigneeUserId;
    const care = P.usersWithRole('DEALER_CARE').map((u) => u.id);
    const pick = { MANAGER: rc.responsibleManagerId, PRIMARY: assigned('PRIMARY'), CUSTOMER_CARE: assigned('CUSTOMER_CARE') || care[0], TECHNICAL_SUPPORT: assigned('TECHNICAL_SUPPORT') || care[1] || care[0], DIRECTOR: (P.usersWithRole('SALES_DIRECTOR')[0] || {}).id };
    return pick[role] || rc.responsibleManagerId || null;
  };
  const buildActions = (pb, rc) => pb.actions.map((a, i) => ({ id: P.id('act'), seq: (rc.actions || []).length + i + 1, type: a.type, title: a.title, ownerUserId: ownerFor(a.ownerRole, rc), dueDate: P.days(a.offsetDays || 0), status: 'PENDING', playbookId: pb.id }));
  const openActions = (r) => (r.actions || []).filter((a) => ['PENDING', 'IN_PROGRESS'].includes(a.status));
  const finished = (r) => (r.actions || []).length - openActions(r).length;
  const late = (a) => ['PENDING', 'IN_PROGRESS'].includes(a.status) && a.dueDate < P.today();
  const takeAction = (r, id, states) => { const a = (r.actions || []).find((x) => x.id === id); if (!a || !states.includes(a.status)) P.fail('RETENTION_ACTION_STATE'); return a; };
  const summaryText = (r) => r.summary || (r.summaryKey ? P.t(r.summaryKey, r.summaryParams) : '');
  const snapText = (s) => (s ? P.t('rc.riskText', { score: s.score, level: P.ts(s.level), health: s.health }) : null);
  const managerOptions = () => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m.status === 'ACTIVE' && P.rolesCan(m.roles, 'retention.assign'); }).map((u) => ({ value: u.id, label: u.name }));
  const staffOptions = () => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m.status === 'ACTIVE' && m.type === 'EMPLOYEE'; }).map((u) => ({ value: u.id, label: u.name }));
  const actionPicker = (r, states) => ({ name: 'actionId', type: 'select', required: true, options: (r.actions || []).filter((a) => states.includes(a.status)).map((a) => ({ value: a.id, label: a.seq + '. ' + P.L(a.title) })) });
  const pickedAction = () => ({ actionId: P.vs('rc.action', null) });
  const runOnAction = (r, a, cmd) => { P.vsSet('rc.action', a.id); P.runCommand('retentionCase', cmd, r); };

  function actionTable(r) {
    const can = r.status === 'IN_PROGRESS' && P.can('retention.update');
    return UI.table({ key: 'rca:' + r.id, search: false, pageSize: 50, rows: r.actions || [], rowClass: (a) => (late(a) ? 'row-bad' : ''), cols: [
      { key: 'seq', label: '#' },
      { key: 'type', label: () => P.tf('type'), render: (a) => UI.badge(a.type, null, 'neutral') },
      { key: 'title', label: () => P.tf('actionId'), render: (a) => [P.L(a.title), a.result ? h('div', { class: 'hint' }, a.result) : null] },
      { key: 'ownerUserId', label: () => P.tf('ownerRole'), render: (a) => P.userName(a.ownerUserId) },
      { key: 'dueDate', label: () => P.tf('dueDate'), render: (a) => [P.fmt.date(a.dueDate), late(a) ? [' ', UI.badge('OVERDUE', P.t('rc.late'))] : null] },
      { key: 'status', label: () => P.tf('status'), render: (a) => UI.badge(a.status) },
      { key: 'x', label: '', render: (a) => (can && ['PENDING', 'IN_PROGRESS'].includes(a.status) ? h('div', { class: 'actions' },
        a.status === 'PENDING' ? UI.btn(P.t('rc.begin'), () => runOnAction(r, a, 'startAction'), 'ghost') : null,
        UI.btn(P.t('rc.done'), () => runOnAction(r, a, 'completeAction'), 'primary'), UI.btn(P.t('rc.skip'), () => runOnAction(r, a, 'skipAction'), 'ghost')) : '') },
    ] });
  }

  P.entity({
    key: 'retentionCase', collection: 'retentionCases', path: 'retention-cases', nav: { section: 'crp', order: 4 }, subtitle: 'rc.sub', number: { field: 'no', prefix: 'RC' },
    perm: { read: 'retention.read', create: 'retention.create', update: 'retention.update' },
    title: (r) => r.no + ' — ' + P.labelOf('dealerAccounts', r.dealerAccountId), sub: summaryText, scope: (r) => P.canSeeDealer(r.dealerAccountId),
    statusField: 'status', initial: 'OPEN', states: ['OPEN', 'IN_PROGRESS', 'RETAINED', 'CLOSED'], editable: (r) => ['OPEN', 'IN_PROGRESS'].includes(r.status),
    rowClass: (r) => (r.status !== 'CLOSED' && r.dueDate < P.today() ? 'row-warn' : ''),
    columns: ['no', 'dealerAccountId', 'trigger', 'rootCause', userCol('responsibleManagerId'), { key: 'progress', label: () => P.t('rc.progress'), render: (r) => finished(r) + ' / ' + (r.actions || []).length }, 'dueDate', 'status'],
    fields: [
      { name: 'no', auto: true },
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, noEdit: true, filter: (d) => P.canSeeDealer(d.id) && assessable(d) },
      { name: 'trigger', type: 'select', options: TRIGGERS, auto: true },
      { name: 'summary', type: 'textarea', required: true, render: summaryText },
      { name: 'responsibleManagerId', type: 'select', options: managerOptions, render: (r) => P.userName(r.responsibleManagerId) },
      { name: 'dueDate', type: 'date', required: true, default: () => P.days(30) },
      { name: 'rootCause', type: 'select', options: CAUSES, auto: true }, { name: 'rootCauseNote', auto: true },
      { name: 'playbookId', type: 'ref', collection: 'retentionPlaybooks', auto: true },
      { name: 'outcome', type: 'select', options: OUTCOMES, auto: true, badge: true }, { name: 'outcomeNote', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    defaults: () => ({ trigger: 'MANUAL' }),
    beforeCreate: (v) => {
      const dealer = P.get('dealerAccounts', v.dealerAccountId);
      if (!dealer || !P.canSeeDealer(dealer.id)) P.fail('NOT_FOUND');
      const live = liveCase(dealer.id);
      if (live) P.fail('RETENTION_CASE_OPEN', { no: live.no });
      const pb = suggestFor(v.trigger || 'MANUAL');
      Object.assign(v, { trigger: v.trigger || 'MANUAL', actions: [], riskAtOpen: riskSnap(dealer.id), responsibleManagerId: v.responsibleManagerId || managerFor(dealer), suggestedPlaybookId: pb ? pb.id : null });
    },
    afterCreate: announceCase,
    banner: (r) => [UI.note(P.t('rc.noPunitive')), r.suggestedPlaybookId && !r.playbookId && r.status === 'OPEN' ? UI.note(P.t('rc.suggested', { name: P.labelOf('retentionPlaybooks', r.suggestedPlaybookId) }), 'warn') : null],
    extraKv: (r) => [[P.t('rc.riskAtOpen'), snapText(r.riskAtOpen)], [P.t('rc.riskAtClose'), snapText(r.riskAtClose)], [P.t('rc.progress'), finished(r) + ' / ' + (r.actions || []).length]],
    overview: (r) => UI.section(P.t('rc.actions'), actionTable(r)),
    commands: [
      { name: 'diagnose', from: ['OPEN', 'IN_PROGRESS'], perm: 'retention.update',
        form: [{ name: 'rootCause', type: 'select', options: CAUSES, required: true }, { name: 'rootCauseNote', type: 'textarea' }, { name: 'responsibleManagerId', type: 'select', options: managerOptions, required: true }],
        values: (r) => ({ rootCause: r.rootCause, rootCauseNote: r.rootCauseNote, responsibleManagerId: r.responsibleManagerId }),
        run: (r, i) => { Object.assign(r, { rootCause: i.rootCause, rootCauseNote: i.rootCauseNote || null, responsibleManagerId: i.responsibleManagerId }); P.notify({ to: i.responsibleManagerId, key: 'ntf.retentionCase', params: { no: r.no, dealer: P.labelOf('dealerAccounts', r.dealerAccountId) }, link: P.href('retentionCase', r.id) }); } },
      { name: 'applyPlaybook', from: ['OPEN', 'IN_PROGRESS'], perm: 'retention.update',
        form: [{ name: 'playbookId', type: 'ref', collection: 'retentionPlaybooks', required: true, filter: (p) => p.status === 'ACTIVE' }], values: (r) => ({ playbookId: r.suggestedPlaybookId }),
        guard: (r, i) => { const pb = P.get('retentionPlaybooks', i.playbookId); if (!pb || pb.status !== 'ACTIVE') P.fail('PLAYBOOK_INACTIVE'); if ((r.actions || []).some((a) => a.playbookId === pb.id)) P.fail('DUPLICATE', { what: P.L(pb.name) }); },
        run: (r, i) => { const pb = P.get('retentionPlaybooks', i.playbookId); r.actions = (r.actions || []).concat(buildActions(pb, r)); r.playbookId = pb.id; } },
      { name: 'addAction', from: ['OPEN', 'IN_PROGRESS'], perm: 'retention.update',
        form: [{ name: 'type', type: 'select', options: ACTION_TYPES, required: true }, { name: 'title', type: 'i18n', required: true }, { name: 'ownerUserId', type: 'select', options: staffOptions, required: true }, { name: 'dueDate', type: 'date', required: true, default: () => P.days(7) }],
        run: (r, i) => { r.actions = (r.actions || []).concat([{ id: P.id('act'), seq: (r.actions || []).length + 1, type: i.type, title: i.title, ownerUserId: i.ownerUserId, dueDate: i.dueDate, status: 'PENDING', playbookId: null }]); } },
      { name: 'start', from: ['OPEN'], to: 'IN_PROGRESS', perm: 'retention.update', primary: true,
        guard: (r) => { if (!r.rootCause || !r.responsibleManagerId) P.fail('RETENTION_NO_ROOT_CAUSE'); if (!(r.actions || []).length) P.fail('RETENTION_NO_ACTIONS'); } },
      { name: 'startAction', from: ['IN_PROGRESS'], perm: 'retention.update', show: (r) => (r.actions || []).some((a) => a.status === 'PENDING'), form: (r) => [actionPicker(r, ['PENDING'])], values: pickedAction,
        run: (r, i) => { Object.assign(takeAction(r, i.actionId, ['PENDING']), { status: 'IN_PROGRESS', startedAt: P.now() }); } },
      { name: 'completeAction', from: ['IN_PROGRESS'], perm: 'retention.update', show: (r) => openActions(r).length > 0, form: (r) => [actionPicker(r, ['PENDING', 'IN_PROGRESS']), { name: 'result', type: 'textarea', required: true }], values: pickedAction,
        run: (r, i) => { Object.assign(takeAction(r, i.actionId, ['PENDING', 'IN_PROGRESS']), { status: 'DONE', result: i.result, completedAt: P.now(), completedBy: P.session.userId }); } },
      { name: 'skipAction', from: ['IN_PROGRESS'], perm: 'retention.update', reason: true, show: (r) => openActions(r).length > 0, form: (r) => [actionPicker(r, ['PENDING', 'IN_PROGRESS'])], values: pickedAction,
        guard: (r, i) => { if (!String(i.reason || '').trim()) P.fail('REQUIRED'); },
        run: (r, i) => { Object.assign(takeAction(r, i.actionId, ['PENDING', 'IN_PROGRESS']), { status: 'SKIPPED', result: i.reason, completedAt: P.now(), completedBy: P.session.userId }); } },
      { name: 'recordOutcome', from: ['IN_PROGRESS'], to: (r, i) => i.outcome, perm: 'retention.update', primary: true,
        form: [{ name: 'outcome', type: 'select', options: OUTCOMES, required: true }, { name: 'outcomeNote', type: 'textarea', required: true }],
        guard: (r, i) => { if (!OUTCOMES.includes(i.outcome)) P.fail('OUTCOME_INVALID'); const n = openActions(r).length; if (i.outcome === 'RETAINED' && n) P.fail('RETENTION_ACTIONS_OPEN', { n }); },
        run: (r, i) => { Object.assign(r, { outcome: i.outcome, outcomeNote: i.outcomeNote || null, outcomeAt: P.now() }); P.emit('RetentionOutcomeRecorded', { retentionCaseId: r.id, dealerAccountId: r.dealerAccountId, outcome: i.outcome }); } },
      { name: 'reopen', from: ['AT_RISK'], to: 'IN_PROGRESS', perm: 'retention.update', reason: true },
      { name: 'close', from: OUTCOMES, to: 'CLOSED', perm: 'retention.approve', primary: true, confirm: true,
        run: (r) => { const a = assess(r.dealerAccountId, { trigger: 'CASE_CLOSED' }); Object.assign(r, { riskAtClose: { score: a.score, level: a.level, health: a.health.score, assessmentId: a.id }, closedAt: P.now() }); } },
      { name: 'reactivateDealer', from: ['RETAINED'], perm: 'dealer.update', reason: true,
        show: (r) => r.trigger === 'REACTIVATION' && ['CHURNED', 'INACTIVE'].includes((P.get('dealerAccounts', r.dealerAccountId) || {}).status),
        guard: (r) => { if (!P.svc.dealer.primary(r.dealerAccountId)) P.fail('NO_PRIMARY'); },
        run: (r, i) => { const d = P.get('dealerAccounts', r.dealerAccountId); const to = d.status === 'CHURNED' ? 'REACTIVATED' : 'ACTIVE'; P.setStatus('dealerAccounts', d.id, to, 'reactivate', i.reason); P.audit('DEALERACCOUNT.REACTIVATE', 'dealerAccount', d.id, { retentionCaseId: r.id, reason: i.reason }); P.emit('DealerReactivated', { id: d.id, entity: 'dealerAccount', status: to }); } },
    ],
  });

  function startReactivation(dealerId) {
    P.requireCan('retention.create');
    const d = P.get('dealerAccounts', dealerId);
    if (!d || !P.canSeeDealer(dealerId)) P.fail('NOT_FOUND');
    if (!['CHURNED', 'INACTIVE'].includes(d.status)) P.fail('REACTIVATION_NOT_ELIGIBLE', { status: P.ts(d.status) });
    const live = liveCase(dealerId);
    if (live) P.fail('RETENTION_CASE_OPEN', { no: live.no });
    const rc = openCase({ dealerAccountId: dealerId, trigger: 'REACTIVATION', summaryKey: 'rc.auto.reactivation', manual: true });
    const pb = P.get('retentionPlaybooks', rc.suggestedPlaybookId);
    if (pb) Object.assign(rc, { playbookId: pb.id, actions: buildActions(pb, rc) });
    return rc;
  }

  // ---- playbooks ----------------------------------------------------------
  P.entity({
    key: 'playbook', collection: 'retentionPlaybooks', path: 'playbooks', nav: { section: 'crp', order: 5 }, subtitle: 'pb.sub',
    perm: { read: 'retention.read', create: 'retention.playbook', update: 'retention.playbook' },
    title: (r) => P.L(r.name), sub: (r) => P.L(r.description), statusField: 'status', initial: 'ACTIVE',
    columns: ['code', 'name', 'triggers', { key: 'n', label: () => P.t('pb.actionCount'), align: 'right', value: (r) => (r.actions || []).length }, 'status'],
    fields: [
      { name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'description', type: 'i18n' },
      { name: 'triggers', type: 'multi', options: TRIGGERS },
      { name: 'actions', type: 'lines', required: true, newLine: () => ({ offsetDays: 7, ownerRole: 'MANAGER' }), fields: [
        { name: 'type', type: 'select', options: ACTION_TYPES, required: true }, { name: 'title', label: () => P.tf('actionId'), type: 'i18n', required: true },
        { name: 'offsetDays', type: 'number', min: 0 }, { name: 'ownerRole', type: 'select', options: OWNER_ROLES, required: true }] },
      { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { if (!(v.actions || []).length) P.fail('RETENTION_NO_ACTIONS'); },
    commands: [{ name: 'deactivate', from: ['ACTIVE'], to: 'INACTIVE', perm: 'retention.playbook', reason: true }, { name: 'activate', from: ['INACTIVE'], to: 'ACTIVE', perm: 'retention.playbook' }],
  });

  // ---- post-departure monitoring ------------------------------------------
  function monitoringIndicators(r) {
    const id = r.dealerAccountId, recent = P.svc.rev.last(id);
    const orders = P.where('salesOrders', (o) => o.dealerAccountId === id && o.orderDate >= r.startedAt);
    const rc = liveCase(id);
    return {
      revenue: recent, revenueChangePct: r.baselineRevenue ? Math.round(((recent - r.baselineRevenue) / r.baselineRevenue) * 100) : 0,
      orders: orders.length, cancellations: orders.filter((o) => o.status === 'CANCELLED').length,
      touchpoints: P.where('relationshipTouchpoints', (t) => t.dealerAccountId === id && t.occurredAt.slice(0, 10) >= r.startedAt).length, daysSinceInteraction: lastTouchDays(id),
      unresolvedComplaints: P.where('serviceCases', (c) => c.dealerAccountId === id && !['RESOLVED', 'CLOSED'].includes(c.status)).length,
      overdue: P.svc.fin.overdue(id), retentionStatus: rc ? rc.status : null,
    };
  }
  function evaluateCheckpoint(r) {
    const cp = r.checkpoints.find((c) => c.status === 'PENDING');
    if (!cp) P.fail('MONITORING_DONE');
    const ind = monitoringIndicators(r), limit = P.setting('monitoringDeclinePct', 25);
    const breach = ind.revenueChangePct <= -limit;
    Object.assign(cp, { status: breach ? 'BREACHED' : 'PASSED', evaluatedAt: P.now(), evaluatedBy: P.session.userId, early: P.today() < cp.dueDate, indicators: ind, thresholdPct: limit });
    if (breach) monitoringBreach(r, cp, ind);
    P.audit('MONITORING_CHECKPOINT', 'monitoringCase', r.id, { day: cp.day, breach, revenueChangePct: ind.revenueChangePct });
    return cp;
  }
  function monitoringBreach(r, cp, ind) {
    const dealer = P.get('dealerAccounts', r.dealerAccountId);
    const rc = openCase({ dealerAccountId: r.dealerAccountId, trigger: 'MONITORING_BREACH', summaryKey: 'rc.auto.monitoring', summaryParams: { pct: -ind.revenueChangePct, day: cp.day }, sourceType: 'retentionMonitoringCase', sourceId: r.id });
    cp.retentionCaseId = rc.id; r.retentionCaseId = rc.id;
    record('REVENUE_DECLINE', r.dealerAccountId, null, { pct: -ind.revenueChangePct, monitoringCaseId: r.id });
    P.notify({ to: managersOf(dealer), key: 'ntf.monitoringBreach', params: { dealer: dealer.name, pct: -ind.revenueChangePct }, link: P.href('monitoringCase', r.id) });
  }
  function startMonitoring(dealerId, p, msg) {
    const dealer = P.get('dealerAccounts', dealerId);
    if (!dealer || P.find('retentionMonitoringCases', (m) => m.dealerAccountId === dealerId && m.handoverCaseId === p.handoverCaseId)) return null;
    const primary = P.svc.dealer.primary(dealerId);
    const row = P.insert('retentionMonitoringCases', {
      no: P.nextNo('MON'), handoverCaseId: p.handoverCaseId, handoverNo: (P.get('handoverCases', p.handoverCaseId) || {}).no || null, departingUserId: p.departingUserId, dealerAccountId: dealerId, successorUserId: primary ? primary.assigneeUserId : null,
      startedAt: P.today(), baselineRevenue: Math.round(P.svc.rev.avg(dealerId, 4)), status: 'ACTIVE', retentionCaseId: null,
      checkpoints: P.setting('monitoringWindows', [30, 60, 90]).map((day) => ({ day, dueDate: P.days(day), status: 'PENDING' })), statusHistory: [{ status: 'ACTIVE', at: P.now(), by: 'system', cmd: 'create' }],
    });
    signal('HANDOVER_COMPLETED', dealerId, msg, { name: P.userName(p.departingUserId), monitoringCaseId: row.id });
    return row;
  }
  P.on('HandoverCompleted', (p, msg) => { for (const id of new Set(p.dealerIds || [])) startMonitoring(id, p, msg); });

  const nextCheckpoint = (r) => r.checkpoints.find((c) => c.status === 'PENDING');
  const pctText = (n) => (n > 0 ? '+' : '') + n + '%';
  const pctBadge = (n) => UI.badge(n <= -P.setting('monitoringDeclinePct', 25) ? 'BREACHED' : 'PASSED', pctText(n));
  const live = (key, label, render, align) => ({ key, label: () => P.t(label), align: align || null, value: (r) => monitoringIndicators(r)[key], render: (r) => render(monitoringIndicators(r)) });
  function checkpointTable(r) {
    return UI.table({ key: 'mcp:' + r.id, search: false, rows: r.checkpoints, rowClass: (c) => (c.status === 'BREACHED' ? 'row-bad' : ''), cols: [
      { key: 'day', label: () => P.t('mon.next'), render: (c) => P.t('mon.dayN', { n: c.day }) },
      { key: 'dueDate', label: () => P.tf('dueDate'), render: (c) => P.fmt.date(c.dueDate) },
      { key: 'status', label: () => P.tf('status'), render: (c) => [UI.badge(c.status), c.early ? h('span', { class: 'muted' }, ' (' + P.t('mon.early') + ')') : null] },
      { key: 'evaluatedAt', label: () => P.t('mon.evaluatedAt'), render: (c) => P.fmt.datetime(c.evaluatedAt) },
      { key: 'rev', label: () => P.t('mon.revChange'), render: (c) => (c.indicators ? pctBadge(c.indicators.revenueChangePct) : '') },
      { key: 'can', label: () => P.t('mon.cancellations'), align: 'right', render: (c) => (c.indicators ? c.indicators.cancellations : '') },
      { key: 'tp', label: () => P.t('mon.engagement'), align: 'right', render: (c) => (c.indicators ? c.indicators.touchpoints : '') },
      { key: 'cmp', label: () => P.t('mon.complaints'), align: 'right', render: (c) => (c.indicators ? c.indicators.unresolvedComplaints : '') },
      { key: 'pay', label: () => P.t('mon.payment'), align: 'right', render: (c) => (c.indicators ? P.fmt.money(c.indicators.overdue) : '') },
      { key: 'rc', label: () => P.t('ent.retentionCase'), render: (c) => P.linkTo('retentionCase', c.retentionCaseId) },
    ] });
  }
  function currentIndicators(r) {
    const i = monitoringIndicators(r);
    return UI.kv([
      [P.t('mon.revChange'), pctBadge(i.revenueChangePct)], [P.t('risk.revenue'), P.fmt.money(i.revenue)], [P.t('mon.orders'), i.orders], [P.t('mon.cancellations'), i.cancellations],
      [P.t('mon.engagement'), i.touchpoints], [P.t('risk.in.daysSinceInteraction'), i.daysSinceInteraction], [P.t('mon.complaints'), i.unresolvedComplaints], [P.t('mon.payment'), P.fmt.money(i.overdue)],
      [P.t('mon.retention'), i.retentionStatus ? UI.badge(i.retentionStatus) : P.t('c.none')],
    ]);
  }
  P.entity({
    key: 'monitoringCase', collection: 'retentionMonitoringCases', path: 'monitoring', nav: { section: 'crp', order: 6 }, subtitle: 'mon.sub', create: false, edit: false,
    perm: { read: 'retention.read' }, title: (r) => r.no + ' — ' + P.labelOf('dealerAccounts', r.dealerAccountId), statusField: 'status', scope: (r) => P.canSeeDealer(r.dealerAccountId),
    rowClass: (r) => (r.checkpoints.some((c) => c.status === 'BREACHED') ? 'row-bad' : ''),
    columns: ['no', 'dealerAccountId', userCol('departingUserId'), userCol('successorUserId'),
      { key: 'next', label: () => P.t('mon.next'), render: (r) => { const c = nextCheckpoint(r); return c ? P.t('mon.dayN', { n: c.day }) + ' · ' + P.fmt.date(c.dueDate) : '—'; } },
      live('revenueChangePct', 'mon.revChange', (i) => pctBadge(i.revenueChangePct)), live('cancellations', 'mon.cancellations', (i) => i.cancellations, 'right'), live('touchpoints', 'mon.engagement', (i) => i.touchpoints, 'right'),
      live('unresolvedComplaints', 'mon.complaints', (i) => i.unresolvedComplaints, 'right'), live('overdue', 'mon.payment', (i) => P.fmt.money(i.overdue), 'right'), 'status'],
    fields: [
      { name: 'no' }, { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts' }, { name: 'departingUserId', type: 'user' }, { name: 'successorUserId', type: 'user' }, { name: 'handoverNo' },
      { name: 'startedAt', type: 'date' }, { name: 'baselineRevenue', type: 'money' }, { name: 'status', type: 'select' },
    ],
    banner: () => UI.note(P.t('mon.threshold', { pct: P.setting('monitoringDeclinePct', 25) }) + ' ' + P.t('risk.seasonNote')),
    extraKv: (r) => [[P.t('ent.retentionCase'), P.linkTo('retentionCase', r.retentionCaseId)]],
    overview: (r) => [UI.section(P.t('mon.checkpoints'), checkpointTable(r)), UI.section(P.t('mon.current'), currentIndicators(r))],
    commands: [{ name: 'evaluate', from: ['ACTIVE'], perm: 'retention.update', primary: true, confirm: () => P.t('mon.evaluateConfirm'), run: (r) => { evaluateCheckpoint(r); }, to: (r) => (nextCheckpoint(r) ? 'ACTIVE' : 'COMPLETED') }],
  });

  // ---- employee portfolio risk (spec 7.4) ---------------------------------
  function portfolio(userId, map) {
    map = map || latestMap();
    const rows = P.svc.dealer.portfolio(userId).filter((a) => a.role === 'PRIMARY').map((a) => {
      const d = P.get('dealerAccounts', a.dealerAccountId) || {};
      return { id: d.id, dealer: d, level: d.riskLevel || 'LOW', revenue: P.svc.rev.avg(d.id, 4), single: !!map[d.id] && factorValue(map[d.id], 'singleContact') >= 100, noBackup: !hasRole(d.id, 'BACKUP') };
    });
    const revenue = P.sum(rows, 'revenue'), share = P.setting('revenueAtRiskShare', AT_RISK_SHARE);
    return {
      id: userId, userId, rows, dealers: rows.length, strategic: rows.filter((r) => r.dealer.classification === 'STRATEGIC').length, revenue,
      concentration: revenue ? Math.max(0, ...rows.map((r) => r.revenue)) / revenue : 0, noBackup: rows.filter((r) => r.noBackup).length, singlePerson: rows.filter((r) => r.single).length,
      openCommitments: P.where('relationshipCommitments', (c) => c.responsibleUserId === userId && ['OPEN', 'IN_PROGRESS', 'OVERDUE'].includes(c.status)).length,
      handoverTasks: P.sum(P.where('handoverDealers', (x) => x.successorUserId === userId && x.status !== 'COMPLETED'), (x) => x.checklist.filter((c) => !c.done).length),
      highRiskRevenue: P.sum(rows.filter((r) => rank(r.level) >= rank('HIGH')), 'revenue'), revenueAtRisk: Math.round(P.sum(rows, (r) => r.revenue * (share[r.level] || 0))),
    };
  }
  const figures = (total, high, atRisk) => UI.section(P.t('risk.fig.title'), [
    UI.stats(UI.stat(P.t('risk.fig.portfolio'), P.fmt.compact(total)), UI.stat(P.t('risk.fig.highRisk'), P.fmt.compact(high), null, 'warn'), UI.stat(P.t('risk.fig.atRisk'), P.fmt.compact(atRisk), P.t('c.estimate'), 'bad')),
    h('p', { class: 'muted' }, P.t('risk.fig.note') + ' ' + P.t('risk.seasonNote'))]);
  const money = (key, label) => ({ key, label: () => P.t(label), align: 'right', render: (r) => P.fmt.money(r[key]) });
  const num = (key, label) => ({ key, label: () => P.t(label), align: 'right' });
  function portfolioPage() {
    const scope = P.dataScope(), team = P.teamUserIds(), map = latestMap();
    const ids = [...new Set(P.where('salesAssignments', (a) => a.status === 'ACTIVE' && a.role === 'PRIMARY').map((a) => a.assigneeUserId))].filter((id) => scope === 'all' || team.includes(id));
    const rows = ids.map((id) => portfolio(id, map)).sort((a, b) => b.revenueAtRisk - a.revenueAtRisk);
    const picked = rows.find((r) => r.userId === P.vs('pf.user', null));
    return UI.page({ title: P.t('pf.title'), subtitle: P.t('pf.sub'), back: { href: '#/portal/risk', label: P.t('risk.nav') }, body: [
      figures(P.sum(rows, 'revenue'), P.sum(rows, 'highRiskRevenue'), P.sum(rows, 'revenueAtRisk')),
      UI.section(null, UI.table({ key: 'pf', search: false, pageSize: 30, rows, onRow: (r) => { P.vsSet('pf.user', r.userId); P.render(); }, cols: [
        { key: 'userId', label: () => P.t('pf.person'), render: (r) => P.userName(r.userId), text: (r) => P.userName(r.userId) },
        num('dealers', 'pf.dealers'), num('strategic', 'pf.strategic'), money('revenue', 'risk.fig.portfolio'),
        { key: 'concentration', label: () => P.t('pf.concentration'), align: 'right', render: (r) => P.fmt.pct(r.concentration) },
        num('noBackup', 'risk.noBackup'), num('singlePerson', 'risk.singlePerson'), num('openCommitments', 'pf.commitments'), num('handoverTasks', 'pf.handoverTasks'),
        money('highRiskRevenue', 'risk.fig.highRisk'), money('revenueAtRisk', 'risk.fig.atRisk'),
      ] })),
      picked ? UI.section(P.t('pf.detail', { name: P.userName(picked.userId) }), UI.table({ key: 'pf:' + picked.userId, search: false, pageSize: 30, rows: picked.rows, onRow: (r) => openRisk(r.id), cols: [
        { key: 'dealer', label: () => P.tf('dealerAccountId'), render: (r) => r.dealer.name }, { key: 'cls', label: () => P.tf('classification'), render: (r) => UI.badge(r.dealer.classification, null, 'neutral') },
        { key: 'level', label: () => P.tf('riskLevel'), render: (r) => UI.badge(r.level) }, money('revenue', 'risk.revenue'),
        { key: 'single', label: () => P.t('risk.singlePerson'), render: (r) => UI.yesno(r.single) }, { key: 'noBackup', label: () => P.t('risk.noBackup'), render: (r) => UI.yesno(r.noBackup) },
      ] })) : UI.note(P.t('pf.pick')),
    ] });
  }

  // ---- dashboard, events and the dealer tab -------------------------------
  const openRisk = (id) => { P.vsSet('tab:dealerAccount:' + id, 'risk'); P.go(P.href('dealerAccount', id)); };
  const levelCell = (d, a) => [UI.badge(d.riskLevel), a && a.overridden ? h('span', { class: 'muted', title: P.t('risk.overridden') }, ' ✎') : null];
  function dashboard() {
    if (!canRead()) return denied('risk.read');
    const map = latestMap(), share = P.setting('revenueAtRiskShare', AT_RISK_SHARE);
    const rows = P.where('dealerAccounts', (d) => P.canSeeDealer(d.id) && assessable(d)).map((d) => ({ id: d.id, d, a: map[d.id] || null, trend: revenueTrend(d.id), revenue: P.svc.rev.avg(d.id, 4) })).sort((x, y) => (y.a ? y.a.score : 0) - (x.a ? x.a.score : 0));
    const assessed = rows.filter((r) => r.a);
    const high = rows.filter((r) => rank(r.d.riskLevel) >= rank('HIGH'));
    const healthCount = (s) => assessed.filter((r) => r.a.health.status === s).length;
    const exportCols = () => [{ label: P.tf('code'), text: (r) => r.d.code }, { label: P.tf('name'), text: (r) => r.d.name }, { label: P.t('risk.dependency'), text: (r) => (r.a ? r.a.score : '') }, { label: P.t('risk.health'), text: (r) => (r.a ? r.a.health.score : '') }, { label: P.tf('riskLevel'), text: (r) => P.ts(r.d.riskLevel) }];
    return UI.page({ title: P.t('risk.title'), subtitle: P.t('risk.sub'), actions: [
      P.can('risk.read') ? UI.btn(P.t('risk.nav.portfolios'), () => P.go('#/portal/risk/portfolios'), 'ghost') : null,
      UI.btn(P.t('risk.nav.events'), () => P.go('#/portal/risk/events'), 'ghost'),
      UI.btn(P.t('risk.export'), () => P.exportCsv('dealer-risk', 'data.export', exportCols(), rows), 'ghost'),
      P.can('risk.assess') ? UI.btn(P.t('risk.recalcAll'), () => P.cmd('risk.recalculate', () => UI.toast(P.t('risk.recalculated', { n: assessAll() }))), 'primary') : null,
    ], body: [
      UI.stats(
        UI.stat(P.t('risk.assessed'), assessed.length), UI.stat(P.t('risk.highCount'), high.length, null, high.length ? 'bad' : null),
        UI.stat(P.t('risk.avgScore'), assessed.length ? Math.round(P.sum(assessed, (r) => r.a.score) / assessed.length) : '—'),
        UI.stat(P.t('risk.singlePerson'), assessed.filter((r) => factorValue(r.a, 'singleContact') >= 100).length, null, 'warn'), UI.stat(P.t('risk.noBackup'), assessed.filter((r) => factorValue(r.a, 'backup') > 0).length, null, 'warn'),
        UI.stat(P.t('risk.openCases'), P.where('retentionCases', (c) => c.status !== 'CLOSED' && P.canSeeDealer(c.dealerAccountId)).length, null, 'info')),
      figures(P.sum(rows, 'revenue'), P.sum(high, 'revenue'), Math.round(P.sum(rows, (r) => r.revenue * (share[r.d.riskLevel] || 0)))),
      UI.grid(2,
        UI.section(P.t('risk.distribution'), UI.bars(LEVELS.map((l) => ({ label: P.ts(l), value: rows.filter((r) => r.d.riskLevel === l).length, kind: LEVEL_KIND[l] })))),
        UI.section(P.t('risk.healthDistribution'), UI.bars(['HEALTHY', 'WATCH', 'AT_RISK', 'CRITICAL'].map((s) => ({ label: P.ts(s), value: healthCount(s), kind: LEVEL_KIND[s] }))))),
      UI.section(P.t('risk.dealers'), UI.table({ key: 'risk-dash', rows, pageSize: 20, onRow: (r) => openRisk(r.id), rowClass: (r) => (r.d.riskLevel === 'CRITICAL' ? 'row-bad' : ''), cols: [
        { key: 'name', label: () => P.tf('dealerAccountId'), value: (r) => r.d.name, render: (r) => [h('strong', null, r.d.name), h('div', { class: 'muted' }, r.d.code)] },
        { key: 'cls', label: () => P.tf('classification'), value: (r) => r.d.classification, render: (r) => UI.badge(r.d.classification, null, 'neutral'), text: (r) => P.ts(r.d.classification) },
        { key: 'primary', label: () => P.t('risk.primary'), value: (r) => { const a = P.svc.dealer.primary(r.id); return a ? P.userName(a.assigneeUserId) : ''; } },
        { key: 'score', label: () => P.t('risk.dependency'), value: (r) => (r.a ? r.a.score : -1), render: (r) => (r.a ? UI.score(r.a.score) : '—'), text: () => '' },
        { key: 'health', label: () => P.t('risk.health'), value: (r) => (r.a ? r.a.health.score : -1), render: (r) => (r.a ? [String(r.a.health.score), ' ', UI.badge(r.a.health.status)] : '—'), text: () => '' },
        { key: 'level', label: () => P.tf('riskLevel'), value: (r) => rank(r.d.riskLevel), render: (r) => levelCell(r.d, r.a), text: (r) => P.ts(r.d.riskLevel) },
        { key: 'trend', label: () => P.t('risk.trend'), value: (r) => r.trend.change, render: (r) => [UI.spark(r.trend.series), ' ', h('span', { class: 'muted' }, pctText(Math.round(r.trend.change * 100)))], text: () => '' },
        { key: 'revenue', label: () => P.t('risk.revenue'), align: 'right', value: (r) => r.revenue, render: (r) => P.fmt.money(Math.round(r.revenue)), text: () => '' },
      ] })),
    ] });
  }

  const eventCols = (withDealer) => [
    { key: 'occurredAt', label: () => P.tf('occurredAt'), render: (e) => P.fmt.datetime(e.occurredAt) },
    withDealer ? { key: 'dealerAccountId', label: () => P.tf('dealerAccountId'), render: (e) => P.linkTo('dealerAccount', e.dealerAccountId), text: (e) => P.labelOf('dealerAccounts', e.dealerAccountId) } : null,
    { key: 'type', label: () => P.t('risk.event'), render: (e) => UI.badge(e.type, P.t('risk.ev.' + e.type), e.severity === 'info' ? 'neutral' : e.severity), text: (e) => P.t('risk.ev.' + e.type) },
    { key: 'details', label: () => P.t('c.details'), render: (e) => P.t('risk.evd.' + e.type, fmtParams(e.details)), text: (e) => P.t('risk.evd.' + e.type, fmtParams(e.details)) },
    { key: 'sourceEvent', label: () => P.t('risk.sourceEvent'), render: (e) => e.sourceEvent || '—' },
    { key: 'correlationId', label: () => P.t('c.correlation'), render: (e) => (e.correlationId ? e.correlationId.slice(0, 8) : '—') },
    { key: 'assessmentId', label: () => P.t('risk.linked'), render: (e) => { const a = P.get('dealerRiskAssessments', e.assessmentId); return a ? P.t('risk.assessmentNo', { n: a.assessmentVersion }) : h('span', { class: 'muted' }, P.t('risk.pending')); }, text: () => '' },
  ];
  function eventsPage() {
    if (!canRead()) return denied('risk.read');
    const rows = P.where('riskEvents', (e) => P.canSeeDealer(e.dealerAccountId));
    return UI.page({ title: P.t('risk.events'), subtitle: P.t('risk.eventsSub'), back: { href: '#/portal/risk', label: P.t('risk.nav') }, body: UI.section(null, UI.table({ key: 'risk-events', rows, pageSize: 20, onRow: (e) => openRisk(e.dealerAccountId), cols: eventCols(true) })) });
  }

  const partTable = (key, parts, name, labelKey, withSource) => UI.table({ key, search: false, pageSize: 20, rows: parts, cols: [
    { key: 'key', label: () => P.t(labelKey), render: (f) => P.t(name + f.key) },
    { key: 'weight', label: () => P.t('risk.weight'), align: 'right', render: (f) => f.weight + '%' },
    { key: 'value', label: () => P.t('risk.value'), render: (f) => UI.score(withSource ? 100 - f.value : f.value) },
    { key: 'contribution', label: () => P.t('risk.contribution'), align: 'right', render: (f) => P.fmt.num(f.contribution, 1) },
    { key: 'explain', label: () => P.t('risk.explain'), render: (f) => explain(f.explain) },
    withSource ? { key: 'source', label: () => P.t('risk.source'), render: (f) => UI.badge(f.source, P.t('risk.src.' + f.source), f.source === 'IMPORT' ? 'warn' : 'neutral') } : null,
  ] });
  const inputValue = (k, v) => (v == null ? '—' : typeof v === 'boolean' ? UI.yesno(v) : Array.isArray(v) ? v.map((x) => P.ts(x)).join(', ') || P.t('c.none') : k === 'primaryUserId' ? P.userName(v) : ['exposure', 'overdue', 'creditLimit'].includes(k) ? P.fmt.money(v) : String(v));
  function showAssessment(a) {
    const keys = Object.keys(a.inputs).filter((k) => k !== 'weights' && k !== 'thresholds');
    UI.modal({ title: P.t('risk.assessmentNo', { n: a.assessmentVersion }) + ' — ' + P.labelOf('dealerAccounts', a.dealerAccountId), wide: true, body: [
      UI.kv([[P.t('risk.assessedAt'), P.fmt.datetime(a.assessedAt)], [P.t('risk.modelVersion'), a.modelVersion], [P.t('risk.trigger'), P.t('risk.ev.' + a.trigger)], [P.t('risk.dependency'), a.score], [P.t('risk.computedLevel'), UI.badge(a.computedLevel)], [P.tf('riskLevel'), UI.badge(a.level)], a.overridden ? [P.tf('reason'), a.overrideReason] : null]),
      UI.section(P.t('risk.factors'), partTable('asm-f:' + a.id, a.factors, 'risk.f.', 'risk.factor')),
      UI.section(P.t('risk.inputs'), UI.kv(keys.map((k) => [P.t('risk.in.' + k), inputValue(k, a.inputs[k])]))),
    ], footer: [UI.btn(P.t('c.close'), () => UI.close(), 'primary')] });
  }
  function overrideDialog(d) {
    UI.formModal({ title: P.t('risk.override') + ': ' + d.name, intro: P.t('risk.overrideIntro'),
      fields: [{ name: 'level', type: 'select', options: LEVELS, required: true }, { name: 'reason', type: 'textarea', required: true }], values: { level: d.riskLevel },
      onSubmit: (v) => P.cmd('risk.override', () => { override(d.id, v.level, v.reason); UI.toast(P.t('c.saved')); }) });
  }
  function riskActions(d, ov) {
    return [
      P.can('risk.assess') ? UI.btn(P.t('risk.recalc'), () => P.cmd('risk.assess', () => { P.requireCan('risk.assess'); assess(d.id, { trigger: 'MANUAL' }); UI.toast(P.t('risk.recalculated', { n: 1 })); })) : null,
      P.can('risk.override') ? UI.btn(P.t('risk.override'), () => overrideDialog(d)) : null,
      ov && P.can('risk.override') ? UI.btn(P.t('risk.clearOverride'), () => P.cmd('risk.clearOverride', () => { clearOverride(d.id); UI.toast(P.t('c.saved')); }), 'ghost') : null,
      P.can('retention.create') && !liveCase(d.id) ? UI.btn(P.t('risk.openCase'), () => P.createEntity('retentionCase', { dealerAccountId: d.id }), 'primary') : null,
    ];
  }
  function riskTab(d) {
    const a = latest(d.id), ov = activeOverride(d.id);
    if (!a) return UI.section(null, UI.empty(P.t('risk.notAssessed')), riskActions(d, ov));
    const history = P.where('dealerRiskAssessments', (x) => x.dealerAccountId === d.id);
    const rc = liveCase(d.id);
    return [
      ov ? UI.note([h('strong', null, P.t('risk.overridden') + '. '), P.t('risk.overrideText', { name: P.userName(ov.overriddenBy), level: P.ts(ov.level), computed: P.ts(a.computedLevel), reason: ov.reason })], 'warn') : null,
      rc ? UI.note([P.t('ent.retentionCase') + ': ', P.linkTo('retentionCase', rc.id), ' ', UI.badge(rc.status)]) : null,
      UI.section(null, UI.stats(
        UI.stat(P.t('risk.dependency'), a.score + ' / 100', P.t('risk.model', { v: a.modelVersion, n: a.assessmentVersion }), LEVEL_KIND[a.computedLevel] === 'good' ? null : LEVEL_KIND[a.computedLevel]),
        UI.stat(P.tf('riskLevel'), UI.badge(a.level), ov ? P.t('risk.overridden') : P.t('risk.computed')),
        UI.stat(P.t('risk.health'), a.health.score + ' / 100', P.ts(a.health.status)), UI.stat(P.t('risk.assessedAt'), P.fmt.datetime(a.assessedAt), P.t('risk.ev.' + a.trigger))), riskActions(d, ov)),
      UI.section(P.t('risk.factors'), [UI.bars(a.factors.map((f) => ({ label: P.t('risk.f.' + f.key), value: f.contribution, kind: f.value >= 60 ? 'bad' : f.value >= 30 ? 'warn' : 'good' })), { fmt: (v) => P.fmt.num(v, 1) }), partTable('rf:' + d.id, a.factors, 'risk.f.', 'risk.factor')]),
      UI.section(P.t('risk.healthDims'), [partTable('rh:' + d.id, a.health.dimensions, 'risk.d.', 'risk.dimension', true), h('p', { class: 'muted' }, P.t('risk.seasonNote'))]),
      UI.section(P.t('risk.recommended'), a.recommendedActions.length ? h('ul', null, a.recommendedActions.map((k) => h('li', null, P.t(k)))) : UI.empty(P.t('risk.noActions'))),
      UI.section(P.t('risk.history'), UI.table({ key: 'rhist:' + d.id, search: false, rows: history, onRow: showAssessment, cols: [
        { key: 'assessmentVersion', label: () => P.t('risk.version'), align: 'right' }, { key: 'assessedAt', label: () => P.t('risk.assessedAt'), render: (x) => P.fmt.datetime(x.assessedAt) },
        { key: 'trigger', label: () => P.t('risk.trigger'), render: (x) => P.t('risk.ev.' + x.trigger) }, { key: 'modelVersion', label: () => P.t('risk.modelVersion') },
        { key: 'score', label: () => P.t('risk.dependency'), align: 'right' }, { key: 'computedLevel', label: () => P.t('risk.computedLevel'), render: (x) => UI.badge(x.computedLevel) },
        { key: 'level', label: () => P.tf('riskLevel'), render: (x) => [UI.badge(x.level), x.overridden ? h('span', { class: 'muted' }, ' ' + P.t('risk.overridden')) : null] },
        { key: 'health', label: () => P.t('risk.health'), align: 'right', render: (x) => x.health.score }, { key: 'createdBy', label: () => P.tf('performedBy'), render: (x) => P.userName(x.createdBy) },
      ] })),
      UI.section(P.t('risk.events'), UI.table({ key: 'rev:' + d.id, search: false, rows: P.where('riskEvents', (e) => e.dealerAccountId === d.id), cols: eventCols(false) })),
    ];
  }
  P.entities.dealerAccount.tabs.push({ key: 'risk', show: canRead, render: riskTab });

  // ---- reactivation -------------------------------------------------------
  const lastPurchase = (dealerId) => { const m = P.svc.rev.monthly(dealerId, 12).filter((x) => x.revenue > 0).pop(); return m ? m.month : '—'; };
  function reactivationPage() {
    const rows = P.where('dealerAccounts', (d) => P.canSeeDealer(d.id) && ['CHURNED', 'INACTIVE'].includes(d.status));
    const begin = (d) => { let rc; P.cmd('retention.reactivate', () => { rc = startReactivation(d.id); UI.toast(P.t('c.done', { what: P.t('react.start') })); }); if (rc) P.go(P.href('retentionCase', rc.id)); };
    return UI.page({ title: P.t('risk.nav.reactivation'), subtitle: P.t('react.sub'), body: UI.section(null, UI.table({ key: 'react', rows, cols: [
      { key: 'name', label: () => P.tf('dealerAccountId'), render: (d) => P.linkTo('dealerAccount', d.id) }, { key: 'status', label: () => P.tf('status'), render: (d) => UI.badge(d.status), text: (d) => P.ts(d.status) },
      { key: 'classification', label: () => P.tf('classification'), render: (d) => UI.badge(d.classification, null, 'neutral'), text: (d) => P.ts(d.classification) },
      { key: 'last', label: () => P.t('react.lastPurchase'), value: (d) => lastPurchase(d.id) }, { key: 'trend', label: () => P.t('risk.trend'), render: (d) => UI.spark(revenueTrend(d.id).series), text: () => '' },
      { key: 'case', label: () => P.t('react.case'), render: (d) => { const rc = liveCase(d.id); return rc ? [P.linkTo('retentionCase', rc.id, rc.no), ' ', UI.badge(rc.status)] : '—'; }, text: () => '' },
      { key: 'x', label: '', render: (d) => (P.can('retention.create') && !liveCase(d.id) ? UI.btn(P.t('react.start'), () => begin(d), 'primary') : '') },
    ] })) });
  }

  P.route('portal', 'risk', dashboard);
  P.nav.add({ app: 'portal', section: 'crp', order: 1, label: 'risk.nav', href: '#/portal/risk', show: canRead });
  P.page({ path: 'risk/portfolios', perm: 'risk.read', render: portfolioPage, nav: { section: 'crp', order: 2, label: 'risk.nav.portfolios' } });
  P.route('portal', 'risk/events', eventsPage);
  P.nav.add({ app: 'portal', section: 'crp', order: 3, label: 'risk.nav.events', href: '#/portal/risk/events', show: canRead });
  P.page({ path: 'reactivation', perm: 'retention.read', render: reactivationPage, nav: { section: 'crp', order: 7, label: 'risk.nav.reactivation' } });

  P.svc.risk = { dependency, health, assess, assessAll, latest, override, clearOverride, activeOverride, levelOf, revenueTrend, record, openCase, liveCase, portfolio, startReactivation, evaluateCheckpoint, monitoringIndicators };

  // ---- sample data --------------------------------------------------------
  const L = (vi, en) => ({ vi, en });
  const PB = (id, code, name, description, triggers, actions) => ({ id, code, name, description, triggers, status: 'ACTIVE', actions: actions.map(([type, title, offsetDays, ownerRole]) => ({ type, title, offsetDays, ownerRole })) });
  const PLAYBOOKS = [
    PB('pb_departure', 'KB-01', L('Tiếp nối sau khi người phụ trách rời đi', 'Representative departure follow-up'), L('Giữ nhịp quan hệ khi đại lý vừa đổi người phụ trách.', 'Keeps the relationship steady right after the assignee changes.'), ['MONITORING_BREACH'], [
      ['MGMT_VISIT', L('Quản lý khu vực cùng người kế nhiệm thăm đại lý', 'Area manager visits the dealer together with the successor'), 5, 'MANAGER'],
      ['SERVICE_IMPROVEMENT', L('Rà soát đơn hàng, công nợ và cam kết còn dang dở', 'Review open orders, receivables and outstanding commitments'), 7, 'PRIMARY'],
      ['TECH_SUPPORT', L('Bác sĩ thú y kỹ thuật tư vấn tại quầy', 'Technical veterinarian holds an in-store consultation'), 14, 'TECHNICAL_SUPPORT'],
      ['LOYALTY_BENEFIT', L('Xác nhận quyền lợi khách hàng thân thiết được giữ nguyên', 'Confirm that loyalty benefits remain unchanged'), 14, 'CUSTOMER_CARE']]),
    PB('pb_decline', 'KB-02', L('Phục hồi doanh thu sụt giảm', 'Revenue decline recovery'), L('Dùng khi đại lý vượt ngưỡng rủi ro hoặc giảm mua rõ rệt.', 'For dealers above the risk threshold or with a clear drop in purchases.'), ['RISK_THRESHOLD', 'MANUAL'], [
      ['MGMT_VISIT', L('Gặp chủ đại lý để tìm nguyên nhân giảm mua', 'Meet the owner to understand why purchases dropped'), 3, 'MANAGER'],
      ['POLICY_REVIEW', L('Rà soát giá và chiết khấu trong khung chính sách đã duyệt', 'Review prices and discounts within the approved policy'), 7, 'MANAGER'],
      ['DEALER_TRAINING', L('Tập huấn sản phẩm cho nhân viên bán hàng của đại lý', 'Product training for the dealer’s counter staff'), 14, 'TECHNICAL_SUPPORT'],
      ['SENIOR_ENGAGEMENT', L('Giám đốc kinh doanh gọi điện cho chủ đại lý', 'Sales director calls the dealer’s owner'), 21, 'DIRECTOR']]),
    PB('pb_service', 'KB-03', L('Khắc phục sự cố dịch vụ và chất lượng', 'Service and quality recovery'), L('Dùng khi nguyên nhân là khiếu nại giao hàng, dịch vụ hoặc chất lượng.', 'For cases caused by delivery, service or quality complaints.'), ['COMPLAINT'], [
      ['SERVICE_IMPROVEMENT', L('Xử lý dứt điểm khiếu nại đang mở và báo kết quả cho đại lý', 'Close out the open complaints and report back to the dealer'), 3, 'CUSTOMER_CARE'],
      ['TECH_SUPPORT', L('Kiểm tra điều kiện bảo quản và hướng dẫn sử dụng tại đại lý', 'Check storage conditions and usage guidance at the dealer'), 7, 'TECHNICAL_SUPPORT'],
      ['MGMT_VISIT', L('Quản lý khu vực thăm đại lý sau khi khắc phục', 'Area manager visits after the fix'), 14, 'MANAGER']]),
    PB('pb_winback', 'KB-04', L('Mời đại lý quay lại', 'Win-back'), L('Dành cho đại lý đã rời bỏ hoặc ngừng mua.', 'For dealers that churned or stopped buying.'), ['REACTIVATION'], [
      ['SENIOR_ENGAGEMENT', L('Lãnh đạo kinh doanh liên hệ, lắng nghe lý do ngừng mua', 'Sales leadership calls and listens to why the dealer stopped'), 3, 'DIRECTOR'],
      ['POLICY_REVIEW', L('Đề xuất điều kiện thương mại trong khung chính sách đã duyệt', 'Propose commercial terms within the approved policy'), 7, 'MANAGER'],
      ['LOYALTY_BENEFIT', L('Mời tham gia chương trình khách hàng thân thiết', 'Invite the dealer to the loyalty program'), 10, 'CUSTOMER_CARE'],
      ['MGMT_VISIT', L('Thăm đại lý và chốt đơn hàng đầu tiên', 'Visit the dealer and agree the first order'), 14, 'MANAGER']]),
  ];
  P.store.seed('retentionPlaybooks', PLAYBOOKS);

  const OWNERS = { MANAGER: 'u_am', PRIMARY: 'u_s1', CUSTOMER_CARE: 'u_care', TECHNICAL_SUPPORT: 'u_tech', DIRECTOR: 'u_sd' };
  const seedActions = (caseId, pbId, start, done, results) => PLAYBOOKS.find((p) => p.id === pbId).actions.map((a, i) => ({
    id: caseId + '_a' + (i + 1), seq: i + 1, type: a.type, title: a.title, ownerUserId: OWNERS[a.ownerRole], dueDate: P.days(start + a.offsetDays), playbookId: pbId,
    status: i < done ? 'DONE' : 'PENDING', result: i < done ? results[i] || null : null, completedAt: i < done ? since(-start - a.offsetDays) : null, completedBy: i < done ? OWNERS[a.ownerRole] : null }));
  const hist = (...steps) => steps.map(([status, daysAgo, by, cmd]) => ({ status, at: since(daysAgo), by, cmd }));
  const RC = (id, no, dealer, trigger, status, daysAgo, extra) => Object.assign({ id, no, dealerAccountId: dealer, trigger, status, responsibleManagerId: 'u_am', dueDate: P.days(30 - daysAgo), createdAt: since(daysAgo), createdBy: 'system', actions: [] }, extra);
  P.store.seed('retentionCases', () => [
    RC('rc1', 'RC-2611-0004', 'd5', 'RISK_THRESHOLD', 'IN_PROGRESS', 14, { summaryKey: 'rc.auto.threshold', summaryParams: { score: 84 }, rootCause: 'DELIVERY_ISSUE', rootCauseNote: 'Giao thiếu 10 thùng Tylo-K hai lần liên tiếp, đại lý chuyển một phần đơn sang nhà cung cấp khác.', playbookId: 'pb_decline', riskAtOpen: { score: 84, level: 'CRITICAL', health: 58 },
      actions: seedActions('rc1', 'pb_decline', -14, 2, ['Chủ đại lý xác nhận nguyên nhân chính là giao thiếu hàng.', 'Giữ nguyên chiết khấu quý, bổ sung lịch giao cố định hằng tuần.']), statusHistory: hist(['OPEN', 14, 'system', 'create'], ['IN_PROGRESS', 12, 'u_am', 'start']) }),
    RC('rc2', 'RC-2611-0007', 'd2', 'COMPLAINT', 'OPEN', 3, { summary: 'Đại lý phản ánh giao hàng trễ và đề nghị làm việc trực tiếp với công ty.', suggestedPlaybookId: 'pb_service', createdBy: 'u_care', riskAtOpen: { score: 67, level: 'HIGH', health: 71 }, statusHistory: hist(['OPEN', 3, 'u_care', 'create']) }),
    RC('rc3', 'RC-2610-0002', 'd3', 'RISK_THRESHOLD', 'RETAINED', 40, { summaryKey: 'rc.auto.threshold', summaryParams: { score: 78 }, rootCause: 'PRICING_POLICY', rootCauseNote: 'Đại lý so sánh với mức chiết khấu của đối thủ cho đơn quý IV.', playbookId: 'pb_decline', outcome: 'RETAINED', outcomeNote: 'Đại lý tiếp tục đặt đơn quý IV sau buổi tập huấn.', outcomeAt: since(6), riskAtOpen: { score: 78, level: 'HIGH', health: 63 },
      actions: seedActions('rc3', 'pb_decline', -40, 4, ['Đã gặp chủ đại lý.', 'Áp dụng đúng khung chiết khấu đã duyệt.', 'Tập huấn 6 nhân viên quầy.', 'Giám đốc kinh doanh đã gọi điện.']), statusHistory: hist(['OPEN', 40, 'system', 'create'], ['IN_PROGRESS', 38, 'u_am', 'start'], ['RETAINED', 6, 'u_am', 'recordOutcome']) }),
    RC('rc4', 'RC-2608-0001', 'd14', 'RISK_THRESHOLD', 'CLOSED', 120, { summaryKey: 'rc.auto.threshold', summaryParams: { score: 82 }, responsibleManagerId: 'u_am', rootCause: 'COMPETITOR', rootCauseNote: 'Đại lý ký độc quyền với nhà cung cấp khác.', playbookId: 'pb_decline', outcome: 'CHURNED', outcomeNote: 'Đại lý ngừng mua từ tháng 9.', outcomeAt: since(75), closedAt: since(70),
      riskAtOpen: { score: 82, level: 'CRITICAL', health: 35 }, riskAtClose: { score: 61, level: 'HIGH', health: 30 }, actions: seedActions('rc4', 'pb_decline', -120, 2, ['Chủ đại lý cho biết đã ký hợp đồng với đơn vị khác.', 'Không thể đáp ứng mức chiết khấu yêu cầu trong khung chính sách.']),
      statusHistory: hist(['OPEN', 120, 'system', 'create'], ['IN_PROGRESS', 118, 'u_am', 'start'], ['CHURNED', 75, 'u_am', 'recordOutcome'], ['CLOSED', 70, 'u_sd', 'close']) }),
  ]);

  P.store.seed('users', [{ id: 'u_khoa', name: 'Trương Văn Khoa', email: 'khoa@ankhang.example', locale: 'vi', managerId: 'u_am', memberships: [{ tenantId: 't1', type: 'EMPLOYEE', roles: ['SALES_REP'], status: 'REVOKED' }] }], { global: true });
  const MON = (id, no, dealer, baseline) => ({ id, no, handoverCaseId: null, handoverNo: 'BG-2610-0098', departingUserId: 'u_khoa', dealerAccountId: dealer, successorUserId: 'u_s2', startedAt: P.days(-35), baselineRevenue: baseline, status: 'ACTIVE', retentionCaseId: null,
    checkpoints: [30, 60, 90].map((day) => ({ day, dueDate: P.days(day - 35), status: 'PENDING' })), statusHistory: hist(['ACTIVE', 35, 'system', 'create']) });
  P.store.seed('retentionMonitoringCases', () => [MON('mon1', 'MON-2610-0001', 'd10', 46e6), MON('mon2', 'MON-2610-0002', 'd9', 56e6)]);

  const EV = (id, type, dealer, daysAgo, details) => ({ id, type, dealerAccountId: dealer, severity: SEVERITY[type] || 'info', occurredAt: since(daysAgo), sourceEvent: null, sourceEventId: null, correlationId: null, details: details || {}, assessmentId: null });
  P.store.seed('riskEvents', () => [
    EV('re1', 'REVENUE_DECLINE', 'd5', 14, { pct: 36 }), EV('re2', 'RETENTION_CASE_CREATED', 'd5', 14, { no: 'RC-2611-0004' }), EV('re3', 'INACTIVITY', 'd10', 20, { days: 55 }),
    EV('re4', 'LICENSE_EXPIRY', 'd3', 20), EV('re5', 'BACKUP_MISSING', 'd1', 30), EV('re6', 'DEALER_CHURNED', 'd14', 70),
  ]);

  // dealer-care call programme, so that a few dealers have a second internal relationship
  const careCall = (id, dealer, daysAgo, subject) => ({ id, dealerAccountId: dealer, performedBy: 'u_care', type: 'PHONE_CALL', channel: 'PHONE', occurredAt: since(daysAgo), subject, summary: subject, outcome: 'Đại lý hài lòng, đã ghi nhận góp ý.', visibility: 'TEAM', source: 'MANUAL' });
  P.store.seed('relationshipTouchpoints', () => [
    careCall('tpk1', 'd4', 18, 'Gọi chăm sóc định kỳ sau giao hàng'), careCall('tpk2', 'd6', 22, 'Gọi chăm sóc định kỳ sau giao hàng'), careCall('tpk3', 'd9', 26, 'Hướng dẫn tra cứu công nợ'),
    careCall('tpk4', 'd8', 15, 'Khảo sát hài lòng quý'), careCall('tpk5', 'd8', 55, 'Hướng dẫn đổi trả hàng cận hạn'),
  ]);
  P.store.seed('relationshipContacts', () => ['d4', 'd6', 'd8', 'd9'].map((d) => ({ id: 'rck_' + d, dealerAccountId: d, contactId: 'c' + d.slice(1), internalUserId: 'u_care', strength: 2, lastInteractionAt: P.days(-20) })));
  for (const name of ['dealerRiskAssessments', 'dealerRiskOverrides']) P.store.seed(name, []);

  function baseline() {
    for (const d of P.where('dealerAccounts', assessable)) assess(d.id, { trigger: 'BASELINE', silent: true });
  }
  P.onBoot(() => {
    const keep = P.session.tenantId;
    for (const t of P.db.tenants || []) { P.session.tenantId = t.id; if (!P.all('dealerRiskAssessments').length) baseline(); }
    P.session.tenantId = keep;
  });
})(window.P);
