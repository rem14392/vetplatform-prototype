(function (P) {
  const UI = P.ui, h = P.h;
  const L = (vi, en) => ({ vi, en });
  P.i18n.add({
    'nav.disposition': ['Xử lý lô biệt trữ', 'Quarantine disposition'], 'nav.batchRelease': ['QA xuất xưởng lô', 'QA batch release'], 'nav.traceability': ['Truy xuất nguồn gốc', 'Traceability'],
    'ent.qualityInspection': ['Phiếu kiểm nghiệm', 'Inspection'], 'ent.qualityInspection.pl': ['Phiếu kiểm nghiệm', 'Inspections'],
    'ent.qualitySpecification': ['Tiêu chuẩn chất lượng', 'Specification'], 'ent.qualitySpecification.pl': ['Tiêu chuẩn chất lượng', 'Specifications'],
    'ent.samplingPlan': ['Kế hoạch lấy mẫu', 'Sampling plan'], 'ent.samplingPlan.pl': ['Kế hoạch lấy mẫu', 'Sampling plans'],
    'ent.deviation': ['Sai lệch', 'Deviation'], 'ent.deviation.pl': ['Sai lệch', 'Deviations'],
    'ent.oosInvestigation': ['Điều tra kết quả ngoài tiêu chuẩn', 'OOS investigation'], 'ent.oosInvestigation.pl': ['Điều tra kết quả ngoài tiêu chuẩn (OOS)', 'OOS investigations'],
    'ent.capa': ['Hành động khắc phục, phòng ngừa', 'CAPA'], 'ent.capa.pl': ['Hành động khắc phục, phòng ngừa (CAPA)', 'CAPA'],
    'ent.changeControl': ['Kiểm soát thay đổi', 'Change control'], 'ent.changeControl.pl': ['Kiểm soát thay đổi', 'Change controls'],
    'ent.retainedSample': ['Mẫu lưu', 'Retained sample'], 'ent.retainedSample.pl': ['Mẫu lưu', 'Retained samples'],
    'ent.stabilityStudy': ['Nghiên cứu độ ổn định', 'Stability study'], 'ent.stabilityStudy.pl': ['Nghiên cứu độ ổn định', 'Stability studies'],
    'ent.recall': ['Thu hồi sản phẩm', 'Recall'], 'ent.recall.pl': ['Thu hồi sản phẩm', 'Recalls'],
    'qi.sub': ['Phiếu kiểm nghiệm được tạo tự động khi nhập kho nguyên liệu và khi hoàn tất lô sản xuất. Kết quả luôn gắn với phiên bản tiêu chuẩn đã áp dụng.', 'Inspections are created automatically on goods receipt and on batch completion. Results always reference the specification version applied.'],
    'qi.results': ['Kết quả kiểm nghiệm', 'Test results'], 'qi.test': ['Chỉ tiêu', 'Test'], 'qi.method': ['Phương pháp', 'Method'], 'qi.limits': ['Giới hạn', 'Limits'], 'qi.value': ['Kết quả đo', 'Measured value'], 'qi.conform': ['Đánh giá', 'Assessment'], 'qi.verdict': ['Kết luận', 'Verdict'],
    'qi.conforms': ['Đạt yêu cầu', 'Conforms'], 'qi.noSpec': ['Chưa có tiêu chuẩn được duyệt cho sản phẩm này. Phiếu chỉ kiểm cảm quan.', 'No approved specification exists for this product. Only an appearance check applies.'],
    'qi.override': ['Kết quả kiểm nghiệm không đạt. Việc xuất xưởng lô này là quyết định xử lý của QA và phải nêu rõ lý do.', 'The inspection failed. Releasing this lot is a QA disposition and needs a stated reason.'],
    'qi.disposition': ['Quyết định xử lý của QA', 'QA disposition'], 'qi.spec': ['Tiêu chuẩn áp dụng', 'Specification applied'],
    'qd.sub': ['Lô biệt trữ không được sử dụng hoặc giao hàng cho đến khi QA quyết định xuất xưởng hoặc loại bỏ.', 'Quarantined lots cannot be used or shipped until QA releases or rejects them.'],
    'qd.noInspection': ['Chưa có phiếu', 'No inspection'], 'qd.createInspection': ['Tạo phiếu kiểm nghiệm', 'Create inspection'], 'qd.viaBatch': ['Xuất xưởng theo lô sản xuất', 'Released through its batch'], 'qd.origin': ['Nguồn gốc', 'Origin'],
    'br2.sub': ['Xuất xưởng là quyết định độc lập của QA: người sản xuất và người kiểm nghiệm của lô không được ký xuất xưởng.', 'Release is an independent QA decision: nobody who produced or tested the batch may sign its release.'],
    'br2.checks': ['Điều kiện xuất xưởng', 'Release conditions'], 'br2.record': ['Hồ sơ lô hoàn chỉnh', 'Batch record complete'], 'br2.inspection': ['Kiểm nghiệm thành phẩm đạt', 'Finished-product inspection passed'],
    'br2.deviations': ['Không còn sai lệch nghiêm trọng đang mở', 'No open critical deviation'], 'br2.oos': ['Không còn điều tra OOS chưa kết luận', 'No unresolved OOS investigation'], 'br2.registration': ['Số đăng ký lưu hành còn hiệu lực', 'Product registration valid'],
    'br2.independent': ['Bạn độc lập với sản xuất và kiểm nghiệm của lô', 'You are independent of production and testing'], 'br2.waiting': ['Lô chờ QA quyết định', 'Batches awaiting a QA decision'], 'br2.none': ['Không có lô nào chờ xuất xưởng', 'No batch is waiting for release'],
    'br2.dispositionNote': ['QA đã ghi nhận quyết định xử lý ngoại lệ: {reason}', 'QA recorded an exceptional disposition: {reason}'],
    'coa.title': ['Phiếu kiểm nghiệm xuất xưởng (CoA)', 'Certificate of analysis'], 'coa.conclusion': ['Lô sản phẩm đạt tiêu chuẩn chất lượng và được phép xuất xưởng.', 'The batch complies with its specification and is released for sale.'],
    'coa.no': ['Số phiếu', 'Certificate no.'], 'coa.registration': ['Số đăng ký lưu hành', 'Registration no.'], 'coa.analyst': ['Kiểm nghiệm viên', 'Analyst'], 'coa.none': ['Chưa có phiếu kiểm nghiệm thành phẩm cho lô này.', 'No finished-product inspection exists for this batch.'],
    'dv.sub': ['Mọi sai lệch so với quy trình đều được ghi nhận, điều tra nguyên nhân gốc và đóng bởi QA.', 'Every departure from procedure is recorded, investigated to root cause and closed by QA.'],
    'dv.complaint': ['Khiếu nại chất lượng từ đại lý {dealer}', 'Quality complaint from dealer {dealer}'], 'dv.stability': ['Kết quả độ ổn định không đạt tại mốc {month} tháng, lô {batch}', 'Stability result failed at the {month}-month pull, batch {batch}'],
    'oos.sub': ['Kết quả ngoài tiêu chuẩn phải được điều tra trước khi quyết định về lô.', 'An out-of-specification result must be investigated before the lot is dispositioned.'], 'oos.failed': ['Chỉ tiêu không đạt', 'Failed tests'],
    'capa.sub': ['Hành động khắc phục và phòng ngừa có người chịu trách nhiệm, hạn hoàn thành và đánh giá hiệu quả.', 'Corrective and preventive actions carry an owner, a due date and an effectiveness check.'],
    'cc.sub': ['Thay đổi công thức, tiêu chuẩn, phương pháp thử, nhà cung cấp và thông số quy trình phải qua đánh giá và phê duyệt.', 'Changes to formulas, specifications, test methods, suppliers and process parameters go through assessment and approval.'],
    'cc.assessment': ['Đánh giá tác động', 'Impact assessment'], 'cc.notAssessed': ['Chưa đánh giá tác động', 'Impact not assessed yet'],
    'sp.sub': ['Tiêu chuẩn đã duyệt không sửa được. Thay đổi tạo phiên bản mới theo kiểm soát thay đổi.', 'An approved specification is immutable. A change creates a new version under change control.'],
    'rs.sub': ['Mẫu lưu của từng lô được giữ đến hết thời hạn quy định sau hạn dùng.', 'Retained samples of each batch are kept for the required period after expiry.'],
    'stb.sub': ['Lịch lấy mẫu độ ổn định theo từng mốc thời gian của mỗi lô.', 'Scheduled stability pulls for each batch.'], 'stb.pulls': ['Lịch lấy mẫu', 'Scheduled pulls'], 'stb.record': ['Ghi nhận kết quả', 'Record result'], 'stb.month': ['Mốc (tháng)', 'Time point (months)'],
    'tr.sub': ['Chọn một lô để truy ngược về lô nguyên liệu và nhà cung cấp, truy xuôi tới tồn kho, chuyến giao hàng và đại lý.', 'Pick a lot to trace backward to material lots and suppliers and forward to stock, deliveries and dealers.'],
    'tr.pick': ['Chọn lô', 'Choose a lot'], 'tr.backward': ['Truy ngược: nguyên liệu và nhà cung cấp', 'Backward: materials and suppliers'], 'tr.usedIn': ['Đã dùng cho các lô sản xuất', 'Consumed by batches'],
    'tr.stock': ['Truy xuôi: tồn kho hiện tại', 'Forward: current stock'], 'tr.shipments': ['Truy xuôi: giao hàng', 'Forward: deliveries'], 'tr.dealers': ['Đại lý đã nhận hàng', 'Dealers that received the product'],
    'tr.onHand': ['Tồn kho', 'On hand'], 'tr.shipped': ['Đã giao', 'Shipped'], 'tr.dealerCount': ['Số đại lý', 'Dealers'], 'tr.produced': ['Sản lượng lô', 'Batch quantity'], 'tr.startRecall': ['Mở hồ sơ thu hồi', 'Start a recall'],
    'tr.rawNoBackward': ['Đây là lô nguyên liệu mua ngoài. Nguồn gốc là nhà cung cấp và số lô của nhà cung cấp.', 'This is a purchased material lot. Its origin is the supplier and the supplier lot.'], 'tr.delivery': ['Phiếu giao hàng', 'Delivery'], 'tr.none': ['Không tìm thấy lô', 'Lot not found'],
    'rc.sub': ['Hồ sơ thu hồi xác định lô, tồn kho, chuyến hàng và đại lý bị ảnh hưởng, chặn mọi xuất kho và theo dõi thu hồi đến khi đối chiếu xong.', 'A recall identifies affected lots, stock, shipments and dealers, blocks further movement and tracks returns until reconciled.'],
    'rc.mock': ['Diễn tập thu hồi (không chặn lô, không gửi thông báo cho đại lý)', 'Mock recall exercise (lots are not blocked, dealers are not notified)'],
    'rc.mockBanner': ['Diễn tập thu hồi. Thời gian mục tiêu {target} giờ. Đã dùng {elapsed}.', 'Mock recall exercise. Target {target} hours. Elapsed {elapsed}.'],
    'rc.blocked': ['Các lô bị ảnh hưởng đã chuyển sang trạng thái Thu hồi và không thể xuất kho.', 'The affected lots are now Recalled and cannot be shipped.'],
    'rc.affectedLots': ['Lô bị ảnh hưởng', 'Affected lots'], 'rc.affectedStock': ['Tồn kho bị ảnh hưởng', 'Affected stock'], 'rc.shipments': ['Chuyến hàng bị ảnh hưởng', 'Affected shipments'],
    'rc.record': ['Ghi nhận thu hồi', 'Record return'], 'rc.shipped': ['Đã giao', 'Shipped'], 'rc.returned': ['Đã trả về', 'Returned'], 'rc.disposed': ['Hủy tại đại lý', 'Destroyed at dealer'], 'rc.consumed': ['Đã bán / đã dùng', 'Sold or used'],
    'rc.open': ['Chưa đối chiếu', 'Unreconciled'], 'rc.notified': ['Đã thông báo', 'Notified'], 'rc.onHand': ['Tồn kho còn lại', 'Stock on hand'], 'rc.scrapped': ['Đã hủy tại kho', 'Destroyed in warehouse'],
    'rc.recovery': ['Tỷ lệ thu hồi', 'Recovery rate'], 'rc.elapsed': ['Thời gian thực hiện', 'Elapsed time'], 'rc.target': ['Mục tiêu', 'Target'], 'rc.targetHours': ['{n} giờ', '{n} hours'], 'rc.hours': ['{h} giờ {m} phút', '{h} h {m} min'], 'rc.withinTarget': ['Đạt mục tiêu', 'Within target'], 'rc.overTarget': ['Vượt mục tiêu', 'Over target'],
    'rc.notice': ['Kính gửi {contact}, {tenant} thu hồi sản phẩm {product} lô {lot}. Vui lòng ngừng bán ngay, tách riêng {qty} đơn vị đã nhận và chờ nhân viên liên hệ nhận lại hàng. Hotline: 1800 0000.', 'Dear {contact}, {tenant} is recalling {product} lot {lot}. Please stop selling it now, set aside the {qty} units you received and wait for our staff to arrange the return. Hotline: 1800 0000.'],
    'tab.capas': ['CAPA', 'CAPA'], 'tab.affected': ['Phạm vi ảnh hưởng', 'Affected scope'], 'tab.recallDealers': ['Đại lý', 'Dealers'], 'tab.reconciliation': ['Đối chiếu', 'Reconciliation'], 'tab.coa': ['Phiếu kiểm nghiệm xuất xưởng', 'Certificate of analysis'], 'tab.release': ['QA xuất xưởng', 'QA release'], 'tab.pulls': ['Lịch lấy mẫu', 'Pull schedule'],
    'cmd.qualityInspection.sample': ['Lấy mẫu và bắt đầu kiểm nghiệm', 'Take sample and start testing'], 'cmd.qualityInspection.recordResults': ['Nhập kết quả và ký', 'Enter results and sign'], 'cmd.qualityInspection.retest': ['Cho phép kiểm lại', 'Allow retest'],
    'cmd.qualityInspection.releaseLot': ['Xuất xưởng lô', 'Release lot'], 'cmd.qualityInspection.rejectLot': ['Loại bỏ lô', 'Reject lot'],
    'cmd.qualitySpecification.approve': ['Phê duyệt tiêu chuẩn', 'Approve specification'], 'cmd.qualitySpecification.revise': ['Tạo phiên bản mới', 'Create new version'], 'cmd.qualitySpecification.obsolete': ['Hủy hiệu lực', 'Make obsolete'], 'cmd.qualitySpecification.supersede': ['Bị thay thế bởi phiên bản mới', 'Superseded by a new version'],
    'cmd.productionBatch.qaRelease': ['QA xuất xưởng', 'QA release'], 'cmd.productionBatch.qaReject': ['QA loại bỏ lô', 'QA reject'], 'cmd.productionBatch.qaDisposition': ['Ghi quyết định xử lý ngoại lệ', 'Record exceptional disposition'],
    'cmd.productionBatch.recall': ['Thu hồi', 'Recalled'], 'cmd.productionBatch.inspection': ['Kiểm nghiệm đạt', 'Inspection passed'],
    'cmd.deviation.investigate': ['Bắt đầu điều tra', 'Start investigation'], 'cmd.deviation.conclude': ['Ghi kết quả điều tra', 'Record investigation'], 'cmd.deviation.openCapa': ['Mở CAPA', 'Open CAPA'], 'cmd.deviation.close': ['Đóng sai lệch', 'Close deviation'], 'cmd.deviation.cancel': ['Hủy sai lệch', 'Cancel deviation'],
    'cmd.oosInvestigation.investigate': ['Bắt đầu điều tra', 'Start investigation'], 'cmd.oosInvestigation.close': ['Kết luận điều tra', 'Conclude investigation'],
    'cmd.capa.start': ['Bắt đầu thực hiện', 'Start'], 'cmd.capa.implement': ['Ghi nhận đã thực hiện', 'Mark implemented'], 'cmd.capa.verify': ['Đánh giá hiệu quả', 'Check effectiveness'], 'cmd.capa.cancel': ['Hủy CAPA', 'Cancel CAPA'],
    'cmd.changeControl.submit': ['Gửi đánh giá', 'Submit for assessment'], 'cmd.changeControl.assess': ['Ghi đánh giá tác động', 'Record impact assessment'], 'cmd.changeControl.approve': ['Phê duyệt thay đổi', 'Approve change'], 'cmd.changeControl.reject': ['Từ chối thay đổi', 'Reject change'],
    'cmd.changeControl.implement': ['Ghi nhận đã triển khai', 'Mark implemented'], 'cmd.changeControl.close': ['Đóng hồ sơ', 'Close'],
    'cmd.retainedSample.dispose': ['Hủy mẫu lưu', 'Dispose sample'], 'cmd.stabilityStudy.recordPull': ['Ghi nhận kết quả lấy mẫu', 'Record pull result'], 'cmd.stabilityStudy.complete': ['Kết thúc nghiên cứu', 'Complete study'],
    'cmd.recall.approve': ['Phê duyệt thu hồi', 'Approve recall'], 'cmd.recall.startExecution': ['Thông báo đại lý và bắt đầu thu hồi', 'Notify dealers and start execution'], 'cmd.recall.recordDealer': ['Ghi nhận thu hồi tại đại lý', 'Record dealer return'],
    'cmd.recall.scrapStock': ['Hủy tồn kho bị thu hồi', 'Destroy recalled stock'], 'cmd.recall.reconcile': ['Chuyển sang đối chiếu', 'Move to reconciliation'], 'cmd.recall.close': ['Đóng hồ sơ thu hồi', 'Close recall'], 'cmd.recall.cancel': ['Hủy hồ sơ', 'Cancel recall'],
    'f.batchId': ['Lô sản xuất', 'Batch'], 'f.analystId': ['Kiểm nghiệm viên', 'Analyst'], 'f.specificationId': ['Tiêu chuẩn', 'Specification'], 'f.sampleQty': ['Lượng mẫu', 'Sample quantity'], 'f.sampledAt': ['Lấy mẫu lúc', 'Sampled at'],
    'f.completedAt': ['Hoàn tất', 'Completed'], 'f.results': ['Kết quả', 'Results'], 'f.remark': ['Nhận xét', 'Remark'], 'f.version': ['Phiên bản', 'Version'], 'f.materialClass': ['Nhóm nguyên liệu', 'Material class'], 'f.samplingPlanId': ['Kế hoạch lấy mẫu', 'Sampling plan'],
    'f.effectiveDate': ['Ngày hiệu lực', 'Effective date'], 'f.changeControlId': ['Kiểm soát thay đổi', 'Change control'], 'f.tests': ['Chỉ tiêu kiểm nghiệm', 'Tests'], 'f.method': ['Phương pháp', 'Method'], 'f.min': ['Tối thiểu', 'Min'], 'f.max': ['Tối đa', 'Max'], 'f.unit': ['Đơn vị', 'Unit'],
    'f.testType': ['Kiểu kết quả', 'Result type'], 'f.rule': ['Quy tắc lấy mẫu', 'Sampling rule'], 'f.retainedQty': ['Lượng mẫu lưu', 'Retained quantity'], 'f.retainMonths': ['Lưu sau hạn dùng (tháng)', 'Keep after expiry (months)'],
    'f.severity': ['Mức độ', 'Severity'], 'f.productionOrderId': ['Lệnh sản xuất', 'Production order'], 'f.reportedBy': ['Người báo cáo', 'Reported by'], 'f.investigation': ['Kết quả điều tra', 'Investigation'], 'f.rootCause': ['Nguyên nhân gốc', 'Root cause'],
    'f.impact': ['Đánh giá ảnh hưởng', 'Impact assessment'], 'f.deviationId': ['Sai lệch', 'Deviation'], 'f.actionTaken': ['Hành động đã thực hiện', 'Action taken'], 'f.effectivenessCheckDate': ['Ngày đánh giá hiệu quả', 'Effectiveness check date'],
    'f.effectivenessResult': ['Kết quả đánh giá hiệu quả', 'Effectiveness result'], 'f.effectivenessNote': ['Nhận xét hiệu quả', 'Effectiveness note'], 'f.inspectionId': ['Phiếu kiểm nghiệm', 'Inspection'], 'f.conclusion': ['Kết luận', 'Conclusion'],
    'f.targetType': ['Đối tượng thay đổi', 'Change target'], 'f.targetId': ['Bản ghi liên quan', 'Related record'], 'f.justification': ['Lý do thay đổi', 'Justification'], 'f.qualityImpact': ['Ảnh hưởng chất lượng', 'Quality impact'],
    'f.regulatoryImpact': ['Ảnh hưởng đăng ký lưu hành', 'Regulatory impact'], 'f.validationRequired': ['Cần thẩm định lại', 'Revalidation required'], 'f.assessmentNote': ['Nhận xét đánh giá', 'Assessment note'], 'f.implementationNote': ['Ghi chú triển khai', 'Implementation note'],
    'f.storedAt': ['Ngày lưu', 'Stored on'], 'f.retainUntil': ['Lưu đến', 'Keep until'], 'f.location': ['Vị trí', 'Location'], 'f.condition': ['Điều kiện bảo quản', 'Storage condition'], 'f.studyType': ['Loại nghiên cứu', 'Study type'],
    'f.sourceLotId': ['Lô khởi phát', 'Source lot'], 'f.mock': ['Diễn tập', 'Mock exercise'], 'f.dealerCount': ['Số đại lý', 'Dealers'], 'f.approvedAt': ['Phê duyệt lúc', 'Approved at'], 'f.closedAt': ['Đóng lúc', 'Closed at'],
    'f.returnedQty': ['Số lượng trả về', 'Returned quantity'], 'f.disposedQty': ['Số lượng hủy tại đại lý', 'Destroyed at dealer'], 'f.consumedQty': ['Số lượng đã bán / đã dùng', 'Sold or used quantity'], 'f.result': ['Kết quả', 'Result'],
    'st.INCOMING': ['Nguyên liệu đầu vào', 'Incoming'], 'st.FINISHED': ['Thành phẩm', 'Finished product'], 'st.PASSED': ['Đạt', 'Passed'], 'st.MINOR': ['Nhỏ', 'Minor'], 'st.MAJOR': ['Lớn', 'Major'],
    'st.INVESTIGATING': ['Đang điều tra', 'Investigating'], 'st.IMPLEMENTED': ['Đã thực hiện', 'Implemented'], 'st.NUMERIC': ['Số đo', 'Numeric'], 'st.PASS_FAIL': ['Đạt / không đạt', 'Pass / fail'],
    'st.API': ['Hoạt chất', 'API'], 'st.EXCIPIENT': ['Tá dược', 'Excipient'], 'st.PACKAGING': ['Bao bì', 'Packaging'],
    'st.PROCESS': ['Quy trình', 'Process'], 'st.IPC': ['Kiểm soát trong quá trình', 'In-process control'], 'st.YIELD': ['Hiệu suất', 'Yield'], 'st.EQUIPMENT_ISSUE': ['Thiết bị', 'Equipment'], 'st.MATERIAL': ['Nguyên liệu', 'Material'],
    'st.COMPLAINT': ['Khiếu nại', 'Complaint'], 'st.STABILITY': ['Độ ổn định', 'Stability'], 'st.OTHER': ['Khác', 'Other'],
    'st.CORRECTIVE_ACTION': ['Khắc phục', 'Corrective'], 'st.PREVENTIVE_ACTION': ['Phòng ngừa', 'Preventive'], 'st.EFFECTIVE': ['Có hiệu quả', 'Effective'], 'st.NOT_EFFECTIVE': ['Chưa hiệu quả', 'Not effective'],
    'st.LAB_ERROR': ['Lỗi phòng thí nghiệm', 'Laboratory error'], 'st.CONFIRMED_OOS': ['Xác nhận ngoài tiêu chuẩn', 'Confirmed OOS'],
    'st.FORMULA': ['Công thức gốc', 'Master formula'], 'st.SPECIFICATION': ['Tiêu chuẩn chất lượng', 'Specification'], 'st.SUPPLIER': ['Nhà cung cấp', 'Supplier'], 'st.PROCESS_PARAMETER': ['Thông số quy trình', 'Process parameter'], 'st.TEST_METHOD': ['Phương pháp thử', 'Test method'],
    'st.CLASS_I': ['Mức I (nguy hại nghiêm trọng)', 'Class I (serious hazard)'], 'st.CLASS_II': ['Mức II (nguy hại tạm thời)', 'Class II (temporary hazard)'], 'st.CLASS_III': ['Mức III (ít nguy hại)', 'Class III (unlikely hazard)'],
    'st.STORED': ['Đang lưu', 'In storage'], 'st.DISPOSED': ['Đã hủy', 'Disposed'], 'st.LONG_TERM': ['Dài hạn 30 °C / 75% RH', 'Long-term 30 °C / 75% RH'], 'st.ACCELERATED': ['Lão hóa cấp tốc 40 °C / 75% RH', 'Accelerated 40 °C / 75% RH'], 'st.DONE': ['Đã thực hiện', 'Done'],
    'err.RESULT_MISSING': ['Chưa nhập kết quả cho chỉ tiêu: {test}', 'No result was entered for test: {test}'],
    'err.DISPOSITION_REASON_REQUIRED': ['Phải nêu lý do khi xuất xưởng lô có kết quả kiểm nghiệm không đạt', 'A reason is required to release a lot whose inspection failed'],
    'err.LOT_NOT_QUARANTINED': ['Lô {lot} không ở trạng thái biệt trữ', 'Lot {lot} is not in quarantine'], 'err.FINISHED_VIA_BATCH': ['Lô thành phẩm chỉ được xuất xưởng qua quyết định QA của lô sản xuất', 'A finished lot is released only through the QA decision on its batch'],
    'err.RETEST_NOT_ALLOWED': ['Chỉ được kiểm lại khi điều tra OOS kết luận là lỗi phòng thí nghiệm', 'A retest is allowed only when the OOS investigation concluded a laboratory error'],
    'err.CHANGE_CONTROL_REQUIRED': ['Thay đổi tiêu chuẩn đã duyệt cần hồ sơ kiểm soát thay đổi đã được phê duyệt', 'Changing an approved specification needs an approved change control'],
    'err.RELEASER_NOT_INDEPENDENT': ['Bạn đã tham gia {role} lô này nên không được quyết định xuất xưởng', 'You took part in {role} of this batch and may not decide its release'],
    'err.BATCH_RECORD_INCOMPLETE': ['Hồ sơ lô chưa hoàn chỉnh', 'The batch record is not complete'], 'err.INSPECTION_NOT_PASSED': ['Kiểm nghiệm thành phẩm của lô chưa đạt', 'The finished-product inspection of this batch has not passed'],
    'err.OPEN_CRITICAL_DEVIATION': ['Lô còn sai lệch nghiêm trọng đang mở ({no})', 'The batch has an open critical deviation ({no})'], 'err.OOS_UNRESOLVED': ['Lô còn điều tra OOS chưa kết luận ({no})', 'The batch has an unresolved OOS investigation ({no})'],
    'err.ROOT_CAUSE_REQUIRED': ['Phải ghi kết quả điều tra và nguyên nhân gốc trước khi đóng', 'Record the investigation and root cause before closing'], 'err.CAPA_REQUIRED': ['Sai lệch mức lớn hoặc nghiêm trọng phải có CAPA trước khi đóng', 'A major or critical deviation needs a CAPA before it can be closed'],
    'err.ASSESSMENT_REQUIRED': ['Phải đánh giá tác động trước khi phê duyệt', 'The impact must be assessed before approval'], 'err.PULLS_OPEN': ['Còn {n} mốc lấy mẫu chưa thực hiện', '{n} pulls are still open'], 'err.PULL_NOT_FOUND': ['Không tìm thấy mốc lấy mẫu', 'Pull not found'],
    'err.SAMPLE_RETENTION': ['Mẫu phải được lưu đến {date}', 'The sample must be kept until {date}'], 'err.RECALL_QTY_EXCEEDS': ['Tổng số lượng ghi nhận vượt số đã giao ({shipped})', 'The recorded quantities exceed the quantity shipped ({shipped})'],
    'err.RECALL_RETURN_DECREASE': ['Không được giảm số lượng trả về đã ghi sổ', 'A posted return quantity cannot be reduced'], 'err.RECALL_UNRECONCILED': ['Còn {qty} đơn vị đã giao chưa được đối chiếu', '{qty} shipped units are not reconciled yet'],
    'err.RECALL_STOCK_REMAINING': ['Còn {qty} đơn vị tồn kho bị thu hồi chưa hủy', '{qty} recalled units are still in stock'], 'err.MOCK_ONLY_REAL': ['Diễn tập thu hồi không thay đổi tồn kho', 'A mock recall does not change stock'],
    'ntf.inspectionCreated': ['Phiếu kiểm nghiệm mới {no} cho lô {lot}', 'New inspection {no} for lot {lot}'], 'ntf.inspectionDone': ['Phiếu {no} lô {lot}: {status}. Chờ QA quyết định.', 'Inspection {no}, lot {lot}: {status}. Waiting for the QA decision.'],
    'ntf.oos': ['Kết quả ngoài tiêu chuẩn: {no}, lô {lot}', 'Out-of-specification result: {no}, lot {lot}'], 'ntf.deviation': ['Sai lệch mới {no}: {title}', 'New deviation {no}: {title}'],
    'ntf.batchReleased': ['Lô {batch} đã được QA xuất xưởng', 'Batch {batch} was released by QA'], 'ntf.batchRejected': ['Lô {batch} bị QA loại bỏ', 'Batch {batch} was rejected by QA'],
    'ntf.recall': ['Thu hồi {no}: {product}, {n} đại lý bị ảnh hưởng. Các lô liên quan đã bị chặn.', 'Recall {no}: {product}, {n} dealers affected. The lots are blocked.'],
    'ntf.recallDealer': ['Thông báo thu hồi sản phẩm {product}, lô {lot}. Vui lòng ngừng bán và liên hệ nhân viên phụ trách.', 'Recall notice for {product}, lot {lot}. Please stop selling it and contact your representative.'],
    'ntf.capaAssigned': ['Bạn được giao CAPA {no}', 'CAPA {no} is assigned to you'], 'ntf.changeApproved': ['Thay đổi {no} đã được phê duyệt', 'Change {no} was approved'],
  });
  P.roles.grant('QC_ANALYST', ['capa.read']);
  P.roles.grant('PRODUCTION_PLANNER', ['deviation.read', 'capa.read', 'change_control.read', 'change_control.create']);
  P.roles.grant('REGULATORY_OFFICER', ['change_control.read', 'change_control.create', 'deviation.read']);
  P.roles.grant('WAREHOUSE_MANAGER', ['quality.read', 'recall.read']);
  P.roles.grant('SALES_DIRECTOR', ['recall.read']);
  const KINDS = { MINOR: 'info', MAJOR: 'warn', IMPLEMENTED: 'info', NOT_EFFECTIVE: 'bad', STORED: 'good', DISPOSED: 'neutral', CLASS_I: 'bad', CLASS_II: 'warn', CLASS_III: 'info', INCOMING: 'neutral', FINISHED: 'neutral', LAB_ERROR: 'warn', CONFIRMED_OOS: 'bad' };
  for (const code in KINDS) UI.setKind(code, KINDS[code]);

  const me = () => P.session.userId;
  const lotOf = (id) => P.get('inventoryLots', id);
  const lotNo = (id) => (lotOf(id) || {}).lotNo || id || '';
  const pName = (id) => P.labelOf('products', id);
  const lotLink = (id) => (id ? P.linkTo('inventoryLot', id, lotNo(id)) || lotNo(id) : '');
  const lotOptions = () => P.all('inventoryLots').map((l) => ({ value: l.id, label: l.lotNo + ' — ' + pName(l.productId) + ' (' + P.ts(l.status) + ')' }));
  const lotField = (name, extra) => Object.assign({ name, type: 'select', options: lotOptions, render: (r) => lotLink(r[name]) }, extra || {});
  const userOptions = (perm) => () => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m && m.status === 'ACTIVE' && m.type === 'EMPLOYEE' && (!perm || P.rolesCan(m.roles, perm)); }).map((u) => ({ value: u.id, label: u.name }));
  const userField = (name, perm, extra) => Object.assign({ name, type: 'select', options: userOptions(perm), render: (r) => P.userName(r[name]) }, extra || {});
  const both = (key, params) => ({ vi: P.t(key, params('vi'), 'vi'), en: P.t(key, params('en'), 'en') });
  const hist = (status, cmd) => [{ status, at: P.now(), by: me(), cmd: cmd || 'create' }];
  const limitText = (t) => (t.type === 'PASS_FAIL' ? P.t('qi.conforms') : (t.min != null ? P.fmt.num(t.min) : '…') + ' – ' + (t.max != null ? P.fmt.num(t.max) : '…') + (t.unit ? ' ' + t.unit : ''));
  const OPEN_DEV = ['OPEN', 'INVESTIGATING'];

  // ---- specifications and sampling plans ----------------------------------
  const GENERIC = { code: 'APP', name: L('Cảm quan', 'Appearance'), method: 'Cảm quan', type: 'PASS_FAIL' };
  const specLabel = (s) => (s ? s.code + ' v' + s.version : '');
  function specFor(productId) {
    const p = P.get('products', productId) || {};
    const ok = P.where('qualitySpecifications', (s) => s.status === 'APPROVED').sort((a, b) => b.version - a.version);
    return ok.find((s) => s.productId === productId) || ok.find((s) => !s.productId && s.materialClass && s.materialClass === p.materialClass) || null;
  }
  const blankResults = (spec) => (spec ? spec.tests : [GENERIC]).map((t) => Object.assign({}, t, { value: null, conform: null, pass: null }));
  const approvedChange = (id, type) => { const c = P.get('changeControls', id); return !!c && c.targetType === type && ['APPROVED', 'IMPLEMENTED', 'CLOSED'].includes(c.status); };
  const priorSpec = (s) => P.find('qualitySpecifications', (x) => x.code === s.code && x.id !== s.id && x.status === 'APPROVED');
  function reviseSpec(s, changeControlId) {
    return P.insert('qualitySpecifications', { code: s.code, name: s.name, productId: s.productId || null, materialClass: s.materialClass || null, samplingPlanId: s.samplingPlanId || null, version: s.version + 1, status: 'DRAFT', changeControlId, tests: s.tests.map((t) => Object.assign({}, t)), statusHistory: hist('DRAFT') });
  }
  P.entity({
    key: 'qualitySpecification', collection: 'qualitySpecifications', path: 'specifications', nav: { section: 'quality', order: 4 }, subtitle: 'sp.sub',
    perm: { read: 'quality.read', create: 'quality.spec_edit', update: 'quality.spec_edit' },
    title: (r) => specLabel(r) + ' — ' + P.L(r.name), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'APPROVED'], editable: (r) => r.status === 'DRAFT',
    columns: ['code', 'name', 'version', 'productId', 'materialClass', 'effectiveDate', 'status'],
    fields: [
      { name: 'code', required: true, noEdit: true }, { name: 'name', type: 'i18n', required: true }, { name: 'version', type: 'number', auto: true },
      { name: 'productId', type: 'ref', collection: 'products' }, { name: 'materialClass', type: 'select', options: ['API', 'EXCIPIENT', 'PACKAGING'] },
      { name: 'samplingPlanId', type: 'ref', collection: 'samplingPlans' }, { name: 'changeControlId', type: 'ref', collection: 'changeControls', filter: (c) => c.targetType === 'SPECIFICATION' },
      { name: 'effectiveDate', type: 'date', auto: true }, { name: 'approvedBy', type: 'user', auto: true },
      { name: 'tests', type: 'lines', required: true, newLine: () => ({ type: 'NUMERIC' }), fields: [
        { name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'method' },
        { name: 'type', type: 'select', options: ['NUMERIC', 'PASS_FAIL'], required: true, label: () => P.tf('testType') }, { name: 'min', type: 'number' }, { name: 'max', type: 'number' }, { name: 'unit' },
      ] },
      { name: 'status', type: 'select', auto: true },
    ],
    defaults: () => ({ version: 1 }),
    commands: [
      { name: 'approve', from: ['DRAFT'], to: 'APPROVED', perm: 'quality.approve', sod: ['createdBy'], esign: 'approved', primary: true,
        guard: (r) => { if (!(r.tests || []).length) P.fail('NO_LINES'); if (priorSpec(r) && !approvedChange(r.changeControlId, 'SPECIFICATION')) P.fail('CHANGE_CONTROL_REQUIRED'); },
        run: (r) => { const prior = priorSpec(r); if (prior) P.setStatus('qualitySpecifications', prior.id, 'SUPERSEDED', 'supersede'); r.effectiveDate = P.today(); r.approvedBy = me(); } },
      { name: 'revise', from: ['APPROVED'], perm: 'quality.spec_edit',
        form: [{ name: 'changeControlId', type: 'ref', collection: 'changeControls', required: true, filter: (c) => c.targetType === 'SPECIFICATION' && ['APPROVED', 'IMPLEMENTED'].includes(c.status) }],
        guard: (r, i) => { if (!approvedChange(i.changeControlId, 'SPECIFICATION')) P.fail('CHANGE_CONTROL_REQUIRED'); const draft = P.find('qualitySpecifications', (x) => x.code === r.code && x.status === 'DRAFT'); if (draft) P.fail('DUPLICATE', { what: specLabel(draft) }); },
        run: (r, i) => { reviseSpec(r, i.changeControlId); } },
      { name: 'obsolete', from: ['APPROVED'], to: 'OBSOLETE', perm: 'quality.approve', reason: true, danger: true },
    ],
  });
  P.entity({
    key: 'samplingPlan', collection: 'samplingPlans', path: 'sampling-plans', nav: { section: 'quality', order: 5 }, detail: false,
    perm: { read: 'quality.read', create: 'quality.spec_edit', update: 'quality.spec_edit' }, title: (r) => r.code + ' ' + P.L(r.name),
    columns: ['code', 'name', 'rule', 'sampleQty', 'retainedQty', 'retainMonths'],
    fields: [{ name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'rule', type: 'i18n' }, { name: 'sampleQty', type: 'number', min: 0, required: true }, { name: 'retainedQty', type: 'number', min: 0, default: 0 }, { name: 'retainMonths', type: 'number', min: 0, default: 12 }],
  });

  // ---- inspections --------------------------------------------------------
  const batchOfLot = (lot) => (lot ? P.get('productionBatches', lot.batchId) || P.find('productionBatches', (b) => b.lotId === lot.id) : null);
  const planOf = (q) => P.get('samplingPlans', (P.get('qualitySpecifications', q.specificationId) || {}).samplingPlanId);
  function openInspection({ type, lotId, batchId, goodsReceiptId }) {
    const lot = lotOf(lotId);
    if (!lot) return null;
    const dup = P.find('qualityInspections', (q) => q.lotId === lotId && q.type === type && ['PENDING', 'IN_PROGRESS'].includes(q.status));
    if (dup) return dup;
    const spec = specFor(lot.productId), batch = batchId ? { id: batchId } : batchOfLot(lot);
    const row = P.insert('qualityInspections', { no: P.nextNo('KN'), type, lotId, batchId: batch ? batch.id : null, productId: lot.productId, status: 'PENDING', specificationId: spec ? spec.id : null, specVersion: spec ? spec.version : null, results: blankResults(spec), analystId: null, goodsReceiptId: goodsReceiptId || null, statusHistory: hist('PENDING') });
    P.notify({ role: 'QC_ANALYST', key: 'ntf.inspectionCreated', params: { no: row.no, lot: lot.lotNo }, link: P.href('qualityInspection', row.id) });
    return row;
  }
  const verdict = (t) => (t.type === 'PASS_FAIL' ? t.conform === 'PASS' : t.value != null && (t.min == null || t.value >= t.min) && (t.max == null || t.value <= t.max));
  const entered = (i, t) => (i.results || []).find((x) => x.code === t.code) || {};
  const hasResult = (t, x) => (t.type === 'PASS_FAIL' ? !!x.conform : x.value != null);
  function takeSample(q, i) {
    const lot = lotOf(q.lotId) || {}, plan = planOf(q);
    Object.assign(q, { sampledAt: P.now(), sampledBy: me(), analystId: me(), sampleQty: i.sampleQty || 0 });
    if (q.sampleQty > 0) P.svc.inv.post({ type: 'ADJUSTMENT', sourceType: 'qualityInspection', sourceId: q.id, key: 'qi:' + q.id + ':sample', note: q.no, lines: [{ lotId: q.lotId, qty: -q.sampleQty }] });
    if (q.type !== 'FINISHED' || !plan || !plan.retainedQty || P.find('retainedSamples', (s) => s.lotId === q.lotId)) return;
    const until = new Date(lot.expiryDate || P.today()); until.setMonth(until.getMonth() + (plan.retainMonths || 12));
    P.insert('retainedSamples', { batchId: q.batchId, lotId: q.lotId, productId: q.productId, qty: Math.min(plan.retainedQty, q.sampleQty), uom: lot.uom, location: 'Phòng lưu mẫu, kệ ' + lot.lotNo.slice(-3), storedAt: P.today(), retainUntil: until.toISOString().slice(0, 10), status: 'STORED', statusHistory: hist('STORED') });
  }
  function recordResults(q, i) {
    q.results = q.results.map((t) => { const x = entered(i, t); const r = Object.assign({}, t, { value: t.type === 'PASS_FAIL' ? null : Number(x.value), conform: x.conform || null }); r.pass = verdict(r); return r; });
    Object.assign(q, { analystId: me(), completedAt: P.now(), remark: i.remark || null });
    const lot = lotOf(q.lotId) || {}, passed = q.results.every((t) => t.pass);
    if (!passed) {
      const oos = P.insert('oosInvestigations', { no: P.nextNo('OOS'), inspectionId: q.id, lotId: q.lotId, batchId: q.batchId, productId: q.productId, failedTests: q.results.filter((t) => !t.pass).map((t) => ({ name: t.name, value: t.value, limits: limitText(t) })), status: 'OPEN', statusHistory: hist('OPEN') });
      q.oosId = oos.id;
      P.notify({ role: 'QA_APPROVER', key: 'ntf.oos', params: { no: oos.no, lot: lot.lotNo }, link: P.href('oosInvestigation', oos.id) });
    }
    const batch = P.get('productionBatches', q.batchId);
    if (passed && q.type === 'FINISHED' && batch && batch.status === 'PENDING_QC') P.setStatus('productionBatches', batch.id, 'PENDING_QA', 'inspection', q.no);
    P.notify({ role: 'QA_APPROVER', key: 'ntf.inspectionDone', params: { no: q.no, lot: lot.lotNo, status: P.ts(passed ? 'PASSED' : 'FAILED') }, link: P.href('qualityInspection', q.id) });
  }
  const dispositionable = (q) => q.type !== 'FINISHED' && ['QUARANTINE', 'BLOCKED'].includes((lotOf(q.lotId) || {}).status);
  function checkDisposition(q) {
    const lot = lotOf(q.lotId) || {};
    if (q.type === 'FINISHED') P.fail('FINISHED_VIA_BATCH');
    if (!['QUARANTINE', 'BLOCKED'].includes(lot.status)) P.fail('LOT_NOT_QUARANTINED', { lot: lot.lotNo });
    P.sod(q, ['analystId']);
  }
  function resultsTable(q) {
    return UI.table({ key: 'res:' + q.id, search: false, pageSize: 50, rows: q.results || [], cols: [
      { key: 'name', label: () => P.t('qi.test'), render: (t) => P.L(t.name) }, { key: 'method', label: () => P.t('qi.method') }, { key: 'limits', label: () => P.t('qi.limits'), render: limitText },
      { key: 'value', label: () => P.t('qi.value'), align: 'right', render: (t) => (t.type === 'PASS_FAIL' ? (t.conform ? P.ts(t.conform) : '—') : t.value == null ? '—' : P.fmt.num(t.value) + (t.unit ? ' ' + t.unit : '')) },
      { key: 'pass', label: () => P.t('qi.verdict'), render: (t) => (t.pass == null ? '—' : UI.badge(t.pass ? 'PASS' : 'FAIL')) },
    ] });
  }
  P.entity({
    key: 'qualityInspection', collection: 'qualityInspections', path: 'inspections', nav: { section: 'quality', order: 1 }, subtitle: 'qi.sub', edit: false, number: { field: 'no', prefix: 'KN' },
    perm: { read: 'quality.read', create: 'quality.inspect' },
    title: (r) => r.no + ' — ' + lotNo(r.lotId), sub: (r) => pName(r.productId), statusField: 'status', initial: 'PENDING', states: ['PENDING', 'IN_PROGRESS', 'PASSED'],
    rowClass: (r) => (r.status === 'FAILED' ? 'row-bad' : ''),
    columns: ['no', 'type', 'lotId', 'productId', 'specificationId', 'analystId', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'type', type: 'select', options: ['INCOMING', 'IN_PROCESS', 'FINISHED'], required: true, default: 'INCOMING', badge: true }, lotField('lotId', { required: true }),
      { name: 'productId', type: 'ref', collection: 'products', auto: true }, { name: 'batchId', type: 'ref', collection: 'productionBatches', auto: true },
      { name: 'specificationId', auto: true, render: (r) => (r.specificationId ? P.linkTo('qualitySpecification', r.specificationId, specLabel(P.get('qualitySpecifications', r.specificationId))) : '') },
      { name: 'analystId', type: 'user', auto: true }, { name: 'sampledAt', type: 'datetime', auto: true }, { name: 'sampleQty', type: 'number', auto: true }, { name: 'completedAt', type: 'datetime', auto: true },
      { name: 'remark', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (vals) => { const lot = lotOf(vals.lotId) || {}, spec = specFor(lot.productId), batch = batchOfLot(lot); Object.assign(vals, { productId: lot.productId, batchId: batch ? batch.id : null, specificationId: spec ? spec.id : null, specVersion: spec ? spec.version : null, results: blankResults(spec), analystId: null }); },
    banner: (r) => [r.specificationId ? null : UI.note(P.t('qi.noSpec'), 'warn'), r.qaDisposition ? UI.note(P.t('br2.dispositionNote', { reason: r.qaDisposition.reason }), 'warn') : null],
    extraKv: (r) => [[P.tf('lotId') + ' — ' + P.tf('status'), UI.badge((lotOf(r.lotId) || {}).status)], r.oosId ? [P.t('ent.oosInvestigation'), P.linkTo('oosInvestigation', r.oosId)] : null],
    overview: (r) => UI.section(P.t('qi.results'), resultsTable(r)),
    commands: [
      { name: 'sample', from: ['PENDING'], to: 'IN_PROGRESS', perm: 'quality.inspect', primary: true, form: [{ name: 'sampleQty', type: 'number', min: 0 }], values: (r) => ({ sampleQty: (planOf(r) || {}).sampleQty || 0 }), run: takeSample },
      { name: 'recordResults', from: ['IN_PROGRESS'], to: (r) => (r.results.every((t) => t.pass) ? 'PASSED' : 'FAILED'), perm: 'quality.inspect', primary: true, esign: 'performed',
        form: [{ name: 'results', type: 'lines', required: true, fields: [
          { name: 'test', type: 'computed', label: () => P.t('qi.test'), value: (l) => P.L(l.name) }, { name: 'limits', type: 'computed', label: () => P.t('qi.limits'), value: (l) => (l.code ? limitText(l) : '') },
          { name: 'value', type: 'number', label: () => P.t('qi.value') }, { name: 'conform', type: 'select', options: ['PASS', 'FAIL'], label: () => P.t('qi.conform') },
        ] }, { name: 'remark', type: 'textarea' }],
        values: (r) => ({ results: r.results.map((t) => Object.assign({}, t)) }),
        guard: (r, i) => { const gap = r.results.find((t) => !hasResult(t, entered(i, t))); if (gap) P.fail('RESULT_MISSING', { test: P.L(gap.name) }); }, run: recordResults },
      { name: 'retest', from: ['FAILED'], to: 'IN_PROGRESS', perm: 'quality.release', reason: true,
        guard: (r) => { const oos = P.get('oosInvestigations', r.oosId); if (!oos || oos.status !== 'CLOSED' || oos.conclusion !== 'LAB_ERROR') P.fail('RETEST_NOT_ALLOWED'); }, run: (r) => { r.results = r.results.map((t) => Object.assign({}, t, { value: null, conform: null, pass: null })); r.oosId = null; } },
      { name: 'releaseLot', from: ['PASSED', 'FAILED'], perm: 'quality.release', esign: 'approved', primary: true, show: dispositionable,
        form: (r) => (r.status === 'PASSED' ? [{ name: 'reason', type: 'textarea' }] : [{ type: 'note', kind: 'warn', text: P.t('qi.override') }, { name: 'reason', type: 'textarea', required: true }]),
        guard: (r, i) => { checkDisposition(r); if (r.status !== 'PASSED' && !i.reason) P.fail('DISPOSITION_REASON_REQUIRED'); },
        run: (r, i) => { if (r.status !== 'PASSED') { r.qaDisposition = { by: me(), at: P.now(), reason: i.reason }; P.audit('QA_DISPOSITION_OVERRIDE', 'qualityInspection', r.id, { reason: i.reason }); } P.svc.inv.setLotStatus(r.lotId, 'RELEASED', i.reason || r.no); r.dispositionBy = me(); } },
      { name: 'rejectLot', from: ['PASSED', 'FAILED'], perm: 'quality.release', esign: 'approved', reason: true, danger: true, show: dispositionable, guard: checkDisposition, run: (r, i) => { P.svc.inv.setLotStatus(r.lotId, 'REJECTED', i.reason); r.dispositionBy = me(); } },
    ],
  });
  P.on('GoodsReceived', (e) => (e.lotIds || []).forEach((lotId) => openInspection({ type: 'INCOMING', lotId, goodsReceiptId: e.goodsReceiptId })));
  P.on('BatchCompleted', (e) => openInspection({ type: 'FINISHED', lotId: e.lotId, batchId: e.batchId }));

  function dispositionPage() {
    const rows = P.where('inventoryLots', (l) => ['QUARANTINE', 'BLOCKED'].includes(l.status));
    const latest = (lot) => P.where('qualityInspections', (q) => q.lotId === lot.id)[0];
    const action = (lot) => {
      const q = latest(lot), batch = batchOfLot(lot);
      if (batch) return P.linkTo('productionBatch', batch.id, P.t('qd.viaBatch')) || P.t('qd.viaBatch');
      if (!q) return P.can('quality.inspect') ? UI.btn(P.t('qd.createInspection'), () => P.cmd('qualityInspection.open', () => { P.requireCan('quality.inspect'); openInspection({ type: 'INCOMING', lotId: lot.id }); }), 'ghost') : '';
      if (!['PASSED', 'FAILED'].includes(q.status) || !P.can('quality.release')) return '';
      return h('div', { class: 'actions' }, UI.btn(P.t('cmd.qualityInspection.releaseLot'), () => P.runCommand('qualityInspection', 'releaseLot', q), 'primary'), UI.btn(P.t('cmd.qualityInspection.rejectLot'), () => P.runCommand('qualityInspection', 'rejectLot', q), 'danger'));
    };
    return UI.page({ title: P.t('nav.disposition'), subtitle: P.t('qd.sub'), body: UI.section(null, UI.table({ key: 'disposition', rows, cols: [
      { key: 'lotNo', label: () => P.tf('lotNo'), render: (l) => lotLink(l.id) }, { key: 'productId', label: () => P.tf('productId'), render: (l) => pName(l.productId), text: (l) => pName(l.productId) },
      { key: 'warehouseId', label: () => P.tf('warehouseId'), render: (l) => P.labelOf('warehouses', l.warehouseId) }, { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (l) => P.fmt.num(l.qty) + ' ' + (l.uom || '') },
      { key: 'origin', label: () => P.t('qd.origin'), render: (l) => (l.supplierId ? P.labelOf('suppliers', l.supplierId) : (batchOfLot(l) || {}).batchNo || '—') }, { key: 'status', label: () => P.tf('status'), render: (l) => UI.badge(l.status) },
      { key: 'inspection', label: () => P.t('ent.qualityInspection'), render: (l) => { const q = latest(l); return q ? [P.linkTo('qualityInspection', q.id, q.no), ' ', UI.badge(q.status)] : UI.badge('NO', P.t('qd.noInspection'), 'neutral'); } },
      { key: 'x', label: '', render: action },
    ] })) });
  }
  P.page({ path: 'disposition', perm: 'quality.read', render: dispositionPage, nav: { section: 'quality', order: 2, label: 'nav.disposition' } });

  // ---- deviations, OOS, CAPA, change control -------------------------------
  function raiseDeviation(d) {
    const row = P.insert('deviations', Object.assign({ no: P.nextNo('SL'), status: 'OPEN', severity: 'MAJOR', category: 'PROCESS', reportedBy: me(), dueDate: P.days(30), statusHistory: hist('OPEN') }, d));
    P.audit('DEVIATION_RAISED', 'deviation', row.id, { severity: row.severity, category: row.category });
    P.notify({ role: 'QA_APPROVER', key: 'ntf.deviation', params: { no: row.no, title: P.L(row.title, 'vi') }, link: P.href('deviation', row.id) });
    P.emit('DeviationRaised', { deviationId: row.id, severity: row.severity });
    return row;
  }
  const capasOf = (deviationId) => P.where('capas', (c) => c.deviationId === deviationId && c.status !== 'CANCELLED');
  const capaForm = () => [{ name: 'title', type: 'i18n', required: true }, { name: 'type', type: 'select', options: ['CORRECTIVE_ACTION', 'PREVENTIVE_ACTION'], required: true, default: 'CORRECTIVE_ACTION' }, userField('ownerUserId', null, { required: true }), { name: 'dueDate', type: 'date', required: true, default: () => P.days(30) }, { name: 'description', type: 'textarea' }];
  function openCapa(vals) {
    const row = P.insert('capas', Object.assign({ no: P.nextNo('CAPA'), status: 'OPEN', statusHistory: hist('OPEN') }, vals));
    P.notify({ to: row.ownerUserId, key: 'ntf.capaAssigned', params: { no: row.no }, link: P.href('capa', row.id) });
    return row;
  }
  P.entity({
    key: 'deviation', collection: 'deviations', path: 'deviations', nav: { section: 'quality', order: 6 }, subtitle: 'dv.sub', number: { field: 'no', prefix: 'SL' },
    perm: { read: 'deviation.read', create: 'deviation.create', update: 'deviation.update' },
    title: (r) => r.no + ' — ' + P.L(r.title), statusField: 'status', initial: 'OPEN', states: ['OPEN', 'INVESTIGATING', 'CLOSED'], editable: (r) => OPEN_DEV.includes(r.status),
    rowClass: (r) => (OPEN_DEV.includes(r.status) && r.severity === 'CRITICAL' ? 'row-bad' : ''),
    columns: ['no', 'title', 'severity', 'category', 'batchId', 'reportedBy', 'dueDate', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'title', type: 'i18n', required: true }, { name: 'description', type: 'textarea' },
      { name: 'severity', type: 'select', options: ['MINOR', 'MAJOR', 'CRITICAL'], required: true, default: 'MINOR', badge: true },
      { name: 'category', type: 'select', options: ['PROCESS', 'IPC', 'YIELD', 'EQUIPMENT_ISSUE', 'MATERIAL', 'COMPLAINT', 'STABILITY', 'OTHER'], required: true, default: 'PROCESS' },
      { name: 'productionOrderId', type: 'ref', collection: 'productionOrders' }, { name: 'batchId', type: 'ref', collection: 'productionBatches' }, lotField('lotId'), { name: 'productId', type: 'ref', collection: 'products' },
      { name: 'reportedBy', type: 'user', auto: true }, { name: 'ownerUserId', type: 'user', auto: true }, { name: 'dueDate', type: 'date', default: () => P.days(30) },
      { name: 'investigation', auto: true }, { name: 'rootCause', auto: true }, { name: 'impact', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    defaults: () => ({ reportedBy: me() }),
    afterCreate: (r) => { P.notify({ role: 'QA_APPROVER', key: 'ntf.deviation', params: { no: r.no, title: P.L(r.title, 'vi') }, link: P.href('deviation', r.id) }); P.emit('DeviationRaised', { deviationId: r.id, severity: r.severity }); },
    commands: [
      { name: 'investigate', from: ['OPEN'], to: 'INVESTIGATING', perm: 'deviation.investigate', primary: true, form: [userField('ownerUserId', 'deviation.investigate', { required: true })], values: () => ({ ownerUserId: me() }), run: (r, i) => { r.ownerUserId = i.ownerUserId; } },
      { name: 'conclude', from: ['INVESTIGATING'], perm: 'deviation.investigate', form: [{ name: 'investigation', type: 'textarea', required: true }, { name: 'rootCause', type: 'textarea', required: true }, { name: 'impact', type: 'textarea' }], values: (r) => ({ investigation: r.investigation, rootCause: r.rootCause, impact: r.impact }), run: (r, i) => Object.assign(r, { investigation: i.investigation, rootCause: i.rootCause, impact: i.impact || null }) },
      { name: 'openCapa', from: OPEN_DEV, perm: 'capa.create', form: capaForm, values: (r) => ({ title: r.title }), run: (r, i) => { openCapa({ title: i.title, type: i.type, ownerUserId: i.ownerUserId, dueDate: i.dueDate, description: i.description || null, deviationId: r.id }); } },
      { name: 'close', from: ['INVESTIGATING'], to: 'CLOSED', perm: 'deviation.close', sod: ['reportedBy'], esign: 'approved', primary: true,
        guard: (r) => { if (!r.rootCause || !r.investigation) P.fail('ROOT_CAUSE_REQUIRED'); if (r.severity !== 'MINOR' && !capasOf(r.id).length) P.fail('CAPA_REQUIRED'); }, run: (r) => { r.closedBy = me(); r.closedAt = P.now(); } },
      { name: 'cancel', from: ['OPEN'], to: 'CANCELLED', perm: 'deviation.close', reason: true, danger: true },
    ],
    tabs: [{ key: 'capas', count: (r) => capasOf(r.id).length, render: (r) => UI.section(null, P.rel('capa', capasOf(r.id), ['no', 'title', 'type', 'ownerUserId', 'dueDate', 'status'])) }],
  });
  P.on('QualityComplaintRaised', (e) => {
    if (P.find('deviations', (d) => d.caseId === e.caseId)) return;
    const lot = lotOf(e.lotId), batch = batchOfLot(lot);
    raiseDeviation({ title: both('dv.complaint', () => ({ dealer: P.labelOf('dealerAccounts', e.dealerAccountId) })), severity: 'MAJOR', category: 'COMPLAINT', caseId: e.caseId, lotId: e.lotId || null, productId: e.productId || null, batchId: batch ? batch.id : null });
  });

  P.entity({
    key: 'oosInvestigation', collection: 'oosInvestigations', path: 'oos', nav: { section: 'quality', order: 7 }, subtitle: 'oos.sub', create: false, edit: false,
    perm: { read: 'quality.read' }, title: (r) => r.no + ' — ' + lotNo(r.lotId), statusField: 'status', states: ['OPEN', 'INVESTIGATING', 'CLOSED'],
    columns: ['no', 'lotId', 'productId', 'inspectionId', 'conclusion', 'status'],
    fields: [
      { name: 'no' }, lotField('lotId'), { name: 'productId', type: 'ref', collection: 'products' }, { name: 'batchId', type: 'ref', collection: 'productionBatches' }, { name: 'inspectionId', type: 'ref', collection: 'qualityInspections' },
      { name: 'conclusion', type: 'select', badge: true }, { name: 'rootCause' }, { name: 'ownerUserId', type: 'user' }, { name: 'status', type: 'select' },
    ],
    overview: (r) => UI.section(P.t('oos.failed'), UI.table({ key: 'oos:' + r.id, search: false, rows: r.failedTests || [], cols: [{ key: 'name', label: () => P.t('qi.test'), render: (t) => P.L(t.name) }, { key: 'value', label: () => P.t('qi.value'), render: (t) => (t.value == null ? P.ts('FAIL') : P.fmt.num(t.value)) }, { key: 'limits', label: () => P.t('qi.limits') }] })),
    commands: [
      { name: 'investigate', from: ['OPEN'], to: 'INVESTIGATING', perm: 'quality.release', primary: true, run: (r) => { r.ownerUserId = me(); } },
      { name: 'close', from: ['INVESTIGATING'], to: 'CLOSED', perm: 'quality.release', esign: 'approved', primary: true,
        form: [{ name: 'conclusion', type: 'select', options: ['LAB_ERROR', 'CONFIRMED_OOS'], required: true }, { name: 'rootCause', type: 'textarea', required: true }],
        guard: (r) => { if ((P.get('qualityInspections', r.inspectionId) || {}).analystId === me()) P.fail('SOD_VIOLATION', { field: P.tf('analystId') }); },
        run: (r, i) => Object.assign(r, { conclusion: i.conclusion, rootCause: i.rootCause, closedBy: me(), closedAt: P.now() }) },
    ],
  });

  const capaLate = (r) => !['CLOSED', 'CANCELLED'].includes(r.status) && r.dueDate < P.today();
  P.entity({
    key: 'capa', collection: 'capas', path: 'capas', nav: { section: 'quality', order: 8 }, subtitle: 'capa.sub', number: { field: 'no', prefix: 'CAPA' },
    perm: { read: 'capa.read', create: 'capa.create', update: 'capa.update' },
    title: (r) => r.no + ' — ' + P.L(r.title), statusField: 'status', initial: 'OPEN', states: ['OPEN', 'IN_PROGRESS', 'IMPLEMENTED', 'CLOSED'], editable: (r) => ['OPEN', 'IN_PROGRESS'].includes(r.status),
    rowClass: (r) => (capaLate(r) ? 'row-bad' : ''),
    columns: ['no', 'title', 'type', 'deviationId', 'ownerUserId', 'dueDate', 'effectivenessCheckDate', 'status'],
    fields: capaForm().concat([
      { name: 'no', auto: true }, { name: 'deviationId', type: 'ref', collection: 'deviations' }, { name: 'actionTaken', auto: true }, { name: 'effectivenessCheckDate', type: 'date', auto: true },
      { name: 'effectivenessResult', type: 'select', badge: true, auto: true }, { name: 'effectivenessNote', auto: true }, { name: 'status', type: 'select', auto: true },
    ]),
    afterCreate: (r) => P.notify({ to: r.ownerUserId, key: 'ntf.capaAssigned', params: { no: r.no }, link: P.href('capa', r.id) }),
    commands: [
      { name: 'start', from: ['OPEN'], to: 'IN_PROGRESS', perm: 'capa.update', primary: true },
      { name: 'implement', from: ['IN_PROGRESS'], to: 'IMPLEMENTED', perm: 'capa.update', primary: true, form: [{ name: 'actionTaken', type: 'textarea', required: true }, { name: 'effectivenessCheckDate', type: 'date', required: true, default: () => P.days(30) }], run: (r, i) => Object.assign(r, { actionTaken: i.actionTaken, effectivenessCheckDate: i.effectivenessCheckDate, implementedAt: P.now() }) },
      { name: 'verify', from: ['IMPLEMENTED'], to: (r) => (r.effectivenessResult === 'EFFECTIVE' ? 'CLOSED' : 'IN_PROGRESS'), perm: 'capa.verify', sod: ['ownerUserId'], primary: true,
        form: [{ name: 'effectivenessResult', type: 'select', options: ['EFFECTIVE', 'NOT_EFFECTIVE'], required: true }, { name: 'effectivenessNote', type: 'textarea', required: true }], run: (r, i) => Object.assign(r, { effectivenessResult: i.effectivenessResult, effectivenessNote: i.effectivenessNote, verifiedBy: me() }) },
      { name: 'cancel', from: ['OPEN', 'IN_PROGRESS'], to: 'CANCELLED', perm: 'capa.verify', reason: true, danger: true },
    ],
  });

  const TARGETS = { FORMULA: 'formulas', SPECIFICATION: 'qualitySpecifications', SUPPLIER: 'suppliers' };
  const targetName = (r) => { const c = TARGETS[r.targetType], row = c && P.get(c, r.targetId); return !row ? '' : r.targetType === 'SUPPLIER' ? row.name : row.code + ' v' + row.version; };
  const targetOptions = (v) => (TARGETS[v.targetType] ? P.all(TARGETS[v.targetType]).map((row) => ({ value: row.id, label: targetName({ targetType: v.targetType, targetId: row.id }) })) : []);
  function implementChange(r, i) {
    Object.assign(r, { implementationNote: i.implementationNote, implementedAt: P.now(), implementedBy: me() });
    const spec = r.targetType === 'SPECIFICATION' ? P.get('qualitySpecifications', r.targetId) : null;
    if (spec && spec.status === 'APPROVED' && !P.find('qualitySpecifications', (x) => x.code === spec.code && x.status === 'DRAFT')) r.newVersionId = reviseSpec(spec, r.id).id;
  }
  P.entity({
    key: 'changeControl', collection: 'changeControls', path: 'change-controls', nav: { section: 'quality', order: 9 }, subtitle: 'cc.sub', number: { field: 'no', prefix: 'TD' },
    perm: { read: 'change_control.read', create: 'change_control.create', update: 'change_control.create' },
    title: (r) => r.no + ' — ' + P.L(r.title), statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'IN_REVIEW', 'APPROVED', 'IMPLEMENTED', 'CLOSED'], editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'title', 'targetType', 'targetId', 'riskLevel', 'createdBy', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'title', type: 'i18n', required: true },
      { name: 'targetType', type: 'select', options: ['FORMULA', 'SPECIFICATION', 'SUPPLIER', 'PROCESS_PARAMETER', 'TEST_METHOD'], required: true, default: 'SPECIFICATION', onChange: (obj) => { obj.targetId = null; } },
      { name: 'targetId', type: 'select', options: targetOptions, show: (v) => !!TARGETS[v.targetType], render: targetName },
      { name: 'description', type: 'textarea', required: true }, { name: 'justification', type: 'textarea', required: true }, { name: 'riskLevel', type: 'select', options: ['LOW', 'MEDIUM', 'HIGH'], required: true, default: 'MEDIUM', badge: true },
      { name: 'createdBy', type: 'user', auto: true }, { name: 'approvedBy', type: 'user', auto: true }, { name: 'implementationNote', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    overview: (r) => UI.section(P.t('cc.assessment'), r.assessment ? UI.kv([[P.tf('qualityImpact'), r.assessment.qualityImpact], [P.tf('regulatoryImpact'), r.assessment.regulatoryImpact], [P.tf('validationRequired'), UI.yesno(r.assessment.validationRequired)], [P.tf('assessmentNote'), r.assessment.assessmentNote], [P.tf('by'), P.userName(r.assessment.by)]]) : UI.empty(P.t('cc.notAssessed'))),
    commands: [
      { name: 'submit', from: ['DRAFT'], to: 'IN_REVIEW', perm: 'change_control.create', primary: true },
      { name: 'assess', from: ['IN_REVIEW'], perm: 'change_control.assess', primary: true, show: (r) => !r.assessment,
        form: [{ name: 'qualityImpact', type: 'textarea', required: true }, { name: 'regulatoryImpact', type: 'textarea', required: true }, { name: 'validationRequired', type: 'bool' }, { name: 'assessmentNote', type: 'textarea' }],
        run: (r, i) => { r.assessment = { qualityImpact: i.qualityImpact, regulatoryImpact: i.regulatoryImpact, validationRequired: !!i.validationRequired, assessmentNote: i.assessmentNote || null, by: me(), at: P.now() }; } },
      { name: 'approve', from: ['IN_REVIEW'], to: 'APPROVED', perm: 'change_control.approve', sod: ['createdBy'], esign: 'approved', primary: true, show: (r) => !!r.assessment,
        guard: (r) => { if (!r.assessment) P.fail('ASSESSMENT_REQUIRED'); },
        run: (r) => { r.approvedBy = me(); r.approvedAt = P.now(); P.notify({ to: r.createdBy, key: 'ntf.changeApproved', params: { no: r.no }, link: P.href('changeControl', r.id) }); P.emit('ChangeControlApproved', { changeControlId: r.id, targetType: r.targetType, targetId: r.targetId || null }); } },
      { name: 'reject', from: ['IN_REVIEW'], to: 'REJECTED', perm: 'change_control.approve', reason: true, danger: true },
      { name: 'implement', from: ['APPROVED'], to: 'IMPLEMENTED', perm: 'change_control.create', primary: true, form: [{ name: 'implementationNote', type: 'textarea', required: true }], run: implementChange },
      { name: 'close', from: ['IMPLEMENTED'], to: 'CLOSED', perm: 'change_control.approve' },
    ],
  });

  // ---- QA batch release ---------------------------------------------------
  const orderOf = (b) => P.get('productionOrders', b.productionOrderId);
  const finishedInspection = (b) => P.where('qualityInspections', (q) => q.batchId === b.id && q.type === 'FINISHED')[0];
  const recordComplete = (b) => { const o = orderOf(b); return !b.productionOrderId || (!!o && ['COMPLETED', 'CLOSED'].includes(o.status) && (o.record.steps || []).every((s) => s.status === 'DONE' && (!s.critical || s.verifiedBy))); };
  const openCritical = (b) => P.find('deviations', (d) => OPEN_DEV.includes(d.status) && d.severity === 'CRITICAL' && (d.batchId === b.id || (!!b.productionOrderId && d.productionOrderId === b.productionOrderId)));
  const openOos = (b) => P.find('oosInvestigations', (o) => o.batchId === b.id && o.status !== 'CLOSED');
  const producersOf = (b) => (b.producers || []).concat(b.producedBy || []);
  const analystsOf = (b) => P.where('qualityInspections', (q) => q.batchId === b.id).flatMap((q) => [q.analystId, q.sampledBy]).filter(Boolean);
  function checkIndependent(b) {
    if (producersOf(b).includes(me())) P.fail('RELEASER_NOT_INDEPENDENT', { role: P.t('f.producedBy').toLowerCase() });
    if (analystsOf(b).includes(me())) P.fail('RELEASER_NOT_INDEPENDENT', { role: P.t('f.analystId').toLowerCase() });
  }
  function checkRelease(b) {
    checkIndependent(b);
    if (!recordComplete(b)) P.fail('BATCH_RECORD_INCOMPLETE');
    const insp = finishedInspection(b), dev = openCritical(b), oos = openOos(b);
    if (!b.qaDisposition && (!insp || insp.status !== 'PASSED')) P.fail('INSPECTION_NOT_PASSED');
    if (!b.qaDisposition && dev) P.fail('OPEN_CRITICAL_DEVIATION', { no: dev.no });
    if (!b.qaDisposition && oos) P.fail('OOS_UNRESOLVED', { no: oos.no });
    if (!P.svc.reg.valid(b.productId) && P.setting('registrationBlock', 'HARD') === 'HARD') P.fail('REGISTRATION_INVALID', { product: pName(b.productId) });
  }
  function releaseBatch(b) {
    Object.assign(b, { releasedBy: me(), releasedAt: P.now(), coaNo: 'COA-' + b.batchNo, registrationWarning: !P.svc.reg.valid(b.productId) });
    P.svc.inv.setLotStatus(b.lotId, 'RELEASED', b.coaNo);
    P.notify({ role: 'WAREHOUSE_MANAGER', key: 'ntf.batchReleased', params: { batch: b.batchNo }, link: P.href('productionBatch', b.id) });
    P.notify({ role: 'PRODUCTION_PLANNER', key: 'ntf.batchReleased', params: { batch: b.batchNo }, link: P.href('productionBatch', b.id) });
    P.emit('BatchReleased', { batchId: b.id, lotId: b.lotId });
  }
  const releaseStates = (b) => {
    const insp = finishedInspection(b);
    return [['br2.record', recordComplete(b)], ['br2.inspection', !!insp && insp.status === 'PASSED'], ['br2.deviations', !openCritical(b)], ['br2.oos', !openOos(b)], ['br2.registration', P.svc.reg.valid(b.productId)], ['br2.independent', !producersOf(b).includes(me()) && !analystsOf(b).includes(me())]];
  };
  const checkList = (b) => UI.kv(releaseStates(b).map(([key, ok]) => [P.t(key), UI.badge(ok ? 'YES' : 'NO', P.t(ok ? 'c.yes' : 'c.no'), ok ? 'good' : 'bad')]));
  function coaView(b) {
    const q = P.where('qualityInspections', (x) => x.batchId === b.id && x.type === 'FINISHED' && x.status === 'PASSED')[0];
    if (!q) return UI.section(P.t('coa.title'), UI.empty(P.t('coa.none')));
    const reg = P.svc.reg.registration(b.productId) || {}, spec = P.get('qualitySpecifications', q.specificationId);
    return UI.section(P.t('coa.title'), [
      h('p', null, h('strong', null, P.tenant().legalName || P.tenant().name || '')),
      UI.kv([[P.t('coa.no'), b.coaNo || 'COA-' + b.batchNo], [P.tf('productId'), pName(b.productId)], [P.tf('batchNo'), b.batchNo], [P.tf('mfgDate'), P.fmt.date(b.mfgDate)], [P.tf('expiryDate'), P.fmt.date(b.expiryDate)],
        [P.t('coa.registration'), reg.registrationNo], [P.tf('qty'), P.fmt.num(b.qty) + ' ' + (b.uom || '')], [P.t('qi.spec'), specLabel(spec)], [P.t('coa.analyst'), P.userName(q.analystId)], [P.tf('releasedBy'), P.userName(b.releasedBy)], [P.tf('releasedAt'), P.fmt.date(b.releasedAt)]]),
      resultsTable(q), UI.note(P.t('coa.conclusion'), 'good'),
    ]);
  }
  const batchDef = P.entities.productionBatch;
  if (batchDef) {
    const decidable = ['PENDING_QC', 'PENDING_QA'];
    batchDef.commands.push(
      { name: 'qaRelease', from: decidable, to: 'RELEASED', perm: 'quality.release', esign: 'released', primary: true, guard: checkRelease, run: releaseBatch },
      { name: 'qaDisposition', from: decidable, perm: 'quality.disposition', esign: 'approved', reason: true, guard: checkIndependent, run: (b, i) => { b.qaDisposition = { by: me(), at: P.now(), reason: i.reason }; P.audit('QA_DISPOSITION_OVERRIDE', 'productionBatch', b.id, { reason: i.reason }); } },
      { name: 'qaReject', from: decidable, to: 'REJECTED', perm: 'quality.release', esign: 'approved', reason: true, danger: true, guard: checkIndependent,
        run: (b, i) => { b.rejectedBy = me(); P.svc.inv.setLotStatus(b.lotId, 'REJECTED', i.reason); P.notify({ role: 'PRODUCTION_PLANNER', key: 'ntf.batchRejected', params: { batch: b.batchNo }, link: P.href('productionBatch', b.id) }); } });
    batchDef.tabs.push(
      { key: 'release', show: (b) => decidable.includes(b.status), render: (b) => UI.section(P.t('br2.checks'), [b.qaDisposition ? UI.note(P.t('br2.dispositionNote', { reason: b.qaDisposition.reason }), 'warn') : null, checkList(b)]) },
      { key: 'coa', show: (b) => ['RELEASED', 'RECALLED'].includes(b.status), render: coaView });
  }
  function releasePage() {
    const rows = P.where('productionBatches', (b) => ['PENDING_QC', 'PENDING_QA'].includes(b.status));
    const flag = (i) => ({ key: 'c' + i, label: () => P.t(['br2.record', 'br2.inspection', 'br2.deviations', 'br2.oos', 'br2.registration'][i]), render: (b) => UI.yesno(releaseStates(b)[i][1]) });
    return UI.page({ title: P.t('nav.batchRelease'), subtitle: P.t('br2.sub'), body: UI.section(P.t('br2.waiting'), UI.table({ key: 'batchRelease', rows, empty: P.t('br2.none'), onRow: batchDef ? (b) => P.go(P.href('productionBatch', b.id)) : null, cols: [
      { key: 'batchNo', label: () => P.tf('batchNo') }, { key: 'productId', label: () => P.tf('productId'), render: (b) => pName(b.productId), text: (b) => pName(b.productId) },
      { key: 'mfgDate', label: () => P.tf('mfgDate'), render: (b) => P.fmt.date(b.mfgDate) }, { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (b) => P.fmt.num(b.qty) }, { key: 'status', label: () => P.tf('status'), render: (b) => UI.badge(b.status) },
      flag(0), flag(1), flag(2), flag(3), flag(4),
    ] })) });
  }
  P.page({ path: 'batch-release', perm: 'quality.read', render: releasePage, nav: { section: 'quality', order: 3, label: 'nav.batchRelease' } });

  // ---- retained samples and stability --------------------------------------
  P.entity({
    key: 'retainedSample', collection: 'retainedSamples', path: 'retained-samples', nav: { section: 'quality', order: 10 }, subtitle: 'rs.sub', detail: false,
    perm: { read: 'quality.read', create: 'quality.inspect', update: 'quality.inspect' }, title: (r) => lotNo(r.lotId), statusField: 'status', initial: 'STORED',
    columns: ['lotId', 'productId', 'qty', 'location', 'storedAt', 'retainUntil', 'status', { key: 'x', label: '', render: (r) => (r.status === 'STORED' && P.can('quality.release') ? UI.btn(P.t('cmd.retainedSample.dispose'), () => P.runCommand('retainedSample', 'dispose', r), 'ghost') : '') }],
    fields: [lotField('lotId', { required: true, noEdit: true }), { name: 'productId', type: 'ref', collection: 'products', auto: true }, { name: 'qty', type: 'number', required: true, min: 0 }, { name: 'location', required: true },
      { name: 'storedAt', type: 'date', required: true, default: () => P.today() }, { name: 'retainUntil', type: 'date', required: true }, { name: 'status', type: 'select', auto: true }],
    beforeCreate: (vals) => { const lot = lotOf(vals.lotId) || {}, batch = batchOfLot(lot); Object.assign(vals, { productId: lot.productId, uom: lot.uom, batchId: batch ? batch.id : null }); },
    commands: [{ name: 'dispose', from: ['STORED'], to: 'DISPOSED', perm: 'quality.release', reason: true, danger: true, guard: (r) => { if (r.retainUntil > P.today()) P.fail('SAMPLE_RETENTION', { date: P.fmt.date(r.retainUntil) }); } }],
  });

  const MONTHS = { LONG_TERM: [0, 3, 6, 9, 12, 18, 24], ACCELERATED: [0, 3, 6] };
  const addMonths = (date, n) => { const d = new Date(date); d.setMonth(d.getMonth() + n); return d.toISOString().slice(0, 10); };
  const pullState = (p) => (p.status === 'DONE' ? 'DONE' : p.dueDate < P.today() ? 'OVERDUE' : 'SCHEDULED');
  const openPulls = (r) => (r.pulls || []).filter((p) => p.status !== 'DONE');
  function pullDialog(study, pull) {
    UI.formModal({ title: P.t('stb.record') + ': ' + pull.month, fields: [{ name: 'result', type: 'select', options: ['PASS', 'FAIL'], required: true, default: 'PASS' }, { name: 'note', type: 'textarea' }], onSubmit: (v) => P.exec('stabilityStudy', 'recordPull', study, Object.assign({ month: pull.month }, v)) });
  }
  function recordPull(r, i) {
    const pull = r.pulls.find((p) => p.month === i.month);
    Object.assign(pull, { status: 'DONE', result: i.result, note: i.note || null, pulledBy: me(), pulledAt: P.now() });
    if (i.result !== 'FAIL') return;
    const batch = P.get('productionBatches', r.batchId) || {};
    pull.deviationId = raiseDeviation({ title: both('dv.stability', () => ({ month: pull.month, batch: batch.batchNo || '' })), description: i.note || null, severity: 'MAJOR', category: 'STABILITY', batchId: r.batchId, lotId: batch.lotId || null, productId: r.productId }).id;
  }
  P.entity({
    key: 'stabilityStudy', collection: 'stabilityStudies', path: 'stability', nav: { section: 'quality', order: 11 }, subtitle: 'stb.sub', edit: false, number: { field: 'no', prefix: 'OD' },
    perm: { read: 'quality.read', create: 'quality.inspect' }, title: (r) => r.no + ' — ' + P.labelOf('productionBatches', r.batchId), statusField: 'status', initial: 'ACTIVE',
    rowClass: (r) => (r.status === 'ACTIVE' && openPulls(r).some((p) => pullState(p) === 'OVERDUE') ? 'row-warn' : ''),
    columns: ['no', 'batchId', 'productId', 'studyType', 'startDate', { key: 'next', label: () => P.tf('dueDate'), render: (r) => { const p = openPulls(r)[0]; return p ? [P.fmt.date(p.dueDate), ' ', UI.badge(pullState(p))] : '—'; } }, 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'batchId', type: 'ref', collection: 'productionBatches', required: true }, { name: 'productId', type: 'ref', collection: 'products', auto: true },
      { name: 'studyType', type: 'select', options: ['LONG_TERM', 'ACCELERATED'], required: true, default: 'LONG_TERM' }, { name: 'startDate', type: 'date', required: true, default: () => P.today() }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (vals) => { vals.productId = (P.get('productionBatches', vals.batchId) || {}).productId; vals.pulls = MONTHS[vals.studyType].map((month) => ({ month, dueDate: addMonths(vals.startDate, month), status: 'SCHEDULED' })); },
    overview: (r) => UI.section(P.t('stb.pulls'), UI.table({ key: 'pulls:' + r.id, search: false, pageSize: 20, rows: r.pulls || [], cols: [
      { key: 'month', label: () => P.t('stb.month'), align: 'right' }, { key: 'dueDate', label: () => P.tf('dueDate'), render: (p) => P.fmt.date(p.dueDate) }, { key: 'status', label: () => P.tf('status'), render: (p) => UI.badge(pullState(p)) },
      { key: 'result', label: () => P.tf('result'), render: (p) => (p.result ? UI.badge(p.result) : '—') }, { key: 'pulledBy', label: () => P.tf('by'), render: (p) => P.userName(p.pulledBy) }, { key: 'note', label: () => P.tf('note') },
      { key: 'x', label: '', render: (p) => (r.status === 'ACTIVE' && p.status !== 'DONE' && P.can('quality.inspect') ? UI.btn(P.t('stb.record'), () => pullDialog(r, p), 'ghost') : '') },
    ] })),
    commands: [
      { name: 'recordPull', from: ['ACTIVE'], perm: 'quality.inspect', show: () => false, guard: (r, i) => { if (!(r.pulls || []).some((p) => p.month === i.month && p.status !== 'DONE')) P.fail('PULL_NOT_FOUND'); }, run: recordPull },
      { name: 'complete', from: ['ACTIVE'], to: 'COMPLETED', perm: 'quality.release', guard: (r) => { if (openPulls(r).length) P.fail('PULLS_OPEN', { n: openPulls(r).length }); } },
      { name: 'cancel', from: ['ACTIVE'], to: 'CANCELLED', perm: 'quality.release', reason: true, danger: true },
    ],
  });

  // ---- traceability -------------------------------------------------------
  const consumers = (lotId) => P.where('productionBatches', (b) => (b.consumptions || []).some((c) => c.materialLotId === lotId));
  const family = (lot) => { const b = batchOfLot(lot); return b ? P.where('inventoryLots', (l) => l.batchId === b.id || l.id === b.lotId) : [lot]; };
  function forwardLots(lot, seen) {
    if (seen.has(lot.id)) return [];
    seen.add(lot.id);
    const next = consumers(lot.id).map((b) => lotOf(b.lotId)).filter(Boolean);
    return family(lot).concat(next.flatMap((l) => forwardLots(l, seen)));
  }
  function genealogy(lotId) {
    const lot = lotOf(lotId);
    if (!lot) return null;
    const batch = batchOfLot(lot);
    const backward = (batch ? batch.consumptions || [] : []).map((c) => { const m = lotOf(c.materialLotId) || {}; return { id: c.materialLotId, lotId: c.materialLotId, productId: c.productId, plannedQty: c.plannedQty, qty: c.qty, supplierId: m.supplierId || null, supplierLot: m.supplierLot || null, status: m.status }; });
    const lots = [...new Map(forwardLots(lot, new Set()).map((l) => [l.id, l])).values()];
    const ids = new Set(lots.map((l) => l.id));
    const shipments = P.where('deliveries', (d) => !['DRAFT', 'CANCELLED'].includes(d.status)).flatMap((d) => (d.lines || []).filter((l) => ids.has(l.lotId)).map((l) => ({ id: d.id + ':' + l.lotId, deliveryId: d.id, no: d.no, dealerAccountId: d.dealerAccountId, lotId: l.lotId, qty: l.qty, date: d.shippedAt || d.deliveredAt, status: d.status })));
    return { lot, batch, backward, usedIn: consumers(lot.id), lots, shipments, stock: lots.filter((l) => l.qty > 0).map((l) => ({ id: l.id, lotId: l.id, warehouseId: l.warehouseId, qty: l.qty, uom: l.uom, status: l.status })),
      supplierIds: [...new Set(backward.map((x) => x.supplierId).concat(lot.supplierId).filter(Boolean))], dealerIds: [...new Set(shipments.map((s) => s.dealerAccountId))].sort() };
  }
  P.svc.trace = { genealogy };

  const dealerName = (id) => P.linkTo('dealerAccount', id) || P.labelOf('dealerAccounts', id);
  const shipmentCols = () => [
    { key: 'no', label: () => P.t('tr.delivery'), render: (s) => P.linkTo('delivery', s.deliveryId, s.no) || s.no }, { key: 'dealer', label: () => P.tf('dealerAccountId'), render: (s) => dealerName(s.dealerAccountId), text: (s) => P.labelOf('dealerAccounts', s.dealerAccountId) },
    { key: 'lotId', label: () => P.tf('lotId'), render: (s) => lotNo(s.lotId) }, { key: 'date', label: () => P.tf('date'), render: (s) => P.fmt.date(s.date) },
    { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (s) => P.fmt.num(s.qty) }, { key: 'status', label: () => P.tf('status'), render: (s) => UI.badge(s.status) },
  ];
  const stockCols = () => [
    { key: 'lotId', label: () => P.tf('lotId'), render: (s) => lotLink(s.lotId) }, { key: 'product', label: () => P.tf('productId'), render: (s) => pName((lotOf(s.lotId) || {}).productId) }, { key: 'warehouseId', label: () => P.tf('warehouseId'), render: (s) => P.labelOf('warehouses', s.warehouseId) },
    { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (s) => P.fmt.num(s.qty) + ' ' + (s.uom || '') }, { key: 'status', label: () => P.tf('status'), render: (s) => UI.badge((lotOf(s.lotId) || {}).status || s.status) },
  ];
  function traceBody(g) {
    const byDealer = P.groupBy(g.shipments, 'dealerAccountId');
    return [
      UI.stats(UI.stat(P.t('tr.produced'), g.batch ? P.fmt.num(g.batch.qty) : '—'), UI.stat(P.t('tr.onHand'), P.fmt.num(P.sum(g.stock, 'qty'))), UI.stat(P.t('tr.shipped'), P.fmt.num(P.sum(g.shipments, 'qty')), null, 'info'), UI.stat(P.t('tr.dealerCount'), g.dealerIds.length, null, g.dealerIds.length ? 'warn' : null)),
      UI.section(null, UI.kv([[P.tf('lotNo'), [g.lot.lotNo, ' ', UI.badge(g.lot.status)]], [P.tf('productId'), pName(g.lot.productId)], [P.tf('batchId'), g.batch ? P.linkTo('productionBatch', g.batch.id, g.batch.batchNo) || g.batch.batchNo : null],
        [P.tf('mfgDate'), P.fmt.date(g.lot.mfgDate)], [P.tf('expiryDate'), P.fmt.date(g.lot.expiryDate)], [P.tf('supplierId'), g.lot.supplierId ? P.labelOf('suppliers', g.lot.supplierId) + (g.lot.supplierLot ? ' — ' + g.lot.supplierLot : '') : null]])),
      UI.section(P.t('tr.backward'), g.batch ? UI.table({ key: 'tr:b', search: false, pageSize: 50, rows: g.backward, cols: [
        { key: 'lotId', label: () => P.tf('lotId'), render: (x) => UI.link(lotNo(x.lotId), '#/portal/traceability/' + x.lotId) }, { key: 'productId', label: () => P.tf('productId'), render: (x) => pName(x.productId) },
        { key: 'supplier', label: () => P.tf('supplierId'), render: (x) => (x.supplierId ? P.linkTo('supplier', x.supplierId) || P.labelOf('suppliers', x.supplierId) : '—') }, { key: 'supplierLot', label: () => P.t('f.supplierLotNo'), render: (x) => x.supplierLot || '—' },
        { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (x) => P.fmt.num(x.qty) }, { key: 'status', label: () => P.tf('status'), render: (x) => UI.badge(x.status) },
      ] }) : UI.note(P.t('tr.rawNoBackward'))),
      g.usedIn.length ? UI.section(P.t('tr.usedIn'), UI.table({ key: 'tr:u', search: false, rows: g.usedIn, cols: [
        { key: 'batchNo', label: () => P.tf('batchNo'), render: (b) => UI.link(b.batchNo, '#/portal/traceability/' + b.lotId) }, { key: 'productId', label: () => P.tf('productId'), render: (b) => pName(b.productId) },
        { key: 'mfgDate', label: () => P.tf('mfgDate'), render: (b) => P.fmt.date(b.mfgDate) }, { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (b) => P.fmt.num(b.qty) }, { key: 'status', label: () => P.tf('status'), render: (b) => UI.badge(b.status) },
      ] })) : null,
      UI.section(P.t('tr.stock'), UI.table({ key: 'tr:s', search: false, rows: g.stock, cols: stockCols() })),
      UI.section(P.t('tr.shipments'), UI.table({ key: 'tr:d', search: false, pageSize: 50, rows: g.shipments, cols: shipmentCols() })),
      UI.section(P.t('tr.dealers'), UI.table({ key: 'tr:dl', search: false, pageSize: 50, rows: g.dealerIds.map((id) => ({ id, qty: P.sum(byDealer[id], 'qty'), n: byDealer[id].length })), cols: [
        { key: 'id', label: () => P.tf('dealerAccountId'), render: (d) => dealerName(d.id) }, { key: 'n', label: () => P.t('tr.delivery'), align: 'right' }, { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (d) => P.fmt.num(d.qty) },
      ] })),
    ];
  }
  function tracePage(params) {
    const st = P.vs('trace', { lotId: 'l_amox_a' });
    if (params && params.id) st.lotId = params.id;
    const g = st.lotId ? genealogy(st.lotId) : null;
    const pick = h('select', { class: 'inp menu', 'aria-label': P.t('tr.pick'), onchange: (e) => { st.lotId = e.target.value; P.go('#/portal/traceability' + (st.lotId ? '/' + st.lotId : '')); P.render(); } }, h('option', { value: '' }, P.t('tr.pick')), lotOptions().map((o) => h('option', { value: o.value, selected: o.value === st.lotId }, o.label)));
    return UI.page({ title: P.t('nav.traceability'), subtitle: P.t('tr.sub'), actions: [pick, g && P.can('recall.create') ? UI.btn(P.t('tr.startRecall'), () => P.createEntity('recall', { sourceLotId: g.lot.id }), 'danger') : null], body: g ? traceBody(g) : UI.section(null, UI.empty(P.t(st.lotId ? 'tr.none' : 'tr.pick'))) });
  }
  P.i18n.add({ 'f.supplierLotNo': ['Số lô nhà cung cấp', 'Supplier lot'] });
  P.page({ path: 'traceability', perm: 'quality.read', render: tracePage, nav: { section: 'quality', order: 12, label: 'nav.traceability' } });
  P.route('portal', 'traceability/:id', tracePage, 'quality.read');

  // ---- recalls ------------------------------------------------------------
  function recallScope(vals) {
    const g = genealogy(vals.sourceLotId);
    if (!g) P.fail('NOT_FOUND');
    const by = P.groupBy(g.shipments, (s) => s.dealerAccountId + '|' + s.lotId);
    return Object.assign(vals, {
      mock: !!vals.mock, productId: g.lot.productId, lotIds: g.lots.map((l) => l.id), batchIds: [...new Set(g.lots.map((l) => (batchOfLot(l) || {}).id).filter(Boolean))], dealerIds: g.dealerIds, affectedStock: g.stock, shipments: g.shipments, scrapped: [], startedAt: P.now(),
      dealers: Object.keys(by).map((key) => ({ id: key, dealerAccountId: by[key][0].dealerAccountId, lotId: by[key][0].lotId, shippedQty: P.sum(by[key], 'qty'), returnedQty: 0, disposedQty: 0, consumedQty: 0, notifiedAt: null })),
    });
  }
  function openRecall(vals) {
    const row = P.insert('recalls', Object.assign(recallScope(vals), { no: P.nextNo('TH'), status: 'OPEN', statusHistory: hist('OPEN') }));
    P.audit('RECALL.CREATE', 'recall', row.id, { sourceLotId: row.sourceLotId, mock: row.mock });
    return row;
  }
  const dealerUsers = (ids) => P.usersInTenant().filter((u) => { const m = P.membership(u.id); return m && ids.includes(m.dealerAccountId); }).map((u) => u.id);
  function approveRecall(r) {
    Object.assign(r, { approvedBy: me(), approvedAt: P.now() });
    if (r.mock) { P.emit('MockRecallApproved', { recallId: r.id }); return; }
    for (const lotId of r.lotIds.filter((id) => (lotOf(id) || {}).status !== 'RECALLED')) P.svc.inv.setLotStatus(lotId, 'RECALLED', r.no);
    for (const id of r.batchIds.filter((x) => P.get('productionBatches', x))) P.setStatus('productionBatches', id, 'RECALLED', 'recall', r.no);
    const params = { no: r.no, product: pName(r.productId), n: r.dealerIds.length, lot: lotNo(r.sourceLotId) }, link = P.href('recall', r.id);
    for (const role of ['QA_APPROVER', 'WAREHOUSE_MANAGER', 'SALES_DIRECTOR', 'TENANT_OWNER']) P.notify({ role, key: 'ntf.recall', params, link });
    P.notify({ to: dealerUsers(r.dealerIds), key: 'ntf.recallDealer', params });
    P.emit('RecallApproved', { recallId: r.id, lotIds: r.lotIds, dealerIds: r.dealerIds });
  }
  function notifyDealer(r, d) {
    const contact = P.find('dealerContacts', (k) => k.dealerAccountId === d.dealerAccountId && k.isPrimary) || {};
    const locale = contact.preferredLocale || 'vi';
    d.channel = r.mock ? null : ['zalo', 'sms', 'email', 'phone'].find((ch) => (contact.consent || []).includes(ch)) || 'phone';
    d.notice = P.t('rc.notice', { contact: contact.fullName || P.labelOf('dealerAccounts', d.dealerAccountId), tenant: P.tenant().name, product: P.L((P.get('products', r.productId) || {}).name, locale), lot: lotNo(d.lotId), qty: d.shippedQty }, locale);
    d.notifiedAt = P.now();
  }
  const accounted = (d) => (d.returnedQty || 0) + (d.disposedQty || 0) + (d.consumedQty || 0);
  const unreconciled = (r) => P.sum(r.dealers || [], (d) => d.shippedQty - accounted(d));
  const stockLeft = (r) => P.sum(r.lotIds || [], (id) => (lotOf(id) || {}).qty || 0);
  function recordDealer(r, i) {
    const d = r.dealers.find((x) => x.id === i.id);
    const delta = (i.returnedQty || 0) - (d.returnedQty || 0);
    if (!r.mock && delta > 0) P.svc.inv.post({ type: 'RETURN_CUSTOMER', sourceType: 'recall', sourceId: r.id, note: r.no, lines: [{ lotId: d.lotId, qty: delta }] });
    Object.assign(d, { returnedQty: i.returnedQty || 0, disposedQty: i.disposedQty || 0, consumedQty: i.consumedQty || 0, note: i.note || null, recordedBy: me(), recordedAt: P.now() });
  }
  function scrapStock(r, i) {
    const lots = r.lotIds.map(lotOf).filter((l) => l && l.qty > 0);
    r.scrapped = (r.scrapped || []).concat(lots.map((l) => ({ lotId: l.id, qty: l.qty })));
    if (lots.length) P.svc.inv.post({ type: 'SCRAP', sourceType: 'recall', sourceId: r.id, note: r.no + ' — ' + i.reason, lines: lots.map((l) => ({ lotId: l.id, qty: -l.qty })) });
  }
  function dealerDialog(r, d) {
    const qty = (name) => ({ name, type: 'number', min: 0, required: true });
    UI.formModal({ title: P.t('rc.record') + ': ' + P.labelOf('dealerAccounts', d.dealerAccountId) + ' — ' + lotNo(d.lotId) + ' (' + P.fmt.num(d.shippedQty) + ')', fields: [qty('returnedQty'), qty('disposedQty'), qty('consumedQty'), { name: 'note', type: 'textarea' }],
      values: { returnedQty: d.returnedQty || 0, disposedQty: d.disposedQty || 0, consumedQty: d.consumedQty || 0, note: d.note }, onSubmit: (v) => P.exec('recall', 'recordDealer', r, Object.assign({ id: d.id }, v)) });
  }
  const targetHours = () => P.setting('mockRecallTargetHours', 4);
  const elapsedMs = (r) => new Date(r.closedAt || P.now()) - new Date(r.startedAt || r.createdAt);
  const elapsedText = (r) => { const min = Math.max(0, Math.round(elapsedMs(r) / 6e4)); return P.t('rc.hours', { h: Math.floor(min / 60), m: min % 60 }); };
  const active = (r) => ['IN_EXECUTION', 'RECONCILING'].includes(r.status);
  function recallDealersTab(r) {
    return UI.section(null, UI.table({ key: 'rcd:' + r.id, search: false, pageSize: 50, rows: r.dealers || [], rowClass: (d) => (active(r) && d.shippedQty - accounted(d) > 0 ? 'row-warn' : ''), cols: [
      { key: 'dealer', label: () => P.tf('dealerAccountId'), render: (d) => dealerName(d.dealerAccountId) }, { key: 'lotId', label: () => P.tf('lotId'), render: (d) => lotNo(d.lotId) },
      { key: 'notifiedAt', label: () => P.t('rc.notified'), render: (d) => (d.notifiedAt ? [P.fmt.datetime(d.notifiedAt), d.channel ? h('div', { class: 'hint' }, d.channel.toUpperCase()) : null] : '—') },
      { key: 'shippedQty', label: () => P.t('rc.shipped'), align: 'right', render: (d) => P.fmt.num(d.shippedQty) }, { key: 'returnedQty', label: () => P.t('rc.returned'), align: 'right', render: (d) => P.fmt.num(d.returnedQty) },
      { key: 'disposedQty', label: () => P.t('rc.disposed'), align: 'right', render: (d) => P.fmt.num(d.disposedQty) }, { key: 'consumedQty', label: () => P.t('rc.consumed'), align: 'right', render: (d) => P.fmt.num(d.consumedQty) },
      { key: 'open', label: () => P.t('rc.open'), align: 'right', render: (d) => { const n = d.shippedQty - accounted(d); return n ? UI.badge('PENDING', P.fmt.num(n), 'warn') : UI.badge('OK', '0', 'good'); } },
      { key: 'shopFarmers', label: () => P.t('rc.shopFarmers'), align: 'right', render: (d) => { const p = P.svc.retail && P.svc.retail.recallProgress(r, d.dealerAccountId); return p ? p.contacted + ' / ' + p.affected : '—'; } },
      { key: 'x', label: '', render: (d) => (active(r) && P.can('recall.execute') ? UI.btn(P.t('rc.record'), () => dealerDialog(r, d), 'ghost') : '') },
    ] }));
  }
  function reconciliationTab(r) {
    const shipped = P.sum(r.dealers || [], 'shippedQty'), back = P.sum(r.dealers || [], (d) => (d.returnedQty || 0) + (d.disposedQty || 0));
    const within = elapsedMs(r) <= targetHours() * 36e5;
    return [
      UI.stats(UI.stat(P.t('rc.shipped'), P.fmt.num(shipped)), UI.stat(P.t('rc.returned'), P.fmt.num(P.sum(r.dealers || [], 'returnedQty')), null, 'good'), UI.stat(P.t('rc.disposed'), P.fmt.num(P.sum(r.dealers || [], 'disposedQty'))), UI.stat(P.t('rc.consumed'), P.fmt.num(P.sum(r.dealers || [], 'consumedQty'))),
        UI.stat(P.t('rc.open'), P.fmt.num(unreconciled(r)), null, unreconciled(r) ? 'bad' : 'good'), UI.stat(P.t('rc.recovery'), shipped ? P.fmt.pct(back / shipped, 1) : '—', null, 'info')),
      UI.section(null, UI.kv([[P.t('rc.onHand'), P.fmt.num(stockLeft(r))], [P.t('rc.scrapped'), P.fmt.num(P.sum(r.scrapped || [], 'qty'))], [P.t('rc.elapsed'), elapsedText(r)],
        r.mock ? [P.t('rc.target'), [P.t('rc.targetHours', { n: targetHours() }), ' ', UI.badge(within ? 'OK' : 'OVERDUE', P.t(within ? 'rc.withinTarget' : 'rc.overTarget'), within ? 'good' : 'bad')]] : null])),
    ];
  }
  P.entity({
    key: 'recall', collection: 'recalls', path: 'recalls', nav: { section: 'quality', order: 13 }, subtitle: 'rc.sub', edit: false, number: { field: 'no', prefix: 'TH' },
    perm: { read: 'recall.read', create: 'recall.create' },
    title: (r) => r.no + ' — ' + (r.title || ''), sub: (r) => pName(r.productId), statusField: 'status', initial: 'OPEN', states: ['OPEN', 'APPROVED', 'IN_EXECUTION', 'RECONCILING', 'CLOSED'],
    columns: ['no', 'title', 'sourceLotId', 'classification', 'mock', 'dealerCount', 'createdBy', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'title', required: true }, lotField('sourceLotId', { required: true }), { name: 'productId', type: 'ref', collection: 'products', auto: true },
      { name: 'classification', type: 'select', options: ['CLASS_I', 'CLASS_II', 'CLASS_III'], required: true, default: 'CLASS_II', badge: true }, { name: 'reason', type: 'textarea', required: true },
      { name: 'mock', type: 'bool', checkLabel: P.t('rc.mock'), wide: true }, { name: 'dealerCount', auto: true, render: (r) => String((r.dealerIds || []).length) },
      { name: 'createdBy', type: 'user', auto: true }, { name: 'approvedBy', type: 'user', auto: true }, { name: 'approvedAt', type: 'datetime', auto: true }, { name: 'closedAt', type: 'datetime', auto: true }, { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (vals) => { recallScope(vals); },
    banner: (r) => [r.mock ? UI.note(P.t('rc.mockBanner', { target: targetHours(), elapsed: elapsedText(r) }), 'warn') : null, !r.mock && !['OPEN', 'CANCELLED'].includes(r.status) ? UI.note(P.t('rc.blocked'), 'bad') : null],
    overview: (r) => [
      UI.section(P.t('rc.affectedLots'), UI.table({ key: 'rcl:' + r.id, search: false, pageSize: 50, rows: (r.lotIds || []).map((id) => lotOf(id)).filter(Boolean).map((l) => ({ id: l.id, lotId: l.id, warehouseId: l.warehouseId, qty: l.qty, uom: l.uom })), cols: stockCols() })),
      UI.section(P.t('tr.dealers'), UI.kv([[P.tf('dealerCount'), (r.dealerIds || []).length], [P.tf('dealerAccountId'), (r.dealerIds || []).map((id) => P.labelOf('dealerAccounts', id)).join(', ')], [P.t('rc.shipped'), P.fmt.num(P.sum(r.dealers || [], 'shippedQty'))]])),
    ],
    commands: [
      { name: 'approve', from: ['OPEN'], to: 'APPROVED', perm: 'recall.approve', esign: 'approved', primary: true, danger: true, confirm: true, run: approveRecall },
      { name: 'startExecution', from: ['APPROVED'], to: 'IN_EXECUTION', perm: 'recall.execute', primary: true, confirm: true, run: (r) => { r.dealers.forEach((d) => notifyDealer(r, d)); } },
      { name: 'recordDealer', from: ['IN_EXECUTION', 'RECONCILING'], perm: 'recall.execute', show: () => false,
        guard: (r, i) => { const d = (r.dealers || []).find((x) => x.id === i.id); if (!d) P.fail('NOT_FOUND'); if ((i.returnedQty || 0) + (i.disposedQty || 0) + (i.consumedQty || 0) > d.shippedQty) P.fail('RECALL_QTY_EXCEEDS', { shipped: P.fmt.num(d.shippedQty) }); if ((i.returnedQty || 0) < (d.returnedQty || 0)) P.fail('RECALL_RETURN_DECREASE'); }, run: recordDealer },
      { name: 'scrapStock', from: ['IN_EXECUTION', 'RECONCILING'], perm: 'recall.execute', reason: true, danger: true, show: (r) => !r.mock && stockLeft(r) > 0, guard: (r) => { if (r.mock) P.fail('MOCK_ONLY_REAL'); }, run: scrapStock },
      { name: 'reconcile', from: ['IN_EXECUTION'], to: 'RECONCILING', perm: 'recall.execute', primary: true },
      { name: 'close', from: ['RECONCILING'], to: 'CLOSED', perm: 'recall.close', esign: 'approved', primary: true,
        guard: (r) => { if (unreconciled(r) > 0) P.fail('RECALL_UNRECONCILED', { qty: P.fmt.num(unreconciled(r)) }); if (!r.mock && stockLeft(r) > 0) P.fail('RECALL_STOCK_REMAINING', { qty: P.fmt.num(stockLeft(r)) }); }, run: (r) => { r.closedAt = P.now(); r.closedBy = me(); } },
      { name: 'cancel', from: ['OPEN'], to: 'CANCELLED', perm: 'recall.approve', reason: true, danger: true },
    ],
    tabs: [
      { key: 'affected', render: (r) => [UI.section(P.t('rc.affectedStock'), UI.table({ key: 'rcs:' + r.id, search: false, rows: r.affectedStock || [], cols: stockCols() })), UI.section(P.t('rc.shipments'), UI.table({ key: 'rcsh:' + r.id, search: false, pageSize: 50, rows: r.shipments || [], cols: shipmentCols() }))] },
      { key: 'recallDealers', count: (r) => (r.dealers || []).filter((d) => d.shippedQty - accounted(d) > 0).length, render: recallDealersTab },
      { key: 'reconciliation', render: reconciliationTab },
    ],
  });
  P.svc.qms = { raiseDeviation, openInspection, openRecall, specFor, openCapa, releaseStates };

  // ---- sample data --------------------------------------------------------
  const D = P.days;
  const at = (days) => new Date(Date.now() - days * 864e5).toISOString();
  const T = (code, vi, en, method, min, max, unit) => ({ code, name: L(vi, en), method, type: 'NUMERIC', min, max, unit });
  const TP = (code, vi, en, method) => ({ code, name: L(vi, en), method, type: 'PASS_FAIL' });
  const SPECS = [
    { id: 'spec_amox_fg', code: 'TC-TP-AMOX50', name: L('Amoxi-K 50% bột hòa tan', 'Amoxi-K 50% soluble powder'), productId: 'p_amox', samplingPlanId: 'sp_fg', tests: [
      TP('APP', 'Cảm quan: bột trắng ngà, tơi, không vón', 'Appearance: off-white free-flowing powder', 'Cảm quan'), T('ASSAY', 'Định lượng Amoxicillin (so với nhãn)', 'Amoxicillin assay (of label claim)', 'HPLC', 95, 105, '%'),
      T('MOIST', 'Độ ẩm', 'Moisture', 'Karl Fischer', null, 5, '%'), T('PH', 'pH dung dịch 1%', 'pH of 1% solution', 'Máy đo pH', 4, 6.5, ''), T('NETW', 'Khối lượng tịnh', 'Net weight', 'Cân', 995, 1010, 'g')] },
    { id: 'spec_amox_api', code: 'TC-NL-AMOX', name: L('Amoxicillin trihydrate', 'Amoxicillin trihydrate'), productId: 'm_amox', samplingPlanId: 'sp_rm', tests: [
      TP('ID', 'Định tính (IR)', 'Identification (IR)', 'Phổ hồng ngoại'), T('ASSAY', 'Định lượng (chất khan)', 'Assay (anhydrous basis)', 'HPLC', 95, 102, '%'), T('WATER', 'Hàm lượng nước', 'Water content', 'Karl Fischer', 11.5, 14.5, '%'), T('PH', 'pH', 'pH', 'Máy đo pH', 3.5, 6, '')] },
    { id: 'spec_api', code: 'TC-NL-API', name: L('Hoạt chất (tiêu chuẩn chung)', 'Active ingredients (general)'), materialClass: 'API', samplingPlanId: 'sp_rm', tests: [TP('ID', 'Định tính', 'Identification', 'Phổ hồng ngoại'), T('ASSAY', 'Định lượng', 'Assay', 'HPLC', 98, 102, '%')] },
    { id: 'spec_excipient', code: 'TC-NL-TADUOC', name: L('Tá dược (tiêu chuẩn chung)', 'Excipients (general)'), materialClass: 'EXCIPIENT', samplingPlanId: 'sp_rm', tests: [
      TP('ID', 'Định tính', 'Identification', 'Phản ứng hóa học'), T('LOD', 'Mất khối lượng do làm khô', 'Loss on drying', 'Sấy 105 °C', null, 5.5, '%'), T('MICRO', 'Tổng số vi sinh vật hiếu khí', 'Total aerobic microbial count', 'Đếm đĩa', null, 100, 'CFU/g')] },
    { id: 'spec_pack', code: 'TC-BB', name: L('Bao bì cấp 1 (tiêu chuẩn chung)', 'Primary packaging (general)'), materialClass: 'PACKAGING', samplingPlanId: 'sp_rm', tests: [TP('APP', 'Cảm quan và nội dung in', 'Appearance and print', 'Cảm quan'), TP('DIM', 'Kích thước theo bản vẽ', 'Dimensions per drawing', 'Thước kẹp')] },
  ];
  P.store.seed('qualitySpecifications', () => SPECS.map((s) => Object.assign({ version: 1, status: 'APPROVED', effectiveDate: D(-400), approvedBy: 'u_qa', createdBy: 'u_qc', statusHistory: [] }, s)));
  P.store.seed('samplingPlans', [
    { id: 'sp_rm', code: 'LM-NL', name: L('Nguyên liệu và bao bì', 'Materials and packaging'), rule: L('Lấy mẫu √n + 1 thùng', 'Sample √n + 1 containers'), sampleQty: 0.5, retainedQty: 0, retainMonths: 12 },
    { id: 'sp_fg', code: 'LM-TP', name: L('Thành phẩm', 'Finished product'), rule: L('Đầu, giữa và cuối mẻ đóng gói', 'Start, middle and end of the packaging run'), sampleQty: 6, retainedQty: 2, retainMonths: 12 },
  ]);
  const filled = (specId, values) => SPECS.find((s) => s.id === specId).tests.map((t) => { const v = values ? values[t.code] : null; const r = Object.assign({}, t, { value: typeof v === 'number' ? v : null, conform: typeof v === 'string' ? v : null }); r.pass = values ? verdict(r) : null; return r; });
  const QI = (id, no, type, lotId, productId, specId, status, values, extra) => Object.assign({ id, no, type, lotId, batchId: null, productId, status, specificationId: specId, specVersion: 1, results: filled(specId, values), analystId: values ? 'u_qc' : null, statusHistory: [] }, extra || {});
  P.store.seed('qualityInspections', () => [
    QI('qi1', 'KN-2611-0031', 'INCOMING', 'lm_amox_b', 'm_amox', 'spec_amox_api', 'PENDING', null),
    QI('qi2', 'KN-2611-0029', 'FINISHED', 'l_amox_b', 'p_amox', 'spec_amox_fg', 'PENDING', null, { batchId: 'b2' }),
    QI('qi3', 'KN-2609-0014', 'FINISHED', 'l_amox_a', 'p_amox', 'spec_amox_fg', 'PASSED', { APP: 'PASS', ASSAY: 100.8, MOIST: 3.1, PH: 5.2, NETW: 1002 }, { batchId: 'b1', sampledAt: at(58), sampleQty: 6, completedAt: at(54) }),
    QI('qi4', 'KN-2610-0022', 'INCOMING', 'lm_lact_r', 'm_lact', 'spec_excipient', 'FAILED', { ID: 'PASS', LOD: 6.4, MICRO: 40 }, { oosId: 'oos1', sampledAt: at(18), sampleQty: 0.5, completedAt: at(16) }),
    QI('qi5', 'KN-2608-0009', 'INCOMING', 'lm_amox_a', 'm_amox', 'spec_amox_api', 'PASSED', { ID: 'PASS', ASSAY: 99.1, WATER: 12.8, PH: 4.6 }, { sampledAt: at(98), sampleQty: 0.5, completedAt: at(96), dispositionBy: 'u_qa' }),
  ]);
  P.store.seed('oosInvestigations', () => [{ id: 'oos1', no: 'OOS-2610-0003', inspectionId: 'qi4', lotId: 'lm_lact_r', batchId: null, productId: 'm_lact', status: 'CLOSED', conclusion: 'CONFIRMED_OOS', rootCause: 'Bao bì nhà cung cấp bị rách trong vận chuyển, nguyên liệu hút ẩm.', ownerUserId: 'u_qa', closedBy: 'u_qa', closedAt: at(14), failedTests: [{ name: L('Mất khối lượng do làm khô', 'Loss on drying'), value: 6.4, limits: '… – 5,5 %' }], statusHistory: [] }]);
  const DV = (id, no, vi, en, severity, category, status, extra) => Object.assign({ id, no, title: L(vi, en), severity, category, status, reportedBy: 'u_op', dueDate: D(20), statusHistory: [] }, extra || {});
  P.store.seed('deviations', () => [
    DV('dv1', 'SL-2609-0006', 'Nhiệt độ phòng pha chế vượt 25 °C trong 20 phút', 'Compounding room above 25 °C for 20 minutes', 'MINOR', 'PROCESS', 'CLOSED', { batchId: 'b1', productId: 'p_amox', ownerUserId: 'u_qa', investigation: 'Rà soát dữ liệu ghi nhiệt và độ ẩm, sản phẩm không bị ảnh hưởng.', rootCause: 'Cửa chốt gió bị kẹt mở khi chuyển nguyên liệu.', closedBy: 'u_qa', closedAt: at(53), dueDate: D(-30) }),
    DV('dv2', 'SL-2611-0002', 'Cảm biến đếm gói lệch 1–2 gói mỗi thùng trong ca đóng gói', 'Pouch counter off by 1–2 units per carton during packaging', 'MAJOR', 'EQUIPMENT_ISSUE', 'INVESTIGATING', { batchId: 'b2', lotId: 'l_amox_b', productId: 'p_amox', reportedBy: 'u_op2', ownerUserId: 'u_qa', description: 'Đã kiểm đếm lại 100% số thùng của lô.' }),
  ]);
  P.store.seed('capas', () => [
    { id: 'cp1', no: 'CAPA-2611-0002', title: L('Thay cảm biến đếm và bổ sung kiểm tra đầu ca', 'Replace the counting sensor and add a start-of-shift check'), type: 'CORRECTIVE_ACTION', deviationId: 'dv2', ownerUserId: 'u_mt', dueDate: D(12), status: 'IN_PROGRESS', statusHistory: [] },
    { id: 'cp2', no: 'CAPA-2609-0004', title: L('Lắp khóa liên động cho chốt gió phòng pha chế', 'Fit an interlock on the compounding-room airlock'), type: 'PREVENTIVE_ACTION', deviationId: 'dv1', ownerUserId: 'u_mt', dueDate: D(-20), status: 'IMPLEMENTED', actionTaken: 'Đã lắp khóa liên động và huấn luyện lại công nhân.', effectivenessCheckDate: D(5), statusHistory: [] },
  ]);
  P.store.seed('changeControls', () => [
    { id: 'cc1', no: 'TD-2611-0001', title: L('Bổ sung nhà cung cấp Amoxicillin thứ hai', 'Add a second amoxicillin supplier'), targetType: 'SUPPLIER', targetId: 's5', description: 'Đánh giá Indo Pharma Chem làm nguồn dự phòng.', justification: 'Giảm rủi ro phụ thuộc một nguồn cung.', riskLevel: 'HIGH', status: 'IN_REVIEW', createdBy: 'u_proc', statusHistory: [] },
    { id: 'cc2', no: 'TD-2610-0003', title: L('Siết giới hạn mất khối lượng do làm khô của tá dược', 'Tighten the loss-on-drying limit for excipients'), targetType: 'SPECIFICATION', targetId: 'spec_excipient', description: 'Giảm giới hạn từ 5,5% xuống 5,0%.', justification: 'Kết quả điều tra OOS-2610-0003.', riskLevel: 'MEDIUM', status: 'APPROVED', createdBy: 'u_qc', approvedBy: 'u_qa',
      assessment: { qualityImpact: 'Cải thiện độ ổn định của bột hòa tan.', regulatoryImpact: 'Không ảnh hưởng hồ sơ đăng ký.', validationRequired: false, assessmentNote: null, by: 'u_qa', at: at(9) }, statusHistory: [] },
  ]);
  P.store.seed('retainedSamples', () => [{ id: 'rs1', batchId: 'b1', lotId: 'l_amox_a', productId: 'p_amox', qty: 2, uom: 'GOI', location: 'Phòng lưu mẫu, kệ A-011', storedAt: D(-58), retainUntil: D(1025), status: 'STORED', statusHistory: [] }]);
  const pulls = (type, start, done) => MONTHS[type].map((month, i) => Object.assign({ month, dueDate: addMonths(D(start), month), status: i < done ? 'DONE' : 'SCHEDULED' }, i < done ? { result: 'PASS', pulledBy: 'u_qc', pulledAt: at(-start) } : {}));
  P.store.seed('stabilityStudies', () => [
    { id: 'stb1', no: 'OD-2609-0002', batchId: 'b1', productId: 'p_amox', studyType: 'LONG_TERM', startDate: D(-58), status: 'ACTIVE', pulls: pulls('LONG_TERM', -58, 1), statusHistory: [] },
    { id: 'stb2', no: 'OD-2609-0003', batchId: 'b1', productId: 'p_amox', studyType: 'ACCELERATED', startDate: D(-96), status: 'ACTIVE', pulls: pulls('ACCELERATED', -96, 1), statusHistory: [] },
  ]);
  P.store.seed('recalls', () => [{ id: 'rc1', no: 'TH-2610-0001', title: 'Diễn tập thu hồi quý IV', reason: 'Diễn tập định kỳ theo quy trình QA-SOP-017.', classification: 'CLASS_III', mock: true, sourceLotId: 'l_amox_a', productId: 'p_amox', lotIds: ['l_amox_a'], batchIds: ['b1'], dealerIds: ['d1', 'd2', 'd7'], status: 'CLOSED', createdBy: 'u_qa', approvedBy: 'u_owner',
    startedAt: at(30), approvedAt: at(29.99), closedAt: at(29.88), scrapped: [], affectedStock: [{ id: 'l_amox_a', lotId: 'l_amox_a', warehouseId: 'wh_fg', qty: 1400, uom: 'GOI', status: 'RELEASED' }],
    shipments: [['dl1', 'GH-2609-0033', 'd1', 300, -46], ['dl2', 'GH-2610-0005', 'd7', 200, -38], ['dl3', 'GH-2610-0021', 'd2', 100, -20]].map(([deliveryId, no, dealerAccountId, qty, day]) => ({ id: deliveryId + ':l_amox_a', deliveryId, no, dealerAccountId, lotId: 'l_amox_a', qty, date: D(day), status: 'DELIVERED' })),
    dealers: [['d1', 300], ['d7', 200], ['d2', 100]].map(([dealerAccountId, shippedQty]) => ({ id: dealerAccountId + '|l_amox_a', dealerAccountId, lotId: 'l_amox_a', shippedQty, returnedQty: 0, disposedQty: 0, consumedQty: shippedQty, notifiedAt: at(29.95), note: 'Xác nhận qua điện thoại (diễn tập)' })), statusHistory: [] }]);
})(window.P);
