// Sample data and the demo store. Every listing is an EXAMPLE.
// Demo changes (admin edits, enquiries) are kept only in this browser. The real site will use a database.
const L = 1e5, CR = 1e7;
const HOME = { construction: 'Ready' };
const SAMPLES = [
  { id: 1, type: 'Flat', deal: 'Sale', city: 'Jaipur', area: 'Vaishali Nagar', price: 65 * L, name: '3 BHK flat with balcony', bhk: 3, bath: 2, balcony: 2, size: '1,450 sq ft', sqft: 1450, furnishing: 'Semi-furnished', floor: '4 of 9', facing: 'East', parking: 'Yes', amenities: ['Lift', 'Parking', 'Power backup', 'Security'], imgs: ['flat', 'room', 'kitchen'], featured: true, added: '2026-12-20', ...HOME },
  { id: 2, type: 'Villa', deal: 'Sale', city: 'Pushkar', area: 'Panch Kund Road', price: 2.4 * CR, name: '4 BHK villa with pool', bhk: 4, bath: 5, balcony: 2, size: '3,800 sq ft', sqft: 3800, furnishing: 'Furnished', facing: 'North', parking: 'Yes', amenities: ['Pool', 'Garden', 'Security', 'Parking'], imgs: ['villa', 'room2', 'bed'], featured: true, added: '2026-12-22', ...HOME },
  { id: 3, type: 'Farmhouse', deal: 'Sale', city: 'Ajmer', area: 'Pushkar Road', price: 95 * L, name: 'Farmhouse among trees', bhk: 3, bath: 2, size: '2 bigha', sqft: 54000, furnishing: 'Unfurnished', facing: 'West', parking: 'Yes', water: 'Borewell', power: 'Yes', road: '20 ft road', landUse: 'To be confirmed', amenities: ['Garden', 'Veranda', 'Borewell', 'Parking'], imgs: ['farm', 'agri'], featured: true, added: '2026-12-24', ...HOME },
  { id: 4, type: 'Plot', deal: 'Sale', city: 'Jaipur', area: 'Jagatpura', price: 32 * L, name: 'Residential plot by the road', size: '200 sq yd', sqft: 1800, facing: 'East', road: '30 ft road', landUse: 'Residential', amenities: ['Road access', 'Water supply'], imgs: ['plot'], added: '2026-12-11' },
  { id: 5, type: 'House', deal: 'Sale', city: 'Jaipur', area: 'Malviya Nagar', price: 1.35 * CR, name: 'Modern family house', bhk: 5, bath: 4, balcony: 3, size: '250 sq yd', sqft: 2250, furnishing: 'Semi-furnished', facing: 'South', parking: 'Yes', amenities: ['Terrace', 'Parking', 'Water supply'], imgs: ['house', 'kitchen'], featured: true, added: '2026-12-15', ...HOME },
  { id: 6, type: 'Shop', deal: 'Sale', city: 'Kishangarh', area: 'Madanganj', price: 48 * L, name: 'Shop on the main road', size: '420 sq ft', sqft: 420, floor: 'Ground', facing: 'North', parking: 'Yes', amenities: ['Glass front', 'Parking'], imgs: ['shop'], added: '2026-12-08', ...HOME },
  { id: 7, type: 'Flat', deal: 'Rent', city: 'Beawar', area: 'Ajmer Road', price: 18000, name: 'Furnished 2 BHK flat', bhk: 2, bath: 2, balcony: 1, size: '1,050 sq ft', sqft: 1050, furnishing: 'Furnished', floor: '2 of 5', facing: 'West', parking: 'No', amenities: ['Balcony', 'Water supply'], imgs: ['room', 'bed', 'kitchen'], added: '2026-12-21', ...HOME },
  { id: 8, type: 'Flat', deal: 'Rent', city: 'Jaipur', area: 'Jagatpura', price: 26000, name: 'High-floor 3 BHK flat', bhk: 3, bath: 3, balcony: 2, size: '1,500 sq ft', sqft: 1500, furnishing: 'Unfurnished', floor: '11 of 14', facing: 'East', parking: 'Yes', amenities: ['Lift', 'Power backup', 'Gym', 'Parking'], imgs: ['flat2', 'room2'], added: '2026-12-18', ...HOME },
  { id: 9, type: 'Shop', deal: 'Rent', city: 'Ajmer', area: 'Vaishali Nagar', price: 35000, name: 'Corner shop near the market', size: '600 sq ft', sqft: 600, floor: 'Ground', facing: 'North', parking: 'Yes', amenities: ['Corner site', 'Glass front', 'Parking'], imgs: ['shop2'], added: '2026-12-12', ...HOME },
  { id: 10, type: 'Agricultural land', deal: 'Sale', city: 'Ajmer', area: 'Nasirabad Road', price: 40 * L, name: 'Irrigated farm land', size: '5 bigha', sqft: 136000, water: 'Tube well', power: 'Yes', road: '20 ft road', landUse: 'Agricultural', amenities: ['Tube well', 'Road access'], imgs: ['agri'], featured: true, added: '2026-12-25' },
  { id: 11, type: 'Agricultural land', deal: 'Sale', city: 'Beawar', area: 'Masuda Road', price: 84 * L, name: 'Wheat land with pump house', size: '12 bigha', sqft: 326000, water: 'Pump house', power: 'Yes', road: '30 ft road', landUse: 'Agricultural', amenities: ['Pump house', 'Road access'], imgs: ['agri2'], added: '2026-12-16' },
  { id: 12, type: 'Villa', deal: 'Rent', city: 'Ajmer', area: 'Pushkar Road', price: 85000, name: 'Villa with pool for rent', bhk: 4, bath: 4, size: '3,600 sq ft', sqft: 3600, furnishing: 'Furnished', facing: 'North', parking: 'Yes', amenities: ['Pool', 'Terrace', 'Parking'], imgs: ['villa2', 'bed'], featured: true, added: '2026-12-23', ...HOME },
  { id: 13, type: 'Office', deal: 'Rent', city: 'Jaipur', area: 'Malviya Nagar', price: 60000, name: 'Office floor with parking', size: '1,200 sq ft', sqft: 1200, bath: 2, furnishing: 'Semi-furnished', floor: '3 of 7', parking: 'Yes', amenities: ['Lift', 'Parking', 'Power backup'], imgs: ['office', 'office2'], added: '2026-12-19', ...HOME },
  { id: 14, type: 'Warehouse', deal: 'Rent', city: 'Kishangarh', area: 'Makrana Road', price: 110000, name: 'Warehouse with large shutter door', size: '8,000 sq ft', sqft: 8000, floor: 'Ground', road: '60 ft road', power: 'Yes', parking: 'Yes', amenities: ['Truck access', 'Large shutter'], imgs: ['warehouse', 'warehouse2'], added: '2026-12-10', ...HOME },
  { id: 15, type: 'Hotel', deal: 'Sale', city: 'Pushkar', area: 'Motisar Road', price: 6.5 * CR, name: 'Hotel with pool', size: '36 rooms', sqft: 24000, furnishing: 'Furnished', parking: 'Yes', amenities: ['Pool', 'Parking', 'Lift', 'Power backup'], imgs: ['hotel'], featured: true, added: '2026-12-17', ...HOME },
].map(x => ({ status: 'Live', sample: true, desc: `Sample description. The live site will describe this ${x.type.toLowerCase()}, its condition and what is nearby in ${x.area}, ${x.city}.`, ...x }));

