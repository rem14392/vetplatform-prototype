(function (P) {
  const UI = P.ui, h = P.h, F = P.svc.fin;
  P.fin = P.fin || {};
  P.i18n.add({
    'ent.account': ['Tài khoản kế toán', 'Account'], 'ent.account.pl': ['Hệ thống tài khoản', 'Chart of accounts'],
    'ent.journalEntry': ['Bút toán', 'Journal entry'], 'ent.journalEntry.pl': ['Sổ nhật ký chung', 'Journal entries'],
    'ent.accountingPeriod': ['Kỳ kế toán', 'Accounting period'], 'ent.accountingPeriod.pl': ['Kỳ kế toán và khóa sổ', 'Periods and closing'],
    'ent.customerInvoice': ['Hóa đơn bán hàng', 'Customer invoice'], 'ent.customerInvoice.pl': ['Hóa đơn bán hàng', 'Customer invoices'],
    'ent.paymentRequest': ['Đề nghị chi tiền', 'Payment request'], 'ent.paymentRequest.pl': ['Đề nghị chi tiền', 'Payment requests'],
    'ent.bankAccount': ['Tài khoản ngân hàng', 'Bank account'], 'ent.bankAccount.pl': ['Tài khoản ngân hàng', 'Bank accounts'],
    'ent.taxCode': ['Mã thuế suất', 'Tax code'], 'ent.taxCode.pl': ['Mã thuế suất', 'Tax codes'],
    'ent.fixedAsset': ['Tài sản cố định', 'Fixed asset'], 'ent.fixedAsset.pl': ['Tài sản cố định', 'Fixed assets'],
    'ent.costRate': ['Định mức chi phí chế biến', 'Conversion cost rate'], 'ent.costRate.pl': ['Định mức nhân công và sản xuất chung', 'Labor and overhead rates'],
    'fin.coaSub': ['Hệ thống tài khoản cấu hình theo từng doanh nghiệp và chế độ kế toán áp dụng. Số dư được tính từ sổ cái, không nhập tay.', 'The chart of accounts is configured per organization and accounting regime. Balances come from the ledger and are never typed in.'],
    'fin.journalSub': ['Bút toán phải cân Nợ = Có. Bút toán đã ghi sổ không được sửa, chỉ được đảo. Người lập không tự duyệt; người duyệt không tự ghi sổ.', 'Entries must balance. Posted entries cannot be edited, only reversed. The creator cannot approve, and the approver cannot post.'],
    'fin.periodSub': ['Kỳ đã khóa không nhận bút toán mới. Khóa và mở lại kỳ đều được ghi nhật ký.', 'A closed period accepts no new postings. Closing and reopening are both audited.'],
    'fin.invoiceSub': ['Hóa đơn được lập từ phiếu giao hàng. Điều chỉnh bằng giấy báo giảm hoặc hủy bằng bút toán đảo, không sửa trực tiếp.', 'Invoices come from deliveries. Corrections use a credit note or cancellation by reversal, never direct edits.'],
    'fin.ledger': ['Sổ cái tài khoản', 'Account ledger'], 'fin.runningBalance': ['Số dư lũy kế', 'Running balance'],
    'fin.totalDebit': ['Tổng Nợ', 'Total debit'], 'fin.totalCredit': ['Tổng Có', 'Total credit'], 'fin.balanced': ['Cân', 'Balanced'], 'fin.unbalanced': ['Chưa cân', 'Not balanced'],
    'fin.immutable': ['Bút toán đã ghi sổ và không thể chỉnh sửa. Nếu sai, hãy đảo bút toán rồi lập bút toán thay thế.', 'This entry is posted and cannot be edited. To correct it, reverse it and create a replacement.'],
    'fin.reversedBy': ['Đã được đảo bởi bút toán', 'Reversed by entry'], 'fin.reverses': ['Đây là bút toán đảo của', 'This entry reverses'],
    'fin.src.MANUAL': ['Bút toán thủ công', 'Manual journal'], 'fin.src.openingBalance': ['Số dư đầu kỳ', 'Opening balance'], 'fin.src.customerInvoice': ['Hóa đơn bán hàng', 'Customer invoice'],
    'fin.src.receipt': ['Phiếu thu', 'Receipt'], 'fin.src.supplierBill': ['Hóa đơn mua hàng', 'Supplier bill'], 'fin.src.supplierPayment': ['Phiếu chi', 'Supplier payment'],
    'fin.src.journalEntry': ['Đảo bút toán', 'Reversal'], 'fin.src.creditNote': ['Giấy báo giảm', 'Credit note'], 'fin.src.depreciationRun': ['Khấu hao TSCĐ', 'Depreciation run'],
    'fin.src.fixedAsset': ['Tài sản cố định', 'Fixed asset'], 'fin.src.productionBatch': ['Lô sản xuất', 'Production batch'], 'fin.src.payrollRun': ['Bảng lương', 'Payroll run'], 'fin.src.bankTransaction': ['Giao dịch ngân hàng', 'Bank transaction'],
    'fin.statements': ['Báo cáo tài chính', 'Financial statements'],
    'fin.statementsSub': ['Tính trực tiếp từ sổ cái theo kỳ đã chọn. Mẫu biểu pháp định phải được cấu hình và xác nhận theo quy định tại nơi triển khai.', 'Computed straight from the ledger for the chosen period. Statutory layouts must be configured and validated for the deployment jurisdiction.'],
    'fin.tb': ['Bảng cân đối số phát sinh', 'Trial balance'], 'fin.bs': ['Bảng cân đối kế toán', 'Balance sheet'], 'fin.is': ['Kết quả kinh doanh', 'Income statement'], 'fin.cf': ['Lưu chuyển tiền tệ', 'Cash flow'], 'fin.closing': ['Tình trạng khóa sổ', 'Closing status'],
    'fin.tbOk': ['Sổ cái cân đối: dư Nợ {debit} = dư Có {credit}', 'The ledger balances: debit {debit} = credit {credit}'],
    'fin.tbBad': ['Sổ cái KHÔNG cân: dư Nợ {debit}, dư Có {credit}', 'The ledger does NOT balance: debit {debit}, credit {credit}'],
    'fin.opening': ['Số dư đầu kỳ', 'Opening balance'], 'fin.periodDebit': ['Phát sinh Nợ', 'Period debit'], 'fin.periodCredit': ['Phát sinh Có', 'Period credit'],
    'fin.closingDebit': ['Dư Nợ cuối kỳ', 'Closing debit'], 'fin.closingCredit': ['Dư Có cuối kỳ', 'Closing credit'], 'fin.item': ['Chỉ tiêu', 'Item'],
    'fin.assets': ['Tài sản', 'Assets'], 'fin.liabilities': ['Nợ phải trả', 'Liabilities'], 'fin.equity': ['Vốn chủ sở hữu', 'Equity'],
    'fin.totalAssets': ['Tổng tài sản', 'Total assets'], 'fin.totalLiabilities': ['Tổng nợ phải trả', 'Total liabilities'], 'fin.totalEquity': ['Tổng vốn chủ sở hữu', 'Total equity'],
    'fin.totalSources': ['Tổng nguồn vốn', 'Total liabilities and equity'], 'fin.earnings': ['Lợi nhuận lũy kế chưa kết chuyển', 'Accumulated earnings not yet closed'],
    'fin.bsOk': ['Tổng tài sản bằng tổng nguồn vốn', 'Total assets equal total liabilities and equity'], 'fin.bsBad': ['Tổng tài sản lệch so với tổng nguồn vốn', 'Total assets differ from total liabilities and equity'],
    'fin.revenue': ['Doanh thu', 'Revenue'], 'fin.netRevenue': ['Doanh thu thuần', 'Net revenue'], 'fin.cogs': ['Giá vốn hàng bán', 'Cost of goods sold'], 'fin.gross': ['Lợi nhuận gộp', 'Gross profit'],
    'fin.expenses': ['Chi phí hoạt động và chi phí khác', 'Operating and other expenses'], 'fin.totalExpenses': ['Tổng chi phí', 'Total expenses'], 'fin.profit': ['Lợi nhuận trước thuế', 'Profit before tax'], 'fin.grossMargin': ['Biên lợi nhuận gộp', 'Gross margin'],
    'fin.cashOpening': ['Tiền đầu kỳ', 'Opening cash'], 'fin.cashClosing': ['Tiền cuối kỳ', 'Closing cash'], 'fin.cashNet': ['Lưu chuyển tiền thuần trong kỳ', 'Net cash movement'],
    'fin.cf.receipt': ['Thu tiền khách hàng', 'Receipts from customers'], 'fin.cf.supplierPayment': ['Trả tiền nhà cung cấp', 'Payments to suppliers'], 'fin.cf.payrollRun': ['Chi lương', 'Payroll paid'],
    'fin.cf.openingBalance': ['Số dư tiền nhận đầu kỳ', 'Opening cash brought in'], 'fin.cf.fixedAsset': ['Mua sắm, thanh lý tài sản cố định', 'Fixed asset purchases and disposals'], 'fin.cf.bankTransaction': ['Phí và lãi ngân hàng', 'Bank fees and interest'], 'fin.cf.other': ['Thu chi khác', 'Other movements'],
    'fin.chk.drafts': ['Bút toán chưa ghi sổ trong kỳ', 'Unposted journals in the period'], 'fin.chk.bank': ['Dòng sao kê ngân hàng chưa đối chiếu', 'Unreconciled bank statement lines'],
    'fin.chk.payments': ['Đề nghị chi tiền đang chờ duyệt', 'Payment requests awaiting approval'], 'fin.chk.depreciation': ['Chưa chạy khấu hao cho kỳ', 'Depreciation not run for the period'], 'fin.chk.trial': ['Bảng cân đối số phát sinh không cân', 'Trial balance out of balance'],
    'fin.checklist': ['Danh mục kiểm tra trước khi khóa sổ', 'Pre-close checklist'], 'fin.blocking': ['Bắt buộc', 'Blocking'], 'fin.advisory': ['Khuyến nghị', 'Advisory'], 'fin.openItems': ['Số mục còn mở', 'Open items'],
    'fin.bucket.B0': ['Trong hạn', 'Not yet due'], 'fin.bucket.B30': ['Quá hạn 1–30 ngày', '1–30 days overdue'], 'fin.bucket.B60': ['Quá hạn 31–60 ngày', '31–60 days overdue'], 'fin.bucket.B90': ['Quá hạn 61–90 ngày', '61–90 days overdue'], 'fin.bucket.B90P': ['Quá hạn trên 90 ngày', 'Over 90 days overdue'],
    'fin.arAging': ['Tuổi nợ phải thu', 'AR aging'], 'fin.arAgingSub': ['Công nợ còn phải thu theo đại lý và số ngày quá hạn. Dữ liệu này dùng cho kiểm soát tín dụng và phân tích giữ chân đại lý.', 'Outstanding receivables by dealer and days overdue. This feeds credit control and retention analytics.'],
    'fin.arMatch': ['Tổng tuổi nợ {aging} khớp với số dư tài khoản 131 ({ledger})', 'Aging total {aging} agrees with account 131 ({ledger})'],
    'fin.arMismatch': ['Tổng tuổi nợ {aging} lệch so với số dư tài khoản 131 ({ledger})', 'Aging total {aging} differs from account 131 ({ledger})'],
    'fin.apAging': ['Tuổi nợ phải trả', 'AP aging'], 'fin.apMatch': ['Tổng tuổi nợ {aging} khớp với số dư tài khoản 331 ({ledger})', 'Aging total {aging} agrees with account 331 ({ledger})'],
    'fin.apMismatch': ['Tổng tuổi nợ {aging} lệch so với số dư tài khoản 331 ({ledger})', 'Aging total {aging} differs from account 331 ({ledger})'],
    'fin.statement': ['Sao kê công nợ đại lý', 'Dealer statement'], 'fin.statementSub': ['Mọi phát sinh trên tài khoản phải thu của đại lý, kèm số dư lũy kế.', 'Every movement on the dealer’s receivable account, with a running balance.'],
    'fin.pickDealer': ['Chọn một đại lý để xem sao kê', 'Pick a dealer to see the statement'], 'fin.openInvoices': ['Hóa đơn còn phải thu', 'Open invoices'], 'fin.movements': ['Phát sinh công nợ', 'Receivable movements'],
    'fin.viewStatement': ['Xem sao kê công nợ', 'Open statement'], 'fin.export': ['Xuất CSV', 'Export CSV'],
    'fin.payables': ['Công nợ phải trả', 'Payables'], 'fin.payablesSub': ['Người lập đề nghị chi không được tự duyệt. Tiền chỉ được chi sau khi người có thẩm quyền khác phê duyệt.', 'The person who requests a payment cannot approve it. Money leaves only after a different authorized person approves.'],
    'fin.openBills': ['Hóa đơn mua hàng chưa trả', 'Open supplier bills'], 'fin.pendingPay': ['Đang chờ duyệt chi', 'Awaiting payment approval'],
    'fin.payIntro': ['Đề nghị chi sẽ được gửi phê duyệt. Bút toán chi tiền chỉ được ghi sau khi duyệt.', 'The request goes for approval. The payment is posted only after approval.'],
    'fin.payRequested': ['Đã gửi đề nghị chi tiền để phê duyệt', 'Payment request sent for approval'], 'fin.payTitle': ['Chi {amount} cho {supplier} ({bill})', 'Pay {amount} to {supplier} ({bill})'],
    'fin.bankRec': ['Đối chiếu ngân hàng', 'Bank reconciliation'], 'fin.bankRecSub': ['Khớp từng dòng sao kê với phiếu thu, phiếu chi đã ghi sổ. Phí và lãi ngân hàng được hạch toán trực tiếp từ dòng sao kê.', 'Match each statement line to a posted receipt or payment. Bank fees and interest are booked straight from the statement line.'],
    'fin.ledgerBank': ['Số dư sổ cái 112', 'Ledger balance, account 112'], 'fin.unmatchedLines': ['Dòng sao kê chưa khớp', 'Unmatched statement lines'], 'fin.unmatchedAmount': ['Giá trị chưa khớp', 'Unmatched amount'], 'fin.unmatchedDocs': ['Chứng từ chưa có trên sao kê', 'Documents not yet on a statement'],
    'fin.match': ['Khớp chứng từ', 'Match'], 'fin.unmatch': ['Bỏ khớp', 'Unmatch'], 'fin.book': ['Hạch toán', 'Book'], 'fin.matchTo': ['Chứng từ đối ứng', 'Matching document'], 'fin.importLine': ['Nhập dòng sao kê', 'Import statement line'],
    'fin.matchedTo': ['Đã khớp với', 'Matched to'], 'fin.noCandidates': ['Chưa có chứng từ phù hợp', 'No matching document yet'],
    'fin.vat': ['Tổng hợp thuế GTGT', 'VAT summary'], 'fin.vatSub': ['Thuế đầu ra (3331) trừ thuế đầu vào được khấu trừ (133) theo từng kỳ. Thuế suất và tờ khai là cấu hình, cần xác nhận theo quy định hiện hành.', 'Output VAT (3331) less deductible input VAT (133) per period. Rates and returns are configuration and must be validated against current rules.'],
    'fin.vatOutput': ['Thuế GTGT đầu ra', 'Output VAT'], 'fin.vatInput': ['Thuế GTGT đầu vào', 'Input VAT'], 'fin.vatPayable': ['Thuế GTGT phải nộp', 'VAT payable'], 'fin.vatLines': ['Phát sinh thuế trong kỳ', 'Tax movements in the period'],
    'fin.taxSub': ['Mã thuế suất là dữ liệu cấu hình của doanh nghiệp, không phải khẳng định pháp lý. Cần xác nhận với quy định tại nơi triển khai.', 'Tax codes are tenant configuration, not a statement of law. Validate them against the rules of the deployment jurisdiction.'],
    'fin.assetSub': ['Khấu hao đường thẳng theo tháng. Mỗi kỳ chỉ chạy khấu hao một lần.', 'Straight-line monthly depreciation. Each period is depreciated at most once.'],
    'fin.runDep': ['Chạy khấu hao', 'Run depreciation'], 'fin.depDesc': ['Khấu hao tài sản cố định kỳ {period}', 'Fixed asset depreciation for {period}'], 'fin.depDone': ['Đã ghi khấu hao kỳ {period}: {total}', 'Depreciation for {period} posted: {total}'],
    'fin.depHistory': ['Lịch sử khấu hao', 'Depreciation history'], 'fin.depRuns': ['Các lần chạy khấu hao', 'Depreciation runs'], 'fin.acqDesc': ['Ghi tăng tài sản {code}', 'Acquisition of asset {code}'], 'fin.dispDesc': ['Thanh lý tài sản {code}', 'Disposal of asset {code}'],
    'fin.costing': ['Giá thành sản xuất', 'Production costing'], 'fin.costingSub': ['Nguyên liệu tính theo lượng tiêu hao thực tế nhân giá vốn của từng lô. Nhân công và chi phí chung phân bổ theo định mức cấu hình. Kết quả giữ nguyên dữ liệu nguồn và phương pháp.', 'Materials are actual consumption times each lot’s unit cost. Labor and overhead are applied at configured rates. Results keep their source data and method.'],
    'fin.batchCosts': ['Giá thành theo lô', 'Batch costs'], 'fin.productCosts': ['Giá thành theo sản phẩm', 'Product costs'], 'fin.materials': ['Nguyên vật liệu', 'Materials'], 'fin.labor': ['Nhân công', 'Labor'], 'fin.overhead': ['Sản xuất chung', 'Overhead'],
    'fin.totalCost': ['Tổng giá thành', 'Total cost'], 'fin.unitActual': ['Giá thành đơn vị thực tế', 'Actual unit cost'], 'fin.unitStandard': ['Giá thành định mức', 'Standard cost'], 'fin.variance': ['Chênh lệch', 'Variance'],
    'fin.costPosted': ['Bút toán giá thành', 'Cost journal'], 'fin.inOpening': ['Đã nằm trong tồn kho đầu kỳ', 'Included in opening stock'], 'fin.notPosted': ['Chưa hạch toán', 'Not posted'], 'fin.postCost': ['Hạch toán giá thành nguyên liệu', 'Post material cost'],
    'fin.batchCostDesc': ['Giá thành nguyên liệu lô {no}', 'Material cost of batch {no}'], 'fin.materialLines': ['Nguyên vật liệu tiêu hao', 'Materials consumed'], 'fin.method': ['Phương pháp', 'Method'],
    'fin.methodText': ['Thực tế theo lô nguyên liệu + định mức nhân công và chi phí chung theo dạng bào chế', 'Actual by material lot + labor and overhead rates by dosage form'],
    'fin.batches': ['Số lô', 'Batches'], 'fin.avgActual': ['Giá thành thực tế bình quân', 'Average actual cost'], 'fin.stockCost': ['Giá vốn tồn kho bình quân', 'Average stock cost'], 'fin.margin': ['Biên lợi nhuận theo giá niêm yết', 'Margin at list price'],
    'fin.receivables': ['Công nợ', 'Receivables'], 'fin.receipts': ['Phiếu thu', 'Receipts'], 'fin.creditNotes': ['Giấy báo giảm', 'Credit notes'],
    'fin.overdueNote': ['Hóa đơn đã quá hạn {n} ngày, còn phải thu {amount}', 'This invoice is {n} days overdue with {amount} outstanding'],
    'fin.einvSim': ['Gửi hóa đơn điện tử ở bản mẫu là mô phỏng, không kết nối cơ quan thuế.', 'E-invoice submission in this prototype is simulated; nothing is sent to a tax authority.'],
    'tab.receivables': ['Công nợ', 'Receivables'], 'tab.journals': ['Bút toán', 'Journals'], 'tab.receipts': ['Phiếu thu', 'Receipts'], 'tab.depreciation': ['Khấu hao', 'Depreciation'], 'tab.checklist': ['Kiểm tra khóa sổ', 'Close checklist'],
    'nav.statements': ['Báo cáo tài chính', 'Financial statements'], 'nav.arAging': ['Tuổi nợ phải thu', 'AR aging'], 'nav.dealerStatement': ['Sao kê công nợ đại lý', 'Dealer statements'], 'nav.payables': ['Công nợ phải trả', 'Payables'],
    'nav.bankRec': ['Đối chiếu ngân hàng', 'Bank reconciliation'], 'nav.vat': ['Tổng hợp thuế GTGT', 'VAT summary'], 'nav.costing': ['Giá thành sản xuất', 'Production costing'],
    'cmd.journalEntry.approve': ['Duyệt bút toán', 'Approve entry'], 'cmd.journalEntry.sendBack': ['Trả lại để sửa', 'Send back'], 'cmd.journalEntry.post': ['Ghi sổ', 'Post'], 'cmd.journalEntry.reverse': ['Đảo bút toán', 'Reverse'], 'cmd.journalEntry.cancel': ['Hủy bản nháp', 'Discard draft'],
    'cmd.accountingPeriod.close': ['Khóa sổ kỳ', 'Close period'], 'cmd.accountingPeriod.reopen': ['Mở lại kỳ', 'Reopen period'],
    'cmd.customerInvoice.receive': ['Thu tiền', 'Record receipt'], 'cmd.customerInvoice.creditNote': ['Lập giấy báo giảm', 'Issue credit note'], 'cmd.customerInvoice.cancel': ['Hủy hóa đơn (đảo bút toán)', 'Cancel invoice (by reversal)'],
    'cmd.customerInvoice.sendEInvoice': ['Gửi hóa đơn điện tử', 'Submit e-invoice'], 'cmd.customerInvoice.confirmEInvoice': ['Nhận kết quả cấp mã', 'Fetch authority response'],
    'cmd.paymentRequest.approve': ['Duyệt và chi tiền', 'Approve and pay'], 'cmd.paymentRequest.reject': ['Từ chối', 'Reject'], 'cmd.fixedAsset.dispose': ['Thanh lý tài sản', 'Dispose asset'],
    'apr.type.SUPPLIER_PAYMENT': ['Chi tiền nhà cung cấp', 'Supplier payment'],
    'f.balance': ['Số dư', 'Balance'], 'f.postingDate': ['Ngày ghi sổ', 'Posting date'], 'f.account': ['Tài khoản', 'Account'], 'f.debit': ['Nợ', 'Debit'], 'f.credit': ['Có', 'Credit'], 'f.memo': ['Diễn giải dòng', 'Line memo'],
    'f.source': ['Chứng từ gốc', 'Source document'], 'f.periodId': ['Kỳ kế toán', 'Period'], 'f.postedBy': ['Người ghi sổ', 'Posted by'], 'f.postedAt': ['Ghi sổ lúc', 'Posted at'], 'f.entry': ['Bút toán', 'Entry'],
    'f.subtotal': ['Tiền hàng', 'Subtotal'], 'f.discount': ['Chiết khấu', 'Discount'], 'f.tax': ['Thuế GTGT', 'VAT'], 'f.eInvoiceNo': ['Số hóa đơn điện tử', 'E-invoice number'], 'f.eInvoiceStatus': ['Trạng thái hóa đơn điện tử', 'E-invoice status'],
    'f.eInvoiceCode': ['Mã cơ quan thuế (mô phỏng)', 'Authority code (simulated)'], 'f.deliveryId': ['Phiếu giao hàng', 'Delivery'], 'f.bucket': ['Tuổi nợ', 'Aging'], 'f.method': ['Hình thức', 'Method'],
    'f.billId': ['Hóa đơn mua hàng', 'Supplier bill'], 'f.bankName': ['Ngân hàng', 'Bank'], 'f.accountNo': ['Số tài khoản', 'Account number'], 'f.glAccount': ['Tài khoản sổ cái', 'Ledger account'], 'f.bankAccountId': ['Tài khoản ngân hàng', 'Bank account'],
    'f.reference': ['Số tham chiếu', 'Reference'], 'f.ratePct': ['Thuế suất %', 'Rate %'], 'f.kind': ['Chiều thuế', 'Direction'], 'f.acquisitionDate': ['Ngày ghi tăng', 'Acquisition date'], 'f.cost': ['Nguyên giá', 'Cost'],
    'f.salvageValue': ['Giá trị thu hồi', 'Salvage value'], 'f.usefulLifeMonths': ['Thời gian khấu hao (tháng)', 'Useful life (months)'], 'f.expenseAccount': ['Tài khoản chi phí', 'Expense account'], 'f.accumulated': ['Hao mòn lũy kế', 'Accumulated depreciation'],
    'f.netBookValue': ['Giá trị còn lại', 'Net book value'], 'f.monthlyDepreciation': ['Khấu hao tháng', 'Monthly depreciation'], 'f.fundingAccount': ['Tài khoản đối ứng', 'Funding account'], 'f.dosageForm': ['Dạng bào chế', 'Dosage form'],
    'f.laborPerUnit': ['Nhân công / đơn vị', 'Labor per unit'], 'f.overheadPerUnit': ['Chi phí chung / đơn vị', 'Overhead per unit'], 'f.overheadPerBatch': ['Chi phí chung cố định / lô', 'Fixed overhead per batch'],
    'f.partner': ['Đối tượng', 'Partner'], 'f.plannedQty': ['Định mức', 'Planned'], 'f.period': ['Kỳ', 'Period'], 'f.pending': ['Đang chờ duyệt', 'Pending approval'], 'f.paidOut': ['Đã trả', 'Paid'], 'f.payable': ['Còn phải trả', 'Outstanding'],
    'f.document': ['Chứng từ', 'Document'], 'f.listPrice': ['Giá niêm yết', 'List price'],
    'st.ASSET': ['Tài sản', 'Asset'], 'st.LIABILITY': ['Nợ phải trả', 'Liability'], 'st.EQUITY': ['Vốn chủ sở hữu', 'Equity'], 'st.REVENUE': ['Doanh thu', 'Revenue'], 'st.EXPENSE': ['Chi phí', 'Expense'],
    'st.BANK': ['Chuyển khoản', 'Bank transfer'], 'st.CASH': ['Tiền mặt', 'Cash'], 'st.NOT_SENT': ['Chưa gửi', 'Not submitted'], 'st.ACCEPTED': ['Đã cấp mã', 'Accepted'],
    'st.MATCHED': ['Đã khớp', 'Matched'], 'st.UNMATCHED': ['Chưa khớp', 'Unmatched'], 'st.OUTPUT': ['Đầu ra', 'Output'], 'st.INPUT': ['Đầu vào', 'Input'], 'st.DISPOSED': ['Đã thanh lý', 'Disposed'],
    'st.MACHINERY': ['Máy móc thiết bị', 'Machinery'], 'st.LAB': ['Thiết bị kiểm nghiệm', 'Laboratory equipment'], 'st.VEHICLE': ['Phương tiện vận tải', 'Vehicles'], 'st.BUILDING': ['Nhà xưởng', 'Buildings'], 'st.IT': ['Thiết bị văn phòng và CNTT', 'Office and IT'],
    'cost.form.DEFAULT': ['Mặc định', 'Default'], 'cost.form.POWDER': ['Bột', 'Powder'], 'cost.form.ORAL_SOLUTION': ['Dung dịch uống', 'Oral solution'], 'cost.form.INJECTABLE': ['Thuốc tiêm', 'Injectable'], 'cost.form.VACCINE': ['Vắc-xin', 'Vaccine'], 'cost.form.TOPICAL': ['Dùng ngoài', 'Topical'],
    'err.JOURNAL_IMMUTABLE': ['Bút toán {no} đã ghi sổ, không thể chỉnh sửa. Hãy đảo bút toán.', 'Entry {no} is posted and cannot be edited. Reverse it instead.'],
    'err.PERIOD_CHECKLIST_OPEN': ['Chưa thể khóa sổ: còn {n} mục bắt buộc chưa xử lý', 'The period cannot be closed: {n} blocking items are still open'],
    'err.INVOICE_HAS_RECEIPTS': ['Hóa đơn đã có phiếu thu, chỉ có thể lập giấy báo giảm', 'The invoice already has receipts; issue a credit note instead'],
    'err.BANK_MATCH_AMOUNT': ['Số tiền không khớp: sao kê {line}, chứng từ {doc}', 'The amounts differ: statement {line}, document {doc}'],
    'err.NOTHING_TO_DEPRECIATE': ['Không có tài sản nào cần trích khấu hao trong kỳ này', 'No asset needs depreciation in this period'],
    'err.LINE_BOTH_SIDES': ['Mỗi dòng chỉ ghi Nợ hoặc Có, không ghi cả hai', 'A line carries either a debit or a credit, not both'],
  });

  P.roles.grant('ACCOUNTANT', ['costing.read', 'finance.bank.reconcile', 'finance.depreciation.run']);
  UI.setKind('UNMATCHED', 'warn'); UI.setKind('NOT_SENT', 'warn'); UI.setKind('DISPOSED', 'bad');

  const money = (n) => P.fmt.money(n);
  const r0 = (n) => Math.round(Number(n) || 0);
  const r2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
  const net = (l) => l.debit - l.credit;
  const byCode = (a, b) => P.collate(a.code, b.code);
  const byPosting = (a, b) => P.collate(a.entry.postingDate, b.entry.postingDate);
  const accName = (code) => { const a = F.account(code); return a ? code + ' — ' + P.L(a.name) : code || ''; };
  const accOptions = (filter) => P.all('accounts').filter(filter || (() => true)).sort(byCode).map((a) => ({ value: a.code, label: accName(a.code) }));
  const periods = () => P.all('accountingPeriods').slice().sort((a, b) => P.collate(a.startDate, b.startDate));
  const within = (per) => (date) => date >= per.startDate && date <= per.endDate;
  const inPeriod = (per) => (l) => within(per)(l.entry.postingDate);
  const currentPeriod = () => F.periodFor(P.today()) || periods()[0];
  const pickedPeriod = () => P.get('accountingPeriods', P.vs('fin:period', null)) || currentPeriod();
  const periodSelect = () => h('select', { class: 'inp menu', 'aria-label': P.t('ent.accountingPeriod'), onchange: (e) => { P.vsSet('fin:period', e.target.value); P.render(); } }, periods().map((p) => h('option', { value: p.id, selected: p.id === (pickedPeriod() || {}).id }, p.code + ' — ' + P.ts(p.status))));
  const blank = (title) => UI.page({ title, body: UI.section(null, UI.empty()) });
  const assertOpen = (date) => {
    const per = F.periodFor(date);
    if (!per) P.fail('PERIOD_NOT_FOUND', { date: P.fmt.date(date) });
    if (per.status === 'CLOSED') P.fail('PERIOD_CLOSED', { period: per.code });
    return per;
  };
  const partnerName = (id) => { const d = P.get('dealerAccounts', id); if (d) return d.name; const s = P.get('suppliers', id); return s ? P.L(s.name) : ''; };
  const docLink = (key, collection, id) => (P.entities[key] && P.get(collection, id) ? P.linkTo(key, id) : P.labelOf(collection, id));
  const editCol = (key, perm) => ({ key: 'x', label: '', render: (r) => (P.can(perm) ? UI.btn(P.t('c.edit'), () => P.editEntity(key, r), 'ghost') : '') });
  const amountCol = (key, label, fn) => ({ key, label, align: 'right', value: fn || ((r) => r[key]), render: (r) => money(fn ? fn(r) : r[key]) });
  P.fin.assertOpen = assertOpen;

  // ---- sample data: opening balances and the ledger behind the seeded invoices
  const RECEIPT_DAY = { iv1: -30, iv2: -20, iv3: 0 };
  const FA = (id, code, vi, en, category, cost, life, months, expenseAccount, departmentId) => ({ id, code, name: { vi, en }, category, acquisitionDate: P.days(-months * 30 - 45), cost, salvageValue: 0, usefulLifeMonths: life, expenseAccount, departmentId, openingAccumulated: Math.round(cost / life) * months, currency: 'VND', status: 'ACTIVE', statusHistory: [] });
  const ASSETS = [
    FA('fa1', 'TS-0001', 'Máy trộn bột 500 kg', 'Powder blender 500 kg', 'MACHINERY', 860e6, 120, 30, '627', 'dep_prod'),
    FA('fa2', 'TS-0002', 'Dây chuyền chiết rót thuốc tiêm', 'Injectable filling line', 'MACHINERY', 2400e6, 120, 24, '627', 'dep_prod'),
    FA('fa3', 'TS-0003', 'Máy sắc ký lỏng HPLC', 'HPLC system', 'LAB', 1350e6, 96, 36, '627', 'dep_qc'),
    FA('fa4', 'TS-0004', 'Xe tải lạnh 2,5 tấn', 'Refrigerated truck 2.5 t', 'VEHICLE', 780e6, 72, 18, '641', 'dep_wh'),
    FA('fa5', 'TS-0005', 'Máy chủ và thiết bị văn phòng', 'Servers and office equipment', 'IT', 240e6, 48, 12, '642', 'dep_bod'),
    FA('fa6', 'TS-0006', 'Hệ thống HVAC phòng sạch', 'Cleanroom HVAC system', 'BUILDING', 1900e6, 180, 40, '627', 'dep_prod'),
  ];
  const t1 = (rows) => (rows || []).filter((r) => (r.tenantId || 't1') === 't1');
  const seedNo = (prefix, date, n) => prefix + '-' + date.slice(2, 4) + date.slice(5, 7) + '-' + String(n).padStart(4, '0');
  function seedCtx() {
    const pers = t1(P.db.accountingPeriods), lotCost = {};
    const start = pers.filter((p) => p.status === 'OPEN').map((p) => p.startDate).sort()[0] || P.today();
    for (const l of t1(P.db.inventoryLots)) lotCost[l.id] = l.unitCost || 0;
    const clamp = (d) => (d < start ? start : d);
    const cogs = (inv) => { const dl = t1(P.db.deliveries).find((d) => d.id === inv.deliveryId); return dl ? r0(P.sum(dl.lines, (l) => l.qty * (lotCost[l.lotId] || 0))) : 0; };
    return {
      start, clamp, cogs, invoices: t1(P.db.customerInvoices).filter((i) => i.id in RECEIPT_DAY),
      periodId: (d) => (pers.find((p) => p.startDate <= d && d <= p.endDate) || {}).id || null,
      receiptDate: (inv) => clamp(P.days(RECEIPT_DAY[inv.id])),
    };
  }
  const seedJournal = (ctx, id, n, date, source, description, lines, extra) => {
    const clean = lines.filter((l) => l.debit || l.credit).map((l) => ({ account: l.account, debit: l.debit || 0, credit: l.credit || 0, costCenter: null, partnerId: l.partnerId || null, memo: null }));
    return Object.assign({ id, no: seedNo('JE', date, n), legalEntityId: 'le1', periodId: ctx.periodId(date), postingDate: date, sourceType: source[0], sourceId: source[1], purpose: source[2] || 'MAIN', description, currency: 'VND', total: P.sum(clean, 'debit'), status: 'POSTED', postedAt: P.now(), postedBy: 'system', createdBy: 'system', lines: clean }, extra || {});
  };
  function invoiceJournals(ctx, inv, i) {
    const date = ctx.clamp(inv.date), cogs = ctx.cogs(inv), n = 10 + i * 3, partnerId = inv.dealerAccountId;
    const dealer = (t1(P.db.dealerAccounts).find((d) => d.id === partnerId) || {}).name || '';
    const out = [seedJournal(ctx, 'je_' + inv.id, n, date, ['customerInvoice', inv.id], inv.no + ' ' + dealer, [{ account: '131', debit: inv.total, partnerId }, { account: '511', credit: inv.subtotal }, { account: '521', debit: inv.discount }, { account: '3331', credit: inv.tax }])];
    if (cogs) out.push(seedJournal(ctx, 'je_' + inv.id + '_cogs', n + 1, date, ['customerInvoice', inv.id, 'COGS'], inv.no + ' COGS', [{ account: '632', debit: cogs }, { account: '155', credit: cogs }]));
    if (inv.paid) out.push(seedJournal(ctx, 'je_rc_' + inv.id, n + 2, ctx.receiptDate(inv), ['receipt', 'rc_' + inv.id], 'Thu tiền ' + inv.no + ' ' + dealer, [{ account: '112', debit: inv.paid }, { account: '131', credit: inv.paid, partnerId }]));
    return out;
  }
  P.store.seed('journalEntries', () => {
    const ctx = seedCtx(), type = {}, lots = t1(P.db.inventoryLots);
    for (const p of t1(P.db.products)) type[p.id] = p.type;
    const value = (rows) => r0(P.sum(rows, (l) => l.qty * (l.unitCost || 0)));
    const finished = value(lots.filter((l) => type[l.productId] === 'FINISHED')) + P.sum(ctx.invoices, ctx.cogs);
    const materials = value(lots.filter((l) => type[l.productId] !== 'FINISHED'));
    const cost = P.sum(ASSETS, 'cost'), worn = P.sum(ASSETS, 'openingAccumulated'), cash = 180e6, bank = 4200e6;
    return [
      seedJournal(ctx, 'je_open', 1, ctx.start, ['openingBalance', 'ob_main'], 'Số dư đầu kỳ: tiền và tài sản cố định', [{ account: '111', debit: cash }, { account: '112', debit: bank }, { account: '211', debit: cost }, { account: '214', credit: worn }, { account: '411', credit: cash + bank + cost - worn }]),
      seedJournal(ctx, 'je_open_stock', 2, ctx.start, ['openingBalance', 'ob_stock'], 'Số dư đầu kỳ: hàng tồn kho', [{ account: '152', debit: materials }, { account: '155', debit: finished }, { account: '411', credit: materials + finished }], { openingBatchIds: t1(P.db.productionBatches).map((b) => b.id) }),
    ].concat(ctx.invoices.flatMap((inv, i) => invoiceJournals(ctx, inv, i)));
  });
  P.store.seed('receipts', () => {
    const ctx = seedCtx();
    return ctx.invoices.filter((i) => i.paid).map((inv, i) => ({ id: 'rc_' + inv.id, no: seedNo('PT', ctx.receiptDate(inv), i + 1), invoiceId: inv.id, dealerAccountId: inv.dealerAccountId, amount: inv.paid, method: 'BANK', date: ctx.receiptDate(inv), idempotencyKey: null, status: 'POSTED', createdBy: 'u_acc' }));
  });
  P.store.seed('accounts', [{ id: 'acc3335', code: '3335', name: { vi: 'Thuế thu nhập cá nhân phải nộp', en: 'Personal income tax payable' }, type: 'LIABILITY' }, { id: 'acc515', code: '515', name: { vi: 'Doanh thu hoạt động tài chính', en: 'Financial income' }, type: 'REVENUE' }]);
  P.store.seed('fixedAssets', ASSETS);
  P.store.seed('bankAccounts', [
    { id: 'bk1', code: 'NH-01', name: { vi: 'Tài khoản thanh toán chính', en: 'Main operating account' }, bankName: 'Ngân hàng Sông Vàm (mẫu)', accountNo: '0071 0000 12345', currency: 'VND', glAccount: '112', status: 'ACTIVE' },
    { id: 'bk2', code: 'NH-02', name: { vi: 'Tài khoản chi lương', en: 'Payroll account' }, bankName: 'Ngân hàng Đồng Tháp Mười (mẫu)', accountNo: '6800 2200 778', currency: 'VND', glAccount: '112', status: 'ACTIVE' },
  ]);
  P.store.seed('bankTransactions', () => {
    const ctx = seedCtx();
    const line = (id, date, amount, description, reference, matchedId) => ({ id, bankAccountId: 'bk1', date: ctx.clamp(date), amount, currency: 'VND', description, reference, status: matchedId ? 'MATCHED' : 'UNMATCHED', matchedType: matchedId ? 'receipt' : null, matchedId: matchedId || null });
    return ctx.invoices.filter((i) => i.paid).map((inv, i) => line('bt_' + inv.id, ctx.receiptDate(inv), inv.paid, 'Chuyển khoản đến: thanh toán ' + inv.no, 'FT' + (26110300 + i * 17), i === 0 ? 'rc_' + inv.id : null))
      .concat([line('bt_fee', P.days(-12), -55000, 'Phí quản lý tài khoản', 'FEE-0112'), line('bt_int', P.days(-3), 1840000, 'Lãi tiền gửi không kỳ hạn', 'INT-0045'), line('bt_unk', P.days(-2), 12500000, 'Chuyển khoản đến chưa rõ nội dung', 'FT26119981')]);
  });
  P.store.seed('taxCodes', [
    ['tx_o0', 'R0', 'GTGT đầu ra 0%', 'Output VAT 0%', 0, 'OUTPUT', '3331'], ['tx_o5', 'R5', 'GTGT đầu ra 5%', 'Output VAT 5%', 5, 'OUTPUT', '3331'], ['tx_o10', 'R10', 'GTGT đầu ra 10%', 'Output VAT 10%', 10, 'OUTPUT', '3331'],
    ['tx_i5', 'V5', 'GTGT đầu vào 5%', 'Input VAT 5%', 5, 'INPUT', '133'], ['tx_i10', 'V10', 'GTGT đầu vào 10%', 'Input VAT 10%', 10, 'INPUT', '133'],
  ].map(([id, code, vi, en, ratePct, kind, account]) => ({ id, code, name: { vi, en }, ratePct, kind, account, status: 'ACTIVE' })));
  P.store.seed('costRates', [['cr0', 'DEFAULT', 1200, 1800, 2e6], ['cr1', 'POWDER', 1500, 2200, 3e6], ['cr2', 'INJECTABLE', 2600, 4200, 6e6], ['cr3', 'ORAL_SOLUTION', 1900, 2800, 4e6], ['cr4', 'VACCINE', 4200, 9500, 12e6]].map(([id, dosageForm, laborPerUnit, overheadPerUnit, overheadPerBatch]) => ({ id, dosageForm, laborPerUnit, overheadPerUnit, overheadPerBatch })));
  for (const name of ['paymentRequests', 'creditNotes', 'depreciationRuns']) P.store.seed(name, []);

  // ---- chart of accounts --------------------------------------------------
  const natural = (a) => (['ASSET', 'EXPENSE'].includes(a.type) ? 1 : -1);
  const balanceOf = (a) => r2(natural(a) * P.sum(F.lines((l) => l.account === a.code), net));
  function ledgerRows(code) {
    let run = 0;
    return F.lines((l) => l.account === code).sort(byPosting).map((l) => { run = r2(run + net(l)); return { line: l, run }; });
  }
  const entryCell = (j) => (j ? UI.link(j.no, P.href('journalEntry', j.id)) : '');
  const ledgerTable = (key, rows) => UI.table({ key, search: false, pageSize: 15, rows, cols: [
    { key: 'date', label: () => P.t('f.postingDate'), render: (r) => P.fmt.date(r.line.entry.postingDate) },
    { key: 'entry', label: () => P.t('f.entry'), render: (r) => entryCell(r.line.entry) },
    { key: 'description', label: () => P.tf('description'), render: (r) => r.line.entry.description },
    { key: 'debit', label: () => P.t('f.debit'), align: 'right', render: (r) => (r.line.debit ? money(r.line.debit) : '') },
    { key: 'credit', label: () => P.t('f.credit'), align: 'right', render: (r) => (r.line.credit ? money(r.line.credit) : '') },
    { key: 'run', label: () => P.t('fin.runningBalance'), align: 'right', render: (r) => money(r.run) },
  ] });
  P.entity({
    key: 'account', collection: 'accounts', path: 'accounts', nav: { section: 'fin', order: 2 }, subtitle: 'fin.coaSub',
    perm: { read: 'finance.read', create: 'finance.account.manage', update: 'finance.account.manage' },
    title: (r) => r.code + ' — ' + P.L(r.name),
    columns: ['code', 'name', 'type', amountCol('balance', () => P.t('f.balance'), balanceOf)],
    fields: [{ name: 'code', required: true, noEdit: true }, { name: 'name', type: 'i18n', required: true }, { name: 'type', type: 'select', options: ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'], required: true, badge: true }],
    beforeCreate: (v) => { v.code = String(v.code).trim(); if (F.account(v.code)) P.fail('DUPLICATE', { what: v.code }); },
    extraKv: (r) => [[P.t('f.balance'), money(balanceOf(r))]],
    overview: (r) => UI.section(P.t('fin.ledger'), ledgerTable('ledger:' + r.id, ledgerRows(r.code))),
  });

  // ---- journal entries ----------------------------------------------------
  const srcLabel = (t) => (P.i18n.has('fin.src.' + t) ? P.t('fin.src.' + t) : t || '');
  const SRC_LINK = {
    customerInvoice: (id) => docLink('customerInvoice', 'customerInvoices', id),
    receipt: (id) => { const rc = P.get('receipts', id); return rc ? P.linkTo('customerInvoice', rc.invoiceId, rc.no) : id; },
    creditNote: (id) => { const cn = P.get('creditNotes', id); return cn ? P.linkTo('customerInvoice', cn.invoiceId, cn.no) : id; },
    journalEntry: (id) => P.linkTo('journalEntry', id),
    supplierBill: (id) => docLink('supplierBill', 'supplierBills', id),
    supplierPayment: (id) => (P.get('supplierPayments', id) || {}).no || id,
    fixedAsset: (id) => P.linkTo('fixedAsset', id),
    depreciationRun: (id) => P.linkTo('accountingPeriod', id),
    payrollRun: (id) => docLink('payrollRun', 'payrollRuns', id),
    productionBatch: (id) => { const b = P.get('productionBatches', id); return b ? UI.link(b.batchNo || id, '#/portal/batch-costs/' + id) : id; },
    bankTransaction: (id) => (P.get('bankTransactions', id) || {}).reference || id,
  };
  const sourceCell = (j) => { const link = SRC_LINK[j.sourceType]; return [srcLabel(j.sourceType), link && j.sourceId ? [': ', link(j.sourceId)] : null]; };
  const totals = (v) => ({ dr: r2(P.sum(v.lines || [], 'debit')), cr: r2(P.sum(v.lines || [], 'credit')) });
  const lineFoot = (v) => { const t = totals(v), ok = t.dr === t.cr && t.dr > 0; return [P.t('fin.totalDebit') + ': ' + money(t.dr) + '    ' + P.t('fin.totalCredit') + ': ' + money(t.cr) + '    ', UI.badge(ok ? 'OK' : 'NO', P.t(ok ? 'fin.balanced' : 'fin.unbalanced'), ok ? 'good' : 'bad')]; };
  const cleanLine = (l) => ({ account: l.account, debit: r2(l.debit), credit: r2(l.credit), costCenter: l.costCenter || null, partnerId: l.partnerId || null, memo: l.memo || null });
  // same contract as svc.fin.post, applied to a draft that becomes the posted entry
  function checkPostable(r) {
    const per = assertOpen(r.postingDate), lines = (r.lines || []).map(cleanLine).filter((l) => l.debit || l.credit);
    for (const l of lines) if (!F.account(l.account)) P.fail('ACCOUNT_NOT_FOUND', { account: l.account || '?' });
    const t = totals({ lines });
    if (!lines.length || t.dr !== t.cr) P.fail('UNBALANCED_JOURNAL', { debit: money(t.dr), credit: money(t.cr) });
    return { per, lines, total: t.dr };
  }
  function postDraft(r) {
    const c = checkPostable(r);
    Object.assign(r, { lines: c.lines, total: c.total, periodId: c.per.id, postedAt: P.now(), postedBy: P.session.userId });
    P.audit('JOURNAL_POSTED', 'journalEntry', r.id, { sourceType: r.sourceType, sourceId: r.sourceId, total: c.total });
    P.emit('JournalEntryPosted', { id: r.id, sourceType: r.sourceType, sourceId: r.sourceId });
  }
  const journalDef = P.entity({
    key: 'journalEntry', collection: 'journalEntries', path: 'journals', nav: { section: 'fin', order: 3 }, subtitle: 'fin.journalSub', wide: true,
    perm: { read: 'finance.read', create: 'finance.journal.create', update: 'finance.journal.create' },
    title: (r) => r.no, sub: (r) => r.description, statusField: 'status', initial: 'DRAFT', states: ['DRAFT', 'APPROVED', 'POSTED'], number: { field: 'no', prefix: 'JE' },
    editable: (r) => r.status === 'DRAFT',
    columns: ['no', 'postingDate', 'description', 'source', 'total', 'status'],
    fields: [
      { name: 'no', auto: true }, { name: 'postingDate', type: 'date', required: true, default: () => P.today() }, { name: 'description', required: true, wide: true },
      { name: 'total', type: 'money', auto: true }, { name: 'periodId', type: 'ref', collection: 'accountingPeriods', auto: true }, { name: 'source', auto: true, render: sourceCell },
      { name: 'createdBy', type: 'user', auto: true }, { name: 'approvedBy', type: 'user', auto: true }, { name: 'postedBy', type: 'user', auto: true }, { name: 'postedAt', type: 'datetime', auto: true },
      { name: 'lines', type: 'lines', required: true, newLine: () => ({ debit: 0, credit: 0 }), footer: lineFoot, fields: [
        { name: 'account', type: 'select', options: () => accOptions(), required: true, render: (l) => accName(l.account) },
        { name: 'debit', type: 'money', min: 0 }, { name: 'credit', type: 'money', min: 0 },
        { name: 'memo', render: (l) => [l.memo, l.partnerId ? h('span', { class: 'muted' }, ' ' + partnerName(l.partnerId)) : null] },
      ] },
      { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => {
      v.lines = (v.lines || []).map(cleanLine);
      if (!v.lines.length) P.fail('NO_LINES');
      if (v.lines.some((l) => l.debit && l.credit)) P.fail('LINE_BOTH_SIDES');
      Object.assign(v, { sourceType: 'MANUAL', purpose: 'MAIN', legalEntityId: 'le1', currency: P.tenant().currency || 'VND', total: totals(v).dr });
    },
    afterCreate: (row) => { row.sourceId = row.id; row.periodId = (F.periodFor(row.postingDate) || {}).id || null; },
    beforeUpdate: (v, row) => { if (row.status !== 'DRAFT') P.fail('JOURNAL_IMMUTABLE', { no: row.no }); v.lines = (v.lines || []).map(cleanLine); if (v.lines.some((l) => l.debit && l.credit)) P.fail('LINE_BOTH_SIDES'); },
    afterUpdate: (row) => { row.total = totals(row).dr; row.periodId = (F.periodFor(row.postingDate) || {}).id || null; },
    banner: (r) => [
      ['POSTED', 'REVERSED'].includes(r.status) ? UI.note(P.t('fin.immutable')) : null,
      r.reversedBy ? UI.note([P.t('fin.reversedBy') + ' ', P.linkTo('journalEntry', r.reversedBy)], 'warn') : null,
      r.sourceType === 'journalEntry' ? UI.note([P.t('fin.reverses') + ' ', P.linkTo('journalEntry', r.sourceId)], 'warn') : null,
    ],
    commands: [
      { name: 'approve', from: ['DRAFT'], to: 'APPROVED', perm: 'finance.journal.approve', sod: ['createdBy'], primary: true, guard: (r) => { checkPostable(r); }, run: (r) => { r.approvedBy = P.session.userId; r.approvedAt = P.now(); } },
      { name: 'sendBack', from: ['APPROVED'], to: 'DRAFT', perm: 'finance.journal.approve', reason: true, run: (r) => { r.approvedBy = null; } },
      { name: 'post', from: ['APPROVED'], to: 'POSTED', perm: 'finance.journal.post', sod: ['createdBy'], primary: true, confirm: true,
        guard: (r) => { if (P.setting('separateApproverAndPoster', true)) P.sod(r, ['approvedBy']); checkPostable(r); }, run: postDraft },
      { name: 'reverse', from: ['POSTED'], perm: 'finance.journal.reverse', reason: true, danger: true, guard: () => { assertOpen(P.today()); }, run: (r, i) => { F.reverse(r.id, i.reason); (r.statusHistory = r.statusHistory || []).push({ status: 'REVERSED', at: P.now(), by: P.session.userId, cmd: 'reverse', reason: i.reason }); } },
      { name: 'cancel', from: ['DRAFT'], to: 'CANCELLED', perm: 'finance.journal.create', reason: true, danger: true },
    ],
  });
  P.fin.draftJournal = (vals) => {
    P.requireCan('finance.journal.create');
    const row = Object.assign({ postingDate: P.today() }, vals, { status: 'DRAFT', no: P.nextNo('JE') });
    journalDef.beforeCreate(row);
    const created = P.insert('journalEntries', row);
    created.statusHistory = [{ status: 'DRAFT', at: P.now(), by: P.session.userId, cmd: 'create', reason: null }];
    journalDef.afterCreate(created);
    P.audit('JOURNALENTRY.CREATE', 'journalEntry', created.id);
    return created;
  };

  // ---- trial balance and statements ---------------------------------------
  function trialRows(per) {
    const by = P.groupBy(F.lines((l) => l.entry.postingDate <= per.endDate), 'account'), cur = inPeriod(per);
    return P.all('accounts').slice().sort(byCode).map((a) => {
      const lines = by[a.code] || [], now = lines.filter(cur);
      const opening = r2(P.sum(lines.filter((l) => l.entry.postingDate < per.startDate), net)), debit = r2(P.sum(now, 'debit')), credit = r2(P.sum(now, 'credit')), closing = r2(opening + debit - credit);
      return { account: a, opening, debit, credit, closing, move: r2(debit - credit), closingDebit: closing > 0 ? closing : 0, closingCredit: closing < 0 ? -closing : 0 };
    });
  }
  const periodOrCurrent = (periodId) => P.get('accountingPeriods', periodId) || currentPeriod();
  P.fin.trialBalance = (periodId) => {
    const per = periodOrCurrent(periodId), rows = per ? trialRows(per) : [];
    const debit = r2(P.sum(rows, 'closingDebit')), credit = r2(P.sum(rows, 'closingCredit'));
    return { period: per, rows, debit, credit, balanced: debit === credit };
  };
  P.fin.balanceSheet = (periodId) => {
    const rows = P.fin.trialBalance(periodId).rows, of = (type) => rows.filter((r) => r.account.type === type && r.closing), sum = (type) => P.sum(of(type), 'closing');
    const earnings = r2(-(sum('REVENUE') + sum('EXPENSE'))), assets = r2(sum('ASSET')), liabilities = r2(-sum('LIABILITY')), equity = r2(-sum('EQUITY') + earnings);
    return { assets, liabilities, equity, earnings, balanced: assets === r2(liabilities + equity), groups: { ASSET: of('ASSET'), LIABILITY: of('LIABILITY'), EQUITY: of('EQUITY') } };
  };
  P.fin.incomeStatement = (periodId) => {
    const rows = P.fin.trialBalance(periodId).rows.filter((r) => r.move), rev = rows.filter((r) => r.account.type === 'REVENUE'), exp = rows.filter((r) => r.account.type === 'EXPENSE');
    const isCogs = (r) => r.account.code.startsWith('632'), other = exp.filter((r) => !isCogs(r));
    const revenue = r2(-P.sum(rev, 'move')), cogs = r2(P.sum(exp.filter(isCogs), 'move')), expenses = r2(P.sum(other, 'move'));
    return { rev, other, revenue, cogs, gross: r2(revenue - cogs), expenses, profit: r2(revenue - cogs - expenses) };
  };
  P.fin.cashFlow = (periodId) => {
    const per = periodOrCurrent(periodId), cash = F.lines((l) => l.account.startsWith('111') || l.account.startsWith('112'));
    const opening = r2(P.sum(cash.filter((l) => l.entry.postingDate < per.startDate), net)), by = P.groupBy(cash.filter(inPeriod(per)), (l) => l.entry.sourceType || 'other');
    const rows = Object.keys(by).map((k) => ({ label: P.t(P.i18n.has('fin.cf.' + k) ? 'fin.cf.' + k : 'fin.cf.other'), amount: r2(P.sum(by[k], net)) })).filter((r) => r.amount);
    const moved = r2(P.sum(rows, 'amount'));
    return { opening, rows, moved, closing: r2(opening + moved) };
  };
  const repTable = (key, rows) => UI.table({ key, search: false, pageSize: 200, rows, rowClass: (r) => (r.total ? 'row-warn' : ''), cols: [
    { key: 'label', label: () => P.t('fin.item'), render: (r) => (r.total || r.head ? h('strong', null, r.label) : r.label) },
    { key: 'amount', label: () => P.tf('amount'), align: 'right', render: (r) => (r.head ? '' : r.total ? h('strong', null, money(r.amount)) : money(r.amount)) },
  ] });
  const head = (key) => ({ head: true, label: P.t(key) });
  const total = (key, amount) => ({ total: true, label: P.t(key), amount });
  const item = (sign, field) => (r) => ({ label: accName(r.account.code), amount: sign * r[field] });

  function trialView(per) {
    const tb = P.fin.trialBalance(per.id), rows = tb.rows.filter((r) => r.opening || r.debit || r.credit);
    return UI.section(P.t('fin.tb') + ' ' + per.code, [
      UI.note(P.t(tb.balanced ? 'fin.tbOk' : 'fin.tbBad', { debit: money(tb.debit), credit: money(tb.credit) }), tb.balanced ? 'good' : 'bad'),
      UI.table({ key: 'tb:' + per.id, search: false, pageSize: 100, rows, onRow: (r) => P.go(P.href('account', r.account.id)), cols: [
        { key: 'code', label: () => P.tf('code'), value: (r) => r.account.code }, { key: 'name', label: () => P.tf('name'), value: (r) => P.L(r.account.name) },
        amountCol('opening', () => P.t('fin.opening')), amountCol('debit', () => P.t('fin.periodDebit')), amountCol('credit', () => P.t('fin.periodCredit')),
        amountCol('closingDebit', () => P.t('fin.closingDebit')), amountCol('closingCredit', () => P.t('fin.closingCredit')),
      ] }),
      h('div', { class: 'lines-foot' }, P.t('fin.closingDebit') + ': ' + money(tb.debit) + '    ' + P.t('fin.closingCredit') + ': ' + money(tb.credit)),
    ]);
  }
  function sheetView(per) {
    const bs = P.fin.balanceSheet(per.id);
    const rows = [head('fin.assets')].concat(bs.groups.ASSET.map(item(1, 'closing')), [total('fin.totalAssets', bs.assets), head('fin.liabilities')], bs.groups.LIABILITY.map(item(-1, 'closing')), [total('fin.totalLiabilities', bs.liabilities), head('fin.equity')],
      bs.groups.EQUITY.map(item(-1, 'closing')), [{ label: P.t('fin.earnings'), amount: bs.earnings }, total('fin.totalEquity', bs.equity), total('fin.totalSources', r2(bs.liabilities + bs.equity))]);
    return UI.section(P.t('fin.bs') + ' — ' + P.fmt.date(per.endDate), [UI.note(P.t(bs.balanced ? 'fin.bsOk' : 'fin.bsBad'), bs.balanced ? 'good' : 'bad'), repTable('bs:' + per.id, rows)]);
  }
  function incomeView(per) {
    const is = P.fin.incomeStatement(per.id);
    const rows = [head('fin.revenue')].concat(is.rev.map(item(-1, 'move')), [total('fin.netRevenue', is.revenue), { label: P.t('fin.cogs'), amount: is.cogs }, total('fin.gross', is.gross), head('fin.expenses')], is.other.map(item(1, 'move')), [total('fin.totalExpenses', is.expenses), total('fin.profit', is.profit)]);
    return UI.section(P.t('fin.is') + ' ' + per.code, [UI.stats(UI.stat(P.t('fin.netRevenue'), P.fmt.compact(is.revenue)), UI.stat(P.t('fin.gross'), P.fmt.compact(is.gross)), UI.stat(P.t('fin.grossMargin'), is.revenue ? P.fmt.pct(is.gross / is.revenue, 1) : '—'), UI.stat(P.t('fin.profit'), P.fmt.compact(is.profit), null, is.profit < 0 ? 'bad' : null)), repTable('is:' + per.id, rows)]);
  }
  function cashView(per) {
    const cf = P.fin.cashFlow(per.id);
    return UI.section(P.t('fin.cf') + ' ' + per.code, repTable('cf:' + per.id, [total('fin.cashOpening', cf.opening)].concat(cf.rows, [total('fin.cashNet', cf.moved), total('fin.cashClosing', cf.closing)])));
  }
  const periodChecks = (per) => {
    const inside = within(per);
    return [
      { key: 'drafts', blocking: true, href: '#/portal/journals', n: P.where('journalEntries', (j) => ['DRAFT', 'APPROVED'].includes(j.status) && inside(j.postingDate)).length },
      { key: 'bank', blocking: true, href: '#/portal/bank-reconciliation', n: P.where('bankTransactions', (b) => b.status !== 'MATCHED' && inside(b.date)).length },
      { key: 'trial', blocking: true, href: '#/portal/statements', n: P.fin.trialBalance(per.id).balanced ? 0 : 1 },
      { key: 'payments', blocking: false, href: '#/portal/payment-requests', n: P.where('paymentRequests', (p) => p.status === 'PENDING_APPROVAL' && inside(p.date)).length },
      { key: 'depreciation', blocking: false, href: '#/portal/fixed-assets', n: P.find('depreciationRuns', (d) => d.periodId === per.id) ? 0 : 1 },
    ];
  };
  const blockers = (per) => P.sum(periodChecks(per).filter((c) => c.blocking), 'n');
  const checklistTable = (per) => UI.table({ key: 'chk:' + per.id, search: false, rows: periodChecks(per), cols: [
    { key: 'key', label: () => P.t('fin.item'), render: (c) => UI.link(P.t('fin.chk.' + c.key), c.href) },
    { key: 'blocking', label: () => P.tf('type'), render: (c) => UI.badge(c.blocking ? 'HIGH' : 'LOW', P.t(c.blocking ? 'fin.blocking' : 'fin.advisory'), c.blocking ? 'warn' : 'neutral') },
    { key: 'n', label: () => P.t('fin.openItems'), align: 'right', render: (c) => UI.badge(c.n ? 'NO' : 'OK', String(c.n), c.n ? (c.blocking ? 'bad' : 'warn') : 'good') },
  ] });
  const closingView = () => UI.section(P.t('fin.closing'), UI.table({ key: 'closing', search: false, rows: periods(), onRow: (p) => P.go(P.href('accountingPeriod', p.id)), cols: [
    { key: 'code', label: () => P.tf('code') }, { key: 'startDate', label: () => P.tf('startDate'), render: (p) => P.fmt.date(p.startDate) }, { key: 'endDate', label: () => P.tf('endDate'), render: (p) => P.fmt.date(p.endDate) },
    { key: 'status', label: () => P.tf('status'), render: (p) => UI.badge(p.status) },
    { key: 'open', label: () => P.t('fin.openItems'), align: 'right', value: blockers, render: (p) => (p.status === 'CLOSED' ? '—' : String(blockers(p))) },
  ] }));
  P.page({ path: 'statements', perm: 'finance.read', nav: { section: 'fin', order: 1, label: 'nav.statements' }, render: () => {
    const per = pickedPeriod();
    if (!per) return blank(P.t('fin.statements'));
    return UI.page({ title: P.t('fin.statements'), subtitle: P.t('fin.statementsSub'), actions: [periodSelect()], body: UI.tabs([
      { key: 'tb', label: P.t('fin.tb'), render: () => trialView(per) }, { key: 'bs', label: P.t('fin.bs'), render: () => sheetView(per) }, { key: 'is', label: P.t('fin.is'), render: () => incomeView(per) },
      { key: 'cf', label: P.t('fin.cf'), render: () => cashView(per) }, { key: 'closing', label: P.t('fin.closing'), render: closingView },
    ], 'fin-statements') });
  } });

  // ---- accounting periods -------------------------------------------------
  P.entity({
    key: 'accountingPeriod', collection: 'accountingPeriods', path: 'periods', nav: { section: 'fin', order: 4 }, subtitle: 'fin.periodSub', edit: false,
    perm: { read: 'finance.read', create: 'finance.period.manage' },
    title: (r) => r.code, statusField: 'status', initial: 'OPEN',
    columns: ['code', 'startDate', 'endDate', 'legalEntityId', 'status'],
    fields: [{ name: 'code', required: true }, { name: 'startDate', type: 'date', required: true }, { name: 'endDate', type: 'date', required: true }, { name: 'legalEntityId', type: 'ref', collection: 'legalEntities', default: 'le1' }, { name: 'status', type: 'select', auto: true }],
    beforeCreate: (v) => { const clash = P.find('accountingPeriods', (p) => p.startDate <= v.endDate && v.startDate <= p.endDate); if (clash || v.endDate < v.startDate) P.fail('DUPLICATE', { what: clash ? clash.code : v.code }); },
    overview: (r) => UI.section(P.t('fin.checklist'), checklistTable(r)),
    commands: [
      { name: 'close', from: ['OPEN'], to: 'CLOSED', perm: 'finance.period.close', primary: true, confirm: true, guard: (r) => { const n = blockers(r); if (n) P.fail('PERIOD_CHECKLIST_OPEN', { n }); }, run: (r) => { r.closedBy = P.session.userId; r.closedAt = P.now(); P.audit('PERIOD_CLOSED', 'accountingPeriod', r.id, { code: r.code }); } },
      { name: 'reopen', from: ['CLOSED'], to: 'OPEN', perm: 'finance.period.close', reason: true, danger: true, run: (r, i) => { r.reopenedBy = P.session.userId; P.audit('PERIOD_REOPENED', 'accountingPeriod', r.id, { code: r.code, reason: i.reason }); } },
    ],
    tabs: [{ key: 'journals', count: (r) => P.where('journalEntries', (j) => within(r)(j.postingDate)).length, render: (r) => UI.section(null, P.rel('journalEntry', P.where('journalEntries', (j) => within(r)(j.postingDate)), ['no', 'postingDate', 'description', 'total', 'status'])) }],
  });

  // ---- receivables --------------------------------------------------------
  const BUCKETS = ['B0', 'B30', 'B60', 'B90', 'B90P'];
  const BUCKET_KIND = { B0: 'good', B30: 'warn', B60: 'bad', B90: 'bad', B90P: 'bad' };
  const bucketOf = (dueDate) => { const d = P.daysBetween(dueDate, P.today()); return d <= 0 ? 'B0' : d <= 30 ? 'B30' : d <= 60 ? 'B60' : d <= 90 ? 'B90' : 'B90P'; };
  const agingRow = (id, docs, open) => docs.reduce((row, d) => { const amount = open(d); row[bucketOf(d.dueDate)] += amount; row.total += amount; return row; }, { id, B0: 0, B30: 0, B60: 0, B90: 0, B90P: 0, total: 0 });
  const aging = (docs, key, open) => { const by = P.groupBy(docs, key); return Object.keys(by).map((id) => agingRow(id, by[id], open)); };
  const isOpen = (d) => ['POSTED', 'PARTIALLY_PAID'].includes(d.status);
  const billOpen = (b) => r0(b.total - (b.paid || 0));
  const openBills = () => P.where('supplierBills', isOpen);
  P.fin.arAging = () => { const rows = aging(F.openInvoices(), 'dealerAccountId', F.outstanding); return { rows, total: r2(P.sum(rows, 'total')) }; };
  P.fin.apAging = () => { const rows = aging(openBills(), 'supplierId', billOpen); return { rows, total: r2(P.sum(rows, 'total')) }; };
  const agingCols = (partnerLabel, partnerCell, partnerText) => [{ key: 'partner', label: partnerLabel, render: partnerCell, text: partnerText, value: partnerText }].concat(BUCKETS.map((b) => amountCol(b, () => P.t('fin.bucket.' + b))), [amountCol('total', () => P.t('c.total'))]);
  const agingStats = (rows) => UI.stats(BUCKETS.map((b) => UI.stat(P.t('fin.bucket.' + b), P.fmt.compact(P.sum(rows, b)), null, b === 'B0' ? null : BUCKET_KIND[b])), UI.stat(P.t('c.total'), P.fmt.compact(P.sum(rows, 'total')), null, 'info'));
  const einv = (r) => r.eInvoiceStatus || 'NOT_SENT';
  const invoiceJournalRows = (inv) => {
    const docs = new Set([inv.id].concat(P.where('receipts', (x) => x.invoiceId === inv.id).map((x) => x.id), P.where('creditNotes', (x) => x.invoiceId === inv.id).map((x) => x.id)));
    const base = P.where('journalEntries', (j) => ['customerInvoice', 'receipt', 'creditNote'].includes(j.sourceType) && docs.has(j.sourceId)), ids = new Set(base.map((j) => j.id));
    return base.concat(P.where('journalEntries', (j) => j.sourceType === 'journalEntry' && ids.has(j.sourceId)));
  };
  const lineAmount = (l) => r0(l.qty * l.price * (1 - (l.discountPct || 0) / 100));
  P.fin.creditNote = (inv, amount, reason) => {
    amount = r0(amount);
    if (amount <= 0 || amount > F.outstanding(inv)) P.fail('OVERPAYMENT', { outstanding: money(F.outstanding(inv)) });
    assertOpen(P.today());
    const tax = r0((amount * (inv.tax || 0)) / (inv.total || 1));
    const cn = P.insert('creditNotes', { no: P.nextNo('GG'), invoiceId: inv.id, dealerAccountId: inv.dealerAccountId, amount, tax, currency: inv.currency || 'VND', date: P.today(), reason: reason || null, status: 'POSTED' });
    F.post({ sourceType: 'creditNote', sourceId: cn.id, date: cn.date, description: cn.no + ' ' + inv.no, lines: [{ account: '521', debit: amount - tax }, { account: '3331', debit: tax }, { account: '131', credit: amount, partnerId: inv.dealerAccountId }] });
    const paid = r0((inv.paid || 0) + amount);
    Object.assign(inv, { paid, credited: r0((inv.credited || 0) + amount), status: paid >= inv.total ? 'PAID' : 'PARTIALLY_PAID' });
    return cn;
  };
  P.entity({
    key: 'customerInvoice', collection: 'customerInvoices', path: 'invoices', nav: { section: 'fin', order: 5 }, subtitle: 'fin.invoiceSub', create: false, edit: false,
    perm: { read: 'finance.read_ar' },
    title: (r) => r.no, sub: (r) => P.labelOf('dealerAccounts', r.dealerAccountId), statusField: 'status', scope: (r) => P.canSeeDealer(r.dealerAccountId),
    rowClass: (r) => (isOpen(r) && r.dueDate < P.today() ? 'row-warn' : ''),
    columns: ['no', 'date', 'dealerAccountId', 'dueDate', 'total', 'paid', amountCol('outstanding', () => P.tf('outstanding'), F.outstanding),
      { key: 'bucket', label: () => P.t('f.bucket'), render: (r) => (isOpen(r) ? UI.badge(bucketOf(r.dueDate), P.t('fin.bucket.' + bucketOf(r.dueDate)), BUCKET_KIND[bucketOf(r.dueDate)]) : '') }, 'status'],
    fields: [
      { name: 'no' }, { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts' }, { name: 'salesOrderId', type: 'ref', collection: 'salesOrders' }, { name: 'deliveryId', render: (r) => docLink('delivery', 'deliveries', r.deliveryId) },
      { name: 'date', type: 'date' }, { name: 'dueDate', type: 'date' }, { name: 'currency' }, { name: 'subtotal', type: 'money' }, { name: 'discount', type: 'money' }, { name: 'tax', type: 'money' }, { name: 'total', type: 'money' }, { name: 'paid', type: 'money' },
      { name: 'eInvoiceNo' }, { name: 'eInvoiceStatus', render: (r) => UI.badge(einv(r)) }, { name: 'eInvoiceCode' },
      { name: 'lines', type: 'lines', fields: [{ name: 'productId', type: 'ref', collection: 'products' }, { name: 'lotId', type: 'ref', collection: 'inventoryLots' }, { name: 'qty', type: 'number' }, { name: 'price', type: 'money' }, { name: 'discountPct', type: 'number' }, { name: 'taxPct', type: 'number' }, { name: 'amount', type: 'computed', value: (l) => money(lineAmount(l)) }], footer: (r) => P.tf('total') + ': ' + money(r.total) },
      { name: 'status', type: 'select' },
    ],
    extraKv: (r) => [[P.tf('outstanding'), money(F.outstanding(r))], r.credited ? [P.t('fin.creditNotes'), money(r.credited)] : null],
    banner: (r) => [isOpen(r) && r.dueDate < P.today() ? UI.note(P.t('fin.overdueNote', { n: P.daysBetween(r.dueDate, P.today()), amount: money(F.outstanding(r)) }), 'warn') : null, einv(r) !== 'ACCEPTED' ? UI.note(P.t('fin.einvSim')) : null],
    listTop: (rows) => agingStats([agingRow('all', rows.filter(isOpen), F.outstanding)]),
    commands: [
      { name: 'receive', from: ['POSTED', 'PARTIALLY_PAID'], to: (r) => r.status, perm: 'finance.invoice.receive', primary: true,
        form: [{ name: 'amount', type: 'money', required: true, min: 1 }, { name: 'method', type: 'select', options: ['BANK', 'CASH'], required: true }, { name: 'date', type: 'date', required: true }],
        values: (r) => ({ amount: F.outstanding(r), method: 'BANK', date: P.today(), key: P.id('rcv') }),
        guard: (r, i) => { if (i.date) assertOpen(i.date); }, run: (r, i) => { P.svc.billing.receive(r.id, i.amount, i.method, i.date, i.key); } },
      { name: 'creditNote', from: ['POSTED', 'PARTIALLY_PAID'], to: (r) => r.status, perm: 'finance.credit_note.create', reason: true, form: [{ name: 'amount', type: 'money', required: true, min: 1 }], run: (r, i) => { P.fin.creditNote(r, i.amount, i.reason); } },
      { name: 'cancel', from: ['POSTED'], to: 'CANCELLED', perm: 'finance.journal.reverse', reason: true, danger: true,
        guard: (r) => { if (r.paid) P.fail('INVOICE_HAS_RECEIPTS'); assertOpen(P.today()); },
        run: (r, i) => { for (const j of P.where('journalEntries', (x) => x.sourceType === 'customerInvoice' && x.sourceId === r.id && x.status === 'POSTED')) F.reverse(j.id, i.reason); } },
      { name: 'sendEInvoice', from: ['POSTED', 'PARTIALLY_PAID', 'PAID'], perm: 'finance.invoice.einvoice', show: (r) => einv(r) === 'NOT_SENT', run: (r) => { r.eInvoiceStatus = 'SUBMITTED'; r.eInvoiceSubmittedAt = P.now(); } },
      { name: 'confirmEInvoice', from: ['POSTED', 'PARTIALLY_PAID', 'PAID'], perm: 'finance.invoice.einvoice', show: (r) => einv(r) === 'SUBMITTED', run: (r) => { r.eInvoiceStatus = 'ACCEPTED'; r.eInvoiceCode = 'M1-' + String(Date.now()).slice(-9); } },
    ],
    tabs: [
      { key: 'receipts', count: (r) => P.where('receipts', (x) => x.invoiceId === r.id).length, render: (r) => UI.section(null, UI.table({ key: 'rc:' + r.id, search: false, rows: P.where('receipts', (x) => x.invoiceId === r.id), cols: [
        { key: 'no', label: () => P.tf('no') }, { key: 'date', label: () => P.tf('date'), render: (x) => P.fmt.date(x.date) }, amountCol('amount', () => P.tf('amount')),
        { key: 'method', label: () => P.t('f.method'), render: (x) => P.ts(x.method) }, { key: 'createdBy', label: () => P.tf('createdBy'), render: (x) => P.userName(x.createdBy) },
      ] })) },
      { key: 'journals', show: () => P.can('finance.read'), count: (r) => invoiceJournalRows(r).length, render: (r) => UI.section(null, P.rel('journalEntry', invoiceJournalRows(r), ['no', 'postingDate', 'description', 'total', 'status'])) },
    ],
  });
  P.onBoot(() => { for (const inv of (P.db.customerInvoices || []).filter((i) => !i.eInvoiceStatus && ['iv1', 'iv2'].includes(i.id))) inv.eInvoiceStatus = 'ACCEPTED'; });

  const dealerCell = (r) => UI.link(P.labelOf('dealerAccounts', r.id), '#/portal/dealer-statement/' + r.id);
  const dealerText = (r) => P.labelOf('dealerAccounts', r.id);
  P.page({ path: 'ar-aging', perm: 'finance.read_ar', nav: { section: 'fin', order: 6, label: 'nav.arAging' }, render: () => {
    const all = P.fin.arAging(), rows = all.rows.filter((r) => P.canSeeDealer(r.id)).sort((a, b) => b.total - a.total), ledger = F.balance('131'), ok = all.total === ledger;
    const csv = () => P.exportCsv('ar-aging', 'data.export', [{ label: P.tf('dealerAccountId'), text: dealerText }].concat(BUCKETS.map((b) => ({ key: b, label: P.t('fin.bucket.' + b) })), [{ key: 'total', label: P.t('c.total') }]), rows);
    return UI.page({ title: P.t('fin.arAging'), subtitle: P.t('fin.arAgingSub'), actions: [UI.btn(P.t('fin.export'), csv, 'ghost')], body: [
      agingStats(rows),
      P.can('finance.read') && P.dataScope() === 'all' ? UI.note(P.t(ok ? 'fin.arMatch' : 'fin.arMismatch', { aging: money(all.total), ledger: money(ledger) }), ok ? 'good' : 'bad') : null,
      UI.section(null, UI.table({ key: 'ar-aging', rows, pageSize: 20, cols: agingCols(() => P.tf('dealerAccountId'), dealerCell, dealerText) })),
    ] });
  } });
  function statementRows(dealerId) {
    let run = 0;
    return F.lines((l) => l.account.startsWith('131') && l.partnerId === dealerId).sort(byPosting).map((l) => { run = r2(run + net(l)); return { line: l, run }; });
  }
  const statementBody = (dealer) => [
    UI.stats(UI.stat(P.tf('creditLimit'), P.fmt.compact(dealer.creditLimit)), UI.stat(P.t('dealer.exposure'), P.fmt.compact(F.exposure(dealer.id)), null, F.exposure(dealer.id) > (dealer.creditLimit || 0) ? 'bad' : null), UI.stat(P.t('dealer.overdue'), P.fmt.compact(F.overdue(dealer.id)), null, F.overdue(dealer.id) ? 'warn' : null)),
    UI.section(P.t('fin.openInvoices'), P.rel('customerInvoice', F.openInvoices(dealer.id), ['no', 'date', 'dueDate', 'total', 'paid', P.entities.customerInvoice.columns[6], P.entities.customerInvoice.columns[7]], { search: false })),
    UI.section(P.t('fin.movements'), ledgerTable('stm:' + dealer.id, statementRows(dealer.id))),
  ];
  P.page({ path: 'dealer-statement', perm: 'finance.read_ar', nav: { section: 'fin', order: 7, label: 'nav.dealerStatement' }, render: () => {
    const rows = P.where('dealerAccounts', (d) => P.canSeeDealer(d.id));
    return UI.page({ title: P.t('fin.statement'), subtitle: P.t('fin.pickDealer'), body: UI.section(null, UI.table({ key: 'stm-list', rows, onRow: (d) => P.go('#/portal/dealer-statement/' + d.id), cols: [
      { key: 'code', label: () => P.tf('code') }, { key: 'name', label: () => P.tf('name') }, amountCol('creditLimit', () => P.tf('creditLimit')),
      amountCol('exposure', () => P.t('dealer.exposure'), (d) => F.exposure(d.id)), amountCol('overdue', () => P.t('dealer.overdue'), (d) => F.overdue(d.id)),
    ] })) });
  } });
  P.page({ path: 'dealer-statement/:id', perm: 'finance.read_ar', render: (p) => {
    const dealer = P.get('dealerAccounts', p.id), back = { href: '#/portal/dealer-statement', label: P.t('fin.statement') };
    if (!dealer || !P.canSeeDealer(dealer.id)) return UI.page({ title: P.t('err.NOT_FOUND'), back, body: UI.empty(P.t('c.notFoundHint')) });
    return UI.page({ title: P.t('fin.statement') + ': ' + dealer.name, subtitle: P.t('fin.statementSub'), back, actions: [UI.link(P.t('ent.dealerAccount'), P.href('dealerAccount', dealer.id))], body: statementBody(dealer) });
  } });
  P.entities.dealerAccount.tabs.push({
    key: 'receivables', show: () => P.canAny(['finance.read_ar', 'finance.read']), count: (r) => F.openInvoices(r.id).length,
    render: (r) => [h('div', { class: 'actions', style: 'margin-bottom:12px' }, UI.link(P.t('fin.viewStatement'), '#/portal/dealer-statement/' + r.id))].concat(statementBody(r)),
  });

  // ---- payables and supplier payments -------------------------------------
  const pendingFor = (billId) => P.sum(P.where('paymentRequests', (p) => p.billId === billId && p.status === 'PENDING_APPROVAL'), 'amount');
  P.fin.requestPayment = ({ billId, amount, method, date }) => {
    P.requireCan('payment.create');
    const bill = P.get('supplierBills', billId);
    if (!bill || !isOpen(bill)) P.fail('INVALID_TRANSITION', { from: bill ? P.ts(bill.status) : '', cmd: P.t('cmd.pay') });
    amount = r0(amount);
    const open = billOpen(bill) - pendingFor(billId);
    if (amount <= 0 || amount > open) P.fail('OVERPAYMENT', { outstanding: money(open) });
    assertOpen(date || P.today());
    const pr = P.insert('paymentRequests', { no: P.nextNo('DNC'), billId, supplierId: bill.supplierId, amount, currency: 'VND', method: method || 'BANK', date: date || P.today(), status: 'PENDING_APPROVAL', requestedBy: P.session.userId, statusHistory: [{ status: 'PENDING_APPROVAL', at: P.now(), by: P.session.userId, cmd: 'create', reason: null }] });
    P.svc.approval.request({ type: 'SUPPLIER_PAYMENT', entityKey: 'paymentRequest', entityId: pr.id, title: P.t('fin.payTitle', { amount: money(amount), supplier: P.labelOf('suppliers', bill.supplierId), bill: bill.no }), amount, perm: 'payment.approve' });
    P.audit('PAYMENT_REQUESTED', 'paymentRequest', pr.id, { billId, amount });
    return pr;
  };
  P.svc.approval.handle('SUPPLIER_PAYMENT', {
    approved(req) {
      const pr = P.get('paymentRequests', req.entityId);
      if (!pr) return;
      const per = F.periodFor(pr.date), date = per && per.status !== 'CLOSED' ? pr.date : P.today();
      const pay = P.svc.billing.payBill(pr.billId, pr.amount, pr.method, date);
      Object.assign(pr, { paymentId: pay.id, approvedBy: P.session.userId, paidAt: P.now() });
      P.setStatus('paymentRequests', pr.id, 'PAID', 'approve');
    },
    rejected(req) { if (P.get('paymentRequests', req.entityId)) P.setStatus('paymentRequests', req.entityId, 'REJECTED', 'reject', req.decisionReason); },
  });
  const decideRequest = (r, decision, reason) => { const a = P.svc.approval.pendingFor(r.id); if (!a) P.fail('NOT_FOUND'); P.svc.approval.decide(a.id, decision, reason); };
  P.entity({
    key: 'paymentRequest', collection: 'paymentRequests', path: 'payment-requests', nav: { section: 'fin', order: 9 }, subtitle: 'fin.payablesSub', create: false, edit: false,
    perm: { read: 'finance.read' }, title: (r) => r.no, sub: (r) => P.labelOf('suppliers', r.supplierId), statusField: 'status', states: ['PENDING_APPROVAL', 'PAID'],
    columns: ['no', 'supplierId', 'billId', 'amount', 'method', 'date', 'requestedBy', 'status'],
    fields: [
      { name: 'no' }, { name: 'supplierId', type: 'ref', collection: 'suppliers' }, { name: 'billId', render: (r) => docLink('supplierBill', 'supplierBills', r.billId) }, { name: 'amount', type: 'money' },
      { name: 'method', type: 'select' }, { name: 'date', type: 'date' }, { name: 'requestedBy', type: 'user' }, { name: 'approvedBy', type: 'user' }, { name: 'status', type: 'select' },
    ],
    commands: [
      { name: 'approve', from: ['PENDING_APPROVAL'], perm: 'payment.approve', sod: ['requestedBy'], primary: true, confirm: true, run: (r) => decideRequest(r, 'APPROVED') },
      { name: 'reject', from: ['PENDING_APPROVAL'], perm: 'payment.approve', sod: ['requestedBy'], reason: true, danger: true, run: (r, i) => decideRequest(r, 'REJECTED', i.reason) },
    ],
  });
  function payDialog(bill) {
    UI.formModal({
      title: P.t('cmd.pay') + ': ' + bill.no, intro: P.t('fin.payIntro'),
      fields: [{ name: 'amount', type: 'money', required: true, min: 1 }, { name: 'method', type: 'select', options: ['BANK', 'CASH'], required: true }, { name: 'date', type: 'date', required: true }],
      values: { amount: billOpen(bill) - pendingFor(bill.id), method: 'BANK', date: P.today() },
      onSubmit: (v) => P.cmd('payment.request', () => { P.fin.requestPayment({ billId: bill.id, amount: v.amount, method: v.method, date: v.date }); UI.toast(P.t('fin.payRequested'), 'warn'); }),
    });
  }
  const supplierText = (r) => P.labelOf('suppliers', r.id);
  P.page({ path: 'payables', perm: 'finance.read', nav: { section: 'fin', order: 8, label: 'nav.payables' }, render: () => {
    const bills = openBills(), ap = P.fin.apAging(), ledger = r2(-F.balance('331')), ok = ap.total === ledger;
    const billTable = () => UI.section(null, UI.table({ key: 'open-bills', rows: bills, rowClass: (b) => (b.dueDate < P.today() ? 'row-warn' : ''), cols: [
      { key: 'no', label: () => P.tf('no'), render: (b) => docLink('supplierBill', 'supplierBills', b.id) }, { key: 'supplierId', label: () => P.tf('supplierId'), value: (b) => P.labelOf('suppliers', b.supplierId) },
      { key: 'date', label: () => P.tf('date'), render: (b) => P.fmt.date(b.date) }, { key: 'dueDate', label: () => P.tf('dueDate'), render: (b) => P.fmt.date(b.dueDate) },
      amountCol('total', () => P.tf('total')), amountCol('paid', () => P.t('f.paidOut'), (b) => b.paid || 0), amountCol('open', () => P.t('f.payable'), billOpen), amountCol('pending', () => P.t('f.pending'), (b) => pendingFor(b.id)),
      { key: 'bucket', label: () => P.t('f.bucket'), render: (b) => UI.badge(bucketOf(b.dueDate), P.t('fin.bucket.' + bucketOf(b.dueDate)), BUCKET_KIND[bucketOf(b.dueDate)]) },
      { key: 'x', label: '', render: (b) => (P.can('payment.create') && billOpen(b) - pendingFor(b.id) > 0 ? UI.btn(P.t('cmd.pay'), () => payDialog(b), 'primary') : '') },
    ] }));
    const agingTab = () => [agingStats(ap.rows), UI.note(P.t(ok ? 'fin.apMatch' : 'fin.apMismatch', { aging: money(ap.total), ledger: money(ledger) }), ok ? 'good' : 'bad'), UI.section(null, UI.table({ key: 'ap-aging', rows: ap.rows, cols: agingCols(() => P.tf('supplierId'), supplierText, supplierText) }))];
    const requests = P.where('paymentRequests', (p) => p.status === 'PENDING_APPROVAL');
    return UI.page({ title: P.t('fin.payables'), subtitle: P.t('fin.payablesSub'), body: UI.tabs([
      { key: 'bills', label: P.t('fin.openBills'), count: bills.length, render: billTable }, { key: 'aging', label: P.t('fin.apAging'), render: agingTab },
      { key: 'pending', label: P.t('fin.pendingPay'), count: requests.length, render: () => UI.section(null, P.rel('paymentRequest', requests)) },
    ], 'fin-payables') });
  } });

  // ---- cash, bank and reconciliation --------------------------------------
  P.entity({
    key: 'bankAccount', collection: 'bankAccounts', path: 'bank-accounts', nav: { section: 'fin', order: 10 }, detail: false,
    perm: { read: 'finance.read', create: 'finance.bank.manage', update: 'finance.bank.manage' }, statusField: 'status', initial: 'ACTIVE',
    columns: ['code', 'name', 'bankName', 'accountNo', 'currency', 'glAccount', 'status', editCol('bankAccount', 'finance.bank.manage')],
    fields: [
      { name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'bankName', required: true }, { name: 'accountNo', required: true }, { name: 'currency', default: 'VND', required: true },
      { name: 'glAccount', type: 'select', options: () => accOptions((a) => a.code.startsWith('11')), default: '112', required: true, render: (r) => accName(r.glAccount) }, { name: 'status', type: 'select', auto: true },
    ],
  });
  const usedIds = (type) => new Set(P.where('bankTransactions', (b) => b.status === 'MATCHED' && b.matchedType === type).map((b) => b.matchedId));
  const candidate = (type, used) => (d) => (d.method === 'BANK' && !used.has(d.id) ? [{ value: type + ':' + d.id, amount: d.amount, label: d.no + ' — ' + P.fmt.date(d.date) + ' — ' + money(d.amount) }] : []);
  const candidates = (line) => (line.amount > 0 ? P.all('receipts').flatMap(candidate('receipt', usedIds('receipt'))) : P.all('supplierPayments').flatMap(candidate('supplierPayment', usedIds('supplierPayment'))));
  const unmatchedDocs = () => P.all('receipts').flatMap(candidate('receipt', usedIds('receipt'))).length + P.all('supplierPayments').flatMap(candidate('supplierPayment', usedIds('supplierPayment'))).length;
  P.fin.matchBankLine = (lineId, target) => {
    P.requireCan('finance.bank.reconcile');
    const line = P.get('bankTransactions', lineId), doc = line && candidates(line).find((o) => o.value === target);
    if (!line || line.status === 'MATCHED' || !doc) P.fail('NOT_FOUND');
    if (doc.amount !== Math.abs(line.amount)) P.fail('BANK_MATCH_AMOUNT', { line: money(Math.abs(line.amount)), doc: money(doc.amount) });
    const [type, id] = target.split(':');
    P.update('bankTransactions', line.id, { status: 'MATCHED', matchedType: type, matchedId: id, matchedBy: P.session.userId, matchedAt: P.now() });
    P.audit('BANK_LINE_MATCHED', 'bankTransaction', line.id, { type, id });
  };
  P.fin.bookBankLine = (lineId, account) => {
    P.requireCan('finance.bank.reconcile');
    const line = P.get('bankTransactions', lineId);
    if (!line || line.status === 'MATCHED') P.fail('NOT_FOUND');
    assertOpen(line.date);
    const amount = Math.abs(line.amount), cash = (P.get('bankAccounts', line.bankAccountId) || {}).glAccount || '112';
    const je = F.post({ sourceType: 'bankTransaction', sourceId: line.id, date: line.date, description: line.description, lines: line.amount < 0 ? [{ account, debit: amount }, { account: cash, credit: amount }] : [{ account: cash, debit: amount }, { account, credit: amount }] });
    P.update('bankTransactions', line.id, { status: 'MATCHED', matchedType: 'journalEntry', matchedId: je.id, matchedBy: P.session.userId, matchedAt: P.now() });
  };
  const matchedCell = (b) => {
    if (b.status !== 'MATCHED') return '';
    const doc = b.matchedType === 'journalEntry' ? P.linkTo('journalEntry', b.matchedId) : (P.get(b.matchedType === 'receipt' ? 'receipts' : 'supplierPayments', b.matchedId) || {}).no || b.matchedId;
    return [h('span', { class: 'muted' }, P.t('fin.matchedTo') + ' '), doc];
  };
  function matchDialog(line) {
    const opts = candidates(line);
    if (!opts.length) { UI.toast(P.t('fin.noCandidates'), 'warn'); return; }
    UI.formModal({ title: P.t('fin.match'), intro: line.description + ' — ' + money(line.amount), fields: [{ name: 'target', label: () => P.t('fin.matchTo'), type: 'select', options: () => opts, required: true, wide: true }],
      values: { target: (opts.find((o) => o.amount === Math.abs(line.amount)) || {}).value }, onSubmit: (v) => P.cmd('bank.match', () => { P.fin.matchBankLine(line.id, v.target); UI.toast(P.t('c.saved')); }) });
  }
  const bookDialog = (line) => UI.formModal({ title: P.t('fin.book'), intro: line.description + ' — ' + money(line.amount), fields: [{ name: 'account', type: 'select', options: () => accOptions((a) => !a.code.startsWith('11')), required: true, wide: true }],
    values: { account: line.amount < 0 ? '642' : '515' }, onSubmit: (v) => P.cmd('bank.book', () => { P.fin.bookBankLine(line.id, v.account); UI.toast(P.t('c.saved')); }) });
  const importDialog = () => UI.formModal({ title: P.t('fin.importLine'), fields: [{ name: 'bankAccountId', type: 'ref', collection: 'bankAccounts', required: true }, { name: 'date', type: 'date', required: true, default: () => P.today() }, { name: 'amount', type: 'money', required: true }, { name: 'reference' }, { name: 'description', required: true, wide: true }],
    onSubmit: (v) => P.cmd('bank.import', () => { P.requireCan('finance.bank.reconcile'); const row = P.insert('bankTransactions', Object.assign({ currency: 'VND', status: 'UNMATCHED', matchedType: null, matchedId: null }, v)); P.audit('BANK_LINE_IMPORTED', 'bankTransaction', row.id, { amount: v.amount }); UI.toast(P.t('c.saved')); }) });
  const unmatch = (line) => P.cmd('bank.unmatch', () => { P.requireCan('finance.bank.reconcile'); if (line.matchedType === 'journalEntry') P.fail('JOURNAL_IMMUTABLE', { no: (P.get('journalEntries', line.matchedId) || {}).no || '' }); P.update('bankTransactions', line.id, { status: 'UNMATCHED', matchedType: null, matchedId: null }); P.audit('BANK_LINE_UNMATCHED', 'bankTransaction', line.id); });
  P.page({ path: 'bank-reconciliation', perm: 'finance.read', nav: { section: 'fin', order: 11, label: 'nav.bankRec' }, render: () => {
    const lines = P.all('bankTransactions').slice().sort((a, b) => P.collate(b.date, a.date)), open = lines.filter((b) => b.status !== 'MATCHED'), can = P.can('finance.bank.reconcile');
    return UI.page({ title: P.t('fin.bankRec'), subtitle: P.t('fin.bankRecSub'), actions: [can ? UI.btn('+ ' + P.t('fin.importLine'), importDialog, 'primary') : null], body: [
      UI.stats(UI.stat(P.t('fin.ledgerBank'), P.fmt.compact(F.balance('112'))), UI.stat(P.t('fin.unmatchedLines'), open.length, null, open.length ? 'warn' : null), UI.stat(P.t('fin.unmatchedAmount'), P.fmt.compact(P.sum(open, 'amount'))), UI.stat(P.t('fin.unmatchedDocs'), unmatchedDocs(), null, 'info')),
      UI.section(null, UI.table({ key: 'bank-lines', rows: lines, rowClass: (b) => (b.status === 'MATCHED' ? '' : 'row-warn'), cols: [
        { key: 'date', label: () => P.tf('date'), render: (b) => P.fmt.date(b.date) }, { key: 'bankAccountId', label: () => P.t('f.bankAccountId'), value: (b) => P.labelOf('bankAccounts', b.bankAccountId) },
        { key: 'reference', label: () => P.t('f.reference') }, { key: 'description', label: () => P.tf('description') }, amountCol('amount', () => P.tf('amount')),
        { key: 'status', label: () => P.tf('status'), render: (b) => [UI.badge(b.status), ' ', matchedCell(b)] },
        { key: 'x', label: '', render: (b) => (!can ? '' : b.status === 'MATCHED' ? (b.matchedType === 'journalEntry' ? '' : UI.btn(P.t('fin.unmatch'), () => unmatch(b), 'ghost')) : h('div', { class: 'actions' }, UI.btn(P.t('fin.match'), () => matchDialog(b), 'primary'), UI.btn(P.t('fin.book'), () => bookDialog(b), 'ghost'))) },
      ] })),
    ] });
  } });

  // ---- tax ----------------------------------------------------------------
  P.entity({
    key: 'taxCode', collection: 'taxCodes', path: 'tax-codes', nav: { section: 'fin', order: 13 }, subtitle: 'fin.taxSub', detail: false,
    perm: { read: 'finance.read', create: 'finance.tax.manage', update: 'finance.tax.manage' }, statusField: 'status', initial: 'ACTIVE',
    columns: ['code', 'name', 'ratePct', 'kind', 'account', 'status', editCol('taxCode', 'finance.tax.manage')],
    fields: [
      { name: 'code', required: true }, { name: 'name', type: 'i18n', required: true }, { name: 'ratePct', type: 'number', required: true, min: 0 }, { name: 'kind', type: 'select', options: ['OUTPUT', 'INPUT'], required: true },
      { name: 'account', type: 'select', options: () => accOptions((a) => a.code.startsWith('133') || a.code.startsWith('333')), required: true, render: (r) => accName(r.account) }, { name: 'status', type: 'select', auto: true },
    ],
  });
  const vatRow = (per) => {
    const cur = inPeriod(per), output = r2(-P.sum(F.lines((l) => l.account.startsWith('3331') && cur(l)), net)), input = r2(P.sum(F.lines((l) => l.account.startsWith('133') && cur(l)), net));
    return { per, output, input, payable: r2(output - input) };
  };
  P.fin.vatSummary = () => periods().map(vatRow);
  P.page({ path: 'vat', perm: 'finance.read', nav: { section: 'fin', order: 12, label: 'nav.vat' }, render: () => {
    const per = pickedPeriod();
    if (!per) return blank(P.t('fin.vat'));
    const cur = vatRow(per), lines = F.lines((l) => (l.account.startsWith('3331') || l.account.startsWith('133')) && inPeriod(per)(l)).sort(byPosting);
    return UI.page({ title: P.t('fin.vat'), subtitle: P.t('fin.vatSub'), actions: [periodSelect(), UI.link(P.t('ent.taxCode.pl'), '#/portal/tax-codes')], body: [
      UI.stats(UI.stat(P.t('fin.vatOutput'), money(cur.output)), UI.stat(P.t('fin.vatInput'), money(cur.input)), UI.stat(P.t('fin.vatPayable'), money(cur.payable), per.code, cur.payable > 0 ? 'warn' : 'info')),
      UI.section(P.t('ent.accountingPeriod.pl'), UI.table({ key: 'vat-periods', search: false, rows: P.fin.vatSummary(), cols: [
        { key: 'code', label: () => P.t('f.period'), value: (r) => r.per.code }, { key: 'status', label: () => P.tf('status'), render: (r) => UI.badge(r.per.status) },
        amountCol('output', () => P.t('fin.vatOutput')), amountCol('input', () => P.t('fin.vatInput')), amountCol('payable', () => P.t('fin.vatPayable')),
      ] })),
      UI.section(P.t('fin.vatLines') + ' ' + per.code, UI.table({ key: 'vat-lines:' + per.id, search: false, rows: lines, cols: [
        { key: 'date', label: () => P.t('f.postingDate'), render: (l) => P.fmt.date(l.entry.postingDate) }, { key: 'entry', label: () => P.t('f.entry'), render: (l) => entryCell(l.entry) },
        { key: 'description', label: () => P.tf('description'), render: (l) => l.entry.description }, { key: 'account', label: () => P.t('f.account'), render: (l) => accName(l.account) },
        { key: 'debit', label: () => P.t('f.debit'), align: 'right', render: (l) => (l.debit ? money(l.debit) : '') }, { key: 'credit', label: () => P.t('f.credit'), align: 'right', render: (l) => (l.credit ? money(l.credit) : '') },
      ] })),
    ] });
  } });

  // ---- fixed assets -------------------------------------------------------
  const assetRunLines = (assetId) => P.all('depreciationRuns').flatMap((run) => run.lines.filter((l) => l.assetId === assetId).map((l) => ({ run, amount: l.amount })));
  const accumulated = (a) => r0((a.openingAccumulated || 0) + P.sum(assetRunLines(a.id), 'amount'));
  const monthly = (a) => r0((a.cost - (a.salvageValue || 0)) / (a.usefulLifeMonths || 1));
  const depLine = (a) => ({ assetId: a.id, expenseAccount: a.expenseAccount || '642', costCenter: a.departmentId || null, amount: Math.max(0, Math.min(monthly(a), a.cost - (a.salvageValue || 0) - accumulated(a))) });
  P.fin.runDepreciation = (periodId) => {
    P.requireCan('finance.depreciation.run');
    const per = P.get('accountingPeriods', periodId);
    if (!per) P.fail('NOT_FOUND');
    const done = P.find('depreciationRuns', (d) => d.periodId === per.id);
    if (done) return done;
    if (per.status === 'CLOSED') P.fail('PERIOD_CLOSED', { period: per.code });
    const lines = P.where('fixedAssets', (a) => a.status === 'ACTIVE' && a.acquisitionDate <= per.endDate).map(depLine).filter((l) => l.amount > 0);
    if (!lines.length) P.fail('NOTHING_TO_DEPRECIATE');
    const sum = P.sum(lines, 'amount'), by = P.groupBy(lines, 'expenseAccount'), date = within(per)(P.today()) ? P.today() : per.endDate;
    const je = F.post({ sourceType: 'depreciationRun', sourceId: per.id, date, description: P.t('fin.depDesc', { period: per.code }), lines: Object.keys(by).map((account) => ({ account, debit: P.sum(by[account], 'amount') })).concat([{ account: '214', credit: sum }]) });
    const run = P.insert('depreciationRuns', { no: P.nextNo('KH'), periodId: per.id, period: per.code, date, total: sum, currency: 'VND', journalId: je.id, lines });
    P.audit('DEPRECIATION_RUN', 'accountingPeriod', per.id, { total: sum });
    return run;
  };
  const depDialog = () => UI.formModal({ title: P.t('fin.runDep'), intro: P.t('fin.assetSub'), fields: [{ name: 'periodId', type: 'ref', collection: 'accountingPeriods', filter: (p) => p.status === 'OPEN', required: true }], values: { periodId: (currentPeriod() || {}).id },
    onSubmit: (v) => P.cmd('depreciation.run', () => { const run = P.fin.runDepreciation(v.periodId); UI.toast(P.t('fin.depDone', { period: run.period, total: money(run.total) })); }) });
  P.entity({
    key: 'fixedAsset', collection: 'fixedAssets', path: 'fixed-assets', nav: { section: 'fin', order: 14 }, subtitle: 'fin.assetSub',
    perm: { read: 'finance.read', create: 'finance.asset.manage', update: 'finance.asset.manage' },
    title: (r) => r.code + ' — ' + P.L(r.name), statusField: 'status', initial: 'ACTIVE', editable: (r) => r.status === 'ACTIVE',
    columns: ['code', 'name', 'category', 'acquisitionDate', 'cost', amountCol('accumulated', () => P.t('f.accumulated'), accumulated), amountCol('netBookValue', () => P.t('f.netBookValue'), (r) => r.cost - accumulated(r)), 'status'],
    fields: [
      { name: 'code', required: true, noEdit: true }, { name: 'name', type: 'i18n', required: true }, { name: 'category', type: 'select', options: ['MACHINERY', 'LAB', 'VEHICLE', 'BUILDING', 'IT'], required: true },
      { name: 'departmentId', type: 'ref', collection: 'departments' }, { name: 'acquisitionDate', type: 'date', required: true, noEdit: true, default: () => P.today() }, { name: 'cost', type: 'money', required: true, min: 1, noEdit: true },
      { name: 'salvageValue', type: 'money', default: 0, min: 0, noEdit: true }, { name: 'usefulLifeMonths', type: 'number', required: true, min: 1, default: 60 },
      { name: 'expenseAccount', type: 'select', options: () => accOptions((a) => ['627', '641', '642'].includes(a.code)), required: true, default: '642', render: (r) => accName(r.expenseAccount) },
      { name: 'fundingAccount', type: 'select', options: () => accOptions((a) => ['112', '331', '411'].includes(a.code)), required: true, default: '112', noEdit: true, render: (r) => accName(r.fundingAccount) },
      { name: 'status', type: 'select', auto: true },
    ],
    beforeCreate: (v) => { assertOpen(v.acquisitionDate); if (P.find('fixedAssets', (a) => a.code === v.code)) P.fail('DUPLICATE', { what: v.code }); v.openingAccumulated = 0; v.currency = 'VND'; },
    afterCreate: (r) => { F.post({ sourceType: 'fixedAsset', sourceId: r.id, purpose: 'ACQUISITION', date: r.acquisitionDate, description: P.t('fin.acqDesc', { code: r.code }), lines: [{ account: '211', debit: r.cost }, { account: r.fundingAccount, credit: r.cost }] }); },
    extraKv: (r) => [[P.t('f.monthlyDepreciation'), money(monthly(r))], [P.t('f.accumulated'), money(accumulated(r))], [P.t('f.netBookValue'), money(r.cost - accumulated(r))]],
    listActions: [{ label: () => P.t('fin.runDep'), perm: 'finance.depreciation.run', run: depDialog }],
    listTop: () => UI.section(P.t('fin.depRuns'), UI.table({ key: 'dep-runs', search: false, rows: P.all('depreciationRuns'), cols: [
      { key: 'no', label: () => P.tf('no') }, { key: 'period', label: () => P.t('f.period') }, { key: 'date', label: () => P.t('f.postingDate'), render: (d) => P.fmt.date(d.date) },
      amountCol('total', () => P.tf('total')), { key: 'journalId', label: () => P.t('f.entry'), render: (d) => P.linkTo('journalEntry', d.journalId) }, { key: 'createdBy', label: () => P.tf('createdBy'), render: (d) => P.userName(d.createdBy) },
    ] })),
    commands: [{ name: 'dispose', from: ['ACTIVE'], to: 'DISPOSED', perm: 'finance.asset.manage', reason: true, danger: true, guard: () => { assertOpen(P.today()); },
      run: (r) => { const worn = accumulated(r); F.post({ sourceType: 'fixedAsset', sourceId: r.id, purpose: 'DISPOSAL', description: P.t('fin.dispDesc', { code: r.code }), lines: [{ account: '214', debit: worn }, { account: '811', debit: r.cost - worn }, { account: '211', credit: r.cost }] }); r.disposedAt = P.today(); } }],
    tabs: [{ key: 'depreciation', count: (r) => assetRunLines(r.id).length, render: (r) => UI.section(P.t('fin.depHistory'), UI.table({ key: 'dep:' + r.id, search: false, rows: assetRunLines(r.id), cols: [
      { key: 'period', label: () => P.t('f.period'), render: (x) => x.run.period }, { key: 'date', label: () => P.t('f.postingDate'), render: (x) => P.fmt.date(x.run.date) }, amountCol('amount', () => P.tf('amount')),
      { key: 'entry', label: () => P.t('f.entry'), render: (x) => P.linkTo('journalEntry', x.run.journalId) },
    ] })) }],
  });

  // ---- cost accounting ----------------------------------------------------
  const NO_RATE = { laborPerUnit: 0, overheadPerUnit: 0, overheadPerBatch: 0 };
  const rateFor = (product) => { const rates = P.all('costRates'); return rates.find((r) => r.dosageForm === product.dosageForm) || rates.find((r) => r.dosageForm === 'DEFAULT') || NO_RATE; };
  const materialLine = (c) => {
    const lot = P.get('inventoryLots', c.materialLotId || c.lotId) || {}, productId = c.productId || lot.productId, qty = Number(c.qty) || 0;
    const unitCost = lot.unitCost || (P.get('products', productId) || {}).standardCost || 0;
    return { productId, lotNo: lot.lotNo || '', plannedQty: c.plannedQty, qty, unitCost, amount: r0(qty * unitCost) };
  };
  P.fin.batchCost = (b) => {
    const product = P.get('products', b.productId) || {}, rate = rateFor(product), qty = Number(b.qty || b.actualQty || b.outputQty || b.plannedQty) || 0, lines = (b.consumptions || []).map(materialLine);
    const materials = P.sum(lines, 'amount'), labor = r0((rate.laborPerUnit || 0) * qty), overhead = r0((rate.overheadPerUnit || 0) * qty + (qty ? rate.overheadPerBatch || 0 : 0));
    const sum = materials + labor + overhead, unit = qty ? sum / qty : 0, standard = product.standardCost || 0;
    return { batch: b, product, qty, lines, materials, labor, overhead, total: sum, unit, standard, variance: unit - standard, variancePct: standard && unit ? (unit - standard) / standard : null };
  };
  const costJournal = (batchId) => P.find('journalEntries', (j) => j.sourceType === 'productionBatch' && j.sourceId === batchId && j.purpose === 'COST');
  const inOpening = (batchId) => ((P.get('journalEntries', 'je_open_stock') || {}).openingBatchIds || []).includes(batchId);
  P.fin.postBatchCost = (batchId) => {
    const b = P.get('productionBatches', batchId);
    if (!b || !F.account('155') || !F.account('152')) return null;
    const c = P.fin.batchCost(b);
    if (!c.materials) return null;
    return F.post({ sourceType: 'productionBatch', sourceId: b.id, purpose: 'COST', description: P.t('fin.batchCostDesc', { no: b.batchNo || b.id }), lines: [{ account: '155', debit: c.materials }, { account: '152', credit: c.materials }] });
  };
  P.on('BatchCompleted', (p) => { try { P.fin.postBatchCost(p.batchId); } catch (e) { P.audit('BATCH_COST_NOT_POSTED', 'productionBatch', p.batchId, { error: e.code || String(e.message) }); } });
  const varianceCell = (c) => (c.variancePct == null ? '—' : UI.badge(c.variancePct > 0.02 ? 'HIGH' : 'OK', (c.variancePct > 0 ? '+' : '') + P.fmt.pct(c.variancePct, 1), c.variancePct > 0.02 ? 'bad' : c.variancePct < -0.02 ? 'good' : 'neutral'));
  const postedCell = (b) => { const j = costJournal(b.id); return j ? P.linkTo('journalEntry', j.id) : inOpening(b.id) ? h('span', { class: 'muted' }, P.t('fin.inOpening')) : UI.badge('PENDING', P.t('fin.notPosted'), 'warn'); };
  const costCol = (key, label, digits) => ({ key, label, align: 'right', value: (c) => c[key], render: (c) => (digits ? P.fmt.money(Math.round(c[key])) : money(c[key])) });
  function productCostRows() {
    const by = P.groupBy(P.all('productionBatches').map(P.fin.batchCost).filter((c) => c.qty), (c) => c.batch.productId);
    return P.where('products', (p) => p.type === 'FINISHED').map((p) => {
      const costs = by[p.id] || [], qty = P.sum(costs, 'qty'), lots = P.where('inventoryLots', (l) => l.productId === p.id && l.qty > 0), stock = P.sum(lots, 'qty');
      const actual = qty ? P.sum(costs, 'total') / qty : null, stockCost = stock ? P.sum(lots, (l) => l.qty * (l.unitCost || 0)) / stock : null, basis = actual || stockCost || p.standardCost || 0;
      return { product: p, batches: costs.length, actual, stockCost, standard: p.standardCost || 0, variancePct: actual && p.standardCost ? (actual - p.standardCost) / p.standardCost : null, margin: p.listPrice ? (p.listPrice - basis) / p.listPrice : null };
    });
  }
  const orDash = (n) => (n == null ? '—' : money(Math.round(n)));
  P.page({ path: 'batch-costs', perm: 'costing.read', nav: { section: 'fin', order: 15, label: 'nav.costing' }, render: () => {
    const costs = P.all('productionBatches').map(P.fin.batchCost);
    const batchTab = () => UI.section(null, UI.table({ key: 'batch-costs', rows: costs, onRow: (c) => P.go('#/portal/batch-costs/' + c.batch.id), cols: [
      { key: 'batchNo', label: () => P.tf('batchNo'), value: (c) => c.batch.batchNo || c.batch.id }, { key: 'product', label: () => P.tf('productId'), value: (c) => P.L(c.product.name) }, { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (c) => P.fmt.num(c.qty) },
      costCol('materials', () => P.t('fin.materials')), costCol('labor', () => P.t('fin.labor')), costCol('overhead', () => P.t('fin.overhead')), costCol('unit', () => P.t('fin.unitActual'), true), costCol('standard', () => P.t('fin.unitStandard')),
      { key: 'variance', label: () => P.t('fin.variance'), value: (c) => c.variancePct, render: varianceCell }, { key: 'posted', label: () => P.t('fin.costPosted'), render: (c) => postedCell(c.batch) },
    ] }));
    const productTab = () => UI.section(null, UI.table({ key: 'product-costs', rows: productCostRows(), cols: [
      { key: 'code', label: () => P.tf('code'), value: (r) => r.product.code }, { key: 'name', label: () => P.tf('productId'), value: (r) => P.L(r.product.name) }, { key: 'batches', label: () => P.t('fin.batches'), align: 'right' },
      costCol('standard', () => P.t('fin.unitStandard')), { key: 'actual', label: () => P.t('fin.avgActual'), align: 'right', render: (r) => orDash(r.actual) }, { key: 'stockCost', label: () => P.t('fin.stockCost'), align: 'right', render: (r) => orDash(r.stockCost) },
      { key: 'variance', label: () => P.t('fin.variance'), value: (r) => r.variancePct, render: varianceCell }, { key: 'listPrice', label: () => P.t('f.listPrice'), align: 'right', render: (r) => money(r.product.listPrice) },
      { key: 'margin', label: () => P.t('fin.margin'), align: 'right', value: (r) => r.margin, render: (r) => (r.margin == null ? '—' : P.fmt.pct(r.margin, 1)) },
    ] }));
    return UI.page({ title: P.t('fin.costing'), subtitle: P.t('fin.costingSub'), actions: [UI.link(P.t('ent.costRate.pl'), '#/portal/cost-rates')], body: UI.tabs([{ key: 'batches', label: P.t('fin.batchCosts'), count: costs.length, render: batchTab }, { key: 'products', label: P.t('fin.productCosts'), render: productTab }], 'fin-costing') });
  } });
  P.page({ path: 'batch-costs/:id', perm: 'costing.read', render: (p) => {
    const b = P.get('productionBatches', p.id), back = { href: '#/portal/batch-costs', label: P.t('fin.costing') };
    if (!b) return UI.page({ title: P.t('err.NOT_FOUND'), back, body: UI.empty(P.t('c.notFoundHint')) });
    const c = P.fin.batchCost(b), canPost = P.can('costing.post') && !costJournal(b.id) && !inOpening(b.id) && c.materials > 0;
    const post = () => P.cmd('costing.post', () => { P.requireCan('costing.post'); P.fin.postBatchCost(b.id); UI.toast(P.t('c.done', { what: P.t('fin.postCost') })); });
    return UI.page({ title: [P.t('fin.batchCosts') + ': ' + (b.batchNo || b.id), h('span', { class: 'head-tag' }, UI.badge(b.status))], subtitle: P.L(c.product.name), back, actions: [canPost ? UI.btn(P.t('fin.postCost'), post, 'primary') : null], body: [
      UI.stats(UI.stat(P.t('fin.materials'), P.fmt.compact(c.materials)), UI.stat(P.t('fin.labor'), P.fmt.compact(c.labor)), UI.stat(P.t('fin.overhead'), P.fmt.compact(c.overhead)), UI.stat(P.t('fin.totalCost'), P.fmt.compact(c.total), null, 'info'), UI.stat(P.t('fin.unitActual'), money(Math.round(c.unit)), P.t('fin.unitStandard') + ': ' + money(c.standard), c.variancePct > 0.02 ? 'bad' : null)),
      UI.section(null, UI.kv([[P.tf('productId'), docLink('product', 'products', b.productId)], [P.tf('qty'), P.fmt.num(c.qty) + ' ' + (b.uom || '')], [P.t('fin.variance'), varianceCell(c)], [P.t('fin.costPosted'), postedCell(b)], [P.t('fin.method'), P.t('fin.methodText')]])),
      UI.section(P.t('fin.materialLines'), UI.table({ key: 'bc:' + b.id, search: false, pageSize: 50, rows: c.lines, cols: [
        { key: 'productId', label: () => P.tf('productId'), render: (l) => P.labelOf('products', l.productId) }, { key: 'lotNo', label: () => P.tf('lotNo') },
        { key: 'plannedQty', label: () => P.t('f.plannedQty'), align: 'right', render: (l) => P.fmt.num(l.plannedQty) }, { key: 'qty', label: () => P.tf('qty'), align: 'right', render: (l) => P.fmt.num(l.qty) },
        amountCol('unitCost', () => P.tf('unitCost')), amountCol('amount', () => P.tf('amount')),
      ] })),
    ] });
  } });
  P.entity({
    key: 'costRate', collection: 'costRates', path: 'cost-rates', nav: { section: 'fin', order: 16 }, subtitle: 'fin.costingSub', detail: false,
    perm: { read: 'costing.read', create: 'costing.configure', update: 'costing.configure' }, title: (r) => P.t('cost.form.' + r.dosageForm),
    columns: ['dosageForm', 'laborPerUnit', 'overheadPerUnit', 'overheadPerBatch', editCol('costRate', 'costing.configure')],
    fields: [
      { name: 'dosageForm', type: 'select', options: ['DEFAULT', 'POWDER', 'ORAL_SOLUTION', 'INJECTABLE', 'VACCINE', 'TOPICAL'], optPrefix: 'cost.form.', required: true, noEdit: true, render: (r) => P.t('cost.form.' + r.dosageForm) },
      { name: 'laborPerUnit', type: 'money', required: true, min: 0 }, { name: 'overheadPerUnit', type: 'money', required: true, min: 0 }, { name: 'overheadPerBatch', type: 'money', default: 0, min: 0 },
    ],
    beforeCreate: (v) => { if (P.find('costRates', (r) => r.dosageForm === v.dosageForm)) P.fail('DUPLICATE', { what: P.t('cost.form.' + v.dosageForm) }); },
  });
})(window.P);
