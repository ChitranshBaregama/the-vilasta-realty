// Admin DEMO. There is no login and no server: changes live only in this browser.
// The real admin panel needs a database, a secure login and server-side checks.
const root = $('admin');
let tab = ['overview', 'properties', 'enquiries'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
let find = '', show = '', pics = [], editing = null;
const day = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const opts = (list, v) => list.map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('');
const save = () => { if (!persist()) alertBar('This browser is out of space, so the last change was not kept. Try fewer or smaller photos.'); };
const alertBar = t => { $('say').textContent = t; };

function draw() {
  const P = store.list, E = store.enquiries, n = s => P.filter(x => x.status === s).length, e = s => E.filter(x => x.status === s).length;
  const views = {
    overview: () => `<h1>Overview</h1><dl class="stats">${[['Live properties', n('Live')], ['Hidden', n('Hidden')], ['Sold', n('Sold')], ['Rented', n('Rented')], ['All enquiries', E.length], ['New enquiries', e('New')], ['Visits planned', e('Visit planned')], ['Converted', e('Converted')]].map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>
<div class="hd2"><h2>Latest enquiries</h2><button class="btn ghost" data-tab="enquiries">See all</button></div>${leads(E.slice(0, 3))}`,
    properties: () => {
      const list = P.filter(x => (!show || x.status === show) && [ref(x), x.name, x.city, x.area, x.type].join(' ').toLowerCase().includes(find.toLowerCase()));
      return `<div class="hd2"><h1>Properties</h1><button class="btn dk" data-edit="0">Add a property</button></div><div class="hd2" style="justify-content:flex-start"><label>Find<input id="find" type="search" value="${esc(find)}" placeholder="Name, city or ID"></label><label>Status<select id="show"><option value="">All</option>${opts(STATUSES, show)}</select></label></div>
<div class="rows">${list.map(x => `<article class="rowi"><img src="${cover(x)}" alt=""><div><h3>${esc(x.name)}</h3><p class="mut">${ref(x)}, ${esc(x.type)}, ${esc(x.area)}, ${esc(x.city)}</p><b>${price(x)}</b></div><label>Status<select data-status="${x.id}">${opts(STATUSES, x.status)}</select></label><div class="do"><button class="btn ghost" data-star="${x.id}" aria-pressed="${!!x.featured}">${x.featured ? 'Featured' : 'Feature'}</button><button class="btn dk" data-edit="${x.id}">Edit</button>${x.status === 'Hidden' ? '' : `<a class="btn ghost" href="property.html?id=${x.id}">View</a>`}</div></article>`).join('') || '<p>No property matches.</p>'}</div>`;
    },
    enquiries: () => {
      const list = E.filter(x => !show || x.status === show);
      return `<div class="hd2"><h1>Enquiries</h1><label>Status<select id="show"><option value="">All</option>${opts(LEAD, show)}</select></label></div>${leads(list)}`;
    },
  };
  root.innerHTML = `<div class="demo"><div class="w"><span><b>Demo admin panel.</b> Changes stay in this browser only. The live site will need a password here.</span><button data-reset>Reset the demo</button></div></div>
<div class="bar"><div class="w adm" style="padding-block:8px"><div class="tabs" role="tablist">${['overview', 'properties', 'enquiries'].map(t => `<button role="tab" aria-selected="${t === tab}" data-tab="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div><a href="index.html" style="margin-left:auto;font-weight:650">Back to the website</a></div></div>
<div class="w apage"><p id="say" role="status" style="font-weight:650"></p>${views[tab]()}</div>`;
}

function leads(list) {
  return `<div class="rows">${list.map(x => {
    const p = store.list.find(y => y.id === x.prop);
    return `<article class="rowi lead"><div><h3>${esc(x.name)}</h3><p><a href="tel:${esc(x.phone.replace(/[^\d+]/g, ''))}">${esc(x.phone)}</a></p>${x.email ? `<p>${esc(x.email)}</p>` : ''}<p class="mut">${day(x.date)}</p></div>
<div><b>${esc(x.want)}</b>${p ? `<p>${esc(p.name)}, ${ref(p)}</p>` : ''}${x.msg ? `<p>${esc(x.msg)}</p>` : ''}${x.visit ? `<p>Visit date: ${day(x.visit)}</p>` : ''}${x.time ? `<p>Call: ${esc(x.time)}</p>` : ''}<label style="margin-top:10px">Private note<textarea data-note="${x.id}">${esc(x.note)}</textarea></label></div>
<div style="display:grid;gap:12px"><label>Status<select data-lead="${x.id}">${opts(LEAD, x.status)}</select></label><label>Follow up on<input type="date" data-follow="${x.id}" value="${esc(x.follow)}"></label></div></article>`;
  }).join('') || '<p>No enquiries here yet. Send one from any property page and it will appear here.</p>'}</div>`;
}

function edit(id) {
  const x = store.list.find(p => p.id === id) || { type: 'Flat', deal: 'Sale', status: 'Live', imgs: [], amenities: [] };
  editing = id; pics = [...(x.imgs || [])];
  const f = (k, t, a = '') => `<label>${t}<input name="${k}" value="${esc(x[k] ?? '')}" ${a}></label>`, s = (k, t, list) => `<label>${t}<select name="${k}">${opts(list, x[k] || '')}</select></label>`;
  $('dlg')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<dialog class="edit" id="dlg" aria-labelledby="et"><form id="ef"><h2 class="full" id="et">${id ? 'Edit ' + ref(x) : 'Add a property'}</h2>
<div class="full">${f('name', 'Title', 'required maxlength="90"')}</div>${s('type', 'Type', TYPES.map(t => t[0]))}${s('deal', 'Sale or rent', ['Sale', 'Rent'])}${f('price', 'Price in rupees', 'type="number" min="1" required')}
${f('city', 'City', 'required')}${f('area', 'Area', 'required')}${f('size', 'Size, with unit', 'required placeholder="1,450 sq ft or 5 bigha"')}
${f('bhk', 'Bedrooms', 'type="number" min="0" max="20"')}${f('bath', 'Bathrooms', 'type="number" min="0" max="20"')}${f('floor', 'Floor')}
${s('furnishing', 'Furnishing', ['', 'Furnished', 'Semi-furnished', 'Unfurnished'])}${s('construction', 'Construction', ['', 'Ready', 'Under construction'])}${s('facing', 'Facing', ['', 'North', 'South', 'East', 'West'])}
${s('parking', 'Parking', ['', 'Yes', 'No'])}${f('road', 'Road')}${f('water', 'Water')}${f('landUse', 'Land use')}${s('status', 'Status', STATUSES)}
<label class="tick" style="align-self:center"><input type="checkbox" name="featured"${x.featured ? ' checked' : ''}><span>Featured</span></label>
<div class="full"><label>Features, separated by commas<input name="amenities" value="${esc((x.amenities || []).join(', '))}"></label></div>
<label class="full">Description<textarea name="desc" maxlength="1500">${esc(x.desc || '')}</textarea></label>
<div class="full"><label>Photos, up to 6. The first is the main photo.<input type="file" id="up" accept="image/*" multiple></label><div class="pics" id="pics" style="margin-top:10px"></div></div>
<div class="full" style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn dk">Save</button><button type="button" class="btn ghost" data-close>Cancel</button>${id ? '<button type="button" class="btn ghost" data-del style="margin-left:auto">Delete</button>' : ''}</div><p class="full" id="em" role="status"></p></form></dialog>`);
  drawPics(); $('dlg').showModal();
  $('up').onchange = async e => {
    for (const file of [...e.target.files].slice(0, Math.max(0, 6 - pics.length))) {
      try {
        const b = await createImageBitmap(file), k = Math.min(1, 1000 / Math.max(b.width, b.height)), c = document.createElement('canvas');
        c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); pics.push(c.toDataURL('image/jpeg', .72));
      } catch { $('em').textContent = `${file.name} is not a picture this browser can read.`; }
    }
    e.target.value = ''; drawPics();
  };
  $('ef').onsubmit = e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(e.target));
    if (!pics.length) { $('em').textContent = 'Please add at least one photo.'; return; }
    const old = store.list.find(p => p.id === editing), num = +(v.size.replace(/,/g, '').match(/[\d.]+/) || [0])[0];
    const unit = /bigha/i.test(v.size) ? 27225 : /sq\s*yd|gaj/i.test(v.size) ? 9 : 1; // Bigha varies by area; used only for sorting.
    const next = { ...old, ...v, id: old ? old.id : Math.max(0, ...store.list.map(p => p.id)) + 1, price: +v.price, bhk: +v.bhk || 0, bath: +v.bath || 0, sqft: num * unit, featured: !!v.featured, amenities: v.amenities.split(',').map(a => a.trim()).filter(Boolean), imgs: pics, added: old ? old.added : new Date().toISOString().slice(0, 10) };
    const before = store.list; store.list = old ? store.list.map(p => p === old ? next : p) : [next, ...store.list];
    if (!persist()) { store.list = before; $('em').textContent = 'This browser is out of space. Please use fewer photos.'; return; }
    $('dlg').close(); draw(); alertBar(`${next.name} saved.`);
  };
}
const drawPics = () => { $('pics').innerHTML = pics.map((p, i) => `<span><img src="${src(p)}" alt="Photo ${i + 1}"><button type="button" data-pic="${i}">Remove</button></span>`).join(''); };

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.tab) { tab = d.tab; show = find = ''; history.replaceState(null, '', '#' + tab); draw(); }
  else if ('edit' in d) edit(+d.edit);
  else if (d.star) { const x = store.list.find(p => p.id === +d.star); x.featured = !x.featured; save(); draw(); }
  else if ('close' in d) $('dlg').close();
  else if (d.pic) { pics.splice(+d.pic, 1); drawPics(); }
  else if ('del' in d) {
    if (!d.sure) { d.sure = '1'; t.textContent = 'Press again to delete'; return; }
    store.list = store.list.filter(p => p.id !== editing); save(); $('dlg').close(); draw(); alertBar('Property deleted from the demo.');
  } else if ('reset' in d) {
    if (!d.sure) { d.sure = '1'; t.textContent = 'Press again to erase demo changes'; return; }
    try { localStorage.removeItem(KEY); } catch { /* storage unavailable */ } location.reload();
  }
});
root.addEventListener('change', e => {
  const d = e.target.dataset;
  if (e.target.id === 'show') { show = e.target.value; draw(); return; }
  if (d.status) { store.list.find(p => p.id === +d.status).status = e.target.value; save(); draw(); alertBar('Status updated. Only Live properties appear in search.'); return; }
  const id = +(d.lead || d.follow || d.note), x = store.enquiries.find(q => q.id === id); if (!x) return;
  if (d.lead) x.status = e.target.value; if ('follow' in d) x.follow = e.target.value; if ('note' in d) x.note = e.target.value; save(); alertBar('Enquiry updated.');
});
root.addEventListener('input', e => { if (e.target.id === 'find') { find = e.target.value; const at = e.target.selectionStart; draw(); $('find').focus(); try { $('find').setSelectionRange(at, at); } catch { /* not supported */ } } });
draw();
