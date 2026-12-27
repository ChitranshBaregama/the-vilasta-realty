// The Vilasta Realty: shared data and behaviour for all three pages.
// Every listing below is a SAMPLE. Replace LISTINGS with the client's real properties.
const L = 1e5, CR = 1e7;
const LISTINGS = [
  { id: 1, type: 'Flat', deal: 'Sale', city: 'Jaipur', area: 'Vaishali Nagar', price: 65 * L, name: '3 BHK flat with balcony', bhk: 3, size: '1,450 sq ft', extra: ['Lift', 'Parking'], img: 'flat' },
  { id: 2, type: 'Villa', deal: 'Sale', city: 'Udaipur', area: 'Fatehpura', price: 2.4 * CR, name: '4 BHK villa with pool', bhk: 4, size: '3,800 sq ft', extra: ['Pool', 'Garden'], img: 'villa' },
  { id: 3, type: 'Farmhouse', deal: 'Sale', city: 'Ajmer', area: 'Pushkar Road', price: 95 * L, name: 'Farmhouse on open land', bhk: 3, size: '2 bigha', extra: ['Veranda', 'Borewell'], img: 'farm' },
  { id: 4, type: 'Plot', deal: 'Sale', city: 'Jaipur', area: 'Jagatpura', price: 32 * L, name: 'Walled residential plot', bhk: 0, size: '200 sq yd', extra: ['30 ft road', 'East facing'], img: 'plot' },
  { id: 5, type: 'House', deal: 'Sale', city: 'Jaipur', area: 'Malviya Nagar', price: 1.35 * CR, name: 'Three-storey family house', bhk: 5, size: '250 sq yd', extra: ['Terrace', 'Gate parking'], img: 'house' },
  { id: 6, type: 'Shop', deal: 'Sale', city: 'Kota', area: 'Talwandi', price: 48 * L, name: 'Shop on the main road', bhk: 0, size: '420 sq ft', extra: ['Ground floor', 'Glass front'], img: 'shop' },
  { id: 7, type: 'Flat', deal: 'Rent', city: 'Kota', area: 'Talwandi', price: 18000, name: 'Furnished 2 BHK flat', bhk: 2, size: '1,050 sq ft', extra: ['Furnished', 'Balcony'], img: 'room' },
  { id: 8, type: 'Flat', deal: 'Rent', city: 'Jaipur', area: 'Jagatpura', price: 26000, name: 'High-floor 3 BHK flat', bhk: 3, size: '1,500 sq ft', extra: ['Lift', 'Power backup'], img: 'flat2' },
  { id: 9, type: 'Shop', deal: 'Rent', city: 'Ajmer', area: 'Vaishali Nagar', price: 35000, name: 'First-floor shop', bhk: 0, size: '600 sq ft', extra: ['Lift', 'Glass front'], img: 'shop' },
  { id: 10, type: 'Agricultural land', deal: 'Sale', city: 'Ajmer', area: 'Nasirabad Road', price: 40 * L, name: 'Irrigated farm land', bhk: 0, size: '5 bigha', extra: ['Tube well', 'Road access'], img: 'agri' },
  { id: 11, type: 'Agricultural land', deal: 'Sale', city: 'Kota', area: 'Baran Road', price: 84 * L, name: 'Wheat land with pump house', bhk: 0, size: '12 bigha', extra: ['Pump house', 'Road access'], img: 'agri2' },
  { id: 12, type: 'Villa', deal: 'Rent', city: 'Ajmer', area: 'Pushkar Road', price: 85000, name: 'Villa with pool for rent', bhk: 4, size: '3,600 sq ft', extra: ['Pool', 'Terrace'], img: 'day' },
  { id: 13, type: 'Office', deal: 'Rent', city: 'Jaipur', area: 'Malviya Nagar', price: 60000, name: 'Office floor with parking', bhk: 0, size: '1,200 sq ft', extra: ['Lift', 'Parking'], img: 'office' },
  { id: 14, type: 'Warehouse', deal: 'Rent', city: 'Kota', area: 'Jhalawar Road', price: 110000, name: 'Warehouse with three loading doors', bhk: 0, size: '8,000 sq ft', extra: ['Truck access', 'Loading doors'], img: 'warehouse' },
  { id: 15, type: 'Hotel', deal: 'Sale', city: 'Ajmer', area: 'Pushkar Road', price: 6.5 * CR, name: 'Hotel with pool', bhk: 0, size: '36 rooms', extra: ['Pool', 'Parking'], img: 'hotel' },
];
// value, label, icon, group
const TYPES = [
  ['Flat', 'Flats', 'flat', 'Homes'], ['Villa', 'Villas', 'villa', 'Homes'], ['House', 'Houses', 'home', 'Homes'],
  ['Farmhouse', 'Farmhouses', 'tree', 'Land'], ['Agricultural land', 'Agricultural land', 'crop', 'Land'], ['Plot', 'Plots', 'plot', 'Land'],
  ['Shop', 'Shops', 'shop', 'Commercial'], ['Office', 'Offices', 'office', 'Commercial'], ['Warehouse', 'Warehouses', 'warehouse', 'Commercial'], ['Hotel', 'Hotels', 'hotel', 'Commercial'],
];
const GROUPS = { Homes: 'All homes', Land: 'All land and farmhouses', Commercial: 'All commercial' };
const groupOf = type => TYPES.find(t => t[0] === type)[3];
const typeOptions = el => { el.insertAdjacentHTML('beforeend', Object.entries(GROUPS).map(([g, all]) => `<optgroup label="${g === 'Land' ? 'Land and farmhouses' : g}"><option value="${g}">${all}</option>${TYPES.filter(t => t[3] === g).map(t => `<option value="${t[0]}">${t[1]}</option>`).join('')}</optgroup>`).join('')); };
const CITIES = [['Ajmer', 'farm'], ['Jaipur', 'house'], ['Udaipur', 'villa'], ['Kota', 'flat2']];
const BUDGETS = {
  Sale: [[50 * L, 'Up to ₹50 lakh'], [CR, 'Up to ₹1 crore'], [2 * CR, 'Up to ₹2 crore'], [5 * CR, 'Up to ₹5 crore']],
  Rent: [[20000, 'Up to ₹20,000 a month'], [30000, 'Up to ₹30,000 a month'], [60000, 'Up to ₹60,000 a month'], [100000, 'Up to ₹1,00,000 a month']],
};
const PATHS = {
  flat: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3', villa: 'M3 11l6-5 6 5v7H3zM15 12h6v6h-6M2 21c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1',
  home: 'M3 11l9-7 9 7M5 10v11h14V10M10 21v-6h4v6', tree: 'M2 20h20M4 20v-7l5-4 5 4v7M18 20v-6M18 14a3 3 0 1 1 0-6 3 3 0 0 1 0 6',
  plot: 'M3 8l9-4 9 4-9 4zM3 8v8l9 4 9-4V8M12 12v8', shop: 'M4 10v11h16V10M3 10l2-6h14l2 6zM9 21v-6h6v6',
  crop: 'M12 21V9M12 13c-4 0-6-2-6-5 4 0 6 2 6 5M12 9c0-3 1.500-5 4-6 1 3 0 6-4 6M12 17c4 0 6-2 6-5-4 0-6 2-6 5M3 21h18', office: 'M4 21V3h16v18M2 21h20M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-5h4v5', warehouse: 'M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10', hotel: 'M3 20V6M3 16h18v4M21 16v-3a3 3 0 0 0-3-3h-7v6M7 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  heart: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.700a4.500 4.500 0 0 1 8 2.700c0 6-8 11-8 11z', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5', key: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8M11 12l9-9M16 7l3 3', plus: 'M12 5v14M5 12h14', phone: 'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z',
};
const $ = id => document.getElementById(id);
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[n]}"/></svg>`;
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const price = x => x.deal === 'Rent' ? inr(x.price) + ' a month' : x.price >= CR ? `₹${(x.price / CR).toFixed(2)} crore` : `₹${x.price / L} lakh`;
const facts = x => [x.bhk && x.bhk + ' BHK', x.size, ...x.extra].filter(Boolean);
const params = new URLSearchParams(location.search);

