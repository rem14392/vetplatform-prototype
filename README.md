# Platform prototype

A clickable prototype of the platform specified in `../docs/requirements-final.md`: Dealer Network Management, Customer Retention and the veterinary-medicine manufacturing ERP, in Vietnamese (default) and English.

There is no backend and no build step. Everything runs in the browser, and data is kept in the browser's local storage. All company, dealer, product and person names are fictional sample data.

## Run it

Serve the folder with caching turned off, so the browser always shows the latest version:

```text
python tools/serve.py
http://127.0.0.1:8765
```

Opening `index.html` directly also works. Avoid `python -m http.server`: browsers cache its pages and keep showing an old version after changes.

The dark bar at the top belongs to the prototype, not the product. Use it to switch:

- **App:** management portal, sales mobile app, warehouse, factory and driver app, dealer portal, Store app for dealer shops.
- **Signed in as:** one of the sample people; what you see and can do follows their role.
- **Tenant:** shown when the person belongs to more than one organization (the independent agent).
- **Language:** Vietnamese or English.
- **Offline:** simulates a lost connection for the device apps.
- **Presenter mode:** hides this bar and opens a branded sign-in screen, so a customer sees a product rather than a test harness. Move the pointer to the top edge of the screen, or press Alt+Shift+P, to bring the bar back.
- **Scope:** "Keeping customers when people leave" trims the management menu to customer continuity, the dealer network, customer retention and employees, and drops the factory app from the sign-in screen. Every other screen still opens from a link. "Whole platform" shows everything.
- **Feedback (n):** lists every comment collected so far, exports them to a CSV file for Excel, or clears them.
- **Reset sample data:** discards every change.

On a phone the bar folds into one row; **Tùy chọn bản mẫu / Prototype options** opens these controls. The sales, factory and Store apps fill the screen instead of showing a device frame, and the sign-in form comes first.

The **Góp ý / Feedback** button in the top bar (beside the phone in the mobile app) lets the customer comment on the screen they are looking at. Each comment records the screen, the sample person and app in use, and a kind (idea, problem, question, like). Comments stay in this browser and survive Reset sample data, so export them before switching computers.

The moon icon in the top bar switches to dark mode; the arrow icon signs out to the sign-in screen. Each tenant has its own logo and colours under Administration › Tenant settings › Brand (Phú Điền Feed is brown, Sao Biển Aqua is sea blue and LaSan Group uses the blue and yellow of its own website). On a narrow screen the menu becomes a drawer behind the menu button.

In the management portal, menu groups open on click, and "Find a feature" at the top of the menu searches every screen without needing Vietnamese accents. Opening the dealer portal as an internal user offers a one-click switch to a sample dealer user.

Electronic signatures ask for a PIN; the prototype PIN is `1234`.

## Sample tenants

One code base serves every business in feed and veterinary medicines (ADR 0003). Each tenant enables product classes and species groups instead of picking one industry:

| Tenant | Product classes | Species groups | Sign in as |
|---|---|---|---|
| An Khang Vet | Veterinary drugs, vaccines and biologicals | Livestock, poultry | Trần Minh Khang and everyone below |
| Phú Điền Feed | Compound feed, premix, feed additives | Livestock, poultry | Lâm Phú Điền |
| Sao Biển Aqua | Compound feed (shrimp and fish), feed additives, aquaculture environment products, veterinary drugs | Aquaculture | Huỳnh Thanh Tùng (owner), Trương Mỹ Linh (area manager), Lê Hoàng Phúc, Nguyễn Thị Diễm, Thạch Văn Sang (sales), Đoàn Ngọc Hân (dealer care) |
| LaSan Group (demo) | Feed additives, aquaculture environment products | Aquaculture, plus babylonia and marine fish | Nguyễn Hải Đăng (owner), Đặng Quốc Việt (area manager), Trần Gia Huy and four others (sales), KS. Mai Thành Đạt (technical support) |

LaSan Group also has dealer portal data: sign in as Võ Văn Bảy (owner) or Nguyễn Thị Mai (staff) of Thủy Sản Ba Tri Thịnh, or Lý Thị Út of Đại lý Tôm Hòa Bình, to see orders, deliveries, invoices, loyalty points, announcements and a technical support case.

Every company has data on every screen. An Khang holds the hand-made sample records; for areas where Phú Điền, Sao Biển or LaSan have none of their own, `js/data/seed-mirror.js` copies An Khang's records at load time, renamed to that company's own products, dealers and people, and adds sample staff for the roles they lack (finance, warehouse, QA and so on).