// value, label, icon, group
const TYPES = [
  ['Flat', 'Flats', 'flat', 'Homes'], ['Villa', 'Villas', 'villa', 'Homes'], ['House', 'Houses', 'home', 'Homes'],
  ['Farmhouse', 'Farmhouses', 'tree', 'Land'], ['Agricultural land', 'Agricultural land', 'crop', 'Land'], ['Plot', 'Plots', 'plot', 'Land'],
  ['Shop', 'Shops', 'shop', 'Commercial'], ['Office', 'Offices', 'office', 'Commercial'], ['Warehouse', 'Warehouses', 'warehouse', 'Commercial'], ['Hotel', 'Hotels', 'hotel', 'Commercial'],
];
const GROUPS = { Homes: 'All homes', Land: 'All land and farmhouses', Commercial: 'All commercial' };
const STATUSES = ['Live', 'Hidden', 'Sold', 'Rented'];
const LEAD = ['New', 'Contacted', 'Interested', 'Visit planned', 'Visit done', 'Negotiation', 'Converted', 'Lost'];

// Everything below can be changed in the admin panel. These are the starting values.
const SITE = {
  people: [{ name: 'Sarwar Khaan', phone: '918005819783' }, { name: 'Sajid Khan', phone: '918824016640' }], // Website WhatsApp messages go to the first one.
  email: 'info@thevilasta.com', address: 'Budha Pushkar, Jollywood, Nearby On Road',
  map: 'https://www.google.com/maps/search/?api=1&query=26.508896,74.593827', instagram: '', facebook: '', youtube: '',
  cities: [{ name: 'Ajmer', img: 'ajmer' }, { name: 'Pushkar', img: 'villa2' }, { name: 'Kishangarh', img: 'warehouse2' }, { name: 'Beawar', img: 'agri2' }, { name: 'Jaipur', img: 'jaipur' }],
  slides: [{ pc: 'night', ph: '', alt: 'Apartment towers at night with the moon, cars on the road and people by the water', on: true, art: true }, { pc: 'villa', ph: '', alt: 'Villa with a pool at night, guests on the terrace and a car on the drive', on: true, art: true }],
  seconds: 6,
  off: [], titles: {}, text: {},
  pop: { on: true, title: 'Tell us what you are looking for', text: 'Leave your number and our team will call you back.', first: 20, gap: 2, gap2: 5, times: 3, rest: 12 },
};
// Home page sections: id, name, and for property rows the line under the heading.
const SECTIONS = [['types', 'Browse by type'], ['featured', 'Featured properties', 'Chosen by our team'], ['fresh', 'Newly added', 'The latest homes, land and commercial property'], ['s-sell', 'Selling or renting out'], ['s-corp', 'Corporate Land Solutions'],
  ['land', 'Land and farmhouses', 'Agricultural land, farmhouses and plots'], ['rent', 'Properties for rent', 'Homes, shops, offices and warehouses'], ['commercial', 'Commercial property', 'Shops, offices, warehouses and hotels'], ['s-map', 'Explore on the map'], ['s-why', 'Why The Vilasta'], ['s-cities', 'Search by city']];