function optionBar() {
  if (params.has('clean')) return;
  document.body.insertAdjacentHTML('beforeend', `<nav class="options" aria-label="Design themes"><span>${OPTIONS[option][0]}</span>${Object.entries(OPTIONS).map(([k, [n]]) => `<a href="?option=${k}" data-theme="${k}" title="${n}" aria-label="Theme ${k.toUpperCase()}, ${n}"${k === option ? ' aria-current="true"' : ''}>${k.toUpperCase()}</a>`).join('')}</nav>`);
  document.querySelector('.options').onclick = e => {
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    try { sessionStorage.setItem('vilasta-scroll', scrollY); } catch { /* storage unavailable */ }
    const q = new URLSearchParams(location.search); q.set('option', a.dataset.theme);
    location.replace(location.pathname + '?' + q);
  };
  try {
    const y = sessionStorage.getItem('vilasta-scroll'); sessionStorage.removeItem('vilasta-scroll');
    if (y !== null) addEventListener('load', () => scrollTo({ top: +y, behavior: 'instant' }));
  } catch { /* storage unavailable */ }
}

// Saved properties stay in this browser only.
let saved = [];
try { saved = JSON.parse(localStorage.getItem('vilasta-saved')) || []; } catch { /* storage unavailable */ }

const card = x => `<article class="card"><div class="ph"><img src="img/${x.img}.jpg" alt="${x.name}" loading="lazy"><div class="tags"><span>For ${x.deal.toLowerCase()}</span><span>Sample</span></div></div>
<div class="in"><h3><a href="property.html?id=${x.id}">${x.name}</a></h3><p class="facts">${facts(x).slice(0, 2).join(', ')}</p><p class="mut">${x.area}, ${x.city}</p><p class="price">${price(x)}</p></div>
<div class="act"><button type="button" class="save" data-save="${x.id}" aria-pressed="${saved.includes(x.id)}" aria-label="Save ${x.name}">${icon('heart')}</button><a class="btn" href="property.html?id=${x.id}#enquire" aria-label="Contact us about ${x.name}">Contact</a></div></article>`;

