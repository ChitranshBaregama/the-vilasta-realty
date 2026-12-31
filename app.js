// The Vilasta Realty: behaviour for the public pages. Data and helpers are in data.js.
// Contact details, cities, pictures, texts and pop-up settings come from `site` in data.js and can be changed in the admin panel.
const PEOPLE = site.people.map(p => [esc(p.name), p.phone, tel(p.phone)]);
const PHONE = PEOPLE[0][1]; // Website WhatsApp messages go to this number.
const EMAIL = esc(site.email), ADDRESS = esc(site.address), MAP = link(site.map);
const CITIES = site.cities.map(c => [c.name, c.img]);
const PRICES = { Sale: [25 * L, 50 * L, CR, 2 * CR, 5 * CR, 10 * CR], Rent: [10000, 20000, 30000, 60000, 100000, 200000] };
const PATHS = {
  flat: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3', villa: 'M3 11l6-5 6 5v7H3zM15 12h6v6h-6M2 21c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1',
  home: 'M3 11l9-7 9 7M5 10v11h14V10M10 21v-6h4v6', tree: 'M2 20h20M4 20v-7l5-4 5 4v7M18 20v-6M18 14a3 3 0 1 1 0-6 3 3 0 0 1 0 6',
  plot: 'M3 8l9-4 9 4-9 4zM3 8v8l9 4 9-4V8M12 12v8', shop: 'M4 10v11h16V10M3 10l2-6h14l2 6zM9 21v-6h6v6',
  crop: 'M12 21V9M12 13c-4 0-6-2-6-5 4 0 6 2 6 5M12 9c0-3 1.500-5 4-6 1 3 0 6-4 6M12 17c4 0 6-2 6-5-4 0-6 2-6 5M3 21h18', office: 'M4 21V3h16v18M2 21h20M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-5h4v5', warehouse: 'M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10', hotel: 'M3 20V6M3 16h18v4M21 16v-3a3 3 0 0 0-3-3h-7v6M7 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  pin: 'M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12M12 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
  pause: 'M9 6v12M15 6v12', play: 'M8 5l11 7-11 7z',
  filter: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4M8 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
  menu: 'M4 7h16M4 12h16M4 17h16', share: 'M12 15V4M8 7l4-4 4 4M5 12v8h14v-8', chat: 'M4 20l1.300-4A8 8 0 1 1 8 18.700zM9 9c0 3 3 6 6 6', close: 'M6 6l12 12M18 6L6 18',
  school: 'M2 9l10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6M22 9v6', hospital: 'M4 21V5h16v16M2 21h20M12 8v6M9 11h6M10 21v-4h4v4', train: 'M6 4h12v12H6zM6 10h12M9 13h.010M15 13h.010M8 16l-3 5M16 16l3 5',
  heart: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.700a4.500 4.500 0 0 1 8 2.700c0 6-8 11-8 11z', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5', key: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8M11 12l9-9M16 7l3 3', plus: 'M12 5v14M5 12h14', phone: 'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z',
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[n]}"/></svg>`;
const facts = x => [x.bhk && x.bhk + ' BHK', x.bhk && x.bath && x.bath + ' bath', x.size].filter(Boolean).map(esc);
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const pageUrl = x => new URL('property.html?id=' + x.id, location.href).href;
const params = new URLSearchParams(location.search);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Saved properties stay in this browser only.
let saved = [];
try { saved = JSON.parse(localStorage.getItem('vilasta-saved')) || []; } catch { /* storage unavailable */ }

const heart = x => `<button type="button" class="save" data-save="${x.id}" aria-pressed="${saved.includes(x.id)}" aria-label="Save ${esc(x.name)}">${icon('heart')}</button>`;
const shareBtn = x => `<button type="button" class="save" data-share="${x.id}" aria-label="Share ${esc(x.name)}">${icon('share')}</button>`;
const tags = x => `<div class="tags"><span>${x.status === 'Live' ? 'For ' + x.deal.toLowerCase() : esc(x.status)}</span>${x.featured ? '<span>Featured</span>' : ''}${x.sample ? '<span>Sample</span>' : ''}</div>`;
const card = x => `<article class="card"><div class="ph"><img src="${cover(x)}" alt="${esc(x.name)}" loading="lazy">${tags(x)}${heart(x)}<b class="tagp">${price(x)}</b></div>
<div class="in"><p class="ref">${esc(x.type)}, ${ref(x)}</p><h3><a href="property.html?id=${x.id}">${esc(x.name)}</a></h3><p class="facts">${facts(x).join(', ')}</p><p class="mut">${esc(x.area)}, ${esc(x.city)}</p></div>
<div class="act">${shareBtn(x)}<a class="btn" href="property.html?id=${x.id}#enquire" aria-label="Enquire about ${esc(x.name)}">Enquire</a></div></article>`;

const WANTS = ['Buy a property', 'Rent a property', 'Sell my property', 'Rent out my property', 'Get a call back'];
const enquiry = (want, msg = '', x) => `<form class="enq" novalidate data-prop="${x ? x.id : ''}"><label>Your name<input name="name" autocomplete="name"></label><label>Mobile number<input name="phone" type="tel" autocomplete="tel"></label>
${x ? '<label>Email, if you like<input name="email" type="email" autocomplete="email"></label>' : ''}<label>I want to<select name="want">${(x ? ['Visit this property', 'Get more details', 'Get a call back'] : WANTS).map(o => `<option${o === want ? ' selected' : ''}>${o}</option>`).join('')}</select></label>
${x ? '<div class="two"><label>Visit date<input name="visit" type="date"></label><label>Best time to call<select name="time"><option>Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label></div>' : ''}
<label>${x ? 'Message' : 'City and details'}<input name="msg" value="${esc(msg)}" placeholder="${x ? 'For example, I can visit on Sunday' : 'For example, 5 bigha near Ajmer'}"></label>
<label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="tick"><input name="consent" type="checkbox"><span>You may contact me about this enquiry. <a href="privacy.html">Privacy</a></span></label>
<button class="btn">Send enquiry</button><button type="button" class="btn ghost" data-wa>${icon('chat')}Send on WhatsApp</button><p role="status"></p></form>`;

