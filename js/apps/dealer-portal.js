(function (P) {
  const UI = P.ui, h = P.h, svc = P.svc;
  // the loyalty service checks its own permission; only the dealer owner may redeem
  P.roles.grant('DEALER_OWNER', ['loyalty.redeem']);

  P.i18n.add({
    'dp.nav.home': ['Trang chủ', 'Home'], 'dp.nav.catalog': ['Sản phẩm', 'Catalog'], 'dp.nav.cart': ['Giỏ hàng', 'Cart'], 'dp.nav.orders': ['Đơn hàng', 'Orders'], 'dp.nav.invoices': ['Hóa đơn và thanh toán', 'Invoices and payments'],
    'dp.nav.loyalty': ['Thân thiết', 'Loyalty'], 'dp.nav.support': ['Hỗ trợ', 'Support'], 'dp.nav.profile': ['Hồ sơ đại lý', 'Profile'],
    'dp.noAccount': ['Tài khoản của bạn chưa được gắn với đại lý nào.', 'Your user is not linked to a dealer account.'],
    'dp.welcome': ['Xin chào {name}', 'Welcome, {name}'], 'dp.homeSub': ['{dealer} · mã {code}', '{dealer} · code {code}'],
    'dp.openOrders': ['Đơn đang xử lý', 'Orders in progress'], 'dp.inTransit': ['Đang giao', 'Deliveries on the way'], 'dp.points': ['Điểm thân thiết', 'Loyalty points'], 'dp.outstanding': ['Còn phải thanh toán', 'Outstanding'],
    'dp.overdueHint': ['Quá hạn {amount}', '{amount} overdue'], 'dp.noOverdue': ['Không có khoản quá hạn', 'Nothing overdue'], 'dp.tierHint': ['Hạng {tier}', '{tier} tier'], 'dp.notEnrolled': ['Chưa tham gia chương trình', 'Not enrolled yet'],
    'dp.feed': ['Tin từ {tenant}', 'News from {tenant}'], 'dp.feedEmpty': ['Chưa có thông báo nào', 'No announcements yet'],
    'dp.recalls': ['Thông báo thu hồi gửi tới đại lý', 'Recall notices for your account'], 'dp.recall.drill': ['Diễn tập', 'Drill'], 'dp.recall.closed': ['Đã hoàn tất', 'Completed'],
    'dp.recall.text': ['{product}, lô {lots}. Đại lý đã nhận {qty}. Vui lòng ngừng bán lô này, để riêng hàng còn tồn và liên hệ đội ngũ {tenant}.', '{product}, lot {lots}. You received {qty}. Please stop selling this lot, set the remaining stock aside and contact your {tenant} team.'],
    'dp.recall.done': ['{product}, lô {lots}. Đợt thu hồi đã kết thúc.', '{product}, lot {lots}. This recall is closed.'],
    'dp.recentOrders': ['Đơn hàng gần đây', 'Recent orders'], 'dp.noOrders': ['Chưa có đơn hàng nào', 'No orders yet'], 'dp.allOrders': ['Xem tất cả', 'View all'], 'dp.delivery': ['Giao hàng', 'Delivery'], 'dp.notShipped': ['Chưa giao', 'Not shipped yet'],
    'dp.col.no': ['Số chứng từ', 'Number'], 'dp.col.date': ['Ngày', 'Date'], 'dp.col.total': ['Tổng tiền', 'Total'], 'dp.col.status': ['Trạng thái', 'Status'], 'dp.col.due': ['Hạn thanh toán', 'Due date'], 'dp.col.paid': ['Đã thanh toán', 'Paid'],
    'dp.col.outstanding': ['Còn lại', 'Outstanding'], 'dp.col.product': ['Sản phẩm', 'Product'], 'dp.col.qty': ['Số lượng', 'Quantity'], 'dp.col.price': ['Đơn giá', 'Unit price'], 'dp.col.amount': ['Thành tiền', 'Amount'], 'dp.col.lot': ['Số lô', 'Lot'],
    'dp.col.expiry': ['Hạn dùng', 'Expiry'], 'dp.col.type': ['Loại', 'Type'], 'dp.col.points': ['Điểm', 'Points'], 'dp.col.balance': ['Số dư', 'Balance'], 'dp.col.note': ['Ghi chú', 'Note'], 'dp.col.subject': ['Nội dung', 'Subject'], 'dp.col.created': ['Ngày gửi', 'Raised on'],
    'dp.col.category': ['Phân loại', 'Category'], 'dp.col.debit': ['Phát sinh nợ', 'Charged'], 'dp.col.credit': ['Đã trả', 'Paid'], 'dp.col.expires': ['Hết hạn', 'Expires'], 'dp.col.benefit': ['Quyền lợi', 'Benefit'],
    'dp.catalogSub': ['Giá hiển thị là giá áp dụng riêng cho đại lý của bạn, chưa gồm thuế GTGT.', 'Prices shown are the ones that apply to your account, before VAT.'],
    'dp.search': ['Tìm sản phẩm (không cần gõ dấu)', 'Search products'], 'dp.noProducts': ['Không tìm thấy sản phẩm phù hợp', 'No products match'],
    'dp.reg': ['Số đăng ký lưu hành', 'Registration no.'], 'dp.regValidTo': ['hiệu lực đến {date}', 'valid until {date}'], 'dp.regNone': ['Chưa có số đăng ký', 'No registration'],
    'dp.withdrawal': ['Thời gian ngừng thuốc', 'Withdrawal period'], 'dp.noWithdrawal': ['Không yêu cầu', 'None required'], 'dp.days': ['{n} ngày', '{n} days'], 'dp.storage': ['Bảo quản', 'Storage'],
    'dp.ingredient': ['Hoạt chất', 'Active ingredient'], 'dp.species': ['Loài sử dụng', 'Target species'], 'dp.priceList': ['Chính sách giá', 'Price policy'], 'dp.pack': ['Quy cách', 'Pack'],
    'dp.notOrderable': ['Tạm ngừng nhận đơn vì số đăng ký lưu hành không còn hiệu lực', 'Not orderable: the product registration is not valid'],
    'dp.prescription': ['Thuốc kê đơn', 'Prescription only'], 'dp.restricted': ['Kiểm soát đặc biệt', 'Restricted substance'],
    'dp.addToCart': ['Thêm vào giỏ', 'Add to cart'], 'dp.added': ['Đã thêm {product} vào giỏ', '{product} added to the cart'], 'dp.leaflet': ['Tờ hướng dẫn sử dụng', 'Product leaflet'],
    'dp.leafletNote': ['Bản mẫu: tại đây sẽ mở tờ hướng dẫn sử dụng (PDF) đã được phê duyệt của sản phẩm.', 'Prototype: the approved product leaflet (PDF) would open here.'],
    'dp.cartTitle': ['Giỏ hàng', 'Cart'], 'dp.cartEmpty': ['Giỏ hàng đang trống', 'Your cart is empty'], 'dp.goCatalog': ['Xem sản phẩm', 'Browse the catalog'], 'dp.remove': ['Bỏ', 'Remove'],
    'dp.requestedDate': ['Ngày mong muốn nhận hàng', 'Requested delivery date'], 'dp.orderNote': ['Ghi chú cho đơn hàng', 'Note for this order'], 'dp.placeOrder': ['Đặt hàng', 'Place order'],
    'dp.totals': ['Tiền hàng {subtotal} · Thuế GTGT {tax}', 'Subtotal {subtotal} · VAT {tax}'], 'dp.grandTotal': ['Tổng cộng', 'Total'],
    'dp.cartBlocked': ['Giỏ hàng có sản phẩm tạm ngừng nhận đơn. Hãy bỏ sản phẩm đó trước khi đặt.', 'The cart holds a product that cannot be ordered right now. Remove it before placing the order.'],
    'dp.orderConfirmed': ['Đơn hàng {no} đã được xác nhận', 'Order {no} is confirmed'], 'dp.orderPending': ['Đơn hàng {no} đã được ghi nhận và đang chờ {tenant} xem xét', 'Order {no} was received and is waiting for review by {tenant}'],
    'dp.pendingTitle': ['Đơn hàng đang chờ xem xét', 'This order is waiting for review'],
    'dp.hold.SALES_DISCOUNT': ['Mức chiết khấu của đơn cần được duyệt.', 'The discount on this order needs approval.'],
    'dp.hold.LICENSE_EXCEPTION': ['Giấy chứng nhận đủ điều kiện buôn bán thuốc thú y của đại lý không còn hiệu lực, nên đơn có thuốc kê đơn hoặc thuốc kiểm soát cần được duyệt riêng.', 'Your veterinary trading license is not valid, so an order with prescription or restricted products needs a separate approval.'],
    'dp.hold.CREDIT_OVERRIDE': ['Đơn hàng vượt hạn mức tín dụng hoặc đại lý còn hóa đơn quá hạn. Bộ phận tài chính sẽ xem xét.', 'The order goes over your credit limit or an invoice is overdue. Finance will review it.'],
    'dp.hold.OTHER': ['Đơn hàng cần thêm một bước phê duyệt nội bộ.', 'The order needs one more internal approval.'],
    'dp.rejected': ['Đơn không được chấp nhận: {reason}', 'The order was not accepted: {reason}'],
    'dp.orderLines': ['Chi tiết đơn hàng', 'Order lines'], 'dp.tracking': ['Theo dõi giao hàng', 'Delivery tracking'], 'dp.noDelivery': ['Đơn hàng chưa được xếp lịch giao', 'No delivery has been scheduled yet'],
    'dp.planned': ['Dự kiến giao', 'Planned'], 'dp.shipped': ['Xuất kho', 'Shipped'], 'dp.delivered': ['Đã giao', 'Delivered'], 'dp.carrier': ['Đơn vị vận chuyển', 'Carrier'], 'dp.vehicle': ['Biển số xe', 'Vehicle'], 'dp.driver': ['Tài xế', 'Driver'],
    'dp.coldChain': ['Hàng chuỗi lạnh 2–8 °C', 'Cold chain 2–8 °C'], 'dp.pod': ['Xác nhận nhận hàng', 'Proof of delivery'], 'dp.podText': ['{by} đã nhận ngày {date}', 'Received by {by} on {date}'], 'dp.noPod': ['Chưa có xác nhận nhận hàng', 'No proof of delivery yet'],
    'dp.orderInvoices': ['Hóa đơn của đơn hàng', 'Invoices for this order'], 'dp.reorder': ['Đặt lại đơn này', 'Reorder'], 'dp.reordered': ['Đã đưa {n} sản phẩm vào giỏ, bỏ qua {skipped} sản phẩm tạm ngừng', '{n} products added to the cart, {skipped} unavailable ones skipped'],
    'dp.ordersSub': ['Đơn hàng của đại lý, do bạn đặt trên cổng hoặc do nhân viên kinh doanh lập.', 'Your orders, placed here or entered by your sales contact.'],
    'dp.invSub': ['Hóa đơn, sao kê công nợ và hướng dẫn thanh toán. Cổng đại lý không thực hiện thanh toán trực tuyến.', 'Invoices, your statement and payment instructions. The portal does not take online payments.'],
    'dp.overdue': ['Quá hạn', 'Overdue'], 'dp.nextDue': ['Hạn gần nhất', 'Next due date'], 'dp.tab.invoices': ['Hóa đơn', 'Invoices'], 'dp.tab.statement': ['Sao kê', 'Statement'], 'dp.tab.pay': ['Hướng dẫn thanh toán', 'How to pay'],
    'dp.download': ['Tải về', 'Download'], 'dp.downloadPlaceholder': ['Bản mẫu: hóa đơn điện tử {no} sẽ được tải về dưới dạng PDF.', 'Prototype: e-invoice {no} would download as a PDF.'],
    'dp.stm.INVOICE': ['Hóa đơn', 'Invoice'], 'dp.stm.PAYMENT': ['Thanh toán', 'Payment'], 'dp.stmEmpty': ['Chưa có phát sinh', 'No movements yet'],
    'dp.pay.title': ['Chuyển khoản ngân hàng', 'Bank transfer'], 'dp.pay.bank': ['Ngân hàng', 'Bank'], 'dp.pay.accountNo': ['Số tài khoản', 'Account number'], 'dp.pay.beneficiary': ['Người thụ hưởng', 'Beneficiary'], 'dp.pay.memo': ['Nội dung chuyển khoản', 'Transfer memo'],
    'dp.pay.memoText': ['{code} thanh toán {invoice}', '{code} payment for {invoice}'], 'dp.pay.invoiceNo': ['số hóa đơn', 'invoice number'],
    'dp.pay.note': ['Khoản thanh toán được ghi nhận sau khi kế toán đối chiếu với sao kê ngân hàng, thường trong một ngày làm việc.', 'A payment shows here after accounting matches it to the bank statement, usually within one working day.'],
    'dp.pay.none': ['Thông tin tài khoản nhận tiền sẽ được đội ngũ {tenant} cung cấp.', 'Your {tenant} team will provide the receiving account details.'],
    'dp.loy.sub': ['Điểm thuộc về đại lý. Sổ điểm chỉ ghi thêm và số dư không bao giờ âm.', 'Points belong to your dealer account. The ledger is append-only and the balance never goes negative.'],
    'dp.loy.balance': ['Số dư điểm', 'Point balance'], 'dp.loy.lifetime': ['Điểm tích lũy', 'Lifetime points'], 'dp.loy.tier': ['Hạng', 'Tier'], 'dp.loy.next': ['Còn {n} điểm để lên hạng {tier}', '{n} more points to reach {tier}'], 'dp.loy.top': ['Bạn đang ở hạng cao nhất', 'You are at the top tier'],
    'dp.loy.benefits': ['Quyền lợi có thể đổi', 'Benefits catalogue'], 'dp.loy.ledger': ['Sổ điểm', 'Points ledger'], 'dp.loy.redemptions': ['Yêu cầu đổi quyền lợi', 'Redemptions'], 'dp.loy.cost': ['{n} điểm', '{n} points'],
    'dp.loy.minTier': ['Từ hạng {tier}', 'From {tier} tier'], 'dp.loy.stock': ['Còn {n}', '{n} left'], 'dp.loy.redeem': ['Đổi quyền lợi', 'Redeem'], 'dp.loy.confirm': ['Đổi {n} điểm lấy "{benefit}"?', 'Redeem {n} points for "{benefit}"?'],
    'dp.loy.redeemed': ['Đã gửi yêu cầu đổi quyền lợi {no}', 'Redemption {no} requested'], 'dp.loy.ownerOnly': ['Chỉ chủ đại lý mới được đổi quyền lợi.', 'Only the dealer owner can redeem benefits.'],
    'dp.loy.notEnough': ['Chưa đủ điểm', 'Not enough points'], 'dp.loy.tierLocked': ['Chưa đạt hạng', 'Tier not reached'], 'dp.loy.noRedemptions': ['Chưa có yêu cầu đổi nào', 'No redemptions yet'],
    'dp.sup.sub': ['Gửi yêu cầu hoặc khiếu nại trực tiếp tới {tenant}. Khiếu nại chất lượng và phản ứng bất lợi luôn được chuyển cho bộ phận Đảm bảo chất lượng.', 'Send a request or complaint straight to {tenant}. Quality complaints and adverse events always go to Quality Assurance.'],
    'dp.sup.new': ['Gửi yêu cầu hoặc khiếu nại', 'New request or complaint'], 'dp.sup.adverse': ['Báo cáo phản ứng bất lợi', 'Report an adverse event'], 'dp.sup.cases': ['Yêu cầu của đại lý', 'Your requests'], 'dp.sup.none': ['Chưa có yêu cầu nào', 'No requests yet'],
    'dp.sup.reports': ['Báo cáo phản ứng bất lợi đã gửi', 'Adverse-event reports sent'], 'dp.sup.sent': ['Đã gửi yêu cầu {no}', 'Request {no} sent'],
    'dp.case.category': ['Phân loại', 'Category'], 'dp.case.subject': ['Tiêu đề', 'Subject'], 'dp.case.description': ['Mô tả chi tiết', 'Details'], 'dp.case.product': ['Sản phẩm (nếu có)', 'Product, if any'], 'dp.case.lot': ['Số lô (nếu có)', 'Lot, if any'],
    'dp.case.productReq': ['Sản phẩm', 'Product'], 'dp.case.lotReq': ['Số lô đã nhận', 'Lot you received'], 'dp.case.species': ['Loài vật nuôi', 'Species'], 'dp.case.signs': ['Triệu chứng', 'Clinical signs'], 'dp.case.affected': ['Số con bị ảnh hưởng', 'Animals affected'],
    'dp.case.died': ['Số con chết', 'Animals died'], 'dp.case.onset': ['Ngày xuất hiện', 'Onset date'], 'dp.case.outcome': ['Diễn biến', 'Outcome'], 'dp.case.adverseSubject': ['Phản ứng bất lợi: {product}', 'Adverse event: {product}'],
    'dp.case.lotHint': ['Chỉ hiển thị các lô đã giao cho đại lý.', 'Only lots delivered to you are listed.'], 'dp.case.respondBy': ['Dự kiến phản hồi trước', 'Expected response by'], 'dp.case.resolution': ['Cách giải quyết', 'Resolution'],
    'dp.case.qa': ['Kết luận của bộ phận chất lượng', 'Quality Assurance conclusion'], 'dp.case.routedQa': ['Yêu cầu đã được chuyển cho bộ phận Đảm bảo chất lượng.', 'This request was routed to Quality Assurance.'],
    'dp.case.comments': ['Trao đổi', 'Conversation'], 'dp.case.noComments': ['Chưa có trao đổi nào', 'No messages yet'], 'dp.case.addComment': ['Gửi trao đổi', 'Send message'], 'dp.case.commentText': ['Nội dung trao đổi', 'Your message'],
    'dp.case.handler': ['Người phụ trách', 'Handled by'], 'dp.case.unassigned': ['Đang phân công', 'Being assigned'],
    'dp.prof.sub': ['Thông tin đại lý, người liên hệ và đội ngũ phụ trách.', 'Your dealer details, contacts and account team.'], 'dp.prof.account': ['Thông tin đại lý', 'Dealer details'],
    'dp.prof.name': ['Tên đại lý', 'Dealer name'], 'dp.prof.code': ['Mã đại lý', 'Dealer code'], 'dp.prof.legalName': ['Tên pháp lý', 'Legal name'], 'dp.prof.taxId': ['Mã số thuế', 'Tax ID'], 'dp.prof.address': ['Địa chỉ', 'Address'],
    'dp.prof.terms': ['Thời hạn thanh toán', 'Payment terms'], 'dp.prof.credit': ['Hạn mức tín dụng', 'Credit limit'], 'dp.prof.since': ['Là đại lý từ', 'Dealer since'], 'dp.prof.class': ['Phân hạng', 'Classification'],
    'dp.prof.branches': ['Chi nhánh và điểm nhận hàng', 'Branches and delivery points'], 'dp.prof.headOffice': ['Trụ sở chính', 'Head office'],
    'dp.prof.branchNote': ['Liên hệ đội ngũ phụ trách để đăng ký thêm chi nhánh hoặc điểm nhận hàng.', 'Ask your account team to register another branch or delivery point.'],
    'dp.lic.title': ['Giấy chứng nhận đủ điều kiện buôn bán thuốc thú y', 'Veterinary trading license'], 'dp.lic.no': ['Số giấy chứng nhận', 'License number'], 'dp.lic.issuedBy': ['Cơ quan cấp', 'Issued by'], 'dp.lic.validTo': ['Hiệu lực đến', 'Valid until'],
    'dp.lic.expired': ['Giấy chứng nhận đã hết hiệu lực. Đơn hàng có thuốc kê đơn sẽ cần duyệt riêng cho đến khi bạn gửi giấy chứng nhận mới.', 'The license is no longer valid. Orders with prescription products need a separate approval until you send a renewed license.'],
    'dp.lic.soon': ['Giấy chứng nhận sẽ hết hạn sau {n} ngày. Hãy gửi bản gia hạn cho đội ngũ phụ trách.', 'The license expires in {n} days. Please send the renewal to your account team.'], 'dp.lic.none': ['Chưa có giấy chứng nhận trong hồ sơ', 'No license on file'],
    'dp.contacts': ['Người liên hệ', 'Contacts'], 'dp.contact.add': ['Thêm người liên hệ', 'Add contact'], 'dp.contact.edit': ['Sửa', 'Edit'], 'dp.contact.name': ['Họ tên', 'Full name'], 'dp.contact.role': ['Vai trò', 'Role'], 'dp.contact.phone': ['Điện thoại', 'Phone'],
    'dp.contact.email': ['Email', 'Email'], 'dp.contact.locale': ['Ngôn ngữ nhận tin', 'Language for messages'], 'dp.contact.consent': ['Đồng ý nhận liên lạc qua', 'Agrees to be contacted by'],
    'dp.contact.readOnly': ['Chỉ chủ đại lý mới được sửa người liên hệ và lựa chọn nhận liên lạc.', 'Only the dealer owner can change contacts and contact consent.'], 'dp.contact.saved': ['Đã lưu người liên hệ', 'Contact saved'],
    'dp.consent.phone': ['Gọi điện', 'Phone calls'], 'dp.consent.zalo': ['Zalo', 'Zalo'], 'dp.consent.email': ['Email', 'Email'], 'dp.consent.sms': ['SMS', 'SMS'], 'dp.lang.vi': ['Tiếng Việt', 'Vietnamese'], 'dp.lang.en': ['Tiếng Anh', 'English'],
    'dp.language': ['Ngôn ngữ của tôi', 'My language'], 'dp.languageSaved': ['Đã lưu ngôn ngữ vào hồ sơ của bạn', 'The language was saved to your profile'],
    'dp.team.title': ['Đội ngũ {tenant} của bạn', 'Your {tenant} team'],
    'dp.team.sub': ['Đại lý làm việc với cả một đội ngũ của {tenant}, không chỉ một cá nhân. Khi có thay đổi nhân sự, công ty sẽ thông báo và mọi cam kết với đại lý vẫn được tiếp tục.', 'You work with a whole team at {tenant}, not just one person. If people change, the company tells you and every commitment made to you carries on.'],
    'dp.team.PRIMARY': ['Phụ trách kinh doanh', 'Your sales contact'], 'dp.team.BACKUP': ['Phụ trách dự phòng', 'Backup contact'], 'dp.team.CUSTOMER_CARE': ['Chăm sóc đại lý', 'Dealer care'], 'dp.team.TECHNICAL_SUPPORT': ['Bác sĩ thú y kỹ thuật', 'Technical veterinarian'],
    'dp.team.AREA_MANAGER': ['Quản lý khu vực', 'Area manager'], 'dp.team.hotline': ['Tổng đài chăm sóc đại lý', 'Dealer care hotline'], 'dp.team.hotlineNo': ['1800 0000 (miễn cước, 7:30–17:00)', '1800 0000 (toll-free, 7:30–17:00)'],
    'ntf.dealerComment': ['Đại lý {dealer} vừa trao đổi thêm về yêu cầu {no}', 'Dealer {dealer} added a message to case {no}'],
    'err.PORTAL_LOT_UNKNOWN': ['Số lô này chưa từng được giao cho đại lý', 'This lot was never delivered to your account'],
    'err.PORTAL_TEXT_REQUIRED': ['Vui lòng nhập nội dung', 'Please enter a message'],
  });

  // ---- scoping: every dealer-owned read goes through own() ----------------
  const me = () => P.session.userId;
  const dealerId = () => { const m = P.activeMembership(); return m && m.type === 'DEALER' ? m.dealerAccountId || null : null; };
  const own = (collection, fn) => { const id = dealerId(); return id ? P.where(collection, (r) => r.dealerAccountId === id && (!fn || fn(r))) : []; };
  const ownOne = (collection, rowId) => own(collection, (r) => r.id === rowId)[0] || null;
  const account = () => { const id = dealerId(); return id ? P.get('dealerAccounts', id) || null : null; };

  const money = (n) => P.fmt.money(n);
  const tenantName = () => P.tenant().name || '';
  const product = (id) => P.get('products', id) || {};
  const pname = (id) => P.L(product(id).name) || id || '';
  const lotNo = (id) => (P.get('inventoryLots', id) || {}).lotNo || '';
  const go = (path) => P.go('#/dealer/' + path);
  const byNewest = (a, b) => P.collate((b.orderDate || '') + (b.createdAt || ''), (a.orderDate || '') + (a.createdAt || ''));
  const col = (key, label, render, align, value) => ({ key, label: () => P.t(label), render, align, value });
  const table = (key, rows, cols, opts) => UI.table(Object.assign({ key: 'dp:' + key, rows, cols, search: false, pageSize: 15 }, opts || {}));
  const card = (...kids) => h('div', { class: 'card' }, kids);
  const row = (...kids) => h('div', { class: 'card-row' }, kids);
  const title = (text) => h('div', { class: 'card-title' }, text);
  const small = (...text) => h('div', { class: 'muted', style: 'font-size:12px' }, text);
  const notFound = (path, key) => UI.page({ title: P.t('err.NOT_FOUND'), back: { href: '#/dealer/' + path, label: P.t(key) }, body: UI.empty(P.t('c.notFoundHint')) });
  const guarded = (render) => (params) => (account() ? render(params) : UI.page({ title: P.t('app.dealer'), body: UI.empty(P.t('dp.noAccount')) }));

  // ---- queries ------------------------------------------------------------
  const IN_PROGRESS = ['PENDING_APPROVAL', 'CONFIRMED', 'ALLOCATED', 'PARTIALLY_DELIVERED', 'DELIVERED', 'INVOICED'];
  const IN_TRANSIT = ['PLANNED', 'PICKING', 'DISPATCHED'];
  const DELIVERY_STEPS = ['PLANNED', 'PICKING', 'DISPATCHED', 'DELIVERED'];
  const ORDER_STEPS = ['CONFIRMED', 'ALLOCATED', 'DELIVERED', 'INVOICED', 'COMPLETED'];
  const RECALL_SHOWN = ['APPROVED', 'IN_EXECUTION', 'RECONCILING', 'CLOSED'];
  const orders = () => own('salesOrders', (o) => o.status !== 'DRAFT').sort(byNewest);
  const openInvoices = () => own('customerInvoices', (i) => ['POSTED', 'PARTIALLY_PAID'].includes(i.status));
  const outstanding = (i) => Math.round(i.total - (i.paid || 0));
  const isOverdue = (i) => ['POSTED', 'PARTIALLY_PAID'].includes(i.status) && i.dueDate < P.today();
  const loyaltyAccount = () => own('loyaltyAccounts')[0] || null;
  const license = () => own('dealerLicenses').sort((a, b) => P.collate(b.validTo, a.validTo))[0] || null;
  const feed = () => (svc.engage ? svc.engage.announcements(dealerId()) : []).map((a) => ({ id: a.id, category: a.category, title: P.L(a.title), body: P.L(a.body), at: a.publishedAt }));
  function latestDeliveries() {
    const map = {};
    for (const d of own('deliveries')) if (!map[d.salesOrderId] || (d.createdAt || '') > (map[d.salesOrderId].createdAt || '')) map[d.salesOrderId] = d;
    return map;
  }
  // only this dealer's slice of a recall leaves the record
  function recallNotice(id) {
    return (r) => {
      const mine = (r.dealers || []).filter((x) => x.dealerAccountId === id);
      return { id: r.id, no: r.no, title: r.title, mock: !!r.mock, status: r.status, productId: r.productId, lots: [...new Set(mine.map((x) => lotNo(x.lotId)))].join(', '), qty: P.sum(mine, 'shippedQty'), at: r.approvedAt || r.startedAt };
    };
  }
  const recalls = () => { const id = dealerId(); return id ? P.where('recalls', (r) => !r.mock && (r.dealerIds || []).includes(id) && RECALL_SHOWN.includes(r.status)).map(recallNotice(id)) : []; };
  function deliveredLots() {
    const lines = own('deliveries', (d) => d.status === 'DELIVERED').flatMap((d) => d.lines);
    return [...new Set(lines.map((l) => l.lotId))].map((id) => P.get('inventoryLots', id)).filter(Boolean);
  }
  const TEAM_ORDER = ['PRIMARY', 'BACKUP', 'CUSTOMER_CARE', 'TECHNICAL_SUPPORT', 'AREA_MANAGER'];
  const team = () => own('salesAssignments', (a) => a.status === 'ACTIVE' && TEAM_ORDER.includes(a.role)).sort((a, b) => TEAM_ORDER.indexOf(a.role) - TEAM_ORDER.indexOf(b.role)).map((a) => ({ role: a.role, user: P.user(a.assigneeUserId) || {} }));

  // ---- catalog and cart ---------------------------------------------------
  function catalogItem(p) {
    const price = svc.price.resolve(dealerId(), p.id);
    return { product: p, registration: svc.reg.registration(p.id) || null, orderable: svc.reg.valid(p.id), price: price.price, priceListName: price.priceListName };
  }
  const catalog = () => P.where('products', (p) => p.type === 'FINISHED' && p.status === 'ACTIVE').map(catalogItem);
  const cart = () => { const all = P.vs('dp.carts', {}); return (all[me()] = all[me()] || { key: P.id('idem'), qty: {}, note: '', requestedDate: '' }); };
  const cartCount = () => Object.keys(cart().qty).filter((id) => cart().qty[id] > 0).length;
  const cartLines = () => { const c = cart(); return catalog().filter((x) => c.qty[x.product.id] > 0).map((x) => ({ productId: x.product.id, qty: c.qty[x.product.id], price: x.price, discountPct: 0, taxPct: P.setting('defaultVatPct', 5), orderable: x.orderable })); };
  function addToCart(productId, qty) {
    const c = cart();
    c.qty[productId] = (c.qty[productId] || 0) + Math.max(1, Math.round(Number(qty) || 1));
    UI.toast(P.t('dp.added', { product: pname(productId) }));
    P.render();
  }

  // ---- write paths --------------------------------------------------------
  function rejectDraft(order, e) {
    P.update('salesOrders', order.id, { portalRejection: { code: e.code, params: e.params || null } });
    P.setStatus('salesOrders', order.id, 'CANCELLED', 'cancel', e.code);
    P.audit('PORTAL_ORDER_REJECTED', 'salesOrder', order.id, { code: e.code });
  }
  // prices and discounts are never taken from the browser: only product and quantity are sent
  function placeOrder(values, key) {
    P.requireCan('portal.order');
    const id = dealerId();
    if (!id) P.fail('NOT_FOUND');
    const lines = (values.lines || []).map((l) => ({ productId: l.productId, qty: l.qty }));
    const order = svc.sales.createOrder({ dealerAccountId: id, lines, requestedDate: values.requestedDate || null, note: values.note || null, source: 'PORTAL' }, key);
    if (order.dealerAccountId !== id) P.fail('NOT_FOUND');
    if (order.status !== 'DRAFT') return order;
    try { return svc.sales.confirm(order.id); } catch (e) {
      if (e.domain) rejectDraft(order, e);
      throw e;
    }
  }
  const CASE_FIELDS = ['category', 'subject', 'description', 'productId', 'lotId', 'species', 'clinicalSigns', 'animalsAffected', 'animalsDied', 'onsetDate', 'eventOutcome'];
  const pick = (vals, names) => names.reduce((out, n) => { if (vals[n] != null && vals[n] !== '') out[n] = vals[n]; return out; }, {});
  function raiseCase(vals) {
    P.requireCan('portal.case');
    const id = dealerId();
    if (!id) P.fail('NOT_FOUND');
    if (vals.lotId && !deliveredLots().some((l) => l.id === vals.lotId)) P.fail('PORTAL_LOT_UNKNOWN');
    return svc.engage.openCase(Object.assign(pick(vals, CASE_FIELDS), { dealerAccountId: id, source: 'PORTAL' }));
  }
  function addComment(caseId, text) {
    P.requireCan('portal.case');
    const c = ownOne('serviceCases', caseId);
    if (!c) P.fail('NOT_FOUND');
    if (c.status === 'CLOSED') P.fail('INVALID_TRANSITION', { from: P.ts(c.status), cmd: P.t('dp.case.addComment') });
    if (!String(text || '').trim()) P.fail('PORTAL_TEXT_REQUIRED');
    (c.comments = c.comments || []).push({ at: P.now(), by: me(), text: String(text).trim(), internal: false, source: 'PORTAL' });
    P.update('serviceCases', c.id, {});
    P.audit('PORTAL_CASE_COMMENT', 'serviceCase', c.id);
    P.notify(Object.assign({ key: 'ntf.dealerComment', params: { dealer: account().name, no: c.no }, link: P.href('serviceCase', c.id) }, c.assigneeUserId ? { to: c.assigneeUserId } : { role: 'DEALER_CARE' }));
    return c;
  }
  function redeem(benefitId, key) {
    P.requireCan('portal.redeem');
    return svc.loyalty.redeemBenefit({ dealerAccountId: dealerId(), benefitId, qty: 1, key });
  }
  const CONTACT_FIELDS = ['fullName', 'contactType', 'phone', 'email', 'preferredLocale', 'consent'];
  function saveContact(contactId, vals) {
    P.requireCan('portal.profile');
    const patch = Object.assign({ consent: [] }, pick(vals, CONTACT_FIELDS));
    if (!contactId) {
      const created = P.insert('dealerContacts', Object.assign(patch, { dealerAccountId: dealerId(), status: 'ACTIVE', isPrimary: false, isDecisionMaker: false }));
      P.audit('PORTAL_CONTACT_CREATED', 'dealerContact', created.id);
      return created;
    }
    const existing = ownOne('dealerContacts', contactId);
    if (!existing) P.fail('NOT_FOUND');
    const before = (existing.consent || []).join(',');
    P.update('dealerContacts', contactId, patch);
    P.audit('PORTAL_CONTACT_UPDATED', 'dealerContact', contactId, { consentBefore: before, consentAfter: patch.consent.join(',') });
    return existing;
  }
  function setLanguage(locale) {
    P.me().locale = locale;
    P.audit('LOCALE_CHANGED', 'user', me(), { locale });
    P.store.save();
    UI.toast(P.t('dp.languageSaved', null, locale));
    P.i18n.set(locale);
  }

  P.dealerPortal = { dealerId, own, ownOne, feed, recalls, catalog, cart, placeOrder, raiseCase, addComment, redeem, saveContact, team, notifications: () => P.where('notifications', (n) => n.userId === me()).map((n) => P.t(n.key, n.params)) };

  // ---- home ---------------------------------------------------------------
  const feedCard = (a) => card(row(title(a.title), UI.badge(a.category, null, a.category === 'RECALL_NOTICE' ? 'bad' : 'info')), h('p', { style: 'margin:6px 0' }, a.body), small(P.fmt.datetime(a.at)));
  function recallCard(r) {
    const closed = r.status === 'CLOSED', params = { product: pname(r.productId), lots: r.lots, qty: P.fmt.num(r.qty), tenant: tenantName() };
    return h('div', { class: 'note note-' + (closed ? 'info' : 'bad') },
      h('strong', null, r.no + ' — ' + (r.title || '')), ' ', r.mock ? UI.badge('MOCK', P.t('dp.recall.drill'), 'neutral') : null, ' ', closed ? UI.badge('CLOSED', P.t('dp.recall.closed'), 'good') : UI.badge(r.status),
      h('div', null, P.t(closed ? 'dp.recall.done' : 'dp.recall.text', params)));
  }
  const teamCard = (m) => card(title(m.user.name || ''), small(P.t('dp.team.' + m.role)), m.user.email ? small(m.user.email) : null);
  const hotlineCard = () => card(title(P.t('dp.team.hotline')), small(P.t('dp.team.hotlineNo')));
  function orderColumns(dls) {
    return [
      col('no', 'dp.col.no', (o) => UI.link(o.no, '#/dealer/orders/' + o.id)), col('orderDate', 'dp.col.date', (o) => P.fmt.date(o.orderDate)), col('total', 'dp.col.total', (o) => money(o.total), 'right'),
      col('status', 'dp.col.status', (o) => UI.badge(o.status)), col('delivery', 'dp.delivery', (o) => (dls[o.id] ? UI.badge(dls[o.id].status) : h('span', { class: 'muted' }, P.t('dp.notShipped')))),
    ];
  }
  function homePage() {
    const d = account(), all = orders(), dls = latestDeliveries(), open = openInvoices(), acc = loyaltyAccount(), pg = svc.loyalty ? svc.loyalty.program() : null;
    const overdue = P.sum(open.filter(isOverdue), outstanding), notices = recalls(), news = feed(), people = team();
    return UI.page({
      title: P.t('dp.welcome', { name: P.me().name || '' }), subtitle: P.t('dp.homeSub', { dealer: d.name, code: d.code }),
      body: [
        UI.stats(
          UI.stat(P.t('dp.openOrders'), all.filter((o) => IN_PROGRESS.includes(o.status)).length, null, 'info'), UI.stat(P.t('dp.inTransit'), own('deliveries', (x) => IN_TRANSIT.includes(x.status)).length),
          UI.stat(P.t('dp.points'), acc ? P.fmt.num(acc.balance) : '—', acc ? P.t('dp.tierHint', { tier: tierName(pg, acc.tier) }) : P.t('dp.notEnrolled')),
          UI.stat(P.t('dp.outstanding'), money(P.sum(open, outstanding)), overdue ? P.t('dp.overdueHint', { amount: money(overdue) }) : P.t('dp.noOverdue'), overdue ? 'bad' : null)),
        notices.length ? UI.section(P.t('dp.recalls'), notices.map(recallCard)) : null,
        UI.grid(2,
          UI.section(P.t('dp.feed', { tenant: tenantName() }), news.length ? news.map(feedCard) : UI.empty(P.t('dp.feedEmpty'))),
          h('div', null,
            UI.section(P.t('dp.recentOrders'), all.length ? table('home-orders', all.slice(0, 5), orderColumns(dls)) : UI.empty(P.t('dp.noOrders')), [UI.link(P.t('dp.allOrders'), '#/dealer/orders')]),
            UI.section(P.t('dp.team.title', { tenant: tenantName() }), [people.slice(0, 2).map(teamCard), hotlineCard()], [UI.link(P.t('c.details'), '#/dealer/profile')]))),
      ],
    });
  }

  // ---- catalog ------------------------------------------------------------
  function registrationCell(x) {
    const reg = x.registration;
    if (!reg) return P.t('dp.regNone');
    const left = P.daysBetween(P.today(), reg.validTo);
    return [reg.registrationNo, ' ', UI.badge(x.orderable ? (left <= 60 ? 'EXPIRING' : 'VALID') : 'EXPIRED'), ' ', h('span', { class: 'muted' }, P.t('dp.regValidTo', { date: P.fmt.date(reg.validTo) }))];
  }
  const productFacts = (x) => { const p = x.product; return UI.kv([
    [P.t('dp.reg'), registrationCell(x)], [P.t('dp.withdrawal'), p.withdrawalDays ? P.t('dp.days', { n: p.withdrawalDays }) : P.t('dp.noWithdrawal')], [P.t('dp.storage'), P.ts(p.storage)],
    [P.t('dp.ingredient'), [p.activeIngredient, p.strength].filter(Boolean).join(' ')], [P.t('dp.species'), P.industry.speciesText(p.species)], [P.t('dp.pack'), p.pack], [P.t('dp.priceList'), x.priceListName],
  ]); };
  const productTags = (p) => [p.prescription ? UI.badge('RX', P.t('dp.prescription'), 'info') : null, p.restricted ? UI.badge('RESTRICTED', P.t('dp.restricted'), 'warn') : null];
  const openLeaflet = (x) => UI.modal({ title: P.t('dp.leaflet') + ' — ' + P.L(x.product.name), body: [UI.note(P.t('dp.leafletNote')), productFacts(x)], footer: [UI.btn(P.t('c.close'), () => UI.close(), 'primary')] });
  function productCard(x) {
    const p = x.product;
    let qty = 1;
    const buy = x.orderable && P.can('portal.order')
      ? [h('input', { class: 'inp num', type: 'number', min: 1, value: 1, style: 'width:72px', 'aria-label': P.t('dp.col.qty'), oninput: (e) => { qty = e.target.value; } }), UI.btn(P.t('dp.addToCart'), () => addToCart(p.id, qty), 'primary')]
      : [];
    return card(
      row(title(P.L(p.name)), h('strong', null, money(x.price))),
      small(p.code + ' · ' + P.ts(p.dosageForm)), h('div', { class: 'actions', style: 'margin:6px 0' }, productTags(p)),
      productFacts(x),
      x.orderable ? null : UI.note(P.t('dp.notOrderable'), 'bad'),
      h('div', { class: 'actions', style: 'margin-top:10px' }, buy, UI.btn(P.t('dp.leaflet'), () => openLeaflet(x), 'ghost')));
  }
  function catalogPage() {
    const st = P.vs('dp.search', { q: '' });
    const q = P.norm(st.q);
    const rows = catalog().filter((x) => !q || P.norm([P.L(x.product.name), x.product.code, x.product.activeIngredient].join(' ')).includes(q));
    return UI.page({
      title: P.t('dp.nav.catalog'), subtitle: P.t('dp.catalogSub'),
      actions: [h('input', { class: 'inp search', type: 'search', placeholder: P.t('dp.search'), value: st.q, 'data-focus': 'dp.search', oninput: (e) => { st.q = e.target.value; P.keepFocus('dp.search', e.target); P.render(); } })],
      body: rows.length ? UI.grid(3, rows.map(productCard)) : UI.empty(P.t('dp.noProducts')),
    });
  }

  // ---- cart ---------------------------------------------------------------
  function setQty(productId, qty) {
    const n = Math.max(0, Math.round(Number(qty) || 0));
    if (n) cart().qty[productId] = n; else delete cart().qty[productId];
    P.render();
  }
  function submitCart() {
    const c = cart();
    let order = null;
    const ok = P.cmd('portal.order', () => { order = placeOrder({ lines: cartLines(), requestedDate: c.requestedDate, note: c.note }, c.key); });
    c.key = P.id('idem');
    if (!ok) return;
    Object.assign(c, { qty: {}, note: '', requestedDate: '' });
    const params = { no: order.no, tenant: tenantName() };
    UI.toast(order.status === 'CONFIRMED' ? P.t('dp.orderConfirmed', params) : P.t('dp.orderPending', params), order.status === 'CONFIRMED' ? 'good' : 'warn');
    go('orders/' + order.id);
    P.render();
  }
  function cartPage() {
    const c = cart(), lines = cartLines(), t = svc.sales.totals(lines), blocked = lines.some((l) => !l.orderable);
    if (!lines.length) return UI.page({ title: P.t('dp.cartTitle'), body: UI.section(null, UI.empty(P.t('dp.cartEmpty'), UI.link(P.t('dp.goCatalog'), '#/dealer/catalog'))) });
    const cols = [
      col('productId', 'dp.col.product', (l) => [pname(l.productId), l.orderable ? null : [' ', UI.badge('EXPIRED', P.t('dp.notOrderable'))]]), col('price', 'dp.col.price', (l) => money(l.price), 'right'),
      col('qty', 'dp.col.qty', (l) => h('input', { class: 'inp num', type: 'number', min: 0, style: 'width:90px', value: l.qty, onchange: (e) => setQty(l.productId, e.target.value) }), 'right'),
      col('amount', 'dp.col.amount', (l) => money(l.qty * l.price), 'right'), col('x', 'dp.remove', (l) => UI.btn(P.t('dp.remove'), () => setQty(l.productId, 0), 'ghost')),
    ];
    return UI.page({
      title: P.t('dp.cartTitle'), subtitle: P.t('dp.catalogSub'),
      body: [
        blocked ? UI.note(P.t('dp.cartBlocked'), 'bad') : null,
        UI.section(null, [table('cart', lines, cols, { pageSize: 50 }), h('div', { class: 'lines-foot' }, P.t('dp.totals', { subtotal: money(t.subtotal), tax: money(t.tax) }))]),
        UI.section(null, [
          h('div', { class: 'form-grid' },
            h('div', { class: 'field' }, h('label', null, P.t('dp.requestedDate')), h('input', { class: 'inp', type: 'date', value: c.requestedDate || '', oninput: (e) => { c.requestedDate = e.target.value; } })),
            h('div', { class: 'field' }, h('label', null, P.t('dp.orderNote')), h('input', { class: 'inp', value: c.note || '', oninput: (e) => { c.note = e.target.value; } }))),
          h('div', { class: 'card-row', style: 'margin-top:14px' }, h('div', null, h('span', { class: 'muted' }, P.t('dp.grandTotal') + ' '), h('strong', { style: 'font-size:20px' }, money(t.total))), UI.btn(P.t('dp.placeOrder'), submitCart, 'primary', { disabled: blocked })),
        ]),
      ],
    });
  }

  // ---- orders -------------------------------------------------------------
  const ordersPage = () => UI.page({ title: P.t('dp.nav.orders'), subtitle: P.t('dp.ordersSub'), actions: [P.can('portal.order') ? UI.btn(P.t('dp.goCatalog'), () => go('catalog'), 'primary') : null], body: UI.section(null, table('orders', orders(), orderColumns(latestDeliveries()), { search: true, onRow: (o) => go('orders/' + o.id) })) });
  const holdLine = (a) => h('li', null, P.t(P.i18n.has('dp.hold.' + a.type) ? 'dp.hold.' + a.type : 'dp.hold.OTHER'));
  function orderNotes(o) {
    const pending = P.where('approvalRequests', (a) => a.entityId === o.id && a.status === 'PENDING');
    if (o.status === 'PENDING_APPROVAL') return UI.note([h('strong', null, P.t('dp.pendingTitle')), h('ul', null, pending.map(holdLine))], 'warn');
    return o.status === 'CANCELLED' && o.portalRejection ? UI.note(P.t('dp.rejected', { reason: P.tAny(['err.' + o.portalRejection.code], o.portalRejection.params || undefined) }), 'bad') : null;
  }
  const deliveryLineCols = () => [col('productId', 'dp.col.product', (l) => pname(l.productId)), col('lotId', 'dp.col.lot', (l) => lotNo(l.lotId)), col('expiry', 'dp.col.expiry', (l) => P.fmt.date((P.get('inventoryLots', l.lotId) || {}).expiryDate)), col('qty', 'dp.col.qty', (l) => P.fmt.num(l.qty), 'right')];
  function deliveryPanel(d) {
    const pod = d.pod;
    return UI.section([d.no + ' ', UI.badge(d.status)], [
      DELIVERY_STEPS.includes(d.status) ? UI.stepper(DELIVERY_STEPS, d.status) : null,
      UI.kv([[P.t('dp.planned'), P.fmt.date(d.plannedDate)], [P.t('dp.shipped'), P.fmt.date(d.shippedAt)], [P.t('dp.delivered'), P.fmt.date(d.deliveredAt)], [P.t('dp.carrier'), d.carrier], [P.t('dp.vehicle'), d.vehicleNo], [P.t('dp.driver'), d.driverName], d.coldChain ? [P.t('dp.coldChain'), UI.yesno(true)] : null]),
      P.fleet && d.status === 'DISPATCHED' ? P.fleet.trackingView(d, true) : null,
      table('dl:' + d.id, d.lines, deliveryLineCols(), { pageSize: 50 }),
      UI.note([h('strong', null, P.t('dp.pod') + ': '), pod ? P.t('dp.podText', { by: pod.receivedBy || '', date: P.fmt.date(pod.at) }) + (pod.note ? ' — ' + pod.note : '') : P.t('dp.noPod')], pod ? 'good' : 'info'),
    ]);
  }
  function reorder(o) {
    const available = new Set(catalog().filter((x) => x.orderable).map((x) => x.product.id));
    const lines = o.lines.filter((l) => available.has(l.productId));
    for (const l of lines) cart().qty[l.productId] = l.qty;
    UI.toast(P.t('dp.reordered', { n: lines.length, skipped: o.lines.length - lines.length }), lines.length < o.lines.length ? 'warn' : 'good');
    go('cart');
    P.render();
  }
  const invoiceCols = () => [
    col('no', 'dp.col.no', (i) => i.no), col('date', 'dp.col.date', (i) => P.fmt.date(i.date)), col('dueDate', 'dp.col.due', (i) => [P.fmt.date(i.dueDate), isOverdue(i) ? [' ', UI.badge('OVERDUE')] : null]),
    col('total', 'dp.col.total', (i) => money(i.total), 'right'), col('paid', 'dp.col.paid', (i) => money(i.paid || 0), 'right'), col('outstanding', 'dp.col.outstanding', (i) => money(outstanding(i)), 'right'), col('status', 'dp.col.status', (i) => UI.badge(i.status)),
    col('x', 'dp.download', (i) => UI.btn(P.t('dp.download'), () => UI.toast(P.t('dp.downloadPlaceholder', { no: i.eInvoiceNo || i.no }), 'warn'), 'ghost')),
  ];
  function orderPage(p) {
    const o = ownOne('salesOrders', p.id);
    if (!o || o.status === 'DRAFT') return notFound('orders', 'dp.nav.orders');
    const dls = own('deliveries', (d) => d.salesOrderId === o.id), invs = own('customerInvoices', (i) => i.salesOrderId === o.id && i.status !== 'CANCELLED');
    const lineCols = [col('productId', 'dp.col.product', (l) => pname(l.productId)), col('qty', 'dp.col.qty', (l) => P.fmt.num(l.qty), 'right'), col('price', 'dp.col.price', (l) => money(l.price), 'right'), col('amount', 'dp.col.amount', (l) => money(l.qty * l.price * (1 - (l.discountPct || 0) / 100)), 'right')];
    return UI.page({
      title: [o.no, h('span', { class: 'head-tag' }, UI.badge(o.status))], subtitle: P.fmt.date(o.orderDate), back: { href: '#/dealer/orders', label: P.t('dp.nav.orders') },
      actions: [P.can('portal.order') ? UI.btn(P.t('dp.reorder'), () => reorder(o), 'primary') : null],
      body: [
        ORDER_STEPS.includes(o.status) ? UI.stepper(ORDER_STEPS, o.status) : null, orderNotes(o),
        UI.section(P.t('dp.orderLines'), [table('ol:' + o.id, o.lines, lineCols, { pageSize: 50 }), h('div', { class: 'lines-foot' }, P.t('dp.totals', { subtotal: money(o.subtotal - (o.discount || 0)), tax: money(o.tax) }) + ' · ' + P.t('dp.grandTotal') + ' ', h('strong', null, money(o.total)))]),
        h('h2', { style: 'margin:6px 0 10px' }, P.t('dp.tracking')), dls.length ? dls.map(deliveryPanel) : UI.section(null, UI.empty(P.t('dp.noDelivery'))),
        invs.length ? UI.section(P.t('dp.orderInvoices'), table('oi:' + o.id, invs, invoiceCols())) : null,
      ],
    });
  }

  // ---- invoices and payments ----------------------------------------------
  function statement() {
    const charges = own('customerInvoices', (i) => i.status !== 'CANCELLED').map((i) => ({ id: i.id, date: i.date, no: i.no, kind: 'INVOICE', debit: i.total, credit: 0 }));
    const payments = own('receipts', (r) => r.status === 'POSTED').map((r) => ({ id: r.id, date: r.date, no: r.no, kind: 'PAYMENT', debit: 0, credit: r.amount }));
    let balance = 0;
    return charges.concat(payments).sort((a, b) => P.collate(a.date + a.kind, b.date + b.kind)).map((x) => Object.assign(x, { balance: (balance += x.debit - x.credit) }));
  }
  function payTab(d) {
    const bank = P.find('bankAccounts', (b) => b.status === 'ACTIVE');
    if (!bank) return UI.note(P.t('dp.pay.none', { tenant: tenantName() }));
    return [
      UI.kv([[P.t('dp.pay.bank'), bank.bankName], [P.t('dp.pay.accountNo'), bank.accountNo], [P.t('dp.pay.beneficiary'), P.tenant().legalName || tenantName()], [P.t('dp.pay.memo'), P.t('dp.pay.memoText', { code: d.code, invoice: '<' + P.t('dp.pay.invoiceNo') + '>' })]]),
      h('div', { style: 'margin-top:12px' }, UI.note(P.t('dp.pay.note'))),
    ];
  }
  function invoicesPage() {
    const d = account(), all = own('customerInvoices', (i) => i.status !== 'CANCELLED').sort((a, b) => P.collate(b.date, a.date)), open = openInvoices();
    const overdue = P.sum(open.filter(isOverdue), outstanding), next = open.map((i) => i.dueDate).sort()[0], rows = statement();
    const stmCols = [col('date', 'dp.col.date', (x) => P.fmt.date(x.date)), col('no', 'dp.col.no', (x) => x.no), col('kind', 'dp.col.type', (x) => P.t('dp.stm.' + x.kind)), col('debit', 'dp.col.debit', (x) => (x.debit ? money(x.debit) : ''), 'right'), col('credit', 'dp.col.credit', (x) => (x.credit ? money(x.credit) : ''), 'right'), col('balance', 'dp.col.balance', (x) => money(x.balance), 'right')];
    return UI.page({
      title: P.t('dp.nav.invoices'), subtitle: P.t('dp.invSub'),
      body: [
        UI.stats(UI.stat(P.t('dp.outstanding'), money(P.sum(open, outstanding))), UI.stat(P.t('dp.overdue'), money(overdue), null, overdue ? 'bad' : null), UI.stat(P.t('dp.nextDue'), next ? P.fmt.date(next) : '—', null, 'info')),
        UI.tabs([
          { key: 'invoices', label: P.t('dp.tab.invoices'), count: all.length, render: () => UI.section(null, table('invoices', all, invoiceCols(), { rowClass: (i) => (isOverdue(i) ? 'row-bad' : '') })) },
          { key: 'statement', label: P.t('dp.tab.statement'), render: () => UI.section(null, table('statement', rows, stmCols, { pageSize: 50, empty: P.t('dp.stmEmpty') })) },
          { key: 'pay', label: P.t('dp.tab.pay'), render: () => UI.section(P.t('dp.pay.title'), payTab(d)) },
        ], 'dp.invoices'),
      ],
    });
  }

  // ---- loyalty ------------------------------------------------------------
  const tiersOf = (pg) => ((pg && pg.tiers) || []).slice().sort((a, b) => a.minPoints - b.minPoints);
  const tierRank = (pg, code) => tiersOf(pg).findIndex((t) => t.code === code);
  function tierName(pg, code) { const t = tiersOf(pg).find((x) => x.code === code); return t ? P.L(t.name) : code || ''; }
  function confirmRedeem(b) {
    UI.confirm({ title: P.t('dp.loy.redeem'), text: P.t('dp.loy.confirm', { n: P.fmt.num(b.pointsCost), benefit: P.L(b.name) }), yesLabel: P.t('dp.loy.redeem'),
      onYes: () => { const key = P.id('idem'); P.cmd('portal.redeem', () => { const r = redeem(b.id, key); UI.toast(P.t('dp.loy.redeemed', { no: r.no })); }); } });
  }
  function benefitCard(pg, acc) {
    return (b) => {
      const tierOk = !b.minTier || tierRank(pg, acc.tier) >= tierRank(pg, b.minTier), pointsOk = acc.balance >= b.pointsCost, inStock = b.stock == null || b.stock > 0;
      const action = !P.can('portal.redeem') ? null : tierOk && pointsOk && inStock ? UI.btn(P.t('dp.loy.redeem'), () => confirmRedeem(b), 'primary') : UI.badge('LOCKED', P.t(tierOk ? 'dp.loy.notEnough' : 'dp.loy.tierLocked'), 'neutral');
      return card(row(title(P.L(b.name)), h('strong', null, P.t('dp.loy.cost', { n: P.fmt.num(b.pointsCost) }))), small(P.L(b.description)),
        h('div', { class: 'actions', style: 'margin-top:8px' }, UI.badge(b.category, null, 'neutral'), b.minTier ? UI.badge('TIER', P.t('dp.loy.minTier', { tier: tierName(pg, b.minTier) }), 'info') : null, b.stock == null ? null : UI.badge('STOCK', P.t('dp.loy.stock', { n: b.stock }), 'neutral'), action));
    };
  }
  function loyaltyPage() {
    const acc = loyaltyAccount(), pg = svc.loyalty ? svc.loyalty.program() : null;
    if (!acc || !pg) return UI.page({ title: P.t('dp.nav.loyalty'), subtitle: P.t('dp.loy.sub'), body: UI.section(null, UI.empty(P.t('dp.notEnrolled'))) });
    const next = tiersOf(pg).find((t) => t.minPoints > acc.lifetimePoints);
    const ledger = own('loyaltyTransactions').sort((a, b) => (a.occurredAt < b.occurredAt ? 1 : -1)), redemptions = own('benefitRedemptions');
    const ledgerCols = [col('occurredAt', 'dp.col.date', (t) => P.fmt.date(t.occurredAt)), col('type', 'dp.col.type', (t) => UI.badge(t.type, null, t.points > 0 ? 'good' : 'neutral')), col('points', 'dp.col.points', (t) => (t.points > 0 ? '+' : '') + P.fmt.num(t.points), 'right'), col('balanceAfter', 'dp.col.balance', (t) => P.fmt.num(t.balanceAfter), 'right'), col('expiresAt', 'dp.col.expires', (t) => P.fmt.date(t.expiresAt)), col('note', 'dp.col.note', (t) => t.note || '')];
    const redCols = [col('no', 'dp.col.no', (r) => r.no), col('benefitId', 'dp.col.benefit', (r) => P.L((P.get('loyaltyBenefits', r.benefitId) || {}).name)), col('points', 'dp.col.points', (r) => P.fmt.num(r.points), 'right'), col('createdAt', 'dp.col.date', (r) => P.fmt.date(r.createdAt)), col('status', 'dp.col.status', (r) => UI.badge(r.status))];
    return UI.page({
      title: P.L(pg.name), subtitle: P.t('dp.loy.sub'),
      body: [
        UI.stats(UI.stat(P.t('dp.loy.balance'), P.fmt.num(acc.balance)), UI.stat(P.t('dp.loy.lifetime'), P.fmt.num(acc.lifetimePoints), null, 'info'), UI.stat(P.t('dp.loy.tier'), tierName(pg, acc.tier), next ? P.t('dp.loy.next', { n: P.fmt.num(next.minPoints - acc.lifetimePoints), tier: P.L(next.name) }) : P.t('dp.loy.top'))),
        P.can('portal.redeem') ? null : UI.note(P.t('dp.loy.ownerOnly')),
        UI.section(P.t('dp.loy.benefits'), UI.grid(3, P.where('loyaltyBenefits', (b) => b.status === 'ACTIVE').map(benefitCard(pg, acc)))),
        UI.grid(2, UI.section(P.t('dp.loy.ledger'), table('ledger', ledger, ledgerCols)), UI.section(P.t('dp.loy.redemptions'), table('redemptions', redemptions, redCols, { empty: P.t('dp.loy.noRedemptions') }))),
      ],
    });
  }

  // ---- support ------------------------------------------------------------
  const CATEGORIES = ['DELIVERY', 'ORDER', 'BILLING', 'PRODUCT_QUALITY', 'TECHNICAL', 'OTHER'];
  const needsLot = (v, vals) => (vals.category === 'PRODUCT_QUALITY' && !v ? 'COMPLAINT_NEEDS_LOT' : null);
  const productOptions = () => [...new Set(deliveredLots().map((l) => l.productId))].map((id) => ({ value: id, label: pname(id) }));
  const lotOptions = (vals) => deliveredLots().filter((l) => !vals.productId || l.productId === vals.productId).map((l) => ({ value: l.id, label: l.lotNo + ' — ' + pname(l.productId) }));
  const lotFields = (required) => [
    { name: 'productId', type: 'select', label: () => P.t(required ? 'dp.case.productReq' : 'dp.case.product'), options: productOptions, required, validate: required ? null : needsLot },
    { name: 'lotId', type: 'select', label: () => P.t(required ? 'dp.case.lotReq' : 'dp.case.lot'), options: lotOptions, required, validate: required ? null : needsLot, hint: () => P.t('dp.case.lotHint') },
  ];
  function submitCase(vals) {
    let created = null;
    const ok = P.cmd('portal.case', () => { created = raiseCase(vals); UI.toast(P.t('dp.sup.sent', { no: created.no })); });
    if (ok) { go('support/' + created.id); P.render(); }
  }
  const newCase = () => UI.formModal({ title: P.t('dp.sup.new'), submitLabel: P.t('dp.sup.new'), onSubmit: submitCase, fields: [
    { name: 'category', type: 'select', label: () => P.t('dp.case.category'), options: CATEGORIES, required: true, default: 'DELIVERY' }, { name: 'subject', label: () => P.t('dp.case.subject'), required: true },
    { name: 'description', type: 'textarea', label: () => P.t('dp.case.description') },
  ].concat(lotFields(false)) });
  const newAdverse = () => UI.formModal({ title: P.t('dp.sup.adverse'), submitLabel: P.t('dp.sup.adverse'), intro: P.t('dp.case.routedQa'),
    onSubmit: (v) => submitCase(Object.assign({}, v, { category: 'ADVERSE_EVENT', subject: P.t('dp.case.adverseSubject', { product: pname(v.productId) }), description: v.clinicalSigns })),
    fields: lotFields(true).concat([
      { name: 'species', label: () => P.t('dp.case.species'), required: true }, { name: 'onsetDate', type: 'date', label: () => P.t('dp.case.onset') },
      { name: 'clinicalSigns', type: 'textarea', label: () => P.t('dp.case.signs'), required: true },
      { name: 'animalsAffected', type: 'number', min: 0, label: () => P.t('dp.case.affected') }, { name: 'animalsDied', type: 'number', min: 0, label: () => P.t('dp.case.died') },
      { name: 'eventOutcome', type: 'select', label: () => P.t('dp.case.outcome'), options: ['RECOVERED', 'RECOVERING', 'DIED', 'UNKNOWN'], required: true },
    ]) });
  function supportPage() {
    const cases = own('serviceCases').sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)), reports = own('adverseEventReports');
    const caseCols = [col('no', 'dp.col.no', (c) => c.no), col('category', 'dp.col.category', (c) => P.ts(c.category)), col('subject', 'dp.col.subject', (c) => c.subject), col('createdAt', 'dp.col.created', (c) => P.fmt.date(c.createdAt)), col('status', 'dp.col.status', (c) => UI.badge(c.status))];
    const reportCols = [col('no', 'dp.col.no', (r) => r.no), col('productId', 'dp.col.product', (r) => pname(r.productId)), col('lotId', 'dp.col.lot', (r) => lotNo(r.lotId)), col('createdAt', 'dp.col.created', (r) => P.fmt.date(r.createdAt)), col('status', 'dp.col.status', (r) => UI.badge(r.status))];
    const can = P.can('portal.case');
    return UI.page({
      title: P.t('dp.nav.support'), subtitle: P.t('dp.sup.sub', { tenant: tenantName() }),
      actions: can ? [UI.btn(P.t('dp.sup.adverse'), newAdverse), UI.btn('+ ' + P.t('dp.sup.new'), newCase, 'primary')] : [],
      body: [
        UI.section(P.t('dp.sup.cases'), table('cases', cases, caseCols, { empty: P.t('dp.sup.none'), onRow: (c) => go('support/' + c.id) })),
        reports.length ? UI.section(P.t('dp.sup.reports'), table('reports', reports, reportCols)) : null,
      ],
    });
  }
  function commentBox(c) {
    const draft = { text: '' };
    const send = () => { if (P.cmd('portal.comment', () => { addComment(c.id, draft.text); UI.toast(P.t('c.saved')); })) draft.text = ''; };
    return h('div', { style: 'margin-top:12px' }, h('label', { style: 'display:block;font-size:12px;font-weight:600;margin-bottom:3px' }, P.t('dp.case.commentText')), h('textarea', { class: 'inp', rows: 3, oninput: (e) => { draft.text = e.target.value; } }),
      h('div', { class: 'form-actions' }, UI.btn(P.t('dp.case.addComment'), send, 'primary')));
  }
  function casePage(p) {
    const c = ownOne('serviceCases', p.id);
    if (!c) return notFound('support', 'dp.nav.support');
    const visible = (c.comments || []).filter((x) => !x.internal && (x.text || x.key));
    return UI.page({
      title: [c.no + ' — ' + c.subject, h('span', { class: 'head-tag' }, UI.badge(c.status))], subtitle: P.ts(c.category), back: { href: '#/dealer/support', label: P.t('dp.nav.support') },
      body: [
        c.routedTo === 'QA' ? UI.note(P.t('dp.case.routedQa'), 'warn') : null,
        UI.section(null, UI.kv([
          [P.t('dp.col.created'), P.fmt.datetime(c.createdAt)], [P.t('dp.case.respondBy'), P.fmt.datetime(c.slaDueAt)], [P.t('dp.case.handler'), c.assigneeUserId ? P.userName(c.assigneeUserId) : P.t('dp.case.unassigned')],
          c.productId ? [P.t('dp.col.product'), pname(c.productId)] : null, c.lotId ? [P.t('dp.col.lot'), lotNo(c.lotId)] : null, [P.t('dp.case.description'), c.description],
          c.resolution ? [P.t('dp.case.resolution'), c.resolution] : null, c.qaConclusion ? [P.t('dp.case.qa'), c.qaConclusion] : null,
        ])),
        UI.section(P.t('dp.case.comments'), [
          visible.length ? UI.timeline(visible.slice().reverse().map((x) => ({ at: x.at, title: x.key ? P.t(x.key) : x.text, by: P.userName(x.by) }))) : UI.empty(P.t('dp.case.noComments')),
          c.status !== 'CLOSED' && P.can('portal.case') ? commentBox(c) : null,
        ]),
      ],
    });
  }

  // ---- profile ------------------------------------------------------------
  const CONSENTS = ['phone', 'zalo', 'email', 'sms'];
  const consentText = (c) => (c.consent || []).map((x) => P.t('dp.consent.' + x)).join(', ');
  const contactFields = () => [
    { name: 'fullName', label: () => P.t('dp.contact.name'), required: true }, { name: 'contactType', type: 'select', label: () => P.t('dp.contact.role'), options: ['OWNER', 'MANAGER', 'PURCHASING', 'ACCOUNTANT', 'TECHNICAL', 'OTHER'], required: true, default: 'OTHER' },
    { name: 'phone', label: () => P.t('dp.contact.phone') }, { name: 'email', label: () => P.t('dp.contact.email') },
    { name: 'preferredLocale', type: 'select', label: () => P.t('dp.contact.locale'), options: () => P.i18n.locales.map((l) => ({ value: l, label: P.t('dp.lang.' + l) })), required: true, default: 'vi' },
    { name: 'consent', type: 'multi', label: () => P.t('dp.contact.consent'), options: () => CONSENTS.map((x) => ({ value: x, label: P.t('dp.consent.' + x) })) },
  ];
  const contactDialog = (c) => UI.formModal({ title: P.t(c ? 'dp.contact.edit' : 'dp.contact.add'), fields: contactFields(), values: c ? Object.assign({}, c, { consent: (c.consent || []).slice() }) : {},
    onSubmit: (v) => P.cmd('portal.contact', () => { saveContact(c ? c.id : null, v); UI.toast(P.t('dp.contact.saved')); }) });
  function licensePanel() {
    const lic = license();
    if (!lic) return UI.section(P.t('dp.lic.title'), UI.note(P.t('dp.lic.none'), 'warn'));
    const left = P.daysBetween(P.today(), lic.validTo), valid = lic.status === 'VALID' && left >= 0;
    return UI.section(P.t('dp.lic.title'), [
      valid ? (left <= 60 ? UI.note(P.t('dp.lic.soon', { n: left }), 'warn') : null) : UI.note(P.t('dp.lic.expired'), 'bad'),
      UI.kv([[P.t('dp.lic.no'), lic.licenseNo], [P.t('dp.lic.issuedBy'), lic.issuedBy], [P.t('dp.lic.validTo'), P.fmt.date(lic.validTo)], [P.t('dp.col.status'), UI.badge(valid ? (left <= 60 ? 'EXPIRING' : 'VALID') : lic.status === 'VALID' ? 'EXPIRED' : lic.status)]]),
    ]);
  }
  function profilePage() {
    const d = account(), party = P.get('dealerParties', d.dealerPartyId) || {}, canEdit = P.can('portal.profile'), people = team();
    const contactCols = [
      col('fullName', 'dp.contact.name', (c) => c.fullName), col('contactType', 'dp.contact.role', (c) => P.ts(c.contactType)), col('phone', 'dp.contact.phone', (c) => c.phone || ''), col('email', 'dp.contact.email', (c) => c.email || ''),
      col('preferredLocale', 'dp.contact.locale', (c) => P.t('dp.lang.' + (c.preferredLocale || 'vi'))), col('consent', 'dp.contact.consent', consentText), canEdit ? col('x', 'dp.contact.edit', (c) => UI.btn(P.t('dp.contact.edit'), () => contactDialog(c), 'ghost')) : null,
    ];
    return UI.page({
      title: P.t('dp.nav.profile'), subtitle: P.t('dp.prof.sub'),
      body: [
        UI.grid(2,
          UI.section(P.t('dp.prof.account'), UI.kv([
            [P.t('dp.prof.name'), d.name], [P.t('dp.prof.code'), d.code], [P.t('dp.prof.legalName'), party.legalName], [P.t('dp.prof.taxId'), party.taxId], [P.t('dp.prof.address'), d.address], [P.t('dp.prof.class'), P.ts(d.classification)],
            [P.t('dp.prof.terms'), P.t('dp.days', { n: d.paymentTermDays == null ? 30 : d.paymentTermDays })], [P.t('dp.prof.credit'), money(d.creditLimit || 0)], [P.t('dp.prof.since'), P.fmt.date(d.onboardedAt)],
          ])),
          licensePanel()),
        UI.section(P.t('dp.contacts'), [canEdit ? null : UI.note(P.t('dp.contact.readOnly')), table('contacts', own('dealerContacts', (c) => c.status === 'ACTIVE'), contactCols)], canEdit ? [UI.btn('+ ' + P.t('dp.contact.add'), () => contactDialog(null), 'primary')] : null),
        UI.grid(2,
          UI.section(P.t('dp.prof.branches'), [card(title(P.t('dp.prof.headOffice')), small(d.address))].concat(own('dealerBranches', (b) => b.status === 'ACTIVE').map((b) => card(title(b.name), small(b.address), small(b.receiverName + '  ' + b.phone))), [small(P.t('dp.prof.branchNote'))])),
          UI.section(P.t('dp.language'), h('div', { class: 'actions' }, P.i18n.locales.map((l) => UI.btn(l === 'vi' ? 'Tiếng Việt' : 'English', () => setLanguage(l), l === P.locale ? 'primary' : ''))))),
        UI.section(P.t('dp.team.title', { tenant: tenantName() }), [h('p', { class: 'muted', style: 'margin-top:0' }, P.t('dp.team.sub', { tenant: tenantName() })), UI.grid(3, people.map(teamCard), hotlineCard())]),
      ],
    });
  }

  const READ = 'portal.read';
  const page = (path, render, nav, perm) => P.page({ app: 'dealer', path, perm: perm || READ, render: guarded(render), nav });
  page('', homePage, { section: 'tab', order: 1, label: 'dp.nav.home' });
  page('catalog', catalogPage, { section: 'tab', order: 2, label: 'dp.nav.catalog' });
  page('cart', cartPage, { section: 'tab', order: 3, label: () => { const n = dealerId() ? cartCount() : 0; return P.t('dp.nav.cart') + (n ? ' (' + n + ')' : ''); } }, 'portal.order');
  page('orders', ordersPage, { section: 'tab', order: 4, label: 'dp.nav.orders' });
  page('orders/:id', orderPage);
  page('invoices', invoicesPage, { section: 'tab', order: 5, label: 'dp.nav.invoices' });
  page('loyalty', loyaltyPage, { section: 'tab', order: 6, label: 'dp.nav.loyalty' });
  page('support', supportPage, { section: 'tab', order: 7, label: 'dp.nav.support' });
  page('support/:id', casePage);
  page('profile', profilePage, { section: 'tab', order: 8, label: 'dp.nav.profile' });
})(window.P);