const enquiry = (want, msg = '') => `<form class="enq" novalidate><label>Your name<input name="name" autocomplete="name"></label><label>Phone number<input name="phone" type="tel" autocomplete="tel"></label>
<label>I want to<select name="want">${['Buy a property', 'Rent a property', 'Sell my property', 'Rent out my property'].map(o => `<option${o === want ? ' selected' : ''}>${o}</option>`).join('')}</select></label>
<label>City and details<input name="msg" value="${msg}" placeholder="For example, 5 bigha near Ajmer"></label><button class="btn">Send enquiry</button><p role="status"></p></form>`;

function frame() {
  const page = document.body.dataset.page, here = (p, d) => page === p && (!d || params.get('deal') === d) ? ' aria-current="page"' : '';
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="w"><a class="logo" href="index.html" aria-label="The Vilasta Realty, home"><img src="img/${option === 'd' ? 'mark-dark' : 'mark'}.png" alt=""><span><img src="img/${option === 'd' ? 'word-dark' : 'word'}.png" alt="">Realty</span></a>
<nav class="main" aria-label="Main"><a href="properties.html?deal=Sale"${here('list', 'Sale')}>Buy</a><a href="properties.html?deal=Rent"${here('list', 'Rent')}>Rent</a>${['Land', 'Commercial'].map(g => `<a href="properties.html?type=${g}"${page === 'list' && params.get('type') === g ? ' aria-current="page"' : ''}>${g}</a>`).join('')}<a href="#contact">Contact</a></nav>
<a class="call" href="tel:+919636013978">96360 13978</a><a class="btn" href="index.html?want=sell#enquire">List your property</a></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `<section class="con" id="contact"><div class="w"><div><h2>Talk to an advisor</h2><p style="margin-top:14px"><a href="tel:+919636013978">+91 96360 13978</a></p><p>thevilasta@gmail.com</p></div><p><b>Ajmer</b><br>Plot No. 1, Abhiyanta Nagar, Chourasiyawas Road, Vaishali Nagar</p><p><b>Ahmedabad</b><br>2109-1, Gali No. 9, Navi Maholat, Panch Kuva</p></div></section>
<footer><div class="w"><span>The Vilasta Realty</span><span>Design sample. All properties, prices and pictures are examples.</span></div></footer>
<nav class="dock" aria-label="Quick links"><a href="index.html"${here('home')}>${icon('home')}Home</a><a href="properties.html?deal=Sale"${here('list', 'Sale')}>${icon('search')}Buy</a><a href="properties.html?deal=Rent"${here('list', 'Rent')}>${icon('key')}Rent</a><a href="index.html?want=sell#enquire">${icon('plus')}Sell</a><a href="tel:+919636013978">${icon('phone')}Call</a></nav>`);
}

const options = (el, list) => el.insertAdjacentHTML('beforeend', list.map(([v, t]) => `<option value="${v}">${t}</option>`).join(''));