// Sell and corporate forms: extra fields marked data-l are joined into the message.
const details = f => [...f.querySelectorAll('[data-l]')].filter(i => i.value.trim()).map(i => `${i.dataset.l}: ${i.value.trim()}`).concat(f.elements.msg.value.trim() || []).join('\n');
const field = (l, t, at = '') => `<label>${t}<input data-l="${l}" ${at}></label>`, pick = (l, t, o) => `<label>${t}<select data-l="${l}">${o.map(v => `<option>${esc(v)}</option>`).join('')}</select></label>`;
const formEnd = b => `<label class="full">Anything else<textarea name="msg" rows="3"></textarea></label><label>Your name<input name="name" autocomplete="name"></label><label>Mobile number<input name="phone" type="tel" autocomplete="tel"></label>
<label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label><label class="tick full"><input name="consent" type="checkbox"><span>You may contact me about this enquiry. <a href="privacy.html">Privacy</a></span></label>
<div class="full go"><button class="btn dk">${b}</button><button type="button" class="btn ghost" data-wa>${icon('chat')}Send on WhatsApp</button></div><p role="status" class="full"></p></form>`;
function sell() {
  $('form').innerHTML = `<form class="enq big" novalidate><label>I want to<select name="want"><option>Sell my property</option><option>Rent out my property</option></select></label>${pick('Type', 'Property type', TYPES.map(t => t[0]))}
${pick('City', 'City', CITIES.map(c => c[0]))}${field('Area', 'Area or village')}${field('Size', 'Size, with unit', 'placeholder="200 sq yd or 5 bigha"')}${field('Price', 'Price you expect', 'placeholder="65 lakh"')}${formEnd('Send property details')}`;
}
function contact() { $('form').innerHTML = enquiry('Get a call back').replace('class="enq"', 'class="enq big"').replace('class="btn">Send', 'class="btn dk">Send'); }
function corporate() {
  $('form').innerHTML = `<form class="enq big" novalidate><input type="hidden" name="want" value="Corporate land requirement">${field('Company', 'Company name', 'autocomplete="organization"')}${pick('Purpose', 'Land needed for', ['Industry or factory', 'Warehouse or logistics', 'Solar or energy', 'Township or housing', 'Hotel or resort', 'Other'])}
${field('Location', 'Preferred location')}${field('Land size', 'Land size, with unit', 'placeholder="50 bigha or 20 acres"')}${formEnd('Send land requirement')}`;
}