const KEY = 'vilasta-demo-4';
// Three made-up enquiries, so the admin demo is not empty.
const TRY = [['Sample visitor 1', 'Buy a property', 'City: Jaipur', 'Pop-up', 'New', 1], ['Sample owner 2', 'Sell my property', 'Type: Plot\nCity: Ajmer\nSize: 200 sq yd\nPrice: 32 lakh', 'Sell page', 'Contacted', 0], ['Sample visitor 3', 'Visit this property', 'I can visit on Sunday', 'Property page', 'Visit planned', 2]]
  .map(([name, want, msg, from, status, prop], i) => ({ id: i + 1, date: new Date(Date.now() - (i + 1) * 5e7).toISOString(), name, phone: '0000000000', email: '', want, msg, from, status, prop, visit: '', time: '', note: '', follow: '', sample: true }));
const store = { list: SAMPLES, enquiries: TRY, site: {} };
try { Object.assign(store, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* storage unavailable */ }
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); return true; } catch { return false; } };
const site = { ...SITE, ...store.site, pop: { ...SITE.pop, ...store.site?.pop } };

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const price = x => x.deal === 'Rent' ? inr(x.price) + ' a month' : x.price >= CR ? `₹${(x.price / CR).toFixed(2)} crore` : `₹${+(x.price / L).toFixed(2)} lakh`;
const ref = x => 'VR-' + (100 + x.id);
// Sample photos from Unsplash (free licence), shown from Unsplash's own servers. name: [photo id, photographer, profile, local picture if offline]
const PHOTOS = {
  flat: ['1549499090-c9203d2b20ad', 'Dylan Mullins', 'dylanmullins', 'flat'], flat2: ['1663985139222-6af2f8646104', 'Jacob Vathikulam', 'vathikulam', 'flat2'],
  villa: ['1580587771525-78b9dba3b914', 'Yaroslav Alekseenko', 'webaliser', 'villa'], villa2: ['1613490493576-7fde63acd811', 'Avi Werde', 'aviwerde', 'day'],
  heroday: ['1600596542815-ffad4c1539a9', 'Frames For Your Heart', 'framesforyourheart', 'day'], heronight: ['1678889284769-b7dcbec1f082', 'Igor Savelev', 'isavelev', 'ev'],
  house: ['1756706718604-ef4af3970e33', 'Poojan Thanekar', 'poojanclicks', 'house'], farm: ['1657302157898-eda546941dde', 'Rohan Solankurkar', 'rohan1248', 'farm'],
  plot: ['1777268209440-296c2bb6facf', 'Fotografías inmobiliarias', 'fotosinmobiliarias', 'plot'], agri: ['1666545743813-e692fb2b2430', 'Dreamy Robin', 'dreamyrobin', 'agri'],
  agri2: ['1595444042058-f038c7e0e778', 'Nick Fewings', 'jannerboy62', 'agri2'], shop: ['1647927397990-1a6a0f1819ce', 'Se. Tsuchiya', 's_tsuchiya', 'shop'],
  shop2: ['1767633572771-a48997347ff4', 'Tamara Varela', 'latam', 'shop'], office: ['1497366811353-6870744d04b2', 'Nastuh Abootalebi', 'sunday_digital', 'office'],
  office2: ['1497366754035-f200968a6e72', 'Nastuh Abootalebi', 'sunday_digital', 'office'], warehouse: ['1766793110924-98e05b48eadc', 'Esphera ArqEng', 'espheraarqeng', 'warehouse'],
  warehouse2: ['1771530789155-b1f03fbf82b5', 'Craftsman Concrete Floors', 'craftsmanconcrete_official', 'warehouse'], hotel: ['1797675892628-9234e16e46d3', 'Andreas Conrad', 'frontrowsociety_net', 'hotel'],
  room: ['1631679706909-1844bbd07221', 'Spacejoy', 'spacejoy', 'room'], room2: ['1724582586529-62622e50c0b3', 'Prydumano Design', 'prydumanodesign', 'room'],
  bed: ['1562438668-bcf0ca6578f0', 'iwood', 'iwood', 'room'], kitchen: ['1556911220-bff31c812dba', 'Jason Briscoe', 'jsnbrsc', 'room'],
  ajmer: ['1603195586852-f6beb37b36eb', 'Sikandar Ali', 'sikandar_photographer06', 'farm'], jaipur: ['1603262110263-fb0112e7cc33', 'Dexter Fernandes', 'bleachedhuman', 'house'],
};
const src = (i, w = 700) => /^data:image\/jpeg;base64,[\w+/=]+$/.test(i) ? i : PHOTOS[i] ? `https://images.unsplash.com/photo-${PHOTOS[i][0]}?auto=format&fit=crop&w=${w}&q=70` : `img/${encodeURIComponent(i)}.jpg`;
// If a photo cannot load, show the local 3D picture instead.
document.addEventListener('error', e => {
  const t = e.target; if (t.tagName !== 'IMG' || t.dataset.fell) return;
  const p = Object.values(PHOTOS).find(v => t.src.includes(v[0])); if (p) { t.dataset.fell = '1'; t.removeAttribute('srcset'); t.src = `img/${p[3]}.jpg`; }
}, true);

