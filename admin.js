// The Vilasta admin panel. For now this is a DEMO: no login, and changes live only in this browser.
// All saving goes through commit() below, so the backend can replace that one function later.
const root = $('admin');
const TABS = [['overview', 'Overview'], ['properties', 'Properties'], ['enquiries', 'Enquiries'], ['home', 'Home page'], ['popup', 'Pop-up'], ['contact', 'Contact and cities'], ['text', 'Page text'], ['backup', 'Backup']];
const PAGES = [['index', 'Home page'], ['about', 'About'], ['sell', 'Sell property'], ['corporate', 'Corporate land'], ['contact', 'Contact'], ['privacy', 'Privacy'], ['terms', 'Terms']];
const HEAD = ['index-1', 'index-2']; // The main heading and the line under it are edited on the Home page tab.
const hash = () => TABS.some(t => t[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
let tab = hash(), f = { q: '', status: '', type: '', from: '' }, draft = null, dirty = false, page = 'index', pics = [], editing = 0;

const day = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const today = () => new Date(Date.now() + 198e5).toISOString().slice(0, 10); // India date
const opts = (list, v) => list.map(o => { const [val, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(val)}"${val === v ? ' selected' : ''}>${esc(t)}</option>`; }).join('');
const say = (t, bad) => { const p = $('say'); p.textContent = t; p.className = bad ? 'bad' : ''; p.hidden = !t; clearTimeout(say.t); if (t && !bad) say.t = setTimeout(() => { p.hidden = true; }, 5000); };
const FULL = 'This browser is out of space, so nothing was saved. Use fewer or smaller photos.';
function commit(change, done) { // The one place where anything is saved.
  const before = structuredClone({ list: store.list, enquiries: store.enquiries, site: store.site });
  change(); if (persist()) { if (done) say(done); return true; }
  Object.assign(store, before); say(FULL, true); return false;
}
const due = x => x.follow && x.follow <= today() && !['Converted', 'Lost'].includes(x.status);
const digits = p => { const n = String(p).replace(/\D/g, '').replace(/^0(?=\d{10}$)/, ''); return n.length === 10 ? '91' + n : n; };

// ---------- Screens ----------
const VIEWS = {
  overview() {
    const P = store.list, E = store.enquiries, n = s => P.filter(x => x.status === s).length, d = E.filter(due);
    return `<div class="hd2"><h1>Overview</h1><button class="btn" data-edit="0">Add a property</button></div>
<dl class="stats">${[['New enquiries', E.filter(x => x.status === 'New').length], ['Follow-ups due', d.length], ['Live properties', n('Live')], ['Sold or rented', n('Sold') + n('Rented')], ['Hidden', n('Hidden')]].map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>
${d.length ? `<h2>Follow up today</h2>${leads(d)}` : ''}
<div class="hd2"><h2>Latest enquiries</h2><button class="btn ghost" data-tab="enquiries">See all</button></div>${leads(E.filter(x => !due(x)).slice(0, 3))}`;
  },
  properties() {
    const list = store.list.filter(x => (!f.status || x.status === f.status) && (!f.type || x.type === f.type) && [ref(x), x.name, x.city, x.area, x.type].join(' ').toLowerCase().includes(f.q.toLowerCase()));
    return `<div class="hd2"><h1>Properties</h1><button class="btn" data-edit="0">Add a property</button></div>
<div class="flt"><input data-f="q" type="search" value="${esc(f.q)}" aria-label="Find a property" placeholder="Name, city, area or ID"><select data-f="type" aria-label="Type"><option value="">All types</option>${opts(TYPES.map(t => t[0]), f.type)}</select><select data-f="status" aria-label="Status"><option value="">Any status</option>${opts(STATUSES, f.status)}</select></div>
<p class="mut">${list.length} of ${store.list.length} properties. Only Live ones appear in search.</p>
<div class="rows">${list.map(x => `<article class="pr"><img src="${cover(x)}" alt="" loading="lazy"><div class="t"><h3>${esc(x.name)}</h3><p class="mut">${ref(x)}, ${esc(x.type)}, ${esc(x.area)}, ${esc(x.city)}</p><b>${price(x)}</b></div>
<select data-status="${+x.id}" aria-label="Status of ${esc(x.name)}">${opts(STATUSES, x.status)}</select>
<label class="chk"><input type="checkbox" data-star="${+x.id}"${x.featured ? ' checked' : ''}><span>Featured</span></label>
<div class="do"><button class="btn dk" data-edit="${+x.id}">Edit</button><button class="btn ghost" data-copy="${+x.id}">Copy</button><a class="btn ghost" href="property.html?id=${+x.id}" target="_blank">View</a></div></article>`).join('') || '<p>No property matches. Clear the search or add a new property.</p>'}</div>`;
  },
  enquiries() {
    const E = store.enquiries, from = [...new Set(E.map(x => x.from).filter(Boolean))];
    const list = E.filter(x => (!f.status || (f.status === 'due' ? due(x) : x.status === f.status)) && (!f.from || x.from === f.from) && [x.name, x.phone, x.email, x.want, x.msg, x.note].join(' ').toLowerCase().includes(f.q.toLowerCase()));
    return `<div class="hd2"><h1>Enquiries</h1><div class="do"><button class="btn" data-lead-new>Add an enquiry</button><button class="btn ghost" data-csv>Download for Excel</button></div></div>
<div class="flt"><input data-f="q" type="search" value="${esc(f.q)}" aria-label="Find an enquiry" placeholder="Name, number or message"><select data-f="from" aria-label="Came from"><option value="">From anywhere</option>${opts(from, f.from)}</select><select data-f="status" aria-label="Status"><option value="">Any status</option><option value="due"${f.status === 'due' ? ' selected' : ''}>Follow-up due</option>${opts(LEAD, f.status)}</select></div>
<p class="mut">${list.length} of ${E.length} enquiries, newest first</p>${leads(list)}`;
  },
  home() {
    const s = draft, tx = k => esc(s.text[k] ?? texts.index?.find(t => t[0] === k)?.[1] ?? '');
    return `<h1>Home page</h1>
<section class="box"><h2>Heading</h2><div class="g2"><label>Main heading<input data-text="index-1" value="${tx('index-1')}" maxlength="80"></label><label>Line under the heading<input data-text="index-2" value="${tx('index-2')}" maxlength="160"></label></div></section>
<section class="box"><h2>Front pictures</h2><p class="mut">They slide in this order. Wide pictures work best, at least 1600 pixels across. A tall picture for phones is optional.</p>
<div class="rows">${s.slides.map((p, i) => `<article class="sl"><img src="${['night', 'villa'].includes(p.pc) ? `img/${p.pc}-pc-s.webp` : src(p.pc)}" alt=""><div class="g1"><label>What the picture shows, for blind visitors and Google<input data-slide="${i}" data-k="alt" value="${esc(p.alt)}" maxlength="160"></label>
<div class="do"><label class="chk"><input type="checkbox" data-slide="${i}" data-k="on"${p.on ? ' checked' : ''}><span>Show</span></label><label class="chk"><input type="checkbox" data-slide="${i}" data-k="art"${p.art ? ' checked' : ''}><span>Mark as artist's impression</span></label></div>
<div class="do"><button class="btn ghost" data-mv="slides" data-i="${i}" data-by="-1"${i ? '' : ' disabled'}>Move up</button><button class="btn ghost" data-mv="slides" data-i="${i}" data-by="1"${i < s.slides.length - 1 ? '' : ' disabled'}>Move down</button><label class="btn ghost file">${p.ph ? 'Change phone picture' : 'Add phone picture'}<input type="file" accept="image/*" data-phpic="${i}"></label>${s.slides.length > 1 ? `<button class="btn ghost red" data-rm="slides" data-i="${i}">Remove</button>` : ''}</div></div></article>`).join('')}</div>
<div class="do"><label class="btn dk file">Add a picture<input type="file" accept="image/*" id="slideup"></label><label class="inl">Seconds for each picture<input type="number" min="3" max="30" data-k="seconds" value="${+s.seconds}"></label></div></section>
<section class="box"><h2>Sections</h2><p class="mut">Untick a section to hide it. Rows with no property hide by themselves.</p><div class="secs">${SECTIONS.map(([id, t, sub]) => `<div><label class="chk"><input type="checkbox" data-sec="${id}"${s.off.includes(id) ? '' : ' checked'}><span>${t}</span></label>${sub ? `<input data-title="${id}" data-k="title" value="${esc(s.titles[id]?.title || t)}" aria-label="Heading of ${t}" maxlength="60"><input data-title="${id}" data-k="sub" value="${esc(s.titles[id]?.sub || sub)}" aria-label="Line under ${t}" maxlength="120">` : ''}</div>`).join('')}</div></section>${bar()}`;
  },
  popup() {
    const p = draft.pop, num = (k, t, min, max) => `<label>${t}<input type="number" data-pop="${k}" min="${min}" max="${max}" value="${+p[k]}"></label>`;
    return `<h1>Pop-up</h1><section class="box"><label class="chk"><input type="checkbox" data-pop="on"${p.on ? ' checked' : ''}><span>Ask visitors for their number</span></label>
<div class="g2"><label>Heading<input data-pop="title" value="${esc(p.title)}" maxlength="70"></label><label>Line under the heading<input data-pop="text" value="${esc(p.text)}" maxlength="140"></label></div></section>
<section class="box"><h2>Timing</h2><div class="g3">${num('first', 'First time, after seconds', 5, 300)}${num('gap', 'Second time, after minutes', 1, 60)}${num('gap2', 'Later times, after minutes', 1, 120)}${num('times', 'Times in one round', 1, 5)}${num('rest', 'Break after a round, hours', 1, 168)}</div>
<p class="mut" id="popsum">${popSum(p)}</p><p class="mut">It stops for good once a visitor sends any form. It never opens while they type, scroll or view photos.</p></section>
<p><a class="btn ghost" href="index.html?popup=1" target="_blank">See the saved pop-up</a></p>${bar()}`;
  },
  contact() {
    const s = draft;
    return `<h1>Contact and cities</h1><section class="box"><h2>People</h2><p class="mut">The first person gets all WhatsApp messages from the website.</p><div class="rows">${s.people.map((p, i) => `<div class="ln"><label>Name<input data-person="${i}" data-k="name" value="${esc(p.name)}" maxlength="60"></label><label>Mobile number<input data-person="${i}" data-k="phone" type="tel" value="${esc(/^\d{12}$/.test(p.phone) ? tel(p.phone) : p.phone)}" maxlength="18"></label>
<div class="do"><button class="btn ghost" data-mv="people" data-i="${i}" data-by="-1"${i ? '' : ' disabled'}>Move up</button>${s.people.length > 1 ? `<button class="btn ghost red" data-rm="people" data-i="${i}">Remove</button>` : ''}</div></div>`).join('')}</div><div><button class="btn dk" data-add="people">Add a person</button></div></section>
<section class="box"><h2>Office</h2><div class="g2">${[['email', 'Email', 'email'], ['address', 'Address', 'text'], ['map', 'Google Maps link', 'url'], ['instagram', 'Instagram link', 'url'], ['facebook', 'Facebook link', 'url'], ['youtube', 'YouTube link', 'url']].map(([k, t, ty]) => `<label>${t}<input data-k="${k}" type="${ty}" value="${esc(s[k])}"${ty === 'url' ? ' placeholder="https://"' : ''} maxlength="300"></label>`).join('')}</div></section>
<section class="box"><h2>Cities</h2><p class="mut">Renaming a city also updates its properties.</p><div class="rows">${s.cities.map((c, i) => `<div class="ln ct"><img src="${src(c.img)}" alt=""><label>City<input data-city="${i}" value="${esc(c.name)}" maxlength="40"></label><div class="do"><label class="btn ghost file">Change picture<input type="file" accept="image/*" data-citypic="${i}"></label><button class="btn ghost" data-mv="cities" data-i="${i}" data-by="-1"${i ? '' : ' disabled'}>Move up</button>${s.cities.length > 1 ? `<button class="btn ghost red" data-rm="cities" data-i="${i}">Remove</button>` : ''}</div></div>`).join('')}</div><div><button class="btn dk" data-add="cities">Add a city</button></div></section>${bar()}`;
  },
  text() {
    const list = (texts[page] || []).filter(t => !HEAD.includes(t[0]));
    return `<div class="hd2"><h1>Page text</h1><label>Page<select id="page">${opts(PAGES, page)}</select></label></div><p class="mut">Empty a box to bring back the original words.${page === 'index' ? ' The main heading is on the Home page tab.' : ''}</p>
<section class="box">${list.map(([k, t, kind]) => `<label>${kind}${t.length > 70 ? `<textarea data-text="${k}" rows="${Math.min(6, Math.ceil(t.length / 80) + 1)}" maxlength="1500">${esc(draft.text[k] ?? t)}</textarea>` : `<input data-text="${k}" value="${esc(draft.text[k] ?? t)}" maxlength="300">`}</label>`).join('') || '<p>The page could not be read. Check your connection and open this tab again.</p>'}</section><p><a class="btn ghost" href="${page}.html" target="_blank">See the saved page</a></p>${bar()}`;
  },
  backup() {
    const kb = Math.round(JSON.stringify(store).length / 1024);
    return `<h1>Backup</h1><section class="box"><h2>Download everything</h2><p>One file with all properties, photos, enquiries and settings. It holds visitors' phone numbers, so keep it private.</p><div><button class="btn dk" data-backup>Download backup</button></div></section>
<section class="box"><h2>Bring back a backup</h2><p>This replaces everything now in the panel.</p><div><label class="btn ghost file">Choose a backup file<input type="file" accept=".json,application/json" id="restore"></label></div></section>
<section class="box"><h2>Reset the demo</h2><p>Removes your changes and brings back the 15 samples. This demo uses ${kb} KB of about 5,000 KB in this browser.</p><div><button class="btn ghost red" data-reset data-ask="Press again to erase your changes">Reset the demo</button></div></section>`;
  },
};
const bar = () => '<div class="savebar"><button class="btn" data-save>Save changes</button><button class="btn ghost" data-undo>Undo</button><span id="un" role="status"></span></div>';
const popSum = p => p.on ? `A visitor sees it after ${p.first} seconds${p.times > 1 ? `, again ${p.gap} min after closing it` : ''}${p.times > 2 ? `, then every ${p.gap2} min` : ''}, up to ${p.times} time${p.times > 1 ? 's' : ''}. Then it waits ${p.rest} hours.` : 'The pop-up is off.';

function leads(list) {
  return `<div class="rows">${list.map(x => {
    const p = store.list.find(y => y.id === x.prop), n = digits(x.phone), id = +x.id;
    return `<article class="ld${due(x) ? ' due' : ''}"><div class="who1"><h3>${esc(x.name)}</h3><a class="num" href="tel:+${n}">${esc(x.phone)}</a>${x.email ? `<a href="mailto:${esc(x.email)}">${esc(x.email)}</a>` : ''}<p class="mut">${day(x.date)}${x.from ? `, ${esc(x.from)}` : ''}</p>
${x.sample ? '<p class="mut">Made-up example</p>' : `<div class="do"><a class="btn dk" href="tel:+${n}">Call</a><a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/${n}?text=${encodeURIComponent(`Hello ${x.name}, this is The Vilasta Real Estate about your enquiry.`)}">WhatsApp</a></div>`}</div>
<div><b>${esc(x.want)}</b>${p ? `<p><a href="property.html?id=${+p.id}" target="_blank">${esc(p.name)}, ${ref(p)}</a></p>` : ''}${x.msg ? `<p class="msg">${esc(x.msg)}</p>` : ''}${x.visit ? `<p>Visit date: ${day(x.visit)}</p>` : ''}${x.time ? `<p>Best time to call: ${esc(x.time)}</p>` : ''}<label>Private note<textarea data-note="${id}" rows="2" maxlength="1000">${esc(x.note)}</textarea></label></div>
<div class="g1"><label>Status<select data-lead="${id}">${opts(LEAD, x.status)}</select></label><label>Follow up on<input type="date" data-follow="${id}" value="${esc(x.follow)}"></label><button class="btn ghost red" data-lead-del="${id}" data-ask="Press again to delete">Delete</button></div></article>`;
  }).join('') || '<p>Nothing here yet.</p>'}</div>`;
}

function draw() {
  root.innerHTML = `<aside class="nav"><a class="lg" href="index.html"><img src="img/mark.png" alt="" width="34"><span>The Vilasta<small>Admin demo</small></span></a><nav aria-label="Admin">${TABS.map(([k, t]) => { const n = k === 'enquiries' ? store.enquiries.filter(x => x.status === 'New').length : 0; return `<button data-tab="${k}"${k === tab ? ' aria-current="page"' : ''}>${t}${n ? `<b aria-label="${n} new">${n}</b>` : ''}</button>`; }).join('')}</nav><a class="site" href="index.html" target="_blank">View website</a></aside>
<main>${tab === 'overview' ? '<p class="demo1">Demo: your changes show on this website, but only in this browser. Login and saving for everyone come with the backend.</p>' : ''}<p id="say" role="status" hidden></p>${VIEWS[tab]()}</main>`;
  const cur = root.querySelector('.nav [aria-current]'), box = cur.parentElement; box.scrollLeft = cur.offsetLeft - box.clientWidth / 2 + cur.offsetWidth / 2;
  mark();
}
const mark = () => { if ($('un')) { $('un').textContent = dirty ? 'You have unsaved changes' : ''; root.querySelector('[data-save]').disabled = root.querySelector('[data-undo]').disabled = !dirty; } };
const touch = () => { dirty = true; mark(); };
const fresh = () => { draft = structuredClone(site); draft.cities.forEach(c => { c.was = c.name; }); dirty = false; };
const redraw = () => { const y = scrollY; draw(); scrollTo(0, y); };

// Original words of every page, read from the page itself.
const texts = {}, KIND = { H1: 'Page heading', H2: 'Heading', H3: 'Small heading', P: 'Text', LI: 'List line', B: 'Bold line', SPAN: 'Text' };
async function loadText(p) {
  if (texts[p]) return;
  try { const r = await fetch(p + '.html'); if (!r.ok) throw 0; const d = new DOMParser().parseFromString(await r.text(), 'text/html'); texts[p] = [...d.querySelectorAll('[data-t]')].map(e => [e.dataset.t, e.textContent.trim(), KIND[e.tagName] || 'Text']); } catch { /* shown on the screen */ }
}
async function go(t) {
  if (dirty && !confirm('You have unsaved changes. Leave without saving?')) return;
  tab = t; f = { q: '', status: '', type: '', from: '' }; fresh(); history.replaceState(null, '', '#' + t);
  if (t === 'home') await loadText('index'); if (t === 'text') await loadText(page);
  if (tab !== t) return; draw(); scrollTo(0, 0);
}

// ---------- Saving the settings tabs ----------
function saveSite() {
  const s = draft, bad = (t, sel) => { say(t, true); (sel && root.querySelector(sel))?.focus(); };
  for (const [i, p] of s.people.entries()) { p.name = p.name.trim(); p.phone = digits(p.phone); if (!p.name) return bad('Please add a name for each person.', `[data-person="${i}"][data-k=name]`); if (!/^91[6-9]\d{9}$/.test(p.phone)) return bad(`Please check the mobile number of ${p.name}. It should have 10 digits.`, `[data-person="${i}"][data-k=phone]`); }
  for (const [i, c] of s.cities.entries()) { c.name = c.name.trim(); if (!c.name) return bad('Please add a name for each city.', `[data-city="${i}"]`); if (s.cities.findIndex(o => o.name.toLowerCase() === c.name.toLowerCase()) !== i) return bad(`${c.name} is in the list twice.`, `[data-city="${i}"]`); }
  if (!/^\S+@\S+\.\S+$/.test(s.email)) return bad('Please check the email address.', '[data-k=email]');
  for (const k of ['map', 'instagram', 'facebook', 'youtube']) if ((s[k] = s[k].trim()) && !link(s[k])) return bad('Links must start with https://', `[data-k=${k}]`);
  if (!s.slides.some(p => p.on)) return bad('Please show at least one front picture.');
  const fit = (v, lo, hi, d) => Number.isFinite(+v) && v !== '' ? Math.min(hi, Math.max(lo, Math.round(+v))) : d, L_ = { first: [5, 300], gap: [1, 60], gap2: [1, 120], times: [1, 5], rest: [1, 168] };
  for (const k in L_) s.pop[k] = fit(s.pop[k], ...L_[k], SITE.pop[k]); s.pop.title = s.pop.title.trim() || SITE.pop.title; s.seconds = fit(s.seconds, 3, 30, 6);
  const next = structuredClone(s); next.cities.forEach(c => { delete c.was; });
  if (!commit(() => { store.site = next; for (const c of s.cities) if (c.was && c.was !== c.name) store.list.forEach(x => { if (x.city === c.was) x.city = c.name; }); })) return;
  Object.assign(site, structuredClone(next)); fresh(); redraw(); say('Saved. Open the website to see it.');
}

// ---------- Photos ----------
async function shrink(file, max, q = .74) {
  const b = await createImageBitmap(file), k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', q);
}
const one = async (e, max, put) => { const file = e.target.files[0]; if (!file) return; try { put(await shrink(file, max)); touch(); redraw(); } catch { say(`${file.name} is not a picture this browser can read.`, true); } };

// ---------- Property editor ----------
const AMEN = ['Lift', 'Parking', 'Power backup', 'Security', 'Garden', 'Pool', 'Gym', 'Terrace', 'Water supply', 'Borewell', 'Tube well', 'Road access', 'Corner site'];
const words = (n, deal) => +n > 0 ? price({ price: +n, deal }) : '';
function edit(id, copy) {
  const x = store.list.find(p => p.id === id) || { type: 'Flat', deal: 'Sale', status: 'Live', imgs: [], amenities: [], city: site.cities[0].name };
  editing = copy ? 0 : id; pics = [...(x.imgs || [])];
  const i = (k, t, a = '') => `<label>${t}<input name="${k}" value="${esc(x[k] || '')}" ${a}></label>`, s = (k, t, list) => `<label>${t}<select name="${k}">${opts(list.map(o => o === '' ? ['', 'Not given'] : o), x[k] || '')}</select></label>`;
  const have = new Set(x.amenities || []);
  $('dlg')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<dialog class="edit" id="dlg" aria-labelledby="et"><form id="ef" novalidate><h2 class="full" id="et">${editing ? 'Edit ' + ref(x) : copy ? 'Copy of ' + ref(x) : 'Add a property'}</h2>
<div class="full">${i('name', 'Title', 'maxlength="90" placeholder="3 BHK flat with balcony"')}</div>${s('type', 'Type', TYPES.map(t => t[0]))}${s('deal', 'Sale or rent', ['Sale', 'Rent'])}<label>Price in rupees<input name="price" type="number" min="1" value="${+x.price || ''}"><small id="pw">${words(x.price, x.deal)}</small></label>
${i('city', 'City', 'list="cl"')}${i('area', 'Area', 'list="al"')}${i('size', 'Size, with unit', 'placeholder="1,450 sq ft or 5 bigha"')}
<datalist id="cl">${opts(site.cities.map(c => c.name))}</datalist><datalist id="al">${opts([...new Set(store.list.map(p => p.area))])}</datalist>
<div class="full"><b>Photos</b><p class="mut">Up to 10. The first one is the main photo.</p><div class="pics" id="pics"></div><label class="btn dk file">Add photos<input type="file" id="up" accept="image/*" multiple></label></div>
<label class="full">Description<textarea name="desc" maxlength="1500" rows="4">${esc(x.desc || '')}</textarea></label>
<fieldset class="full"><legend>Features</legend><div class="chips">${AMEN.map(a => `<label><input type="checkbox" name="am" value="${a}"${have.has(a) ? ' checked' : ''}><span>${a}</span></label>`).join('')}</div></fieldset>
<div class="full">${`<label>Other features, separated by commas<input name="more" value="${esc([...have].filter(a => !AMEN.includes(a)).join(', '))}"></label>`}</div>
${s('status', 'Status', STATUSES)}<label class="chk"><input type="checkbox" name="featured"${x.featured && !copy ? ' checked' : ''}><span>Featured on the home page</span></label><label class="chk"><input type="checkbox" name="sample"${x.sample ? ' checked' : ''}><span>Mark as a sample</span></label>
<details class="full"${editing ? ' open' : ''}><summary>More details, all optional</summary><div class="g3">${i('bhk', 'Bedrooms', 'type="number" min="0" max="20"')}${i('bath', 'Bathrooms', 'type="number" min="0" max="20"')}${i('balcony', 'Balconies', 'type="number" min="0" max="20"')}${i('floor', 'Floor', 'placeholder="4 of 9"')}
${s('furnishing', 'Furnishing', ['', 'Furnished', 'Semi-furnished', 'Unfurnished'])}${s('construction', 'Construction', ['', 'Ready', 'Under construction'])}${s('facing', 'Facing', ['', 'North', 'South', 'East', 'West'])}${s('parking', 'Parking', ['', 'Yes', 'No'])}${s('power', 'Electricity', ['', 'Yes', 'No'])}${i('road', 'Road')}${i('water', 'Water')}${i('landUse', 'Land use')}
${i('pos', 'Map position, if known', 'placeholder="26.4499, 74.6399"')}</div></details>
<div class="full savebar"><button class="btn">Save property</button><button type="button" class="btn ghost" data-close>Cancel</button>${editing ? '<button type="button" class="btn ghost red" data-del data-ask="Press again to delete">Delete</button>' : ''}<span id="em" class="bad" role="status"></span></div></form></dialog>`);
  drawPics(); $('dlg').showModal();
  const form = $('ef'), e_ = form.elements, pw = () => { $('pw').textContent = words(e_.price.value, e_.deal.value); }; e_.price.oninput = e_.deal.onchange = pw;
  $('up').onchange = async e => {
    for (const file of [...e.target.files].slice(0, Math.max(0, 10 - pics.length))) try { pics.push(await shrink(file, 1000, .72)); } catch { $('em').textContent = `${file.name} is not a picture this browser can read.`; }
    e.target.value = ''; drawPics();
  };
  form.onsubmit = e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(form)), bad = (k, t) => { $('em').textContent = t; e_[k]?.focus(); };
    for (const [k, t] of [['name', 'a title'], ['city', 'a city'], ['area', 'an area'], ['size', 'a size']]) if (!v[k].trim()) return bad(k, `Please add ${t}.`);
    if (!(+v.price > 0)) return bad('price', 'Please add the price in rupees.');
    if (v.pos.trim() && !/^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$/.test(v.pos)) return bad('pos', 'Map position should be two numbers, like 26.4499, 74.6399.');
    if (!pics.length) return bad('', 'Please add at least one photo.');
    const old = store.list.find(p => p.id === editing), num = +(v.size.replace(/,/g, '').match(/[\d.]+/) || [0])[0];
    const unit = /bigha/i.test(v.size) ? 27225 : /acre/i.test(v.size) ? 43560 : /sq\s*yd|gaj/i.test(v.size) ? 9 : 1; // Bigha varies by area; used only for sorting.
    const am = [...new FormData(form).getAll('am'), ...v.more.split(',').map(a => a.trim()).filter(Boolean)]; delete v.am; delete v.more; for (const k in v) v[k] = v[k].trim();
    const next = { ...old, ...v, id: old ? old.id : Math.max(0, ...store.list.map(p => p.id)) + 1, price: +v.price, bhk: +v.bhk || 0, bath: +v.bath || 0, balcony: +v.balcony || 0, sqft: num * unit, featured: !!v.featured, sample: !!v.sample, amenities: [...new Set(am)], imgs: pics, added: old ? old.added : today() };
    if (!commit(() => { store.list = old ? store.list.map(p => p === old ? next : p) : [next, ...store.list]; })) { $('em').textContent = FULL; return; }
    $('dlg').close(); redraw(); say(`${next.name} saved.`);
  };
}
const drawPics = () => { $('pics').innerHTML = pics.map((p, i) => `<span><img src="${src(p)}" alt="Photo ${i + 1}">${i ? `<button type="button" data-first="${i}">Make main</button>` : '<b>Main</b>'}<button type="button" data-pic="${i}" aria-label="Remove photo ${i + 1}">Remove</button></span>`).join(''); };

function addLead() {
  $('dlg')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<dialog class="edit small" id="dlg" aria-labelledby="et"><form id="ef" novalidate><h2 class="full" id="et">Add an enquiry</h2><p class="full mut">For someone who called or walked in.</p><label class="full">Name<input name="name" maxlength="60"></label><label class="full">Mobile number<input name="phone" type="tel" maxlength="18"></label><label class="full">They want to<select name="want">${opts(['Buy a property', 'Rent a property', 'Sell my property', 'Rent out my property', 'Corporate land requirement'])}</select></label><label class="full">Property<select name="prop"><option value="0">Not a specific one</option>${opts(store.list.map(x => [x.id, `${ref(x)}, ${x.name}`]))}</select></label><label class="full">Details<textarea name="msg" rows="3" maxlength="1000"></textarea></label><div class="full savebar"><button class="btn">Save enquiry</button><button type="button" class="btn ghost" data-close>Cancel</button><span id="em" class="bad" role="status"></span></div></form></dialog>`);
  $('dlg').showModal();
  $('ef').onsubmit = e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)), n = digits(v.phone);
    if (!v.name.trim()) { $('em').textContent = 'Please add a name.'; return; } if (!/^91[6-9]\d{9}$/.test(n)) { $('em').textContent = 'Please check the mobile number. It should have 10 digits.'; return; }
    commit(() => store.enquiries.unshift({ id: Date.now(), date: new Date().toISOString(), name: v.name.trim(), phone: n.slice(2), email: '', want: v.want, msg: v.msg.trim(), prop: +v.prop, from: 'Added by hand', status: 'New', visit: '', time: '', note: '', follow: '' }), 'Enquiry added.'); $('dlg').close(); redraw(); say('Enquiry added.');
  };
}
const file = (name, type, body) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
function csv() {
  // A leading quote stops Excel from running text that starts like a formula.
  const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const rows = store.enquiries.map(x => { const p = store.list.find(y => y.id === x.prop); return [day(x.date), x.name, x.phone, x.email, x.want, p ? `${ref(p)} ${p.name}` : '', x.msg, x.from, x.status, x.follow, x.note]; });
  file(`vilasta-enquiries-${today()}.csv`, 'text/csv', '\ufeff' + [['Date', 'Name', 'Mobile', 'Email', 'Wants', 'Property', 'Message', 'Came from', 'Status', 'Follow up', 'Note'], ...rows].map(r => r.map(cell).join(',')).join('\r\n'));
}
async function restore(e) {
  const fl = e.target.files[0]; e.target.value = ''; if (!fl) return;
  try {
    const d = JSON.parse(await fl.text()); if (d.kind !== 'vilasta-backup' || !Array.isArray(d.list) || !Array.isArray(d.enquiries) || typeof d.site !== 'object') throw 0;
    if (!confirm(`Replace everything with this backup from ${day(d.date)}? It has ${d.list.length} properties and ${d.enquiries.length} enquiries.`)) return;
    if (commit(() => { store.list = d.list.map(x => ({ ...x, id: +x.id, price: +x.price })); store.enquiries = d.enquiries.map(x => ({ ...x, id: +x.id })); store.site = d.site || {}; })) location.reload();
  } catch { say('This is not a backup file from this panel.', true); }
}