function home() {
  options($('city'), CITIES.map(([c]) => [c, c]));
  typeOptions($('type'));
  let deal = 'Sale';
  document.querySelectorAll('[data-deal]').forEach(b => b.onclick = () => {
    deal = b.dataset.deal;
    document.querySelectorAll('[data-deal]').forEach(o => o.setAttribute('aria-pressed', o === b));
  });
  $('finder').onsubmit = e => {
    e.preventDefault();
    const q = new URLSearchParams({ deal });
    for (const k of ['city', 'type', 'q']) if ($(k).value.trim()) q.set(k, $(k).value.trim());
    location.href = 'properties.html?' + q;
  };
  const light = d => { document.querySelector('.hero').classList.toggle('isday', d); $('bd').setAttribute('aria-pressed', d); $('be').setAttribute('aria-pressed', !d); };
  $('bd').onclick = () => light(true); $('be').onclick = () => light(false);
  if (option === 'd') light(true);

  $('kinds').innerHTML = TYPES.map(([v, t, i]) => `<li><a href="properties.html?type=${encodeURIComponent(v)}">${icon(i)}${t}</a></li>`).join('');
  $('cities').innerHTML = CITIES.map(([c, i]) => { const n = LISTINGS.filter(x => x.city === c).length; return `<a href="properties.html?city=${c}"><img src="img/${i}.jpg" alt="" loading="lazy"><b>${c}</b><span>${n} sample ${n === 1 ? 'property' : 'properties'}</span></a>`; }).join('');
  const rail = (id, title, sub, href, list) => {
    $(id).innerHTML = `<div class="top"><div><h2>${title}</h2><p>${sub}</p></div><a href="${href}">See all</a><div class="arr"><button type="button" aria-label="Previous: ${title}">${icon('left')}</button><button type="button" aria-label="Next: ${title}">${icon('right')}</button></div></div><div class="rail">${list.map(card).join('')}</div>`;
    const r = $(id).querySelector('.rail'), [a, b] = $(id).querySelectorAll('.arr button');
    const sync = () => { a.disabled = r.scrollLeft < 5; b.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 5; };
    a.onclick = () => r.scrollBy({ left: -r.clientWidth * .9, behavior: 'smooth' }); b.onclick = () => r.scrollBy({ left: r.clientWidth * .9, behavior: 'smooth' });
    r.onscroll = sync; new ResizeObserver(sync).observe(r); sync();
  };
  rail('sale', 'Properties for sale', 'Homes and commercial property across Rajasthan', 'properties.html?deal=Sale', LISTINGS.filter(x => x.deal === 'Sale' && groupOf(x.type) !== 'Land'));
  rail('land', 'Land and farmhouses', 'Agricultural land, farmhouses and plots', 'properties.html?type=Land', LISTINGS.filter(x => groupOf(x.type) === 'Land'));
  rail('rent', 'Properties for rent', 'Homes, shops, offices and warehouses', 'properties.html?deal=Rent', LISTINGS.filter(x => x.deal === 'Rent'));
  $('enquire').querySelector('.p').insertAdjacentHTML('beforeend', enquiry(params.get('want') === 'sell' ? 'Sell my property' : 'Buy a property'));
}

function list() {
  options($('city'), CITIES.map(([c]) => [c, c]));
  typeOptions($('type'));
  const ids = ['q', 'city', 'deal', 'type', 'bhk', 'budget'];
  const budgets = () => { const d = $('deal').value; $('budget').innerHTML = '<option value="">Any budget</option>'; if (d) options($('budget'), BUDGETS[d]); $('budget').disabled = !d; };
  const draw = () => {
    const v = Object.fromEntries(ids.map(i => [i, $(i).value.trim()])), words = v.q.toLowerCase().split(/\s+/).filter(Boolean);
    const found = LISTINGS.filter(x => (!v.city || x.city === v.city) && (!v.deal || x.deal === v.deal) && (!v.type || x.type === v.type || groupOf(x.type) === v.type)
      && (!v.bhk || (v.bhk === '4' ? x.bhk >= 4 : x.bhk === +v.bhk)) && (!v.budget || x.price <= +v.budget) && (!$('fav').checked || saved.includes(x.id))
      && words.every(w => [x.name, x.type, x.area, x.city, ...facts(x)].join(' ').toLowerCase().includes(w)));
    const s = $('sort').value; if (s) found.sort((a, b) => s === 'low' ? a.price - b.price : b.price - a.price);
    $('count').textContent = `${found.length} sample ${found.length === 1 ? 'property' : 'properties'}`;
    $('grid').innerHTML = found.map(card).join('') || '<div class="none"><h2>No match for this search yet</h2><p>Clear the filters, or call us and tell us what you need.</p><button type="button" class="btn dk" id="clear">Clear filters</button></div>';
    if ($('clear')) $('clear').onclick = () => { ids.forEach(i => $(i).value = ''); $('fav').checked = false; budgets(); draw(); };
    const q = new URLSearchParams(ids.filter(i => v[i]).map(i => [i, v[i]])); if (option) q.set('option', option);
    try { history.replaceState(null, '', '?' + q); } catch { /* not allowed in some previews */ }
  };
  ids.forEach(i => { if (i === 'budget') budgets(); if (params.get(i)) $(i).value = params.get(i); if ($(i).selectedIndex === -1) $(i).value = ''; });
  $('deal').onchange = () => { budgets(); draw(); };
  ['city', 'type', 'bhk', 'budget', 'sort', 'fav'].forEach(i => $(i).onchange = draw);
  $('q').oninput = draw; $('filters').onsubmit = e => { e.preventDefault(); draw(); };
  document.addEventListener('saved', () => $('fav').checked && draw());
  draw();
}