For a LaSan meeting, press **Guided demo** in the prototype bar or on the sign-in screen. A small panel walks through ten screens in story order (continuity score, the dealers at risk, Trần Gia Huy's departure simulation, the sales app, the dealer portal, the Store app and the delivery map), switching to the right person for each step. The full menu stays usable throughout; the cross closes the tour. In LaSan's data only Huy's four dealers are high risk, so the story centres on him.

Every form field, table column, detail label and measure card has a small **i** icon; hovering, focusing or tapping it explains what the item is for, in both languages. Buttons explain themselves on hover. The explanations live in `js/data/help-*.js` as `help.<label key>` entries, `js/core/help.js` attaches them by matching the label text, and **Show explanations** in the prototype options turns the icons off. `node tools/scenario-help.js` fails if a rendered label has no explanation.

LaSan Group is a demo for a prospect: its products, prices, ingredients and dosages come from lasangroup.vn, while its people, dealers and figures are invented. A notice in the prototype bar and on the sign-in screen says so, and `node tools/scenario-lasan.js` checks it. Packs that must stay private go in `local/` and load through a `<script data-local-pack>` tag; the publish workflow removes them.

Administration › Tenant settings › Product classes & species turns classes and groups on and off. At least one of each must stay on, a class with active products cannot be turned off, and every change is audited with the before and after sets. Company-specific species, such as a local fish name, can be added there in both languages.

## Sample people

| Person | Role | Good for showing |
|---|---|---|
| Trần Minh Khang | Tenant owner | Everything |
| Lê Thị Hương | Sales director | Approvals, risk, handover sign-off |
| Phạm Quốc Bảo | Area manager | Team portfolio, assignments, handover management |
| Nguyễn Văn Tâm | Sales representative | Six dealers that depend on him alone |
| Đỗ Thị Lan, Huỳnh Gia Huy | Sales representatives | Successors; Huy prefers English |
| Võ Thành Đạt | Independent agent | Two tenants, one identity, no data crossing |
| Bùi Thị Mai | Dealer care | Cases, loyalty, campaigns |
| Hoàng Văn Sơn, Tạ Thị Bích | Finance controller, accountant | Journals, receipts, period close |
| Đặng Thị Thu, Quách Văn Long | Procurement officer, manager | Purchase orders and their approval |
| Lý Văn Hùng, Cao Thị Diệp | Warehouse operator, manager | Receiving, picking, adjustments |
| Trịnh Quang Huy | Production planner | Planning, production orders |
| Mai Văn Phúc, Lưu Thị Kim | Production operators | Batch record steps, performer and verifier |
| Ngô Thị Yến | QC analyst | Inspections |
| Vũ Đức Anh | QA approver | Batch release, deviations, recall |
| Phan Thị Ngọc | Regulatory affairs | Registrations, controlled substances |
| Dương Thị Hoa | HR manager | Departures, leave, payroll |
| Tô Minh Đức | Tenant administrator | Settings, roles, audit, localization, monitoring |
| Châu Văn Lợi, Susan Trương | Dealer owner, dealer staff | Dealer portal in Vietnamese and in English |
| Platform Operations | Platform administrator | No access to tenant business data |

## Walkthroughs

**Before anyone leaves (the core value)**

1. As the owner, the first menu item is Customer continuity. It opens on the continuity index: how much of today's revenue would stay if each dealer's salesperson left tomorrow.
2. Under "If this person left tomorrow", open the simulation for Nguyễn Văn Tâm. Nothing is changed and he cannot see it. It shows the dealers and revenue at stake and proposes backups.
3. Apply the proposed backups, or fix single gaps from the worklist (assign a backup, schedule a manager introduction, invite the dealer to the portal). The index moves immediately.
4. Open any dealer and look at the Departure readiness tab for the checklist behind its score.
5. Open Dealer map in the Dealer network menu: every dealer is a dot sized by sales and coloured by readiness. Pick one to see who looks after it and what is at stake if that person left.

**The same platform in another sector**

1. Sign in as Huỳnh Thanh Tùng (Sao Biển Aqua, from "Someone else" on the sign-in screen or the prototype bar). The brand, menu wording and products change; the continuity cockpit works exactly as it does for An Khang.
2. Open the simulation for Lê Hoàng Phúc: he alone holds the five southwest-coast shrimp dealers, none with a backup.
3. Open Dealer map: shrimp shops along the coast, pangasius stores along the river, filtered by region.
4. Open Products: shrimp and fish feed in 25 kg bags, pond-bottom probiotics, water treatment and an aquaculture drug, each in its product class and only for aquaculture species.

**Ask the AI assistant**

Use the "Ask the AI assistant" button at the bottom right of any portal page, or AI decision assistant in the menu. Try the suggested questions, in Vietnamese or English:

- "I want to enter the Northern market. How many salespeople do I need and what should the sales strategy be?" Then ask again with "40% coverage".
- "Why are Sông Hậu's sales falling and how do we keep them?" Then confirm one of the suggested actions.
- "What happens if Nguyễn Văn Tâm leaves?"
- "Brief a successor on Hòa Bình."

Every answer lists its evidence, assumptions, data sources and confidence. Sign in as a sales representative and ask about another person's departure to see a refusal. The assistant in this prototype is simulated: answers are computed by rules over the sample data, with no language model.

**A salesperson resigns**

1. As the owner, open Risk in the Customer retention menu: Tâm's dealers score high because one person holds almost every interaction.
2. As the HR manager, open Employees, choose Nguyễn Văn Tâm, record the departure. An offboarding case and a handover case open with a snapshot of his portfolio.
3. Still as HR, restrict access. Switch to Tâm: he can read but not write.
4. As the area manager, open the handover: assess risk, choose a successor per dealer, transfer. Assignments, open commitments and tasks move; history stays.
5. Notify dealers. Each notice is written in that contact's own language.
6. As a successor, tick the checklist and confirm acceptance. As the sales director, review and approve completion with a signature. Completion is refused while anything mandatory is open.
7. As HR, revoke access at any point: it never waits for the handover. Switch to Tâm to see the locked-out screen.
8. Monitoring in the Customer retention menu now tracks his former dealers at 30, 60 and 90 days.

**An agent working for two manufacturers**

Sign in as Võ Thành Đạt. Switch tenant in the prototype bar: each side shows only its own dealers. As the sales director, terminate his agreement in An Khang Vet; his Phú Điền Feed access is untouched.

**Order to cash**

As a sales representative, create a sales order. Try Flor-K (expired registration: blocked), a discount above 8% (goes to approval, and you cannot approve your own), or dealer Tám Hiền (expired trading license: approval). Confirm, allocate (earliest expiry first), plan and dispatch the delivery as warehouse staff, confirm delivery, invoice, then record the receipt as finance. Journals post themselves and always balance.

**Purchase to stock**

As procurement, issue a purchase order (the disqualified supplier is refused). As warehouse staff, receive it: lots arrive in quarantine and cannot be used. As QC, sample and record results; as QA, release. Match the supplier bill, then pay it with a different approver.

**Make and release a batch**

As the planner, release a production order against an approved formula. As an operator in the factory app, dispense by scanning lots and run the batch record step by step; a critical step needs a second person to verify. As QC, test the finished lot. As QA, release it: the producer cannot release their own batch, and an open critical deviation blocks release.

**A dealer shop's counter (Store app, proposed in ADR 0005)**

1. Sign in as Châu Văn Lợi (Thú Y Hòa Bình) or Võ Văn Bảy (Thủy Sản Ba Tri Thịnh) and choose **Cửa hàng / Store** under "Open in", or use the Store button in the dealer portal.
2. Overview lists what needs attention: an expired lot still on the shelf, lots expiring soon and products running low.
3. Sell: tap products, pick a farmer and pay by cash, transfer or on credit. The earliest-expiring usable lot is taken first; prescription drugs ask for the prescription number; a credit sale needs a named farmer.
4. Credit book: who owes what and for how long; collect a repayment. Every sale on credit or repayment is a new line.
5. Stock and Reports: lots and expiry by product, takings, margin and revenue by brand. The shop sells several brands, and its farmers stay with the shop.
6. Nguyễn Thị Mai (staff) can sell and collect but does not see Reports.
7. **Chia sẻ / Sharing** (owner only): the shop chooses, per manufacturer, whether to share daily sell-out quantities, sell-out value and stock levels, and sees every past change. Farmers, the credit book, cost prices and other brands are never shared.
8. On the manufacturer side, as Nguyễn Hải Đăng (LaSan) or Trần Minh Khang (An Khang), open the dealer (Ba Tri Thịnh or Hòa Bình) › **Bán ra và tồn kho / Sell-out and stock**: units sold, the 14-day trend, shop stock and days of cover. The same shared data adds a shop sell-out factor to dealer health, counts as an official channel in readiness, and shows in the departure simulation of Lý Thanh Tâm, Ba Tri Thịnh's primary. Phú Điền sees nothing from Hòa Bình, which shares only with An Khang.
9. Turn sharing off in the shop: the manufacturer's tab says so, keeps what was shared up to that moment, and the health factor disappears.
10. **Kho › Nhập hàng / Stock › Receive**: as Châu Văn Lợi, delivery GH-2612-0032 from An Khang waits with its lots and expiry filled in. Lower a quantity to record a shortfall; the dealer's An Khang team is told. **Đặt hàng** on the Stock screen puts the low An Khang products into the dealer-portal cart.
11. **Recall to farmer level**: as An Khang QA, start a recall on lot TP2609-011 (Amoxi-K) from Traceability and approve it. In Hòa Bình's shop the lot can no longer be sold, the home page flags it, and **Thu hồi / Recalls** lists the farmers who bought it with their phone numbers; record each call and set the remaining stock aside. The recall's Dealers tab at An Khang shows only how many farmers were contacted.

**Deliveries on the map, drivers and carriers (proposed in ADR 0006)**

1. As Nguyễn Hải Đăng (LaSan) or Trần Minh Khang (An Khang), open Logistics › Delivery map. Trucks move along their routes with the next stop and arrival time; switch to "Fast simulation ×60" to watch them drive. Pick a truck to see its stops; "Whole country" also shows parcels with carriers at their latest hub.
2. Logistics › Carriers: Viettel Post, VNPost, GHN, GHTK, J&T and Ahamove. Connect one in sandbox, compare fees for a waiting delivery and create a waybill. The status table shows how each carrier's codes map to one platform status.
3. Open a waybill and press "Receive carrier update" to play the carrier's webhooks: pickup dispatches the delivery through the stock ledger, and delivery confirms it with proof.
4. On a delivery in planning, "Put on a trip" picks a driver and vehicle; cold-chain goods need a refrigerated truck.
5. Sign in as Phạm Văn Tài (LaSan driver) or Trần Văn Bình (An Khang driver) and open the warehouse, factory and driver app › My trip: stops in order, directions, the dealer contact on record, "Delivered" or "Could not deliver". The app shows when location is being shared; it is shared only while a trip runs.
6. Sign in as Lý Thị Út (Đại lý Tôm Hòa Bình) and open her latest order: the truck coming to her, with arrival time. She sees only her own drop-off, never the other dealers on the route.

**Recall**

As QA, open Traceability, pick lot TP2609-011 and see where it came from and which dealers received it. Start a recall and approve it: affected lots are blocked and the dealers see a notice in their portal.

**Languages**

Switch language at any time. Edit a product name in both languages, sign in as Susan Trương to see the dealer portal in English, or open Localization in Administration to rename a term for the whole tenant.

**Monitoring**

Open System health in Administration: every action you performed is a trace with a span waterfall, linked to its audit record. Use the incident simulator to watch an alert fire and recover.

## Tests

```text
node tools/smoke.js                 every route, every person, both languages
node tools/scenario-dnm.js          dealer network, offboarding, handover
node tools/scenario-crp.js          risk, retention, loyalty, dealer care
node tools/scenario-continuity.js   continuity index, departure simulation, AI assistant
node tools/scenario-supply.js       products, formulas, procurement, inventory
node tools/scenario-mfg.js          production, quality, traceability, recall
node tools/scenario-sales.js        order to cash, delivery, commission
node tools/scenario-finance.js      ledger, periods, receivables, payroll
node tools/scenario-kernel.js       settings, roles, import, localization, tracing
node tools/scenario-help.js         an explanation for every rendered label
node tools/scenario-reports.js      dashboards
node tools/scenario-apps.js         sales mobile and dealer portal
node tools/scenario-factory.js      warehouse and factory app
node tools/scenario-store.js        Store app and the LaSan dealer portal
node tools/scenario-fleet.js        drivers, trips, delivery map, carrier waybills
node tools/audit-empty.js           lists screens that open with no data, per company
node tools/scenario-lasan.js        LaSan demo tenant
```

Each scenario loads only its own modules by default; prefix with `ALL=1` to run it with everything loaded.

## Layout

```text
index.html          css/app.css
js/core/            language, data store, permissions, UI kit, entity engine, shared services, shell
js/data/            shared dictionary and sample data
js/modules/         one file per business area (dnm-*, crp-*, erp-*, kernel-*, reports, home)
js/apps/            sales mobile, warehouse and factory, dealer portal, Store app
tools/              headless smoke and scenario tests
DEV-GUIDE.md        how the pieces fit, for anyone extending the prototype
```

## What this prototype is not

- The AI assistant is rule-based over the sample data; no language model is called. Market figures are sample estimates.
- No server, database, real authentication or real integrations. Tenant isolation, tracing, messaging channels, e-invoicing and bank statements are simulated in the browser.
- A failed action is not rolled back as a database transaction would be; guards run before changes to compensate.
- Regulatory, tax, accounting and payroll rules are illustrative configuration, not validated legal content.
- Quarantined lots cannot be moved between warehouses; only released lots transfer.
- Data import covers dealers only.