const SOCIAL = [['Instagram', site.instagram], ['Facebook', site.facebook], ['YouTube', site.youtube]].filter(([, u]) => link(u)).map(([t, u]) => `<a href="${link(u)}" target="_blank" rel="noopener">${t}</a>`).join('');
const NAV = [['Buy', 'deal=Sale'], ['Rent', 'deal=Rent'], ['Land', 'type=Land'], ['Commercial', 'type=Commercial']];
function frame() {
  const page = document.body.dataset.page, on = q => { const [k, v] = q.split('='); return page === 'list' && params.get(k) === v ? ' aria-current="page"' : ''; };
  const cur = p => page === p ? ' aria-current="page"' : '';
  const links = NAV.map(([t, q]) => `<a href="properties.html?${q}"${on(q)}>${t}</a>`).join('') + `<a href="corporate.html"${cur('corporate')}>Corporate land</a><a href="about.html"${cur('about')}>About</a><a href="contact.html"${cur('contact')}>Contact</a>`;
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="w"><a class="logo" href="index.html" aria-label="The Vilasta Realty, home"><img src="img/mark.png" alt=""><span><img src="img/word.png" alt="">Realty</span></a>
<nav class="main" aria-label="Main">${links}</nav><a class="btn hcall" href="tel:+${PHONE}">${icon('phone')}Call</a><a class="btn" href="sell.html">Sell property</a>
<details class="menu"><summary aria-label="Menu">${icon('menu')}</summary><nav aria-label="Menu">${links}${TYPES.map(t => `<a class="sub" href="properties.html?type=${encodeURIComponent(t[0])}">${t[1]}</a>`).join('')}<a href="sell.html">Sell or rent out your property</a></nav></details></div></header>`);
  const contact = `<section class="con" id="contact"><div class="w"><h2>Contact us for buy and sell consultation</h2>${PEOPLE.map(([n, p, t]) => `<div class="who"><b>${n}</b><a class="num" href="tel:+${p}">${t}</a><span class="pair"><a class="btn dk" href="tel:+${p}" aria-label="Call ${n}">${icon('phone')}Call</a><a class="btn ghost" href="https://wa.me/${p}?text=${encodeURIComponent('Hello, I have a question about a property.')}" target="_blank" rel="noopener" aria-label="WhatsApp ${n}">${icon('chat')}WhatsApp</a></span></div>`).join('')}
<div class="who"><b>Office</b><address>${ADDRESS}</address><a href="mailto:${EMAIL}">${EMAIL}</a><a class="btn ghost" href="${MAP}" target="_blank" rel="noopener"${MAP ? '' : ' hidden'}>${icon('pin')}Get directions</a></div></div></section>`;
  if (page !== 'list') document.body.insertAdjacentHTML('beforeend', contact); // The search page has its own short contact strip.
  document.body.insertAdjacentHTML('beforeend', `<footer><div class="w"><div class="fa"><b>The Vilasta Real Estate</b><span>Property in ${esc(CITIES.map(c => c[0]).join(', ').replace(/, ([^,]*)$/, ' and $1'))}</span>${SOCIAL ? `<span class="soc">${SOCIAL}</span>` : ''}</div><nav aria-label="Footer"><a href="properties.html?deal=Sale">Buy</a><a href="properties.html?deal=Rent">Rent</a><a href="properties.html?type=Commercial">Commercial</a><a href="sell.html">Sell property</a><a href="corporate.html">Corporate land</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="credits.html">Photo credits</a><a href="admin.html">Admin demo</a></nav><span class="smp">Design sample. All properties, prices and pictures are examples.</span></div></footer>
<nav class="dock" aria-label="Quick links"><a href="index.html"${cur('home')}>${icon('home')}Home</a><a href="properties.html"${page === 'list' && !params.has('fav') ? ' aria-current="page"' : ''}>${icon('search')}Search</a><a class="add" href="sell.html"${cur('sell')}><i>${icon('plus')}</i>Sell/Rent</a><a href="properties.html?fav=1"${page === 'list' && params.has('fav') ? ' aria-current="page"' : ''}>${icon('heart')}Saved</a><button type="button" id="dmenu" aria-expanded="false">${icon('menu')}Menu</button></nav>`);
  const menu = document.querySelector('.menu');
  menu.ontoggle = () => $('dmenu').setAttribute('aria-expanded', menu.open);
  $('dmenu').onclick = () => { menu.open = !menu.open; if (menu.open) menu.querySelector('nav a').focus(); };
  document.addEventListener('click', e => { if (menu.open && (e.target.closest('.menu nav a') || !e.target.closest('.menu, #dmenu'))) menu.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('dmenu').focus(); } });
}

const options = (el, list) => el.insertAdjacentHTML('beforeend', list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join(''));
const typeOptions = el => { el.insertAdjacentHTML('beforeend', Object.entries(GROUPS).map(([g, all]) => `<optgroup label="${g === 'Land' ? 'Land and farmhouses' : g}"><option value="${g}">${all}</option>${TYPES.filter(t => t[3] === g).map(t => `<option value="${t[0]}">${t[1]}</option>`).join('')}</optgroup>`).join('')); };
const cityNames = () => [...new Set([...CITIES.map(c => c[0]), ...live().map(x => x.city)])].map(c => [c, c]);
const newest = (a, b) => b.added.localeCompare(a.added) || b.id - a.id;

// Property rows move on by one card every few seconds. They wait while touched, hovered, focused or off screen, and stop with the pause button.
let rows = 0;
function autoScroll(r, btn, title) {
  let on = !still, seen = false, hold = false, until = Date.now() + 1200 * rows++;
  const show = () => { btn.innerHTML = icon(on ? 'pause' : 'play'); btn.setAttribute('aria-label', (on ? 'Pause moving: ' : 'Start moving: ') + title); };
  const wait = ms => { until = Math.max(until, Date.now() + ms); };
  btn.onclick = () => { on = !on; until = 0; hold = false; show(); }; show();
  const box = r.parentElement;
  box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold = true; }); box.addEventListener('pointerleave', () => { hold = false; wait(1500); });
  for (const ev of ['touchstart', 'touchmove', 'wheel', 'click']) r.addEventListener(ev, () => wait(7000), { passive: true });
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }, { threshold: .5 }).observe(r);
  setInterval(() => {
    if (!on || !seen || hold || document.hidden || Date.now() < until || r.contains(document.activeElement)) return;
    if (r.scrollWidth <= r.clientWidth + 5) return;
    const step = r.children[1].offsetLeft - r.children[0].offsetLeft, end = r.scrollLeft + r.clientWidth > r.scrollWidth - 8;
    r.scrollTo({ left: end ? 0 : r.scrollLeft + step, behavior: 'smooth' }); until = Date.now() + 3200;
  }, 400);
}

function slider(sec, title) {
  const r = sec.querySelector('.rail'), [a, b, c] = sec.querySelectorAll('.arr button');
  const sync = () => { a.disabled = r.scrollLeft < 5; b.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 5; };
  a.onclick = () => r.scrollBy({ left: -r.clientWidth * .9, behavior: 'smooth' }); b.onclick = () => r.scrollBy({ left: r.clientWidth * .9, behavior: 'smooth' });
  r.onscroll = sync; new ResizeObserver(sync).observe(r); sync();
  autoScroll(r, c, title);
}

// Front pictures slide on by themselves. Swipe, the dots or the pause button also control them; using the search box holds them still.
function heroSlides() {
  const r = $('slides'), pics = slidesOn(), n = pics.length, every = site.seconds * 1000 + 500, bar = $('spots'); let on = !still, hold = false, seen = true, until = Date.now() + every;
  r.innerHTML ||= pics.map(slidePic).join('');
  const copy = r.children[0].cloneNode(true); copy.setAttribute('aria-hidden', 'true'); copy.querySelector('img').alt = ''; r.append(copy);
  bar.innerHTML = '<small>Artist\'s impression</small>' + (n < 2 ? '' : [...Array(n)].map((_, i) => `<button type="button" aria-label="Picture ${i + 1} of ${n}"></button>`).join('') + '<button type="button" class="auto"></button>');
  if (n < 2) { bar.hidden = !pics[0].art; copy.remove(); return; }
  const dots = [...bar.querySelectorAll('button:not(.auto)')], p = bar.querySelector('.auto'), at = () => Math.round(r.scrollLeft / r.clientWidth);
  const go = (i, how = still ? 'instant' : 'smooth') => r.scrollTo({ left: i * r.clientWidth, behavior: how });
  const mark = () => { dots.forEach((d, i) => d.setAttribute('aria-current', i === at() % n)); bar.firstChild.hidden = !pics[at() % n].art; };
  const show = () => { p.innerHTML = icon(on ? 'pause' : 'play'); p.setAttribute('aria-label', on ? 'Pause pictures' : 'Play pictures'); };
  dots.forEach((d, i) => d.onclick = () => { go(i); until = Date.now() + 12000; }); p.onclick = () => { on = !on; until = 0; show(); };
  let end; r.onscroll = () => { mark(); clearTimeout(end); end = setTimeout(() => { if (r.scrollLeft >= n * r.clientWidth - 2) go(0, 'instant'); }, 120); };
  for (const ev of ['touchstart', 'touchmove', 'wheel']) r.addEventListener(ev, () => { until = Date.now() + 9000; }, { passive: true });
  $('finder').addEventListener('focusin', () => { hold = true; }); $('finder').addEventListener('focusout', () => { hold = false; until = Date.now() + 5000; });
  let w = r.clientWidth, cur = 0; new ResizeObserver(() => { if (r.clientWidth !== w) { w = r.clientWidth; go(cur, 'instant'); } }).observe(r); setInterval(() => { if (r.clientWidth === w) cur = at() % n; }, 500);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }, { threshold: .3 }).observe(r);
  addEventListener('load', () => r.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }));
  mark(); show();
  setInterval(() => { if (!on || hold || !seen || document.hidden || Date.now() < until) return; const i = at() + 1, im = r.children[i]?.querySelector('img'); if (!im?.complete) return; go(i); until = Date.now() + every; }, 300);
}

function home() {
  heroSlides();
  options($('city'), cityNames()); typeOptions($('type'));
  let deal = 'Sale';
  const upTo = n => 'Up to ' + (n >= CR ? `₹${n / CR} crore` : n >= L ? `₹${n / L} lakh` : inr(n));
  const budget = () => { $('max').innerHTML = '<option value="">Budget</option>'; options($('max'), PRICES[deal].map(n => [n, upTo(n)])); };
  budget();
  document.querySelectorAll('[data-deal]').forEach(b => b.onclick = () => {
    deal = b.dataset.deal; budget();
    document.querySelectorAll('[data-deal]').forEach(o => o.setAttribute('aria-pressed', o === b));
  });
  $('finder').onsubmit = e => {
    e.preventDefault();
    const q = new URLSearchParams({ deal });
    for (const k of ['city', 'type', 'max', 'q']) if ($(k).value.trim()) q.set(k, $(k).value.trim());
    location.href = 'properties.html?' + q;
  };
  $('quick').innerHTML = [['Buy', 'properties.html?deal=Sale', 'home'], ['Rent', 'properties.html?deal=Rent', 'key'], ['Land', 'properties.html?type=Land', 'crop'], ['Commercial', 'properties.html?type=Commercial', 'office'], ['Corporate', 'corporate.html', 'plot']].map(([t, h, i]) => `<li><a href="${h}"><i>${icon(i)}</i>${t}</a></li>`).join('');
  $('go').innerHTML = icon('search');
  $('cities').innerHTML = CITIES.map(([c, i]) => { const n = live().filter(x => x.city === c); return `<a href="properties.html?city=${encodeURIComponent(c)}"><img src="${src(i)}" alt="" loading="lazy"><b>${esc(c)}</b><span>${count(n)}</span></a>`; }).join('');
  const arrows = title => `<div class="arr"><button type="button" aria-label="Previous: ${title}">${icon('left')}</button><button type="button" aria-label="Next: ${title}">${icon('right')}</button><button type="button" class="auto"></button></div>`;
  const PICS = { Farmhouse: 'farm', 'Agricultural land': 'agri' };
  $('types').innerHTML = `<div class="top"><div><h2>Browse by type</h2></div>${arrows('Browse by type')}</div><ul class="rail">${TYPES.map(([v, t]) => { const n = live().filter(x => x.type === v); return `<li><a href="properties.html?type=${encodeURIComponent(v)}"><img src="${src(PICS[v] || v.toLowerCase(), 420)}" alt="" loading="lazy"><b>${t}</b><span>${count(n, '', '')}</span></a></li>`; }).join('')}</ul>`;
  slider($('types'), 'Browse by type');
  const rail = (id, title, sub, href, list) => {
    if (!list.length || !$(id)) { $(id)?.remove(); return; }
    const own = site.titles[id] || {}; title = esc(own.title || title); sub = esc(own.sub || sub);
    $(id).innerHTML = `<div class="top"><div><h2>${title}</h2><p>${sub}</p></div><a href="${href}">See all</a>${arrows(title)}</div><div class="rail">${list.map(card).join('')}</div>`;
    slider($(id), title);
  };
  site.off.forEach(i => $(i)?.remove());
  const all = live().sort(newest);
  rail('featured', 'Featured properties', 'Chosen by our team', 'properties.html?sort=featured', all.filter(x => x.featured).sort((a, b) => (groupOf(b.type) === 'Homes') - (groupOf(a.type) === 'Homes')));
  rail('fresh', 'Newly added', 'The latest homes, land and commercial property', 'properties.html?sort=new', all.filter(x => !x.featured).slice(0, 6));
  rail('land', 'Land and farmhouses', 'Agricultural land, farmhouses and plots', 'properties.html?type=Land', all.filter(x => groupOf(x.type) === 'Land'));
  rail('rent', 'Properties for rent', 'Homes, shops, offices and warehouses', 'properties.html?deal=Rent', all.filter(x => x.deal === 'Rent'));
  rail('commercial', 'Commercial property', 'Shops, offices, warehouses and hotels', 'properties.html?type=Commercial', all.filter(x => groupOf(x.type) === 'Commercial'));
  if ($('homemap')) showMap($('homemap'), all);
  $('enquire').querySelector('.p').insertAdjacentHTML('beforeend', enquiry('Buy a property'));
}

function list() {
  options($('city'), cityNames()); typeOptions($('type'));
  options($('amenity'), [...new Set(live().flatMap(x => x.amenities || []))].sort().map(a => [a, a]));
  const ids = ['q', 'city', 'deal', 'type', 'bhk', 'min', 'max', 'bath', 'furnishing', 'construction', 'facing', 'parking', 'amenity'];
  const more = ids.slice(4);
  const panel = on => { $('panel').hidden = !on; $('more').setAttribute('aria-expanded', on); };
  $('more').onclick = () => panel($('panel').hidden);
  $('help').innerHTML = `<span>Need help?</span>${PEOPLE.map(([n, p, t]) => `<a href="tel:+${p}">${icon('phone')}<span>${n.split(' ')[0]}</span> ${t.slice(4)}</a>`).join('')}<a class="wa" href="${wa('Hello, I am looking for a property.')}" target="_blank" rel="noopener">${icon('chat')}<span>WhatsApp</span></a>`;
  const short = n => n >= CR ? `₹${n / CR} crore` : n >= L ? `₹${n / L} lakh` : inr(n);
  const budgets = () => { const d = $('deal').value; for (const [i, t] of [['min', 'No minimum'], ['max', 'No maximum']]) { $(i).innerHTML = `<option value="">${d ? t : 'Any'}</option>`; if (d) options($(i), PRICES[d].map(n => [n, short(n)])); $(i).disabled = !d; } $('hint').hidden = !!d; };
  const draw = () => {
    const v = Object.fromEntries(ids.map(i => [i, $(i).value.trim()])), words = v.q.toLowerCase().split(/\s+/).filter(Boolean);
    const same = k => !v[k] || x_[k] === v[k]; let x_;
    const found = live().filter(x => { x_ = x; return ['city', 'deal', 'furnishing', 'construction', 'facing', 'parking'].every(same)
      && (!v.type || x.type === v.type || groupOf(x.type) === v.type) && (!v.bhk || (v.bhk === '5' ? x.bhk >= 5 : x.bhk === +v.bhk)) && (!v.bath || x.bath >= +v.bath)
      && (!v.min || x.price >= +v.min) && (!v.max || x.price <= +v.max) && (!v.amenity || (x.amenities || []).includes(v.amenity)) && (!$('fav').checked || saved.includes(x.id))
      && words.every(w => [ref(x), x.name, x.type, x.area, x.city, x.size, x.bhk ? x.bhk + ' bhk' : '', ...(x.amenities || [])].join(' ').toLowerCase().includes(w)); });
    const by = { new: newest, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, large: (a, b) => (b.sqft || 0) - (a.sqft || 0), featured: (a, b) => !!b.featured - !!a.featured || newest(a, b) };
    found.sort(by[$('sort').value]);
    $('count').textContent = count(found, '', '');
    const n = more.filter(i => v[i]).length; $('more').innerHTML = `${icon('filter')}Filters${n ? ` (${n})` : ''}`;
    $('grid').innerHTML = found.map(card).join('') || '<div class="none"><h2>No match for this search yet</h2><p>Clear the filters, or call us and tell us what you need. Tap the heart on a property to save it.</p><button type="button" class="btn dk" data-clear>Clear filters</button></div>';
    const q = new URLSearchParams(ids.filter(i => v[i]).map(i => [i, v[i]])); q.set('sort', $('sort').value);
    if (asMap) q.set('view', 'map'); if ($('fav').checked) q.set('fav', 1); $('grid').hidden = asMap; $('listmap').hidden = !asMap; if (asMap) showMap($('listmap'), found);
    try { history.replaceState(null, '', '?' + q); } catch { /* not allowed in some previews */ }
  };
  let asMap = params.get('view') === 'map';
  const mode = () => document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.view === 'map') === asMap));
  document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { asMap = b.dataset.view === 'map'; mode(); draw(); }); mode();
  const clear = () => { ids.forEach(i => $(i).value = ''); $('fav').checked = false; budgets(); draw(); };
  ids.forEach(i => { if (i === 'min') budgets(); if (params.get(i)) $(i).value = params.get(i); if ($(i).selectedIndex === -1) $(i).value = ''; });
  if (params.get('sort')) $('sort').value = params.get('sort'); if ($('sort').selectedIndex === -1) $('sort').value = 'featured';
  const savedOnly = params.has('fav'); if (savedOnly) { $('fav').checked = true; document.body.classList.add('fav'); $('filters').hidden = true; $('title').textContent = 'Saved properties'; $('fav').addEventListener('change', () => { $('filters').hidden = false; $('title').textContent = 'Search properties'; }, { once: true }); }
  const type = TYPES.find(t => t[0] === $('type').value), where = $('city').value;
  if (type || where) { $('title').textContent = `${type ? type[1] : 'Properties'}${where ? ' in ' + where : ''}`; document.title = `${$('title').textContent} | The Vilasta Real Estate`; }
  $('deal').onchange = () => { budgets(); draw(); };
  [...ids.filter(i => i !== 'q' && i !== 'deal'), 'sort', 'fav'].forEach(i => $(i).onchange = draw);
  $('q').oninput = draw; $('filters').onsubmit = e => { e.preventDefault(); panel(false); draw(); };
  document.addEventListener('click', e => { if (e.target.closest('[data-clear]')) clear(); });
  document.addEventListener('saved', () => $('fav').checked && draw());
  draw();
}

const SPEC = [['type', 'Type'], ['bhk', 'Bedrooms', v => v + ' BHK'], ['bath', 'Bathrooms'], ['balcony', 'Balconies'], ['size', 'Size'], ['floor', 'Floor'], ['furnishing', 'Furnishing'], ['construction', 'Construction'], ['facing', 'Facing'], ['parking', 'Parking'], ['road', 'Road'], ['water', 'Water'], ['power', 'Electricity'], ['landUse', 'Land use']];
const nearby = x => [['school', 'School', 1.2], ['hospital', 'Hospital', 2.4], ['shop', 'Market', .8], ['train', 'Railway station', 5.1]].map(([i, t, k], n) => [i, t, (k + ((x.id * (n + 3)) % 9) / 10).toFixed(1)]);
function property() {
  const x = store.list.find(p => p.id === +params.get('id') && p.status !== 'Hidden'), main = document.querySelector('main');
  if (!x) { main.innerHTML = '<div class="w res"><div class="none"><h1>Property not found</h1><p>It may have been removed.</p><a class="btn dk" href="properties.html">See all properties</a></div></div>'; return; }
  document.title = `${x.name}, ${x.city} | The Vilasta Real Estate`;
  const sale = x.deal === 'Sale', emiFits = sale && x.type !== 'Agricultural land', imgs = x.imgs?.length ? x.imgs : ['plot'], n = esc(x.name);
  const near = live().filter(p => p.id !== x.id && p.deal === x.deal).sort((a, b) => (groupOf(b.type) === groupOf(x.type)) - (groupOf(a.type) === groupOf(x.type)) || (b.city === x.city) - (a.city === x.city)).slice(0, 4);
  main.innerHTML = `<div class="w"><p class="crumb"><a href="index.html">Home</a> / <a href="properties.html?deal=${sale ? 'Sale' : 'Rent'}">For ${sale ? 'sale' : 'rent'}</a> / ${n}</p>
<div class="prop"><div><div class="shot"><button type="button" class="open" id="big" aria-label="Open the picture full screen"><img src="${src(imgs[0], 1400)}" alt="${n}"></button>${tags(x)}</div>
${imgs.length > 1 ? `<div class="thumbs">${imgs.map((i, k) => `<button type="button" data-pic="${k}" aria-label="Picture ${k + 1} of ${imgs.length}"${k ? '' : ' aria-current="true"'}><img src="${src(i)}" alt=""></button>`).join('')}</div>` : ''}
<p class="mut" id="by" style="font-size:14px;margin-top:8px"></p>
<div class="info"><div class="ttl"><div><p class="ref">${ref(x)}</p><h1>${n}</h1><p class="mut" style="margin-top:8px">${esc(x.area)}, ${esc(x.city)}</p></div><span class="pair">${heart(x)}${shareBtn(x)}</span></div><p class="price">${price(x)}</p>
<dl class="spec">${SPEC.filter(([k]) => x[k]).map(([k, t, f]) => `<div><dt>${t}</dt><dd>${esc(f ? f(x[k]) : x[k])}</dd></div>`).join('')}</dl>
<section><h2>About this property</h2><p style="margin-top:10px;max-width:65ch">${esc(x.desc)}</p></section>
${x.amenities?.length ? `<section><h2>Features</h2><ul class="am">${x.amenities.map(a => `<li>${esc(a)}</li>`).join('')}</ul></section>` : ''}
<section><h2>Location</h2><p style="margin:10px 0 14px">${esc(x.area)}, ${esc(x.city)}. The circle shows the area only. We share the exact address when you plan a visit.</p>${place(x) ? `<div class="map" id="propmap" role="region" aria-label="Map of the area"></div>` : ''}${x.sample ? `<h3 class="nh">Nearby, sample distances</h3><ul class="near">${nearby(x).map(([i, t, k]) => `<li>${icon(i)}<span>${t}</span><b>${k} km</b></li>`).join('')}</ul>` : ''}<a class="btn dk" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.area + ', ' + x.city)}">See the area on Google Maps</a></section>
${emiFits ? `<section class="emi"><h2>Estimated EMI</h2><output id="eo" for="e1 e2 e3"></output><div class="three"><label>Down payment %<input id="e1" type="number" min="0" max="90" value="20"></label><label>Interest %<input id="e2" type="number" min="1" max="20" step="0.1" value="8.5"></label><label>Years<input id="e3" type="number" min="1" max="30" value="20"></label></div><p class="mut">Change the numbers to match your bank's offer.</p></section>` : ''}</div></div>
<aside class="side" id="enquire"><div class="p"><h2>Ask about this property</h2>${enquiry('Visit this property', '', x)}</div></aside></div>
<section style="padding-bottom:64px"><div class="top"><div><h2>Similar properties</h2></div></div><div class="grid">${near.map(card).join('')}</div></section></div>
<dialog class="view" aria-label="Pictures of ${n}"><img alt="${n}"><p></p><button type="button" data-go="-1" aria-label="Previous picture">${icon('left')}</button><button type="button" data-go="1" aria-label="Next picture">${icon('right')}</button><button type="button" data-go="0" aria-label="Close">${icon('close')}</button></dialog>`;
  if ($('propmap')) showMap($('propmap'), [x], true);
  let at = 0; const dlg = main.querySelector('dialog');
  const show = k => {
    at = (k + imgs.length) % imgs.length;
    $('big').firstChild.src = dlg.querySelector('img').src = src(imgs[at], 1400); const by = PHOTOS[imgs[at]]; $('by').textContent = by ? `Sample photo by ${by[1]} on Unsplash` : x.sample ? 'Sample picture' : ''; dlg.querySelector('p').textContent = `${at + 1} of ${imgs.length}`;
    main.querySelectorAll('[data-pic]').forEach((b, i) => i === at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  };
  show(0); dlg.classList.toggle('one', imgs.length < 2);
  main.addEventListener('click', e => {
    const p = e.target.closest('[data-pic]'), g = e.target.closest('[data-go]');
    if (p) show(+p.dataset.pic); else if (e.target.closest('#big')) dlg.showModal(); else if (g) +g.dataset.go ? show(at + +g.dataset.go) : dlg.close(); else if (e.target === dlg) dlg.close();
  });
  dlg.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
  if (!emiFits) return;
  const emi = () => {
    const down = +$('e1').value, rate = +$('e2').value, years = +$('e3').value, ok = down >= 0 && down <= 90 && rate > 0 && rate <= 20 && years >= 1 && years <= 30;
    const r = rate / 1200, k = (1 + r) ** (years * 12);
    $('eo').textContent = ok ? inr(x.price * (1 - down / 100) * r * k / (k - 1)) + ' a month' : 'Check the numbers';
  };
  ['e1', 'e2', 'e3'].forEach(i => $(i).oninput = emi); emi();
}

document.addEventListener('click', async e => {
  const s = e.target.closest('[data-share]'), b = e.target.closest('[data-save]'), w = e.target.closest('[data-wa]');
  if (b) {
    const id = +b.dataset.save; saved = saved.includes(id) ? saved.filter(i => i !== id) : [...saved, id];
    try { localStorage.setItem('vilasta-saved', JSON.stringify(saved)); } catch { /* storage unavailable */ }
    document.querySelectorAll(`[data-save="${id}"]`).forEach(o => o.setAttribute('aria-pressed', saved.includes(id)));
    document.dispatchEvent(new Event('saved'));
  } else if (s) {
    const x = store.list.find(p => p.id === +s.dataset.share), url = pageUrl(x);
    try { if (navigator.share) await navigator.share({ title: x.name, url }); else { await navigator.clipboard.writeText(url); toast('Link copied'); } } catch (err) { if (err.name !== 'AbortError') toast(url); }
  } else if (w) {
    cbDone();
    const f = w.closest('form').elements, x = store.list.find(p => p.id === +w.closest('form').dataset.prop);
    window.open(wa(['Hello, ' + (f.name.value.trim() ? 'I am ' + f.name.value.trim() + '.' : ''), 'I want to: ' + f.want.value, x && `Property: ${x.name}, ${ref(x)}, ${pageUrl(x)}`, f.visit?.value && 'Visit date: ' + f.visit.value, details(w.closest('form'))].filter(Boolean).join('\n')), '_blank', 'noopener');
  }
});
function toast(t) { const p = document.createElement('p'); p.className = 'toast'; p.setAttribute('role', 'status'); p.textContent = t; document.body.append(p); setTimeout(() => p.remove(), 4000); }
document.addEventListener('submit', e => {
  const f = e.target; if (!f.matches('.enq')) return; e.preventDefault();
  const v = Object.fromEntries(new FormData(f)), out = f.querySelector('[role=status]'); if (v.website) return;
  const bad = !v.name.trim() ? ['name', 'Please add your name.'] : v.phone.replace(/\D/g, '').length < 10 ? ['phone', 'Please add a 10-digit mobile number.'] : v.email && !/^\S+@\S+\.\S+$/.test(v.email) ? ['email', 'Please check the email address.'] : !v.consent ? ['consent', 'Please tick the box so we may contact you.'] : null;
  if (bad) { out.textContent = bad[1]; f.elements[bad[0]].focus(); return; }
  store.enquiries.unshift({ id: Date.now(), date: new Date().toISOString(), name: v.name.trim(), phone: v.phone.trim(), email: v.email || '', want: v.want, msg: details(f), visit: v.visit || '', time: v.time || '', prop: +f.dataset.prop || 0, from: { home: 'Home page', list: 'Search page', property: 'Property page', sell: 'Sell page', corporate: 'Corporate land page', contact: 'Contact page' }[document.body.dataset.page] || 'Website', status: 'New', note: '', follow: '' });
  const kept = persist(); cbDone(); f.reset();
  out.innerHTML = kept ? 'Demo: saved in this browser only, nothing was sent. See it in the <a href="admin.html#enquiries">admin demo</a>.' : 'Demo: your browser blocked saving, and nothing was sent.';
});

// ---- Map: Leaflet with OpenStreetMap, loaded only when a map is about to be seen ----
let leaflet;
const loadLeaflet = () => leaflet ||= new Promise((ok, no) => {
  document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="">');
  const s = document.createElement('script'); s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; s.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='; s.crossOrigin = '';
  s.onload = () => ok(window.L); s.onerror = no; document.head.append(s);
});
const tag = x => x.deal === 'Rent' && x.price < L ? `₹${+(x.price / 1000).toFixed(1)}k` : x.price >= CR ? `₹${+(x.price / CR).toFixed(2)} Cr` : `₹${+(x.price / L).toFixed(1)} L`;
function showMap(el, list, one) {
  el.list = list;
  const paint = async () => {
    let M; try { M = await loadLeaflet(); } catch { el.innerHTML = '<p class="nomap">The map could not load. Please check your connection.</p>'; return; }
    if (!el.map) {
      el.map = M.map(el, { scrollWheelZoom: false }).setView([25.9, 74.9], 7);
      M.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(el.map);
      el.pins = M.layerGroup().addTo(el.map);
    }
    el.pins.clearLayers(); const at = el.list.map(x => [x, place(x)]).filter(p => p[1]);
    if (one) { M.circle(at[0][1], { radius: 900, color: '#12636b', weight: 2, fillOpacity: .18 }).addTo(el.pins); el.map.setView(at[0][1], 13); return; }
    // Zoomed out: one pin per city. Zoomed in: one pin per property.
    const pins = () => {
      el.pins.clearLayers();
      if (el.map.getZoom() < 11) {
        for (const c of new Set(at.map(([x]) => x.city))) {
          const here = at.filter(([x]) => x.city === c), box = M.latLngBounds(here.map(p => p[1]));
          M.marker(box.getCenter(), { title: c, alt: `${c}, ${count(here)}. Zoom in.`, icon: M.divIcon({ className: 'pin', html: `<span>${esc(c)}, ${here.length}</span>`, iconSize: null }) }).addTo(el.pins).on('click', () => el.map.flyToBounds(box, { padding: [60, 60], maxZoom: 13, animate: !still }));
        }
        return;
      }
      for (const [x, p] of at) M.marker(p, { title: x.name, alt: `${x.name}, ${price(x)}`, icon: M.divIcon({ className: 'pin', html: `<span>${tag(x)}</span>`, iconSize: null }) }).addTo(el.pins)
        .bindPopup(`<a class="pop" href="property.html?id=${x.id}"><img src="${cover(x)}" alt=""><b>${esc(x.name)}</b><span>${esc(x.area)}, ${esc(x.city)}</span><strong>${price(x)}</strong></a>`, { minWidth: 210 });
    };
    if (el.onzoom) el.map.off('zoomend', el.onzoom);
    let was; el.onzoom = () => { const near = el.map.getZoom() >= 11; if (near !== was) { was = near; pins(); } }; el.map.on('zoomend', el.onzoom);
    el.map.invalidateSize(); if (at.length) el.map.fitBounds(M.latLngBounds(at.map(p => p[1])), { padding: [50, 50], maxZoom: 13, animate: false }); was = undefined; el.onzoom();
  };
  if (el.map) { paint(); return; }
  if (el.watch) return;
  el.watch = new IntersectionObserver(e => { if (e.some(i => i.isIntersecting)) { el.watch.disconnect(); paint(); } }, { rootMargin: '300px' }); el.watch.observe(el);
}

// ---- Gentle motion: sections rise into place once, as they are reached ----
function motion() {
  if (still) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.main > section, .info > section, .res > .grid, .con .w > *, .text > *').forEach(el => { if (el.getBoundingClientRect().top > innerHeight * .9) { el.classList.add('rv'); io.observe(el); } });
}

frame();
// Texts changed in the admin panel replace the ones written in the page.
document.querySelectorAll('[data-t]').forEach(e => { const v = site.text[e.dataset.t]; if (v) e.textContent = v; });
const credits = () => { $('credits').innerHTML = [...new Map(Object.values(PHOTOS).map(p => [p[2], p])).values()].map(p => `<li><a href="https://unsplash.com/@${p[2]}" target="_blank" rel="noopener">${esc(p[1])}</a></li>`).join(''); };
// The header slides away while scrolling down and comes back on scrolling up.
{ const h = document.querySelector('header'); let last = scrollY;
  addEventListener('scroll', () => { const y = Math.max(0, scrollY); if (Math.abs(y - last) < 8) return; h.classList.toggle('away', y > last && y > 160 && !h.querySelector('details[open]') && !h.querySelector(':focus-visible')); last = y; }, { passive: true });
  h.addEventListener('focusin', () => h.classList.remove('away')); }

// ---- Call-back pop-up: comes back until the visitor sends their details, on browsing pages only ----
// Timings are set in the admin panel. At the start: first after 20 seconds; if closed, again after 2 minutes, then after 5 more, then not for 12 hours.
// It never opens while someone types, scrolls or looks at photos, or in the first 8 seconds on a page.
// Any form or WhatsApp message sent stops it for good. Add ?popup=1 to an address to see it at once.
const CB = 'vilasta-callback-2', cbRead = () => { try { return JSON.parse(localStorage.getItem(CB)) || {}; } catch { return null; } };
const cbSave = o => { try { localStorage.setItem(CB, JSON.stringify(o)); } catch { /* storage unavailable */ } };
const cbDone = () => cbSave({ done: 1 });
function callback() {
  const P = site.pop; if (!P.on || !['home', 'list', 'property', 'about'].includes(document.body.dataset.page)) return;
  let test = params.has('popup'), start = Date.now(), calm = Date.now() + 8000;
  try { start = +sessionStorage.getItem(CB) || start; sessionStorage.setItem(CB, start); } catch { /* storage unavailable */ }
  const wait = ms => () => { calm = Math.max(calm, Date.now() + ms); };
  addEventListener('scroll', wait(1500), { passive: true }); document.addEventListener('input', wait(8000)); document.addEventListener('visibilitychange', wait(8000));
  const tick = () => {
    const s = cbRead(), now = Date.now();
    if (!test && (!s || s.done || now < start + P.first * 1000 || now < (s.next || 0) || now < calm)) return;
    if (document.hidden || document.querySelector('dialog[open], .menu[open]') || document.activeElement?.matches('input, select, textarea')) return;
    test = false; open(s?.n || 0);
  };
  const open = n => {
    document.body.insertAdjacentHTML('beforeend', `<dialog class="cb" aria-labelledby="cbt"><img src="img/villa-pc-s.webp" alt=""><button type="button" class="cbx" aria-label="Close">${icon('close')}</button>