// ---------- Events ----------
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.ask && !d.sure) { d.sure = '1'; const was = t.textContent; t.textContent = d.ask; setTimeout(() => { if (t.isConnected) { t.textContent = was; delete d.sure; } }, 4000); return; }
  if (d.tab) go(d.tab);
  else if ('edit' in d) edit(+d.edit); else if (d.copy) edit(+d.copy, true);
  else if ('close' in d) $('dlg').close();
  else if (d.pic) { pics.splice(+d.pic, 1); drawPics(); } else if (d.first) { pics.unshift(...pics.splice(+d.first, 1)); drawPics(); }
  else if ('del' in d) { if (commit(() => { store.list = store.list.filter(p => p.id !== editing); })) { $('dlg').close(); redraw(); say('Property deleted.'); } }
  else if ('leadNew' in d) addLead();
  else if (d.leadDel) { if (commit(() => { store.enquiries = store.enquiries.filter(x => x.id !== +d.leadDel); })) { redraw(); say('Enquiry deleted.'); } }
  else if ('csv' in d) csv();
  else if ('save' in d) saveSite(); else if ('undo' in d) { fresh(); redraw(); say('Changes undone.'); }
  else if (d.mv) { const l = draft[d.mv], i = +d.i, j = i + +d.by; [l[i], l[j]] = [l[j], l[i]]; touch(); redraw(); }
  else if (d.rm) { draft[d.rm].splice(+d.i, 1); touch(); redraw(); }
  else if (d.add) { draft[d.add].push(d.add === 'people' ? { name: '', phone: '' } : { name: '', img: 'plot' }); touch(); redraw(); [...root.querySelectorAll(d.add === 'people' ? '[data-person][data-k=name]' : '[data-city]')].at(-1).focus(); }
  else if ('backup' in d) file(`vilasta-backup-${today()}.json`, 'application/json', JSON.stringify({ kind: 'vilasta-backup', date: new Date().toISOString(), ...store }));
  else if ('reset' in d) { try { localStorage.removeItem(KEY); } catch { /* storage unavailable */ } dirty = false; location.reload(); }
});
root.addEventListener('input', e => {
  const t = e.target, d = t.dataset, v = t.type === 'checkbox' ? t.checked : t.value; if (t.type === 'file') return;
  if (d.f) { if (t.tagName === 'SELECT') return; f[d.f] = v; const at = t.selectionStart; redraw(); const n = root.querySelector(`[data-f="${d.f}"]`); n.focus(); try { n.setSelectionRange(at, at); } catch { /* not supported */ } return; }
  if (d.text) { const o = Object.values(texts).flat().find(x => x[0] === d.text)?.[1]; if (!v.trim() || v.trim() === o) delete draft.text[d.text]; else draft.text[d.text] = v.trim(); }
  else if (d.pop) { draft.pop[d.pop] = v; $('popsum').textContent = popSum(draft.pop); }
  else if (d.person) draft.people[d.person][d.k] = v; else if (d.city) draft.cities[d.city].name = v; else if (d.slide) draft.slides[d.slide][d.k] = v;
  else if (d.sec) draft.off = v ? draft.off.filter(x => x !== d.sec) : [...draft.off, d.sec];
  else if (d.title) (draft.titles[d.title] ||= {})[d.k] = v.trim();
  else if (d.k) draft[d.k] = v; else return;
  touch();
});
root.addEventListener('change', async e => {
  const t = e.target, d = t.dataset;
  if (d.f && t.tagName === 'SELECT') { f[d.f] = t.value; redraw(); return; }
  if (t.id === 'page') { if (dirty && !confirm('You have unsaved changes. Leave without saving?')) { t.value = page; return; } page = t.value; fresh(); await loadText(page); redraw(); return; }
  if (t.id === 'slideup') return one(e, 1920, p => draft.slides.push({ pc: p, ph: '', alt: '', on: true, art: false }));
  if (d.phpic) return one(e, 1400, p => { draft.slides[d.phpic].ph = p; }); if (d.citypic) return one(e, 700, p => { draft.cities[d.citypic].img = p; });
  if (t.id === 'restore') return restore(e);
  const prop = id => store.list.find(p => p.id === +id);
  if (d.status) { const v = t.value; commit(() => { prop(d.status).status = v; }, 'Status updated.'); const y = $('say').textContent; redraw(); say(y); return; }
  if (d.star) { commit(() => { prop(d.star).featured = t.checked; }, t.checked ? 'Now featured on the home page.' : 'No longer featured.'); return; }
  const id = +(d.lead || d.follow || d.note), x = store.enquiries.find(q => q.id === id); if (!x) return;
  const v = t.value; commit(() => { const y = store.enquiries.find(q => q.id === id); if (d.lead) y.status = v; if (d.follow) y.follow = v; if (d.note) y.note = v; }, 'Enquiry updated.');
  if (!d.note) { redraw(); say('Enquiry updated.'); }
});
addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });
addEventListener('hashchange', () => { if (hash() !== tab) go(hash()); });
addEventListener('storage', e => { if (e.key === KEY && !dirty && !$('dlg')?.open) location.reload(); }); // New enquiries from another tab appear at once.
go(tab);