// Sample map positions: roughly the middle of each area. Exact addresses are never shown.
const AREAS = {
  'Ajmer': [26.4499, 74.6399], 'Ajmer|Pushkar Road': [26.4720, 74.6130], 'Ajmer|Nasirabad Road': [26.3950, 74.6680], 'Ajmer|Vaishali Nagar': [26.4790, 74.6230],
  'Jaipur': [26.9124, 75.7873], 'Jaipur|Vaishali Nagar': [26.9110, 75.7430], 'Jaipur|Jagatpura': [26.8230, 75.8620], 'Jaipur|Malviya Nagar': [26.8550, 75.8150],
  'Pushkar': [26.4897, 74.5511], 'Pushkar|Panch Kund Road': [26.4930, 74.5630], 'Pushkar|Motisar Road': [26.4780, 74.5450],
  'Kishangarh': [26.5740, 74.8580], 'Kishangarh|Madanganj': [26.5830, 74.8630], 'Kishangarh|Makrana Road': [26.6000, 74.8450],
  'Beawar': [26.1010, 74.3200], 'Beawar|Ajmer Road': [26.1150, 74.3350], 'Beawar|Masuda Road': [26.0900, 74.3500],
};
const place = x => { const own = /^\s*(-?\d+\.?\d*)\s*,\s*(-?\d+\.?\d*)\s*$/.exec(x.pos || ''); if (own) return [+own[1], +own[2]]; const p = AREAS[x.city + '|' + x.area] || AREAS[x.city]; return p && [p[0] + ((x.id * 37) % 11 - 5) * .0009, p[1] + ((x.id * 53) % 11 - 5) * .0009]; };
const cover = x => src(x.imgs?.[0] || 'plot');
const groupOf = type => (TYPES.find(t => t[0] === type) || TYPES[0])[3];
const tel = p => '+' + p.slice(0, 2) + ' ' + p.slice(2, 7) + ' ' + p.slice(7);
const link = u => /^https:\/\/[^\s"'<>]+$/.test(u || '') ? esc(u) : '';
// 'sample' wording is used only while every property shown is a sample.
const count = (list, one = 'property', many = 'properties') => { const s = list.length && list.every(x => x.sample); return s ? `${list.length} sample${one ? ' ' + (list.length === 1 ? one : many) : list.length === 1 ? '' : 's'}` : `${list.length} ${list.length === 1 ? one || 'property' : many || 'properties'}`; };
// Front pictures: the two built-in ones come in four sizes, uploaded ones in one or two.
const slidePic = (s, i = 0) => {
  const at = `width="2880" height="1440" alt="${esc(s.alt)}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}`;
  return ['night', 'villa'].includes(s.pc) ? `<picture><source media="(max-width:760px)" srcset="${s.ph ? src(s.ph) : `img/${s.pc}-phone-s.webp 800w, img/${s.pc}-phone.webp 1260w`}" sizes="100vw"><img src="img/${s.pc}-pc-s.webp" srcset="img/${s.pc}-pc-s.webp 1600w, img/${s.pc}-pc.webp 2880w" sizes="100vw" ${at}></picture>`
    : `<picture>${s.ph ? `<source media="(max-width:760px)" srcset="${src(s.ph)}">` : ''}<img src="${src(s.pc)}" ${at}></picture>`;
};
const slidesOn = () => { const on = site.slides.filter(s => s.on); return on.length ? on : SITE.slides.slice(0, 1); };
const live = () => store.list.filter(x => x.status === 'Live');
