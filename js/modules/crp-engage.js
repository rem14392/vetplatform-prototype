(function (P) {
  const UI = P.ui, h = P.h;
  const engage = (P.svc.engage = P.svc.engage || {});
  for (const role of ['SALES_REP', 'INDEPENDENT_AGENT', 'QA_APPROVER', 'QC_ANALYST']) P.roles.grant(role, ['case.comment']);

  P.i18n.add({
    'ent.serviceCase': ['Yêu cầu chăm sóc', 'Service case'], 'ent.serviceCase.pl': ['Chăm sóc đại lý và khiếu nại', 'Dealer care and complaints'],
    'ent.adverseEvent': ['Báo cáo phản ứng bất lợi', 'Adverse-event report'], 'ent.adverseEvent.pl': ['Báo cáo phản ứng bất lợi', 'Adverse-event reports'],
    'ent.loyaltyProgram': ['Chương trình thân thiết', 'Loyalty program'], 'ent.loyaltyProgram.pl': ['Chương trình thân thiết', 'Loyalty programs'],
    'ent.benefit': ['Quyền lợi', 'Benefit'], 'ent.benefit.pl': ['Danh mục quyền lợi', 'Benefits catalog'],
    'ent.benefitRedemption': ['Phiếu đổi quyền lợi', 'Redemption'], 'ent.benefitRedemption.pl': ['Đổi quyền lợi', 'Redemptions'],
    'ent.campaign': ['Chiến dịch', 'Campaign'], 'ent.campaign.pl': ['Chiến dịch gắn kết', 'Engagement campaigns'],
    'ent.survey': ['Khảo sát', 'Survey'], 'ent.survey.pl': ['Khảo sát hài lòng', 'Satisfaction surveys'],
    'ent.announcement': ['Thông báo', 'Announcement'], 'ent.announcement.pl': ['Thông báo tới đại lý', 'Dealer announcements'],
    'case.sub': ['Mọi yêu cầu và khiếu nại được ghi theo đại lý, có hạn xử lý. Khiếu nại chất lượng và phản ứng bất lợi luôn gắn với lô hàng và chuyển cho QA.', 'Every request and complaint is logged against the dealer with an SLA. Quality complaints and adverse events always carry the lot and are routed to QA.'],
    'case.sweep': ['Chuyển cấp các yêu cầu quá hạn', 'Escalate overdue cases'], 'case.swept': ['Đã chuyển cấp {n} yêu cầu quá hạn', '{n} overdue cases escalated'],
    'case.sla': ['Hạn xử lý', 'SLA'], 'case.slaMet': ['Đúng hạn', 'Within SLA'], 'case.slaMissed': ['Trễ hạn', 'SLA missed'], 'case.overdue': ['Quá hạn', 'Overdue'],
    'case.routedQa': ['Đã chuyển cho bộ phận Đảm bảo chất lượng (QA) kèm sản phẩm và số lô.', 'Routed to Quality Assurance with the product and lot.'],
    'case.escalatedNote': ['Đã chuyển cấp {level} cho {name}.', 'Escalated to level {level}, now with {name}.'], 'case.autoEscalated': ['Hệ thống tự chuyển cấp vì quá hạn xử lý', 'Escalated automatically because the SLA was missed'],
    'case.internal': ['nội bộ', 'internal'], 'case.new': ['Tạo yêu cầu', 'New case'], 'case.report': ['Báo cáo phản ứng bất lợi', 'Adverse-event report'], 'case.noComments': ['Chưa có trao đổi nào', 'No comments yet'],
    'ae.sub': ['Tiếp nhận từ đại lý, gắn với sản phẩm và lô, do QA rà soát và kết luận (cảnh giác dược thú y).', 'Captured from dealers, linked to product and lot, reviewed and concluded by QA (pharmacovigilance).'],
    'loy.nav': ['Khách hàng thân thiết', 'Loyalty'], 'loy.title': ['Chương trình khách hàng thân thiết', 'Dealer loyalty'],
    'loy.sub': ['Điểm thuộc về tài khoản đại lý, không thuộc về nhân viên phụ trách. Sổ điểm chỉ ghi thêm, không sửa, và số dư không bao giờ âm.', 'Points belong to the dealer account, never to the salesperson. The ledger is append-only and a balance can never go negative.'],
    'loy.accounts': ['Tài khoản điểm', 'Accounts'], 'loy.ledger': ['Sổ điểm', 'Ledger'], 'loy.redemptions': ['Đổi quyền lợi', 'Redemptions'], 'loy.programs': ['Chương trình và hạng', 'Programs and tiers'],
    'loy.members': ['Đại lý tham gia', 'Enrolled dealers'], 'loy.outstanding': ['Điểm đang lưu hành', 'Points outstanding'], 'loy.earned30': ['Điểm tích trong 30 ngày', 'Earned in 30 days'], 'loy.redeemed30': ['Điểm đổi trong 30 ngày', 'Redeemed in 30 days'],
    'loy.pendingAdj': ['Điều chỉnh chờ duyệt', 'Adjustments pending'], 'loy.expiring': ['Điểm hết hạn trong 30 ngày', 'Expiring in 30 days'],
    'loy.adjust': ['Điều chỉnh điểm', 'Adjust points'], 'loy.adjustIntro': ['Điều chỉnh chỉ có hiệu lực sau khi người khác phê duyệt. Số âm để trừ điểm.', 'An adjustment takes effect only after someone else approves it. Use a negative number to deduct.'],
    'loy.adjustSent': ['Đã gửi yêu cầu điều chỉnh để phê duyệt', 'The adjustment was sent for approval'], 'loy.adjustTitle': ['Điều chỉnh {points} điểm cho {dealer}', 'Adjust {points} points for {dealer}'],
    'loy.runExpiry': ['Chạy hết hạn điểm', 'Run point expiry'], 'loy.expired': ['Đã ghi hết hạn {n} điểm', '{n} points expired'], 'loy.enrol': ['Đăng ký tham gia', 'Enrol dealer'], 'loy.notEnrolled': ['Đại lý chưa tham gia chương trình', 'The dealer is not enrolled yet'],
    'loy.balance': ['Số dư điểm', 'Point balance'], 'loy.lifetime': ['Điểm tích lũy', 'Lifetime points'], 'loy.tier': ['Hạng', 'Tier'], 'loy.nextTier': ['Còn {n} điểm để lên hạng {tier}', '{n} more points to reach {tier}'], 'loy.topTier': ['Đã ở hạng cao nhất', 'Already at the top tier'],
    'loy.available': ['Quyền lợi có thể đổi', 'Benefits available'], 'loy.redeem': ['Đổi', 'Redeem'], 'loy.unlimited': ['Không giới hạn', 'Unlimited'],
    'cmp.sub': ['Truyền thông chính thức từ doanh nghiệp tới đại lý, bằng ngôn ngữ của từng người nhận và chỉ qua kênh họ đã đồng ý.', 'Official communication from the organization to dealers, in each recipient’s language and only through channels they consented to.'],
    'cmp.targeting': ['Đối tượng nhận', 'Targeting'], 'cmp.targets': ['Danh sách đại lý', 'Target list'], 'cmp.performance': ['Hiệu quả', 'Performance'], 'cmp.targeted': ['Đại lý trong danh sách', 'Targeted'], 'cmp.reached': ['Đã gửi', 'Reached'],
    'cmp.participating': ['Tham gia', 'Participating'], 'cmp.rate': ['Tỷ lệ tham gia', 'Participation rate'], 'cmp.revenue': ['Doanh thu ghi nhận trong kỳ', 'Revenue in the period'], 'cmp.built': ['Đã lập danh sách {n} đại lý', 'Target list built: {n} dealers'],
    'cmp.respond': ['Ghi nhận phản hồi', 'Record response'], 'cmp.preview': ['Nội dung đã gửi', 'Message sent'],
    'srv.sub': ['Khảo sát sau giao hàng, sau khi xử lý yêu cầu và định kỳ. Điểm hài lòng là một đầu vào của sức khỏe đại lý.', 'Post-delivery, post-case and periodic surveys. The satisfaction score feeds dealer health.'],
    'srv.responses': ['Phản hồi', 'Responses'], 'srv.sent': ['Đã gửi', 'Sent'], 'srv.answered': ['Đã trả lời', 'Answered'], 'srv.rate': ['Tỷ lệ trả lời', 'Response rate'], 'srv.avg': ['Điểm hài lòng trung bình', 'Average satisfaction'], 'srv.sentTo': ['Đã gửi khảo sát cho {n} đại lý', 'Survey sent to {n} dealers'],
    'ann.sub': ['Tin chính thức hiển thị trên Cổng đại lý: tin công ty, thông báo sản phẩm và thu hồi.', 'Official news shown in the dealer portal: company news, product notices and recalls.'],
    'cmd.serviceCase.assign': ['Giao người xử lý', 'Assign'], 'cmd.serviceCase.start': ['Bắt đầu xử lý', 'Start work'], 'cmd.serviceCase.comment': ['Thêm trao đổi', 'Add comment'], 'cmd.serviceCase.escalate': ['Chuyển cấp trên', 'Escalate'],
    'cmd.serviceCase.resume': ['Tiếp tục xử lý', 'Resume'], 'cmd.serviceCase.resolve': ['Đã giải quyết', 'Resolve'], 'cmd.serviceCase.close': ['Đóng yêu cầu', 'Close case'], 'cmd.serviceCase.reopen': ['Mở lại', 'Reopen'],
    'cmd.adverseEvent.review': ['QA tiếp nhận rà soát', 'Start QA review'], 'cmd.adverseEvent.conclude': ['QA kết luận', 'Record QA conclusion'],
    'cmd.loyaltyProgram.suspend': ['Tạm ngưng', 'Suspend'], 'cmd.loyaltyProgram.activate': ['Kích hoạt', 'Activate'], 'cmd.benefit.redeem': ['Đổi cho đại lý', 'Redeem for a dealer'], 'cmd.benefit.deactivate': ['Ngừng áp dụng', 'Deactivate'], 'cmd.benefit.activate': ['Áp dụng lại', 'Activate'],
    'cmd.benefitRedemption.fulfil': ['Đã trao', 'Mark fulfilled'], 'cmd.benefitRedemption.cancel': ['Hủy và hoàn điểm', 'Cancel and refund'],
    'cmd.campaign.buildTargets': ['Lập danh sách đại lý', 'Build target list'], 'cmd.campaign.launch': ['Phát động', 'Launch'], 'cmd.campaign.recordParticipation': ['Ghi nhận phản hồi', 'Record response'], 'cmd.campaign.complete': ['Kết thúc', 'Complete'], 'cmd.campaign.cancel': ['Hủy chiến dịch', 'Cancel campaign'],
    'cmd.survey.publish': ['Phát hành', 'Publish'], 'cmd.survey.send': ['Gửi cho đại lý', 'Send to dealers'], 'cmd.survey.recordResponse': ['Ghi nhận trả lời', 'Record response'], 'cmd.survey.close': ['Đóng khảo sát', 'Close survey'],
    'cmd.announcement.publish': ['Phát hành', 'Publish'], 'cmd.announcement.unpublish': ['Gỡ xuống', 'Unpublish'],
    'f.slaDueAt': ['Hạn xử lý', 'SLA due'], 'f.species': ['Loài vật nuôi', 'Species'], 'f.clinicalSigns': ['Triệu chứng', 'Clinical signs'], 'f.animalsAffected': ['Số con bị ảnh hưởng', 'Animals affected'], 'f.animalsDied': ['Số con chết', 'Animals died'],
    'f.onsetDate': ['Ngày xuất hiện', 'Onset date'], 'f.eventOutcome': ['Diễn biến', 'Outcome'], 'f.resolution': ['Cách giải quyết', 'Resolution'], 'f.qaConclusion': ['Kết luận của QA', 'QA conclusion'], 'f.routedTo': ['Chuyển tới', 'Routed to'],
    'f.escalatedTo': ['Cấp tiếp nhận', 'Escalated to'], 'f.text': ['Nội dung', 'Text'], 'f.internal': ['Chỉ nội bộ', 'Internal only'], 'f.causality': ['Mức liên quan đến sản phẩm', 'Causality'], 'f.reportedToAuthority': ['Đã báo cơ quan thú y', 'Reported to the authority'],
    'f.caseId': ['Yêu cầu chăm sóc', 'Service case'], 'f.pointsCost': ['Số điểm cần', 'Points cost'], 'f.minTier': ['Hạng tối thiểu', 'Minimum tier'], 'f.stock': ['Còn lại', 'Stock'], 'f.earnBasis': ['Tích điểm khi', 'Earn on'],
    'f.earnUnit': ['Số tiền cho 1 điểm', 'Amount per point'], 'f.expiryMonths': ['Hạn điểm (tháng)', 'Point expiry (months)'], 'f.tiers': ['Các hạng', 'Tiers'], 'f.minPoints': ['Điểm tích lũy tối thiểu', 'Minimum lifetime points'],
    'f.multiplier': ['Hệ số tích điểm', 'Earn multiplier'], 'f.points': ['Điểm', 'Points'], 'f.balanceAfter': ['Số dư sau', 'Balance after'], 'f.benefitId': ['Quyền lợi', 'Benefit'], 'f.segment': ['Nhóm đại lý', 'Segment'],
    'f.classifications': ['Phân hạng', 'Classifications'], 'f.targetTerritories': ['Địa bàn', 'Territories'], 'f.targetRevenue': ['Doanh thu mục tiêu', 'Target revenue'], 'f.budget': ['Ngân sách', 'Budget'], 'f.questions': ['Câu hỏi', 'Questions'],
    'f.kind': ['Kiểu trả lời', 'Answer type'], 'f.audience': ['Đối tượng', 'Audience'], 'f.body': ['Nội dung', 'Body'], 'f.publishedAt': ['Phát hành lúc', 'Published at'], 'f.response': ['Phản hồi', 'Response'], 'f.dealerIds': ['Đại lý', 'Dealers'],
    'f.responseId': ['Đại lý trả lời', 'Responding dealer'], 'f.comment': ['Ý kiến thêm', 'Comment'], 'f.expiresAt': ['Hết hạn', 'Expires'], 'f.respondedAt': ['Phản hồi lúc', 'Responded at'],
    'st.DELIVERY': ['Giao hàng', 'Delivery'], 'st.ORDER': ['Đơn hàng', 'Order'], 'st.BILLING': ['Hóa đơn và công nợ', 'Billing'], 'st.PRODUCT_QUALITY': ['Chất lượng sản phẩm', 'Product quality'], 'st.ADVERSE_EVENT': ['Phản ứng bất lợi', 'Adverse event'],
    'st.QA': ['Đảm bảo chất lượng (QA)', 'Quality Assurance'], 'st.RECOVERED': ['Đã hồi phục', 'Recovered'], 'st.RECOVERING': ['Đang hồi phục', 'Recovering'], 'st.DIED': ['Chết', 'Died'], 'st.UNKNOWN': ['Chưa rõ', 'Unknown'],
    'st.PROBABLE': ['Nhiều khả năng liên quan', 'Probable'], 'st.POSSIBLE': ['Có thể liên quan', 'Possible'], 'st.UNLIKELY': ['Ít khả năng liên quan', 'Unlikely'], 'st.UNASSESSABLE': ['Không đủ dữ liệu', 'Unassessable'],
    'st.EARN': ['Tích điểm', 'Earn'], 'st.REDEEM': ['Đổi điểm', 'Redeem'], 'st.EXPIRE': ['Hết hạn', 'Expire'], 'st.ADJUST': ['Điều chỉnh', 'Adjust'], 'st.PAYMENT': ['Thu tiền', 'Payment received'], 'st.INVOICE': ['Xuất hóa đơn', 'Invoice posted'],
    'st.MEMBER': ['Thành viên', 'Member'], 'st.SILVER': ['Bạc', 'Silver'], 'st.GOLD': ['Vàng', 'Gold'], 'st.PLATINUM': ['Bạch kim', 'Platinum'],
    'st.VOUCHER': ['Phiếu mua hàng', 'Voucher'], 'st.TRAINING': ['Tập huấn', 'Training'], 'st.MERCHANDISE': ['Quà tặng', 'Merchandise'], 'st.TECHNICAL_SERVICE': ['Dịch vụ kỹ thuật', 'Technical service'], 'st.EVENT': ['Sự kiện', 'Event'],
    'st.REQUESTED': ['Đã yêu cầu', 'Requested'], 'st.FULFILLED': ['Đã trao', 'Fulfilled'],
    'st.PROMOTION': ['Khuyến mãi', 'Promotion'], 'st.TRAINING_EVENT': ['Hội thảo, tập huấn', 'Training event'], 'st.PRODUCT_LAUNCH': ['Ra mắt sản phẩm', 'Product launch'], 'st.SEASONAL_PROGRAM': ['Chương trình mùa vụ', 'Seasonal program'], 'st.LOYALTY_BOOST': ['Thúc đẩy tích điểm', 'Loyalty boost'],
    'st.SMS': ['SMS', 'SMS'], 'st.ALL_DEALERS': ['Mọi đại lý đang hoạt động', 'All active dealers'], 'st.HIGH_RISK': ['Đại lý rủi ro cao', 'High-risk dealers'], 'st.DECLINING_REVENUE': ['Doanh thu đang giảm', 'Declining revenue'],
    'st.LOYALTY_MEMBERS': ['Thành viên thân thiết', 'Loyalty members'], 'st.NO_RECENT_ORDER': ['Chưa đặt hàng 60 ngày', 'No order in 60 days'],
    'st.TARGETED': ['Trong danh sách', 'Targeted'], 'st.PARTICIPATING': ['Tham gia', 'Participating'], 'st.DECLINED': ['Từ chối', 'Declined'],
    'st.POST_DELIVERY': ['Sau giao hàng', 'Post-delivery'], 'st.POST_CASE': ['Sau xử lý yêu cầu', 'Post-case'], 'st.PERIODIC': ['Định kỳ', 'Periodic'], 'st.RATING': ['Thang điểm 1–5', 'Rating 1–5'], 'st.YES_NO': ['Có / không', 'Yes / no'], 'st.FREE_TEXT': ['Tự do', 'Free text'], 'st.ANSWERED': ['Đã trả lời', 'Answered'],
    'st.NEWS': ['Tin công ty', 'Company news'], 'st.PRODUCT_NOTICE': ['Thông báo sản phẩm', 'Product notice'], 'st.RECALL_NOTICE': ['Thông báo thu hồi', 'Recall notice'], 'st.REGULATORY': ['Quy định', 'Regulatory'], 'st.ALL': ['Tất cả đại lý', 'All dealers'],
    'tab.loyalty': ['Thân thiết', 'Loyalty'], 'tab.cases': ['Chăm sóc', 'Care'], 'tab.comments': ['Trao đổi', 'Comments'], 'tab.targets': ['Đại lý nhận', 'Targets'], 'tab.responses': ['Phản hồi', 'Responses'],
    'apr.type.LOYALTY_ADJUSTMENT': ['Điều chỉnh điểm thân thiết', 'Loyalty point adjustment'],
    'err.LOYALTY_INSUFFICIENT': ['Không đủ điểm: số dư {balance}, cần {requested}', 'Not enough points: balance {balance}, {requested} needed'], 'err.LOYALTY_ZERO': ['Số điểm phải khác 0', 'The number of points cannot be zero'],
    'err.LOYALTY_NO_PROGRAM': ['Chưa có chương trình thân thiết đang hoạt động', 'There is no active loyalty program'], 'err.LOYALTY_NOT_ENROLLED': ['Đại lý chưa tham gia chương trình thân thiết', 'The dealer is not enrolled in the loyalty program'],
    'err.LOYALTY_TIER_REQUIRED': ['Quyền lợi này dành cho hạng {tier} trở lên', 'This benefit needs tier {tier} or above'], 'err.ADJUSTMENT_PENDING': ['Đại lý đang có một yêu cầu điều chỉnh chờ duyệt', 'The dealer already has an adjustment awaiting approval'],
    'err.BENEFIT_INACTIVE': ['Quyền lợi không còn áp dụng', 'The benefit is not active'], 'err.BENEFIT_OUT_OF_STOCK': ['Quyền lợi chỉ còn {stock}', 'Only {stock} of this benefit are left'],
    'err.COMPLAINT_NEEDS_LOT': ['Khiếu nại chất lượng và phản ứng bất lợi phải ghi sản phẩm và số lô', 'Quality complaints and adverse events must name the product and the lot'],
    'err.LOT_PRODUCT_MISMATCH': ['Số lô không thuộc sản phẩm đã chọn', 'The lot does not belong to the selected product'], 'err.ADVERSE_INCOMPLETE': ['Báo cáo phản ứng bất lợi cần loài vật nuôi, triệu chứng và diễn biến', 'An adverse-event report needs the species, the clinical signs and the outcome'],
    'err.CASE_QA_REQUIRED': ['Yêu cầu đã chuyển QA cần có kết luận của QA trước khi giải quyết', 'A case routed to QA needs the QA conclusion before it is resolved'],
    'err.CAMPAIGN_NO_TARGETS': ['Chiến dịch chưa có danh sách đại lý', 'The campaign has no target list'], 'err.CONTENT_INCOMPLETE': ['Nội dung cần đủ cả tiếng Việt và tiếng Anh', 'The content needs both Vietnamese and English'],
    'err.DATE_RANGE': ['Ngày kết thúc phải sau ngày bắt đầu', 'The end date must be after the start date'], 'err.NOT_A_TARGET': ['Đại lý không thuộc danh sách của chiến dịch', 'The dealer is not on the campaign’s target list'],
    'err.SURVEY_NO_RATING': ['Khảo sát cần ít nhất một câu hỏi chấm điểm', 'A survey needs at least one rating question'], 'err.SURVEY_NOT_SENT': ['Đại lý chưa được gửi khảo sát này hoặc đã trả lời', 'This dealer was not sent the survey or has already answered'],
    'ntf.caseAssigned': ['Bạn được giao yêu cầu {no}: {subject}', 'Case {no} was assigned to you: {subject}'], 'ntf.caseEscalated': ['Yêu cầu {no} của {dealer} được chuyển cấp cho bạn', 'Case {no} from {dealer} was escalated to you'],
    'ntf.qualityComplaint': ['Khiếu nại chất lượng {no} từ {dealer} cần QA xử lý', 'Quality complaint {no} from {dealer} needs QA'], 'ntf.lowSatisfaction': ['{dealer} chấm điểm hài lòng thấp ({score}/100)', '{dealer} gave a low satisfaction score ({score}/100)'],
    'ntf.loyaltyAdjusted': ['Đã điều chỉnh {points} điểm cho {dealer}', '{points} points adjusted for {dealer}'],
  });
  for (const [code, kind] of [['REQUESTED', 'warn'], ['FULFILLED', 'good'], ['ANSWERED', 'good'], ['PARTICIPATING', 'good'], ['DECLINED', 'bad'], ['TARGETED', 'neutral'], ['NO_CONSENT', 'warn']]) UI.setKind(code, kind);

  const L = (vi, en) => ({ vi, en });
  const HOUR = 36e5;
  const ago = (hours) => new Date(Date.now() - hours * HOUR).toISOString();
  const visible = (r) => P.canSeeDealer(r.dealerAccountId);
  const visibleDealer = (d) => P.canSeeDealer(d.id);
  const bothLanguages = (v) => !!v && !!String(v.vi || '').trim() && !!String(v.en || '').trim();
  const userCol = (name) => ({ key: name, label: () => P.tf(name), render: (r) => P.userName(r[name]), text: (r) => P.userName(r[name]) });
  const firstWithRole = (role) => (P.usersWithRole(role)[0] || {}).id || null;
  const primaryContact = (dealerId) => P.find('dealerContacts', (c) => c.dealerAccountId === dealerId && c.isPrimary) || {};

  // ---- loyalty ledger -----------------------------------------------------
  const ledger = (accountId) => P.sum(P.where('loyaltyTransactions', (t) => t.accountId === accountId), 'points');
  const addMonths = (iso, months) => { const d = new Date(iso); d.setMonth(d.getMonth() + months); return d.toISOString().slice(0, 10); };
  const tiersOf = (program) => (program.tiers || []).slice().sort((a, b) => a.minPoints - b.minPoints);
  const tierFor = (program, lifetime) => tiersOf(program).filter((t) => t.minPoints <= lifetime).pop() || tiersOf(program)[0] || { code: 'MEMBER', multiplier: 1 };
  const tierRank = (program, code) => tiersOf(program).findIndex((t) => t.code === code);
  const tierName = (code) => { const p = loyalty.program() || {}; const t = (p.tiers || []).find((x) => x.code === code); return t ? P.L(t.name) : code || ''; };
  function consume(accountId, points) {
    let left = points;
    for (const lot of P.where('loyaltyTransactions', (t) => t.accountId === accountId && t.type === 'EARN' && t.remaining > 0).sort((a, b) => (a.occurredAt < b.occurredAt ? -1 : 1))) {
      if (left <= 0) break;
      const take = Math.min(lot.remaining, left);
      lot.remaining -= take; left -= take;
    }
  }
  function expireLot(lot) {
    const points = Math.min(lot.remaining, ledger(lot.accountId));
    if (points > 0) loyalty.post({ dealerAccountId: lot.dealerAccountId, type: 'EXPIRE', points: -points, sourceType: 'loyaltyTransaction', sourceId: lot.id, key: 'EXP:' + lot.id });
    lot.remaining = 0;
    return Math.max(0, points);
  }
  const loyalty = (P.svc.loyalty = {
    program: () => P.find('loyaltyPrograms', (p) => p.status === 'ACTIVE'),
    account(dealerAccountId, create) {
      const found = P.find('loyaltyAccounts', (a) => a.dealerAccountId === dealerAccountId);
      if (found || !create) return found || null;
      const program = loyalty.program();
      if (!program) P.fail('LOYALTY_NO_PROGRAM');
      if (!P.get('dealerAccounts', dealerAccountId)) P.fail('NOT_FOUND');
      const acc = P.insert('loyaltyAccounts', { dealerAccountId, programId: program.id, balance: 0, lifetimePoints: 0, tier: tierFor(program, 0).code, enrolledAt: P.today() });
      P.audit('LOYALTY_ENROLLED', 'dealerAccount', dealerAccountId, { programId: program.id });
      return acc;
    },
    balance(dealerAccountId) { const acc = loyalty.account(dealerAccountId); return acc ? ledger(acc.id) : 0; },
    // the only write path for points: idempotent per key, never below zero
    post({ dealerAccountId, type, points, sourceType, sourceId, key, note, expiresAt }) {
      if (key) { const dup = P.find('loyaltyTransactions', (t) => t.idempotencyKey === key); if (dup) return dup; }
      const delta = Math.round(Number(points) || 0);
      if (!delta) P.fail('LOYALTY_ZERO');
      const acc = loyalty.account(dealerAccountId, true);
      const balance = ledger(acc.id);
      if (balance + delta < 0) P.fail('LOYALTY_INSUFFICIENT', { balance: P.fmt.num(balance), requested: P.fmt.num(-delta) });
      const earned = type === 'EARN';
      const tx = P.insert('loyaltyTransactions', { no: P.nextNo('LT'), accountId: acc.id, dealerAccountId, type, points: delta, balanceAfter: balance + delta, sourceType: sourceType || null, sourceId: sourceId || null, idempotencyKey: key || null, note: note || null, occurredAt: P.now(), expiresAt: earned ? expiresAt || null : null, remaining: earned ? delta : null });
      if (delta < 0 && type !== 'EXPIRE') consume(acc.id, -delta);
      const lifetime = acc.lifetimePoints + (earned ? delta : 0);
      const program = P.get('loyaltyPrograms', acc.programId) || loyalty.program() || {};
      P.update('loyaltyAccounts', acc.id, { balance: balance + delta, lifetimePoints: lifetime, tier: tierFor(program, lifetime).code });
      P.audit('LOYALTY_' + type, 'dealerAccount', dealerAccountId, { points: delta, key: key || null, transactionId: tx.id });
      P.emit('LoyaltyPointsPosted', { dealerAccountId, type, points: delta });
      return tx;
    },
    earn(dealerAccountId, amount, sourceType, sourceId) {
      const program = loyalty.program();
      if (!program || !P.get('dealerAccounts', dealerAccountId)) return null;
      const acc = loyalty.account(dealerAccountId, true);
      const points = Math.floor((Number(amount) / program.earnUnit) * (tierFor(program, acc.lifetimePoints).multiplier || 1));
      if (points <= 0) return null;
      return loyalty.post({ dealerAccountId, type: 'EARN', points, sourceType, sourceId, key: 'EARN:' + sourceType + ':' + sourceId, expiresAt: addMonths(P.now(), program.expiryMonths || 12) });
    },
    redeemBenefit({ dealerAccountId, benefitId, qty, key }) {
      P.requireCan('loyalty.redeem');
      if (key) { const dup = P.find('benefitRedemptions', (r) => r.idempotencyKey === key); if (dup) return dup; }
      const benefit = P.get('loyaltyBenefits', benefitId);
      if (!benefit || benefit.status !== 'ACTIVE') P.fail('BENEFIT_INACTIVE');
      if (!P.canSeeDealer(dealerAccountId)) P.fail('NOT_FOUND');
      const acc = loyalty.account(dealerAccountId);
      if (!acc) P.fail('LOYALTY_NOT_ENROLLED');
      const program = P.get('loyaltyPrograms', acc.programId) || {};
      const n = Math.max(1, Math.round(Number(qty) || 1));
      if (benefit.minTier && tierRank(program, acc.tier) < tierRank(program, benefit.minTier)) P.fail('LOYALTY_TIER_REQUIRED', { tier: tierName(benefit.minTier) });
      if (benefit.stock != null && benefit.stock < n) P.fail('BENEFIT_OUT_OF_STOCK', { stock: benefit.stock });
      const id = P.id('red'), points = benefit.pointsCost * n;
      const tx = loyalty.post({ dealerAccountId, type: 'REDEEM', points: -points, sourceType: 'benefitRedemption', sourceId: id, key: 'RED:' + id, note: P.L(benefit.name) });
      if (benefit.stock != null) P.update('loyaltyBenefits', benefit.id, { stock: benefit.stock - n });
      return P.insert('benefitRedemptions', { id, no: P.nextNo('DQ'), dealerAccountId, benefitId, qty: n, points, transactionId: tx.id, idempotencyKey: key || null, status: 'REQUESTED', statusHistory: [{ status: 'REQUESTED', at: P.now(), by: P.session.userId, cmd: 'create' }] });
    },
    expire(asOf) {
      const day = asOf || P.today();
      return P.sum(P.where('loyaltyTransactions', (t) => t.type === 'EARN' && t.remaining > 0 && t.expiresAt && t.expiresAt < day), expireLot);
    },
    requestAdjustment({ dealerAccountId, points, reason }) {
      P.requireCan('loyalty.adjust');
      const dealer = P.get('dealerAccounts', dealerAccountId);
      if (!dealer || !P.canSeeDealer(dealerAccountId)) P.fail('NOT_FOUND');
      const delta = Math.round(Number(points) || 0), why = String(reason || '').trim();
      if (!delta) P.fail('LOYALTY_ZERO');
      if (!why) P.fail('REQUIRED');
      const balance = loyalty.balance(dealerAccountId);
      if (balance + delta < 0) P.fail('LOYALTY_INSUFFICIENT', { balance: P.fmt.num(balance), requested: P.fmt.num(-delta) });
      if (P.find('approvalRequests', (a) => a.type === 'LOYALTY_ADJUSTMENT' && a.entityId === dealerAccountId && a.status === 'PENDING')) P.fail('ADJUSTMENT_PENDING');
      P.audit('LOYALTY_ADJUSTMENT_REQUESTED', 'dealerAccount', dealerAccountId, { points: delta, reason: why });
      return P.svc.approval.request({ type: 'LOYALTY_ADJUSTMENT', entityKey: 'dealerAccount', entityId: dealerAccountId, title: P.t('loy.adjustTitle', { points: (delta > 0 ? '+' : '') + delta, dealer: dealer.name }), note: why, perm: 'loyalty.approve', payload: { dealerAccountId, points: delta, reason: why } });
    },
  });
  P.svc.approval.handle('LOYALTY_ADJUSTMENT', { approved: (req) => {
    const p = req.payload;
    loyalty.post({ dealerAccountId: p.dealerAccountId, type: 'ADJUST', points: p.points, sourceType: 'approvalRequest', sourceId: req.id, key: 'ADJ:' + req.id, note: p.reason });
    P.audit('LOYALTY_ADJUSTMENT_APPROVED', 'dealerAccount', p.dealerAccountId, { points: p.points, requestedBy: req.requestedBy, approvalId: req.id });
    P.notify({ to: req.requestedBy, key: 'ntf.loyaltyAdjusted', params: { points: p.points, dealer: P.labelOf('dealerAccounts', p.dealerAccountId) }, link: P.href('dealerAccount', p.dealerAccountId) });
  } });
  P.on('CustomerPaymentReceived', (p, msg) => {
    const program = loyalty.program();
    if (!program || program.earnBasis !== 'PAYMENT') return;
    const receipt = P.find('receipts', (r) => r.invoiceId === p.invoiceId && r.amount === p.amount);
    loyalty.earn(p.dealerAccountId, p.amount, 'receipt', receipt ? receipt.id : msg.id);
  });
  P.on('CustomerInvoicePosted', (p) => { const program = loyalty.program(); if (program && program.earnBasis === 'INVOICE') loyalty.earn(p.dealerAccountId, p.total, 'customerInvoice', p.invoiceId); });

  P.entity({
    key: 'loyaltyProgram', collection: 'loyaltyPrograms', path: 'loyalty-programs', perm: { read: 'loyalty.read', create: 'loyalty.manage', update: 'loyalty.manage' },
    title: (r) => P.L(r.name), sub: (r) => P.L(r.description), statusField: 'status', initial: 'ACTIVE',
    columns: ['code', 'name', 'earnBasis', 'earnUnit', 'expiryMonths', 'status'],
    fields: [
      { name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'description', type: 'i18n' },
      { name: 'earnBasis', type: 'select', options: ['PAYMENT', 'INVOICE'], required: true, default: 'PAYMENT' }, { name: 'earnUnit', type: 'money', required: true, default: 100000, min: 1 }, { name: 'expiryMonths', type: 'number', required: true, default: 12, min: 1 },
      { name: 'tiers', type: 'lines', required: true, newLine: () => ({ minPoints: 0, multiplier: 1 }), fields: [{ name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'minPoints', type: 'number', min: 0 }, { name: 'multiplier', type: 'number', min: 0 }] },
      { name: 'status', type: 'select', auto: true },
    ],
    commands: [{ name: 'suspend', from: ['ACTIVE'], to: 'SUSPENDED', perm: 'loyalty.manage', reason: true }, { name: 'activate', from: ['SUSPENDED'], to: 'ACTIVE', perm: 'loyalty.manage' }],
  });

  const tierOptions = () => tiersOf(loyalty.program() || {}).map((t) => ({ value: t.code, label: P.L(t.name) }));
  const enrolledDealer = (d) => P.canSeeDealer(d.id) && !!loyalty.account(d.id);
  P.entity({
    key: 'benefit', collection: 'loyaltyBenefits', path: 'benefits', nav: { section: 'crp', order: 13 }, perm: { read: 'loyalty.read', create: 'loyalty.manage', update: 'loyalty.manage' },
    title: (r) => P.L(r.name), sub: (r) => P.L(r.description), statusField: 'status', initial: 'ACTIVE',
    columns: ['code', 'name', 'category', 'pointsCost', 'minTier', 'stock', 'status'],
    fields: [
      { name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'description', type: 'i18n' },
      { name: 'category', type: 'select', options: ['VOUCHER', 'TRAINING', 'MERCHANDISE', 'TECHNICAL_SERVICE', 'EVENT'], required: true },
      { name: 'pointsCost', type: 'number', required: true, min: 1 }, { name: 'minTier', type: 'select', options: tierOptions, render: (r) => tierName(r.minTier) },
      { name: 'stock', type: 'number', min: 0, hint: () => P.t('loy.unlimited'), render: (r) => (r.stock == null ? P.t('loy.unlimited') : P.fmt.num(r.stock)) }, { name: 'status', type: 'select', auto: true },
    ],
    commands: [
      { name: 'redeem', from: ['ACTIVE'], perm: 'loyalty.redeem', primary: true,
        form: [{ name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: enrolledDealer }, { name: 'qty', type: 'number', required: true, default: 1, min: 1 }],
        values: () => ({ dealerAccountId: P.vs('loy.dealer', null), qty: 1 }), run: (r, i) => { loyalty.redeemBenefit({ dealerAccountId: i.dealerAccountId, benefitId: r.id, qty: i.qty }); } },
      { name: 'deactivate', from: ['ACTIVE'], to: 'INACTIVE', perm: 'loyalty.manage' }, { name: 'activate', from: ['INACTIVE'], to: 'ACTIVE', perm: 'loyalty.manage' },
    ],
  });
  const redemptionButtons = (r) => (r.status === 'REQUESTED' && P.can('loyalty.redeem') ? h('div', { class: 'actions' }, UI.btn(P.t('cmd.benefitRedemption.fulfil'), () => P.runCommand('benefitRedemption', 'fulfil', r), 'ghost'), UI.btn(P.t('cmd.benefitRedemption.cancel'), () => P.runCommand('benefitRedemption', 'cancel', r), 'ghost')) : '');
  P.entity({
    key: 'benefitRedemption', collection: 'benefitRedemptions', path: 'redemptions', detail: false, create: false, edit: false, perm: { read: 'loyalty.read' },
    title: (r) => r.no, statusField: 'status', scope: visible,
    columns: ['no', 'dealerAccountId', 'benefitId', 'qty', 'points', 'createdAt', 'status', { key: 'x', label: '', render: redemptionButtons }],
    fields: [{ name: 'no' }, { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts' }, { name: 'benefitId', type: 'ref', collection: 'loyaltyBenefits' }, { name: 'qty', type: 'number' }, { name: 'points', type: 'number' }, { name: 'createdAt', type: 'datetime' }, { name: 'status', type: 'select' }],
    commands: [
      { name: 'fulfil', from: ['REQUESTED'], to: 'FULFILLED', perm: 'loyalty.redeem', confirm: true, run: (r) => { r.fulfilledAt = P.now(); } },
      { name: 'cancel', from: ['REQUESTED'], to: 'CANCELLED', perm: 'loyalty.redeem', reason: true, danger: true, run: (r, i) => {
        loyalty.post({ dealerAccountId: r.dealerAccountId, type: 'ADJUST', points: r.points, sourceType: 'benefitRedemption', sourceId: r.id, key: 'REFUND:' + r.id, note: i.reason });
        const b = P.get('loyaltyBenefits', r.benefitId);
        if (b && b.stock != null) P.update('loyaltyBenefits', b.id, { stock: b.stock + r.qty });
      } },
    ],
  });

  const txCols = (withDealer) => [
    { key: 'occurredAt', label: () => P.tf('occurredAt'), render: (t) => P.fmt.datetime(t.occurredAt) }, { key: 'no', label: () => P.tf('no') },
    withDealer ? { key: 'dealerAccountId', label: () => P.tf('dealerAccountId'), render: (t) => P.linkTo('dealerAccount', t.dealerAccountId), text: (t) => P.labelOf('dealerAccounts', t.dealerAccountId) } : null,
    { key: 'type', label: () => P.tf('type'), render: (t) => UI.badge(t.type, null, t.points > 0 ? 'good' : 'neutral'), text: (t) => P.ts(t.type) },
    { key: 'points', label: () => P.tf('points'), align: 'right', render: (t) => (t.points > 0 ? '+' : '') + P.fmt.num(t.points) }, { key: 'balanceAfter', label: () => P.tf('balanceAfter'), align: 'right', render: (t) => P.fmt.num(t.balanceAfter) },
    { key: 'expiresAt', label: () => P.tf('expiresAt'), render: (t) => P.fmt.date(t.expiresAt) }, { key: 'note', label: () => P.tf('note') },
  ];
  const byTime = (a, b) => (a.occurredAt < b.occurredAt ? 1 : -1);
  const expiringSoon = (accountId) => P.sum(P.where('loyaltyTransactions', (t) => (!accountId || t.accountId === accountId) && t.type === 'EARN' && t.remaining > 0 && t.expiresAt && t.expiresAt <= P.days(30) && visible(t)), 'remaining');
  function adjustDialog(preset) {
    UI.formModal({ title: P.t('loy.adjust'), intro: P.t('loy.adjustIntro'), values: preset || {},
      fields: [{ name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, filter: enrolledDealer }, { name: 'points', type: 'number', required: true }, { name: 'reason', type: 'textarea', required: true }],
      onSubmit: (v) => P.cmd('loyalty.adjust', () => { loyalty.requestAdjustment(v); UI.toast(P.t('loy.adjustSent'), 'warn'); }) });
  }
  const enrol = (dealerId) => P.cmd('loyalty.enrol', () => { P.requireCan('loyalty.manage'); loyalty.account(dealerId, true); UI.toast(P.t('c.saved')); });
  function loyaltyPage() {
    const accounts = P.where('loyaltyAccounts', visible), txs = P.where('loyaltyTransactions', visible).sort(byTime);
    const from = ago(24 * 30);
    const recent = txs.filter((t) => t.occurredAt >= from);
    return UI.page({ title: P.t('loy.title'), subtitle: P.t('loy.sub'), actions: [
      P.can('loyalty.manage') ? UI.btn(P.t('loy.runExpiry'), () => P.cmd('loyalty.expire', () => { P.requireCan('loyalty.manage'); UI.toast(P.t('loy.expired', { n: loyalty.expire() })); }), 'ghost') : null,
      P.can('loyalty.adjust') ? UI.btn(P.t('loy.adjust'), () => adjustDialog(), 'primary') : null,
    ], body: [
      UI.stats(UI.stat(P.t('loy.members'), accounts.length), UI.stat(P.t('loy.outstanding'), P.fmt.num(P.sum(accounts, 'balance'))), UI.stat(P.t('loy.earned30'), P.fmt.num(P.sum(recent.filter((t) => t.type === 'EARN'), 'points')), null, 'info'),
        UI.stat(P.t('loy.redeemed30'), P.fmt.num(-P.sum(recent.filter((t) => t.type === 'REDEEM'), 'points'))), UI.stat(P.t('loy.expiring'), P.fmt.num(expiringSoon()), null, 'warn'),
        UI.stat(P.t('loy.pendingAdj'), P.where('approvalRequests', (a) => a.type === 'LOYALTY_ADJUSTMENT' && a.status === 'PENDING').length, null, 'warn')),
      UI.tabs([
        { key: 'accounts', label: P.t('loy.accounts'), count: accounts.length, render: () => UI.section(null, UI.table({ key: 'loy-acc', rows: accounts, onRow: (a) => { P.vsSet('tab:dealerAccount:' + a.dealerAccountId, 'loyalty'); P.go(P.href('dealerAccount', a.dealerAccountId)); }, cols: [
          { key: 'dealerAccountId', label: () => P.tf('dealerAccountId'), render: (a) => P.labelOf('dealerAccounts', a.dealerAccountId), text: (a) => P.labelOf('dealerAccounts', a.dealerAccountId) },
          { key: 'tier', label: () => P.t('loy.tier'), render: (a) => UI.badge(a.tier, tierName(a.tier), 'info'), text: (a) => tierName(a.tier) },
          { key: 'balance', label: () => P.t('loy.balance'), align: 'right', render: (a) => P.fmt.num(a.balance) }, { key: 'lifetimePoints', label: () => P.t('loy.lifetime'), align: 'right', render: (a) => P.fmt.num(a.lifetimePoints) },
          { key: 'exp', label: () => P.t('loy.expiring'), align: 'right', value: (a) => expiringSoon(a.id), render: (a) => P.fmt.num(expiringSoon(a.id)) }, { key: 'enrolledAt', label: () => P.tf('startDate'), render: (a) => P.fmt.date(a.enrolledAt) },
        ] })) },
        { key: 'ledger', label: P.t('loy.ledger'), render: () => UI.section(null, UI.table({ key: 'loy-tx', rows: txs, cols: txCols(true) })) },
        { key: 'redemptions', label: P.t('loy.redemptions'), render: () => UI.section(null, P.rel('benefitRedemption', P.where('benefitRedemptions', visible))) },
        { key: 'programs', label: P.t('loy.programs'), render: () => UI.section(null, P.rel('loyaltyProgram', P.all('loyaltyPrograms')), [P.can('loyalty.manage') ? UI.btn('+ ' + P.t('ent.loyaltyProgram'), () => P.createEntity('loyaltyProgram')) : null]) },
      ], 'loyalty'),
    ] });
  }
  P.page({ path: 'loyalty', perm: 'loyalty.read', render: loyaltyPage, nav: { section: 'crp', order: 12, label: 'loy.nav' } });

  function loyaltyTab(d) {
    const acc = loyalty.account(d.id);
    if (!acc) return UI.section(null, UI.empty(P.t('loy.notEnrolled')), [P.can('loyalty.manage') ? UI.btn(P.t('loy.enrol'), () => enrol(d.id), 'primary') : null]);
    const program = P.get('loyaltyPrograms', acc.programId) || {};
    const next = tiersOf(program).find((t) => t.minPoints > acc.lifetimePoints);
    const benefits = P.where('loyaltyBenefits', (b) => b.status === 'ACTIVE');
    const allowed = (b) => !b.minTier || tierRank(program, acc.tier) >= tierRank(program, b.minTier);
    const redeem = (b) => { P.vsSet('loy.dealer', d.id); P.runCommand('benefit', 'redeem', b); };
    return [
      UI.note(P.t('loy.sub')),
      UI.section(P.L(program.name), UI.stats(UI.stat(P.t('loy.balance'), P.fmt.num(acc.balance)), UI.stat(P.t('loy.tier'), UI.badge(acc.tier, tierName(acc.tier), 'info'), next ? P.t('loy.nextTier', { n: P.fmt.num(next.minPoints - acc.lifetimePoints), tier: P.L(next.name) }) : P.t('loy.topTier')),
        UI.stat(P.t('loy.lifetime'), P.fmt.num(acc.lifetimePoints)), UI.stat(P.t('loy.expiring'), P.fmt.num(expiringSoon(acc.id)), null, 'warn')), [P.can('loyalty.adjust') ? UI.btn(P.t('loy.adjust'), () => adjustDialog({ dealerAccountId: d.id })) : null]),
      UI.section(P.t('loy.available'), UI.table({ key: 'loy-b:' + d.id, search: false, rows: benefits, cols: [
        { key: 'name', label: () => P.tf('benefitId'), render: (b) => P.L(b.name) }, { key: 'category', label: () => P.tf('category'), render: (b) => P.ts(b.category) },
        { key: 'pointsCost', label: () => P.tf('pointsCost'), align: 'right', render: (b) => P.fmt.num(b.pointsCost) }, { key: 'minTier', label: () => P.tf('minTier'), render: (b) => tierName(b.minTier) },
        { key: 'x', label: '', render: (b) => (P.can('loyalty.redeem') && allowed(b) && acc.balance >= b.pointsCost ? UI.btn(P.t('loy.redeem'), () => redeem(b), 'primary') : '') },
      ] })),
      UI.section(P.t('loy.ledger'), UI.table({ key: 'loy-l:' + d.id, search: false, rows: P.where('loyaltyTransactions', (t) => t.accountId === acc.id).sort(byTime), cols: txCols(false) })),
    ];
  }

  // ---- campaigns ----------------------------------------------------------
  const declining = (d) => { const m = P.svc.rev.monthly(d.id, 7).slice(0, 6); const prior = P.sum(m.slice(0, 3), 'revenue'); return prior > 0 && P.sum(m.slice(3), 'revenue') < prior * 0.85; };
  const SEGMENTS = {
    ALL_DEALERS: () => true, HIGH_RISK: (d) => ['HIGH', 'CRITICAL'].includes(d.riskLevel), DECLINING_REVENUE: declining, LOYALTY_MEMBERS: (d) => !!loyalty.account(d.id),
    NO_RECENT_ORDER: (d) => !P.find('salesOrders', (o) => o.dealerAccountId === d.id && o.orderDate >= P.days(-60)),
  };
  const matchDealers = (c) => P.where('dealerAccounts', (d) => ['ACTIVE', 'REACTIVATED'].includes(d.status) && (!(c.classifications || []).length || c.classifications.includes(d.classification)) && (!(c.targetTerritories || []).length || c.targetTerritories.includes(d.territoryId)) && (SEGMENTS[c.segment] || SEGMENTS.ALL_DEALERS)(d));
  const targetsOf = (campaignId) => P.where('campaignTargets', (t) => t.campaignId === campaignId);
  const hasConsent = (c, dealer, contact) => (c.channel === 'PORTAL' ? !!dealer.portalActive : (contact.consent || []).includes(String(c.channel).toLowerCase()));
  function sendTarget(c, t) {
    const dealer = P.get('dealerAccounts', t.dealerAccountId) || {}, contact = primaryContact(t.dealerAccountId);
    const locale = contact.preferredLocale || 'vi';
    const ok = hasConsent(c, dealer, contact);
    P.update('campaignTargets', t.id, { status: ok ? 'SENT' : 'NO_CONSENT', locale, message: ok ? P.L(c.message, locale) : null, sentAt: ok ? P.now() : null });
  }
  function performance(c) {
    const all = targetsOf(c.id), joined = all.filter((t) => t.status === 'PARTICIPATING');
    const ids = new Set(joined.map((t) => t.dealerAccountId));
    const reached = all.filter((t) => ['SENT', 'PARTICIPATING', 'DECLINED'].includes(t.status)).length;
    const revenue = P.sum(P.where('customerInvoices', (v) => ids.has(v.dealerAccountId) && v.status !== 'CANCELLED' && v.date >= c.startDate && v.date <= c.endDate), 'total');
    return { targeted: all.length, reached, participating: joined.length, rate: reached ? joined.length / reached : 0, revenue };
  }
  const respondFor = (c, t) => { P.vsSet('cmp.dealer', t.dealerAccountId); P.runCommand('campaign', 'recordParticipation', c); };
  P.entity({
    key: 'campaign', collection: 'campaigns', path: 'campaigns', nav: { section: 'crp', order: 14 }, subtitle: 'cmp.sub', number: { field: 'no', prefix: 'CD' },
    perm: { read: 'campaign.read', create: 'campaign.create', update: 'campaign.update' },
    title: (r) => P.L(r.name), sub: (r) => r.no, statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'ACTIVE', 'COMPLETED'], editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'name', 'type', 'segment', 'startDate', 'endDate', { key: 'n', label: () => P.t('cmp.targeted'), align: 'right', value: (r) => targetsOf(r.id).length }, 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'name', type: 'i18n', required: true },
      { name: 'type', type: 'select', options: ['PROMOTION', 'TRAINING_EVENT', 'PRODUCT_LAUNCH', 'SEASONAL_PROGRAM', 'LOYALTY_BOOST'], required: true },
      { name: 'message', type: 'i18n', required: true }, { name: 'channel', type: 'select', options: ['ZALO', 'EMAIL', 'SMS', 'PORTAL'], required: true, default: 'ZALO' },
      { name: 'startDate', type: 'date', required: true, default: () => P.today() }, { name: 'endDate', type: 'date', required: true, default: () => P.days(30) },
      { type: 'heading', label: () => P.t('cmp.targeting') },
      { name: 'segment', type: 'select', options: Object.keys(SEGMENTS), required: true, default: 'ALL_DEALERS' }, { name: 'classifications', type: 'multi', options: ['STRATEGIC', 'KEY', 'STANDARD'] },
      { name: 'targetTerritories', type: 'multi', collection: 'territories' }, { name: 'targetRevenue', type: 'money', min: 0 }, { name: 'budget', type: 'money', min: 0 }, { name: 'status', type: 'select', auto: true },
    ],
    overview: (r) => { const p = performance(r); return UI.section(P.t('cmp.performance'), UI.stats(UI.stat(P.t('cmp.targeted'), p.targeted), UI.stat(P.t('cmp.reached'), p.reached), UI.stat(P.t('cmp.participating'), p.participating, null, 'info'), UI.stat(P.t('cmp.rate'), P.fmt.pct(p.rate)), UI.stat(P.t('cmp.revenue'), P.fmt.compact(p.revenue), r.targetRevenue ? P.tf('targetRevenue') + ': ' + P.fmt.compact(r.targetRevenue) : null))); },
    tabs: [{ key: 'targets', count: (r) => targetsOf(r.id).filter(visible).length, render: (r) => UI.section(P.t('cmp.targets'), UI.table({ key: 'cmp-t:' + r.id, rows: targetsOf(r.id).filter(visible), cols: [
      { key: 'dealerAccountId', label: () => P.tf('dealerAccountId'), render: (t) => P.linkTo('dealerAccount', t.dealerAccountId), text: (t) => P.labelOf('dealerAccounts', t.dealerAccountId) },
      { key: 'status', label: () => P.tf('status'), render: (t) => UI.badge(t.status), text: (t) => P.ts(t.status) }, { key: 'locale', label: () => P.tf('locale'), render: (t) => (t.locale ? P.t('loc.' + t.locale) : '') },
      { key: 'message', label: () => P.t('cmp.preview'), render: (t) => h('div', { style: 'max-width:52ch' }, t.message || '—') }, { key: 'respondedAt', label: () => P.tf('respondedAt'), render: (t) => P.fmt.datetime(t.respondedAt) }, { key: 'note', label: () => P.tf('note') },
      { key: 'x', label: '', render: (t) => (r.status === 'ACTIVE' && t.status === 'SENT' && P.can('campaign.update') ? UI.btn(P.t('cmp.respond'), () => respondFor(r, t), 'ghost') : '') },
    ] })) }],
    commands: [
      { name: 'buildTargets', from: ['DRAFT'], perm: 'campaign.update', run: (r) => {
        for (const t of targetsOf(r.id)) P.remove('campaignTargets', t.id);
        const dealers = matchDealers(r);
        for (const d of dealers) P.insert('campaignTargets', { campaignId: r.id, dealerAccountId: d.id, status: 'TARGETED' });
        r.targetBuiltAt = P.now();
        UI.toast(P.t('cmp.built', { n: dealers.length }));
      } },
      { name: 'launch', from: ['DRAFT'], to: 'ACTIVE', perm: 'campaign.launch', primary: true, confirm: true,
        guard: (r) => { if (!targetsOf(r.id).length) P.fail('CAMPAIGN_NO_TARGETS'); if (!bothLanguages(r.name) || !bothLanguages(r.message)) P.fail('CONTENT_INCOMPLETE'); if (r.endDate < r.startDate) P.fail('DATE_RANGE'); },
        run: (r) => { for (const t of targetsOf(r.id)) sendTarget(r, t); r.launchedAt = P.now(); P.emit('CampaignLaunched', { campaignId: r.id, targets: targetsOf(r.id).length }); } },
      { name: 'recordParticipation', from: ['ACTIVE'], perm: 'campaign.update',
        form: (r) => [{ name: 'dealerAccountId', type: 'select', required: true, options: targetsOf(r.id).filter((t) => visible(t) && t.status !== 'NO_CONSENT').map((t) => ({ value: t.dealerAccountId, label: P.labelOf('dealerAccounts', t.dealerAccountId) })) }, { name: 'response', type: 'select', options: ['PARTICIPATING', 'DECLINED'], required: true }, { name: 'note', type: 'textarea' }],
        values: () => ({ dealerAccountId: P.vs('cmp.dealer', null), response: 'PARTICIPATING' }),
        run: (r, i) => { const t = targetsOf(r.id).find((x) => x.dealerAccountId === i.dealerAccountId); if (!t) P.fail('NOT_A_TARGET'); P.update('campaignTargets', t.id, { status: i.response === 'DECLINED' ? 'DECLINED' : 'PARTICIPATING', respondedAt: P.now(), recordedBy: P.session.userId, note: i.note || null }); } },
      { name: 'complete', from: ['ACTIVE'], to: 'COMPLETED', perm: 'campaign.update', confirm: true, run: (r) => { r.result = performance(r); } },
      { name: 'cancel', from: ['DRAFT', 'ACTIVE'], to: 'CANCELLED', perm: 'campaign.update', reason: true, danger: true },
    ],
  });

  // ---- satisfaction surveys -----------------------------------------------
  const responsesOf = (surveyId) => P.where('surveyResponses', (x) => x.surveyId === surveyId);
  engage.satisfaction = (dealerAccountId) => {
    const from = ago(24 * 180);
    const rows = P.where('surveyResponses', (x) => x.dealerAccountId === dealerAccountId && x.status === 'ANSWERED' && x.answeredAt >= from);
    return rows.length ? Math.round(P.sum(rows, 'score') / rows.length) : null;
  };
  const RATINGS = [1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n) }));
  const answerField = (q, i) => (q.kind === 'RATING' ? { name: 'q' + i, label: () => P.L(q.text), type: 'select', options: RATINGS, required: true, wide: true }
    : q.kind === 'YES_NO' ? { name: 'q' + i, label: () => P.L(q.text), type: 'select', options: ['YES', 'NO'], wide: true } : { name: 'q' + i, label: () => P.L(q.text), type: 'textarea' });
  function answer(survey, input) {
    const row = P.get('surveyResponses', input.responseId);
    if (!row || row.surveyId !== survey.id || row.status !== 'SENT') P.fail('SURVEY_NOT_SENT');
    const answers = survey.questions.map((q, i) => ({ kind: q.kind, value: input['q' + i] == null ? null : input['q' + i] }));
    const ratings = answers.filter((a) => a.kind === 'RATING' && a.value != null).map((a) => Number(a.value));
    const score = ratings.length ? Math.round((P.sum(ratings, (n) => n) / ratings.length / 5) * 100) : null;
    P.update('surveyResponses', row.id, { status: 'ANSWERED', answers, score, comment: input.comment || null, answeredAt: P.now(), recordedBy: P.session.userId });
    P.emit('SurveyAnswered', { surveyId: survey.id, dealerAccountId: row.dealerAccountId, score });
    if (score != null && score < 50) P.notify({ role: 'DEALER_CARE', key: 'ntf.lowSatisfaction', params: { dealer: P.labelOf('dealerAccounts', row.dealerAccountId), score }, link: P.href('dealerAccount', row.dealerAccountId) });
    return row;
  }
  function invite(survey, dealerId) {
    if (!P.canSeeDealer(dealerId) || P.find('surveyResponses', (x) => x.surveyId === survey.id && x.dealerAccountId === dealerId && x.status === 'SENT')) return 0;
    P.insert('surveyResponses', { surveyId: survey.id, dealerAccountId: dealerId, status: 'SENT', sentAt: P.now(), locale: primaryContact(dealerId).preferredLocale || 'vi' });
    return 1;
  }
  const surveyStats = (r) => { const all = responsesOf(r.id), done = all.filter((x) => x.status === 'ANSWERED'); const scored = done.filter((x) => x.score != null); return { sent: all.length, answered: done.length, rate: all.length ? done.length / all.length : 0, avg: scored.length ? Math.round(P.sum(scored, 'score') / scored.length) : null }; };
  P.entity({
    key: 'survey', collection: 'surveys', path: 'surveys', nav: { section: 'crp', order: 15 }, subtitle: 'srv.sub', perm: { read: 'campaign.read', create: 'campaign.create', update: 'campaign.update' },
    title: (r) => P.L(r.title), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'ACTIVE', 'CLOSED'], editable: (r) => r.status === 'DRAFT',
    columns: ['title', 'type', { key: 'sent', label: () => P.t('srv.sent'), align: 'right', value: (r) => surveyStats(r).sent }, { key: 'answered', label: () => P.t('srv.answered'), align: 'right', value: (r) => surveyStats(r).answered }, { key: 'avg', label: () => P.t('srv.avg'), align: 'right', value: (r) => surveyStats(r).avg, render: (r) => { const a = surveyStats(r).avg; return a == null ? '—' : a; } }, 'status'],
    fields: [
      { name: 'title', type: 'i18n', required: true }, { name: 'type', type: 'select', options: ['POST_DELIVERY', 'POST_CASE', 'PERIODIC'], required: true, default: 'PERIODIC' },
      { name: 'questions', type: 'lines', required: true, newLine: () => ({ kind: 'RATING' }), fields: [{ name: 'text', type: 'i18n', required: true }, { name: 'kind', type: 'select', options: ['RATING', 'YES_NO', 'FREE_TEXT'], required: true }] },
      { name: 'status', type: 'select', auto: true },
    ],
    overview: (r) => { const s = surveyStats(r); return UI.section(null, UI.stats(UI.stat(P.t('srv.sent'), s.sent), UI.stat(P.t('srv.answered'), s.answered), UI.stat(P.t('srv.rate'), P.fmt.pct(s.rate)), UI.stat(P.t('srv.avg'), s.avg == null ? '—' : s.avg + ' / 100', null, s.avg != null && s.avg < 50 ? 'bad' : 'info'))); },
    tabs: [{ key: 'responses', count: (r) => responsesOf(r.id).filter(visible).length, render: (r) => UI.section(null, UI.table({ key: 'srv-r:' + r.id, rows: responsesOf(r.id).filter(visible), cols: [
      { key: 'dealerAccountId', label: () => P.tf('dealerAccountId'), render: (x) => P.linkTo('dealerAccount', x.dealerAccountId), text: (x) => P.labelOf('dealerAccounts', x.dealerAccountId) },
      { key: 'status', label: () => P.tf('status'), render: (x) => UI.badge(x.status), text: (x) => P.ts(x.status) }, { key: 'sentAt', label: () => P.tf('sentAt'), render: (x) => P.fmt.datetime(x.sentAt) },
      { key: 'score', label: () => P.tf('score'), align: 'right', render: (x) => (x.score == null ? '—' : UI.score(100 - x.score)) }, { key: 'comment', label: () => P.tf('comment') },
    ] })) }],
    commands: [
      { name: 'publish', from: ['DRAFT'], to: 'ACTIVE', perm: 'campaign.update', primary: true,
        guard: (r) => { if (!(r.questions || []).some((q) => q.kind === 'RATING')) P.fail('SURVEY_NO_RATING'); if (!bothLanguages(r.title) || r.questions.some((q) => !bothLanguages(q.text))) P.fail('CONTENT_INCOMPLETE'); } },
      { name: 'send', from: ['ACTIVE'], perm: 'campaign.update', primary: true, form: [{ name: 'dealerIds', type: 'multi', collection: 'dealerAccounts', required: true, filter: (d) => P.canSeeDealer(d.id) && ['ACTIVE', 'REACTIVATED'].includes(d.status) }],
        run: (r, i) => { UI.toast(P.t('srv.sentTo', { n: P.sum(i.dealerIds || [], (id) => invite(r, id)) })); } },
      { name: 'recordResponse', from: ['ACTIVE'], perm: 'campaign.update', show: (r) => responsesOf(r.id).some((x) => x.status === 'SENT' && visible(x)),
        form: (r) => [{ name: 'responseId', type: 'select', required: true, options: responsesOf(r.id).filter((x) => x.status === 'SENT' && visible(x)).map((x) => ({ value: x.id, label: P.labelOf('dealerAccounts', x.dealerAccountId) })) }].concat(r.questions.map(answerField), [{ name: 'comment', type: 'textarea' }]),
        run: (r, i) => { answer(r, i); } },
      { name: 'close', from: ['ACTIVE'], to: 'CLOSED', perm: 'campaign.update', confirm: true },
    ],
  });

  // ---- announcements (feed of the dealer portal) --------------------------
  P.entity({
    key: 'announcement', collection: 'announcements', path: 'announcements', nav: { section: 'crp', order: 16 }, subtitle: 'ann.sub', perm: { read: 'campaign.read', create: 'campaign.create', update: 'campaign.update' },
    title: (r) => P.L(r.title), sub: (r) => P.L(r.body), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'PUBLISHED'], editable: (r) => r.status === 'DRAFT',
    columns: ['title', 'category', 'audience', 'publishedAt', 'status'],
    fields: [
      { name: 'title', type: 'i18n', required: true }, { name: 'body', type: 'i18n', required: true },
      { name: 'category', type: 'select', options: ['NEWS', 'PRODUCT_NOTICE', 'RECALL_NOTICE', 'PROMOTION', 'REGULATORY'], required: true, default: 'NEWS' },
      { name: 'audience', type: 'select', options: ['ALL', 'STRATEGIC', 'KEY', 'STANDARD'], required: true, default: 'ALL' }, { name: 'publishedAt', type: 'datetime', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    commands: [
      { name: 'publish', from: ['DRAFT'], to: 'PUBLISHED', perm: 'campaign.update', primary: true, confirm: true, guard: (r) => { if (!bothLanguages(r.title) || !bothLanguages(r.body)) P.fail('CONTENT_INCOMPLETE'); },
        run: (r) => { r.publishedAt = P.now(); P.emit('AnnouncementPublished', { announcementId: r.id, category: r.category, audience: r.audience }); } },
      { name: 'unpublish', from: ['PUBLISHED'], to: 'DRAFT', perm: 'campaign.update', reason: true, run: (r) => { r.publishedAt = null; } },
    ],
  });
  engage.announcements = (dealerAccountId) => {
    const d = P.get('dealerAccounts', dealerAccountId) || {};
    return P.where('announcements', (a) => a.status === 'PUBLISHED' && (a.audience === 'ALL' || a.audience === d.classification)).sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  };

  // ---- dealer care: service cases -----------------------------------------
  const CATEGORIES = ['DELIVERY', 'ORDER', 'BILLING', 'PRODUCT_QUALITY', 'TECHNICAL', 'ADVERSE_EVENT', 'OTHER'];
  const QA_CATEGORIES = ['PRODUCT_QUALITY', 'ADVERSE_EVENT'];
  const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  const DONE = ['RESOLVED', 'CLOSED'];
  const isQa = (v) => QA_CATEGORIES.includes(v.category);
  const isAdverse = (v) => v.category === 'ADVERSE_EVENT';
  const dueAt = (priority) => new Date(Date.now() + (P.setting('caseSlaHours', { CRITICAL: 4, HIGH: 24, MEDIUM: 72, LOW: 120 })[priority] || 72) * HOUR).toISOString();
  const overdue = (r) => !DONE.includes(r.status) && !!r.slaDueAt && r.slaDueAt < P.now();
  const dueSoon = (r) => !DONE.includes(r.status) && !!r.slaDueAt && !overdue(r) && r.slaDueAt < new Date(Date.now() + 8 * HOUR).toISOString();
  const slaCell = (r) => (DONE.includes(r.status) ? (r.slaMet === false ? UI.badge('OVERDUE', P.t('case.slaMissed')) : UI.badge('RESOLVED', P.t('case.slaMet'))) : overdue(r) ? [UI.badge('OVERDUE', P.t('case.overdue')), ' ', P.fmt.datetime(r.slaDueAt)] : P.fmt.datetime(r.slaDueAt));
  const handlerOptions = () => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m.status === 'ACTIVE' && P.rolesCan(m.roles, 'case.update'); }).map((u) => ({ value: u.id, label: u.name }));
  const careOwner = (dealerId) => (P.svc.dealer.activeAssignments(dealerId).find((a) => a.role === 'CUSTOMER_CARE') || {}).assigneeUserId || null;

  function prepareCase(v) {
    if (!P.get('dealerAccounts', v.dealerAccountId) || !P.canSeeDealer(v.dealerAccountId)) P.fail('NOT_FOUND');
    if (isQa(v)) {
      if (!v.productId || !v.lotId) P.fail('COMPLAINT_NEEDS_LOT');
      const lot = P.get('inventoryLots', v.lotId);
      if (!lot || lot.productId !== v.productId) P.fail('LOT_PRODUCT_MISMATCH');
    }
    if (isAdverse(v) && (!v.species || !v.clinicalSigns || !v.eventOutcome)) P.fail('ADVERSE_INCOMPLETE');
    const priority = isAdverse(v) && PRIORITIES.indexOf(v.priority) < 2 ? 'HIGH' : v.priority || 'MEDIUM';
    return Object.assign(v, { priority, routedTo: isQa(v) ? 'QA' : null, lotId: isQa(v) ? v.lotId : null, slaDueAt: dueAt(priority), comments: [], escalationLevel: 0, assigneeUserId: v.assigneeUserId || careOwner(v.dealerAccountId), source: v.source || 'INTERNAL' });
  }
  function afterCase(row) {
    const dealer = P.labelOf('dealerAccounts', row.dealerAccountId);
    if (isQa(row)) {
      P.notify({ role: 'QA_APPROVER', key: 'ntf.qualityComplaint', params: { no: row.no, dealer }, link: P.href('serviceCase', row.id) });
      P.emit('QualityComplaintRaised', { caseId: row.id, dealerAccountId: row.dealerAccountId, productId: row.productId, lotId: row.lotId });
    }
    if (isAdverse(row)) {
      const report = P.insert('adverseEventReports', { no: P.nextNo('AE'), caseId: row.id, dealerAccountId: row.dealerAccountId, productId: row.productId, lotId: row.lotId, species: row.species, clinicalSigns: row.clinicalSigns, animalsAffected: row.animalsAffected || null, animalsDied: row.animalsDied || null, onsetDate: row.onsetDate || null, eventOutcome: row.eventOutcome, routedTo: 'QA', status: 'SUBMITTED', statusHistory: [{ status: 'SUBMITTED', at: P.now(), by: P.session.userId, cmd: 'create' }] });
      row.adverseEventId = report.id;
      P.emit('AdverseEventReported', { reportId: report.id, caseId: row.id, dealerAccountId: row.dealerAccountId, productId: row.productId, lotId: row.lotId });
    }
    if (row.assigneeUserId) P.notify({ to: row.assigneeUserId, key: 'ntf.caseAssigned', params: { no: row.no, subject: row.subject }, link: P.href('serviceCase', row.id) });
    P.emit('ServiceCaseOpened', { caseId: row.id, dealerAccountId: row.dealerAccountId, category: row.category });
  }
  // programmatic intake, used by the dealer portal and tests
  engage.openCase = (vals) => {
    const v = prepareCase(Object.assign({}, vals));
    const row = P.insert('serviceCases', Object.assign(v, { no: P.nextNo('CS'), status: 'NEW', statusHistory: [{ status: 'NEW', at: P.now(), by: P.session.userId, cmd: 'create' }] }));
    P.audit('SERVICECASE.CREATE', 'serviceCase', row.id, { category: row.category });
    afterCase(row);
    return row;
  };
  function escalate(r, reason, auto) {
    r.escalationLevel = (r.escalationLevel || 0) + 1;
    const boss = (P.user(r.assigneeUserId) || {}).managerId;
    r.escalatedTo = r.escalationLevel > 1 ? firstWithRole('SALES_DIRECTOR') : r.routedTo === 'QA' ? firstWithRole('QA_APPROVER') : boss || firstWithRole('AREA_MANAGER');
    r.escalatedAt = P.now(); r.escalationReason = reason || null;
    (r.comments = r.comments || []).push({ at: P.now(), by: auto ? 'system' : P.session.userId, text: reason || null, key: auto ? 'case.autoEscalated' : null, internal: true });
    P.notify({ to: r.escalatedTo, key: 'ntf.caseEscalated', params: { no: r.no, dealer: P.labelOf('dealerAccounts', r.dealerAccountId) }, link: P.href('serviceCase', r.id) });
    P.emit('ServiceCaseEscalated', { caseId: r.id, dealerAccountId: r.dealerAccountId, level: r.escalationLevel });
  }
  function autoEscalate(r) {
    escalate(r, null, true);
    r.status = 'ESCALATED';
    (r.statusHistory = r.statusHistory || []).push({ status: 'ESCALATED', at: P.now(), by: 'system', cmd: 'escalate', reason: null });
    P.update('serviceCases', r.id, {});
    P.audit('SERVICECASE.AUTO_ESCALATE', 'serviceCase', r.id, { slaDueAt: r.slaDueAt, level: r.escalationLevel });
    return 1;
  }
  engage.sweepSla = () => P.sum(P.where('serviceCases', (r) => ['NEW', 'IN_PROGRESS'].includes(r.status) && overdue(r)), autoEscalate);

  P.entity({
    key: 'serviceCase', collection: 'serviceCases', path: 'cases', nav: { section: 'crp', order: 10 }, subtitle: 'case.sub', number: { field: 'no', prefix: 'CS' },
    perm: { read: 'case.read', create: 'case.create', update: 'case.update' },
    title: (r) => r.no + ' — ' + r.subject, sub: (r) => P.labelOf('dealerAccounts', r.dealerAccountId), scope: visible,
    statusField: 'status', initial: 'NEW', states: ['NEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'], editable: (r) => r.status === 'NEW',
    rowClass: (r) => (overdue(r) ? 'row-bad' : dueSoon(r) ? 'row-warn' : ''),
    columns: ['no', 'dealerAccountId', 'category', 'priority', 'subject', userCol('assigneeUserId'), { key: 'slaDueAt', label: () => P.t('case.sla'), render: slaCell, text: () => '' }, 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', required: true, noEdit: true, filter: visibleDealer },
      { name: 'category', type: 'select', options: CATEGORIES, required: true, default: 'DELIVERY', noEdit: true }, { name: 'priority', type: 'select', options: PRIORITIES, required: true, default: 'MEDIUM', badge: true, noEdit: true },
      { name: 'subject', required: true, wide: true }, { name: 'description', type: 'textarea' },
      { name: 'productId', type: 'ref', collection: 'products', required: true, noEdit: true, show: isQa, filter: (p) => p.type === 'FINISHED' },
      { name: 'lotId', type: 'ref', collection: 'inventoryLots', required: true, noEdit: true, show: isQa, filter: (l, v) => l.productId === v.productId, optionLabel: (l) => l.lotNo },
      { name: 'species', required: true, noEdit: true, show: isAdverse }, { name: 'clinicalSigns', type: 'textarea', required: true, noEdit: true, show: isAdverse },
      { name: 'animalsAffected', type: 'number', min: 0, noEdit: true, show: isAdverse }, { name: 'animalsDied', type: 'number', min: 0, noEdit: true, show: isAdverse }, { name: 'onsetDate', type: 'date', noEdit: true, show: isAdverse },
      { name: 'eventOutcome', type: 'select', options: ['RECOVERED', 'RECOVERING', 'DIED', 'UNKNOWN'], required: true, noEdit: true, show: isAdverse },
      { name: 'assigneeUserId', auto: true, render: (r) => P.userName(r.assigneeUserId) }, { name: 'slaDueAt', auto: true, render: slaCell },
      { name: 'routedTo', type: 'select', auto: true }, { name: 'escalatedTo', auto: true, render: (r) => P.userName(r.escalatedTo) }, { name: 'resolution', auto: true }, { name: 'qaConclusion', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: prepareCase, afterCreate: afterCase,
    banner: (r) => [
      r.routedTo === 'QA' ? UI.note(P.t('case.routedQa'), 'warn') : null,
      r.status === 'ESCALATED' ? UI.note(P.t('case.escalatedNote', { level: r.escalationLevel, name: P.userName(r.escalatedTo) }), 'bad') : null,
      r.adverseEventId ? UI.note([P.t('case.report') + ': ', P.linkTo('adverseEvent', r.adverseEventId)]) : null,
    ],
    listActions: [{ label: () => P.t('case.sweep'), perm: 'case.update', kind: 'ghost', run: () => P.cmd('case.sweep', () => { P.requireCan('case.update'); UI.toast(P.t('case.swept', { n: engage.sweepSla() })); }) }],
    tabs: [{ key: 'comments', count: (r) => (r.comments || []).length, render: (r) => UI.section(null, (r.comments || []).length ? UI.timeline((r.comments || []).slice().reverse().map((c) => ({ at: c.at, title: [c.key ? P.t(c.key) : c.text, c.internal ? h('span', { class: 'muted' }, '  (' + P.t('case.internal') + ')') : null], by: P.userName(c.by), body: c.key ? c.text : null }))) : UI.empty(P.t('case.noComments')),
      [r.status !== 'CLOSED' && P.can('case.comment') ? UI.btn(P.t('cmd.serviceCase.comment'), () => P.runCommand('serviceCase', 'comment', r)) : null]) }],
    commands: [
      { name: 'assign', from: ['NEW', 'IN_PROGRESS', 'ESCALATED'], perm: 'case.assign', form: [{ name: 'assigneeUserId', type: 'select', options: handlerOptions, required: true }], values: (r) => ({ assigneeUserId: r.assigneeUserId }),
        run: (r, i) => { r.assigneeUserId = i.assigneeUserId; P.notify({ to: i.assigneeUserId, key: 'ntf.caseAssigned', params: { no: r.no, subject: r.subject }, link: P.href('serviceCase', r.id) }); } },
      { name: 'start', from: ['NEW'], to: 'IN_PROGRESS', perm: 'case.update', primary: true, run: (r) => { r.assigneeUserId = r.assigneeUserId || P.session.userId; r.firstResponseAt = P.now(); } },
      { name: 'comment', from: ['NEW', 'IN_PROGRESS', 'ESCALATED', 'RESOLVED'], perm: 'case.comment', form: [{ name: 'text', type: 'textarea', required: true }, { name: 'internal', type: 'bool' }],
        run: (r, i) => { (r.comments = r.comments || []).push({ at: P.now(), by: P.session.userId, text: i.text, internal: !!i.internal }); } },
      { name: 'escalate', from: ['NEW', 'IN_PROGRESS'], to: 'ESCALATED', perm: 'case.update', reason: true, danger: true, run: (r, i) => escalate(r, i.reason, false) },
      { name: 'resume', from: ['ESCALATED'], to: 'IN_PROGRESS', perm: 'case.update' },
      { name: 'resolve', from: ['IN_PROGRESS', 'ESCALATED'], to: 'RESOLVED', perm: 'case.update', primary: true,
        form: (r) => [{ name: 'resolution', type: 'textarea', required: true }, r.routedTo === 'QA' ? { name: 'qaConclusion', type: 'textarea', required: true } : null].filter(Boolean),
        guard: (r, i) => { if (!String(i.resolution || '').trim()) P.fail('REQUIRED'); if (r.routedTo === 'QA' && !String(i.qaConclusion || '').trim()) P.fail('CASE_QA_REQUIRED'); },
        run: (r, i) => { Object.assign(r, { resolution: i.resolution, qaConclusion: i.qaConclusion || null, resolvedAt: P.now(), resolvedBy: P.session.userId, slaMet: P.now() <= r.slaDueAt }); } },
      { name: 'close', from: ['RESOLVED'], to: 'CLOSED', perm: 'case.close', confirm: true, run: (r) => { r.closedAt = P.now(); P.emit('ServiceCaseClosed', { caseId: r.id, dealerAccountId: r.dealerAccountId, slaMet: r.slaMet !== false }); } },
      { name: 'reopen', from: ['RESOLVED', 'CLOSED'], to: 'IN_PROGRESS', perm: 'case.update', reason: true, run: (r) => { Object.assign(r, { reopenCount: (r.reopenCount || 0) + 1, slaDueAt: dueAt(r.priority), resolvedAt: null, slaMet: null }); } },
    ],
  });

  P.entity({
    key: 'adverseEvent', collection: 'adverseEventReports', path: 'adverse-events', nav: { section: 'crp', order: 11 }, subtitle: 'ae.sub', create: false, edit: false, perm: { read: 'case.read' },
    title: (r) => r.no + ' — ' + P.labelOf('products', r.productId), scope: visible, statusField: 'status', states: ['SUBMITTED', 'IN_REVIEW', 'CLOSED'],
    columns: ['no', 'dealerAccountId', 'productId', 'lotId', 'species', 'eventOutcome', 'status'],
    fields: [
      { name: 'no' }, { name: 'caseId', type: 'ref', collection: 'serviceCases' }, { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts' }, { name: 'productId', type: 'ref', collection: 'products' },
      { name: 'lotId', type: 'ref', collection: 'inventoryLots', optionLabel: (l) => l.lotNo }, { name: 'species' }, { name: 'clinicalSigns' }, { name: 'animalsAffected', type: 'number' }, { name: 'animalsDied', type: 'number' },
      { name: 'onsetDate', type: 'date' }, { name: 'eventOutcome', type: 'select' }, { name: 'routedTo', type: 'select' }, { name: 'causality', type: 'select' }, { name: 'qaConclusion' }, { name: 'reportedToAuthority', type: 'bool' }, { name: 'status', type: 'select' },
    ],
    banner: () => UI.note(P.t('case.routedQa'), 'warn'),
    commands: [
      { name: 'review', from: ['SUBMITTED'], to: 'IN_REVIEW', perm: 'quality.adverse_review', primary: true, run: (r) => { r.reviewerId = P.session.userId; } },
      { name: 'conclude', from: ['IN_REVIEW'], to: 'CLOSED', perm: 'quality.adverse_review', primary: true,
        form: [{ name: 'causality', type: 'select', options: ['PROBABLE', 'POSSIBLE', 'UNLIKELY', 'UNASSESSABLE'], required: true }, { name: 'qaConclusion', type: 'textarea', required: true }, { name: 'reportedToAuthority', type: 'bool' }],
        run: (r, i) => { Object.assign(r, { causality: i.causality, qaConclusion: i.qaConclusion, reportedToAuthority: !!i.reportedToAuthority, concludedAt: P.now(), concludedBy: P.session.userId }); const c = P.get('serviceCases', r.caseId); if (c && !c.qaConclusion) c.qaConclusion = i.qaConclusion; } },
    ],
  });

  // ---- tabs on the dealer page --------------------------------------------
  const dealerTabs = P.entities.dealerAccount.tabs;
  dealerTabs.push({ key: 'loyalty', show: () => P.can('loyalty.read'), render: loyaltyTab });
  dealerTabs.push({
    key: 'cases', show: () => P.can('case.read'), count: (d) => P.where('serviceCases', (c) => c.dealerAccountId === d.id && !DONE.includes(c.status)).length,
    render: (d) => UI.section(null, P.rel('serviceCase', P.where('serviceCases', (c) => c.dealerAccountId === d.id), ['no', 'category', 'priority', 'subject', P.cols('serviceCase', P.entities.serviceCase.columns)[5], P.cols('serviceCase', P.entities.serviceCase.columns)[6], 'status'], { search: false, rowClass: P.entities.serviceCase.rowClass }),
      [P.can('case.create') ? UI.btn('+ ' + P.t('case.new'), () => P.createEntity('serviceCase', { dealerAccountId: d.id }, () => P.render()), 'primary') : null]),
  });

  // ---- sample data --------------------------------------------------------
  P.store.seed('loyaltyPrograms', [{ id: 'lp1', code: 'AK-DH', name: L('Đồng hành An Khang', 'An Khang Partner Rewards'), description: L('Tích 1 điểm cho mỗi 100.000 ₫ đại lý đã thanh toán. Điểm có hạn 12 tháng.', 'One point for every 100,000 ₫ the dealer has paid. Points expire after 12 months.'), status: 'ACTIVE', earnBasis: 'PAYMENT', earnUnit: 100000, expiryMonths: 12,
    tiers: [{ code: 'MEMBER', name: L('Thành viên', 'Member'), minPoints: 0, multiplier: 1 }, { code: 'SILVER', name: L('Bạc', 'Silver'), minPoints: 5000, multiplier: 1.1 }, { code: 'GOLD', name: L('Vàng', 'Gold'), minPoints: 20000, multiplier: 1.25 }, { code: 'PLATINUM', name: L('Bạch kim', 'Platinum'), minPoints: 50000, multiplier: 1.5 }] }]);
  const TIER_AT = (n) => (n >= 50000 ? 'PLATINUM' : n >= 20000 ? 'GOLD' : n >= 5000 ? 'SILVER' : 'MEMBER');
  const HISTORY = {
    d1: [['EARN', 4200, 300], ['EARN', 3100, 170], ['REDEEM', -2000, 90, 'Phiếu mua hàng 2.000.000 ₫'], ['EARN', 1700, 40]],
    d2: [['EARN', 1200, 400], ['EARN', 2600, 210], ['EARN', 1400, 60]],
    d5: [['EARN', 3900, 260], ['EARN', 2600, 120], ['REDEEM', -1500, 30, 'Tập huấn kỹ thuật tại đại lý']],
    d7: [['EARN', 9800, 320], ['EARN', 8400, 200], ['REDEEM', -6000, 110, 'Hội thảo khách hàng thân thiết'], ['EARN', 5800, 45], ['ADJUST', 500, 20, 'Bù điểm chương trình mùa khô']],
    d8: [['EARN', 1800, 150]],
  };
  function seedConsume(rows, points) {
    let left = points;
    for (const lot of rows.filter((x) => x.type === 'EARN')) { const take = Math.min(lot.remaining, left); lot.remaining -= take; left -= take; }
  }
  function seedLedger(dealer) {
    let balance = 0;
    const rows = HISTORY[dealer].map(([type, points, daysAgo, note], i) => {
      balance += points;
      const at = ago(daysAgo * 24);
      return { id: 'lt_' + dealer + '_' + i, no: 'LT-' + dealer.toUpperCase() + '-' + String(i + 1).padStart(3, '0'), accountId: 'la_' + dealer, dealerAccountId: dealer, type, points, balanceAfter: balance, sourceType: 'seed', sourceId: null, idempotencyKey: 'SEED:' + dealer + ':' + i, note: note || null, occurredAt: at, expiresAt: type === 'EARN' ? addMonths(at, 12) : null, remaining: type === 'EARN' ? points : null, createdBy: 'system' };
    });
    for (const r of rows.filter((x) => x.points < 0)) seedConsume(rows, -r.points);
    return rows;
  }
  P.store.seed('loyaltyTransactions', () => Object.keys(HISTORY).flatMap(seedLedger));
  P.store.seed('loyaltyAccounts', () => Object.keys(HISTORY).map((d) => {
    const rows = HISTORY[d], lifetime = P.sum(rows.filter((r) => r[0] === 'EARN'), (r) => r[1]);
    return { id: 'la_' + d, dealerAccountId: d, programId: 'lp1', balance: P.sum(rows, (r) => r[1]), lifetimePoints: lifetime, tier: TIER_AT(lifetime), enrolledAt: P.days(-rows[0][2]) };
  }));
  const BN = (id, code, vi, en, category, pointsCost, minTier, stock, dvi, den) => ({ id, code, name: L(vi, en), description: L(dvi, den), category, pointsCost, minTier, stock, status: 'ACTIVE' });
  P.store.seed('loyaltyBenefits', [
    BN('bn1', 'QL-01', 'Phiếu mua hàng 1.000.000 ₫', 'Purchase voucher 1,000,000 ₫', 'VOUCHER', 1000, 'MEMBER', null, 'Trừ trực tiếp vào đơn hàng kế tiếp.', 'Deducted from the next order.'),
    BN('bn2', 'QL-02', 'Tập huấn kỹ thuật tại đại lý', 'On-site technical training', 'TRAINING', 1500, 'SILVER', 20, 'Bác sĩ thú y kỹ thuật tập huấn cho nhân viên quầy.', 'A technical veterinarian trains the counter staff.'),
    BN('bn3', 'QL-03', 'Tủ trưng bày thuốc thú y', 'Veterinary display cabinet', 'MERCHANDISE', 4000, 'SILVER', 6, 'Tủ kính có nhận diện thương hiệu.', 'A branded glass cabinet.'),
    BN('bn4', 'QL-04', 'Xét nghiệm mẫu bệnh phẩm miễn phí', 'Free diagnostic sample testing', 'TECHNICAL_SERVICE', 2500, 'GOLD', null, 'Năm mẫu xét nghiệm tại phòng thí nghiệm đối tác.', 'Five samples tested at a partner laboratory.'),
    BN('bn5', 'QL-05', 'Hội nghị đại lý thường niên', 'Annual dealer conference', 'EVENT', 6000, 'GOLD', 40, 'Hai suất tham dự hội nghị đại lý.', 'Two seats at the dealer conference.'),
  ]);
  P.store.seed('benefitRedemptions', () => [
    { id: 'red1', no: 'DQ-2610-0003', dealerAccountId: 'd5', benefitId: 'bn2', qty: 1, points: 1500, transactionId: 'lt_d5_2', status: 'REQUESTED', createdAt: ago(30 * 24), createdBy: 'u_care' },
    { id: 'red2', no: 'DQ-2608-0001', dealerAccountId: 'd1', benefitId: 'bn1', qty: 2, points: 2000, transactionId: 'lt_d1_2', status: 'FULFILLED', createdAt: ago(90 * 24), createdBy: 'u_care', fulfilledAt: ago(88 * 24) },
  ]);

  const CP = (id, no, vi, en, type, status, start, end, extra) => Object.assign({ id, no, name: L(vi, en), type, status, channel: 'ZALO', startDate: P.days(start), endDate: P.days(end), segment: 'ALL_DEALERS', classifications: [], targetTerritories: [], statusHistory: [] }, extra);
  P.store.seed('campaigns', () => [
    CP('cp1', 'CD-2611-0002', 'Đồng hành mùa khô 2026', 'Dry season partnership 2026', 'SEASONAL_PROGRAM', 'ACTIVE', -12, 48, { classifications: ['STRATEGIC'], targetRevenue: 2.4e9, budget: 120e6, launchedAt: ago(12 * 24),
      message: L('Từ nay đến hết tháng 1, đại lý chiến lược được nhân đôi điểm thân thiết cho nhóm kháng sinh và điện giải. Liên hệ chăm sóc đại lý 1800 0000.', 'Until the end of January strategic dealers earn double loyalty points on antibiotics and electrolytes. Dealer care hotline: 1800 0000.') }),
    CP('cp2', 'CD-2611-0005', 'Hội thảo phòng bệnh hô hấp trên heo', 'Seminar on swine respiratory disease', 'TRAINING_EVENT', 'DRAFT', 10, 25, { segment: 'DECLINING_REVENUE', targetTerritories: ['tr_mk'], budget: 45e6,
      message: L('Trân trọng mời đại lý dự hội thảo kỹ thuật tại Cần Thơ, có bác sĩ thú y tư vấn phác đồ.', 'You are invited to a technical seminar in Cần Thơ with veterinarians advising on treatment protocols.') }),
    CP('cp3', 'CD-2609-0001', 'Ra mắt Flor-K 30%', 'Flor-K 30% launch', 'PRODUCT_LAUNCH', 'COMPLETED', -90, -45, { classifications: ['KEY'], targetRevenue: 600e6, launchedAt: ago(90 * 24),
      message: L('Flor-K 30% tiêm đã có hàng. Ưu đãi giới thiệu cho đơn đầu tiên.', 'Flor-K 30% injectable is now in stock, with an introductory offer on the first order.') }),
  ]);
  const TG = (id, campaignId, dealer, status, vi) => ({ id, campaignId, dealerAccountId: dealer, status, locale: dealer === 'd7' ? 'en' : 'vi', message: status === 'TARGETED' ? null : vi, sentAt: ago(12 * 24), respondedAt: ['PARTICIPATING', 'DECLINED'].includes(status) ? ago(8 * 24) : null });
  P.store.seed('campaignTargets', () => [
    TG('tg1', 'cp1', 'd1', 'PARTICIPATING', 'Từ nay đến hết tháng 1, đại lý chiến lược được nhân đôi điểm thân thiết.'), TG('tg2', 'cp1', 'd2', 'SENT', 'Từ nay đến hết tháng 1, đại lý chiến lược được nhân đôi điểm thân thiết.'),
    TG('tg3', 'cp1', 'd5', 'DECLINED', 'Từ nay đến hết tháng 1, đại lý chiến lược được nhân đôi điểm thân thiết.'), TG('tg4', 'cp1', 'd7', 'PARTICIPATING', 'Until the end of January strategic dealers earn double loyalty points.'),
    TG('tg5', 'cp3', 'd3', 'PARTICIPATING', 'Flor-K 30% tiêm đã có hàng.'), TG('tg6', 'cp3', 'd4', 'SENT', 'Flor-K 30% tiêm đã có hàng.'), TG('tg7', 'cp3', 'd8', 'PARTICIPATING', 'Flor-K 30% tiêm đã có hàng.'), TG('tg8', 'cp3', 'd11', 'DECLINED', 'Flor-K 30% tiêm đã có hàng.'),
  ]);

  const QUESTIONS = [
    { text: L('Anh/chị hài lòng thế nào về việc giao hàng?', 'How satisfied are you with deliveries?'), kind: 'RATING' }, { text: L('Anh/chị hài lòng thế nào về hỗ trợ kỹ thuật?', 'How satisfied are you with technical support?'), kind: 'RATING' },
    { text: L('Anh/chị có sẵn sàng giới thiệu An Khang cho đại lý khác?', 'Would you recommend An Khang to another dealer?'), kind: 'YES_NO' }, { text: L('Điều gì chúng tôi cần cải thiện?', 'What should we improve?'), kind: 'FREE_TEXT' },
  ];
  P.store.seed('surveys', [
    { id: 'sv1', title: L('Khảo sát hài lòng quý IV', 'Q4 satisfaction survey'), type: 'PERIODIC', status: 'ACTIVE', questions: QUESTIONS, statusHistory: [] },
    { id: 'sv2', title: L('Khảo sát sau giao hàng', 'Post-delivery survey'), type: 'POST_DELIVERY', status: 'DRAFT', questions: QUESTIONS.slice(0, 1), statusHistory: [] },
  ]);
  const SR = (id, dealer, score, values, comment) => ({ id, surveyId: 'sv1', dealerAccountId: dealer, status: score == null ? 'SENT' : 'ANSWERED', sentAt: ago(15 * 24), locale: dealer === 'd7' ? 'en' : 'vi', score, comment: comment || null, answeredAt: score == null ? null : ago(10 * 24), answers: score == null ? null : QUESTIONS.map((q, i) => ({ kind: q.kind, value: values[i] })) });
  P.store.seed('surveyResponses', () => [
    SR('sr1', 'd7', 90, [5, 4, 'YES', 'Delivery is reliable.']), SR('sr2', 'd2', 40, [1, 3, 'NO', 'Giao hàng trễ nhiều lần.'], 'Cần cải thiện giao hàng.'), SR('sr3', 'd5', 60, [2, 4, 'YES', 'Giao thiếu hàng.']), SR('sr4', 'd8', 80, [4, 4, 'YES', '']), SR('sr5', 'd1', null),
  ]);

  const AN = (id, vi, en, bvi, ben, category, audience, daysAgo) => ({ id, title: L(vi, en), body: L(bvi, ben), category, audience, status: daysAgo == null ? 'DRAFT' : 'PUBLISHED', publishedAt: daysAgo == null ? null : ago(daysAgo * 24), statusHistory: [] });
  P.store.seed('announcements', () => [
    AN('an1', 'Lịch giao hàng dịp Tết Nguyên đán', 'Delivery schedule for the Lunar New Year', 'Đơn hàng xác nhận trước ngày 20 tháng Chạp sẽ được giao trước Tết. Kho nghỉ từ 28 tháng Chạp đến mùng 5.', 'Orders confirmed before the 20th of the last lunar month are delivered before the holiday. The warehouse is closed from the 28th to the 5th.', 'NEWS', 'ALL', 2),
    AN('an2', 'Enro-K 10% đang gia hạn số đăng ký lưu hành', 'Enro-K 10% registration renewal in progress', 'Số đăng ký LA-AK-102 đang được gia hạn. Sản phẩm vẫn lưu hành bình thường; chúng tôi sẽ thông báo ngay khi có kết quả.', 'Registration LA-AK-102 is being renewed. The product remains on sale and we will announce the outcome immediately.', 'PRODUCT_NOTICE', 'ALL', 6),
    AN('an3', 'Chương trình Đồng hành mùa khô cho đại lý chiến lược', 'Dry season partnership for strategic dealers', 'Nhân đôi điểm thân thiết cho nhóm kháng sinh và điện giải đến hết tháng 1.', 'Double loyalty points on antibiotics and electrolytes until the end of January.', 'PROMOTION', 'STRATEGIC', 12),
    AN('an4', 'Hướng dẫn bảo quản vắc-xin 2–8 °C trong mùa nóng', 'Storing vaccines at 2–8 °C in the hot season', 'Kiểm tra nhiệt kế tủ lạnh hai lần mỗi ngày và không để vắc-xin ở cánh tủ.', 'Check the refrigerator thermometer twice a day and never keep vaccines in the door.', 'REGULATORY', 'ALL', null),
  ]);

  const SC = (id, no, dealer, category, priority, status, subject, createdH, dueH, extra) => Object.assign({ id, no, dealerAccountId: dealer, category, priority, status, subject, description: subject, createdAt: ago(createdH), createdBy: 'u_care', slaDueAt: ago(-dueH), assigneeUserId: 'u_care', routedTo: null, escalationLevel: 0, comments: [], source: 'INTERNAL', statusHistory: [{ status: 'NEW', at: ago(createdH), by: 'u_care', cmd: 'create' }] }, extra);
  P.store.seed('serviceCases', () => [
    SC('sc1', 'CS-2611-0011', 'd2', 'DELIVERY', 'HIGH', 'IN_PROGRESS', 'Đơn SO-2610-0029 giao trễ ba ngày so với cam kết', 68, -20, { comments: [{ at: ago(60), by: 'u_care', text: 'Đã liên hệ kho vận, chờ xác nhận nguyên nhân.', internal: true }] }),
    SC('sc2', 'CS-2611-0012', 'd1', 'PRODUCT_QUALITY', 'HIGH', 'IN_PROGRESS', 'Amoxi-K 50% vón cục sau khi mở gói', 20, 6, { productId: 'p_amox', lotId: 'l_amox_a', routedTo: 'QA', createdBy: 'u_s1' }),
    SC('sc3', 'CS-2611-0006', 'd7', 'TECHNICAL', 'LOW', 'RESOLVED', 'Tư vấn lịch tiêm vắc-xin Newcastle cho gà đẻ', 200, -90, { assigneeUserId: 'u_tech', resolution: 'Đã gửi lịch tiêm và tập huấn trực tuyến cho nhân viên đại lý.', resolvedAt: ago(140), slaMet: true }),
    SC('sc4', 'CS-2611-0014', 'd5', 'BILLING', 'MEDIUM', 'NEW', 'Đề nghị đối chiếu công nợ tháng 10', 5, 60, { assigneeUserId: null, createdBy: 'u_s1' }),
    SC('sc5', 'CS-2611-0009', 'd3', 'ADVERSE_EVENT', 'CRITICAL', 'ESCALATED', 'Heo sưng tại vị trí tiêm sau khi dùng Tylo-K 200', 50, -30, { productId: 'p_tylo', lotId: 'l_tylo_a', routedTo: 'QA', species: 'Heo thịt', clinicalSigns: 'Sưng nóng tại vị trí tiêm, bỏ ăn một ngày.', animalsAffected: 12, animalsDied: 0, onsetDate: P.days(-3), eventOutcome: 'RECOVERING', adverseEventId: 'ae1', escalationLevel: 1, escalatedTo: 'u_qa', escalatedAt: ago(28) }),
    SC('sc6', 'CS-2610-0031', 'd8', 'ORDER', 'LOW', 'CLOSED', 'Đổi 20 lọ Iver-K cận hạn', 600, -480, { resolution: 'Đã đổi hàng theo chính sách đổi trả.', resolvedAt: ago(520), closedAt: ago(500), slaMet: true }),
  ]);
  P.store.seed('adverseEventReports', () => [{ id: 'ae1', no: 'AE-2611-0001', caseId: 'sc5', dealerAccountId: 'd3', productId: 'p_tylo', lotId: 'l_tylo_a', species: 'Heo thịt', clinicalSigns: 'Sưng nóng tại vị trí tiêm, bỏ ăn một ngày.', animalsAffected: 12, animalsDied: 0, onsetDate: P.days(-3), eventOutcome: 'RECOVERING', routedTo: 'QA', status: 'SUBMITTED', createdAt: ago(50), createdBy: 'u_care', statusHistory: [{ status: 'SUBMITTED', at: ago(50), by: 'u_care', cmd: 'create' }] }]);
})(window.P);
