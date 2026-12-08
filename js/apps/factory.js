(function (P) {
  const UI = P.ui, h = P.h, svc = P.svc;
  const L = (vi, en) => ({ vi, en });
  P.i18n.add({
    'fx.tab.scan': ['Quét mã', 'Scan'], 'fx.tab.receive': ['Nhập kho', 'Receive'], 'fx.tab.transfer': ['Chuyển kho', 'Transfer'], 'fx.tab.pick': ['Soạn và giao', 'Pick and ship'],
    'fx.tab.count': ['Kiểm kê', 'Count'], 'fx.tab.production': ['Sản xuất', 'Production'], 'fx.tab.qc': ['Kiểm nghiệm', 'QC'], 'fx.tab.equipment': ['Thiết bị', 'Equipment'],
    'fx.offline': ['Đang ngoại tuyến. Vẫn quét mã và tra cứu được, nhưng mọi thao tác ghi hồ sơ GMP (chữ ký, xuất xưởng, nhập xuất kho) bị chặn vì hồ sơ phải được ghi đúng thời điểm thực hiện. Ứng dụng này không có hàng chờ đồng bộ.', 'You are offline. Scanning and look-ups still work, but GMP-critical records (signatures, releases, stock postings) are blocked because they must be recorded at the time of the action. This app keeps no deferred queue.'],
    'err.OFFLINE_GMP_BLOCKED': ['Đang ngoại tuyến nên không ghi được hồ sơ GMP. Chữ ký và nghiệp vụ kho phải được ghi đúng thời điểm thực hiện. Hãy kết nối lại rồi thao tác.', 'Offline: GMP records cannot be written. Signatures and stock postings must be contemporaneous. Reconnect and try again.'],
    'fx.scan.title': ['Quét mã vạch hoặc mã QR', 'Scan a barcode or QR code'],
    'fx.scan.sub': ['Quét số lô, mã kho, số đơn mua hàng, số lệnh sản xuất, số phiếu giao hoặc mã thiết bị. Ứng dụng tự mở đúng công việc.', 'Scan a lot number, warehouse code, purchase order, production order, delivery or equipment code. The app opens the right task.'],
    'fx.scan.placeholder': ['Quét hoặc nhập mã', 'Scan or type a code'], 'fx.scan.go': ['Quét', 'Scan'], 'fx.scan.samples': ['Mã mẫu, chạm để quét', 'Sample codes, tap to scan'], 'fx.scan.unknownDemo': ['mã lạ', 'unknown code'],
    'err.SCAN_EMPTY': ['Chưa có mã nào được quét', 'No code was scanned'],
    'err.SCAN_UNKNOWN': ['Không nhận ra mã "{code}". Kiểm tra lại nhãn, hoặc nhập số lô, mã kho, số chứng từ hay mã thiết bị.', 'Code "{code}" is not recognised. Check the label, or enter a lot number, warehouse code, document number or equipment code.'],
    'err.SCAN_NO_TASK': ['Mã này là {what}, nhưng bạn không có quyền thực hiện công việc tương ứng', 'This code is a {what}, but you are not allowed to work on it'],
    'fx.kind.lot': ['lô hàng', 'lot'], 'fx.kind.location': ['kho', 'warehouse'], 'fx.kind.purchaseOrder': ['đơn mua hàng', 'purchase order'], 'fx.kind.productionOrder': ['lệnh sản xuất', 'production order'],
    'fx.kind.equipment': ['thiết bị', 'equipment'], 'fx.kind.delivery': ['phiếu giao hàng', 'delivery'], 'fx.kind.stockCount': ['phiếu kiểm kê', 'count sheet'], 'fx.kind.inspection': ['phiếu kiểm nghiệm', 'inspection'],
    'fx.task.title': ['Việc cần làm', 'My tasks'], 'fx.task.receive': ['Đơn mua chờ nhập kho', 'Purchase orders to receive'], 'fx.task.transfer': ['Phiếu chuyển kho đang trên đường', 'Transfers in transit'],
    'fx.task.pick': ['Phiếu giao cần soạn', 'Deliveries to pick'], 'fx.task.count': ['Phiếu kiểm kê đang mở', 'Open count sheets'], 'fx.task.production': ['Lệnh sản xuất của tôi', 'My production orders'],
    'fx.task.qc': ['Phiếu kiểm nghiệm chờ xử lý', 'Pending inspections'], 'fx.task.equipment': ['Thiết bị không được dùng', 'Blocked equipment'],
    'fx.verify.banner': ['{name} đã thực hiện bước {step} của lệnh {no} và chờ bạn ký kiểm tra với tư cách người thứ hai.', '{name} performed step {step} of order {no} and is waiting for you to verify it as the second person.'],
    'fx.verify.open': ['Mở bước cần ký kiểm tra', 'Open the step to verify'],
    'fx.lot.title': ['Lô {lot}', 'Lot {lot}'], 'fx.lot.allowed': ['Được làm gì với lô này', 'What may be done with this lot'],
    'fx.lot.rule.RELEASED': ['Được phép cấp phát cho sản xuất, soạn hàng giao và chuyển kho.', 'May be dispensed to production, picked for delivery and transferred.'],
    'fx.lot.rule.QUARANTINE': ['Đang biệt trữ chờ kiểm nghiệm. Không được cấp phát, soạn hàng hay chuyển kho. Chỉ được lấy mẫu.', 'In quarantine awaiting QC. It must not be dispensed, picked or transferred. Sampling only.'],
    'fx.lot.rule.REJECTED': ['Không đạt chất lượng. Không được sử dụng. Để riêng trong khu hàng loại chờ hủy hoặc trả nhà cung cấp.', 'Rejected. It must not be used. Keep it in the reject area until it is destroyed or returned to the supplier.'],
    'fx.lot.rule.BLOCKED': ['Đang bị phong tỏa. Không được sử dụng cho đến khi QA gỡ phong tỏa.', 'Blocked. It must not be used until QA lifts the block.'],
    'fx.lot.rule.EXPIRED': ['Đã hết hạn dùng. Không được sử dụng. Chuyển sang khu hàng loại chờ hủy.', 'Expired. It must not be used. Move it to the reject area for destruction.'],
    'fx.lot.rule.RECALLED': ['Thuộc diện thu hồi. Không được xuất kho. Giữ nguyên chờ chỉ đạo của QA.', 'Under recall. It must not leave the warehouse. Hold it for QA instructions.'],
    'fx.lot.daysLeft': ['còn {n} ngày', '{n} days left'], 'fx.lot.daysOver': ['quá hạn {n} ngày', '{n} days past expiry'], 'fx.lot.onHand': ['Tồn kho', 'On hand'], 'fx.lot.reserved': ['Đã giữ chỗ', 'Reserved'], 'fx.lot.available': ['Khả dụng', 'Available'],
    'fx.lot.transfer': ['Chuyển kho lô này', 'Transfer this lot'], 'fx.lot.inspection': ['Mở phiếu kiểm nghiệm {no}', 'Open inspection {no}'], 'fx.lot.others': ['Cùng số lô tại kho khác', 'Same lot number in other warehouses'],
    'fx.loc.title': ['Kho {name}', 'Warehouse {name}'], 'fx.loc.lots': ['Các lô đang có trong kho', 'Lots in this warehouse'], 'fx.loc.empty': ['Kho này chưa có lô nào còn tồn', 'No lots with stock in this warehouse'],
    'fx.rcv.sub': ['Chọn đơn mua hàng đã phát hành, hoặc quét số đơn trên phiếu giao của nhà cung cấp. Mọi lô nhập kho đều vào trạng thái biệt trữ.', 'Pick an issued purchase order, or scan the order number on the supplier delivery note. Every received lot starts in quarantine.'],
    'fx.rcv.none': ['Không có đơn mua hàng nào chờ nhập kho', 'No purchase orders are waiting to be received'], 'fx.rcv.lines': ['{n} dòng hàng còn phải nhận', '{n} lines outstanding'],
    'fx.rcv.outstanding': ['Còn phải nhận {qty}', '{qty} outstanding'], 'fx.rcv.received': ['Số lượng thực nhận', 'Quantity received'],
    'fx.rcv.scanLabel': ['Quét nhãn nhà cung cấp (mô phỏng)', 'Scan the supplier label (simulated)'], 'fx.rcv.scanHint': ['Đọc số lô, ngày sản xuất và hạn dùng từ mã vạch trên thùng hàng.', 'Reads the lot number, manufacturing date and expiry date from the barcode on the container.'],
    'fx.rcv.post': ['Nhập kho vào biệt trữ', 'Receive into quarantine'], 'fx.rcv.closed': ['Đơn này đang ở trạng thái {status} nên không nhận hàng được.', 'This order is {status}, so goods cannot be received against it.'],
    'fx.rcv.done': ['Đã nhập kho theo phiếu {no}. Các lô đang biệt trữ.', 'Received on {no}. The lots are in quarantine.'], 'fx.rcv.labels': ['Nhãn tình trạng cần in và dán lên từng thùng', 'Status labels to print and attach to each container'],
    'fx.rcv.print': ['In {n} nhãn', 'Print {n} labels'], 'fx.rcv.printed': ['Đã gửi {n} nhãn tới máy in nhãn (mô phỏng)', '{n} labels sent to the label printer (simulated)'],
    'fx.rcv.qc': ['Đã báo cho phòng kiểm nghiệm. Phiếu kiểm nghiệm đầu vào: {list}.', 'QC has been notified. Incoming inspections: {list}.'], 'fx.rcv.qcPlain': ['Đã báo cho phòng kiểm nghiệm lấy mẫu các lô vừa nhập.', 'QC has been notified to sample the received lots.'],
    'fx.rcv.more': ['Nhận hàng đơn khác', 'Receive another order'], 'fx.label.caption': ['Nhãn tình trạng', 'Status label'],
    'err.SUPPLIER_LOT_REQUIRED': ['Chưa có số lô nhà cung cấp cho {product}', 'The supplier lot is missing for {product}'],
    'fx.trf.sub': ['Quét lô cần chuyển, chọn kho đến rồi xuất kho. Kho đến xác nhận khi lô tới nơi. Sản phẩm chuỗi lạnh chỉ được chuyển vào kho lạnh.', 'Scan the lot, choose the destination and dispatch. The destination confirms receipt on arrival. Cold-chain products can only go into the cold store.'],
    'fx.trf.step1': ['1. Quét lô cần chuyển', '1. Scan the lot to move'], 'fx.trf.step2': ['2. Chọn kho đến', '2. Choose the destination'], 'fx.trf.step3': ['3. Số lượng và xuất kho', '3. Quantity and dispatch'],
    'fx.trf.coldOnly': ['không phải kho lạnh', 'not a cold store'], 'fx.trf.cold': ['Sản phẩm chuỗi lạnh: chỉ được chuyển vào kho lạnh 2–8 °C.', 'Cold-chain product: it can only be moved into the 2–8 °C cold store.'],
    'fx.trf.dispatch': ['Xuất kho chuyển đi', 'Dispatch transfer'], 'fx.trf.clear': ['Quét lô khác', 'Scan another lot'], 'fx.trf.inTransit': ['Đang trên đường, chờ kho đến nhận', 'In transit, waiting for receipt'],
    'fx.trf.receive': ['Xác nhận đã nhận tại kho đến', 'Confirm receipt at destination'], 'fx.trf.draft': ['Phiếu nháp chờ xuất kho', 'Drafts waiting for dispatch'], 'fx.trf.noneTransit': ['Không có phiếu chuyển kho nào đang trên đường', 'No transfers are in transit'],
    'fx.trf.available': ['Khả dụng {qty}', '{qty} available'], 'fx.trf.qty': ['Số lượng chuyển', 'Quantity to move'], 'fx.trf.lotCount': ['{n} lô', '{n} lots'],
    'fx.pick.sub': ['Soạn đúng các lô đã giữ, hạn dùng gần nhất trước. Quét từng lô để xác nhận. Lô sai hoặc lô chưa xuất xưởng sẽ bị từ chối.', 'Pick exactly the reserved lots, earliest expiry first. Scan each lot to confirm. A wrong lot or a lot that is not released is refused.'],
    'fx.pick.none': ['Không có phiếu giao nào đang soạn', 'No deliveries are being picked'], 'fx.pick.picking': ['Đang soạn hàng', 'Being picked'], 'fx.pick.planned': ['Chờ bắt đầu soạn hàng', 'Waiting for picking to start'],
    'fx.pick.start': ['Bắt đầu soạn hàng', 'Start picking'], 'fx.pick.progress': ['Đã quét {done}/{total} lô', '{done} of {total} lots scanned'], 'fx.pick.list': ['Phiếu soạn hàng theo hạn dùng', 'Pick list by expiry'],
    'fx.pick.scan': ['Quét nhãn lô vừa lấy', 'Scan the lot you picked'], 'fx.pick.confirmed': ['Đã xác nhận', 'Confirmed'], 'fx.pick.waiting': ['Chờ quét', 'To scan'], 'fx.pick.wrongDemo': ['lô sai', 'wrong lot'],
    'fx.pick.dispatch': ['Xuất kho giao hàng', 'Dispatch'], 'fx.pick.dispatchTitle': ['Xuất kho', 'Dispatch'], 'fx.pick.allDone': ['Đã quét đủ các lô. Có thể xuất kho.', 'Every lot is confirmed. The delivery can be dispatched.'],
    'fx.pick.cold': ['Hàng chuỗi lạnh: bắt buộc ghi nhiệt độ khi xuất kho. Khoảng cho phép {lo}–{hi} °C.', 'Cold-chain goods: a temperature reading is required at dispatch. Allowed range {lo}–{hi} °C.'],
    'fx.pick.onRoad': ['Chuyến hàng lạnh đang trên đường', 'Cold-chain deliveries on the road'], 'fx.pick.logTemp': ['Ghi nhiệt độ', 'Log temperature'], 'fx.pick.lastTemp': ['Lần đo gần nhất {temp} °C', 'Last reading {temp} °C'],
    'fx.pick.status': ['Phiếu giao đang ở trạng thái {status}.', 'This delivery is {status}.'], 'fx.pick.temperature': ['Nhiệt độ (°C)', 'Temperature (°C)'], 'fx.pick.vehicle': ['Biển số xe', 'Vehicle number'], 'fx.pick.driver': ['Tài xế', 'Driver'],
    'err.PICK_WRONG_LOT': ['Lô {scanned} không thuộc phiếu soạn hàng này. Lô cần lấy: {expected}', 'Lot {scanned} is not on this pick list. Expected: {expected}'],
    'err.PICK_ALREADY_CONFIRMED': ['Lô {lot} đã được quét xác nhận rồi', 'Lot {lot} is already confirmed'], 'err.PICK_INCOMPLETE': ['Còn {n} lô chưa quét xác nhận', '{n} lots are not confirmed by scan yet'],
    'err.DELIVERY_NOT_PICKING': ['Phiếu giao đang ở trạng thái {status} nên không soạn hàng được', 'The delivery is {status}, so it cannot be picked'],
    'fx.cnt.sub': ['Đếm thực tế từng lô trong kho và nhập số đếm. Chênh lệch được gửi phê duyệt trước khi điều chỉnh tồn kho.', 'Count every lot in the warehouse and enter the quantities. Variances go for approval before stock is adjusted.'],
    'fx.cnt.open': ['Phiếu kiểm kê đang xử lý', 'Count sheets in progress'], 'fx.cnt.none': ['Không có phiếu kiểm kê nào đang mở', 'No count sheets are open'], 'fx.cnt.new': ['Lập phiếu kiểm kê cho kho', 'Start a count for a warehouse'],
    'fx.cnt.lines': ['{n} lô, đã đếm {done}', '{n} lots, {done} counted'], 'fx.cnt.system': ['Số hệ thống {qty}', 'System {qty}'], 'fx.cnt.counted': ['Số đếm thực tế', 'Counted quantity'],
    'fx.cnt.save': ['Lưu số đếm', 'Save counts'], 'fx.cnt.submit': ['Hoàn tất đếm', 'Submit count'], 'fx.cnt.match': ['Khớp', 'Matches'], 'fx.cnt.variance': ['Chênh lệch {qty}', 'Variance {qty}'],
    'fx.cnt.propose': ['Gửi chênh lệch đi phê duyệt', 'Submit variance for approval'], 'fx.cnt.close': ['Đóng phiếu kiểm kê', 'Close count'],
    'fx.cnt.hasVariance': ['Có {n} lô chênh lệch. Gửi phê duyệt để điều chỉnh tồn kho.', '{n} lots show a variance. Submit them for approval to adjust stock.'], 'fx.cnt.noVariance': ['Số đếm khớp với hệ thống.', 'The count matches the system.'],
    'fx.cnt.pending': ['Phiếu điều chỉnh {no} đang chờ phê duyệt. Tồn kho chỉ thay đổi sau khi được duyệt.', 'Adjustment {no} is waiting for approval. Stock changes only after it is approved.'], 'fx.cnt.closed': ['Phiếu kiểm kê đã đóng.', 'This count is closed.'],
    'fx.prd.sub': ['Lệnh đã phát hành và đang sản xuất. Mỗi lần chỉ thực hiện một bước, theo đúng thứ tự của hồ sơ lô.', 'Released and running orders. One step at a time, in batch-record order.'],
    'fx.prd.mine': ['Lệnh đã phát hành và đang sản xuất', 'Released and in-progress orders'], 'fx.prd.none': ['Chưa có lệnh sản xuất nào được phát hành', 'No production orders are released yet'],
    'fx.prd.planned': ['Chờ bộ phận kế hoạch phát hành', 'Waiting for release by planning'], 'fx.prd.release': ['Phát hành và giữ chỗ nguyên liệu', 'Release and reserve materials'], 'fx.prd.toVerify': ['Chờ bạn ký kiểm tra', 'Awaiting your verification'],
    'fx.prd.progress': ['Đã xong {done}/{total} bước', '{done} of {total} steps done'],
    'fx.prd.stage.start': ['Bắt đầu', 'Start'], 'fx.prd.stage.dispense': ['Cấp phát', 'Dispensing'], 'fx.prd.stage.clearance': ['Dọn quang', 'Line clearance'], 'fx.prd.stage.step': ['Các bước', 'Steps'],
    'fx.prd.stage.verify': ['Chờ ký kiểm tra', 'Awaiting verification'], 'fx.prd.stage.complete': ['Hoàn tất', 'Completion'], 'fx.prd.stage.done': ['Đã xong', 'Done'], 'fx.prd.stage.waiting': ['Chưa phát hành', 'Not released'],
    'fx.prd.start': ['Bắt đầu sản xuất', 'Start production'], 'fx.prd.startText': ['Nguyên liệu đã được giữ chỗ theo từng lô. Bắt đầu để chuyển sang cấp phát.', 'Materials are reserved lot by lot. Start the order to move on to dispensing.'],
    'fx.prd.notReleased': ['Lệnh đang ở trạng thái {status}. Bộ phận kế hoạch phải phát hành lệnh trước khi sản xuất.', 'This order is {status}. Planning must release it before production can start.'],
    'fx.dsp.sub': ['Quét nhãn từng lô nguyên liệu để đối chiếu với lô đã giữ chỗ, rồi nhập lượng cân thực tế. Sai số cho phép ±{tol}%.', 'Scan each material lot to verify it against the reservation, then enter the weighed quantity. Tolerance ±{tol}%.'],
    'fx.dsp.scan': ['Quét nhãn lô nguyên liệu', 'Scan a material lot label'], 'fx.dsp.target': ['Cần cân {qty}', 'Target {qty}'], 'fx.dsp.assay': ['đã hiệu chỉnh theo hàm lượng {assay}%', 'adjusted for assay {assay}%'],
    'fx.dsp.weighed': ['Lượng cân thực tế ({uom})', 'Weighed quantity ({uom})'], 'fx.dsp.verified': ['Đã đối chiếu', 'Verified'], 'fx.dsp.toScan': ['Chờ quét', 'To scan'],
    'fx.dsp.sign': ['Ký và ghi nhận cấp phát', 'Sign and post dispensing'], 'fx.dsp.left': ['Còn {n} lô chưa quét đối chiếu', '{n} lots still to be scanned'], 'fx.dsp.wrongDemo': ['lô không được giữ chỗ', 'lot not reserved'],
    'fx.clr.text': ['Xác nhận đủ từng mục trước khi thực hiện bước đầu tiên.', 'Confirm every check before the first step.'], 'fx.clr.confirm': ['Xác nhận dọn quang', 'Confirm line clearance'],
    'fx.clr.c1': ['Khu vực sạch, không còn sản phẩm và nguyên liệu của lô trước', 'Area is clean; no product or material of the previous batch remains'],
    'fx.clr.c2': ['Không còn nhãn, bao bì và hồ sơ của lô trước', 'No labels, packaging or documents of the previous batch remain'],
    'fx.clr.c3': ['Đã kiểm tra nhãn tình trạng vệ sinh và hiệu chuẩn của thiết bị', 'Equipment cleaning and calibration status labels were checked'],
    'fx.step.of': ['Bước {no} / {total}', 'Step {no} of {total}'], 'fx.step.critical': ['Bước trọng yếu: cần chữ ký người thực hiện và người kiểm tra', 'Critical step: needs performer and verifier signatures'],
    'fx.step.equipOk': ['Thiết bị {equipment}: sẵn sàng (còn hạn hiệu chuẩn, đã vệ sinh).', 'Equipment {equipment}: ready (in calibration and clean).'],
    'fx.step.equipBlocked': ['Bước bị chặn. Thiết bị {equipment} không được dùng: {reason}.', 'Step blocked. Equipment {equipment} cannot be used: {reason}.'], 'fx.step.openEquip': ['Mở thiết bị', 'Open equipment'],
    'fx.step.ipc': ['Kiểm soát trong quá trình: {test}', 'In-process control: {test}'], 'fx.step.limits': ['Giới hạn {limits}', 'Limits {limits}'], 'fx.step.ipcPass': ['Đạt: kết quả trong giới hạn', 'Pass: the result is within limits'],
    'fx.step.ipcFail': ['Không đạt: kết quả ngoài giới hạn. Khi ký, hệ thống tự mở một sai lệch.', 'Fail: the result is out of limits. A deviation is opened automatically on signing.'],
    'fx.step.remark': ['Ghi chú của người thực hiện', 'Performer remark'], 'fx.step.sign': ['Ký thực hiện bước', 'Sign as performer'], 'fx.step.complete': ['Hoàn tất bước', 'Complete step'], 'fx.step.deviation': ['Ghi nhận sai lệch', 'Record a deviation'],
    'fx.step.untrained': ['Cảnh báo đào tạo: {name} không có chứng nhận còn hiệu lực cho {topics}. Hãy báo trưởng ca trước khi tiếp tục.', 'Training warning: {name} has no valid training for {topics}. Inform the shift supervisor before continuing.'],
    'fx.topic.GMP': ['GMP cơ bản', 'basic GMP'], 'fx.topic.SOP_DISPENSING': ['quy trình cân cấp phát', 'the dispensing procedure'], 'fx.topic.SOP_COMPOUNDING': ['quy trình pha chế', 'the compounding procedure'], 'fx.topic.SOP_PACKAGING': ['quy trình đóng gói', 'the packaging procedure'],
    'fx.step.handTitle': ['Chuyển cho người kiểm tra', 'Hand to verifier'],
    'fx.step.hand': ['Bạn đã ký thực hiện bước {no}. Người kiểm tra phải là người khác. Hãy đưa máy tính bảng cho người thứ hai: trên thanh bản mẫu, mục "Đăng nhập với", chọn {names}. Người đó sẽ thấy bước này ngay trên màn hình đầu tiên.', 'You signed step {no} as performer. The verifier must be someone else. Hand the tablet to a second person: in the prototype bar, under "Signed in as", choose {names}. They will see this step on their first screen.'],
    'fx.step.verifyText': ['{name} đã thực hiện bước này lúc {at}. Bạn ký với tư cách người kiểm tra thứ hai.', '{name} performed this step at {at}. You are signing as the second-person verifier.'], 'fx.step.verify': ['Ký kiểm tra', 'Sign as verifier'],
    'fx.step.result': ['Kết quả {value}', 'Result {value}'], 'fx.step.history': ['Các bước của hồ sơ lô', 'Batch record steps'], 'fx.step.performedBy': ['Thực hiện: {name}', 'Performed: {name}'], 'fx.step.verifiedBy': ['Kiểm tra: {name}', 'Verified: {name}'],
    'fx.step.pending': ['Chưa thực hiện', 'Pending'], 'fx.step.anyOperator': ['một công nhân sản xuất khác', 'another production operator'],
    'fx.dev.title': ['Ghi nhận sai lệch tại bước {no}', 'Record a deviation at step {no}'], 'fx.dev.what': ['Điều gì đã xảy ra', 'What happened'], 'fx.dev.severity': ['Mức độ', 'Severity'],
    'fx.dev.prefix': ['Lệnh {no}, bước {step}: ', 'Order {no}, step {step}: '], 'fx.dev.done': ['Đã mở sai lệch {no} và báo cho QA', 'Deviation {no} opened and QA notified'], 'fx.dev.list': ['Sai lệch của lệnh này', 'Deviations on this order'],
    'fx.dev.MINOR': ['Nhỏ', 'Minor'], 'fx.dev.MAJOR': ['Lớn', 'Major'], 'fx.dev.CRITICAL': ['Nghiêm trọng', 'Critical'],
    'fx.cmp.title': ['Hoàn tất lô', 'Complete the batch'], 'fx.cmp.output': ['Sản lượng thực tế ({uom})', 'Output quantity ({uom})'],
    'fx.cmp.theory': ['Sản lượng lý thuyết {qty}. Hiệu suất cho phép {min}% – {max}%.', 'Theoretical output {qty}. Allowed yield {min}% – {max}%.'], 'fx.cmp.yieldOk': ['Hiệu suất {pct}%: trong giới hạn', 'Yield {pct}%: within limits'],
    'fx.cmp.yieldOut': ['Hiệu suất {pct}%: ngoài giới hạn. Phải giải trình, hệ thống sẽ mở một sai lệch.', 'Yield {pct}%: outside the limits. An explanation is required and a deviation will be opened.'],
    'fx.cmp.reason': ['Giải trình sai lệch hiệu suất', 'Yield deviation explanation'], 'fx.cmp.sign': ['Ký và nhập thành phẩm vào biệt trữ', 'Sign and post output into quarantine'],
    'fx.cmp.done': ['Lô {batch} đã hoàn tất với hiệu suất {pct}%. Thành phẩm đang biệt trữ và phòng kiểm nghiệm đã được báo lấy mẫu.', 'Batch {batch} is complete at {pct}% yield. The output is in quarantine and QC has been notified to sample it.'],
    'fx.qc.sub': ['Phiếu kiểm nghiệm chờ lấy mẫu hoặc chờ nhập kết quả.', 'Inspections waiting for sampling or results.'], 'fx.qc.none': ['Không có phiếu kiểm nghiệm nào chờ xử lý', 'No inspections are pending'],
    'fx.qc.sampleTitle': ['Lấy mẫu', 'Sampling'], 'fx.qc.sampleQty': ['Lượng mẫu lấy ({uom})', 'Sample quantity ({uom})'], 'fx.qc.sampleHint': ['Lượng mẫu được trừ khỏi tồn kho của lô ngay khi ghi nhận.', 'The sample quantity is deducted from the lot as soon as it is recorded.'],
    'fx.qc.sample': ['Ghi nhận đã lấy mẫu', 'Record sample taken'], 'fx.qc.sampled': ['Đã lấy {qty} lúc {at}', '{qty} sampled at {at}'], 'fx.qc.results': ['Kết quả từng chỉ tiêu', 'Results per test'],
    'fx.qc.method': ['Phương pháp: {method}', 'Method: {method}'], 'fx.qc.limits': ['Giới hạn: {limits}', 'Limits: {limits}'], 'fx.qc.conforms': ['đạt yêu cầu', 'conforms'], 'fx.qc.pass': ['Đạt', 'Pass'], 'fx.qc.fail': ['Không đạt', 'Fail'],
    'fx.qc.submit': ['Ký và gửi kết quả', 'Sign and submit results'], 'fx.qc.left': ['Còn {n} chỉ tiêu chưa có kết quả', '{n} tests have no result yet'], 'fx.qc.remark': ['Nhận xét của kiểm nghiệm viên', 'Analyst remark'],
    'fx.qc.done': ['Kết quả đã gửi. QA quyết định xuất xưởng hoặc loại bỏ lô trên cổng quản trị.', 'Results submitted. QA decides on release or rejection in the management portal.'],
    'fx.qc.oos': ['Có chỉ tiêu ngoài tiêu chuẩn. Hệ thống đã mở điều tra OOS.', 'A result is out of specification. An OOS investigation has been opened.'], 'fx.qc.lotStatus': ['Tình trạng lô', 'Lot status'],
    'fx.eq.sub': ['Quét mã thiết bị để xem tình trạng hiệu chuẩn, vệ sinh và ghi nhật ký.', 'Scan an equipment code to see its calibration and cleaning status and to log work.'], 'fx.eq.none': ['Chưa có thiết bị', 'No equipment yet'],
    'fx.eq.ready': ['Sẵn sàng cho sản xuất', 'Ready for production'], 'fx.eq.blocked': ['Không được dùng: {reason}', 'Do not use: {reason}'], 'fx.eq.cleanLog': ['Nhật ký vệ sinh', 'Cleaning log'], 'fx.eq.noLog': ['Chưa có nhật ký vệ sinh', 'No cleaning entries yet'],
    'fx.eq.clean': ['Ghi nhận đã vệ sinh', 'Record cleaning'], 'fx.eq.method': ['Phương pháp, chất tẩy rửa', 'Method and cleaning agent'], 'fx.eq.note': ['Ghi chú', 'Note'], 'fx.eq.request': ['Yêu cầu bảo trì', 'Raise a maintenance request'],
    'fx.eq.openOrders': ['Lệnh bảo trì đang mở', 'Open maintenance work orders'], 'fx.eq.inUse': ['Đang dùng cho lệnh {no}', 'In use by order {no}'], 'fx.eq.calDue': ['Hạn hiệu chuẩn', 'Calibration due'], 'fx.eq.qualDue': ['Hạn thẩm định', 'Qualification due'],
    'fx.eq.cleanStatus': ['Tình trạng vệ sinh', 'Clean status'], 'fx.eq.lastCleaned': ['Vệ sinh gần nhất', 'Last cleaned'], 'fx.eq.location': ['Vị trí', 'Location'],
    'fx.f.expiry': ['Hạn dùng', 'Expiry date'], 'fx.f.mfg': ['Ngày sản xuất', 'Manufacturing date'], 'fx.f.supplierLot': ['Số lô nhà cung cấp', 'Supplier lot'], 'fx.f.warehouse': ['Kho', 'Warehouse'], 'fx.f.supplier': ['Nhà cung cấp', 'Supplier'], 'fx.f.qty': ['Số lượng', 'Quantity'],
  });

  const me = () => P.session.userId;
  const key = (s) => P.norm(s).replace(/\s+/g, '');
  const r3 = (n) => Math.round((Number(n) || 0) * 1000) / 1000;
  const qtyText = (n, uom) => P.fmt.num(n, 3) + (uom ? ' ' + uom : '');
  const product = (id) => P.get('products', id) || {};
  const pName = (id) => P.L(product(id).name) || id || '';
  const lotOf = (id) => P.get('inventoryLots', id) || {};
  const lotNoOf = (x) => lotOf(x.lotId).lotNo || '';
  const byExpiry = (a, b) => P.collate(a.expiryDate || '9999', b.expiryDate || '9999');
  const lotState = (lot) => (lot.status === 'RELEASED' && lot.expiryDate && lot.expiryDate < P.today() ? 'EXPIRED' : lot.status);
  const lotsByCode = (code) => { const c = key(code); return c ? P.where('inventoryLots', (l) => key(l.lotNo) === c).sort((a, b) => b.qty - a.qty) : []; };
  const usable = (equipmentId, orderId) => (svc.equip ? svc.equip.usable(equipmentId, { orderId }) : { ok: true });
  const eqName = (id) => (svc.equip ? svc.equip.name(id) : id);
  const limitText = (x) => (x.min != null ? P.fmt.num(x.min) : '…') + ' – ' + (x.max != null ? P.fmt.num(x.max) : '…') + (x.unit ? ' ' + x.unit : '');
  const within = (x, v) => (x.min == null || v >= x.min) && (x.max == null || v <= x.max);

  // no deferred queue, signed records must be contemporaneous
  const attempt = (name, fn) => { let out; return P.cmd('factory.' + name, () => { out = fn(); }) && (out === undefined ? true : out); };
  const refuse = (code, params) => P.cmd('factory.refused', () => P.fail(code, params));
  const write = (fn) => (P.session.offline ? refuse('OFFLINE_GMP_BLOCKED') : fn());
  const run = (name, fn) => write(() => attempt(name, fn));
  const rowOf = (entityKey, id) => P.get(P.entities[entityKey].collection, id);
  const exec = (entityKey, name, id, input) => write(() => (rowOf(entityKey, id) ? P.exec(entityKey, name, rowOf(entityKey, id), input) : refuse('NOT_FOUND')));
  const signed = (meaning, entityKey, id, fn) => write(() => { UI.esign({ meaning, entityType: entityKey, entityId: id, onSigned: fn }); return true; });
  const dialog = (opts) => write(() => { UI.formModal(opts); return true; });

  // early refusal at scan time, with the same error codes the stock ledger uses when it posts
  function usableLot(lot) {
    if (lot.status !== 'RELEASED') P.fail('LOT_NOT_RELEASED', { lot: lot.lotNo, status: P.ts(lot.status) });
    if (lotState(lot) === 'EXPIRED') P.fail('LOT_EXPIRED', { lot: lot.lotNo });
    return lot;
  }
  function scannedLot(code, preferred) {
    const hits = lotsByCode(code);
    if (!key(code)) P.fail('SCAN_EMPTY');
    if (!hits.length) P.fail('SCAN_UNKNOWN', { code: String(code).trim() });
    return hits.find((l) => preferred.includes(l.id)) || hits[0];
  }

  const byCode = (collection, field) => (c) => P.find(collection, (r) => key(r[field]) === c);
  const KINDS = [
    { kind: 'lot', perm: 'inventory.read', path: 'lot', find: (c) => lotsByCode(c)[0] },
    { kind: 'location', perm: 'inventory.read', path: 'location', find: byCode('warehouses', 'code') },
    { kind: 'purchaseOrder', perm: 'inventory.receive', path: 'receive', find: byCode('purchaseOrders', 'no') },
    { kind: 'productionOrder', perm: 'production_order.execute', path: 'production', find: byCode('productionOrders', 'no') },
    { kind: 'equipment', perm: 'maintenance.read', path: 'equipment', find: byCode('equipment', 'code') },
    { kind: 'delivery', perm: 'delivery.ship', path: 'pick', find: byCode('deliveries', 'no') },
    { kind: 'stockCount', perm: 'inventory.count', path: 'count', find: byCode('stockCounts', 'no') },
    { kind: 'inspection', perm: 'quality.inspect', path: 'qc', find: byCode('qualityInspections', 'no') },
  ];
  const permOf = Object.fromEntries(KINDS.map((k) => [k.kind, k.perm]));
  function resolve(input) {
    const c = key(input);
    if (!c) P.fail('SCAN_EMPTY');
    const hit = KINDS.map((k) => ({ k, row: k.find(c) })).find((x) => x.row);
    if (!hit) P.fail('SCAN_UNKNOWN', { code: String(input).trim() });
    if (!P.can(hit.k.perm)) P.fail('SCAN_NO_TASK', { what: P.t('fx.kind.' + hit.k.kind) });
    return { kind: hit.k.kind, row: hit.row, href: '#/factory/' + hit.k.path + '/' + hit.row.id };
  }
  const scan = (input) => attempt('scan', () => resolve(input));
  const scanAndGo = (code) => { const hit = scan(code); if (hit) P.go(hit.href); };
  const lotInfo = (lot) => { const state = lotState(lot); return { state, kind: UI.kind(state), usable: state === 'RELEASED', available: svc.inv.lotAvailable(lot) }; };

  const BIG = 'font-size:17px;padding:12px 14px;min-height:52px';
  const big = (label, onclick, kind, disabled) => h('button', { type: 'button', class: 'btn btn-big' + (kind ? ' btn-' + kind : ''), style: 'min-height:54px;font-size:16px;margin-top:10px' + (disabled ? ';opacity:.45;cursor:not-allowed' : ''), disabled: !!disabled, onclick }, label);
  const numInput = (st, name, live) => h('input', { class: 'inp num', type: 'number', step: 'any', inputmode: 'decimal', style: BIG, value: st[name] == null ? '' : st[name], oninput: (e) => { st[name] = e.target.value === '' ? null : Number(e.target.value); }, onchange: live ? () => P.render() : null });
  const textInput = (st, name, type) => h('input', { class: 'inp', type: type || 'text', style: BIG, value: st[name] || '', oninput: (e) => { st[name] = e.target.value; } });
  const noteInput = (st, name) => h('textarea', { class: 'inp', rows: 2, style: 'font-size:16px;padding:10px 12px', oninput: (e) => { st[name] = e.target.value; } }, st[name] || '');
  const field = (label, control, hint) => h('label', { style: 'display:block;margin-top:10px' }, h('span', { style: 'display:block;font-size:13px;font-weight:600;margin-bottom:4px' }, label), control, hint ? h('span', { class: 'hint', style: 'display:block' }, hint) : null);
  const card = (href, title, tag, sub, extra) => h(href ? 'a' : 'div', { class: 'card', href, style: 'min-height:60px' }, h('div', { class: 'card-row' }, h('div', { class: 'card-title', style: 'font-size:16px' }, title), tag || null), sub ? h('div', { class: 'muted' }, sub) : null, extra || null);
  const list = (rows, render, emptyKey) => (rows.length ? rows.map(render) : UI.empty(P.t(emptyKey)));
  const bigTag = (state, size) => h('div', { class: 'tag tag-' + UI.kind(state), style: 'display:block;text-align:center;white-space:normal;border-left-width:10px;margin-bottom:12px;font-size:' + (size || 28) + 'px;padding:' + (size ? 6 : 14) + 'px 14px' }, P.ts(state));
  const noteKind = (state) => ({ good: 'good', warn: 'warn', bad: 'bad' }[UI.kind(state)] || 'info');
  const screen = ({ title, subtitle, back, body }) => UI.page({ title, subtitle, back: back == null ? null : { href: '#/factory/' + back, label: P.t('fx.tab.' + (back || 'scan')) }, body: [P.session.offline ? UI.note(P.t('fx.offline'), 'warn') : null, body] });
  const missing = (back) => screen({ title: P.t('err.NOT_FOUND'), back, body: UI.section(null, UI.empty(P.t('c.notFoundHint'))) });
  function scanBox({ chips, onScan, label }) {
    const st = { code: '' };
    const chip = (c) => h('button', { type: 'button', class: 'btn', style: 'min-height:46px;font-size:14px', onclick: () => onScan(c.code) }, h('strong', { style: 'font-family:monospace' }, c.code), c.label ? h('span', { class: 'muted' }, '  ' + c.label) : null);
    return h('form', { onsubmit: (e) => { e.preventDefault(); onScan(st.code); } },
      h('div', { style: 'display:flex;gap:8px' },
        h('input', { class: 'inp', style: BIG + ';flex:1;font-family:monospace', autocomplete: 'off', placeholder: label || P.t('fx.scan.placeholder'), 'aria-label': label || P.t('fx.scan.placeholder'), oninput: (e) => { st.code = e.target.value; } }),
        h('button', { type: 'submit', class: 'btn btn-primary', style: BIG + ';min-width:110px' }, P.t('fx.scan.go'))),
      chips && chips.length ? [h('div', { class: 'hint', style: 'margin-top:10px' }, P.t('fx.scan.samples')), h('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;margin-top:6px' }, chips.map(chip))] : null);
  }
  const labelRow = (name, value) => h('div', { class: 'card-row', style: 'font-size:13px' }, h('span', { class: 'muted' }, name), h('strong', null, value || '—'));
  function labelCard(lot) {
    const bars = 'repeating-linear-gradient(90deg,#111 0 2px,#fff 2px 3px,#111 3px 6px,#fff 6px 8px,#111 8px 9px,#fff 9px 12px)';
    return h('div', { style: 'border:2px dashed var(--neutral);border-radius:8px;padding:12px;background:var(--surface);margin-bottom:10px' },
      h('div', { class: 'card-row' }, h('span', { class: 'muted', style: 'font-size:11px' }, P.tenant().name || ''), h('span', { class: 'muted', style: 'font-size:11px' }, P.t('fx.label.caption'))),
      h('div', { style: 'font-weight:600;font-size:15px' }, pName(lot.productId)),
      h('div', { style: 'font-family:monospace;font-size:22px;font-weight:700;letter-spacing:1px' }, lot.lotNo),
      h('div', { 'aria-hidden': 'true', style: 'height:30px;margin:6px 0;background:' + bars }),
      bigTag(lotState(lot), 18),
      labelRow(P.t('fx.f.expiry'), P.fmt.date(lot.expiryDate)), labelRow(P.t('fx.f.qty'), qtyText(lot.qty, lot.uom)), lot.supplierLot ? labelRow(P.t('fx.f.supplierLot'), lot.supplierLot) : null);
  }
  const lotCard = (l) => card('#/factory/lot/' + l.id, [h('span', { style: 'font-family:monospace' }, l.lotNo), ' · ', pName(l.productId)], UI.badge(lotState(l)), qtyText(l.qty, l.uom) + ' · ' + P.t('fx.f.expiry') + ' ' + P.fmt.date(l.expiryDate) + ' · ' + P.labelOf('warehouses', l.warehouseId));

  const OPEN_QI = ['PENDING', 'IN_PROGRESS'];
  const receivable = () => P.where('purchaseOrders', (o) => ['ISSUED', 'PARTIALLY_RECEIVED'].includes(o.status));
  const transfersIn = (status) => P.where('stockTransfers', (t) => t.status === status);
  const deliveriesIn = (status) => P.where('deliveries', (d) => d.status === status);
  const openCounts = () => P.where('stockCounts', (c) => ['OPEN', 'COUNTED', 'RECONCILING'].includes(c.status));
  const activeOrders = () => P.where('productionOrders', (o) => ['RELEASED', 'IN_PROGRESS'].includes(o.status));
  const openInspections = () => P.where('qualityInspections', (q) => OPEN_QI.includes(q.status));
  const blockedEquipment = () => P.where('equipment', (e) => e.status !== 'RETIRED' && !usable(e.id).ok);
  const rec = (o) => o.record || { dispensing: [], steps: [] };
  const nextStep = (o) => rec(o).steps.find((s) => s.status === 'PENDING');
  const awaiting = (o) => rec(o).steps.find((s) => s.status === 'DONE' && s.critical && !s.verifiedBy);
  const toVerify = () => (P.can('production_order.execute') ? P.where('productionOrders', (o) => o.status === 'IN_PROGRESS' && awaiting(o) && awaiting(o).performedBy !== me()) : []);

  const TASKS = [
    { key: 'receive', perm: 'inventory.receive', rows: receivable }, { key: 'transfer', perm: 'inventory.transfer', rows: () => transfersIn('IN_TRANSIT') },
    { key: 'pick', perm: 'delivery.ship', rows: () => deliveriesIn('PICKING') }, { key: 'count', perm: 'inventory.count', rows: openCounts },
    { key: 'production', perm: 'production_order.execute', rows: activeOrders }, { key: 'qc', perm: 'quality.inspect', rows: openInspections },
    { key: 'equipment', perm: 'maintenance.read', rows: blockedEquipment },
  ];
  const taskTile = (t) => h('a', { class: 'card', href: '#/factory/' + t.key, style: 'min-height:64px' }, h('div', { class: 'card-row' }, h('div', { class: 'card-title' }, P.t('fx.task.' + t.key)), h('strong', { style: 'font-size:24px' }, String(t.rows().length))));
  function sampleCodes() {
    const lots = P.all('inventoryLots');
    const lotChips = ['RELEASED', 'QUARANTINE', 'REJECTED', 'EXPIRED', 'BLOCKED'].map((s) => lots.find((l) => lotState(l) === s)).filter(Boolean).map((l) => ({ code: l.lotNo, label: P.ts(lotState(l)) }));
    const docs = [[receivable()[0], 'no', 'purchaseOrder'], [activeOrders()[0], 'no', 'productionOrder'], [deliveriesIn('PICKING')[0], 'no', 'delivery'], [P.all('equipment')[0], 'code', 'equipment'], [P.find('warehouses', (w) => w.storage === 'COLD'), 'code', 'location']];
    const docChips = docs.filter(([row, , kind]) => row && P.can(permOf[kind])).map(([row, name, kind]) => ({ code: row[name], label: P.t('fx.kind.' + kind) }));
    return lotChips.concat(docChips, [{ code: 'ZZ-0000', label: P.t('fx.scan.unknownDemo') }]);
  }
  const verifyBanner = (o) => UI.section(P.t('fx.prd.toVerify'), [
    UI.note(P.t('fx.verify.banner', { name: P.userName(awaiting(o).performedBy), step: awaiting(o).no, no: o.no }), 'warn'),
    big(P.t('fx.verify.open'), () => P.go('#/factory/production/' + o.id), 'primary'),
  ]);
  function homePage() {
    return screen({ title: P.t('fx.scan.title'), subtitle: P.t('fx.scan.sub'), body: [
      toVerify().map(verifyBanner),
      UI.section(null, scanBox({ chips: sampleCodes(), onScan: scanAndGo })),
      UI.section(P.t('fx.task.title'), UI.grid(3, TASKS.filter((t) => P.can(t.perm)).map(taskTile))),
    ] });
  }

  function expiryText(lot) {
    if (!lot.expiryDate) return '';
    const d = P.daysBetween(P.today(), lot.expiryDate);
    return P.fmt.date(lot.expiryDate) + ' (' + P.t(d < 0 ? 'fx.lot.daysOver' : 'fx.lot.daysLeft', { n: Math.abs(d) }) + ')';
  }
  function startTransfer(lot) { P.vsSet('fx:trf', { lotId: lot.id, toWarehouseId: null, qty: svc.inv.lotAvailable(lot) }); P.go('#/factory/transfer'); }
  function lotPage(p) {
    const lot = P.get('inventoryLots', p.id);
    if (!lot) return missing('');
    const info = lotInfo(lot), reserved = r3(lot.qty - info.available);
    const insp = P.find('qualityInspections', (q) => q.lotId === lot.id && OPEN_QI.includes(q.status));
    const twins = P.where('inventoryLots', (l) => l.lotNo === lot.lotNo && l.id !== lot.id);
    return screen({ title: P.t('fx.lot.title', { lot: lot.lotNo }), subtitle: pName(lot.productId), back: '', body: [
      bigTag(info.state),
      UI.section(P.t('fx.lot.allowed'), [
        UI.note(P.tAny(['fx.lot.rule.' + info.state, 'fx.lot.rule.BLOCKED']), noteKind(info.state)),
        info.usable && info.available > 0 && P.can('inventory.transfer') ? big(P.t('fx.lot.transfer'), () => startTransfer(lot), 'primary') : null,
        insp && P.can('quality.inspect') ? big(P.t('fx.lot.inspection', { no: insp.no }), () => P.go('#/factory/qc/' + insp.id), 'primary') : null,
      ]),
      UI.section(null, UI.kv([
        [P.t('fx.f.expiry'), expiryText(lot)], [P.t('fx.lot.onHand'), qtyText(lot.qty, lot.uom)], [P.t('fx.lot.reserved'), info.usable ? qtyText(reserved, lot.uom) : '—'], [P.t('fx.lot.available'), qtyText(info.available, lot.uom)],
        [P.t('fx.f.warehouse'), UI.link(P.labelOf('warehouses', lot.warehouseId), '#/factory/location/' + lot.warehouseId)], [P.t('fx.f.mfg'), P.fmt.date(lot.mfgDate)],
        lot.supplierId ? [P.t('fx.f.supplier'), P.labelOf('suppliers', lot.supplierId)] : null, lot.supplierLot ? [P.t('fx.f.supplierLot'), lot.supplierLot] : null,
      ])),
      twins.length ? UI.section(P.t('fx.lot.others'), twins.map(lotCard)) : null,
    ] });
  }
  function locationPage(p) {
    const w = P.get('warehouses', p.id);
    if (!w) return missing('');
    const lots = P.where('inventoryLots', (l) => l.warehouseId === w.id && l.qty > 0).sort(byExpiry);
    return screen({ title: P.t('fx.loc.title', { name: P.L(w.name) }), subtitle: w.code + ' · ' + P.ts(w.storage), back: '', body: UI.section(P.t('fx.loc.lots'), list(lots, lotCard, 'fx.loc.empty')) });
  }

  const outstanding = (l) => Math.max(0, r3(l.qty - (l.receivedQty || 0)));
  const receiveState = (po) => P.vs('fx:rcv:' + po.id, { key: P.id('rcv'), lines: po.lines.filter((l) => outstanding(l) > 0).map((l) => ({ productId: l.productId, outstanding: outstanding(l), qty: outstanding(l), supplierLot: '', mfgDate: '', expiryDate: '' })) });
  function receive(purchaseOrderId, lines, idempotencyKey) {
    return run('receive', () => {
      const taken = (lines || []).filter((l) => Number(l.qty) > 0);
      const blank = taken.find((l) => !String(l.supplierLot || '').trim());
      if (blank) P.fail('SUPPLIER_LOT_REQUIRED', { product: pName(blank.productId) });
      return P.erp.receiveGoods({ purchaseOrderId, key: idempotencyKey, lines: taken.map((l) => ({ productId: l.productId, qty: Number(l.qty), supplierLot: String(l.supplierLot).trim(), mfgDate: l.mfgDate || null, expiryDate: l.expiryDate })) });
    });
  }
  const readSupplierLabel = (line, i) => { Object.assign(line, { supplierLot: 'NCC' + P.today().slice(2).replace(/-/g, '') + '-' + (i + 1), mfgDate: P.days(-12), expiryDate: P.days(900) }); P.render(); };
  const receiveLine = (line, i) => UI.section(pName(line.productId), [
    h('div', { class: 'muted' }, P.t('fx.rcv.outstanding', { qty: qtyText(line.outstanding, product(line.productId).uom) })),
    big(P.t('fx.rcv.scanLabel'), () => readSupplierLabel(line, i)), h('div', { class: 'hint' }, P.t('fx.rcv.scanHint')),
    UI.grid(2, field(P.t('fx.rcv.received'), numInput(line, 'qty')), field(P.t('fx.f.supplierLot'), textInput(line, 'supplierLot')), field(P.t('fx.f.mfg'), textInput(line, 'mfgDate', 'date')), field(P.t('fx.f.expiry'), textInput(line, 'expiryDate', 'date'))),
  ]);
  function submitReceipt(po, st) {
    const gr = receive(po.id, st.lines, st.key);
    if (!gr) return;
    P.vsSet('fx:rcv:' + po.id, undefined);
    P.go('#/factory/receipt/' + gr.id);
  }
  const poCard = (o) => card('#/factory/receive/' + o.id, o.no + ' · ' + P.labelOf('suppliers', o.supplierId), UI.badge(o.status), P.t('fx.rcv.lines', { n: o.lines.filter((l) => outstanding(l) > 0).length }) + ' · ' + P.fmt.date(o.expectedDate));
  const receiveList = () => screen({ title: P.t('fx.tab.receive'), subtitle: P.t('fx.rcv.sub'), body: [
    UI.section(null, scanBox({ chips: receivable().map((o) => ({ code: o.no, label: P.labelOf('suppliers', o.supplierId) })), onScan: scanAndGo })),
    UI.section(P.t('fx.task.receive'), list(receivable(), poCard, 'fx.rcv.none')),
  ] });
  function receivePage(p) {
    const po = P.get('purchaseOrders', p.id);
    if (!po) return missing('receive');
    const open = receivable().includes(po), st = open ? receiveState(po) : null;
    return screen({ title: po.no, subtitle: P.labelOf('suppliers', po.supplierId) + ' · ' + P.labelOf('warehouses', po.warehouseId), back: 'receive', body: open
      ? [UI.note(P.t('fx.lot.rule.QUARANTINE'), 'warn'), st.lines.map(receiveLine), big(P.t('fx.rcv.post'), () => submitReceipt(po, st), 'primary')]
      : UI.note(P.t('fx.rcv.closed', { status: P.ts(po.status) }), 'warn') });
  }
  function receiptPage(p) {
    const gr = P.get('goodsReceipts', p.id);
    if (!gr) return missing('receive');
    const lots = gr.lines.map((l) => lotOf(l.lotId)).filter((l) => l.id);
    const inspections = P.where('qualityInspections', (q) => q.goodsReceiptId === gr.id).map((q) => q.no);
    return screen({ title: gr.no, subtitle: P.labelOf('suppliers', gr.supplierId), back: 'receive', body: [
      UI.note(P.t('fx.rcv.done', { no: gr.no }), 'good'),
      UI.note(inspections.length ? P.t('fx.rcv.qc', { list: inspections.join(', ') }) : P.t('fx.rcv.qcPlain'), 'info'),
      UI.section(P.t('fx.rcv.labels'), [UI.grid(2, lots.map(labelCard)), big(P.t('fx.rcv.print', { n: lots.length }), () => UI.toast(P.t('fx.rcv.printed', { n: lots.length })), 'primary')]),
      big(P.t('fx.rcv.more'), () => P.go('#/factory/receive')),
    ] });
  }

  const transferState = () => P.vs('fx:trf', { lotId: null, toWarehouseId: null, qty: null });
  const isCold = (productId) => product(productId).storage === 'COLD';
  function transferScan(code) {
    return attempt('transferScan', () => {
      const lot = usableLot(scannedLot(code, []));
      const free = svc.inv.lotAvailable(lot);
      if (!(free > 0)) P.fail('INSUFFICIENT_STOCK', { lot: lot.lotNo, onHand: P.fmt.num(free), requested: P.fmt.num(1) });
      Object.assign(transferState(), { lotId: lot.id, toWarehouseId: null, qty: free });
      return lot;
    });
  }
  function transfer({ lotId, toWarehouseId, qty }) {
    return run('transfer', () => {
      const lot = P.get('inventoryLots', lotId);
      if (!lot) P.fail('NOT_FOUND');
      usableLot(lot);
      const free = svc.inv.lotAvailable(lot);
      if (!(qty > 0) || qty > free) P.fail('INSUFFICIENT_STOCK', { lot: lot.lotNo, onHand: P.fmt.num(free), requested: P.fmt.num(qty || 0) });
      return P.erp.dispatchTransfer(P.erp.createTransfer({ fromWarehouseId: lot.warehouseId, toWarehouseId, lines: [{ lotId, qty: Number(qty) }] }));
    });
  }
  const receiveTransfer = (id) => exec('stockTransfer', 'receive', id);
  function destination(lot, st, w) {
    const wrong = isCold(lot.productId) && w.storage !== 'COLD';
    return big([P.L(w.name), h('span', { style: 'font-weight:400' }, '  ' + (wrong ? P.t('fx.trf.coldOnly') : P.ts(w.storage)))], () => { st.toWarehouseId = w.id; P.render(); }, st.toWarehouseId === w.id ? 'primary' : '', wrong);
  }
  function transferForm(st) {
    const lot = P.get('inventoryLots', st.lotId);
    const sample = P.where('inventoryLots', (l) => lotState(l) === 'RELEASED' && svc.inv.lotAvailable(l) > 0).slice(0, 5).map((l) => ({ code: l.lotNo, label: pName(l.productId) }));
    if (!lot) return UI.section(P.t('fx.trf.step1'), scanBox({ chips: sample, onScan: transferScan }));
    const send = () => { if (transfer(st)) P.vsSet('fx:trf', undefined); };
    return [
      UI.section(P.t('fx.trf.step1'), [lotCard(lot), h('div', { class: 'muted' }, P.t('fx.trf.available', { qty: qtyText(svc.inv.lotAvailable(lot), lot.uom) })), big(P.t('fx.trf.clear'), () => { P.vsSet('fx:trf', undefined); P.render(); })]),
      UI.section(P.t('fx.trf.step2'), [isCold(lot.productId) ? UI.note(P.t('fx.trf.cold'), 'warn') : null, P.where('warehouses', (w) => w.id !== lot.warehouseId).map((w) => destination(lot, st, w))]),
      UI.section(P.t('fx.trf.step3'), [field(P.t('fx.trf.qty'), numInput(st, 'qty')), big(P.t('fx.trf.dispatch'), send, 'primary', !st.toWarehouseId)]),
    ];
  }
  const transferTitle = (t) => t.no + ' · ' + P.labelOf('warehouses', t.fromWarehouseId) + ' → ' + P.labelOf('warehouses', t.toWarehouseId);
  const transferLots = (t) => t.lines.map((l) => lotNoOf(l) + ' × ' + P.fmt.num(l.qty)).join(', ');
  const transitCard = (t) => card(null, transferTitle(t), UI.badge(t.status), transferLots(t), P.can('inventory.receive') ? big(P.t('fx.trf.receive'), () => receiveTransfer(t.id), 'primary') : null);
  const draftCard = (t) => card(null, transferTitle(t), UI.badge(t.status), transferLots(t), big(P.t('fx.trf.dispatch'), () => exec('stockTransfer', 'dispatch', t.id), 'primary'));
  const transferPage = () => screen({ title: P.t('fx.tab.transfer'), subtitle: P.t('fx.trf.sub'), body: [
    transferForm(transferState()),
    UI.section(P.t('fx.trf.inTransit'), list(transfersIn('IN_TRANSIT'), transitCard, 'fx.trf.noneTransit')),
    transfersIn('DRAFT').length ? UI.section(P.t('fx.trf.draft'), transfersIn('DRAFT').map(draftCard)) : null,
  ] });

  const confirmedLots = (dl) => new Set(P.where('pickConfirmations', (c) => c.deliveryId === dl.id && c.attempt === (dl.attempt || 1)).map((c) => c.lotId));
  function pickLines(dl) {
    const done = confirmedLots(dl);
    return dl.lines.map((l) => Object.assign({}, l, { lotNo: lotNoOf(l), expiryDate: lotOf(l.lotId).expiryDate, state: lotState(lotOf(l.lotId)), uom: lotOf(l.lotId).uom, done: done.has(l.lotId) })).sort(byExpiry);
  }
  function pickScan(deliveryId, code) {
    return run('pick', () => {
      P.requireCan('delivery.ship');
      const dl = P.get('deliveries', deliveryId);
      if (!dl) P.fail('NOT_FOUND');
      if (dl.status !== 'PICKING') P.fail('DELIVERY_NOT_PICKING', { status: P.ts(dl.status) });
      const lines = pickLines(dl), lot = usableLot(scannedLot(code, lines.map((l) => l.lotId)));
      const line = lines.find((l) => l.lotId === lot.id);
      if (!line) P.fail('PICK_WRONG_LOT', { scanned: lot.lotNo, expected: lines.filter((l) => !l.done).map((l) => l.lotNo).join(', ') });
      if (line.done) P.fail('PICK_ALREADY_CONFIRMED', { lot: lot.lotNo });
      P.insert('pickConfirmations', { deliveryId: dl.id, attempt: dl.attempt || 1, lotId: lot.id, qty: line.qty, by: me(), at: P.now() });
      P.audit('PICK_CONFIRMED', 'delivery', dl.id, { lotId: lot.id, lotNo: lot.lotNo, qty: line.qty });
      return line;
    });
  }
  function dispatch(deliveryId, input) {
    const dl = P.get('deliveries', deliveryId);
    const left = dl ? pickLines(dl).filter((l) => !l.done).length : 0;
    return write(() => (left ? refuse('PICK_INCOMPLETE', { n: left }) : exec('delivery', 'dispatch', deliveryId, input)));
  }
  const logTemperature = (deliveryId, input) => exec('delivery', 'logTemperature', deliveryId, input);
  const temperatureDialog = (dl) => dialog({ title: P.t('fx.pick.logTemp') + ' · ' + dl.no, fields: [{ name: 'temperature', type: 'number', step: '0.1', required: true, label: () => P.t('fx.pick.temperature') }, { name: 'note', type: 'textarea', label: () => P.t('fx.eq.note') }], onSubmit: (v) => logTemperature(dl.id, v) });
  const deliveryTitle = (dl) => dl.no + ' · ' + P.labelOf('dealerAccounts', dl.dealerAccountId);
  const pickProgress = (dl) => { const lines = pickLines(dl); return P.t('fx.pick.progress', { done: lines.filter((l) => l.done).length, total: lines.length }); };
  const pickingCard = (dl) => card('#/factory/pick/' + dl.id, deliveryTitle(dl), dl.coldChain ? UI.badge('COLD', P.ts('COLD'), 'info') : UI.badge(dl.status), pickProgress(dl) + ' · ' + P.fmt.date(dl.plannedDate));
  const plannedCard = (dl) => card(null, deliveryTitle(dl), UI.badge(dl.status), P.t('fx.trf.lotCount', { n: dl.lines.length }) + ' · ' + P.fmt.date(dl.plannedDate), big(P.t('fx.pick.start'), () => { if (exec('delivery', 'startPicking', dl.id)) P.go('#/factory/pick/' + dl.id); }, 'primary'));
  const lastTemp = (dl) => { const log = dl.temperatureLog || []; return log.length ? P.t('fx.pick.lastTemp', { temp: P.fmt.num(log[log.length - 1].temp, 1) }) : ''; };
  const roadCard = (dl) => card(null, deliveryTitle(dl), UI.badge(dl.excursion ? 'BLOCKED' : dl.status), lastTemp(dl), big(P.t('fx.pick.logTemp'), () => temperatureDialog(dl)));
  function pickList() {
    const road = deliveriesIn('DISPATCHED').filter((d) => d.coldChain), planned = deliveriesIn('PLANNED');
    return screen({ title: P.t('fx.tab.pick'), subtitle: P.t('fx.pick.sub'), body: [
      UI.section(P.t('fx.pick.picking'), list(deliveriesIn('PICKING'), pickingCard, 'fx.pick.none')),
      planned.length ? UI.section(P.t('fx.pick.planned'), planned.map(plannedCard)) : null,
      road.length ? UI.section(P.t('fx.pick.onRoad'), road.map(roadCard)) : null,
    ] });
  }
  const pickCard = (l) => card(null, [h('span', { style: 'font-family:monospace' }, l.lotNo), ' · ', pName(l.productId)], l.done ? UI.badge('DONE', P.t('fx.pick.confirmed'), 'good') : UI.badge(l.state === 'RELEASED' ? 'PENDING' : l.state, l.state === 'RELEASED' ? P.t('fx.pick.waiting') : null),
    qtyText(l.qty, l.uom) + ' · ' + P.t('fx.f.expiry') + ' ' + P.fmt.date(l.expiryDate));
  function wrongLots(taken) {
    const lots = P.all('inventoryLots').filter((l) => !taken.includes(l.id));
    const other = lots.find((l) => lotState(l) === 'RELEASED'), held = lots.find((l) => l.status === 'QUARANTINE');
    return [other && { code: other.lotNo, label: P.t('fx.pick.wrongDemo') }, held && { code: held.lotNo, label: P.ts('QUARANTINE') }].filter(Boolean);
  }
  function dispatchForm(dl, open) {
    const st = P.vs('fx:ship:' + dl.id, { vehicleNo: dl.vehicleNo || '', driverName: dl.driverName || '', temperature: null });
    const [lo, hi] = P.setting('coldChainRange', [2, 8]);
    return UI.section(P.t('fx.pick.dispatchTitle'), [
      open ? UI.note(P.t('err.PICK_INCOMPLETE', { n: open }), 'warn') : UI.note(P.t('fx.pick.allDone'), 'good'),
      UI.grid(2, field(P.t('fx.pick.vehicle'), textInput(st, 'vehicleNo')), field(P.t('fx.pick.driver'), textInput(st, 'driverName'))),
      dl.coldChain ? [UI.note(P.t('fx.pick.cold', { lo, hi }), 'info'), field(P.t('fx.pick.temperature'), numInput(st, 'temperature'))] : null,
      big(P.t('fx.pick.dispatch'), () => dispatch(dl.id, st), 'primary', open > 0),
    ]);
  }
  function pickPage(p) {
    const dl = P.get('deliveries', p.id);
    if (!dl) return missing('pick');
    const lines = pickLines(dl), open = lines.filter((l) => !l.done);
    const head = { title: dl.no, subtitle: P.labelOf('dealerAccounts', dl.dealerAccountId) + ' · ' + P.labelOf('warehouses', dl.warehouseId), back: 'pick' };
    if (dl.status !== 'PICKING') return screen(Object.assign(head, { body: [UI.note(P.t('fx.pick.status', { status: P.ts(dl.status) }), 'info'), dl.status === 'PLANNED' ? plannedCard(dl) : null, dl.status === 'DISPATCHED' && dl.coldChain ? roadCard(dl) : null, UI.section(P.t('fx.pick.list'), lines.map(pickCard))] }));
    return screen(Object.assign(head, { body: [
      open.length ? UI.section(P.t('fx.pick.scan'), scanBox({ chips: open.map((l) => ({ code: l.lotNo, label: pName(l.productId) })).concat(wrongLots(lines.map((l) => l.lotId))), onScan: (code) => pickScan(dl.id, code) })) : null,
      UI.section(P.t('fx.pick.list') + ' · ' + pickProgress(dl), lines.map(pickCard)),
      dispatchForm(dl, open.length),
    ] }));
  }

  const countState = (c) => P.vs('fx:cnt:' + c.id, Object.fromEntries(c.lines.map((l) => [l.lotId, l.countedQty])));
  const countInput = (c, values) => ({ lines: c.lines.map((l) => ({ lotId: l.lotId, countedQty: values[l.lotId] })).filter((l) => l.countedQty != null) });
  const countSave = (id, values) => exec('stockCount', 'record', id, countInput(rowOf('stockCount', id) || { lines: [] }, values));
  const countSubmit = (id, values) => countSave(id, values) && exec('stockCount', 'submit', id);
  const countPropose = (id) => exec('stockCount', 'propose', id);
  const offLines = (c) => c.lines.filter((l) => l.countedQty != null && r3(l.countedQty - l.systemQty));
  const newCount = (warehouseId) => write(() => { P.createEntity('stockCount', { warehouseId }, (c) => P.go('#/factory/count/' + c.id)); return true; });
  const countCard = (c) => card('#/factory/count/' + c.id, c.no + ' · ' + P.labelOf('warehouses', c.warehouseId), UI.badge(c.status), P.t('fx.cnt.lines', { n: c.lines.length, done: c.lines.filter((l) => l.countedQty != null).length }));
  const countList = () => screen({ title: P.t('fx.tab.count'), subtitle: P.t('fx.cnt.sub'), body: [
    UI.section(P.t('fx.cnt.open'), list(openCounts(), countCard, 'fx.cnt.none')),
    P.can('inventory.count') ? UI.section(P.t('fx.cnt.new'), UI.grid(2, P.all('warehouses').map((w) => big(P.L(w.name), () => newCount(w.id))))) : null,
  ] });
  function varianceTag(l, value) {
    if (value == null) return UI.badge('PENDING', P.t('fx.pick.waiting'));
    const d = r3(value - l.systemQty);
    return d ? UI.badge('DISCREPANCY', P.t('fx.cnt.variance', { qty: (d > 0 ? '+' : '') + P.fmt.num(d, 3) }), 'bad') : UI.badge('BALANCED', P.t('fx.cnt.match'), 'good');
  }
  function countLine(l, st, editable) {
    const lot = lotOf(l.lotId);
    return card(null, [h('span', { style: 'font-family:monospace' }, lot.lotNo), ' · ', pName(l.productId)], varianceTag(l, editable ? st[l.lotId] : l.countedQty),
      P.t('fx.cnt.system', { qty: qtyText(l.systemQty, lot.uom) }) + ' · ' + P.t('fx.f.expiry') + ' ' + P.fmt.date(lot.expiryDate),
      editable ? field(P.t('fx.cnt.counted'), numInput(st, l.lotId, true)) : labelRow(P.t('fx.cnt.counted'), qtyText(l.countedQty, lot.uom)));
  }
  function countFooter(c, st) {
    const adj = P.get('stockAdjustments', c.adjustmentId), off = offLines(c).length;
    if (c.status === 'OPEN') return [big(P.t('fx.cnt.submit'), () => countSubmit(c.id, st), 'primary'), big(P.t('fx.cnt.save'), () => countSave(c.id, st))];
    if (c.status === 'RECONCILING') return UI.note(P.t('fx.cnt.pending', { no: adj ? adj.no : '' }), 'warn');
    if (c.status !== 'COUNTED') return UI.note(P.t('fx.cnt.closed'), 'info');
    return off ? [UI.note(P.t('fx.cnt.hasVariance', { n: off }), 'warn'), P.can('inventory.adjust') ? big(P.t('fx.cnt.propose'), () => countPropose(c.id), 'primary') : null]
      : [UI.note(P.t('fx.cnt.noVariance'), 'good'), big(P.t('fx.cnt.close'), () => exec('stockCount', 'close', c.id), 'primary')];
  }
  function countPage(p) {
    const c = P.get('stockCounts', p.id);
    if (!c) return missing('count');
    const st = countState(c);
    return screen({ title: c.no, subtitle: P.labelOf('warehouses', c.warehouseId), back: 'count', body: [UI.section([UI.badge(c.status), ' ', P.t('fx.cnt.lines', { n: c.lines.length, done: c.lines.filter((l) => l.countedQty != null).length })], c.lines.map((l) => countLine(l, st, c.status === 'OPEN'))), countFooter(c, st)] });
  }

  const FLOW = ['start', 'dispense', 'clearance', 'step', 'complete', 'done'];
  function stage(o) {
    if (o.status === 'RELEASED') return 'start';
    if (['COMPLETED', 'CLOSED'].includes(o.status)) return 'done';
    if (o.status !== 'IN_PROGRESS') return 'waiting';
    if (!rec(o).dispensedAt) return 'dispense';
    if (!rec(o).lineClearance) return 'clearance';
    if (awaiting(o)) return 'verify';
    return nextStep(o) ? 'step' : 'complete';
  }
  const TOPIC = { BALANCE: 'SOP_DISPENSING', BLENDER: 'SOP_COMPOUNDING', FILLING_LINE: 'SOP_PACKAGING' };
  const stepTopics = (s) => ['GMP'].concat(TOPIC[(P.get('equipment', s.equipmentId) || {}).type] || []);
  const untrained = (s) => (svc.hr ? stepTopics(s).filter((t) => !svc.hr.trained(me(), t)) : []);
  function stepCheck(orderId) {
    const o = P.get('productionOrders', orderId) || {}, wait = awaiting(o), s = wait || nextStep(o);
    return s ? { step: s, awaiting: !!wait, canVerify: !!wait && s.performedBy !== me(), equipment: s.equipmentId && !wait ? usable(s.equipmentId, o.id) : { ok: true }, untrained: untrained(s) } : null;
  }
  const dispenseState = (orderId) => P.vs('fx:dsp:' + orderId, { scanned: {}, qty: {} });
  function dispenseScan(orderId, code) {
    return attempt('dispenseScan', () => {
      const o = P.get('productionOrders', orderId);
      if (!o) P.fail('NOT_FOUND');
      const st = dispenseState(orderId), reserved = (o.allocations || []).map((a) => a.lotId), lot = usableLot(scannedLot(code, reserved));
      if (!reserved.includes(lot.id)) P.fail('LOT_MISMATCH', { scanned: lot.lotNo, expected: o.allocations.filter((a) => !st.scanned[a.lotId]).map(lotNoOf).join(', ') });
      st.scanned[lot.id] = lot.lotNo;
      return lot;
    });
  }
  const dispenseLines = (o) => { const st = dispenseState(o.id); return (o.allocations || []).map((a) => ({ lotId: a.lotId, scannedLot: st.scanned[a.lotId] || '', qty: st.qty[a.lotId] == null ? a.targetQty : st.qty[a.lotId] })); };
  const startOrder = (orderId) => exec('productionOrder', 'start', orderId);
  const dispense = (orderId) => exec('productionOrder', 'dispense', orderId, { lines: dispenseLines(rowOf('productionOrder', orderId) || {}) });
  const clearance = (orderId, input) => exec('productionOrder', 'lineClearance', orderId, input);
  const executeStep = (orderId, input) => exec('productionOrder', 'executeStep', orderId, input);
  const verifyStep = (orderId) => exec('productionOrder', 'verifyStep', orderId, {});
  const complete = (orderId, input) => exec('productionOrder', 'complete', orderId, { outputQty: input.outputQty, deviationReason: input.deviationReason || null, note: input.note || null });
  function raiseDeviation(orderId, stepNo, input) {
    return run('deviation', () => {
      P.requireCan('deviation.create');
      const o = P.get('productionOrders', orderId);
      if (!o) P.fail('NOT_FOUND');
      const s = rec(o).steps.find((x) => x.no === stepNo) || {};
      const title = (loc) => P.t('fx.dev.prefix', { no: o.no, step: stepNo + ' ' + P.L(s.name, loc) }, loc) + input.text;
      return svc.qms.raiseDeviation({ title: L(title('vi'), title('en')), description: input.text, severity: input.severity || 'MINOR', category: 'PROCESS', productionOrderId: o.id, productId: o.productId });
    });
  }
  const yieldOf = (o, qty) => { if (!(qty > 0) || !o.plannedQty) return null; const pct = Math.round((qty / o.plannedQty) * 1e4) / 100; return { pct, out: (o.yieldMinPct != null && pct < o.yieldMinPct) || (o.yieldMaxPct != null && pct > o.yieldMaxPct) }; };

  const startView = (o) => UI.section(P.t('fx.prd.start'), [UI.note(P.t('fx.prd.startText'), 'info'), (o.allocations || []).map((a) => labelRow(pName(a.productId) + ' · ' + lotNoOf(a), qtyText(a.targetQty, a.uom))), big(P.t('fx.prd.start'), () => startOrder(o.id), 'primary')]);
  const waitingView = (o) => UI.note(P.t('fx.prd.notReleased', { status: P.ts(o.status) }), 'warn');
  function dispenseCard(a, st) {
    const done = !!st.scanned[a.lotId], lot = lotOf(a.lotId);
    return card(null, [pName(a.productId), ' · ', h('span', { style: 'font-family:monospace' }, lot.lotNo)], done ? UI.badge('DONE', P.t('fx.dsp.verified'), 'good') : UI.badge('PENDING', P.t('fx.dsp.toScan')),
      P.t('fx.dsp.target', { qty: qtyText(a.targetQty, a.uom) }) + (a.assay ? ' (' + P.t('fx.dsp.assay', { assay: P.fmt.num(a.assay) }) + ')' : ''),
      done ? field(P.t('fx.dsp.weighed', { uom: a.uom }), h('input', { class: 'inp num', type: 'number', step: 'any', inputmode: 'decimal', style: BIG, value: st.qty[a.lotId] == null ? a.targetQty : st.qty[a.lotId], oninput: (e) => { st.qty[a.lotId] = e.target.value === '' ? null : Number(e.target.value); } })) : null);
  }
  function dispenseView(o) {
    const st = dispenseState(o.id), allocs = o.allocations || [], left = allocs.filter((a) => !st.scanned[a.lotId]);
    const chips = left.map((a) => ({ code: lotNoOf(a), label: pName(a.productId) })).concat(wrongLots(allocs.map((a) => a.lotId)).map((c, i) => (i ? c : { code: c.code, label: P.t('fx.dsp.wrongDemo') })));
    return [
      UI.note(P.t('fx.dsp.sub', { tol: P.setting('dispenseTolerancePct', 2) }), 'info'),
      left.length ? UI.section(P.t('fx.dsp.scan'), scanBox({ chips, onScan: (code) => dispenseScan(o.id, code) })) : null,
      UI.section(P.t('fx.prd.stage.dispense'), [allocs.map((a) => dispenseCard(a, st)), left.length ? UI.note(P.t('fx.dsp.left', { n: left.length }), 'warn') : null,
        big(P.t('fx.dsp.sign'), () => signed('performed', 'productionOrder', o.id, () => dispense(o.id)), 'primary', left.length > 0)]),
    ];
  }
  function clearanceView(o) {
    const st = P.vs('fx:clr:' + o.id, { c1: false, c2: false, c3: false, note: '' });
    const check = (name) => h('label', { class: 'card', style: 'display:flex;gap:14px;align-items:center;min-height:60px;cursor:pointer;font-size:15px' }, h('input', { type: 'checkbox', style: 'width:28px;height:28px;flex:none', checked: !!st[name], onchange: (e) => { st[name] = e.target.checked; } }), P.t('fx.clr.' + name));
    return UI.section(P.t('fx.prd.stage.clearance'), [UI.note(P.t('fx.clr.text'), 'info'), ['c1', 'c2', 'c3'].map(check), field(P.t('fx.eq.note'), noteInput(st, 'note')), big(P.t('fx.clr.confirm'), () => clearance(o.id, st), 'primary')]);
  }
  const stepHead = (o, s) => [
    h('div', { class: 'muted' }, P.t('fx.step.of', { no: s.no, total: rec(o).steps.length })),
    h('div', { style: 'font-size:22px;font-weight:600;line-height:1.3;margin:4px 0 10px' }, P.L(s.name)),
    s.critical ? UI.note(P.t('fx.step.critical'), 'warn') : null,
  ];
  const equipmentNote = (s, check) => (!s.equipmentId ? null : check.ok ? UI.note(P.t('fx.step.equipOk', { equipment: eqName(s.equipmentId) }), 'good')
    : [UI.note(P.t('fx.step.equipBlocked', { equipment: eqName(s.equipmentId), reason: check.text || check.reason }), 'bad'), P.can('maintenance.read') ? big(P.t('fx.step.openEquip'), () => P.go('#/factory/equipment/' + s.equipmentId)) : null]);
  const trainingNote = (topics) => (topics.length ? UI.note(P.t('fx.step.untrained', { name: P.me().name, topics: topics.map((t) => P.t('fx.topic.' + t)).join(', ') }), 'warn') : null);
  const deviationDialog = (o, s) => dialog({ title: P.t('fx.dev.title', { no: s.no }),
    fields: [{ name: 'text', type: 'textarea', required: true, label: () => P.t('fx.dev.what') }, { name: 'severity', type: 'select', required: true, default: 'MINOR', label: () => P.t('fx.dev.severity'), options: ['MINOR', 'MAJOR', 'CRITICAL'], optPrefix: 'fx.dev.' }],
    onSubmit: (v) => { const d = raiseDeviation(o.id, s.no, v); if (d) UI.toast(P.t('fx.dev.done', { no: d.no })); } });
  const deviationButton = (o, s) => (P.can('deviation.create') ? big(P.t('fx.step.deviation'), () => deviationDialog(o, s), 'danger') : null);
  function ipcEntry(s, st) {
    const v = st.ipcResult;
    return [field(P.t('fx.step.ipc', { test: P.L(s.ipc.name) }), numInput(st, 'ipcResult', true), P.t('fx.step.limits', { limits: limitText(s.ipc) })),
      v == null ? null : within(s.ipc, v) ? UI.note(P.t('fx.step.ipcPass'), 'good') : UI.note(P.t('fx.step.ipcFail'), 'bad')];
  }
  function stepView(o) {
    const c = stepCheck(o.id), s = c.step, st = P.vs('fx:step:' + o.id + ':' + s.no, { ipcResult: null, remark: '' });
    const submit = () => executeStep(o.id, { ipcResult: st.ipcResult, remark: st.remark });
    const go = () => (s.critical ? signed('performed', 'productionOrder', o.id, submit) : submit());
    return UI.section(P.t('fx.prd.stage.step'), [
      stepHead(o, s), equipmentNote(s, c.equipment), trainingNote(c.untrained), s.ipc ? ipcEntry(s, st) : null, field(P.t('fx.step.remark'), noteInput(st, 'remark')),
      big(P.t(s.critical ? 'fx.step.sign' : 'fx.step.complete'), go, 'primary', !c.equipment.ok || (!!s.ipc && st.ipcResult == null)), deviationButton(o, s),
    ]);
  }
  const resultLine = (s) => (s.ipcResult == null ? null : labelRow(P.L(s.ipc.name) + ' (' + limitText(s.ipc) + ')', [P.fmt.num(s.ipcResult), ' ', UI.badge(s.ipcPass ? 'PASS' : 'FAIL')]));
  function verifyView(o) {
    const c = stepCheck(o.id), s = c.step;
    const others = P.usersWithRole('PRODUCTION_OPERATOR').filter((u) => u.id !== me()).map((u) => u.name).join(', ') || P.t('fx.step.anyOperator');
    if (!c.canVerify) return UI.section(P.t('fx.step.handTitle'), [stepHead(o, s), resultLine(s), UI.note(P.t('fx.step.hand', { no: s.no, names: others }), 'warn'), deviationButton(o, s)]);
    return UI.section(P.t('fx.prd.stage.verify'), [
      stepHead(o, s), UI.note(P.t('fx.step.verifyText', { name: P.userName(s.performedBy), at: P.fmt.datetime(s.performedAt) }), 'info'), resultLine(s), s.remark ? labelRow(P.t('fx.step.remark'), s.remark) : null, trainingNote(c.untrained),
      big(P.t('fx.step.verify'), () => signed('verified', 'productionOrder', o.id, () => verifyStep(o.id)), 'primary'), deviationButton(o, s),
    ]);
  }
  function completeView(o) {
    const st = P.vs('fx:cmp:' + o.id, { outputQty: null, deviationReason: '', note: '' }), y = yieldOf(o, st.outputQty);
    return UI.section(P.t('fx.cmp.title'), [
      UI.note(P.t('fx.cmp.theory', { qty: qtyText(o.plannedQty, o.uom), min: o.yieldMinPct, max: o.yieldMaxPct }), 'info'),
      field(P.t('fx.cmp.output', { uom: o.uom }), numInput(st, 'outputQty', true)),
      y ? UI.note(P.t(y.out ? 'fx.cmp.yieldOut' : 'fx.cmp.yieldOk', { pct: P.fmt.num(y.pct) }), y.out ? 'bad' : 'good') : null,
      y && y.out ? field(P.t('fx.cmp.reason'), noteInput(st, 'deviationReason')) : null,
      big(P.t('fx.cmp.sign'), () => signed('performed', 'productionOrder', o.id, () => complete(o.id, st)), 'primary', !y || !P.can('production_order.complete')),
    ]);
  }
  function doneView(o) {
    const batch = P.get('productionBatches', o.batchId), lot = batch ? P.get('inventoryLots', batch.lotId) : null;
    return batch ? [UI.note(P.t('fx.cmp.done', { batch: batch.batchNo, pct: P.fmt.num(o.yieldPct) }), 'good'), lot ? UI.section(P.t('fx.rcv.labels'), labelCard(lot)) : null] : UI.note(P.t('fx.prd.notReleased', { status: P.ts(o.status) }), 'info');
  }
  const STAGE_VIEW = { start: startView, waiting: waitingView, dispense: dispenseView, clearance: clearanceView, step: stepView, verify: verifyView, complete: completeView, done: doneView };
  const stageStrip = (current) => { const at = FLOW.indexOf(current === 'verify' ? 'step' : current); return h('ol', { class: 'stepper' }, FLOW.map((s, i) => h('li', { class: i < at ? 'done' : i === at ? 'now' : '' }, P.t('fx.prd.stage.' + s)))); };
  const stepSummary = (s) => card(null, s.no + '. ' + P.L(s.name), s.status === 'DONE' ? UI.badge(s.critical && !s.verifiedBy ? 'PENDING' : 'DONE', s.critical && !s.verifiedBy ? P.t('fx.prd.stage.verify') : null) : UI.badge('NEW', P.t('fx.step.pending'), 'neutral'),
    [s.performedBy ? P.t('fx.step.performedBy', { name: P.userName(s.performedBy) }) : null, s.verifiedBy ? P.t('fx.step.verifiedBy', { name: P.userName(s.verifiedBy) }) : null, s.ipcResult == null ? null : P.t('fx.step.result', { value: P.fmt.num(s.ipcResult) + ' ' + ((s.ipc || {}).unit || '') })].filter(Boolean).join(' · '),
    s.ipcResult == null ? null : UI.badge(s.ipcPass ? 'PASS' : 'FAIL'));
  const deviationCard = (d) => card(null, d.no + ' · ' + P.L(d.title), UI.badge(d.severity), P.ts(d.status));
  function productionPage(p) {
    const o = P.get('productionOrders', p.id);
    if (!o) return missing('production');
    const now = stage(o), devs = P.where('deviations', (d) => d.productionOrderId === o.id);
    return screen({ title: o.no, subtitle: pName(o.productId) + ' · ' + qtyText(o.plannedQty, o.uom), back: 'production', body: [
      now === 'waiting' ? null : stageStrip(now), STAGE_VIEW[now](o),
      devs.length ? UI.section(P.t('fx.dev.list'), devs.map(deviationCard)) : null,
      rec(o).steps.length ? UI.section(P.t('fx.step.history'), rec(o).steps.map(stepSummary)) : null,
    ] });
  }
  const orderProgress = (o) => P.t('fx.prd.progress', { done: rec(o).steps.filter((s) => s.status === 'DONE').length, total: rec(o).steps.length });
  const orderCard = (o) => card('#/factory/production/' + o.id, o.no + ' · ' + pName(o.productId), UI.badge(o.status), qtyText(o.plannedQty, o.uom) + ' · ' + P.t('fx.prd.stage.' + stage(o)) + ' · ' + orderProgress(o));
  const plannedOrderCard = (o) => card(null, o.no + ' · ' + pName(o.productId), UI.badge(o.status), qtyText(o.plannedQty, o.uom) + ' · ' + P.fmt.date(o.plannedStart), P.can('production_order.release') ? big(P.t('fx.prd.release'), () => exec('productionOrder', 'release', o.id), 'primary') : null);
  function productionList() {
    const planned = P.where('productionOrders', (o) => o.status === 'PLANNED');
    return screen({ title: P.t('fx.tab.production'), subtitle: P.t('fx.prd.sub'), body: [
      toVerify().map(verifyBanner),
      UI.section(P.t('fx.prd.mine'), list(activeOrders(), orderCard, 'fx.prd.none')),
      planned.length ? UI.section(P.t('fx.prd.planned'), planned.map(plannedOrderCard)) : null,
    ] });
  }

  const sample = (inspectionId, sampleQty) => exec('qualityInspection', 'sample', inspectionId, { sampleQty: Number(sampleQty) || 0 });
  const submitResults = (inspectionId, input) => exec('qualityInspection', 'recordResults', inspectionId, input);
  const planQty = (q) => (P.get('samplingPlans', (P.get('qualitySpecifications', q.specificationId) || {}).samplingPlanId) || {}).sampleQty || 0;
  const testLimits = (t) => (t.type === 'PASS_FAIL' ? P.t('fx.qc.conforms') : limitText(t));
  const testVerdict = (t, r) => (t.type === 'PASS_FAIL' ? (r.conform ? r.conform === 'PASS' : null) : r.value == null ? null : within(t, r.value));
  const verdictTag = (pass) => (pass == null ? UI.badge('PENDING', P.t('fx.pick.waiting')) : UI.badge(pass ? 'PASS' : 'FAIL'));
  const inspectionCard = (q) => card('#/factory/qc/' + q.id, q.no + ' · ' + lotNoOf(q), UI.badge(q.status), P.ts(q.type) + ' · ' + pName(q.productId));
  const qcList = () => screen({ title: P.t('fx.tab.qc'), subtitle: P.t('fx.qc.sub'), body: UI.section(P.t('fx.task.qc'), list(openInspections(), inspectionCard, 'fx.qc.none')) });
  function sampleView(q, lot) {
    const st = P.vs('fx:smp:' + q.id, { sampleQty: planQty(q) });
    return UI.section(P.t('fx.qc.sampleTitle'), [field(P.t('fx.qc.sampleQty', { uom: lot.uom || '' }), numInput(st, 'sampleQty'), P.t('fx.qc.sampleHint')), big(P.t('fx.qc.sample'), () => sample(q.id, st.sampleQty), 'primary')]);
  }
  function testCard(t, r) {
    const choice = (value, label) => big(P.t(label), () => { r.conform = value; P.render(); }, r.conform === value ? 'primary' : '');
    return card(null, P.L(t.name), verdictTag(testVerdict(t, r)), P.t('fx.qc.method', { method: t.method || '—' }) + ' · ' + P.t('fx.qc.limits', { limits: testLimits(t) }),
      t.type === 'PASS_FAIL' ? UI.grid(2, choice('PASS', 'fx.qc.pass'), choice('FAIL', 'fx.qc.fail')) : numInput(r, 'value', true));
  }
  function resultsView(q) {
    const st = P.vs('fx:res:' + q.id, { remark: '', results: q.results.map((t) => ({ code: t.code, value: null, conform: null })) });
    const left = q.results.filter((t, i) => testVerdict(t, st.results[i]) == null).length;
    return [
      q.sampledAt ? UI.note(P.t('fx.qc.sampled', { qty: qtyText(q.sampleQty, lotOf(q.lotId).uom), at: P.fmt.datetime(q.sampledAt) }), 'info') : null,
      UI.section(P.t('fx.qc.results'), [q.results.map((t, i) => testCard(t, st.results[i])), field(P.t('fx.qc.remark'), noteInput(st, 'remark')), left ? UI.note(P.t('fx.qc.left', { n: left }), 'warn') : null,
        big(P.t('fx.qc.submit'), () => signed('performed', 'qualityInspection', q.id, () => submitResults(q.id, st)), 'primary', left > 0)]),
    ];
  }
  const resultCard = (t) => card(null, P.L(t.name), verdictTag(t.pass), (t.type === 'PASS_FAIL' ? P.ts(t.conform) : P.fmt.num(t.value) + (t.unit ? ' ' + t.unit : '')) + ' · ' + P.t('fx.qc.limits', { limits: testLimits(t) }));
  const outcomeView = (q) => [UI.note(P.t('fx.qc.done'), 'info'), q.oosId ? UI.note(P.t('fx.qc.oos'), 'bad') : null, UI.section(P.t('fx.qc.results'), q.results.map(resultCard))];
  function qcPage(p) {
    const q = P.get('qualityInspections', p.id);
    if (!q) return missing('qc');
    const lot = lotOf(q.lotId);
    return screen({ title: q.no, subtitle: pName(q.productId) + ' · ' + P.ts(q.type), back: 'qc', body: [
      UI.section(P.t('fx.qc.lotStatus'), [lot.id ? lotCard(lot) : null, UI.badge(q.status)]),
      q.status === 'PENDING' ? sampleView(q, lot) : q.status === 'IN_PROGRESS' ? resultsView(q) : outcomeView(q),
    ] });
  }

  const clean = (equipmentId, input) => exec('equipment', 'recordCleaning', equipmentId, input);
  const cleanDialog = (e) => dialog({ title: P.t('fx.eq.clean') + ' · ' + e.code, fields: [{ name: 'cleaningMethod', label: () => P.t('fx.eq.method') }, { name: 'note', type: 'textarea', label: () => P.t('fx.eq.note') }], onSubmit: (v) => clean(e.id, v) });
  const requestMaintenance = (e) => write(() => { P.createEntity('maintenanceWorkOrder', { equipmentId: e.id, type: 'CORRECTIVE' }, () => P.render()); return true; });
  const readiness = (e) => { const u = usable(e.id); return u.ok ? UI.badge('OK', P.t('fx.eq.ready'), 'good') : UI.badge('BLOCKED', P.t('fx.eq.blocked', { reason: u.text || u.reason }), 'bad'); };
  const equipmentCard = (e) => card('#/factory/equipment/' + e.id, e.code + ' · ' + P.L(e.name), readiness(e), (e.location || '') + ' · ' + P.t('fx.eq.calDue') + ' ' + P.fmt.date(e.calibrationDueDate));
  const equipmentList = () => screen({ title: P.t('fx.tab.equipment'), subtitle: P.t('fx.eq.sub'), body: [
    UI.section(null, scanBox({ chips: P.all('equipment').map((e) => ({ code: e.code, label: P.L(e.name) })), onScan: scanAndGo })),
    UI.section(null, list(P.all('equipment'), equipmentCard, 'fx.eq.none')),
  ] });
  const cleaningCard = (c) => card(null, P.fmt.datetime(c.at) + ' · ' + P.userName(c.by), UI.badge(c.type, null, 'neutral'), c.note || '');
  const workOrderCard = (w) => card(null, w.no + ' · ' + P.ts(w.type), UI.badge(w.status), w.description);
  function equipmentPage(p) {
    const e = P.get('equipment', p.id);
    if (!e) return missing('equipment');
    const u = usable(e.id), order = P.get('productionOrders', e.inUseBy);
    const logs = P.where('cleaningLogs', (c) => c.equipmentId === e.id).sort((a, b) => P.collate(b.at, a.at)).slice(0, 6);
    const open = P.where('maintenanceWorkOrders', (w) => w.equipmentId === e.id && ['OPEN', 'IN_PROGRESS'].includes(w.status));
    const blockedTag = h('div', { class: 'tag tag-' + (u.ok ? 'good' : 'bad'), style: 'display:block;text-align:center;white-space:normal;border-left-width:10px;font-size:24px;padding:14px;margin-bottom:12px' }, u.ok ? P.t('fx.eq.ready') : P.t('fx.eq.blocked', { reason: u.text || u.reason }));
    return screen({ title: e.code + ' ' + P.L(e.name), subtitle: P.ts(e.type), back: 'equipment', body: [
      e.status === 'RETIRED' ? bigTag('RETIRED') : blockedTag,
      UI.section(null, UI.kv([
        [P.t('fx.eq.calDue'), [P.fmt.date(e.calibrationDueDate), ' ', svc.equip ? UI.badge(svc.equip.calState(e)) : null]], [P.t('fx.eq.qualDue'), [P.fmt.date(e.qualificationDueDate), ' ', svc.equip ? UI.badge(svc.equip.qualState(e)) : null]],
        [P.t('fx.eq.cleanStatus'), UI.badge(e.cleanStatus)], [P.t('fx.eq.lastCleaned'), P.fmt.datetime(e.lastCleanedAt)], [P.t('fx.eq.location'), e.location], order ? [P.t('fx.eq.inUse', { no: order.no }), UI.badge(order.status)] : null,
      ])),
      P.can('maintenance.clean') && e.status === 'ACTIVE' ? big(P.t('fx.eq.clean'), () => cleanDialog(e), 'primary') : null,
      P.can('maintenance.create') && e.status !== 'RETIRED' ? big(P.t('fx.eq.request'), () => requestMaintenance(e)) : null,
      UI.section(P.t('fx.eq.cleanLog'), list(logs, cleaningCard, 'fx.eq.noLog')),
      open.length ? UI.section(P.t('fx.eq.openOrders'), open.map(workOrderCard)) : null,
    ] });
  }

  const TABS = [['', null, homePage], ['receive', 'inventory.receive', receiveList], ['transfer', 'inventory.transfer', transferPage], ['pick', 'delivery.ship', pickList], ['count', 'inventory.count', countList],
    ['production', 'production_order.execute', productionList], ['qc', 'quality.inspect', qcList], ['equipment', 'maintenance.read', equipmentList]];
  TABS.forEach(([path, perm, render], i) => P.page({ app: 'factory', path, perm, render, nav: { section: 'tab', order: i + 1, label: 'fx.tab.' + (path || 'scan') } }));
  const DETAILS = [['lot', 'inventory.read', lotPage], ['location', 'inventory.read', locationPage], ['receive', 'inventory.receive', receivePage], ['receipt', 'inventory.read', receiptPage], ['pick', 'delivery.ship', pickPage],
    ['count', 'inventory.count', countPage], ['production', 'production_order.execute', productionPage], ['qc', 'quality.inspect', qcPage], ['equipment', 'maintenance.read', equipmentPage]];
  for (const [path, perm, render] of DETAILS) P.page({ app: 'factory', path: path + '/:id', perm, render });
  const tabs = () => P.navItems.filter((n) => n.app === 'factory' && P.can(n.perm)).sort((a, b) => a.order - b.order).map((n) => n.href.split('/')[2] || 'scan');

  P.factory = { scan, resolve, tabs, lotInfo, receive, transferScan, transfer, receiveTransfer, pickLines, pickScan, dispatch, logTemperature, countSave, countSubmit, countPropose,
    startOrder, dispenseScan, dispense, clearance, stepCheck, executeStep, verifyStep, raiseDeviation, complete, sample, submitResults, clean };

  // one released order so the operator flow starts on the tablet
  const MATERIALS = [['m_enro', 'lm_enro_a', 100, 'KG', true], ['m_pg', 'lm_pg_a', 200, 'KG'], ['m_wfi', 'lm_wfi_a', 700, 'L'], ['k_bot', 'lk_bot_a', 1000, 'CAI']];
  const assayOf = (lotId) => ((P.db.inventoryLots || []).find((l) => l.id === lotId) || {}).assay || null;
  const allocation = ([productId, lotId, theoreticalQty, uom, isActive]) => { const assay = isActive ? assayOf(lotId) : null; return { productId, uom, lotId, isActive: !!isActive, assay, theoreticalQty, targetQty: assay ? Math.round((theoreticalQty * 1e5) / assay) / 1000 : theoreticalQty }; };
  const step = (no, vi, en, equipmentId, critical, ipc) => ({ no, name: L(vi, en), equipmentId: equipmentId || null, critical: !!critical, ipc: ipc || null, status: 'PENDING' });
  if (svc.mfg) {
    P.store.seed('productionOrders', () => [{
      id: 'po_fx1', no: 'LSX-2611-0006', productId: 'p_enro', formulaId: 'f_enro_v1', formulaCode: 'CT-AK-ENRO10', formulaVersion: 1, plannedQty: 1000, uom: 'CHAI', status: 'RELEASED', plannedStart: P.days(0), warehouseId: 'wh_rm', outputWarehouseId: 'wh_fg',
      yieldMinPct: 97, yieldMaxPct: 101, createdBy: 'u_plan', releasedBy: 'u_plan', releasedAt: P.now(), statusHistory: [],
      materials: MATERIALS.map(([productId, , theoreticalQty, uom, isActive]) => ({ productId, uom, isActive: !!isActive, theoreticalQty })), allocations: MATERIALS.map(allocation),
      record: { dispensing: [], dispensedAt: null, lineClearance: null, steps: [
        step(1, 'Kiểm tra và tập kết nguyên liệu đã cân', 'Check and stage the weighed materials', 'eq_balance'),
        step(2, 'Hòa tan hoạt chất trong propylene glycol', 'Dissolve the active in propylene glycol', 'eq_mixer', true, { name: L('Nhiệt độ hòa tan', 'Dissolution temperature'), min: 40, max: 50, unit: '°C' }),
        step(3, 'Bổ sung nước cất, khuấy và chỉnh pH', 'Add water, mix and adjust pH', 'eq_mixer', true, { name: L('pH dung dịch', 'Solution pH'), min: 10, max: 11.5, unit: 'pH' }),
        step(4, 'Chiết rót chai 1 lít và siết nắp', 'Fill 1 L bottles and cap', 'eq_filler', true, { name: L('Thể tích chiết rót', 'Fill volume'), min: 1000, max: 1010, unit: 'ml' }),
        step(5, 'Dán nhãn, in số lô và hạn dùng', 'Label and code batch and expiry'),
      ] },
    }]);
    P.store.seed('inventoryReservations', () => MATERIALS.map(allocation).map((a) => ({ id: 'rs_fx_' + a.productId, sourceType: 'productionOrder', sourceId: 'po_fx1', lotId: a.lotId, productId: a.productId, qty: a.targetQty, status: 'ACTIVE' })));
  }
  P.store.seed('pickConfirmations', []);
})(window.P);
