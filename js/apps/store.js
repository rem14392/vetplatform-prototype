// Store app (ADR 0005, proposed): a dealer shop's counter, stock with lots, farmers and credit book, for every brand it sells.
(function (P) {
  const UI = P.ui, h = P.h;

  P.i18n.add({
    'sto.tab.home': ['Tổng quan', 'Overview'], 'sto.tab.sell': ['Bán hàng', 'Sell'], 'sto.tab.stock': ['Kho', 'Stock'], 'sto.tab.credit': ['Sổ nợ', 'Credit book'], 'sto.tab.farmers': ['Khách hàng', 'Farmers'], 'sto.tab.reports': ['Báo cáo', 'Reports'],
    'sto.noShop': ['Đại lý này chưa dùng ứng dụng Cửa hàng.', 'This dealer does not use the Store app yet.'],
    'sto.home.sub': ['{shop} · {address}', '{shop} · {address}'],
    'sto.today': ['Doanh thu hôm nay', 'Takings today'], 'sto.todayN': ['{n} đơn bán', '{n} sales'], 'sto.owed': ['Khách đang nợ', 'Owed by farmers'], 'sto.owedN': ['{n} khách', '{n} farmers'],
    'sto.expiring': ['Lô sắp hết hạn', 'Lots expiring soon'], 'sto.within': ['trong {n} ngày', 'within {n} days'], 'sto.low': ['Hàng sắp hết', 'Running low'], 'sto.lowHint': ['dưới mức tối thiểu', 'below minimum'],
    'sto.attention': ['Cần chú ý', 'Needs attention'], 'sto.allGood': ['Không có gì cần xử lý', 'Nothing needs attention'],
    'sto.att.expired': ['{item}: lô {lot} đã hết hạn, còn {n} {unit}. Không bán được; cần trả hoặc hủy.', '{item}: lot {lot} has expired with {n} {unit} left. It cannot be sold; return or destroy it.'],
    'sto.att.soon': ['{item}: lô {lot} hết hạn ngày {date}, còn {n} {unit}', '{item}: lot {lot} expires on {date}, {n} {unit} left'],
    'sto.att.low': ['{item}: còn {n} {unit}, mức tối thiểu {min}', '{item}: {n} {unit} left, minimum {min}'],
    'sto.recent': ['Đơn bán gần đây', 'Recent sales'], 'sto.allSales': ['Xem tất cả đơn bán', 'All sales'], 'sto.newSale': ['Bán hàng', 'New sale'], 'sto.openPortal': ['Mở Cổng đại lý', 'Open the dealer portal'],
    'sto.walkIn': ['Khách lẻ', 'Walk-in customer'], 'sto.search': ['Tìm sản phẩm theo tên hoặc nhãn hàng', 'Find a product by name or brand'], 'sto.inStock': ['Còn {n}', '{n} in stock'], 'sto.out': ['Hết hàng', 'Out of stock'],
    'sto.rx': ['Thuốc kê đơn', 'Prescription'], 'sto.cart': ['Đơn đang bán', 'Current sale'], 'sto.cartEmpty': ['Chạm vào sản phẩm bên trái để thêm vào đơn.', 'Tap a product on the left to add it.'],
    'sto.lotPick': ['Lô {lot} · HSD {date}', 'Lot {lot} · exp. {date}'], 'sto.lotSplit': ['{n} lô, hết hạn sớm nhất bán trước', '{n} lots, earliest expiry first'],
    'sto.customer': ['Khách hàng', 'Customer'], 'sto.owes': ['đang nợ {amount}', 'owes {amount}'], 'sto.rxRef': ['Số đơn thuốc của bác sĩ thú y', 'Veterinary prescription number'], 'sto.rxHint': ['Đơn có thuốc kê đơn: cần ghi số đơn thuốc.', 'This sale has prescription drugs: record the prescription number.'],
    'sto.payment': ['Thanh toán', 'Payment'], 'sto.pay.CASH': ['Tiền mặt', 'Cash'], 'sto.pay.TRANSFER': ['Chuyển khoản', 'Transfer'], 'sto.pay.CREDIT': ['Ghi nợ', 'On credit'],
    'sto.total': ['Tổng cộng', 'Total'], 'sto.checkout': ['Thanh toán {amount}', 'Charge {amount}'], 'sto.sold': ['Đã bán, hóa đơn {no}', 'Sold, receipt {no}'],
    'sto.receipt': ['Hóa đơn bán lẻ {no}', 'Receipt {no}'], 'sto.cashier': ['Người bán', 'Sold by'], 'sto.receiptNote': ['Bản mẫu: hóa đơn được in hoặc gửi qua Zalo cho khách.', 'Prototype: the receipt is printed or sent to the customer by Zalo.'],
    'sto.another': ['Bán đơn mới', 'Next sale'], 'sto.col.item': ['Sản phẩm', 'Product'], 'sto.col.lot': ['Lô', 'Lot'], 'sto.col.expiry': ['Hạn dùng', 'Expiry'], 'sto.col.qty': ['SL', 'Qty'], 'sto.col.price': ['Đơn giá', 'Price'], 'sto.col.amount': ['Thành tiền', 'Amount'],
    'sto.col.onHand': ['Tồn bán được', 'Sellable stock'], 'sto.col.cover': ['Đủ bán', 'Cover'], 'sto.col.nearest': ['Hạn gần nhất', 'Nearest expiry'], 'sto.col.state': ['Tình trạng', 'Status'], 'sto.days': ['{n} ngày', '{n} days'],
    'sto.col.no': ['Số', 'No.'], 'sto.col.time': ['Thời gian', 'Time'], 'sto.col.total': ['Tổng', 'Total'], 'sto.col.farmer': ['Khách hàng', 'Farmer'], 'sto.col.raises': ['Nuôi', 'Raises'], 'sto.col.place': ['Nơi ở', 'Place'],
    'sto.col.balance': ['Đang nợ', 'Owed'], 'sto.col.oldest': ['Nợ lâu nhất', 'Oldest unpaid'], 'sto.col.lastBuy': ['Mua gần nhất', 'Last purchase'], 'sto.col.kind': ['Loại', 'Type'], 'sto.col.after': ['Còn nợ', 'Balance'], 'sto.col.reason': ['Lý do', 'Reason'], 'sto.col.ref': ['Chứng từ', 'Reference'],
    'sto.state.OK': ['Bình thường', 'OK'], 'sto.state.LOW': ['Sắp hết', 'Low'], 'sto.state.OUT': ['Hết hàng', 'Out'], 'sto.state.SOON': ['Sắp hết hạn', 'Expiring'], 'sto.state.EXPIRED': ['Hết hạn', 'Expired'],
    'sto.filter.ALL': ['Tất cả', 'All'], 'sto.filter.LOW': ['Sắp hết hàng', 'Running low'], 'sto.filter.SOON': ['Sắp hết hạn', 'Expiring'],
    'sto.stock.sub': ['Tồn kho theo lô. Lô hết hạn không được bán; bán theo hạn dùng sớm nhất trước.', 'Stock by lot. Expired lots cannot be sold; the earliest expiry sells first.'],
    'sto.item.lots': ['Các lô đang có', 'Lots on hand'], 'sto.item.moves': ['Nhập xuất gần đây', 'Recent movements'], 'sto.f.brand': ['Nhãn hàng', 'Brand'], 'sto.f.price': ['Giá bán lẻ', 'Retail price'], 'sto.f.cost': ['Giá nhập', 'Cost'],
    'sto.f.margin': ['Lãi gộp', 'Gross margin'], 'sto.f.min': ['Mức tồn tối thiểu', 'Minimum stock'], 'sto.f.source': ['Nguồn', 'Source'], 'sto.f.platform': ['Từ {tenant} qua nền tảng', 'From {tenant} through the platform'], 'sto.f.ownSupplier': ['Nhà cung cấp khác', 'Another supplier'],
    'sto.reason.RECEIVE': ['Nhập hàng', 'Received'], 'sto.reason.SALE': ['Bán', 'Sold'], 'sto.reason.ADJUST': ['Điều chỉnh', 'Adjusted'],
    'sto.credit.sub': ['Sổ ghi nợ của cửa hàng. Mỗi lần bán chịu hay thu nợ là một dòng mới; không sửa hay xóa dòng cũ.', 'The shop’s credit book. Every credit sale or repayment is a new line; old lines are never edited or deleted.'],
    'sto.credit.total': ['Tổng đang nợ', 'Total owed'], 'sto.credit.over30': ['Nợ quá 30 ngày', 'Owed over 30 days'], 'sto.collect': ['Thu nợ', 'Collect'], 'sto.collectTitle': ['Thu nợ của {name}', 'Collect from {name}'],
    'sto.collectIntro': ['{name} đang nợ {amount}.', '{name} owes {amount}.'], 'sto.f.amount': ['Số tiền thu', 'Amount collected'], 'sto.f.method': ['Hình thức', 'Method'], 'sto.collected': ['Đã ghi nhận thu {amount}', 'Recorded {amount} collected'],
    'sto.kind.SALE': ['Bán chịu', 'Credit sale'], 'sto.kind.PAYMENT': ['Trả nợ', 'Repayment'], 'sto.noDebt': ['Không có khách nào đang nợ', 'No farmer owes the shop anything'],
    'sto.farmers.sub': ['Khách hàng của cửa hàng. Thông tin này thuộc về cửa hàng và không chia sẻ cho nhà sản xuất.', 'The shop’s own customers. This stays with the shop and is never shared with manufacturers.'],
    'sto.addFarmer': ['Thêm khách hàng', 'Add farmer'], 'sto.f.name': ['Họ tên', 'Name'], 'sto.f.phone': ['Số điện thoại', 'Phone'], 'sto.f.place': ['Nơi ở', 'Place'], 'sto.f.raises': ['Nuôi gì, quy mô', 'Raises, and how many'],
    'sto.farmerAdded': ['Đã thêm {name}', '{name} added'], 'sto.farmer.book': ['Sổ nợ', 'Credit book'], 'sto.farmer.buys': ['Lịch sử mua', 'Purchases'],
    'sto.rep.sub': ['30 ngày gần nhất', 'Last 30 days'], 'sto.rep.revenue': ['Doanh thu', 'Revenue'], 'sto.rep.margin': ['Lãi gộp', 'Gross margin'], 'sto.rep.avg': ['Trung bình mỗi đơn', 'Average sale'],
    'sto.rep.daily': ['Doanh thu 14 ngày gần nhất', 'Takings, last 14 days'], 'sto.rep.top': ['Bán chạy nhất', 'Best sellers'], 'sto.rep.brand': ['Doanh thu theo nhãn hàng', 'Revenue by brand'], 'sto.rep.mix': ['Hình thức thanh toán', 'Payment methods'],
    'sto.sales.title': ['Đơn bán', 'Sales'],
    'sto.tab.share': ['Chia sẻ', 'Sharing'], 'sto.share.title': ['Chia sẻ dữ liệu với nhà sản xuất', 'Sharing data with manufacturers'],
    'sto.share.sub': ['Dữ liệu của cửa hàng thuộc về cửa hàng. Bạn tự chọn chia sẻ gì với từng nhà sản xuất, và có thể tắt bất cứ lúc nào.', 'The shop’s data belongs to the shop. You choose what to share with each manufacturer, and can switch it off at any time.'],
    'sto.share.sellOut': ['Số lượng bán ra hằng ngày', 'Daily sell-out quantities'], 'sto.share.value': ['Doanh thu bán ra', 'Sell-out value'], 'sto.share.stock': ['Mức tồn kho', 'Stock levels'],
    'sto.share.valueText': ['Doanh thu bán ra mỗi ngày của các sản phẩm {tenant} theo giá bán lẻ của cửa hàng. Chỉ chia sẻ được khi đang chia sẻ số lượng.', 'Daily takings for {tenant} products at the shop’s retail prices. Only available while quantities are shared.'],
    'sto.share.sellOutText': ['Tổng số lượng bán ra mỗi ngày của các sản phẩm {tenant}. Giúp {tenant} giao hàng kịp lúc và tư vấn đúng mặt hàng.', 'Daily quantities sold of {tenant} products. Helps {tenant} deliver on time and advise on the right products.'],
    'sto.share.stockText': ['Tồn kho hiện tại các sản phẩm {tenant} và số ngày đủ bán. Chỉ chia sẻ được khi đang chia sẻ số lượng.', 'Current stock of {tenant} products and days of cover. Only available while quantities are shared.'],
    'sto.share.never': ['Không bao giờ chia sẻ: khách hàng của cửa hàng, sổ nợ, giá nhập và hàng của nhãn khác.', 'Never shared: the shop’s farmers, credit book, cost prices and other brands.'],
    'sto.share.on': ['Đang chia sẻ', 'Shared'], 'sto.share.off': ['Không chia sẻ', 'Not shared'],
    'sto.share.turnOn': ['Bật chia sẻ', 'Start sharing'], 'sto.share.turnOff': ['Tắt chia sẻ', 'Stop sharing'],
    'sto.share.confirmOff': ['Ngừng chia sẻ {what} với {tenant}? Số liệu đã chia sẻ trước hôm nay vẫn được {tenant} giữ; từ nay không gửi thêm.', 'Stop sharing {what} with {tenant}? What was shared before today stays with {tenant}; nothing new is sent from now on.'],
    'sto.share.confirmOn': ['Bắt đầu chia sẻ {what} với {tenant}? Bạn có thể tắt lại bất cứ lúc nào.', 'Start sharing {what} with {tenant}? You can switch it off at any time.'],
    'sto.share.saved': ['Đã cập nhật lựa chọn chia sẻ với {tenant}', 'Sharing with {tenant} updated'], 'sto.share.history': ['Lịch sử thay đổi', 'History of changes'],
    'sto.share.ownerOnly': ['Chỉ chủ cửa hàng được thay đổi việc chia sẻ.', 'Only the shop owner can change sharing.'],
    'sto.col.changedAt': ['Thời điểm', 'When'], 'sto.col.changedBy': ['Người thay đổi', 'Changed by'],
    'err.STORE_SHARE_NEEDS_SELLOUT': ['Cần chia sẻ số lượng bán ra trước', 'Share sell-out quantities first'],
    'so.valueOff': ['Cửa hàng không chia sẻ doanh thu bán ra; chỉ có số lượng.', 'The shop does not share sell-out value; quantities only.'],
    'tab.sellOut': ['Bán ra và tồn kho', 'Sell-out and stock'],
    'sto.state.RECALLED': ['Đang thu hồi', 'Recalled'], 'sto.reason.RECALL': ['Tách riêng do thu hồi', 'Set aside for recall'],
    'sto.att.recall': ['Thu hồi {no}: {item}, lô {lot}. Ngừng bán; còn {n} khách đã mua chưa được liên hệ.', 'Recall {no}: {item}, lot {lot}. Stop selling; {n} farmers who bought it still need a call.'],
    'sto.att.incoming': ['Hàng đang về: phiếu giao {no}, {n} sản phẩm. Kiểm và nhập kho khi nhận.', 'Delivery {no} is on its way with {n} products. Check it and put it on the shelf when it arrives.'],
    'sto.reorder': ['Đặt hàng {n} sản phẩm sắp hết', 'Reorder {n} low products'], 'sto.reordered': ['Đã đưa {n} sản phẩm vào giỏ hàng của Cổng đại lý', '{n} products added to the dealer-portal cart'],
    'sto.rcv.title': ['Nhập hàng', 'Receive'], 'sto.rcv.sub': ['Hàng từ nhà sản xuất trên nền tảng về sẵn số lô, hạn dùng và số lượng. Kiểm đếm, sửa nếu thiếu, rồi xác nhận.', 'Deliveries from manufacturers on the platform arrive with lots, expiry and quantities filled in. Count, correct any shortfall, then confirm.'],
    'sto.rcv.from': ['Phiếu giao {no} từ {tenant}', 'Delivery {no} from {tenant}'], 'sto.rcv.status': ['{status} · {date}', '{status} · {date}'],
    'sto.rcv.shipped': ['Số lượng giao', 'Shipped'], 'sto.rcv.got': ['Thực nhận', 'Received'], 'sto.rcv.confirm': ['Xác nhận nhập kho', 'Confirm receipt'],
    'sto.rcv.done': ['Đã nhập kho phiếu {no}', 'Delivery {no} is on the shelf'], 'sto.rcv.diffDone': ['Đã nhập kho phiếu {no}, có chênh lệch; nhà sản xuất đã được báo', 'Delivery {no} received with a difference; the manufacturer has been told'],
    'sto.rcv.none': ['Không có hàng nào đang về', 'Nothing is on its way'], 'sto.rcv.recent': ['Đã nhập gần đây', 'Recently received'], 'sto.rcv.delivery': ['Phiếu giao', 'Delivery'], 'sto.rcv.lines': ['Số dòng', 'Lines'],
    'sto.rcv.diff': ['Có chênh lệch', 'Difference'], 'sto.rcv.full': ['Đủ hàng', 'Complete'], 'sto.rcv.manual': ['Nhập hàng nhà cung cấp khác', 'Receive from another supplier'],
    'sto.rcv.manualIntro': ['Dùng cho hàng không đi qua nền tảng. Ghi đúng số lô và hạn dùng in trên bao bì.', 'For goods that do not come through the platform. Record the lot and expiry printed on the pack.'],
    'sto.rcv.manualDone': ['Đã nhập kho', 'Received'], 'sto.f.supplier': ['Nhà cung cấp', 'Supplier'],
    'err.STORE_RECEIVE_QTY': ['Số thực nhận phải từ 0 đến {shipped}', 'Received must be between 0 and {shipped}'],
    'ntf.shopShort': ['{shop} nhận phiếu giao {no} có chênh lệch số lượng', '{shop} received delivery {no} with a quantity difference'],
    'sto.rc.title': ['Thu hồi', 'Recalls'], 'sto.rc.sub': ['Thông báo thu hồi từ nhà sản xuất. Cửa hàng thấy khách nào đã mua lô bị thu hồi; nhà sản xuất chỉ thấy số lượng đã liên hệ.', 'Recall notices from manufacturers. The shop sees which farmers bought the lot; the manufacturer sees only how many were contacted.'],
    'sto.rc.none': ['Không có thông báo thu hồi nào', 'No recall notices'], 'sto.rc.one': ['Thu hồi {no}', 'Recall {no}'], 'sto.rc.buyers': ['Khách đã mua', 'Farmers who bought it'], 'sto.rc.contacted': ['Đã liên hệ', 'Contacted'],
    'sto.rc.stop': ['Ngừng bán lô này ngay. Lý do: {reason}', 'Stop selling this lot now. Reason: {reason}'], 'sto.rc.onShelf': ['Còn trên kệ', 'Still on the shelf'], 'sto.rc.cannotSell': ['không bán được', 'cannot be sold'], 'sto.rc.cleared': ['đã tách riêng', 'set aside'],
    'sto.rc.walkIns': ['Đơn khách lẻ', 'Walk-in sales'], 'sto.rc.walkInsHint': ['không rõ người mua', 'buyer unknown'], 'sto.rc.farmers': ['Khách đã mua lô này', 'Farmers who bought this lot'],
    'sto.rc.private': ['Danh sách này chỉ cửa hàng thấy. Nhà sản xuất chỉ nhận số khách đã được liên hệ.', 'Only the shop sees this list. The manufacturer receives only the number of farmers contacted.'],
    'sto.rc.bought': ['Đã mua', 'Bought'], 'sto.rc.contact': ['Liên hệ', 'Contact'], 'sto.rc.notYet': ['Chưa liên hệ', 'Not yet'], 'sto.rc.action': ['Thao tác', 'Action'],
    'sto.rc.record': ['Ghi nhận liên hệ', 'Record contact'], 'sto.rc.again': ['Liên hệ lại', 'Contact again'], 'sto.rc.recorded': ['Đã ghi nhận liên hệ', 'Contact recorded'],
    'sto.rc.contactTitle': ['Liên hệ {name}', 'Contact {name}'], 'sto.rc.contactIntro': ['Số điện thoại {phone}. Đã mua {qty} đơn vị của lô bị thu hồi.', 'Phone {phone}. Bought {qty} units of the recalled lot.'],
    'sto.rc.method': ['Cách liên hệ', 'How'], 'sto.rc.note': ['Ghi chú', 'Note'], 'sto.rc.m.CALL': ['Gọi điện', 'Phone call'], 'sto.rc.m.ZALO': ['Nhắn Zalo', 'Zalo message'], 'sto.rc.m.VISIT': ['Đến tận nơi', 'Visit'],
    'sto.rc.setAside': ['Tách riêng {n} đơn vị', 'Set aside {n} units'], 'sto.rc.setAsideConfirm': ['Chuyển toàn bộ hàng của lô bị thu hồi ra khỏi kho bán? Hàng sẽ chờ nhà sản xuất nhận lại.', 'Move all stock of the recalled lot out of sellable stock? It waits for the manufacturer to collect it.'],
    'sto.rc.setAsideYes': ['Tách riêng', 'Set aside'], 'sto.rc.setAsideDone': ['Đã tách riêng hàng bị thu hồi', 'Recalled stock set aside'],
    'rc.shopFarmers': ['Nông dân đã liên hệ', 'Farmers contacted'],
    'so.onNote': ['{shop} chia sẻ tổng bán ra hằng ngày các sản phẩm {tenant} từ {date}. Không bao gồm khách hàng, giá nhập hay nhãn hàng khác của cửa hàng.', '{shop} shares daily sell-out of {tenant} products since {date}. It never includes the shop’s farmers, cost prices or other brands.'],
    'so.offNote': ['{shop} đã tắt chia sẻ bán ra ngày {date}. Số liệu chia sẻ đến ngày đó vẫn được giữ. Việc chia sẻ là tự nguyện; nếu cần trao đổi, nhờ chăm sóc đại lý liên hệ cửa hàng.', '{shop} stopped sharing sell-out on {date}. What was shared up to then is kept. Sharing is the shop’s choice; if it needs discussing, ask dealer care to talk to the shop.'],
    'so.stockOff': ['Cửa hàng không chia sẻ mức tồn kho.', 'The shop does not share stock levels.'],
    'so.value30': ['Bán ra 30 ngày', 'Sell-out, 30 days'], 'so.qty30': ['Số lượng bán ra', 'Units sold'], 'so.change': ['So với 14 ngày trước', 'Against the prior 14 days'],
    'so.atRisk': ['Sản phẩm sắp hết', 'Products running low'], 'so.atRiskHint': ['đủ bán dưới {n} ngày', 'under {n} days of cover'], 'so.lastSync': ['Cập nhật lần cuối', 'Last update'], 'so.daily': ['Mỗi ngày lúc 6:00', 'Daily at 6:00'],
    'so.byDay': ['Số lượng bán ra 14 ngày gần nhất', 'Units sold, last 14 days'], 'so.byProduct': ['Theo sản phẩm', 'By product'],
    'so.col.product': ['Sản phẩm', 'Product'], 'so.col.qty30': ['Bán 30 ngày', 'Sold, 30 days'], 'so.col.value30': ['Doanh thu bán ra', 'Sell-out value'], 'so.col.trend': ['Xu hướng 14 ngày', '14-day trend'],
    'so.col.onHand': ['Tồn tại cửa hàng', 'Shop stock'], 'so.col.cover': ['Đủ bán', 'Days of cover'], 'so.col.state': ['Tình trạng', 'Status'],
    'err.STORE_NO_SHOP': ['Đại lý này chưa dùng ứng dụng Cửa hàng', 'This dealer does not use the Store app'], 'err.STORE_CART_EMPTY': ['Chưa có sản phẩm nào trong đơn', 'The sale has no products'],
    'err.STORE_NOT_ENOUGH': ['{item} chỉ còn {n} trong các lô còn hạn', 'Only {n} of {item} left in unexpired lots'], 'err.STORE_RX_REQUIRED': ['{item} là thuốc kê đơn: cần ghi số đơn thuốc', '{item} needs a prescription: record its number'],
    'err.STORE_CREDIT_NEEDS_FARMER': ['Bán chịu cần chọn khách hàng', 'A credit sale needs a named farmer'],
    'gate.notShopTitle': ['Ứng dụng Cửa hàng dành cho người dùng của đại lý', 'The Store app is for dealer users'], 'gate.notShopText': ['Chọn một người dùng đại lý trên thanh bản mẫu để xem ứng dụng này.', 'Pick a dealer persona in the prototype bar to see this app.'],
  });

  P.roles.grant('DEALER_OWNER', ['store.*']);
  P.roles.grant('DEALER_STAFF', ['store.read', 'store.sell', 'store.credit', 'store.farmer', 'store.receive', 'store.recall']);

  const SOON_DAYS = 60;
  const PAYMENTS = ['CASH', 'TRANSFER', 'CREDIT'];
  const money = (n) => P.fmt.money(n);
  const go = (path) => P.go('#/store/' + path);
  const byExpiry = (a, b) => P.collate(a.expiry, b.expiry);
  const byNewest = (a, b) => P.collate(b.at, a.at);

  // ---- shop context: the active dealer membership names the shop ---------
  P.shop = () => {
    const m = P.activeMembership();
    if (!m || m.type !== 'DEALER') return null;
    return P.find('shops', (s) => s.links.some((l) => l.tenantId === m.tenantId && l.dealerAccountId === m.dealerAccountId)) || null;
  };
  const mine = (name, fn) => { const s = P.shop(); return s ? P.where(name, (r) => r.shopId === s.id && (!fn || fn(r))) : []; };
  const item = (id) => P.get('shopItems', id) || {};
  const iname = (id) => P.L(item(id).name);
  const unit = (id) => P.L(item(id).unit);
  const farmer = (id) => P.get('farmers', id) || null;
  const farmerName = (id) => (farmer(id) || {}).name || P.t('sto.walkIn');

  // ---- stock: lots are derived from the ledger, never stored -------------
  function stockIndex(shopId) {
    const index = new Map();
    const id = shopId || (P.shop() || {}).id;
    const byLot = P.groupBy(P.where('shopStockTx', (t) => t.shopId === id), (t) => t.itemId + '|' + t.lotNo);
    const recalled = recalledKeys(P.get('shops', id));
    for (const key in byLot) addLot(index, byLot[key], recalled.has(key));
    for (const lots of index.values()) lots.sort(byExpiry);
    return index;
  }
  function addLot(index, rows, recalled) {
    const lot = { itemId: rows[0].itemId, lotNo: rows[0].lotNo, expiry: rows[0].expiry, qty: P.sum(rows, 'qty'), recalled };
    if (lot.qty <= 0) return;
    if (!index.has(lot.itemId)) index.set(lot.itemId, []);
    index.get(lot.itemId).push(lot);
  }
  const sellable = (lot) => lot.expiry >= P.today() && !lot.recalled;
  const lotState = (lot) => (lot.recalled ? 'RECALLED' : lot.expiry < P.today() ? 'EXPIRED' : P.daysBetween(P.today(), lot.expiry) <= SOON_DAYS ? 'SOON' : 'OK');
  const onHand = (index, itemId) => P.sum((index.get(itemId) || []).filter(sellable), 'qty');
  function itemState(index, it) {
    const qty = onHand(index, it.id);
    if (qty <= 0) return 'OUT';
    if (qty < it.minStock) return 'LOW';
    return (index.get(it.id) || []).some((l) => lotState(l) === 'SOON') ? 'SOON' : 'OK';
  }
  const STATE_KIND = { OK: 'good', LOW: 'warn', OUT: 'bad', SOON: 'warn', EXPIRED: 'bad', RECALLED: 'bad' };
  const stateTag = (s) => UI.badge(s, P.t('sto.state.' + s), STATE_KIND[s]);
  function soldPerDay(itemId) {
    const since = new Date(Date.now() - 30 * 864e5).toISOString();
    return -P.sum(mine('shopStockTx', (t) => t.itemId === itemId && t.reason === 'SALE' && t.at >= since), 'qty') / 30;
  }

  // ---- credit book: append-only; balances are derived --------------------
  const entriesOf = (farmerId) => mine('creditEntries', (e) => e.farmerId === farmerId).sort((a, b) => P.collate(a.at, b.at));
  const balanceOf = (farmerId) => P.sum(entriesOf(farmerId), 'amount');
  // payments clear the oldest credit sales first
  function oldestUnpaidDays(farmerId) {
    const entries = entriesOf(farmerId);
    let paid = -P.sum(entries.filter((e) => e.amount < 0), 'amount');
    for (const e of entries.filter((x) => x.amount > 0)) {
      if (paid < e.amount) return P.daysBetween(e.at.slice(0, 10));
      paid -= e.amount;
    }
    return 0;
  }
  const debtors = () => mine('farmers').map((f) => ({ farmer: f, balance: balanceOf(f.id) })).filter((x) => x.balance > 0).sort((a, b) => b.balance - a.balance);

  // ---- commands -----------------------------------------------------------
  function allocate(index, itemId, qty) {
    const lots = (index.get(itemId) || []).filter(sellable);
    if (P.sum(lots, 'qty') < qty) P.fail('STORE_NOT_ENOUGH', { item: iname(itemId), n: P.sum(lots, 'qty') });
    const lines = [];
    let left = qty;
    for (const lot of lots) {
      if (!left) break;
      const take = Math.min(lot.qty, left);
      lines.push({ itemId, lotNo: lot.lotNo, expiry: lot.expiry, qty: take, price: item(itemId).price, cost: item(itemId).cost });
      left -= take;
    }
    return lines;
  }
  function sell(cart) {
    P.requireCan('store.sell');
    const shop = P.shop();
    if (!shop) P.fail('STORE_NO_SHOP');
    if (!cart.lines.length) P.fail('STORE_CART_EMPTY');
    const rx = cart.lines.find((l) => item(l.itemId).prescription);
    if (rx && !String(cart.rx || '').trim()) P.fail('STORE_RX_REQUIRED', { item: iname(rx.itemId) });
    if (cart.payment === 'CREDIT' && !cart.farmerId) P.fail('STORE_CREDIT_NEEDS_FARMER');
    const index = stockIndex();
    const lines = cart.lines.flatMap((l) => allocate(index, l.itemId, l.qty));
    const n = mine('retailSales').length + 1;
    const sale = P.insert('retailSales', { shopId: shop.id, no: 'BL-' + shop.id.slice(5).toUpperCase() + '-' + String(n).padStart(4, '0'), at: P.now(), farmerId: cart.farmerId || null, lines,
      total: P.sum(lines, (l) => l.qty * l.price), payment: cart.payment, rxRef: rx ? cart.rx.trim() : null, cashierId: P.session.userId, status: 'COMPLETED' });
    for (const l of lines) P.insert('shopStockTx', { shopId: shop.id, itemId: l.itemId, lotNo: l.lotNo, expiry: l.expiry, qty: -l.qty, reason: 'SALE', saleId: sale.id, at: sale.at, by: P.session.userId });
    if (cart.payment === 'CREDIT') P.insert('creditEntries', { shopId: shop.id, farmerId: cart.farmerId, amount: sale.total, kind: 'SALE', saleId: sale.id, at: sale.at, by: P.session.userId });
    P.audit('RETAIL_SALE', 'retailSale', sale.id, { total: sale.total, payment: sale.payment });
    return sale;
  }
  function collect(farmerId, amount, method) {
    P.requireCan('store.credit');
    const owed = balanceOf(farmerId);
    if (!(amount > 0) || amount > owed) P.fail('OVERPAYMENT', { outstanding: money(owed) });
    P.insert('creditEntries', { shopId: P.shop().id, farmerId, amount: -amount, kind: 'PAYMENT', method, at: P.now(), by: P.session.userId });
    P.audit('CREDIT_COLLECTED', 'farmer', farmerId, { amount });
  }
  P.storeCmd = { sell, collect, stockIndex, balanceOf, onHand };

  // ---- data sharing with manufacturers (RETAIL-003..005): opt-in per kind, revocable, history kept ----
  const SHARE_KINDS = ['sellOut', 'value', 'stock'];
  const LOW_COVER_DAYS = 14;
  const shopFor = (tenantId, dealerId) => P.find('shops', (s) => s.links.some((l) => l.tenantId === tenantId && l.dealerAccountId === dealerId)) || null;
  const shareHistory = (shopId, tenantId) => P.where('shopShares', (x) => x.shopId === shopId && x.tenantId === tenantId).sort((a, b) => P.collate(a.at, b.at));
  const currentShare = (shopId, tenantId) => shareHistory(shopId, tenantId).slice(-1)[0] || null;
  function sharedWindows(history, kind) {
    const wins = [];
    for (const x of history) {
      const open = wins.length && !wins[wins.length - 1][1];
      if (x[kind] && !open) wins.push([x.at, null]);
      if (!x[kind] && open) wins[wins.length - 1][1] = x.at;
    }
    return wins;
  }
  const inWindow = (wins, at) => wins.some(([from, to]) => at >= from && (!to || at < to));
  function sharing(tenantId, dealerId) {
    const shop = shopFor(tenantId, dealerId);
    const history = shop ? shareHistory(shop.id, tenantId) : [];
    const now = history.slice(-1)[0] || {};
    const lastOn = (kind) => { const w = sharedWindows(history, kind).slice(-1)[0]; return w ? { from: w[0], to: w[1] } : null; };
    return { shop, history, sellOut: !!now.sellOut, value: !!now.value, stock: !!now.stock, everValue: history.some((x) => x.value), sellOutSpan: lastOn('sellOut') };
  }
  // what the manufacturer receives: daily totals of its own products, never farmers, costs or other brands
  function sharedSellOut(tenantId, dealerId, days) {
    const s = sharing(tenantId, dealerId);
    if (!s.shop) return [];
    const wins = sharedWindows(s.history, 'sellOut'), valueWins = sharedWindows(s.history, 'value');
    const items = new Map(P.where('shopItems', (it) => it.shopId === s.shop.id && it.productRef && it.productRef.tenantId === tenantId).map((it) => [it.id, it]));
    const from = new Date(Date.now() - days * 864e5).toISOString();
    return P.where('retailSales', (x) => x.shopId === s.shop.id && x.at >= from && inWindow(wins, x.at))
      .flatMap((x) => x.lines.filter((l) => items.has(l.itemId)).map((l) => ({ date: x.at.slice(0, 10), productId: items.get(l.itemId).productRef.productId, itemId: l.itemId, qty: l.qty, value: inWindow(valueWins, x.at) ? l.qty * l.price : null })));
  }
  function sellOutReport(tenantId, dealerId) {
    const s = sharing(tenantId, dealerId);
    if (!s.shop) return null;
    const lines = sharedSellOut(tenantId, dealerId, 30), d14 = P.days(-14), d28 = P.days(-28);
    const index = s.stock ? stockIndex(s.shop.id) : null;
    const items = P.where('shopItems', (it) => it.shopId === s.shop.id && it.productRef && it.productRef.tenantId === tenantId);
    const rows = items.map((it) => {
      const mine30 = lines.filter((l) => l.itemId === it.id), perDay = P.sum(mine30, 'qty') / 30;
      const qty = index ? onHand(index, it.id) : null;
      const cover = qty == null ? null : perDay ? Math.floor(qty / perDay) : null;
      const state = qty == null ? null : qty <= 0 ? 'OUT' : (cover != null && cover < LOW_COVER_DAYS) || qty < it.minStock ? 'LOW' : 'OK';
      return { id: it.id, productId: it.productRef.productId, name: it.name, unit: it.unit, qty30: P.sum(mine30, 'qty'), value30: P.sum(mine30, 'value'),
        recent: P.sum(mine30.filter((l) => l.date >= d14), 'qty'), prior: P.sum(mine30.filter((l) => l.date >= d28 && l.date < d14), 'qty'), onHand: qty, cover, state };
    }).sort((a, b) => b.value30 - a.value30);
    const recent = P.sum(rows, 'recent'), prior = P.sum(rows, 'prior');
    return Object.assign(s, { rows, lines, value30: P.sum(rows, 'value30'), qty30: P.sum(rows, 'qty30'), recent, prior, change: prior ? (recent - prior) / prior : null, atRisk: rows.filter((r) => r.state === 'LOW' || r.state === 'OUT').length });
  }
  function setShare(tenantId, patch) {
    P.requireCan('store.share');
    const shop = P.shop();
    if (!shop || !shop.links.some((l) => l.tenantId === tenantId)) P.fail('STORE_NO_SHOP');
    const now = currentShare(shop.id, tenantId) || {};
    const next = Object.assign({ sellOut: !!now.sellOut, value: !!now.value, stock: !!now.stock }, patch);
    if ((patch.stock || patch.value) && !next.sellOut) P.fail('STORE_SHARE_NEEDS_SELLOUT');
    if (!next.sellOut) Object.assign(next, { value: false, stock: false });
    const flags = { sellOut: !!next.sellOut, value: !!next.value, stock: !!next.stock };
    const row = P.insert('shopShares', Object.assign({ shopId: shop.id, tenantId, at: P.now(), by: P.session.userId }, flags));
    P.audit('SHOP_SHARE_CHANGED', 'shop', shop.id, Object.assign({ tenantId }, flags));
    P.emit('ShopShareChanged', Object.assign({ shopId: shop.id, tenantId }, flags));
    return row;
  }
  P.svc.retail = { shopFor, sharing, sharedSellOut, sellOutReport, setShare, LOW_COVER_DAYS };

  // ---- receiving platform deliveries (screen 5): pre-filled with the manufacturer's lots ----
  const INBOUND = ['DISPATCHED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED'];
  const lotInfo = (lotId) => P.get('inventoryLots', lotId) || {};
  const myLinks = () => { const s = P.shop(); return s ? s.links.filter((l) => l.tenantId === P.session.tenantId) : []; };
  function incoming() {
    const shop = P.shop();
    if (!shop) return [];
    const done = new Set(P.where('shopReceipts', (r) => r.shopId === shop.id).map((r) => r.tenantId + '|' + r.deliveryId));
    const since = P.days(-60), dealers = new Set(myLinks().map((l) => l.dealerAccountId));
    return P.where('deliveries', (d) => dealers.has(d.dealerAccountId) && INBOUND.includes(d.status) && (d.shippedAt || d.plannedDate || '') >= since && !done.has(P.session.tenantId + '|' + d.id));
  }
  const itemFor = (shopId, productId) => P.find('shopItems', (it) => it.shopId === shopId && it.productRef && it.productRef.tenantId === P.session.tenantId && it.productRef.productId === productId);
  function newItem(shop, d, line) {
    const p = P.get('products', line.productId) || {}, so = P.get('salesOrders', d.salesOrderId) || { lines: [] };
    const cost = (so.lines.find((l) => l.productId === line.productId) || {}).price || p.listPrice || 0;
    return P.insert('shopItems', { shopId: shop.id, name: p.name || line.productId, brand: P.tenant().name, unit: P.L(p.pack) || p.uom || '', price: Math.round((cost * 1.25) / 1000) * 1000, cost,
      minStock: 5, prescription: !!p.prescription, status: 'ACTIVE', productRef: { tenantId: P.session.tenantId, productId: line.productId } });
  }
  function receiveDelivery(deliveryId, received) {
    P.requireCan('store.receive');
    const shop = P.shop(), d = incoming().find((x) => x.id === deliveryId);
    if (!shop || !d) P.fail('NOT_FOUND');
    const qtys = d.lines.map((l, i) => (received && received[i] != null ? Number(received[i]) : l.qty));
    d.lines.forEach((l, i) => { if (!(qtys[i] >= 0) || qtys[i] > l.qty) P.fail('STORE_RECEIVE_QTY', { shipped: l.qty }); });
    const lines = d.lines.map((l, i) => {
      const it = itemFor(shop.id, l.productId) || newItem(shop, d, l), lot = lotInfo(l.lotId);
      return { itemId: it.id, productId: l.productId, lotNo: lot.lotNo || l.lotId, expiry: lot.expiryDate, shipped: l.qty, received: qtys[i] };
    });
    const receipt = P.insert('shopReceipts', { shopId: shop.id, tenantId: P.session.tenantId, deliveryId: d.id, deliveryNo: d.no, lines, difference: lines.some((l) => l.received !== l.shipped), at: P.now(), by: P.session.userId });
    for (const l of lines.filter((x) => x.received > 0)) P.insert('shopStockTx', { shopId: shop.id, itemId: l.itemId, lotNo: l.lotNo, expiry: l.expiry, qty: l.received, reason: 'RECEIVE', receiptId: receipt.id, at: receipt.at, by: P.session.userId });
    P.audit('SHOP_RECEIPT', 'delivery', d.id, { difference: receipt.difference });
    if (receipt.difference) P.notify({ to: P.svc.dealer.activeAssignments(d.dealerAccountId).map((a) => a.assigneeUserId), key: 'ntf.shopShort', params: { shop: shop.name, no: d.no }, link: P.href('delivery', d.id) });
    return receipt;
  }
  function receiveManual(v) {
    P.requireCan('store.receive');
    const shop = P.shop(), it = item(v.itemId);
    if (!shop || it.shopId !== shop.id) P.fail('NOT_FOUND');
    if (!(v.qty > 0)) P.fail('MIN', { min: 1 });
    return P.insert('shopStockTx', { shopId: shop.id, itemId: it.id, lotNo: String(v.lotNo).trim(), expiry: v.expiry, qty: v.qty, reason: 'RECEIVE', note: v.supplier || '', at: P.now(), by: P.session.userId });
  }

  // ---- reorder: low stock fills the dealer-portal cart of the right manufacturer ----
  function reorderLines() {
    const index = stockIndex();
    return mine('shopItems', (it) => it.productRef && it.productRef.tenantId === P.session.tenantId && ['LOW', 'OUT'].includes(itemState(index, it)))
      .map((it) => ({ item: it, productId: it.productRef.productId, qty: Math.max(it.minStock * 2, Math.ceil(soldPerDay(it.id) * 30)) - onHand(index, it.id) }))
      .filter((x) => x.qty > 0);
  }
  function reorder() {
    P.requireCan('store.order');
    const lines = reorderLines(), cart = P.dealerPortal.cart();
    for (const l of lines) cart.qty[l.productId] = (cart.qty[l.productId] || 0) + l.qty;
    P.audit('SHOP_REORDER', 'shop', P.shop().id, { lines: lines.length });
    return lines.length;
  }

  // ---- recalls to farmer level (screen 6, RETAIL-009) ---------------------
  const RECALL_LIVE = ['APPROVED', 'IN_EXECUTION', 'RECONCILING', 'CLOSED'];
  const lotKeys = (items, lotNos) => new Set(items.flatMap((it) => lotNos.map((n) => it.id + '|' + n)));
  function recallView(shop, tenantId, r) {
    const lotNos = (r.lotIds || []).map((id) => lotInfo(id).lotNo).filter(Boolean);
    const items = P.where('shopItems', (it) => it.shopId === shop.id && it.productRef && it.productRef.tenantId === tenantId && it.productRef.productId === r.productId);
    const keys = lotKeys(items, lotNos);
    const hit = (s) => s.lines.filter((l) => keys.has(l.itemId + '|' + l.lotNo));
    const sales = P.where('retailSales', (s) => s.shopId === shop.id && hit(s).length);
    const contacts = P.where('recallContacts', (c) => c.shopId === shop.id && c.recallId === r.id);
    const byFarmer = P.groupBy(sales.filter((s) => s.farmerId), 'farmerId');
    const buyers = Object.keys(byFarmer).map((farmerId) => ({ id: farmerId, farmerId, qty: P.sum(byFarmer[farmerId].flatMap(hit), 'qty'), lastAt: byFarmer[farmerId].map((s) => s.at).sort().pop(),
      contact: contacts.filter((c) => c.farmerId === farmerId).sort((a, b) => P.collate(b.at, a.at))[0] || null }));
    return { id: r.id, recall: r, lotNos, items, keys, buyers, walkIns: sales.filter((s) => !s.farmerId).length, contacted: buyers.filter((b) => b.contact).length };
  }
  function shopRecalls(shop) {
    shop = shop || P.shop();
    if (!shop) return [];
    const dealers = new Set(shop.links.filter((l) => l.tenantId === P.session.tenantId).map((l) => l.dealerAccountId));
    return P.where('recalls', (r) => !r.mock && RECALL_LIVE.includes(r.status) && (r.dealerIds || []).some((id) => dealers.has(id)))
      .map((r) => recallView(shop, P.session.tenantId, r)).filter((v) => v.items.length);
  }
  const recalledKeys = (shop) => new Set(shopRecalls(shop).flatMap((v) => [...v.keys]));
  function setAside(recallId) {
    P.requireCan('store.recall');
    const shop = P.shop(), v = shopRecalls().find((x) => x.id === recallId);
    if (!v) P.fail('NOT_FOUND');
    const lots = [...stockIndex().values()].flat().filter((l) => v.keys.has(l.itemId + '|' + l.lotNo) && l.qty > 0);
    for (const l of lots) P.insert('shopStockTx', { shopId: shop.id, itemId: l.itemId, lotNo: l.lotNo, expiry: l.expiry, qty: -l.qty, reason: 'RECALL', recallId, at: P.now(), by: P.session.userId });
    P.audit('SHOP_RECALL_SET_ASIDE', 'recall', recallId, { qty: P.sum(lots, 'qty') });
    return P.sum(lots, 'qty');
  }
  function recordContact(recallId, farmerId, method, note) {
    P.requireCan('store.recall');
    const shop = P.shop(), v = shopRecalls().find((x) => x.id === recallId);
    if (!v || !v.buyers.some((b) => b.farmerId === farmerId)) P.fail('NOT_FOUND');
    const row = P.insert('recallContacts', { shopId: shop.id, recallId, farmerId, method, note: note || '', at: P.now(), by: P.session.userId });
    P.audit('SHOP_RECALL_CONTACT', 'recall', recallId, { method });
    return row;
  }
  // the manufacturer sees counts only, never who the farmers are
  function recallProgress(r, dealerId) {
    const shop = shopFor(P.session.tenantId, dealerId);
    if (!shop) return null;
    const v = recallView(shop, P.session.tenantId, r);
    return { affected: v.buyers.length, contacted: v.contacted, walkIns: v.walkIns };
  }
  Object.assign(P.svc.retail, { recallProgress });
  Object.assign(P.storeCmd, { incoming, receiveDelivery, receiveManual, reorderLines, reorder, shopRecalls, setAside, recordContact });

  const collectModal = (f) => UI.formModal({
    title: P.t('sto.collectTitle', { name: f.name }), intro: P.t('sto.collectIntro', { name: f.name, amount: money(balanceOf(f.id)) }), submitLabel: P.t('sto.collect'),
    fields: [{ name: 'amount', type: 'money', label: 'sto.f.amount', required: true, min: 1000, default: balanceOf(f.id) }, { name: 'method', type: 'select', label: 'sto.f.method', required: true, default: 'CASH', options: ['CASH', 'TRANSFER'].map((v) => ({ value: v, label: P.t('sto.pay.' + v) })) }],
    onSubmit: (v) => P.cmd('store.credit.collect', () => { collect(f.id, v.amount, v.method); UI.close(); UI.toast(P.t('sto.collected', { amount: money(v.amount) }), 'good'); }),
  });
  const farmerModal = () => UI.formModal({
    title: P.t('sto.addFarmer'), submitLabel: P.t('sto.addFarmer'),
    fields: [{ name: 'name', label: 'sto.f.name', required: true }, { name: 'phone', label: 'sto.f.phone' }, { name: 'place', label: 'sto.f.place' }, { name: 'raises', label: 'sto.f.raises', wide: true }],
    onSubmit: (v) => P.cmd('store.farmer.create', () => {
      P.requireCan('store.farmer');
      const f = P.insert('farmers', { shopId: P.shop().id, name: v.name.trim(), phone: v.phone || '', place: v.place || '', raises: v.raises || '' });
      P.audit('FARMER_ADDED', 'farmer', f.id);
      UI.close(); UI.toast(P.t('sto.farmerAdded', { name: f.name }), 'good');
    }),
  });

  // ---- pages --------------------------------------------------------------
  const noShop = () => UI.page({ title: P.t('app.store'), body: UI.section(null, UI.empty(P.t('sto.noShop'))) });
  const guarded = (render) => (params) => (P.shop() ? render(params) : noShop());
  const col = (key, label, render, align) => ({ key, label: () => P.t(label), render, align });
  const table = (key, rows, cols, opts) => UI.table(Object.assign({ key: 'sto:' + key, rows, cols, search: false, pageSize: 12 }, opts || {}));
  const saleCols = () => [col('no', 'sto.col.no', (s) => UI.link(s.no, '#/store/sales/' + s.id)), col('at', 'sto.col.time', (s) => P.fmt.datetime(s.at)), col('farmer', 'sto.col.farmer', (s) => farmerName(s.farmerId)),
    col('payment', 'sto.payment', (s) => P.t('sto.pay.' + s.payment)), col('total', 'sto.col.total', (s) => money(s.total), 'right')];

  function attention(index) {
    const notes = shopRecalls().filter((v) => v.recall.status !== 'CLOSED').map((v) => ({ kind: 'bad', text: P.t('sto.att.recall', { no: v.recall.no, item: pname(v.recall.productId), lot: v.lotNos.join(', '), n: v.buyers.length - v.contacted }), href: '#/store/recalls/' + v.id }));
    for (const d of incoming()) notes.push({ kind: 'info', text: P.t('sto.att.incoming', { no: d.no, n: d.lines.length }), href: '#/store/receive' });
    for (const it of mine('shopItems')) notes.push(...itemNotes(index, it));
    return notes;
  }
  function itemNotes(index, it) {
    const lots = index.get(it.id) || [], name = P.L(it.name), u = P.L(it.unit);
    const notes = lots.filter((l) => !['OK', 'RECALLED'].includes(lotState(l))).map((l) => ({ kind: lotState(l) === 'EXPIRED' ? 'bad' : 'warn', text: lotState(l) === 'EXPIRED'
      ? P.t('sto.att.expired', { item: name, lot: l.lotNo, n: l.qty, unit: u }) : P.t('sto.att.soon', { item: name, lot: l.lotNo, date: P.fmt.date(l.expiry), n: l.qty, unit: u }), href: '#/store/stock/' + it.id }));
    const qty = onHand(index, it.id);
    if (qty < it.minStock) notes.push({ kind: 'warn', text: P.t('sto.att.low', { item: name, n: qty, unit: u, min: it.minStock }), href: '#/store/stock/' + it.id });
    return notes;
  }

  function homePage() {
    const shop = P.shop(), index = stockIndex(), today = mine('retailSales', (s) => s.at.slice(0, 10) === P.today());
    const owing = debtors(), notes = attention(index);
    const soon = [...index.values()].flat().filter((l) => lotState(l) === 'SOON').length;
    const low = mine('shopItems').filter((it) => onHand(index, it.id) < it.minStock).length;
    return UI.page({ title: shop.name, subtitle: P.t('sto.home.sub', { shop: P.t('app.store'), address: shop.address }),
      actions: [P.can('store.sell') ? UI.btn(P.t('sto.newSale'), () => go('sell'), 'primary') : null, UI.btn(P.t('sto.openPortal'), () => P.auth.switchApp('dealer'), 'ghost')],
      body: [
        UI.stats(UI.stat(P.t('sto.today'), money(P.sum(today, 'total')), P.t('sto.todayN', { n: today.length })), UI.stat(P.t('sto.owed'), money(P.sum(owing, 'balance')), P.t('sto.owedN', { n: owing.length }), owing.length ? 'warn' : null),
          UI.stat(P.t('sto.expiring'), String(soon), P.t('sto.within', { n: SOON_DAYS }), soon ? 'warn' : null), UI.stat(P.t('sto.low'), String(low), P.t('sto.lowHint'), low ? 'warn' : null)),
        UI.section(P.t('sto.attention'), notes.length ? notes.slice(0, 8).map((n) => h('a', { class: 'card sto-note sto-note-' + n.kind, href: n.href }, n.text)) : UI.empty(P.t('sto.allGood'))),
        UI.section(P.t('sto.recent'), table('recent', mine('retailSales').sort(byNewest).slice(0, 5), saleCols()), [UI.link(P.t('sto.allSales'), '#/store/sales')]),
      ] });
  }

  const cartState = () => P.vs('sto.cart', { lines: [], farmerId: null, payment: 'CASH', rx: '' });
  function addToCart(cart, itemId) {
    const line = cart.lines.find((l) => l.itemId === itemId);
    if (line) line.qty += 1; else cart.lines.push({ itemId, qty: 1 });
    P.render();
  }
  function setQty(cart, line, qty) {
    if (qty <= 0) cart.lines.splice(cart.lines.indexOf(line), 1); else line.qty = qty;
    P.render();
  }
  function productTile(index, cart, it) {
    const qty = onHand(index, it.id);
    return h('button', { type: 'button', class: 'sto-tile', disabled: qty <= 0, onclick: () => addToCart(cart, it.id) },
      h('strong', null, P.L(it.name)), h('span', { class: 'muted' }, it.brand),
      h('span', { class: 'sto-tile-foot' }, h('b', null, money(it.price)), it.prescription ? UI.badge('RX', P.t('sto.rx'), 'info') : null, h('span', { class: qty > 0 ? 'muted' : 'sto-out' }, qty > 0 ? P.t('sto.inStock', { n: qty }) : P.t('sto.out'))));
  }
  function cartLine(index, cart, line) {
    const lots = (index.get(line.itemId) || []).filter(sellable);
    const first = lots[0];
    return h('div', { class: 'sto-line' },
      h('div', null, h('strong', null, iname(line.itemId)),
        h('div', { class: 'muted' }, first ? (line.qty > first.qty ? P.t('sto.lotSplit', { n: 2 }) : P.t('sto.lotPick', { lot: first.lotNo, date: P.fmt.date(first.expiry) })) : '')),
      h('div', { class: 'sto-qty' }, UI.btn('−', () => setQty(cart, line, line.qty - 1), 'ghost', { 'aria-label': '−' }), h('span', null, String(line.qty)), UI.btn('+', () => setQty(cart, line, line.qty + 1), 'ghost', { 'aria-label': '+' })),
      h('b', { class: 'sto-amt' }, money(line.qty * item(line.itemId).price)));
  }
  function sellPage() {
    const index = stockIndex(), cart = cartState(), q = P.norm(P.vs('sto.q', ''));
    const items = mine('shopItems').filter((it) => !q || P.norm(P.L(it.name) + ' ' + it.brand).includes(q));
    const total = P.sum(cart.lines, (l) => l.qty * item(l.itemId).price);
    const needsRx = cart.lines.some((l) => item(l.itemId).prescription);
    const checkout = () => P.cmd('store.sell', () => {
      const sale = sell(cart);
      P.vsSet('sto.cart', { lines: [], farmerId: null, payment: 'CASH', rx: '' });
      UI.toast(P.t('sto.sold', { no: sale.no }), 'good');
      go('sales/' + sale.id);
    });
    return UI.page({ title: P.t('sto.tab.sell'), body: h('div', { class: 'sto-sell' },
      h('div', null,
        h('input', { class: 'inp', type: 'search', placeholder: P.t('sto.search'), 'aria-label': P.t('sto.search'), value: P.vs('sto.q', ''), 'data-focus': 'sto.q', oninput: (e) => { P.vsSet('sto.q', e.target.value); P.keepFocus('sto.q', e.target); P.render(); } }),
        h('div', { class: 'sto-tiles' }, items.map((it) => productTile(index, cart, it)))),
      h('div', { class: 'card sto-cart' },
        h('div', { class: 'card-title' }, P.t('sto.cart')),
        cart.lines.length ? cart.lines.map((l) => cartLine(index, cart, l)) : h('p', { class: 'muted' }, P.t('sto.cartEmpty')),
        h('label', { class: 'field' }, h('span', { class: 'si-label' }, P.t('sto.customer')),
          h('select', { class: 'inp', onchange: (e) => { cart.farmerId = e.target.value || null; if (!cart.farmerId && cart.payment === 'CREDIT') cart.payment = 'CASH'; P.render(); } },
            h('option', { value: '' }, P.t('sto.walkIn')),
            mine('farmers').map((f) => { const owed = balanceOf(f.id); return h('option', { value: f.id, selected: f.id === cart.farmerId }, f.name + (owed > 0 ? ' — ' + P.t('sto.owes', { amount: money(owed) }) : '')); }))),
        needsRx ? h('label', { class: 'field' }, h('span', { class: 'si-label' }, P.t('sto.rxRef')), h('input', { class: 'inp', value: cart.rx, 'data-focus': 'sto.rx', oninput: (e) => { cart.rx = e.target.value; } }), h('small', { class: 'muted' }, P.t('sto.rxHint'))) : null,
        h('div', { class: 'field' }, h('span', { class: 'si-label' }, P.t('sto.payment')),
          h('div', { class: 'seg', role: 'group', 'aria-label': P.t('sto.payment') }, PAYMENTS.map((p) => h('button', { type: 'button', class: p === cart.payment ? 'on' : '', 'aria-pressed': p === cart.payment ? 'true' : 'false',
            disabled: p === 'CREDIT' && !cart.farmerId, onclick: () => { cart.payment = p; P.render(); } }, P.t('sto.pay.' + p))))),
        h('div', { class: 'sto-total' }, h('span', null, P.t('sto.total')), h('b', null, money(total))),
        UI.btn(P.t('sto.checkout', { amount: money(total) }), checkout, 'primary btn-big', { disabled: !cart.lines.length || !P.can('store.sell') }))) });
  }

  function salePage(p) {
    const s = P.shop(), sale = mine('retailSales', (x) => x.id === p.id)[0];
    if (!sale) return UI.page({ title: P.t('err.NOT_FOUND'), back: { href: '#/store/sales', label: P.t('sto.sales.title') }, body: UI.empty(P.t('c.notFoundHint')) });
    return UI.page({ title: P.t('sto.receipt', { no: sale.no }), subtitle: s.name + ' · ' + s.address, back: { href: '#/store/sales', label: P.t('sto.sales.title') },
      actions: [P.can('store.sell') ? UI.btn(P.t('sto.another'), () => go('sell'), 'primary') : null],
      body: [
        UI.section(null, UI.kv([[P.t('sto.col.time'), P.fmt.datetime(sale.at)], [P.t('sto.cashier'), P.userName(sale.cashierId)], [P.t('sto.customer'), farmerName(sale.farmerId)],
          [P.t('sto.payment'), P.t('sto.pay.' + sale.payment)], sale.rxRef ? [P.t('sto.rxRef'), sale.rxRef] : null])),
        UI.section(null, table('lines:' + sale.id, sale.lines, [col('item', 'sto.col.item', (l) => iname(l.itemId)), col('lot', 'sto.col.lot', (l) => l.lotNo), col('exp', 'sto.col.expiry', (l) => P.fmt.date(l.expiry)),
          col('qty', 'sto.col.qty', (l) => l.qty + ' ' + unit(l.itemId), 'right'), col('price', 'sto.col.price', (l) => money(l.price), 'right'), col('amt', 'sto.col.amount', (l) => money(l.qty * l.price), 'right')])),
        h('div', { class: 'sto-total' }, h('span', null, P.t('sto.total')), h('b', null, money(sale.total))),
        UI.note(P.t('sto.receiptNote')),
      ] });
  }
  const salesPage = () => UI.page({ title: P.t('sto.sales.title'), body: UI.section(null, table('sales', mine('retailSales').sort(byNewest), saleCols(), { search: true, onRow: (s) => go('sales/' + s.id) })) });

  function stockPage() {
    const index = stockIndex(), filter = P.vs('sto.stockFilter', 'ALL'), toOrder = reorderLines().length, inbound = incoming().length, recalls = shopRecalls().length;
    const rows = mine('shopItems').map((it) => ({ it, qty: onHand(index, it.id), state: itemState(index, it), nearest: (index.get(it.id) || []).find(sellable), perDay: soldPerDay(it.id) }))
      .filter((r) => filter === 'ALL' || (filter === 'LOW' ? ['LOW', 'OUT'].includes(r.state) : r.state === 'SOON'));
    return UI.page({ title: P.t('sto.tab.stock'), subtitle: P.t('sto.stock.sub'),
      actions: [P.can('store.order') && toOrder ? UI.btn(P.t('sto.reorder', { n: toOrder }), reorderNow, 'primary') : null, UI.btn(P.t('sto.rcv.title') + (inbound ? ' (' + inbound + ')' : ''), () => go('receive'), 'ghost'),
        recalls ? UI.btn(P.t('sto.rc.title') + ' (' + recalls + ')', () => go('recalls'), 'danger') : null],
      body: [
      h('div', { class: 'seg', role: 'group' }, ['ALL', 'LOW', 'SOON'].map((f) => h('button', { type: 'button', class: f === filter ? 'on' : '', 'aria-pressed': f === filter ? 'true' : 'false', onclick: () => { P.vsSet('sto.stockFilter', f); P.render(); } }, P.t('sto.filter.' + f)))),
      UI.section(null, table('stock', rows, [
        col('item', 'sto.col.item', (r) => h('span', null, P.L(r.it.name), h('small', { class: 'muted' }, ' · ' + r.it.brand))),
        col('qty', 'sto.col.onHand', (r) => r.qty + ' ' + P.L(r.it.unit), 'right'),
        col('cover', 'sto.col.cover', (r) => (r.perDay > 0 ? P.t('sto.days', { n: Math.floor(r.qty / r.perDay) }) : '—'), 'right'),
        col('nearest', 'sto.col.nearest', (r) => (r.nearest ? P.fmt.date(r.nearest.expiry) : '—')),
        col('state', 'sto.col.state', (r) => stateTag(r.state)),
      ], { onRow: (r) => go('stock/' + r.it.id) })),
    ] });
  }
  function stockItemPage(p) {
    const it = mine('shopItems', (x) => x.id === p.id)[0];
    if (!it) return UI.page({ title: P.t('err.NOT_FOUND'), back: { href: '#/store/stock', label: P.t('sto.tab.stock') }, body: UI.empty(P.t('c.notFoundHint')) });
    const lots = stockIndex().get(it.id) || [];
    const source = it.productRef ? P.t('sto.f.platform', { tenant: ((P.db.tenants || []).find((t) => t.id === it.productRef.tenantId) || {}).name || '' }) : P.t('sto.f.ownSupplier');
    return UI.page({ title: P.L(it.name), subtitle: it.brand, back: { href: '#/store/stock', label: P.t('sto.tab.stock') }, body: [
      UI.section(null, UI.kv([[P.t('sto.f.price'), money(it.price)], [P.t('sto.f.cost'), money(it.cost)], [P.t('sto.f.margin'), Math.round(((it.price - it.cost) / it.price) * 100) + '%'],
        [P.t('sto.f.min'), it.minStock + ' ' + P.L(it.unit)], [P.t('sto.f.source'), source], it.prescription ? [P.t('sto.rx'), UI.badge('RX', P.t('sto.rx'), 'info')] : null])),
      UI.section(P.t('sto.item.lots'), table('lots:' + it.id, lots, [col('lot', 'sto.col.lot', (l) => l.lotNo), col('exp', 'sto.col.expiry', (l) => P.fmt.date(l.expiry)), col('qty', 'sto.col.qty', (l) => l.qty + ' ' + P.L(it.unit), 'right'), col('state', 'sto.col.state', (l) => stateTag(lotState(l)))])),
      UI.section(P.t('sto.item.moves'), table('moves:' + it.id, mine('shopStockTx', (t) => t.itemId === it.id).sort(byNewest).slice(0, 20), [col('at', 'sto.col.time', (t) => P.fmt.datetime(t.at)), col('reason', 'sto.col.reason', (t) => P.t('sto.reason.' + t.reason)),
        col('lot', 'sto.col.lot', (t) => t.lotNo), col('qty', 'sto.col.qty', (t) => (t.qty > 0 ? '+' : '') + t.qty, 'right'), col('ref', 'sto.col.ref', (t) => (t.saleId ? UI.link((P.get('retailSales', t.saleId) || {}).no || '', '#/store/sales/' + t.saleId) : ''))])),
    ] });
  }

  function creditPage() {
    const owing = debtors();
    const over30 = owing.filter((x) => oldestUnpaidDays(x.farmer.id) > 30);
    return UI.page({ title: P.t('sto.tab.credit'), subtitle: P.t('sto.credit.sub'), body: [
      UI.stats(UI.stat(P.t('sto.credit.total'), money(P.sum(owing, 'balance')), P.t('sto.owedN', { n: owing.length })), UI.stat(P.t('sto.credit.over30'), money(P.sum(over30, 'balance')), P.t('sto.owedN', { n: over30.length }), over30.length ? 'warn' : null)),
      UI.section(null, table('credit', owing, [
        col('farmer', 'sto.col.farmer', (x) => UI.link(x.farmer.name, '#/store/farmers/' + x.farmer.id)), col('raises', 'sto.col.raises', (x) => P.L(x.farmer.raises)),
        col('balance', 'sto.col.balance', (x) => money(x.balance), 'right'), col('oldest', 'sto.col.oldest', (x) => { const d = oldestUnpaidDays(x.farmer.id); return UI.badge('AGE', P.t('sto.days', { n: d }), d > 30 ? 'warn' : 'neutral'); }),
        col('act', 'sto.collect', (x) => (P.can('store.credit') ? UI.btn(P.t('sto.collect'), () => collectModal(x.farmer), 'ghost') : '')),
      ], { empty: P.t('sto.noDebt') })),
    ] });
  }

  function farmersPage() {
    const sales = P.groupBy(mine('retailSales', (s) => s.farmerId), 'farmerId');
    const last = (id) => (sales[id] || []).reduce((m, s) => (s.at > m ? s.at : m), '');
    return UI.page({ title: P.t('sto.tab.farmers'), subtitle: P.t('sto.farmers.sub'), actions: [P.can('store.farmer') ? UI.btn('+ ' + P.t('sto.addFarmer'), farmerModal, 'primary') : null],
      body: UI.section(null, table('farmers', mine('farmers'), [
        col('name', 'sto.col.farmer', (f) => f.name), col('place', 'sto.col.place', (f) => f.place), col('raises', 'sto.col.raises', (f) => P.L(f.raises)),
        col('balance', 'sto.col.balance', (f) => { const b = balanceOf(f.id); return b > 0 ? money(b) : '—'; }, 'right'), col('last', 'sto.col.lastBuy', (f) => (last(f.id) ? P.fmt.date(last(f.id)) : '—')),
      ], { search: true, onRow: (f) => go('farmers/' + f.id) })) });
  }
  function farmerPage(p) {
    const f = mine('farmers', (x) => x.id === p.id)[0];
    if (!f) return UI.page({ title: P.t('err.NOT_FOUND'), back: { href: '#/store/farmers', label: P.t('sto.tab.farmers') }, body: UI.empty(P.t('c.notFoundHint')) });
    let running = 0;
    const book = entriesOf(f.id).map((e) => Object.assign({ after: (running += e.amount) }, e)).reverse();
    const owed = balanceOf(f.id);
    return UI.page({ title: f.name, subtitle: [f.place, P.L(f.raises)].filter(Boolean).join(' · '), back: { href: '#/store/farmers', label: P.t('sto.tab.farmers') },
      actions: [owed > 0 && P.can('store.credit') ? UI.btn(P.t('sto.collect'), () => collectModal(f), 'primary') : null],
      body: [
        UI.stats(UI.stat(P.t('sto.col.balance'), money(owed), owed > 0 ? P.t('sto.col.oldest') + ': ' + P.t('sto.days', { n: oldestUnpaidDays(f.id) }) : null, owed > 0 ? 'warn' : null)),
        UI.section(null, UI.kv([[P.t('sto.f.phone'), f.phone], [P.t('sto.f.place'), f.place], [P.t('sto.f.raises'), P.L(f.raises)]])),
        UI.section(P.t('sto.farmer.book'), table('book:' + f.id, book, [col('at', 'sto.col.time', (e) => P.fmt.datetime(e.at)), col('kind', 'sto.col.kind', (e) => P.t('sto.kind.' + e.kind)),
          col('ref', 'sto.col.ref', (e) => (e.saleId ? UI.link((P.get('retailSales', e.saleId) || {}).no || '', '#/store/sales/' + e.saleId) : P.t('sto.pay.' + (e.method || 'CASH')))),
          col('amount', 'sto.col.amount', (e) => money(e.amount), 'right'), col('after', 'sto.col.after', (e) => money(e.after), 'right')], { empty: P.t('sto.noDebt') })),
        UI.section(P.t('sto.farmer.buys'), table('buys:' + f.id, mine('retailSales', (s) => s.farmerId === f.id).sort(byNewest), saleCols())),
      ] });
  }

  function reportsPage() {
    const since = new Date(Date.now() - 30 * 864e5).toISOString();
    const sales = mine('retailSales', (s) => s.at >= since), lines = sales.flatMap((s) => s.lines);
    const revenue = P.sum(sales, 'total'), cost = P.sum(lines, (l) => l.qty * l.cost);
    const days = Array.from({ length: 14 }, (_, i) => P.days(i - 13));
    const byDay = P.groupBy(sales, (s) => s.at.slice(0, 10));
    const top = Object.entries(P.groupBy(lines, 'itemId')).map(([id, ls]) => ({ label: iname(id), value: P.sum(ls, (l) => l.qty * l.price) })).sort((a, b) => b.value - a.value).slice(0, 6);
    const brands = Object.entries(P.groupBy(lines, (l) => item(l.itemId).brand)).map(([b, ls]) => ({ label: b, value: P.sum(ls, (l) => l.qty * l.price) })).sort((a, b) => b.value - a.value);
    const mix = PAYMENTS.map((p) => ({ label: P.t('sto.pay.' + p), value: P.sum(sales.filter((s) => s.payment === p), 'total') }));
    return UI.page({ title: P.t('sto.tab.reports'), subtitle: P.t('sto.rep.sub'), body: [
      UI.stats(UI.stat(P.t('sto.rep.revenue'), money(revenue), P.t('sto.todayN', { n: sales.length })), UI.stat(P.t('sto.rep.margin'), money(revenue - cost), revenue ? Math.round(((revenue - cost) / revenue) * 100) + '%' : null),
        UI.stat(P.t('sto.rep.avg'), money(sales.length ? Math.round(revenue / sales.length) : 0)), UI.stat(P.t('sto.owed'), money(P.sum(debtors(), 'balance')))),
      UI.section(P.t('sto.rep.daily'), UI.bars(days.map((d) => ({ label: P.fmt.date(d).slice(0, 5), value: P.sum(byDay[d] || [], 'total') })), { fmt: money })),
      UI.grid(2, UI.section(P.t('sto.rep.top'), UI.bars(top, { fmt: money })), UI.section(P.t('sto.rep.brand'), UI.bars(brands, { fmt: money }))),
      UI.section(P.t('sto.rep.mix'), UI.bars(mix, { fmt: money })),
    ] });
  }


  function sharePage() {
    const shop = P.shop(), owner = P.can('store.share');
    const tenantName = (id) => ((P.db.tenants || []).find((t) => t.id === id) || {}).name || id;
    const toggle = (tenantId, kind, on) => UI.confirm({
      text: P.t(on ? 'sto.share.confirmOn' : 'sto.share.confirmOff', { what: P.t('sto.share.' + kind).toLowerCase(), tenant: tenantName(tenantId) }), danger: !on, yesLabel: P.t(on ? 'sto.share.turnOn' : 'sto.share.turnOff'),
      onYes: () => P.cmd('store.share.set', () => { P.svc.retail.setShare(tenantId, { [kind]: on }); UI.toast(P.t('sto.share.saved', { tenant: tenantName(tenantId) }), 'good'); P.render(); }),
    });
    const block = (link) => {
      const s = P.svc.retail.sharing(link.tenantId, link.dealerAccountId), tenant = tenantName(link.tenantId);
      const row = (kind) => h('div', { class: 'sto-share-row' },
        h('div', null, h('strong', null, P.t('sto.share.' + kind)), ' ', UI.badge(s[kind] ? 'YES' : 'NO', P.t(s[kind] ? 'sto.share.on' : 'sto.share.off'), s[kind] ? 'good' : 'neutral'), h('p', { class: 'muted' }, P.t('sto.share.' + kind + 'Text', { tenant }))),
        owner && (kind === 'sellOut' || s.sellOut) ? UI.btn(P.t(s[kind] ? 'sto.share.turnOff' : 'sto.share.turnOn'), () => toggle(link.tenantId, kind, !s[kind]), s[kind] ? 'ghost' : 'primary') : null);
      return UI.section(tenant, [SHARE_KINDS.map(row), UI.note(P.t('sto.share.never')),
        s.history.length ? h('div', null, h('h3', { class: 'form-heading' }, P.t('sto.share.history')), table('share:' + link.tenantId, s.history.slice().reverse(), [
          col('at', 'sto.col.changedAt', (x) => P.fmt.datetime(x.at)), col('by', 'sto.col.changedBy', (x) => P.userName(x.by)),
          col('sellOut', 'sto.share.sellOut', (x) => P.t(x.sellOut ? 'sto.share.on' : 'sto.share.off')), col('value', 'sto.share.value', (x) => P.t(x.value ? 'sto.share.on' : 'sto.share.off')), col('stock', 'sto.share.stock', (x) => P.t(x.stock ? 'sto.share.on' : 'sto.share.off'))])) : null]);
    };
    return UI.page({ title: P.t('sto.share.title'), subtitle: P.t('sto.share.sub'), body: [owner ? null : UI.note(P.t('sto.share.ownerOnly'), 'warn'), shop.links.map(block)] });
  }


  // ---- receive, reorder and recall screens --------------------------------
  const pname = (productId) => P.labelOf('products', productId);
  function receivePage() {
    const list = incoming(), can = P.can('store.receive');
    const done = mine('shopReceipts').filter((r) => r.lines.length).sort(byNewest).slice(0, 8);
    const card = (d) => {
      const qty = P.vs('sto.rcv:' + d.id, d.lines.map((l) => l.qty));
      return UI.section(P.t('sto.rcv.from', { no: d.no, tenant: P.tenant().name }), [
        h('p', { class: 'muted' }, P.t('sto.rcv.status', { status: P.ts(d.status), date: P.fmt.date(d.deliveredAt || d.shippedAt || d.plannedDate) })),
        table('rcv:' + d.id, d.lines.map((l, i) => Object.assign({ i }, l)), [
          col('item', 'sto.col.item', (l) => pname(l.productId)), col('lot', 'sto.col.lot', (l) => lotInfo(l.lotId).lotNo || '—'), col('expiry', 'sto.col.expiry', (l) => P.fmt.date(lotInfo(l.lotId).expiryDate)),
          col('shipped', 'sto.rcv.shipped', (l) => P.fmt.num(l.qty), 'right'),
          col('got', 'sto.rcv.got', (l) => (can ? h('input', { class: 'inp num', type: 'number', min: 0, max: l.qty, value: qty[l.i], style: 'width:84px', 'aria-label': P.t('sto.rcv.got'), oninput: (e) => { qty[l.i] = e.target.value === '' ? 0 : Number(e.target.value); } }) : P.fmt.num(l.qty)), 'right'),
        ]),
      ], can ? [UI.btn(P.t('sto.rcv.confirm'), () => P.cmd('store.receive', () => { const r = receiveDelivery(d.id, qty); UI.toast(P.t(r.difference ? 'sto.rcv.diffDone' : 'sto.rcv.done', { no: d.no }), r.difference ? 'warn' : 'good'); P.render(); }), 'primary')] : null);
    };
    return UI.page({ title: P.t('sto.rcv.title'), subtitle: P.t('sto.rcv.sub'), back: { href: '#/store/stock', label: P.t('sto.tab.stock') },
      actions: [can ? UI.btn(P.t('sto.rcv.manual'), manualModal, 'ghost') : null],
      body: [list.length ? list.map(card) : UI.section(null, UI.empty(P.t('sto.rcv.none'))),
        done.length ? UI.section(P.t('sto.rcv.recent'), table('rcvdone', done, [col('at', 'sto.col.time', (r) => P.fmt.datetime(r.at)), col('no', 'sto.rcv.delivery', (r) => r.deliveryNo),
          col('lines', 'sto.rcv.lines', (r) => String(r.lines.length), 'right'), col('diff', 'sto.col.state', (r) => (r.difference ? UI.badge('PENDING', P.t('sto.rcv.diff'), 'warn') : UI.badge('OK', P.t('sto.rcv.full'), 'good')))])) : null] });
  }
  const manualModal = () => UI.formModal({
    title: P.t('sto.rcv.manual'), intro: P.t('sto.rcv.manualIntro'), submitLabel: P.t('sto.rcv.confirm'),
    fields: [{ name: 'itemId', type: 'select', label: 'sto.col.item', required: true, options: () => mine('shopItems').map((it) => ({ value: it.id, label: P.L(it.name) + ' · ' + it.brand })) },
      { name: 'supplier', label: 'sto.f.supplier' }, { name: 'lotNo', label: 'sto.col.lot', required: true }, { name: 'expiry', type: 'date', label: 'sto.col.expiry', required: true }, { name: 'qty', type: 'number', label: 'sto.col.qty', required: true, min: 1 }],
    onSubmit: (v) => P.cmd('store.receive.manual', () => { receiveManual(v); UI.close(); UI.toast(P.t('sto.rcv.manualDone'), 'good'); P.render(); }),
  });
  function reorderNow() {
    const n = P.cmd('store.reorder', () => reorder());
    if (!n) return;
    UI.toast(P.t('sto.reordered', { n }), 'good');
    P.auth.switchApp('dealer');
    P.go('#/dealer/cart');
  }
  function recallsPage() {
    const list = shopRecalls();
    return UI.page({ title: P.t('sto.rc.title'), subtitle: P.t('sto.rc.sub'), body: UI.section(null, list.length ? table('recalls', list, [
      col('no', 'sto.col.no', (v) => UI.link(v.recall.no, '#/store/recalls/' + v.id)), col('item', 'sto.col.item', (v) => pname(v.recall.productId)), col('lot', 'sto.col.lot', (v) => v.lotNos.join(', ')),
      col('buyers', 'sto.rc.buyers', (v) => String(v.buyers.length), 'right'), col('contacted', 'sto.rc.contacted', (v) => v.contacted + ' / ' + v.buyers.length, 'right'), col('status', 'sto.col.state', (v) => UI.badge(v.recall.status)),
    ]) : UI.empty(P.t('sto.rc.none'))) });
  }
  function recallPage({ id }) {
    const v = shopRecalls().find((x) => x.id === id);
    if (!v) return UI.page({ title: P.t('err.NOT_FOUND'), back: { href: '#/store/recalls', label: P.t('sto.rc.title') }, body: UI.empty(P.t('c.notFoundHint')) });
    const index = stockIndex(), can = P.can('store.recall');
    const left = [...index.values()].flat().filter((l) => v.keys.has(l.itemId + '|' + l.lotNo) && l.qty > 0);
    const contactModal = (b) => UI.formModal({
      title: P.t('sto.rc.contactTitle', { name: farmerName(b.farmerId) }), intro: P.t('sto.rc.contactIntro', { phone: (farmer(b.farmerId) || {}).phone || '—', qty: b.qty }), submitLabel: P.t('sto.rc.record'),
      fields: [{ name: 'method', type: 'select', label: 'sto.rc.method', required: true, default: 'CALL', options: ['CALL', 'ZALO', 'VISIT'].map((m) => ({ value: m, label: P.t('sto.rc.m.' + m) })) }, { name: 'note', type: 'textarea', label: 'sto.rc.note' }],
      onSubmit: (x) => P.cmd('store.recall.contact', () => { recordContact(v.id, b.farmerId, x.method, x.note); UI.close(); UI.toast(P.t('sto.rc.recorded'), 'good'); P.render(); }),
    });
    return UI.page({ title: P.t('sto.rc.one', { no: v.recall.no }), subtitle: pname(v.recall.productId) + ' · ' + P.t('sto.col.lot') + ' ' + v.lotNos.join(', '), back: { href: '#/store/recalls', label: P.t('sto.rc.title') },
      actions: [can && left.length ? UI.btn(P.t('sto.rc.setAside', { n: P.sum(left, 'qty') }), () => UI.confirm({ text: P.t('sto.rc.setAsideConfirm'), yesLabel: P.t('sto.rc.setAsideYes'), onYes: () => P.cmd('store.recall.setAside', () => { setAside(v.id); UI.toast(P.t('sto.rc.setAsideDone'), 'good'); P.render(); }) }), 'danger') : null],
      body: [UI.note(P.t('sto.rc.stop', { reason: v.recall.reason || v.recall.title || '' }), 'bad'),
        UI.stats(UI.stat(P.t('sto.rc.onShelf'), P.fmt.num(P.sum(left, 'qty')), left.length ? P.t('sto.rc.cannotSell') : P.t('sto.rc.cleared'), left.length ? 'bad' : 'good'),
          UI.stat(P.t('sto.rc.buyers'), String(v.buyers.length)), UI.stat(P.t('sto.rc.contacted'), v.contacted + ' / ' + v.buyers.length, null, v.contacted < v.buyers.length ? 'warn' : 'good'),
          UI.stat(P.t('sto.rc.walkIns'), String(v.walkIns), P.t('sto.rc.walkInsHint'))),
        UI.section(P.t('sto.rc.farmers'), [h('p', { class: 'muted' }, P.t('sto.rc.private')), table('rcb:' + v.id, v.buyers, [
          col('farmer', 'sto.col.farmer', (b) => UI.link(farmerName(b.farmerId), '#/store/farmers/' + b.farmerId)), col('phone', 'sto.f.phone', (b) => (farmer(b.farmerId) || {}).phone || ''),
          col('qty', 'sto.rc.bought', (b) => P.fmt.num(b.qty), 'right'), col('last', 'sto.col.lastBuy', (b) => P.fmt.date(b.lastAt)),
          col('contact', 'sto.rc.contact', (b) => (b.contact ? [UI.badge('DONE', P.t('sto.rc.m.' + b.contact.method), 'good'), ' ', h('small', { class: 'muted' }, P.fmt.datetime(b.contact.at))] : UI.badge('PENDING', P.t('sto.rc.notYet'), 'warn'))),
          col('x', 'sto.rc.action', (b) => (can ? UI.btn(P.t(b.contact ? 'sto.rc.again' : 'sto.rc.record'), () => contactModal(b), b.contact ? 'ghost' : 'primary') : '')),
        ])]),
      ] });
  }

  // ---- manufacturer side: Dealer 360 › Sell-out and stock ----------------
  const STATE_TAG = { OK: 'sto.state.OK', LOW: 'sto.state.LOW', OUT: 'sto.state.OUT' };
  function sellOutTab(dealer) {
    const r = sellOutReport(P.session.tenantId, dealer.id), tenant = P.tenant().name;
    const days = Array.from({ length: 14 }, (_, i) => P.days(i - 13)), byDay = P.groupBy(r.lines, 'date');
    const pct = r.change == null ? null : Math.round(r.change * 100);
    const note = r.sellOut
      ? UI.note(P.t('so.onNote', { shop: r.shop.name, tenant, date: P.fmt.date(r.sellOutSpan.from) }), 'good')
      : UI.note(P.t('so.offNote', { shop: r.shop.name, date: P.fmt.date((r.sellOutSpan && r.sellOutSpan.to) || P.today()) }), 'info');
    return [note,
      UI.stats(r.everValue ? UI.stat(P.t('so.value30'), P.fmt.money(r.value30)) : null, UI.stat(P.t('so.qty30'), P.fmt.num(r.qty30)),
        UI.stat(P.t('so.change'), pct == null ? '—' : (pct > 0 ? '+' : '') + pct + '%', null, pct != null && pct <= -20 ? 'bad' : pct != null && pct < 0 ? 'warn' : null),
        r.stock ? UI.stat(P.t('so.atRisk'), String(r.atRisk), P.t('so.atRiskHint', { n: LOW_COVER_DAYS }), r.atRisk ? 'warn' : null) : null,
        UI.stat(P.t('so.lastSync'), r.sellOut ? P.fmt.date(P.today()) : '—', r.sellOut ? P.t('so.daily') : null)),
      UI.section(P.t('so.byDay'), UI.bars(days.map((d) => ({ label: P.fmt.date(d).slice(0, 5), value: P.sum(byDay[d] || [], 'qty') })), { fmt: (v) => P.fmt.num(v) })),
      UI.section(P.t('so.byProduct'), [r.value ? null : UI.note(P.t('so.valueOff')), r.stock ? null : UI.note(P.t('so.stockOff')), table('so:' + dealer.id, r.rows, [
        col('product', 'so.col.product', (x) => P.L(x.name)), col('qty30', 'so.col.qty30', (x) => P.fmt.num(x.qty30) + ' ' + P.L(x.unit), 'right'), r.everValue ? col('value30', 'so.col.value30', (x) => money(x.value30), 'right') : null,
        col('trend', 'so.col.trend', (x) => (x.prior ? Math.round(((x.recent - x.prior) / x.prior) * 100) + '%' : '—'), 'right'),
        r.stock ? col('onHand', 'so.col.onHand', (x) => P.fmt.num(x.onHand), 'right') : null, r.stock ? col('cover', 'so.col.cover', (x) => (x.cover == null ? '—' : P.t('sto.days', { n: x.cover })), 'right') : null,
        r.stock ? col('state', 'so.col.state', (x) => UI.badge(x.state, P.t(STATE_TAG[x.state]), STATE_KIND[x.state])) : null,
      ].filter(Boolean))]),
    ];
  }
  if (P.entities.dealerAccount) P.entities.dealerAccount.tabs.push({ key: 'sellOut', show: (r) => sharing(P.session.tenantId, r.id).history.length > 0, render: sellOutTab });

  const page = (path, render, perm, nav) => P.page({ app: 'store', path, perm, render: guarded(render), nav });
  page('', homePage, 'store.read', { section: 'tab', order: 1, label: 'sto.tab.home' });
  page('sell', sellPage, 'store.sell', { section: 'tab', order: 2, label: 'sto.tab.sell' });
  page('stock', stockPage, 'store.read', { section: 'tab', order: 3, label: 'sto.tab.stock' });
  page('credit', creditPage, 'store.read', { section: 'tab', order: 4, label: 'sto.tab.credit' });
  page('farmers', farmersPage, 'store.read', { section: 'tab', order: 5, label: 'sto.tab.farmers' });
  page('reports', reportsPage, 'store.report', { section: 'tab', order: 6, label: 'sto.tab.reports' });
  page('share', sharePage, 'store.read', { section: 'tab', order: 7, label: 'sto.tab.share' });
  page('receive', receivePage, 'store.read');
  page('recalls', recallsPage, 'store.read');
  page('recalls/:id', recallPage, 'store.read');
  page('sales', salesPage, 'store.read');
  page('sales/:id', salePage, 'store.read');
  page('stock/:id', stockItemPage, 'store.read');
  page('farmers/:id', farmerPage, 'store.read');
})(window.P);
