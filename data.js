// Sample data and the demo store. Every listing is an EXAMPLE.
// Demo changes (admin edits, enquiries) are kept only in this browser. The real site will use a database.
const L = 1e5, CR = 1e7;
const HOME = { construction: 'Ready' };
const SAMPLES = [
  { id: 1, type: 'Flat', deal: 'Sale', city: 'Jaipur', area: 'Vaishali Nagar', price: 65 * L, name: '3 BHK flat with balcony', bhk: 3, bath: 2, balcony: 2, size: '1,450 sq ft', sqft: 1450, furnishing: 'Semi-furnished', floor: '4 of 9', facing: 'East', parking: 'Yes', amenities: ['Lift', 'Parking', 'Power backup', 'Security'], imgs: ['flat', 'room'], featured: true, added: '2026-12-20', ...HOME },
  { id: 2, type: 'Villa', deal: 'Sale', city: 'Udaipur', area: 'Fatehpura', price: 2.4 * CR, name: '4 BHK villa with pool', bhk: 4, bath: 5, balcony: 2, size: '3,800 sq ft', sqft: 3800, furnishing: 'Furnished', facing: 'North', parking: 'Yes', amenities: ['Pool', 'Garden', 'Security', 'Parking'], imgs: ['villa', 'day', 'ev', 'room'], featured: true, added: '2026-12-22', ...HOME },
  { id: 3, type: 'Farmhouse', deal: 'Sale', city: 'Ajmer', area: 'Pushkar Road', price: 95 * L, name: 'Farmhouse on open land', bhk: 3, bath: 2, size: '2 bigha', sqft: 54000, furnishing: 'Unfurnished', facing: 'West', parking: 'Yes', water: 'Borewell', power: 'Yes', road: '20 ft road', landUse: 'To be confirmed', amenities: ['Garden', 'Veranda', 'Borewell', 'Parking'], imgs: ['farm', 'agri'], featured: true, added: '2026-12-24', ...HOME },
  { id: 4, type: 'Plot', deal: 'Sale', city: 'Jaipur', area: 'Jagatpura', price: 32 * L, name: 'Walled residential plot', size: '200 sq yd', sqft: 1800, facing: 'East', road: '30 ft road', landUse: 'Residential', amenities: ['Boundary wall', 'Water supply'], imgs: ['plot'], added: '2026-12-11' },
  { id: 5, type: 'House', deal: 'Sale', city: 'Jaipur', area: 'Malviya Nagar', price: 1.35 * CR, name: 'Three-storey family house', bhk: 5, bath: 4, balcony: 3, size: '250 sq yd', sqft: 2250, furnishing: 'Semi-furnished', facing: 'South', parking: 'Yes', amenities: ['Terrace', 'Parking', 'Water supply'], imgs: ['house'], featured: true, added: '2026-12-15', ...HOME },
  { id: 6, type: 'Shop', deal: 'Sale', city: 'Kota', area: 'Talwandi', price: 48 * L, name: 'Shop on the main road', size: '420 sq ft', sqft: 420, floor: 'Ground', facing: 'North', parking: 'Yes', amenities: ['Glass front', 'Parking'], imgs: ['shop'], added: '2026-12-08', ...HOME },
  { id: 7, type: 'Flat', deal: 'Rent', city: 'Kota', area: 'Talwandi', price: 18000, name: 'Furnished 2 BHK flat', bhk: 2, bath: 2, balcony: 1, size: '1,050 sq ft', sqft: 1050, furnishing: 'Furnished', floor: '2 of 5', facing: 'West', parking: 'No', amenities: ['Balcony', 'Water supply'], imgs: ['room', 'flat2'], added: '2026-12-21', ...HOME },
  { id: 8, type: 'Flat', deal: 'Rent', city: 'Jaipur', area: 'Jagatpura', price: 26000, name: 'High-floor 3 BHK flat', bhk: 3, bath: 3, balcony: 2, size: '1,500 sq ft', sqft: 1500, furnishing: 'Unfurnished', floor: '11 of 14', facing: 'East', parking: 'Yes', amenities: ['Lift', 'Power backup', 'Gym', 'Parking'], imgs: ['flat2'], added: '2026-12-18', ...HOME },
  { id: 9, type: 'Shop', deal: 'Rent', city: 'Ajmer', area: 'Vaishali Nagar', price: 35000, name: 'First-floor shop', size: '600 sq ft', sqft: 600, floor: 'First', facing: 'North', parking: 'Yes', amenities: ['Lift', 'Glass front', 'Parking'], imgs: ['shop'], added: '2026-12-12', ...HOME },
  { id: 10, type: 'Agricultural land', deal: 'Sale', city: 'Ajmer', area: 'Nasirabad Road', price: 40 * L, name: 'Irrigated farm land', size: '5 bigha', sqft: 136000, water: 'Tube well', power: 'Yes', road: '20 ft road', landUse: 'Agricultural', amenities: ['Tube well', 'Road access'], imgs: ['agri'], featured: true, added: '2026-12-25' },
  { id: 11, type: 'Agricultural land', deal: 'Sale', city: 'Kota', area: 'Baran Road', price: 84 * L, name: 'Wheat land with pump house', size: '12 bigha', sqft: 326000, water: 'Pump house', power: 'Yes', road: '30 ft road', landUse: 'Agricultural', amenities: ['Pump house', 'Road access'], imgs: ['agri2'], added: '2026-12-16' },
  { id: 12, type: 'Villa', deal: 'Rent', city: 'Ajmer', area: 'Pushkar Road', price: 85000, name: 'Villa with pool for rent', bhk: 4, bath: 4, size: '3,600 sq ft', sqft: 3600, furnishing: 'Furnished', facing: 'North', parking: 'Yes', amenities: ['Pool', 'Terrace', 'Parking'], imgs: ['day', 'room'], featured: true, added: '2026-12-23', ...HOME },
  { id: 13, type: 'Office', deal: 'Rent', city: 'Jaipur', area: 'Malviya Nagar', price: 60000, name: 'Office floor with parking', size: '1,200 sq ft', sqft: 1200, bath: 2, furnishing: 'Semi-furnished', floor: '3 of 7', parking: 'Yes', amenities: ['Lift', 'Parking', 'Power backup'], imgs: ['office'], added: '2026-12-19', ...HOME },
  { id: 14, type: 'Warehouse', deal: 'Rent', city: 'Kota', area: 'Jhalawar Road', price: 110000, name: 'Warehouse with three loading doors', size: '8,000 sq ft', sqft: 8000, floor: 'Ground', road: '60 ft road', power: 'Yes', parking: 'Yes', amenities: ['Truck access', 'Loading doors'], imgs: ['warehouse'], added: '2026-12-10', ...HOME },
  { id: 15, type: 'Hotel', deal: 'Sale', city: 'Ajmer', area: 'Pushkar Road', price: 6.5 * CR, name: 'Hotel with pool', size: '36 rooms', sqft: 24000, furnishing: 'Furnished', parking: 'Yes', amenities: ['Pool', 'Parking', 'Lift', 'Power backup'], imgs: ['hotel'], featured: true, added: '2026-12-17', ...HOME },
].map(x => ({ status: 'Live', desc: `Sample description. The live site will describe this ${x.type.toLowerCase()}, its condition and what is nearby in ${x.area}, ${x.city}.`, ...x }));

