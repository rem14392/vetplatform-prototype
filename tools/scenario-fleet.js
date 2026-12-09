// Scenario test for drivers, trips, the live delivery map and carrier waybills: node tools/scenario-fleet.js
const { P, location } = require('./env');
let failed = 0;
const check = (name, cond) => { console.log((cond ? '  ok   ' : '  FAIL ') + name); if (!cond) failed++; };
const as = (u, app) => { P.session.userId = u; P.session.tenantId = P.user(u).memberships[0].tenantId; P.session.app = app || 'portal'; };
const render = (hash) => { const before = P.renderErrors || 0; location.hash = hash; P.render(); return (P.renderErrors || 0) === before; };
const codeOf = (fn) => {
  let got = null;
  const orig = P.errText;
  P.errText = (e) => { got = e.code || 'UNEXPECTED:' + e.message; return got; };
  P.cmd('t', fn);
  P.errText = orig;
  return got;
};
const F = P.fleet;
const trip = (id) => P.get('trips', id);

console.log('Live map');
as('u_owner');
check('the live map, trips, drivers, vehicles, waybills and carriers render', ['delivery-map', 'trips', 'drivers', 'vehicles', 'shipments', 'carriers'].every((p) => render('#/portal/' + p)));
check('trip and waybill pages render with tracking', render('#/portal/trips/trp3') && render('#/portal/shipments/shp2') && render('#/portal/deliveries/dl7'));
const s3 = F.tripState(trip('trp3'));
check('a trip with its first stop done heads for the second', s3.nextIdx === 1 && s3.pos[0] > 105 && s3.pos[0] < 107.5);
const s2 = F.tripState(trip('trp2'));
check('the cold truck is on its way with an arrival time', s2.nextIdx === 0 && (s2.waiting || s2.etas[0] > 0));
check('the map lists only open trips and live parcels', P.all('trips').filter((t) => t.status === 'ON_ROUTE').length === 2 && P.all('shipments').filter((s) => ['PICKED_UP', 'IN_TRANSIT', 'OUT_FOR_DELIVERY'].includes(s.status)).length === 2);

console.log('Trip rules');
as('u_whm');
check('a trip cannot start before its goods leave the warehouse', codeOf(() => P.exec('trip', 'start', trip('trp1'), {})) === 'TRIP_NOT_LOADED');
check('a trip cannot end with stops still open', codeOf(() => P.exec('trip', 'complete', trip('trp3'), {})) === 'TRIP_STOPS_OPEN');
check('a delivery with a waybill cannot also go on a trip', codeOf(() => P.exec('delivery', 'assignTrip', P.get('deliveries', 'dl11'), { driverId: 'drv1', vehicleId: 'veh1' })) === 'ALREADY_SHIPPED_WITH');
const cold = P.insert('deliveries', Object.assign({}, P.get('deliveries', 'dl5'), { id: 'dl_cold', no: 'GH-TEST-COLD', status: 'PLANNED' }));
check('cold-chain goods need a refrigerated vehicle', codeOf(() => P.exec('delivery', 'assignTrip', cold, { driverId: 'drv1', vehicleId: 'veh1' })) === 'VEHICLE_NOT_COLD');
check('cold-chain goods go on the cold truck', P.exec('delivery', 'assignTrip', cold, { driverId: 'drv2', vehicleId: 'veh2' }) === true && P.all('trips').some((t) => t.stops.some((s) => s.deliveryId === 'dl_cold')));
check('the same delivery cannot go on two trips', codeOf(() => P.exec('delivery', 'assignTrip', cold, { driverId: 'drv2', vehicleId: 'veh2' })) === 'ALREADY_ON_TRIP');

console.log('Carrier waybills');
P.update('carrierAccounts', 'ca_vnp', { status: 'NOT_CONNECTED' });
const plain = P.insert('deliveries', Object.assign({}, P.get('deliveries', 'dl4'), { id: 'dl_ship', no: 'GH-TEST-SHIP', status: 'PICKING', dealerAccountId: 'd11' }));
P.svc.inv.reserve('delivery', 'dl_ship', plain.lines.map((l) => ({ lotId: l.lotId, qty: 1 })));
plain.lines = plain.lines.map((l) => Object.assign({}, l, { qty: 1 }));
check('a carrier that is not connected cannot take a waybill', codeOf(() => P.exec('delivery', 'bookCarrier', plain, { carrier: 'VNPOST' })) === 'CARRIER_NOT_CONNECTED');
check('a connected carrier creates a waybill with a fee', P.exec('delivery', 'bookCarrier', plain, { carrier: 'GHN' }) === true);
const ship = P.all('shipments').find((s) => s.deliveryId === 'dl_ship');
check('the waybill records the carrier, fee and first status', !!ship && ship.carrier === 'GHN' && ship.fee > 0 && ship.status === 'CREATED' && P.get('deliveries', 'dl_ship').freightCost === ship.fee);
check('pickup by the carrier dispatches the delivery through the stock ledger', P.exec('shipment', 'webhook', ship, {}) === true && ship.status === 'PICKED_UP' && P.get('deliveries', 'dl_ship').status === 'DISPATCHED');
['IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED'].forEach(() => P.exec('shipment', 'webhook', ship, {}));
check('carrier delivery confirms the delivery with proof', ship.status === 'DELIVERED' && P.get('deliveries', 'dl_ship').status === 'DELIVERED' && !!P.get('deliveries', 'dl_ship').pod);
check('every carrier status keeps its raw code', ship.events.length === 5 && ship.events.every((e) => !!e.code));
check('a GHTK waybill maps carrier code 4 to in transit', P.get('shipments', 'shp1').events.some((e) => e.code === '4' && e.status === 'IN_TRANSIT'));

console.log('Driver app');
as('u_drv1', 'factory');
check('the driver holds no portal delivery access', !P.can('delivery.read') && P.can('fleet.drive'));
check('the driver sees today’s trip in the factory app', render('#/factory/trip'));
as('u4_drv1', 'factory');
check('the LaSan driver sees his own trip', render('#/factory/trip'));

console.log('Dealer and isolation');
as('u4_d9', 'dealer');
check('the dealer portal shows the vehicle on the way', render('#/dealer/orders/so4_5'));
as('u4_owner');
check('LaSan sees only its own trips and waybills', P.all('trips').every((t) => t.tenantId === 't4') && P.all('shipments').every((s) => s.tenantId === 't4') && P.all('trips').length === 2);
check('the LaSan map renders', render('#/portal/delivery-map'));
as('u3_owner');
check('Sao Biển gets its own trips on its own dealers', P.all('trips').length > 0 && P.all('trips').every((t) => t.stops.every((s) => (P.get('deliveries', s.deliveryId) || {}).tenantId === 't3')));
check('the Sao Biển map renders', render('#/portal/delivery-map'));

console.log(failed ? '\n' + failed + ' FAILED' : '\nall scenarios passed');
process.exit(failed ? 1 : 0);