<form novalidate><h2 id="cbt" tabindex="-1" autofocus>${esc(P.title)}</h2><p>${esc(P.text)}</p>
<fieldset><legend>I want to</legend>${[['Buy', 'Buy a property'], ['Rent', 'Rent a property'], ['Sell', 'Sell my property']].map(([t, v], i) => `<label><input type="radio" name="want" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
<label>City<select name="city"><option>Any city</option>${CITIES.map(c => `<option>${esc(c[0])}</option>`).join('')}<option>Other</option></select></label><label>Your name<input name="name" autocomplete="name" maxlength="60"></label>
<label class="full">Mobile number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="17" placeholder="10-digit number"></label>
<label class="tick full"><input name="consent" type="checkbox"><span>You may call or WhatsApp me about this. <a href="privacy.html">Privacy</a></span></label>
<button class="btn full">Request a call</button><p class="full cbs" role="status">WhatsApp opens with your details. Press send there.</p></form></dialog>`);
    const d = document.querySelector('dialog.cb'), f = d.querySelector('form'), out = d.querySelector('.cbs');
    const later = () => { if (!cbRead()?.done) cbSave(n >= P.times - 1 ? { n: 0, next: Date.now() + P.rest * 36e5 } : { n: n + 1, next: Date.now() + (n ? P.gap2 : P.gap) * 60000 }); };
    d.showModal(); later();
    d.querySelector('.cbx').onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => { later(); d.remove(); };
    f.onsubmit = e => {
      e.preventDefault(); const v = Object.fromEntries(new FormData(f)), n = v.phone.replace(/\D/g, '').replace(/^(0|91)(?=\d{10}$)/, '');
      const bad = !v.name.trim() ? ['name', 'Please add your name.'] : !/^[6-9]\d{9}$/.test(n) ? ['phone', 'Please check the mobile number. It should have 10 digits.'] : !v.consent ? ['consent', 'Please tick the box so we may contact you.'] : null;
      if (bad) { out.textContent = bad[1]; out.classList.add('bad'); f.elements[bad[0]].focus(); return; }
      store.enquiries.unshift({ id: Date.now(), date: new Date().toISOString(), name: v.name.trim(), phone: n, email: '', want: v.want, msg: `City: ${v.city}`, from: 'Pop-up', visit: '', time: '', prop: 0, status: 'New', note: '', follow: '' }); persist(); cbDone();
      const url = wa(`Hello, I am ${v.name.trim()}.\nPlease call me back on ${n}.\nI want to: ${v.want}\nCity: ${v.city}`);
      f.innerHTML = `<h2 id="cbt" tabindex="-1">Almost done</h2><p class="full">Press send in WhatsApp so that our team gets your number.</p><a class="btn full" href="${esc(url)}" target="_blank" rel="noopener">${icon('chat')}Open WhatsApp</a>`;
      f.querySelector('h2').focus(); window.open(url, '_blank', 'noopener');
    };
  };
  setInterval(tick, 1000);
}

({ home, list, property, credits, sell, corporate, contact })[document.body.dataset.page]?.();
motion();
callback();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