function property() {
  const x = LISTINGS.find(p => p.id === +params.get('id')), main = document.querySelector('main');
  if (!x) { main.innerHTML = '<div class="w res"><div class="none"><h1>Property not found</h1><p>It may have been removed.</p><a class="btn dk" href="properties.html">See all properties</a></div></div>'; return; }
  document.title = `${x.name}, ${x.city} | The Vilasta Realty`;
  const sale = x.deal === 'Sale', emiFits = sale && x.type !== 'Agricultural land', spec = [['Type', x.type], x.bhk && ['Bedrooms', x.bhk + ' BHK'], ['Size', x.size], ['Features', x.extra.join(', ')], ['Area', `${x.area}, ${x.city}`]].filter(Boolean);
  const near = LISTINGS.filter(p => p !== x && p.deal === x.deal).sort((a, b) => (groupOf(b.type) === groupOf(x.type)) - (groupOf(a.type) === groupOf(x.type)) || (b.city === x.city) - (a.city === x.city)).slice(0, 4);
  main.innerHTML = `<div class="w"><p class="crumb"><a href="index.html">Home</a> / <a href="properties.html?deal=${x.deal}">For ${x.deal.toLowerCase()}</a> / ${x.name}</p>
<div class="prop"><div><div class="shot"><img src="img/${x.img}.jpg" alt="${x.name}"><div class="tags"><span>For ${x.deal.toLowerCase()}</span><span>Sample</span></div></div>
<div class="info"><div><h1>${x.name}</h1><p class="mut" style="margin-top:8px">${x.area}, ${x.city}</p></div><p class="price">${price(x)}</p><dl class="spec">${spec.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
${emiFits ? `<section class="emi"><h2>Estimated EMI</h2><output id="eo" for="e1 e2 e3"></output><div class="three"><label>Down payment %<input id="e1" type="number" min="0" max="90" value="20"></label><label>Interest %<input id="e2" type="number" min="1" max="20" step="0.1" value="8.5"></label><label>Years<input id="e3" type="number" min="1" max="30" value="20"></label></div><p class="mut">Change the numbers to match your bank's offer.</p></section>` : ''}</div></div>
<aside class="side" id="enquire"><div class="p"><h2>Ask about this property</h2>${enquiry(sale ? 'Buy a property' : 'Rent a property', `${x.name}, ${x.city}`)}</div></aside></div>
<section style="padding-bottom:64px"><div class="top"><div><h2>Similar properties</h2></div></div><div class="grid">${near.map(card).join('')}</div></section></div>`;
  if (!emiFits) return;
  const emi = () => {
    const down = +$('e1').value, rate = +$('e2').value, years = +$('e3').value, ok = down >= 0 && down <= 90 && rate > 0 && rate <= 20 && years >= 1 && years <= 30;
    const r = rate / 1200, k = (1 + r) ** (years * 12);
    $('eo').textContent = ok ? inr(x.price * (1 - down / 100) * r * k / (k - 1)) + ' a month' : 'Check the numbers';
  };
  ['e1', 'e2', 'e3'].forEach(i => $(i).oninput = emi); emi();
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-save]'); if (!b) return;
  const id = +b.dataset.save; saved = saved.includes(id) ? saved.filter(i => i !== id) : [...saved, id];
  try { localStorage.setItem('vilasta-saved', JSON.stringify(saved)); } catch { /* storage unavailable */ }
  document.querySelectorAll(`[data-save="${id}"]`).forEach(o => o.setAttribute('aria-pressed', saved.includes(id)));
  document.dispatchEvent(new Event('saved'));
});
document.addEventListener('submit', e => {
  const f = e.target; if (!f.matches('.enq')) return; e.preventDefault();
  const ok = f.elements.name.value.trim() && f.elements.phone.value.replace(/\D/g, '').length >= 10;
  f.querySelector('[role=status]').textContent = ok ? 'This is a design sample, so nothing was sent. The live site will send this to The Vilasta team.' : 'Please add your name and a 10-digit phone number.';
});

frame();
optionBar();
({ home, list, property })[document.body.dataset.page]();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