// value, label, icon, group
const TYPES = [
  ['Flat', 'Flats', 'flat', 'Homes'], ['Villa', 'Villas', 'villa', 'Homes'], ['House', 'Houses', 'home', 'Homes'],
  ['Farmhouse', 'Farmhouses', 'tree', 'Land'], ['Agricultural land', 'Agricultural land', 'crop', 'Land'], ['Plot', 'Plots', 'plot', 'Land'],
  ['Shop', 'Shops', 'shop', 'Commercial'], ['Office', 'Offices', 'office', 'Commercial'], ['Warehouse', 'Warehouses', 'warehouse', 'Commercial'], ['Hotel', 'Hotels', 'hotel', 'Commercial'],
];
const GROUPS = { Homes: 'All homes', Land: 'All land and farmhouses', Commercial: 'All commercial' };
const STATUSES = ['Live', 'Hidden', 'Sold', 'Rented'];
const LEAD = ['New', 'Contacted', 'Interested', 'Visit planned', 'Visit done', 'Negotiation', 'Converted', 'Lost'];

const KEY = 'vilasta-demo';
const store = { list: SAMPLES, enquiries: [] };
try { Object.assign(store, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* storage unavailable */ }
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); return true; } catch { return false; } };

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const price = x => x.deal === 'Rent' ? inr(x.price) + ' a month' : x.price >= CR ? `₹${(x.price / CR).toFixed(2)} crore` : `₹${+(x.price / L).toFixed(2)} lakh`;
const ref = x => 'VR-' + (100 + x.id);
const src = i => /^data:image\/jpeg;base64,/.test(i) ? i : `img/${encodeURIComponent(i)}.jpg`;
const cover = x => src(x.imgs?.[0] || 'plot');
const groupOf = type => (TYPES.find(t => t[0] === type) || TYPES[0])[3];
const live = () => store.list.filter(x => x.status === 'Live');
