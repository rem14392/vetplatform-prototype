(function (P) {
  const UI = P.ui, h = P.h, S = (...a) => P.svgEl(...a);
  P.i18n.add({
    'nav.logistics': ['Giao vận', 'Logistics'],
    'ent.driver': ['Tài xế', 'Driver'], 'ent.driver.pl': ['Tài xế', 'Drivers'],
    'ent.vehicle': ['Phương tiện', 'Vehicle'], 'ent.vehicle.pl': ['Phương tiện', 'Vehicles'],
    'ent.trip': ['Chuyến giao', 'Delivery trip'], 'ent.trip.pl': ['Chuyến giao hàng', 'Delivery trips'],
    'ent.shipment': ['Vận đơn', 'Waybill'], 'ent.shipment.pl': ['Vận đơn đối tác', 'Carrier waybills'],
    'fl.driverSub': ['Tài xế của công ty và tài xế thuê ngoài. Hồ sơ, bằng lái và chuyến giao gắn với công ty, không gắn với điện thoại của một người.', 'Company and contracted drivers. Records, licences and trips belong to the company, not to one person’s phone.'],
    'fl.vehicleSub': ['Xe tải, xe lạnh và xe máy giao hàng, kèm hạn đăng kiểm.', 'Trucks, refrigerated trucks and motorbikes, with inspection dates.'],
    'fl.tripSub': ['Mỗi chuyến gồm một xe, một tài xế và các điểm giao theo thứ tự.', 'Each trip has one vehicle, one driver and its stops in order.'],
    'fl.shipSub': ['Phiếu giao gửi qua Viettel Post, VNPost, GHN, GHTK…; trạng thái cập nhật từ đơn vị vận chuyển.', 'Deliveries sent through Viettel Post, VNPost, GHN, GHTK…; status updates come from the carrier.'],
    'fl.map': ['Bản đồ giao hàng', 'Delivery map'], 'fl.viewFleet': ['Đội xe', 'Fleet'], 'fl.viewAll': ['Cả nước', 'Whole country'],
    'fl.mapSub': ['Xe đang chạy, điểm giao kế tiếp và giờ đến dự kiến; hàng gửi đối tác hiện ở kho trung chuyển gần nhất.', 'Vehicles on the road, the next stop and its arrival time; carrier parcels show at their latest hub.'],
    'fl.onRoad': ['Xe đang chạy', 'Vehicles on the road'], 'fl.stopsLeft': ['Điểm còn phải giao', 'Stops left'], 'fl.parcels': ['Hàng gửi đối tác đang đi', 'Carrier parcels in transit'], 'fl.doneToday': ['Đã giao hôm nay', 'Delivered today'],
    'fl.fast': ['Mô phỏng nhanh ×60', 'Fast simulation ×60'], 'fl.live': ['Thời gian thực', 'Real time'], 'fl.updated': ['Vị trí cập nhật lúc {t}', 'Positions as of {t}'],
    'fl.privacy': ['Vị trí xe chỉ được ghi khi chuyến đang chạy, tài xế luôn thấy mình đang chia sẻ. Ngoài chuyến không theo dõi. Đại lý chỉ thấy xe đang chở hàng của mình.', 'Location is recorded only while a trip is running, and the driver always sees it is shared. Nothing is tracked outside a trip. A dealer sees only the vehicle carrying its own goods.'],
    'fl.schematic': ['Bản đồ minh họa. Bản thật dùng bản đồ số (Vietmap, Goong hoặc Google Maps).', 'Schematic map. Production uses a street map (Vietmap, Goong or Google Maps).'],
    'fl.next': ['Điểm kế tiếp', 'Next stop'], 'fl.eta': ['Dự kiến đến', 'ETA'], 'fl.etaIn': ['khoảng {n} phút', 'in about {n} min'], 'fl.waiting': ['Đang giao tại điểm', 'Unloading at the stop'],
    'fl.progress': ['{done}/{all} điểm', '{done}/{all} stops'], 'fl.temp': ['Nhiệt độ thùng', 'Box temperature'], 'fl.callDriver': ['Gọi tài xế', 'Call driver'], 'fl.pickTrip': ['Chọn một xe trên bản đồ hoặc trong danh sách.', 'Pick a vehicle on the map or in the list.'],
    'fl.noTrips': ['Hôm nay chưa có chuyến nào đang chạy.', 'No trip is running today.'], 'fl.depot': ['Kho xuất', 'Depot'], 'fl.stops': ['Các điểm giao', 'Stops'], 'fl.atHub': ['Đang ở {hub}', 'At {hub}'],
    'fl.carriers': ['Đơn vị vận chuyển', 'Carriers'],
    'fl.carriersSub': ['Kết nối đối tác giao hàng: tạo vận đơn, so sánh phí và nhận trạng thái tự động qua webhook. Bản mẫu mô phỏng các kết nối này.', 'Connect delivery partners: create waybills, compare fees and receive status automatically by webhook. The prototype simulates these connections.'],
    'fl.connect': ['Kết nối (thử nghiệm)', 'Connect (sandbox)'], 'fl.disconnect': ['Ngắt kết nối', 'Disconnect'], 'fl.services': ['Dịch vụ', 'Services'], 'fl.cod': ['Thu hộ (COD)', 'Cash on delivery'],
    'fl.mapping': ['Mã trạng thái của đối tác và trạng thái trên nền tảng', 'Carrier status codes and platform status'], 'fl.raw': ['Mã của đối tác', 'Carrier code'],
    'fl.quote': ['So sánh phí cho một phiếu giao', 'Compare fees for a delivery'], 'fl.quoteFor': ['Phiếu giao', 'Delivery'], 'fl.quoteNone': ['Không có phiếu giao nào đang chờ xuất kho.', 'No delivery is waiting to leave the warehouse.'],
    'fl.fee': ['Phí', 'Fee'], 'fl.days': ['Thời gian', 'Lead time'], 'fl.daysN': ['{n} ngày', '{n} days'], 'fl.weight': ['Khối lượng', 'Weight'], 'fl.book': ['Tạo vận đơn', 'Create waybill'],
    'fl.feeNote': ['Phí mô phỏng. Khi kết nối thật, phí và thời gian lấy trực tiếp từ đơn vị vận chuyển.', 'Simulated fees. With a live connection, fees and lead times come from the carrier.'],
    'fl.timeline': ['Hành trình', 'Journey'], 'fl.tracking': ['Theo dõi', 'Tracking'], 'fl.ownFleet': ['Đội xe công ty', 'Company fleet'], 'fl.sharing': ['Đang chia sẻ vị trí trong chuyến này', 'Sharing location during this trip'],
    'fl.notTracked': ['Phiếu giao chưa được xếp vào chuyến hoặc gửi đối tác.', 'This delivery is not on a trip or with a carrier yet.'],
    'fl.dealerTrack': ['Hàng đang trên đường đến đại lý', 'Your goods are on the way'], 'fl.driverOf': ['Tài xế {name} · {plate}', 'Driver {name} · {plate}'],
    'fl.myTrip': ['Chuyến của tôi', 'My trip'], 'fl.noMyTrip': ['Hôm nay bạn chưa có chuyến giao nào.', 'You have no delivery trip today.'], 'fl.directions': ['Chỉ đường', 'Directions'],
    'fl.delivered': ['Đã giao', 'Delivered'], 'fl.failed': ['Không giao được', 'Could not deliver'], 'fl.contact': ['Người nhận', 'Receiver'],
    'fl.webhook': ['Nhận cập nhật từ đối tác', 'Receive carrier update'], 'fl.webhookHint': ['Mô phỏng một webhook trạng thái từ đơn vị vận chuyển.', 'Simulates a status webhook from the carrier.'],
    'fx.tab.trip': ['Chuyến giao', 'My trip'],
    'cmd.trip.start': ['Bắt đầu chuyến', 'Start trip'], 'cmd.trip.complete': ['Kết thúc chuyến', 'End trip'], 'cmd.trip.cancel': ['Hủy chuyến', 'Cancel trip'],
    'cmd.delivery.assignTrip': ['Xếp vào chuyến xe', 'Put on a trip'], 'cmd.delivery.bookCarrier': ['Gửi qua đơn vị vận chuyển', 'Send with a carrier'],
    'cmd.shipment.webhook': ['Nhận cập nhật từ đối tác', 'Receive carrier update'], 'cmd.shipment.cancel': ['Hủy vận đơn', 'Cancel waybill'],
    'err.TRIP_NOT_LOADED': ['Còn phiếu giao chưa xuất kho trên chuyến: {nos}', 'Some deliveries on this trip have not been dispatched: {nos}'],
    'err.TRIP_STOPS_OPEN': ['Còn {n} điểm giao chưa xử lý', '{n} stops are still open'],
    'err.CARRIER_NOT_CONNECTED': ['Chưa kết nối với {carrier}', '{carrier} is not connected'],
    'err.ALREADY_SHIPPED_WITH': ['Phiếu giao đã có vận đơn {no}', 'This delivery already has waybill {no}'],
    'err.ALREADY_ON_TRIP': ['Phiếu giao đã nằm trong chuyến {no}', 'This delivery is already on trip {no}'],
    'err.VEHICLE_NOT_COLD': ['Hàng chuỗi lạnh cần xe lạnh', 'Cold-chain goods need a refrigerated vehicle'],
    'st.ON_ROUTE': ['Đang chạy', 'On the road'], 'st.PICKED_UP': ['Đã lấy hàng', 'Picked up'], 'st.IN_TRANSIT': ['Đang trung chuyển', 'In transit'], 'st.OUT_FOR_DELIVERY': ['Đang giao', 'Out for delivery'],
    'st.RETURNED': ['Đã hoàn', 'Returned'], 'st.CREATED': ['Đã tạo', 'Created'], 'st.OFF_DUTY': ['Nghỉ', 'Off duty'], 'st.MAINTENANCE': ['Bảo dưỡng', 'In maintenance'], 'st.CONNECTED': ['Đã kết nối', 'Connected'],
    'st.SANDBOX': ['Thử nghiệm', 'Sandbox'], 'st.NOT_CONNECTED': ['Chưa kết nối', 'Not connected'], 'st.EMPLOYEE': ['Nhân viên', 'Employee'], 'st.CONTRACTOR': ['Thuê ngoài', 'Contractor'],
    'st.TRUCK': ['Xe tải', 'Truck'], 'st.COLD_TRUCK': ['Xe tải lạnh', 'Refrigerated truck'], 'st.VAN': ['Xe van', 'Van'], 'st.MOTORBIKE': ['Xe máy', 'Motorbike'], 'st.PENDING_STOP': ['Chờ giao', 'To deliver'],
    'st.B2': ['Hạng B2', 'Class B2'], 'st.C': ['Hạng C', 'Class C'], 'st.D': ['Hạng D', 'Class D'], 'st.FC': ['Hạng FC', 'Class FC'], 'st.A1': ['Hạng A1', 'Class A1'], 'f.eta': ['Dự kiến giao', 'Expected delivery'],
    'f.phone': ['Điện thoại', 'Phone'], 'f.driverType': ['Loại tài xế', 'Driver type'], 'f.company': ['Đơn vị', 'Company'], 'f.licenseNo': ['Số bằng lái', 'Licence number'], 'f.licenseClass': ['Hạng bằng', 'Licence class'],
    'f.licenseExpiry': ['Hạn bằng lái', 'Licence expiry'], 'f.vehicleId': ['Phương tiện', 'Vehicle'], 'f.driverId': ['Tài xế', 'Driver'], 'f.plateNo': ['Biển số', 'Plate number'], 'f.kind': ['Loại xe', 'Vehicle type'],
    'f.capacityKg': ['Tải trọng (kg)', 'Capacity (kg)'], 'f.inspectionDue': ['Hạn đăng kiểm', 'Inspection due'], 'f.tripDate': ['Ngày chạy', 'Trip date'], 'f.stopCount': ['Số điểm', 'Stops'],
    'f.trackingNo': ['Mã vận đơn', 'Tracking number'], 'f.service': ['Dịch vụ', 'Service'], 'f.codAmount': ['Tiền thu hộ', 'Cash on delivery'], 'f.weightKg': ['Khối lượng (kg)', 'Weight (kg)'], 'f.fee': ['Phí vận chuyển', 'Shipping fee'],
  });
  P.roles.define('DRIVER', { scope: 'all', perms: ['fleet.drive'] });
  for (const [role, def] of Object.entries(P.roles.all)) if (def.perms.some((p) => p === 'delivery.read' || p === 'delivery.*')) def.perms.push('fleet.read');
  P.roles.grant('WAREHOUSE_MANAGER', ['fleet.*', 'carrier.*']);
  P.roles.grant('WAREHOUSE_OPERATOR', ['fleet.drive']);

  const AVG_KMH = 38, FAST = 60;
  const CARRIERS = {
    VTP: { name: 'Viettel Post', base: 32000, perKg: 2600, cod: 0.008, days: [1, 3], services: ['Chuyển phát nhanh', 'Hàng nặng'], codes: [['100', 'CREATED'], ['105', 'PICKED_UP'], ['200', 'IN_TRANSIT'], ['500', 'OUT_FOR_DELIVERY'], ['501', 'DELIVERED'], ['504', 'RETURNED']] },
    VNPOST: { name: 'VNPost (Bưu điện Việt Nam)', base: 28000, perKg: 2300, cod: 0.007, days: [2, 4], services: ['EMS', 'Bưu kiện'], codes: [['NHAN', 'CREATED'], ['DI', 'PICKED_UP'], ['DEN', 'IN_TRANSIT'], ['PHAT', 'OUT_FOR_DELIVERY'], ['PTC', 'DELIVERED'], ['CH', 'RETURNED']] },
    GHN: { name: 'Giao Hàng Nhanh (GHN)', base: 30000, perKg: 2500, cod: 0.005, days: [1, 2], services: ['Chuẩn', 'Hàng nặng'], codes: [['ready_to_pick', 'CREATED'], ['picked', 'PICKED_UP'], ['transporting', 'IN_TRANSIT'], ['delivering', 'OUT_FOR_DELIVERY'], ['delivered', 'DELIVERED'], ['returned', 'RETURNED']] },
    GHTK: { name: 'Giao Hàng Tiết Kiệm (GHTK)', base: 25000, perKg: 2200, cod: 0.006, days: [2, 3], services: ['Đường bộ', 'Hàng nặng'], codes: [['1', 'CREATED'], ['3', 'PICKED_UP'], ['4', 'IN_TRANSIT'], ['10', 'OUT_FOR_DELIVERY'], ['5', 'DELIVERED'], ['21', 'RETURNED']] },
    JT: { name: 'J&T Express', base: 27000, perKg: 2400, cod: 0.006, days: [1, 3], services: ['EZ', 'Hàng nặng'], codes: [['created', 'CREATED'], ['pickup', 'PICKED_UP'], ['transit', 'IN_TRANSIT'], ['delivering', 'OUT_FOR_DELIVERY'], ['signed', 'DELIVERED'], ['returned', 'RETURNED']] },
    AHAMOVE: { name: 'Ahamove (giao trong ngày)', base: 45000, perKg: 4000, cod: 0.01, days: [0, 0], services: ['Giao 2 giờ', 'Xe tải nhỏ'], codes: [['ASSIGNING', 'CREATED'], ['ACCEPTED', 'PICKED_UP'], ['IN PROCESS', 'OUT_FOR_DELIVERY'], ['COMPLETED', 'DELIVERED'], ['CANCELLED', 'RETURNED']] },
  };
  const FLOW = ['CREATED', 'PICKED_UP', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED'];
  const OPEN_DL = ['PLANNED', 'PICKING', 'DISPATCHED'];

  const sessionStart = Date.now();
  let speedUp = false, simOffset = 0, lastTick = Date.now();
  const clock = () => Date.now() + simOffset;
  const today = () => P.today();
  const dealer = (id) => P.get('dealerAccounts', id) || {};
  const delivery = (id) => P.get('deliveries', id) || {};
  const driverOf = (trip) => P.get('drivers', trip.driverId) || {};
  const vehicleOf = (trip) => P.get('vehicles', trip.vehicleId) || {};
  const carrierName = (code) => (CARRIERS[code] || {}).name || code;
  const statusOfCode = (carrier, code) => ((CARRIERS[carrier] || { codes: [] }).codes.find((c) => c[0] === code) || [])[1];
  const codeOfStatus = (carrier, status) => ((CARRIERS[carrier] || { codes: [] }).codes.find((c) => c[1] === status) || [status])[0];

  // ---- geometry -------------------------------------------------------------
  const RAD = Math.PI / 180;
  function km(a, b) {
    const dLat = (b[1] - a[1]) * RAD, dLng = (b[0] - a[0]) * RAD;
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * RAD) * Math.cos(b[1] * RAD) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(s)) * 1.25;
  }
  // a gentle bend so a leg reads as a road, not a ruler line
  function bend(a, b, seed) {
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dx = b[0] - a[0], dy = b[1] - a[1], k = 0.12 * (seed % 2 ? 1 : -1);
    return [a, [mid[0] - dy * k * 0.6 + dx * 0.05, mid[1] + dx * k * 0.6], b];
  }
  const where = (d) => [d.lng, d.lat];
  function legsOf(trip) {
    const points = [[trip.depot.lng, trip.depot.lat]].concat(trip.stops.map((s) => where(dealer(delivery(s.deliveryId).dealerAccountId))));
    const legs = [];
    for (let i = 1; i < points.length; i++) legs.push(polyline(bend(points[i - 1], points[i], i + trip.no.length)));
    return legs;
  }
  function polyline(pts) {
    const segs = [];
    for (let i = 1; i < pts.length; i++) segs.push({ a: pts[i - 1], b: pts[i], km: km(pts[i - 1], pts[i]) });
    return { pts, segs, km: P.sum(segs, 'km') };
  }
  function pointAlong(line, dist) {
    let left = dist;
    for (const s of line.segs) {
      if (left <= s.km) { const f = s.km ? left / s.km : 0; return [s.a[0] + (s.b[0] - s.a[0]) * f, s.a[1] + (s.b[1] - s.a[1]) * f]; }
      left -= s.km;
    }
    return line.pts[line.pts.length - 1];
  }

  // ---- trip state -----------------------------------------------------------
  const startOf = (trip) => (trip.demoStartMinAgo != null ? sessionStart - trip.demoStartMinAgo * 6e4 : Date.parse(trip.startedAt));
  const tripDate = (trip) => (trip.demoStartMinAgo != null || trip.demoPlanned ? today() : trip.date);
  const stopDone = (s) => s.status === 'DONE' || s.status === 'FAILED';
  const UNLOAD_MIN = 15;

  function tripState(trip) {
    const legs = legsOf(trip);
    if (trip.status !== 'ON_ROUTE') return { legs, pos: trip.status === 'COMPLETED' ? legs.length ? legs[legs.length - 1].pts[legs[legs.length - 1].pts.length - 1] : null : [trip.depot.lng, trip.depot.lat], nextIdx: -1, etas: [] };
    const minutes = Math.max(0, (clock() - startOf(trip)) / 6e4);
    let budget = minutes, pos = [trip.depot.lng, trip.depot.lat], nextIdx = -1, waiting = false;
    const etas = [];
    for (let i = 0; i < legs.length; i++) {
      const legMin = (legs[i].km / AVG_KMH) * 60;
      if (stopDone(trip.stops[i]) || budget >= legMin + UNLOAD_MIN || nextIdx >= 0) {
        if (nextIdx < 0 && !stopDone(trip.stops[i])) { nextIdx = i; waiting = true; pos = legs[i].pts[legs[i].pts.length - 1]; budget = 0; }
        else if (nextIdx < 0) { budget -= legMin + UNLOAD_MIN; pos = legs[i].pts[legs[i].pts.length - 1]; }
        etas.push(nextIdx >= 0 && i > nextIdx ? (etas[i - 1] || 0) + UNLOAD_MIN + legMin : null);
        continue;
      }
      nextIdx = i;
      waiting = budget >= legMin;
      pos = waiting ? legs[i].pts[legs[i].pts.length - 1] : pointAlong(legs[i], (budget / 60) * AVG_KMH);
      etas.push(waiting ? 0 : Math.round(legMin - budget));
      budget = 0;
    }
    return { legs, pos, nextIdx, waiting, etas };
  }
  const activeTrips = () => P.all('trips').filter((t) => t.status === 'ON_ROUTE' || (t.status === 'PLANNED' && tripDate(t) === today()));
  const liveParcels = () => P.all('shipments').filter((s) => ['PICKED_UP', 'IN_TRANSIT', 'OUT_FOR_DELIVERY'].includes(s.status));
  const tripOfDelivery = (id) => P.all('trips').find((t) => t.status !== 'CANCELLED' && t.stops.some((s) => s.deliveryId === id));
  const shipmentOf = (id) => P.all('shipments').find((s) => s.deliveryId === id && s.status !== 'CANCELLED');

  // ---- map ------------------------------------------------------------------
  function bounds(points, pad) {
    const lngs = points.map((p) => p[0]), lats = points.map((p) => p[1]);
    let lng = [Math.min(...lngs) - pad, Math.max(...lngs) + pad], lat = [Math.min(...lats) - pad, Math.max(...lats) + pad];
    const w = lng[1] - lng[0], hgt = lat[1] - lat[0];
    if (hgt < w * 0.62) { const c = (lat[0] + lat[1]) / 2; lat = [c - w * 0.31, c + w * 0.31]; } else { const c = (lng[0] + lng[1]) / 2; lng = [c - hgt / 1.24, c + hgt / 1.24]; }
    return { lng, lat };
  }
  function mapView(trips, parcels, opts) {
    const o = opts || {};
    const pts = [];
    for (const t of trips) pts.push(...(o.onlyStop != null ? [tripState(t).pos, where(dealer(delivery(t.stops[o.onlyStop].deliveryId).dealerAccountId))] : [[t.depot.lng, t.depot.lat], ...t.stops.map((s) => where(dealer(delivery(s.deliveryId).dealerAccountId)))]));
    if (!o.fleetOnly || !pts.length) for (const p of parcels) pts.push(where(dealer(p.dealerAccountId)), hubOf(p));
    if (!pts.length) return null;
    const v = bounds(pts.filter((p) => p[0] != null && p[1] != null), o.pad || 0.25);
    const W = 640, k = W / (v.lng[1] - v.lng[0]), H = Math.round((v.lat[1] - v.lat[0]) * k);
    const x = (lng) => (lng - v.lng[0]) * k, y = (lat) => (v.lat[1] - lat) * k;
    const path = (line) => line.map((p, i) => (i ? 'L' : 'M') + x(p[0]).toFixed(1) + ' ' + y(p[1]).toFixed(1)).join(' ');
    const geo = P.geo || { OUTLINE: [], CITIES: [] };
    const land = path(geo.OUTLINE) + ' Z';
    const fs = Math.max(9, Math.min(12, 640 / (v.lng[1] - v.lng[0]) / 40));
    const svg = S('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'map-svg fl-map', role: 'group', 'aria-label': P.t('fl.map') },
      S('rect', { x: 0, y: 0, width: W, height: H, class: 'map-sea' }), S('path', { d: land, class: 'map-land' }),
      geo.CITIES.map(([name, lng, lat]) => S('g', { class: 'map-place' }, S('circle', { cx: x(lng), cy: y(lat), r: 2.5 }), S('text', { x: x(lng) + 6, y: y(lat) + 4, class: 'map-city', 'font-size': fs }, name))),
      parcels.map((p) => parcelMarks(p, x, y, path, fs)),
      trips.map((t) => tripMarks(t, x, y, path, fs, o.selected === t.id, o.onPick, o.onlyStop)));
    svg._project = { x, y };
    return svg;
  }
  function tripMarks(trip, x, y, path, fs, selected, onPick, onlyStop) {
    const st = tripState(trip);
    // a dealer sees the road to its own stop, never other dealers' stops
    const shown = (i) => onlyStop == null || i === onlyStop;
    const own = onlyStop != null ? where(dealer(delivery(trip.stops[onlyStop].deliveryId).dealerAccountId)) : null;
    const routes = own ? [S('path', { d: path(bend(st.pos, own, 1)), class: 'fl-route todo' })] : st.legs.map((leg, i) => (S('path', { d: path(leg.pts), class: 'fl-route ' + (stopDone(trip.stops[i]) || i < st.nextIdx ? 'done' : 'todo') + (selected ? ' on' : '') })));
    const depot = onlyStop != null ? null : S('g', { class: 'map-plant' }, S('rect', { x: x(trip.depot.lng) - 6, y: y(trip.depot.lat) - 6, width: 12, height: 12, rx: 3 }));
    const stops = trip.stops.map((s, i) => {
      if (!shown(i)) return null;
      const d = dealer(delivery(s.deliveryId).dealerAccountId);
      const cls = 'fl-stop ' + (s.status === 'DONE' ? 'done' : s.status === 'FAILED' ? 'failed' : i === st.nextIdx ? 'next' : 'todo');
      return S('g', { class: cls }, S('circle', { cx: x(d.lng), cy: y(d.lat), r: 9 }), S('text', { x: x(d.lng), y: y(d.lat) + 4, 'text-anchor': 'middle', 'font-size': 10 }, s.status === 'DONE' ? '✓' : String(i + 1)),
        selected ? S('text', { x: x(d.lng) + 13, y: y(d.lat) + 4, class: 'map-label', 'font-size': fs }, d.name) : null);
    });
    const label = driverOf(trip).name + ' · ' + vehicleOf(trip).plateNo;
    const car = S('g', { class: 'fl-car' + (vehicleOf(trip).coldChain ? ' cold' : '') + (selected ? ' on' : '') + (trip.status === 'PLANNED' ? ' parked' : ''), 'data-trip': trip.id, transform: 'translate(' + x(st.pos[0]).toFixed(1) + ' ' + y(st.pos[1]).toFixed(1) + ')', tabindex: 0, role: 'button', 'aria-label': label },
      S('circle', { r: 12 }), S('path', { d: 'M-6 -3h7v6h-7z M1 -1h3l2 2v2h-5z', class: 'fl-car-glyph' }));
    if (onPick) {
      car.addEventListener('click', () => onPick(trip.id));
      car.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(trip.id); } });
    }
    return S('g', null, routes, depot, stops, car);
  }
  const hubOf = (p) => { const last = (p.events || []).filter((e) => e.hub).pop(); return last ? [last.hub.lng, last.hub.lat] : where(dealer(p.dealerAccountId)); };
  function parcelMarks(p, x, y, path, fs) {
    const d = dealer(p.dealerAccountId), hub = hubOf(p);
    return S('g', { class: 'fl-parcel' }, S('path', { d: path([hub, where(d)]), class: 'fl-route todo carrier' }),
      S('rect', { x: x(hub[0]) - 7, y: y(hub[1]) - 7, width: 14, height: 14, rx: 2, transform: 'rotate(45 ' + x(hub[0]) + ' ' + y(hub[1]) + ')' }),
      S('text', { x: x(hub[0]) + 11, y: y(hub[1]) + 4, class: 'map-city', 'font-size': fs }, p.carrier),
      S('circle', { cx: x(d.lng), cy: y(d.lat), r: 5, class: 'fl-dest' }));
  }

  // moves vehicles without a full re-render
  let ticker = null;
  function startTicker() {
    if (ticker || typeof window.setInterval !== 'function') return;
    ticker = window.setInterval(() => {
      const now = Date.now();
      if (speedUp) simOffset += (now - lastTick) * (FAST - 1);
      lastTick = now;
      const svgs = document.querySelectorAll ? document.querySelectorAll('svg.fl-map') : [];
      if (!svgs.length) { window.clearInterval(ticker); ticker = null; return; }
      svgs.forEach(moveCars);
      document.querySelectorAll('[data-eta]').forEach((el) => { const t = P.get('trips', el.getAttribute('data-eta')); if (t) el.textContent = etaText(t); });
      const stamp = document.querySelector('[data-fl-clock]');
      if (stamp) stamp.textContent = P.t('fl.updated', { t: clockText() });
    }, 1000);
  }
  function moveCars(svg) {
    const pr = svg._project;
    if (!pr) return;
    svg.querySelectorAll('.fl-car').forEach((g) => { const t = P.get('trips', g.getAttribute('data-trip')); if (!t) return; const pos = tripState(t).pos; g.setAttribute('transform', 'translate(' + pr.x(pos[0]).toFixed(1) + ' ' + pr.y(pos[1]).toFixed(1) + ')'); });
  }
  const clockText = () => new Date(clock()).toLocaleTimeString(P.locale === 'en' ? 'en-GB' : 'vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const etaAt = (mins) => new Date(clock() + mins * 6e4).toLocaleTimeString(P.locale === 'en' ? 'en-GB' : 'vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' · ' + P.t('fl.etaIn', { n: Math.round(mins) });
  function etaText(trip) {
    const st = tripState(trip);
    if (trip.status !== 'ON_ROUTE' || st.nextIdx < 0) return '';
    if (st.waiting) return P.t('fl.waiting');
    return etaAt(st.etas[st.nextIdx]);
  }

  // ---- live map page --------------------------------------------------------
  function tripCard(trip, selected, onPick) {
    const st = tripState(trip), v = vehicleOf(trip), dr = driverOf(trip);
    const done = trip.stops.filter(stopDone).length;
    const next = st.nextIdx >= 0 ? dealer(delivery(trip.stops[st.nextIdx].deliveryId).dealerAccountId) : null;
    const temp = v.coldChain ? (delivery(trip.stops[Math.max(0, st.nextIdx)].deliveryId).temperatureLog || []).slice(-1)[0] : null;
    return h('button', { type: 'button', class: 'fl-card' + (selected ? ' on' : ''), 'aria-pressed': selected ? 'true' : 'false', onclick: () => onPick(trip.id) },
      h('div', { class: 'card-row' }, h('strong', null, dr.name), UI.badge(trip.status)),
      h('small', { class: 'muted' }, v.plateNo + ' · ' + P.ts(v.kind) + ' · ' + P.t('fl.progress', { done, all: trip.stops.length })),
      next ? h('div', { class: 'fl-next' }, h('span', null, P.t('fl.next') + ': ', h('strong', null, next.name)), h('span', { class: 'fl-eta', 'data-eta': trip.id }, etaText(trip))) : null,
      temp ? h('small', null, P.t('fl.temp') + ': ' + temp.temp + ' °C') : null);
  }
  function tripDetail(trip) {
    if (!trip) return UI.empty(P.t('fl.pickTrip'), null, { icon: 'pin' });
    const st = tripState(trip), dr = driverOf(trip);
    return h('div', null,
      UI.kv([[P.tf('driverId'), dr.name + (dr.driverType === 'CONTRACTOR' ? ' (' + (dr.company || P.ts('CONTRACTOR')) + ')' : '')], [P.tf('vehicleId'), vehicleOf(trip).plateNo], [P.t('fl.depot'), trip.depot.name]]),
      h('ol', { class: 'fl-stops' }, trip.stops.map((s, i) => {
        const dl = delivery(s.deliveryId), d = dealer(dl.dealerAccountId);
        const when = s.status === 'DONE' ? P.ts('DELIVERED') : s.status === 'FAILED' ? P.ts('FAILED') : i === st.nextIdx ? etaText(trip) : st.etas[i] != null ? P.t('fl.etaIn', { n: Math.round(st.etas[i]) }) : '';
        return h('li', { class: s.status === 'DONE' ? 'done' : i === st.nextIdx ? 'next' : '' }, h('strong', null, d.name), h('small', { class: 'muted' }, d.address), h('small', null, UI.link(dl.no, P.href('delivery', dl.id)), ' · ', when));
      })),
      h('div', { class: 'actions' }, UI.link(P.t('ent.trip') + ' ' + trip.no, P.href('trip', trip.id)), dr.phone ? h('a', { class: 'btn ghost', href: 'tel:' + dr.phone.replace(/\s/g, '') }, P.icon('phone'), P.t('fl.callDriver')) : null));
  }
  function mapPage() {
    const trips = activeTrips(), parcels = liveParcels();
    const selectedId = P.vs('fl.sel', trips.length ? trips[0].id : null);
    const pick = (id) => { P.vsSet('fl.sel', id); P.render(); };
    const delivered = P.all('deliveries').filter((d) => d.status === 'DELIVERED' && d.deliveredAt === today()).length;
    const stopsLeft = P.sum(trips, (t) => t.stops.filter((s) => !stopDone(s)).length);
    startTicker();
    const wide = P.vs('fl.view', 'fleet') === 'all';
    const svg = mapView(trips, parcels, { selected: selectedId, onPick: pick, fleetOnly: !wide });
    return UI.page({
      title: P.t('fl.map'), subtitle: P.t('fl.mapSub'),
      actions: [h('div', { class: 'seg seg-light', role: 'group' }, [['fleet', 'fl.viewFleet'], ['all', 'fl.viewAll']].map(([v, key]) => h('button', { type: 'button', class: (wide ? 'all' : 'fleet') === v ? 'on' : '', 'aria-pressed': (wide ? 'all' : 'fleet') === v ? 'true' : 'false', onclick: () => { P.vsSet('fl.view', v); P.render(); } }, P.t(key)))),
        h('div', { class: 'seg seg-light', role: 'group' }, [[false, 'fl.live'], [true, 'fl.fast']].map(([fast, key]) => h('button', { type: 'button', class: speedUp === fast ? 'on' : '', 'aria-pressed': speedUp === fast ? 'true' : 'false', onclick: () => { speedUp = fast; lastTick = Date.now(); P.render(); } }, P.t(key))))],
      body: [
        UI.stats(UI.stat(P.t('fl.onRoad'), trips.filter((t) => t.status === 'ON_ROUTE').length, null, 'info'), UI.stat(P.t('fl.stopsLeft'), stopsLeft), UI.stat(P.t('fl.parcels'), parcels.length), UI.stat(P.t('fl.doneToday'), delivered, null, 'good')),
        h('div', { class: 'map-layout' },
          UI.section(null, [svg || UI.empty(P.t('fl.noTrips'), null, { icon: 'map' }), h('p', { class: 'hint', 'data-fl-clock': '1' }, P.t('fl.updated', { t: clockText() })), h('p', { class: 'hint' }, P.t('fl.schematic'))]),
          h('div', null,
            UI.section(null, h('div', { class: 'fl-cards' }, trips.length ? trips.map((t) => tripCard(t, t.id === selectedId, pick)) : UI.empty(P.t('fl.noTrips')))),
            UI.section(P.t('fl.stops'), tripDetail(trips.find((t) => t.id === selectedId))),
            parcels.length ? UI.section(P.t('fl.parcels'), parcels.map(parcelLine)) : null)),
        UI.note(P.t('fl.privacy'), 'info'),
      ],
    });
  }
  const parcelLine = (p) => h('div', { class: 'fl-parcel-line' }, h('div', { class: 'card-row' }, UI.link(p.trackingNo, P.href('shipment', p.id)), UI.badge(p.status)),
    h('small', { class: 'muted' }, p.carrier + ' · ' + dealer(p.dealerAccountId).name + ' · ' + P.t('fl.atHub', { hub: ((p.events || []).filter((e) => e.hub).pop() || { hub: { name: '—' } }).hub.name })));

  // ---- tracking: delivery tab and dealer portal ------------------------------
  function timeline(events) {
    return h('ol', { class: 'fl-timeline' }, events.slice().reverse().map((e) => h('li', null, h('strong', null, P.ts(e.status)), h('small', { class: 'muted' }, P.fmt.datetime ? P.fmt.datetime(e.at) : e.at),
      e.hub || e.note ? h('small', null, [e.hub ? e.hub.name : null, e.note].filter(Boolean).join(' · ')) : null, e.code ? h('small', { class: 'muted' }, P.t('fl.raw') + ': ' + e.code) : null)));
  }
  function trackingView(dl, forDealer) {
    const trip = tripOfDelivery(dl.id), ship = shipmentOf(dl.id);
    if (trip) {
      const st = tripState(trip), idx = trip.stops.findIndex((s) => s.deliveryId === dl.id);
      startTicker();
      const head = forDealer
        ? [h('strong', null, P.t('fl.dealerTrack')), h('p', null, P.t('fl.driverOf', { name: driverOf(trip).name.split(' ').pop(), plate: vehicleOf(trip).plateNo }))]
        : [UI.kv([[P.t('ent.trip'), UI.link(trip.no, P.href('trip', trip.id))], [P.tf('driverId'), driverOf(trip).name], [P.tf('vehicleId'), vehicleOf(trip).plateNo]])];
      const eta = idx === st.nextIdx ? etaText(trip) : idx > st.nextIdx && st.etas[idx] != null ? etaAt(st.etas[idx]) : '';
      return h('div', { class: 'fl-track' }, head, trip.status === 'ON_ROUTE' && !stopDone(trip.stops[idx]) ? UI.note([P.t('fl.eta') + ': ', h('span', { 'data-eta': idx === st.nextIdx ? trip.id : null }, eta)], 'info') : null,
        mapView([trip], [], { pad: 0.15, onlyStop: forDealer ? idx : null }), forDealer ? null : h('p', { class: 'hint' }, P.t('fl.privacy')));
    }
    if (ship) return h('div', { class: 'fl-track' }, UI.kv([[P.t('fl.carriers'), carrierName(ship.carrier)], [P.tf('trackingNo'), forDealer ? ship.trackingNo : UI.link(ship.trackingNo, P.href('shipment', ship.id))], ship.eta ? [P.t('fl.eta'), P.fmt.date(ship.eta)] : null]),
      UI.stepper(FLOW, ship.status === 'RETURNED' ? 'CREATED' : ship.status), mapView([], [ship], { pad: 0.3 }), timeline(ship.events || []));
    return UI.empty(P.t('fl.notTracked'), null, { icon: 'map' });
  }
  P.fleet = { trackingView, carriers: CARRIERS, tripState, km };

  // ---- delivery commands ------------------------------------------------------
  const weightOf = (dl) => Math.max(1, Math.round(P.sum(dl.lines || [], 'qty') * 1.1));
  function quote(dl, code) {
    const c = CARRIERS[code], from = [106.5, 10.6], to = where(dealer(dl.dealerAccountId));
    const far = to[0] != null ? km(from, to) : 200;
    const zone = far > 600 ? 1.8 : far > 250 ? 1.35 : 1;
    const fee = Math.round(((c.base + c.perKg * weightOf(dl)) * zone) / 1000) * 1000;
    return { code, fee, days: c.days[0] + (far > 600 ? 2 : far > 250 ? 1 : 0), cod: Math.round((dl.codAmount || 0) * c.cod) };
  }
  const connected = () => P.all('carrierAccounts').filter((a) => a.status !== 'NOT_CONNECTED');
  function bookCarrier(dl, input) {
    const acct = connected().find((a) => a.carrier === input.carrier);
    if (!acct) P.fail('CARRIER_NOT_CONNECTED', { carrier: carrierName(input.carrier) });
    const q = quote(dl, input.carrier);
    const ship = P.insert('shipments', { trackingNo: trackingNo(input.carrier), deliveryId: dl.id, dealerAccountId: dl.dealerAccountId, carrier: input.carrier, service: input.service || CARRIERS[input.carrier].services[0], fee: q.fee, codAmount: Number(input.codAmount || 0),
      weightKg: weightOf(dl), status: 'CREATED', eta: P.days(Math.max(1, q.days)), events: [{ at: P.now(), status: 'CREATED', code: codeOfStatus(input.carrier, 'CREATED'), note: P.userName(P.session.userId) }], createdBy: P.session.userId });
    Object.assign(dl, { carrier: carrierName(input.carrier), freightCost: q.fee, vehicleNo: null, driverName: null });
    P.audit('shipment.create', 'shipment', ship.id, { carrier: input.carrier, deliveryId: dl.id });
    return ship;
  }
  const trackingNo = (code) => ({ VTP: 'VTP', VNPOST: 'EB', GHN: 'GHN', GHTK: 'S', JT: 'JT', AHAMOVE: 'AHA' }[code] || 'TRK') + String(Math.floor(clock() / 1000) % 1e9).padStart(9, '0');
  function assignTrip(dl, input) {
    const v = P.get('vehicles', input.vehicleId), dr = P.get('drivers', input.driverId);
    if (dl.coldChain && !(v || {}).coldChain) P.fail('VEHICLE_NOT_COLD');
    let trip = P.all('trips').find((t) => t.status === 'PLANNED' && t.driverId === dr.id && t.vehicleId === v.id && tripDate(t) === today());
    if (!trip) trip = P.insert('trips', { no: P.nextNo('CX'), driverId: dr.id, vehicleId: v.id, date: today(), depot: depotOf(dl.warehouseId), stops: [], status: 'PLANNED', statusHistory: [] });
    trip.stops.push({ deliveryId: dl.id, status: 'PENDING' });
    P.update('trips', trip.id, { stops: trip.stops });
    Object.assign(dl, { carrier: P.t('fl.ownFleet'), vehicleNo: v.plateNo, driverName: dr.name });
    return trip;
  }
  const DEPOTS = {};
  const depotOf = (warehouseId) => { const known = P.all('trips').find((t) => t.depotWarehouseId === warehouseId) || P.all('trips')[0]; return DEPOTS[warehouseId] || (known ? known.depot : { name: P.labelOf('warehouses', warehouseId), lat: 10.6, lng: 106.5 }); };
  const notTracked = (r) => {
    const t = tripOfDelivery(r.id), s = shipmentOf(r.id);
    if (t) P.fail('ALREADY_ON_TRIP', { no: t.no });
    if (s) P.fail('ALREADY_SHIPPED_WITH', { no: s.trackingNo });
  };
  const dlDef = P.entities.delivery;
  if (dlDef) {
    dlDef.commands.push(
      { name: 'assignTrip', from: ['PLANNED', 'PICKING'], perm: 'fleet.manage', guard: notTracked,
        form: () => [{ name: 'driverId', type: 'ref', collection: 'drivers', required: true, filter: (d) => d.status === 'ACTIVE' }, { name: 'vehicleId', type: 'ref', collection: 'vehicles', required: true, filter: (v) => v.status === 'ACTIVE' }],
        run: (r, i) => { assignTrip(r, i); } },
      { name: 'bookCarrier', from: ['PLANNED', 'PICKING'], perm: 'carrier.book', guard: notTracked,
        form: (r) => [{ name: 'carrier', type: 'select', required: true, options: connected().map((a) => a.carrier), optionLabel: (c) => carrierName(c) + ' — ' + P.fmt.money(quote(r, c).fee) }, { name: 'codAmount', type: 'money', min: 0 }],
        run: (r, i) => { bookCarrier(r, i); } });
    dlDef.tabs.push({ key: 'tracking', render: (r) => UI.section(null, trackingView(r, false)) });
  }
  P.roles.grant('WAREHOUSE_MANAGER', ['carrier.book']);
  P.i18n.add({ 'tab.tracking': ['Theo dõi', 'Tracking'], 'f.carrierCode': ['Đơn vị vận chuyển', 'Carrier'] });

  // ---- entities -------------------------------------------------------------
  P.entity({
    key: 'driver', collection: 'drivers', path: 'drivers', nav: { section: 'logistics', order: 3 }, subtitle: 'fl.driverSub',
    perm: { read: 'fleet.read', create: 'fleet.manage', update: 'fleet.manage' }, title: (r) => r.name, sub: (r) => P.ts(r.driverType),
    statusField: 'status', initial: 'ACTIVE', states: ['ACTIVE', 'OFF_DUTY', 'SUSPENDED'], columns: ['code', 'name', 'driverType', 'phone', 'licenseClass', 'licenseExpiry', 'vehicleId', 'status'],
    fields: [{ name: 'code', required: true }, { name: 'name', required: true }, { name: 'driverType', type: 'select', options: ['EMPLOYEE', 'CONTRACTOR'], required: true }, { name: 'company' }, { name: 'phone' },
      { name: 'licenseNo' }, { name: 'licenseClass', type: 'select', options: ['B2', 'C', 'D', 'FC', 'A1'] }, { name: 'licenseExpiry', type: 'date' }, { name: 'vehicleId', type: 'ref', collection: 'vehicles' }, { name: 'status', type: 'select', auto: true }],
    commands: [
      { name: 'offDuty', from: ['ACTIVE'], to: 'OFF_DUTY', perm: 'fleet.manage' }, { name: 'onDuty', from: ['OFF_DUTY'], to: 'ACTIVE', perm: 'fleet.manage', primary: true },
      { name: 'suspend', from: ['ACTIVE', 'OFF_DUTY'], to: 'SUSPENDED', perm: 'fleet.manage', reason: true, danger: true }, { name: 'reinstate', from: ['SUSPENDED'], to: 'ACTIVE', perm: 'fleet.manage' },
    ],
    tabs: [{ key: 'trips', render: (r) => UI.section(null, UI.table({ key: 'drv-trips:' + r.id, search: false, rows: P.all('trips').filter((t) => t.driverId === r.id), cols: tripCols() })) }],
  });
  P.entity({
    key: 'vehicle', collection: 'vehicles', path: 'vehicles', nav: { section: 'logistics', order: 4 }, subtitle: 'fl.vehicleSub',
    perm: { read: 'fleet.read', create: 'fleet.manage', update: 'fleet.manage' }, title: (r) => r.plateNo, sub: (r) => P.ts(r.kind),
    statusField: 'status', initial: 'ACTIVE', states: ['ACTIVE', 'MAINTENANCE'], columns: ['plateNo', 'kind', 'capacityKg', 'coldChain', 'inspectionDue', 'status'],
    fields: [{ name: 'plateNo', required: true }, { name: 'kind', type: 'select', options: ['TRUCK', 'COLD_TRUCK', 'VAN', 'MOTORBIKE'], required: true }, { name: 'capacityKg', type: 'number', min: 0 }, { name: 'coldChain', type: 'bool' },
      { name: 'inspectionDue', type: 'date' }, { name: 'status', type: 'select', auto: true }],
    commands: [{ name: 'service', from: ['ACTIVE'], to: 'MAINTENANCE', perm: 'fleet.manage' }, { name: 'backInService', from: ['MAINTENANCE'], to: 'ACTIVE', perm: 'fleet.manage', primary: true }],
  });
  P.i18n.add({ 'cmd.driver.offDuty': ['Cho nghỉ', 'Set off duty'], 'cmd.driver.onDuty': ['Nhận ca', 'Back on duty'], 'cmd.driver.suspend': ['Tạm ngưng', 'Suspend'], 'cmd.driver.reinstate': ['Cho hoạt động lại', 'Reinstate'],
    'cmd.vehicle.service': ['Đưa đi bảo dưỡng', 'Send to maintenance'], 'cmd.vehicle.backInService': ['Đưa vào hoạt động', 'Back in service'], 'tab.trips': ['Chuyến giao', 'Trips'] });

  const tripCols = () => [
    { key: 'no', label: () => P.tf('no'), render: (t) => UI.link(t.no, P.href('trip', t.id)) }, { key: 'date', label: () => P.tf('tripDate'), render: (t) => P.fmt.date(tripDate(t)) },
    { key: 'driver', label: () => P.tf('driverId'), render: (t) => driverOf(t).name }, { key: 'vehicle', label: () => P.tf('vehicleId'), render: (t) => vehicleOf(t).plateNo },
    { key: 'stops', label: () => P.tf('stopCount'), render: (t) => P.t('fl.progress', { done: t.stops.filter(stopDone).length, all: t.stops.length }), align: 'right' }, { key: 'status', label: () => P.tf('status'), render: (t) => UI.badge(t.status) },
  ];
  function startTrip(t) {
    const open = t.stops.map((s) => delivery(s.deliveryId)).filter((d) => d.status !== 'DISPATCHED');
    if (open.length) P.fail('TRIP_NOT_LOADED', { nos: open.map((d) => d.no).join(', ') });
  }
  P.entity({
    key: 'trip', collection: 'trips', path: 'trips', nav: { section: 'logistics', order: 2 }, subtitle: 'fl.tripSub', create: false,
    perm: { read: 'fleet.read', update: 'fleet.manage' }, title: (r) => r.no, sub: (r) => driverOf(r).name + ' · ' + vehicleOf(r).plateNo,
    statusField: 'status', initial: 'PLANNED', states: ['PLANNED', 'ON_ROUTE', 'COMPLETED'], columns: ['no', 'date', 'driverId', 'vehicleId', 'status'],
    listCols: tripCols,
    fields: [{ name: 'no', auto: true }, { name: 'date', type: 'date', auto: true }, { name: 'driverId', type: 'ref', collection: 'drivers', auto: true }, { name: 'vehicleId', type: 'ref', collection: 'vehicles', auto: true }, { name: 'status', type: 'select', auto: true }],
    commands: [
      { name: 'start', from: ['PLANNED'], to: 'ON_ROUTE', perm: 'fleet.drive', primary: true, guard: startTrip, run: (r) => { Object.assign(r, { startedAt: P.now(), demoStartMinAgo: null, demoPlanned: null, sharing: true }); } },
      { name: 'complete', from: ['ON_ROUTE'], to: 'COMPLETED', perm: 'fleet.drive', primary: true,
        guard: (r) => { const n = r.stops.filter((s) => !stopDone(s)).length; if (n) P.fail('TRIP_STOPS_OPEN', { n }); }, run: (r) => { Object.assign(r, { completedAt: P.now(), sharing: false }); } },
      { name: 'cancel', from: ['PLANNED'], to: 'CANCELLED', perm: 'fleet.manage', reason: true, danger: true },
    ],
    tabs: [{ key: 'tracking', render: (r) => UI.section(null, [mapView([r], [], { pad: 0.15 }), tripDetail(r)]) }],
  });

  function nextStatus(s) { const i = FLOW.indexOf(s.status); return i >= 0 && i < FLOW.length - 1 ? FLOW[i + 1] : null; }
  const HUBS = [['Kho trung chuyển Tân Bình', 106.65, 10.8], ['Kho trung chuyển Cần Thơ', 105.75, 10.03], ['Bưu cục Buôn Ma Thuột', 108.04, 12.67], ['Kho trung chuyển Đà Nẵng', 108.2, 16.05], ['Kho trung chuyển Nha Trang', 109.19, 12.24], ['Kho trung chuyển Thanh Hóa', 105.78, 19.8]];
  const nearestHub = (to) => HUBS.map(([name, lng, lat]) => ({ name, lng, lat, d: km([lng, lat], to) })).sort((a, b) => a.d - b.d)[0];
  function webhook(s) {
    const status = nextStatus(s);
    const to = where(dealer(s.dealerAccountId));
    const hub = status === 'PICKED_UP' ? { name: HUBS[0][0], lng: HUBS[0][1], lat: HUBS[0][2] } : status === 'IN_TRANSIT' || status === 'OUT_FOR_DELIVERY' ? nearestHub(to) : null;
    s.events = (s.events || []).concat([{ at: P.now(), status, code: codeOfStatus(s.carrier, status), hub: hub ? { name: hub.name, lng: hub.lng, lat: hub.lat } : null, note: status === 'DELIVERED' ? P.t('fl.contact') + ': ' + (dealer(s.dealerAccountId).name || '') : null }]);
    s.status = status;
    const dl = delivery(s.deliveryId);
    if (status === 'PICKED_UP' && dl.status === 'PICKING') P.exec('delivery', 'dispatch', dl, {});
    if (status === 'DELIVERED' && dl.status === 'DISPATCHED') P.exec('delivery', 'confirm', dl, { receivedBy: dealer(s.dealerAccountId).name, receivedAt: P.today(), signed: true, note: carrierName(s.carrier) });
  }
  P.entity({
    key: 'shipment', collection: 'shipments', path: 'shipments', nav: { section: 'logistics', order: 6 }, subtitle: 'fl.shipSub', create: false,
    perm: { read: 'fleet.read', update: 'carrier.book' }, title: (r) => r.trackingNo, sub: (r) => carrierName(r.carrier) + ' · ' + dealer(r.dealerAccountId).name,
    statusField: 'status', initial: 'CREATED', states: FLOW, columns: ['trackingNo', 'carrierCode', 'deliveryId', 'dealerAccountId', 'weightKg', 'fee', 'codAmount', 'status'],
    fields: [{ name: 'trackingNo', auto: true }, { name: 'carrierCode', type: 'computed', value: (r) => carrierName(r.carrier) }, { name: 'service', auto: true }, { name: 'deliveryId', type: 'ref', collection: 'deliveries', auto: true },
      { name: 'dealerAccountId', type: 'ref', collection: 'dealerAccounts', auto: true }, { name: 'weightKg', type: 'number', auto: true }, { name: 'fee', type: 'money', auto: true }, { name: 'codAmount', type: 'money', auto: true },
      { name: 'eta', type: 'date', auto: true }, { name: 'status', type: 'select', auto: true }],
    commands: [
      { name: 'webhook', from: FLOW.slice(0, -1), perm: 'carrier.book', primary: true, run: webhook },
      { name: 'cancel', from: ['CREATED'], to: 'CANCELLED', perm: 'carrier.book', reason: true, danger: true },
    ],
    tabs: [{ key: 'tracking', render: (r) => UI.section(null, [mapView([], [r], { pad: 0.3 }), timeline(r.events || [])]) }],
  });

  // ---- carriers page ----------------------------------------------------------
  function carriersPage() {
    const accounts = P.all('carrierAccounts');
    const acct = (code) => accounts.find((a) => a.carrier === code);
    const canManage = P.can('carrier.manage');
    const toggle = (code) => P.cmd('carrier.connect', () => {
      P.requireCan('carrier.manage');
      const a = acct(code);
      if (a) P.update('carrierAccounts', a.id, { status: a.status === 'NOT_CONNECTED' ? 'SANDBOX' : 'NOT_CONNECTED', changedBy: P.session.userId, changedAt: P.now() });
      else P.insert('carrierAccounts', { carrier: code, status: 'SANDBOX', shopRef: 'sandbox-' + code.toLowerCase(), webhook: true, codEnabled: true, connectedAt: P.now(), connectedBy: P.session.userId });
      P.audit('carrier.connection', 'carrierAccount', code, {});
    });
    const pending = P.all('deliveries').filter((d) => ['PLANNED', 'PICKING'].includes(d.status) && !tripOfDelivery(d.id) && !shipmentOf(d.id));
    const qid = P.vs('fl.quote', pending[0] ? pending[0].id : '');
    const qdl = pending.find((d) => d.id === qid);
    const cards = Object.keys(CARRIERS).map((code) => {
      const c = CARRIERS[code], a = acct(code), status = a ? a.status : 'NOT_CONNECTED';
      return h('div', { class: 'fl-carrier' },
        h('div', { class: 'card-row' }, h('strong', null, c.name), UI.badge(status)),
        h('small', { class: 'muted' }, P.t('fl.services') + ': ' + c.services.join(', ')),
        a && a.status !== 'NOT_CONNECTED' ? h('small', null, P.t('fl.cod') + ': ' + (a.codEnabled ? P.t('c.yes') : P.t('c.no')) + ' · Webhook: ' + (a.webhook ? P.t('c.yes') : P.t('c.no'))) : null,
        canManage ? h('div', { class: 'actions' }, UI.btn(status === 'NOT_CONNECTED' ? P.t('fl.connect') : P.t('fl.disconnect'), () => toggle(code), status === 'NOT_CONNECTED' ? 'primary' : 'ghost')) : null);
    });
    const quoteRows = qdl ? connected().map((a) => quote(qdl, a.carrier)).sort((x, y) => x.fee - y.fee) : [];
    return UI.page({
      title: P.t('fl.carriers'), subtitle: P.t('fl.carriersSub'),
      body: [
        h('div', { class: 'fl-carriers' }, cards),
        UI.section(P.t('fl.quote'), pending.length ? [
          h('label', { class: 'fl-quote-pick' }, P.t('fl.quoteFor') + ' ', h('select', { class: 'inp', onchange: (e) => { P.vsSet('fl.quote', e.target.value); P.render(); } },
            pending.map((d) => h('option', { value: d.id, selected: d.id === qid }, d.no + ' · ' + dealer(d.dealerAccountId).name)))),
          qdl ? h('p', { class: 'muted' }, P.t('fl.weight') + ': ' + weightOf(qdl) + ' kg · ' + (dealer(qdl.dealerAccountId).province || '')) : null,
          UI.table({ key: 'fl-quote', search: false, rows: quoteRows, cols: [
            { key: 'code', label: () => P.t('fl.carriers'), render: (q) => carrierName(q.code) }, { key: 'fee', label: () => P.t('fl.fee'), render: (q) => P.fmt.money(q.fee), align: 'right' },
            { key: 'days', label: () => P.t('fl.days'), render: (q) => P.t('fl.daysN', { n: q.days }), align: 'right' },
            { key: 'x', label: '', render: (q) => (P.can('carrier.book') ? UI.btn(P.t('fl.book'), () => P.cmd('delivery.bookCarrier', () => { const s = bookCarrier(qdl, { carrier: q.code }); P.update('deliveries', qdl.id, {}); UI.toast(P.t('c.created', { what: s.trackingNo })); }), 'ghost') : '') },
          ] }),
          h('p', { class: 'hint' }, P.t('fl.feeNote')),
        ] : UI.empty(P.t('fl.quoteNone'))),
        UI.section(P.t('fl.mapping'), UI.table({ key: 'fl-map', search: false, pageSize: 50, rows: Object.keys(CARRIERS).flatMap((code) => CARRIERS[code].codes.map(([raw, st]) => ({ id: code + raw, code, raw, st }))), cols: [
          { key: 'code', label: () => P.t('fl.carriers'), render: (r) => carrierName(r.code) }, { key: 'raw', label: () => P.t('fl.raw'), render: (r) => h('code', null, r.raw) }, { key: 'st', label: () => P.tf('status'), render: (r) => UI.badge(r.st) },
        ] })),
      ],
    });
  }
  P.page({ path: 'delivery-map', perm: 'fleet.read', render: mapPage, nav: { section: 'logistics', order: 1, label: 'fl.map' } });
  P.page({ path: 'carriers', perm: 'fleet.read', render: carriersPage, nav: { section: 'logistics', order: 5, label: 'fl.carriers' } });

  // ---- driver screen in the warehouse and factory app ---------------------------
  const myDriver = () => P.all('drivers').find((d) => d.userId === P.session.userId);
  function myTrip() {
    const d = myDriver();
    if (!d) return null;
    const mine = P.all('trips').filter((t) => t.driverId === d.id && t.status !== 'CANCELLED' && (t.status === 'ON_ROUTE' || tripDate(t) === today()));
    return mine.find((t) => t.status === 'ON_ROUTE') || mine.find((t) => t.status === 'PLANNED') || mine[0] || null;
  }
  function stopAction(trip, s, kind) {
    const dl = delivery(s.deliveryId);
    const done = () => { s.status = kind === 'ok' ? 'DONE' : 'FAILED'; s.doneAt = P.now(); P.update('trips', trip.id, { stops: trip.stops }); };
    if (kind === 'ok') UI.formModal({ title: dealer(dl.dealerAccountId).name, fields: [{ name: 'receivedBy', required: true }, { name: 'signed', type: 'bool', checkLabel: P.t('dl.signedCheck') }],
      onSubmit: (v) => { if (P.exec('delivery', 'confirm', dl, Object.assign({ receivedAt: P.today() }, v))) done(); } });
    else UI.formModal({ title: dealer(dl.dealerAccountId).name, fields: [{ name: 'failureReason', type: 'select', required: true, options: ['DEALER_CLOSED', 'REFUSED_BY_DEALER', 'WRONG_ADDRESS', 'VEHICLE_BREAKDOWN', 'GOODS_DAMAGED', 'OTHER'] }],
      onSubmit: (v) => { if (P.exec('delivery', 'fail', dl, v)) done(); } });
  }
  function driverPage() {
    const trip = myTrip();
    if (!trip) return UI.page({ title: P.t('fl.myTrip'), body: UI.section(null, UI.empty(P.t('fl.noMyTrip'), null, { icon: 'map' })) });
    const st = tripState(trip);
    startTicker();
    return UI.page({
      title: P.t('fl.myTrip') + ' · ' + trip.no, subtitle: vehicleOf(trip).plateNo,
      body: [
        trip.status === 'ON_ROUTE' ? UI.note([P.icon('pin'), ' ', P.t('fl.sharing')], 'good') : null,
        mapView([trip], [], { pad: 0.12 }),
        h('ol', { class: 'fl-stops fl-driver' }, trip.stops.map((s, i) => {
          const dl = delivery(s.deliveryId), d = dealer(dl.dealerAccountId), contact = P.all('dealerContacts').find((c) => c.dealerAccountId === d.id && c.contactType === 'OWNER') || P.all('dealerContacts').find((c) => c.dealerAccountId === d.id);
          const open = !stopDone(s) && trip.status === 'ON_ROUTE';
          return h('li', { class: s.status === 'DONE' ? 'done' : i === st.nextIdx ? 'next' : '' },
            h('div', { class: 'card-row' }, h('strong', null, (i + 1) + '. ' + d.name), UI.badge(s.status === 'PENDING' ? 'PENDING_STOP' : s.status === 'DONE' ? 'DELIVERED' : s.status)),
            h('small', { class: 'muted' }, d.address + ' · ' + dl.no + ' · ' + P.fmt.num(P.sum(dl.lines || [], 'qty'))),
            contact ? h('small', null, P.t('fl.contact') + ': ' + (contact.fullName || contact.name) + (contact.phone ? ' · ' + contact.phone : '')) : null,
            open ? h('div', { class: 'actions' },
              h('a', { class: 'btn ghost', href: 'https://www.google.com/maps/dir/?api=1&destination=' + d.lat + ',' + d.lng, target: '_blank', rel: 'noopener' }, P.t('fl.directions')),
              UI.btn(P.t('fl.delivered'), () => stopAction(trip, s, 'ok'), 'primary'), UI.btn(P.t('fl.failed'), () => stopAction(trip, s, 'fail'), 'ghost')) : null);
        })),
        h('div', { class: 'actions' },
          trip.status === 'PLANNED' ? UI.btn(P.t('cmd.trip.start'), () => { if (P.exec('trip', 'start', trip, {})) P.render(); }, 'primary') : null,
          trip.status === 'ON_ROUTE' && trip.stops.every(stopDone) ? UI.btn(P.t('cmd.trip.complete'), () => { if (P.exec('trip', 'complete', trip, {})) P.render(); }, 'primary') : null),
        h('p', { class: 'hint' }, P.t('fl.privacy')),
      ],
    });
  }
  P.page({ app: 'factory', path: 'trip', perm: 'fleet.drive', render: driverPage, nav: { section: 'tab', order: 9, label: 'fx.tab.trip' } });
})(window.P);
