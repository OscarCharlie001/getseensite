/* Get Seen Site sample-site generator: turns answers + photos into a one-page website (HTML string). */
(() => {
const I = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const CATS = [
  {id:'salon',label:'Salon and beauty',ex:'Hair, nails, makeup, barbers',icon:I('<path d="M6 3c4 0 6 4 6 9s-2 9-6 9"/><path d="M18 3c-4 0-6 4-6 9s2 9 6 9"/><circle cx="12" cy="7" r="1"/>'),
    sug:['Braids and twists','Wig install','Haircuts','Nails','Makeup','Bridal styling','Lash extensions','Hair treatments'],
    heads:['Beauty, done beautifully','Look your best, every single day','Your next favourite look starts here'],cta:'Book an appointment',sec:'What we do',
    img:['#f4d5dd','#b2486a']},
  {id:'food',label:'Restaurant and food',ex:'Restaurants, caterers, bakers',icon:I('<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M8 7c0-2 2-2 2-4M12 7c0-2 2-2 2-4M16 7c0-2 2-2 2-4"/>'),
    sug:['Jollof rice','Small chops','Party trays','Grills','Cakes','Pastries','Soups and swallow','Office lunch'],
    heads:['Food that tastes like home','Fresh, hot and made with love','Good food, right to your door'],cta:'Order on WhatsApp',sec:'On the menu',
    img:['#ffe1c2','#c4541a']},
  {id:'shop',label:'Shop and fashion',ex:'Boutiques, online stores',icon:I('<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>'),
    sug:['New arrivals','Dresses','Menswear','Shoes','Bags','Accessories','Kids wear','Fabrics'],
    heads:['Style worth showing off','New pieces, every week','Shop the look you love'],cta:'Shop on WhatsApp',sec:'Shop by category',
    img:['#e4dcff','#5a3fc0']},
  {id:'pro',label:'Professional services',ex:'Law, accounting, consulting',icon:I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'),
    sug:['Consultations','Contracts','Company registration','Tax and accounting','Property matters','Business advice','Audits','Training'],
    heads:['Advice you can count on','Expert help when it matters','Clear answers, sound advice'],cta:'Book a consultation',sec:'How we help',
    img:['#dce4f2','#22406e']},
  {id:'school',label:'School and education',ex:'Schools, tutors, training',icon:I('<path d="M2 9l10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
    sug:['Nursery','Primary','Secondary','After-school lessons','Exam prep','Coding classes','Music','Sports'],
    heads:['Where young minds grow','Learning that lasts a lifetime','A great start for every child'],cta:'Book a visit',sec:'Our programmes',
    img:['#d8f0e4','#1f7a52']},
  {id:'health',label:'Health and clinic',ex:'Clinics, pharmacies, fitness',icon:I('<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11Z"/><path d="M12 9v5M9.5 11.5h5"/>'),
    sug:['General check-ups','Lab tests','Dental care','Physiotherapy','Pharmacy','Fitness classes','Home visits','Antenatal care'],
    heads:['Care you can trust','Your health, in good hands','Feel better, live better'],cta:'Book an appointment',sec:'Our services',
    img:['#d6eef4','#13708a']},
  {id:'events',label:'Events and photography',ex:'Planners, photographers, decor',icon:I('<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 6l1.5-2h5L16 6"/>'),
    sug:['Weddings','Birthdays','Corporate events','Photography','Videography','Decor','Ushering','Rentals'],
    heads:['Moments worth remembering','Every event, unforgettable','We make the day feel effortless'],cta:'Check a date',sec:'What we cover',
    img:['#fbe3cf','#9a4b1c']},
  {id:'church',label:'Church and community',ex:'Churches, NGOs, foundations',icon:I('<path d="M12 2v6M9 5h6"/><path d="M5 22V12l7-4 7 4v10"/><path d="M10 22v-5h4v5"/>'),
    sug:['Sunday service','Bible study','Youth fellowship','Outreach','Prayer meetings','Scholarships','Volunteering','Donations'],
    heads:['You are welcome here','A family to belong to','Serving our community together'],cta:'Plan your visit',sec:'Join us',
    img:['#e9e2d6','#6b4e2a']},
  {id:'other',label:'Something else',ex:'Builders, cleaners, logistics',icon:I('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>'),
    sug:['Consultation','Installation','Repairs','Delivery','Cleaning','Maintenance','Training','Custom orders'],
    heads:['Quality you can count on','Done right, the first time','Reliable service, fair prices'],cta:'Chat with us',sec:'Our services',
    img:['#e2e6ef','#3a4766']}
];
const PALETTES = [
  {id:'cobalt',name:'Cobalt',bg:'#ffffff',ink:'#0b1033',brand:'#2f4bff',accent:'#ffd23f',soft:'#eef1ff'},
  {id:'forest',name:'Forest',bg:'#fbfaf6',ink:'#13231b',brand:'#1f6b47',accent:'#e8b04b',soft:'#e8f2ec'},
  {id:'berry',name:'Berry',bg:'#fffafb',ink:'#2a0f1c',brand:'#a3214f',accent:'#f2b8c6',soft:'#fbe9ef'},
  {id:'noir',name:'Noir and gold',bg:'#0f0f12',ink:'#f5f1e8',brand:'#d4a64a',accent:'#d4a64a',soft:'#1c1c22',dark:1},
  {id:'sunset',name:'Sunset',bg:'#fffaf4',ink:'#2b1407',brand:'#e0561b',accent:'#ffb000',soft:'#fdeadb'},
  {id:'ocean',name:'Ocean',bg:'#f7fbfc',ink:'#06232b',brand:'#0b7a8f',accent:'#7fd1c7',soft:'#e2f2f4'}
];
const MOODS = [
  {id:'elegant',name:'Elegant',desc:'Calm, refined and premium',head:'Playfair Display',hw:'600',body:'Inter',radius:'4px',font:"'Playfair Display',Georgia,serif"},
  {id:'bold',name:'Bold',desc:'Big type, strong and modern',head:'Archivo',hw:'800',body:'Archivo',radius:'14px',font:"'Archivo',system-ui,sans-serif"},
  {id:'friendly',name:'Friendly',desc:'Warm, round and welcoming',head:'Fredoka',hw:'600',body:'Nunito',radius:'26px',font:"'Fredoka',system-ui,sans-serif"}
];
const FILLS = ['Done with care and attention to detail.','Ask us for prices and availability.','Made to suit you, every time.','Quick to arrange, easy to book.','Just send us a message to get started.','Quality you can see.'];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cat = (id) => CATS.find(c => c.id === id) || CATS[CATS.length - 1];
const digits = (s) => String(s || '').replace(/[^\d]/g, '');

function art(c, i, label) {
  // A drawn placeholder when no photo is given
  const [l, d] = c.img;
  return `<div class="ph" style="--l:${l};--d:${d}"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${l}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs><rect width="400" height="300" fill="url(#g${i})"/><circle cx="${300 - i * 40}" cy="${80 + i * 25}" r="${90 + i * 10}" fill="#fff" opacity=".18"/><circle cx="${60 + i * 50}" cy="250" r="120" fill="${d}" opacity=".35"/></svg><span>${esc(label)}</span></div>`;
}

// Runs inside each generated sample site: items, cart and a demo owner admin.
function sampleRuntime(D) {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const KEY = 'gs-sample-' + D.key;
  let S = {items: JSON.parse(JSON.stringify(D.items)), cartOn: D.cartOn, wa: D.wa, orders: []};
  try { const old = JSON.parse(localStorage.getItem(KEY) || 'null'); if (old && old.v === D.v) S = old.S; } catch (e) {}
  S.social = S.social || {...D.social}; S.vids = S.vids || [...D.vids]; S.loc = S.loc || {...D.loc};
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({v: D.v, S})); } catch (e) {} };
  const cart = {};
  const money = (n) => D.sym + Number(n || 0).toLocaleString('en-US');
  const waLink = (text) => S.wa ? 'https://wa.me/' + S.wa.replace(/\D/g, '') + '?text=' + encodeURIComponent(text) : '#contact';
  const pic = (it, i) => it.img ? `<img src="${it.img}" alt="${esc(it.name)}">` : `<div class="noimg" style="background:linear-gradient(135deg,${D.art[0]},${D.art[1]})"><span>${esc(it.name.charAt(0))}</span></div>`;

  // Items on the page
  const renderItems = () => {
    $('#items').innerHTML = S.items.map((it, i) => `<article class="item">
      <div class="item-pic">${pic(it, i)}</div>
      <div class="item-body"><b>${esc(it.name)}</b><span>${esc(it.desc)}</span>
      <div class="item-foot"><strong>${it.price ? money(it.price) : (S.cartOn ? 'Ask for price' : '')}</strong>
      ${S.cartOn && it.price ? `<button type="button" class="btn sm" data-add="${i}">Add to cart</button>` : `<a class="btn sm alt" target="_blank" rel="noopener" href="${waLink('Hello ' + D.name + ', I would like to ask about ' + it.name + '.')}">${D.ask}</a>`}</div></div>
    </article>`).join('') || '<p style="opacity:.7">No items yet. Add some in the owner admin.</p>';
    $('#cartBtn').hidden = !S.cartOn;
  };
  // Cart
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((t, [i, q]) => t + (S.items[i] ? S.items[i].price * q : 0), 0);
  const renderCart = () => {
    $('#cartN').textContent = count();
    const rows = Object.entries(cart).filter(([i]) => S.items[i]);
    $('#cartList').innerHTML = rows.length ? rows.map(([i, q]) => `<li><span>${esc(S.items[i].name)}<small>${money(S.items[i].price)}</small></span>
      <span class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="One less">−</button>${q}<button type="button" data-q="${i}" data-d="1" aria-label="One more">+</button></span></li>`).join('') : '<li class="empty">Your cart is empty.</li>';
    $('#cartTotal').textContent = money(total());
    $('#orderForm').hidden = !rows.length;
  };
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) { const i = add.dataset.add; cart[i] = (cart[i] || 0) + 1; renderCart(); add.textContent = 'Added ✓'; setTimeout(() => add.textContent = 'Add to cart', 1200); $('#cartBtn').classList.remove('pop'); void $('#cartBtn').offsetWidth; $('#cartBtn').classList.add('pop'); }
    const q = e.target.closest('[data-q]');
    if (q) { const i = q.dataset.q; cart[i] = (cart[i] || 0) + Number(q.dataset.d); if (cart[i] <= 0) delete cart[i]; renderCart(); }
    if (e.target.closest('#cartBtn')) { renderCart(); $('#cart').hidden = false; $('#done').hidden = true; }
    if (e.target.closest('[data-close]')) e.target.closest('.sheet').hidden = true;
    if (e.target.closest('#adminBtn')) { renderAdmin(); $('#admin').hidden = false; }
  });
  $('#orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target), ref = 'A' + String(Date.now()).slice(-5);
    const lines = Object.entries(cart).map(([i, q]) => `${q} x ${S.items[i].name} (${money(S.items[i].price * q)})`);
    const order = {ref, at: new Date().toLocaleString(), name: f.get('n'), phone: f.get('p'), where: f.get('a'), lines, total: money(total()), done: false};
    S.orders.unshift(order); keep();
    const msg = `New order ${ref}\n${lines.join('\n')}\nTotal: ${order.total}\nName: ${order.name}\nPhone: ${order.phone}\nDelivery: ${order.where}`;
    $('#done').innerHTML = `<b>Order ${ref} received.</b> ${S.wa ? `<a class="btn sm wa" target="_blank" rel="noopener" href="${waLink(msg)}">Also send it on WhatsApp</a>` : ''}<small>In your finished site, the owner sees every order in their admin page, and customers can pay online.</small>`;
    $('#done').hidden = false;
    Object.keys(cart).forEach(k => delete cart[k]); e.target.reset(); renderCart();
  });

  // Owner admin (sample). On a finished site this page is private, behind the owner's password.
  let tab = 'items';
  const shrink = (file) => new Promise((res) => {
    const fr = new FileReader();
    fr.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, 700 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = im.width * s; cv.height = im.height * s; cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); res(cv.toDataURL('image/jpeg', .8)); }; im.onerror = () => res(''); im.src = fr.result; };
    fr.onerror = () => res(''); fr.readAsDataURL(file);
  });
  const renderAdmin = () => {
    document.querySelectorAll('#admin [data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab));
    const box = $('#adminBody');
    if (tab === 'items') box.innerHTML = S.items.map((it, i) => `<div class="arow" data-i="${i}">
        <label class="athumb">${pic(it, i)}<input type="file" accept="image/*" data-f="img" hidden><em>Change</em></label>
        <div class="afields"><input data-f="name" value="${esc(it.name)}" aria-label="Item name" maxlength="50">
        <input data-f="desc" value="${esc(it.desc)}" aria-label="Short description" maxlength="90">
        <span class="aprice">${esc(D.sym)}<input data-f="price" type="number" min="0" step="1" value="${it.price || ''}" aria-label="Price" placeholder="Price"></span></div>
        <button type="button" class="adel" data-del="${i}" aria-label="Delete ${esc(it.name)}">Delete</button></div>`).join('') +
      `<button type="button" class="btn sm" id="addItem">+ Add an item</button>`;
    if (tab === 'orders') box.innerHTML = S.orders.length ? S.orders.map((o, i) => `<div class="aorder${o.done ? ' done' : ''}"><b>${esc(o.ref)} · ${esc(o.total)}</b><span>${esc(o.lines.join(', '))}</span><small>${esc(o.name)} · ${esc(o.phone)} · ${esc(o.where)} · ${esc(o.at)}</small><button type="button" class="btn sm alt" data-od="${i}">${o.done ? 'Mark as new' : 'Mark as done'}</button></div>`).join('') : '<p class="muted">No orders yet. Add something to the cart and place a test order.</p>';
    if (tab === 'social') box.innerHTML = Object.keys(SOC).map(k => `<label>${SOC[k][0]}<input data-s="${k}" value="${esc(S.social[k] || '')}" placeholder="@yourname or a full link" maxlength="200"></label>`).join('') +
      `<p class="anote" style="margin:6px 0 0">Trending videos: paste links to 3 or 4 of your most-watched videos.</p>` +
      [0, 1, 2, 3].map(i => `<label>Video ${i + 1}<input data-vi="${i}" value="${esc((S.vids || [])[i] || '')}" placeholder="https://..." maxlength="300"></label>`).join('');
    if (tab === 'settings') box.innerHTML = `<label class="aswitch"><input type="checkbox" id="setCart" ${S.cartOn ? 'checked' : ''}> Take orders on the site (Add to cart)</label>
      <label>WhatsApp number for orders<input id="setWa" value="${esc(S.wa)}" placeholder="+234 803 555 0123"></label>
      <label>Address shown under Find us at<input id="setAddr" value="${esc(S.loc.addr)}" placeholder="12 Aminu Kano Crescent, Wuse 2" maxlength="140"></label>
      ${pinOk() ? `<p class="anote" style="margin:0">Your map pin is set. <button type="button" class="linkbtn" id="dropPin">Map my address instead</button></p>` : ''}
      <button type="button" class="btn sm alt" id="resetAll">Reset the sample</button>`;
  };
  const adminEl = $('#admin');
  adminEl.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; renderAdmin(); }
    if (e.target.closest('#addItem')) { S.items.push({name: 'New item', desc: 'Describe it in a few words', price: 0, img: ''}); keep(); renderAdmin(); renderItems(); const r = adminEl.querySelectorAll('.arow'); r[r.length - 1].querySelector('input[data-f=name]').select(); }
    const d = e.target.closest('[data-del]'); if (d) { S.items.splice(+d.dataset.del, 1); Object.keys(cart).forEach(k => delete cart[k]); keep(); renderAdmin(); renderItems(); renderCart(); }
    const od = e.target.closest('[data-od]'); if (od) { S.orders[od.dataset.od].done = !S.orders[od.dataset.od].done; keep(); renderAdmin(); }
    if (e.target.closest('#resetAll')) { S = {items: JSON.parse(JSON.stringify(D.items)), cartOn: D.cartOn, wa: D.wa, orders: [], social: {...D.social}, vids: [...D.vids], loc: {...D.loc}}; keep(); renderAdmin(); renderItems(); renderCart(); renderSocial(); renderLoc(); }
    if (e.target.closest('#dropPin')) { S.loc.lat = S.loc.lng = null; keep(); renderAdmin(); renderLoc(); }
  });
  adminEl.addEventListener('input', (e) => {
    const r = e.target.closest('.arow'), f = e.target.dataset.f;
    if (r && f && f !== 'img') { const it = S.items[r.dataset.i]; it[f] = f === 'price' ? Math.max(0, Number(e.target.value) || 0) : e.target.value; keep(); renderItems(); }
    if (e.target.id === 'setWa') { S.wa = e.target.value; keep(); renderItems(); }
    if (e.target.id === 'setAddr') { S.loc.addr = e.target.value.slice(0, 140); keep(); renderLoc(); }
    if (e.target.dataset.s) { S.social[e.target.dataset.s] = e.target.value; keep(); renderSocial(); }
    if (e.target.dataset.vi) { S.vids[+e.target.dataset.vi] = e.target.value; keep(); renderSocial(); }
  });
  adminEl.addEventListener('change', async (e) => {
    if (e.target.id === 'setCart') { S.cartOn = e.target.checked; keep(); renderItems(); }
    if (e.target.dataset.f === 'img' && e.target.files[0]) { const r = e.target.closest('.arow'); const src = await shrink(e.target.files[0]); if (src) { S.items[r.dataset.i].img = src; keep(); renderAdmin(); renderItems(); } }
  });

  // Social links and trending videos
  const SOC = {ig: ['Instagram', 'https://www.instagram.com/', '#e1306c', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>'],
    tt: ['TikTok', 'https://www.tiktok.com/@', '#111', '<path d="M14 3v11.5a3.5 3.5 0 1 1-3-3.46"/><path d="M14 3c.5 3 2.5 4.8 5.5 5"/>'],
    fb: ['Facebook', 'https://www.facebook.com/', '#1877f2', '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15Z"/>'],
    yt: ['YouTube', 'https://www.youtube.com/@', '#ff0000', '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l5-2.8Z" fill="currentColor"/>']};
  const icon = (k) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SOC[k][3]}</svg>`;
  const https = (v) => { v = String(v || '').trim().replace(/^http:\/\//i, 'https://'); if (!/^https:\/\//i.test(v) && /^(www\.)?[\w-]+(\.[\w-]+)+\//i.test(v)) v = 'https://' + v; return /^https:\/\/[^\s"'<>`]+$/i.test(v) ? v : ''; };
  const link = (k) => { const v = String(S.social[k] || '').trim(); if (!v) return ''; const u = https(v); if (u) return u; const h = v.replace(/^@/, '').replace(/[^\w.\-]/g, ''); return h ? SOC[k][1] + h : ''; };
  const vid = (raw) => {
    const u = https(raw); if (!u) return null;
    const m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i);
    if (m) return {k: 'yt', id: m[1], url: u};
    const host = (u.match(/^https:\/\/([^/?#]+)/i) || [])[1] || '';
    const k = /tiktok\./i.test(host) ? 'tt' : /instagram\./i.test(host) ? 'ig' : /facebook\.|fb\.watch/i.test(host) ? 'fb' : '';
    return k ? {k, url: u} : null;
  };
  const renderSocial = () => {
    const links = Object.keys(SOC).map(k => [k, link(k)]).filter(([, u]) => u);
    const vids = (S.vids || []).map(vid).filter(Boolean).slice(0, 4);
    $('#socLinks').innerHTML = links.length ? links.map(([k, u]) => `<a class="soc" style="--c:${SOC[k][2]}" href="${esc(u)}" target="_blank" rel="noopener">${icon(k)}<span>${SOC[k][0]}</span></a>`).join('')
      : '<p class="soc-empty">Your Instagram, TikTok, Facebook and YouTube links show here. Add them in the owner admin.</p>';
    $('#vids').innerHTML = vids.length ? vids.map((v, i) => v.k === 'yt'
      ? `<button type="button" class="vid" data-yt="${v.id}" aria-label="Play video ${i + 1}"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy"><i class="play"></i><span>${icon('yt')}Watch</span></button>`
      : `<a class="vid vid-${v.k}" href="${esc(v.url)}" target="_blank" rel="noopener"><i class="play"></i><span>${icon(v.k)}Watch on ${SOC[v.k][0]}</span></a>`).join('')
      : [0, 1, 2].map(i => `<div class="vid vid-empty"><i class="play"></i><span>Your trending video ${i + 1}</span></div>`).join('');
  };
  // Find us at: map card with a pin and directions
  function pinOk() { const {lat, lng} = S.loc; return typeof lat === 'number' && typeof lng === 'number' && isFinite(lat) && isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180; }
  function renderLoc() {
    const el = $('#findUs'); if (!el) return;
    const where = [S.loc.addr, S.loc.city].map(x => String(x || '').trim()).filter(Boolean).join(', ');
    if (!where && !pinOk()) { el.hidden = true; el.innerHTML = ''; return; }
    const q = pinOk() ? S.loc.lat.toFixed(6) + ',' + S.loc.lng.toFixed(6) : where;
    el.hidden = false;
    el.innerHTML = `<div class="fu-card"><div class="fu-text"><span class="fu-k"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 22s7-6.6 7-12.5A7 7 0 0 0 5 9.5C5 15.4 12 22 12 22Z" fill="currentColor"/><circle cx="12" cy="9.5" r="2.6" fill="#fff"/></svg>Find us at</span>
      <p class="fu-where">${esc(where || 'Our pinned location')}</p>
      <a class="btn" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(q)}" target="_blank" rel="noopener">Get directions</a></div>
      <div class="fu-map"><iframe title="Map showing ${esc(where || 'our location')}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(q)}&amp;z=16&amp;output=embed"></iframe></div></div>`;
  }
  document.addEventListener('click', (e) => {
    const y = e.target.closest('[data-yt]');
    if (y) y.outerHTML = `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  });
  renderItems(); renderCart(); renderSocial(); renderLoc();
}

const PRICE = {salon: [8000, 15], food: [3500, 9], shop: [15000, 35], pro: [50000, 150], school: [40000, 90], health: [10000, 25], events: [150000, 400], church: [0, 0], other: [20000, 50]};
const MULT = [1, 1.6, 2.5, .7, 3.2, 1.3];
const money = (city) => {
  const t = String(city || '').toLowerCase();
  if (!t || /nigeria|abuja|lagos|ibadan|kano|enugu|owerri|port harcourt|benin|warri|onitsha|uyo|calabar|jos|kaduna|ilorin|abeokuta|asaba|awka|akure/.test(t)) return {sym: '₦', k: 0, r: 500};
  if (/united kingdom|\buk\b|england|london|manchester|birmingham|scotland/.test(t)) return {sym: '£', k: 1, r: 1};
  if (/ghana|accra|kumasi/.test(t)) return {sym: 'GH₵', k: 1, x: 13, r: 5};
  if (/kenya|nairobi|mombasa/.test(t)) return {sym: 'KSh ', k: 1, x: 130, r: 50};
  return {sym: '$', k: 1, r: 1};
};
const CART_CATS = ['food', 'shop', 'health'];
const sampleData = (a, c, name, wa, photos, tags) => {
  const cur = money(a.city), base = (PRICE[c.id] || PRICE.other)[cur.k] * (cur.x || 1);
  const price = (i) => { const v = base * MULT[i % MULT.length]; const r = v >= 10000 ? 1000 : cur.r; return Math.max(r, Math.round(v / r) * r); };
  const items = tags.map((t, i) => ({name: t, desc: FILLS[i % FILLS.length], price: base ? price(i) : 0, img: photos[i + 1] || ''}));
  return {key: (name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'site'), v: items.map(x => x.name + x.price).join('|') + c.id + [a.ig, a.tt, a.fb, a.yt].join('|') + (a.vids || []).join('|') + [a.addr, a.lat, a.lng].join('|'), name, wa, sym: cur.sym, items,
    cartOn: CART_CATS.includes(c.id), art: c.img, ask: c.id === 'church' ? 'Find out more' : 'Ask about this',
    social: {ig: a.ig || '', tt: a.tt || '', fb: a.fb || '', yt: a.yt || ''}, vids: (Array.isArray(a.vids) ? a.vids : []).concat(['', '', '', '']).slice(0, 4),
    loc: {addr: String(a.addr || '').slice(0, 140), city: String(a.city || '').slice(0, 80), lat: typeof a.lat === 'number' && isFinite(a.lat) ? a.lat : null, lng: typeof a.lng === 'number' && isFinite(a.lng) ? a.lng : null}};
};
const js = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

function build(a) {
  const c = cat(a.cat);
  const p = PALETTES.find(x => x.id === a.pal) || PALETTES[0];
  const m = MOODS.find(x => x.id === a.mood) || MOODS[0];
  const mi = MOODS.indexOf(m);
  const name = (a.name || 'Your Business').trim();
  const line = (a.line || `${c.label} in ${a.city || 'your city'}.`).trim();
  const head = c.heads[mi % c.heads.length];
  const photos = (a.photos || []).slice(0, 6);
  const tags = (a.tags && a.tags.length ? a.tags : c.sug.slice(0, 4)).slice(0, 6);
  const wa = digits(a.wa);
  const waLink = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(`Hello ${name}, I found you on your website.`)}` : '#contact';
  const ig = (a.ig || '').replace(/^@/, '').trim();
  const initials = name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const fontsQ = [...new Set([`${m.head}:wght@400;${m.hw}`, `${m.body}:wght@400;600;700`])].map(f => 'family=' + f.replace(/ /g, '+')).join('&');
  const pic = (i, label) => photos[i] ? `<img src="${photos[i]}" alt="${esc(label)}">` : art(c, i, label);
  const brandTxt = p.dark ? p.bg : '#fff';
  const facts = [a.city && ['Find us', a.city], a.hours && ['Open', a.hours], a.years && ['In business', a.years]].filter(Boolean);
  const gallery = photos.length > 1 ? photos.slice(1) : [0, 1, 2].map(() => null);

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)}</title><meta name="description" content="${esc(line)}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fontsQ}&display=swap">
<style>
:root{--bg:${p.bg};--ink:${p.ink};--brand:${p.brand};--acc:${p.accent};--soft:${p.soft};--r:${m.radius};--head:${m.font};--body:'${m.body}',system-ui,sans-serif}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 var(--body);overflow-x:clip}
img{display:block;width:100%;height:100%;object-fit:cover}
h1,h2,h3{font-family:var(--head);font-weight:${m.hw};line-height:1.05;letter-spacing:${m.id === 'bold' ? '-.035em' : '-.01em'};margin:0}
a{color:inherit}
.w{max-width:1160px;margin:0 auto;padding:0 max(5vw,18px)}
.top{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.top .w{display:flex;align-items:center;gap:14px;height:68px}
.logo{display:flex;align-items:center;gap:10px;font:${m.hw} 21px/1 var(--head);text-decoration:none}
.logo i{display:grid;place-items:center;width:38px;height:38px;border-radius:calc(var(--r) + 4px);background:var(--brand);color:${brandTxt};font-style:normal;font-size:15px;font-family:var(--body);font-weight:700;overflow:hidden}
.logo i img{object-fit:contain;background:#fff}
.top nav{margin-left:auto;display:flex;gap:22px;font-size:15px}
.top nav a{text-decoration:none;opacity:.75}
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 24px;border-radius:${m.id === 'elegant' ? '2px' : '999px'};background:var(--brand);color:${brandTxt};text-decoration:none;font-weight:700;font-size:16px;white-space:nowrap;box-shadow:0 12px 26px -12px var(--brand)}
.btn.alt{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--ink) 30%,transparent)}
.hero{padding:clamp(40px,7vw,90px) 0}
.hero .w{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,60px);align-items:center}
.kick{display:inline-block;font-size:14px;font-weight:700;color:var(--brand);background:var(--soft);padding:6px 12px;border-radius:999px;margin-bottom:18px}
.hero h1{font-size:clamp(40px,6vw,76px);margin-bottom:18px}
.hero p{font-size:clamp(17px,1.6vw,20px);opacity:.8;max-width:30em;margin:0 0 28px}
.cta{display:flex;flex-wrap:wrap;gap:12px}
.hero .pic{position:relative;aspect-ratio:4/5;border-radius:calc(var(--r) * 2);overflow:hidden;box-shadow:0 40px 80px -40px color-mix(in srgb,var(--brand) 70%,#000)}
.hero .pic::after{content:"";position:absolute;inset:auto -10% -18% auto;width:55%;aspect-ratio:1;border-radius:50%;background:var(--acc);opacity:.85;mix-blend-mode:${p.dark ? 'normal' : 'multiply'};z-index:-1}
.ph{position:relative;width:100%;height:100%}
.ph svg{width:100%;height:100%;display:block}
.ph span{position:absolute;left:16px;bottom:14px;font:700 15px var(--body);color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.35)}
.facts{display:flex;flex-wrap:wrap;gap:12px 40px;padding:22px 0;border-block:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.facts div{display:grid;font-size:15px}.facts b{font-size:13px;text-transform:none;opacity:.6;font-weight:600}
section{padding:clamp(56px,8vw,100px) 0}
.sec h2{font-size:clamp(32px,4vw,48px);margin-bottom:34px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}
.card{padding:26px;border-radius:calc(var(--r) * 1.5);background:var(--soft);transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
.card:hover{transform:translateY(-6px)}
.card b{display:block;font:${m.hw} 22px/1.2 var(--head);margin:14px 0 8px}
.card span{opacity:.75;font-size:15.5px}
.card i{display:grid;place-items:center;width:46px;height:46px;border-radius:calc(var(--r) + 6px);background:var(--brand);color:${brandTxt};font-style:normal}
.card i svg{width:24px;height:24px}
.gal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:220px;gap:14px}
.gal>*{border-radius:calc(var(--r) * 1.5);overflow:hidden}
.gal>*:nth-child(1){grid-row:span 2}
.about{background:var(--brand);color:${brandTxt}}
.about .w{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:40px;align-items:center}
.about h2{font-size:clamp(30px,4vw,50px)}
.about p{font-size:19px;opacity:.9;margin:0}
.contact .w{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:start}
.list{display:grid;gap:14px;margin:0;padding:0;list-style:none}
.list li{display:flex;gap:14px;align-items:center;padding:18px 20px;border-radius:calc(var(--r) * 1.4);background:var(--soft)}
.list b{min-width:110px;font-size:14px;opacity:.65}
.wa{background:#25d366;color:#04310f;box-shadow:0 12px 26px -12px #25d366}
footer{padding:30px 0 90px;font-size:14px;opacity:.7}
.badge{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9;display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;background:#0b1033;color:#fff;font:600 13px/1 'Inter',system-ui,sans-serif;box-shadow:0 10px 30px -8px rgba(11,16,51,.6);white-space:nowrap}
.badge b{color:#ffd23f}
.up{animation:up .9s cubic-bezier(.22,1,.36,1) both}
.d1{animation-delay:.1s}.d2{animation-delay:.2s}.d3{animation-delay:.3s}
@keyframes up{from{opacity:0;transform:translateY(24px)}}
@media(max-width:760px){.hero .w,.about .w,.contact .w{grid-template-columns:minmax(0,1fr)}.top nav{display:none}.top .btn{margin-left:auto;padding:10px 16px;font-size:14px}.gal{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-auto-rows:160px}.hero .pic{aspect-ratio:4/3}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.items{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}
.item{display:flex;flex-direction:column;border-radius:calc(var(--r) * 1.5);background:var(--soft);overflow:hidden;transition:transform .4s cubic-bezier(.34,1.56,.64,1),box-shadow .3s}
.item:hover{transform:translateY(-6px);box-shadow:0 24px 40px -24px color-mix(in srgb,var(--brand) 60%,#000)}
.item-pic{aspect-ratio:4/3;overflow:hidden}
.noimg{display:grid;place-items:center;width:100%;height:100%;color:#fff;font:${m.hw} 54px/1 var(--head);text-shadow:0 2px 14px rgba(0,0,0,.25)}
.item-body{display:flex;flex-direction:column;gap:6px;padding:18px 20px 20px;flex:1}
.item-body b{font:${m.hw} 21px/1.2 var(--head)}
.item-body span{opacity:.72;font-size:15px}
.item-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:12px}
.item-foot strong{font-size:18px}
.btn.sm{padding:10px 16px;font-size:14px;border:0;cursor:pointer;font-family:var(--body)}
.cartbtn{position:relative;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:0;background:var(--soft);color:var(--ink);cursor:pointer;margin-left:auto}
.cartbtn[hidden]{display:none}
.cartbtn span{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:var(--brand);color:${brandTxt};font:700 12px/20px var(--body);text-align:center}
.cartbtn.pop{animation:pop .5s cubic-bezier(.34,1.56,.64,1)}
@keyframes pop{40%{transform:scale(1.25)}}
.top nav+.cartbtn{margin-left:8px}
.adminbtn{position:fixed;right:16px;bottom:16px;z-index:9;display:flex;align-items:center;gap:7px;padding:10px 15px;border-radius:999px;border:0;background:var(--ink);color:var(--bg);font:600 13px/1 'Inter',system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 30px -10px rgba(0,0,0,.5)}
.sheet{position:fixed;inset:0;z-index:20;display:flex;justify-content:flex-end;background:rgba(0,0,0,.35);backdrop-filter:blur(4px)}
.sheet[hidden]{display:none}
.sheet-in{width:min(440px,100%);height:100%;overflow:auto;background:var(--bg);color:var(--ink);padding:24px;box-shadow:-20px 0 60px -20px rgba(0,0,0,.4);animation:slide .45s cubic-bezier(.22,1,.36,1)}
@keyframes slide{from{transform:translateX(40px);opacity:0}}
.sheet-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
.sheet-h h3{font-size:26px}
.x{width:38px;height:38px;border-radius:50%;border:0;background:var(--soft);color:var(--ink);font-size:22px;cursor:pointer}
.clist{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.clist li{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:calc(var(--r) + 6px);background:var(--soft)}
.clist small{display:block;opacity:.65;font-size:13px}
.clist .empty{opacity:.7;justify-content:center}
.qty{display:flex;align-items:center;gap:10px;font-weight:700}
.qty button{width:30px;height:30px;border-radius:50%;border:0;background:var(--bg);color:var(--ink);font-size:17px;cursor:pointer}
.ctotal{display:flex;justify-content:space-between;padding:16px 4px;font-size:18px}
.oform{display:grid;gap:10px}
.oform input,.afields input,.sheet label input{width:100%;font:16px var(--body);color:var(--ink);background:var(--bg);border:1px solid color-mix(in srgb,var(--ink) 18%,transparent);border-radius:calc(var(--r) + 6px);padding:12px 14px}
.oform .btn{justify-content:center;border:0;cursor:pointer;font-family:var(--body)}
.done{margin-top:16px;padding:16px;border-radius:calc(var(--r) + 6px);background:var(--soft);display:grid;gap:10px}
.done small{opacity:.7}
.anote{opacity:.7;font-size:14px;margin:0 0 14px}
.atabs{display:flex;gap:6px;margin-bottom:16px;flex-wrap:wrap}
.atabs button{padding:8px 14px;border-radius:999px;border:0;background:var(--soft);color:var(--ink);font:600 14px var(--body);cursor:pointer}
.atabs button[aria-pressed=true]{background:var(--brand);color:${brandTxt}}
#adminBody{display:grid;gap:12px}
.arow{display:grid;grid-template-columns:72px minmax(0,1fr) auto;gap:10px;align-items:start;padding:10px;border-radius:calc(var(--r) + 6px);background:var(--soft)}
.athumb{position:relative;display:block;width:72px;height:72px;border-radius:12px;overflow:hidden;cursor:pointer}
.athumb .noimg{font-size:26px}
.athumb em{position:absolute;inset:auto 0 0;background:rgba(0,0,0,.55);color:#fff;font:600 11px/1.8 var(--body);text-align:center;font-style:normal}
.afields{display:grid;gap:6px}
.afields input{padding:8px 10px;font-size:14px}
.aprice{display:flex;align-items:center;gap:6px;font-weight:700}
.adel{border:0;background:none;color:#c0392b;font:600 13px var(--body);cursor:pointer;padding:6px}
.aorder{display:grid;gap:4px;padding:14px;border-radius:calc(var(--r) + 6px);background:var(--soft)}
.aorder.done{opacity:.55}
.aorder small{opacity:.7}
.aorder .btn{justify-self:start;margin-top:6px}
.aswitch{display:flex!important;align-items:center;gap:10px;font-weight:600}
.aswitch input{width:20px!important;height:20px}
.sheet label{display:grid;gap:6px;font-size:14px;font-weight:600}
.muted{opacity:.7}
@media(max-width:760px){.adminbtn{bottom:62px}}
.social{background:var(--soft)}
.social-head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:12px 40px;margin-bottom:26px}
.social-head h2{font-size:clamp(32px,4vw,48px)}
.social-head p{margin:0;opacity:.75;max-width:26em}
.soc-links{display:flex;flex-wrap:wrap;gap:12px}
.soc{display:inline-flex;align-items:center;gap:10px;padding:13px 20px;border-radius:999px;background:var(--bg);color:var(--ink);text-decoration:none;font-weight:700;box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--ink) 12%,transparent);transition:transform .35s cubic-bezier(.34,1.56,.64,1),background .25s,color .25s}
.soc svg{color:var(--c)}
.soc:hover{transform:translateY(-3px);background:var(--c);color:#fff}
.soc:hover svg{color:#fff}
.soc-empty{margin:0;opacity:.7}
.vids-t{font-size:22px;margin:40px 0 16px}
.vids{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.vid{position:relative;display:block;aspect-ratio:9/16;border:0;padding:0;border-radius:calc(var(--r) * 1.5);overflow:hidden;cursor:pointer;color:#fff;text-decoration:none;background:linear-gradient(160deg,var(--brand),color-mix(in srgb,var(--brand) 40%,#000));transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
.vid:hover{transform:translateY(-6px)}
.vid img{position:absolute;inset:0}
.vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.vid-tt{background:linear-gradient(160deg,#25f4ee,#111 45%,#fe2c55)}
.vid-ig{background:linear-gradient(160deg,#feda75,#d62976 50%,#4f5bd5)}
.vid-fb{background:linear-gradient(160deg,#1877f2,#0b3d91)}
.vid-empty{cursor:default;opacity:.55}
.vid .play{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 10px 30px -8px rgba(0,0,0,.5)}
.vid .play::after{content:"";position:absolute;left:25px;top:19px;border-style:solid;border-width:12px 0 12px 19px;border-color:transparent transparent transparent #111}
.vid span{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;gap:7px;font:700 14px/1.2 var(--body);text-shadow:0 1px 8px rgba(0,0,0,.45)}
@media(max-width:760px){.vids{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}
.credit{display:inline-flex;align-items:center;gap:10px;padding:7px 14px 7px 7px;border-radius:999px;background:var(--soft);text-decoration:none;opacity:1;transition:transform .3s}
.credit:hover{transform:translateY(-2px)}
.credit svg{border-radius:8px;flex:none}
footer{opacity:1}footer .foot>span{opacity:.7}
.contact .findus{display:block;margin-top:44px}
.fu-card{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);border-radius:calc(var(--r) * 1.4);overflow:hidden;background:var(--bg);color:var(--ink);box-shadow:0 30px 60px -30px rgba(0,0,0,.45)}
.fu-text{padding:clamp(24px,4vw,44px);display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:12px}
.fu-k{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--acc)}
.fu-where{font-family:var(--head);font-size:clamp(22px,2.6vw,32px);line-height:1.2;margin:0 0 8px;overflow-wrap:anywhere}
.fu-map{min-height:300px;background:var(--soft)}
.fu-map iframe{display:block;width:100%;height:100%;min-height:300px;border:0;filter:saturate(.9)}
.linkbtn{background:none;border:0;padding:0;font:inherit;color:var(--acc);text-decoration:underline;cursor:pointer}
@media (max-width:760px){.fu-card{grid-template-columns:1fr}.fu-map,.fu-map iframe{min-height:240px}}
</style></head><body>
<header class="top"><div class="w">
<a class="logo" href="#"><i>${a.logo ? `<img src="${a.logo}" alt="">` : esc(initials)}</i>${esc(name)}</a>
<nav><a href="#services">${esc(c.sec)}</a><a href="#gallery">Gallery</a><a href="#about">About</a><a href="#social">Videos</a><a href="#contact">Contact</a></nav>
<button type="button" class="cartbtn" id="cartBtn" aria-label="Open cart" hidden><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.2 11h11l2-8H6.2"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg><span id="cartN">0</span></button>
<a class="btn" href="${waLink}" target="_blank" rel="noopener">${esc(c.cta)}</a>
</div></header>
<main>
<div class="hero"><div class="w">
<div><span class="kick up">${esc(c.label)}${a.city ? ' · ' + esc(a.city) : ''}</span>
<h1 class="up d1">${esc(head)}</h1>
<p class="up d2">${esc(line)}</p>
<div class="cta up d3"><a class="btn" href="${waLink}" target="_blank" rel="noopener">${esc(c.cta)}</a><a class="btn alt" href="#services">See ${esc(c.sec.toLowerCase())}</a></div></div>
<div class="pic up d2">${pic(0, name)}</div>
</div></div>
${facts.length ? `<div class="w"><div class="facts">${facts.map(f => `<div><b>${esc(f[0])}</b>${esc(f[1])}</div>`).join('')}</div></div>` : ''}
<section class="sec" id="services"><div class="w"><h2>${esc(c.sec)}</h2>
<div class="items" id="items"></div></div></section>
<section class="sec" id="gallery" style="padding-top:0"><div class="w"><h2>A look inside</h2>
<div class="gal">${gallery.map((src, i) => src ? `<div><img src="${src}" alt="${esc(name)} photo ${i + 2}"></div>` : `<div>${art(c, i + 1, '')}</div>`).join('')}</div></div></section>
<section class="about" id="about"><div class="w"><h2>About ${esc(name)}</h2>
<p>${esc(line)}${a.who ? ' We proudly serve ' + esc(a.who.charAt(0).toLowerCase() + a.who.slice(1)) + '.' : ''}${a.years && a.years !== 'Just starting' ? ' In business ' + esc(a.years.toLowerCase()) + '.' : ''}</p></div></section>
<section class="social" id="social"><div class="w">
<div class="social-head"><h2>Follow ${esc(name)}</h2><p>See what’s new, watch our latest videos and say hello on social media.</p></div>
<div class="soc-links" id="socLinks"></div>
<h3 class="vids-t">Trending now</h3>
<div class="vids" id="vids"></div>
</div></section>
<section class="contact" id="contact"><div class="w">
<div><h2 style="font-size:clamp(32px,4vw,48px);margin-bottom:16px">Get in touch</h2><p style="opacity:.75;margin:0 0 24px">Send us a message and we’ll get back to you quickly.</p>
<a class="btn wa" href="${waLink}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
<ul class="list">
${a.wa ? `<li><b>WhatsApp</b>${esc(a.wa)}</li>` : ''}
${a.mail ? `<li><b>Email</b>${esc(a.mail)}</li>` : ''}
${ig ? `<li><b>Instagram</b>@${esc(ig)}</li>` : ''}
${a.addr ? `<li><b>Address</b>${esc(a.addr)}</li>` : ''}
${a.city ? `<li><b>Location</b>${esc(a.city)}</li>` : ''}
${a.hours ? `<li><b>Hours</b>${esc(a.hours)}</li>` : ''}
</ul></div><div class="w findus" id="findUs" hidden></div></section>
</main>
<footer><div class="w foot"><span>© ${new Date().getFullYear()} ${esc(name)}</span>
<a class="credit" href="https://getseensite.com" target="_blank" rel="noopener" aria-label="Website designed by getseensite.com"><svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#1d1d1f"/><ellipse cx="22" cy="28" rx="8" ry="10" fill="#fff"/><ellipse cx="42" cy="28" rx="8" ry="10" fill="#fff"/><circle cx="24" cy="29" r="4.2" fill="#0071e3"/><circle cx="44" cy="29" r="4.2" fill="#0071e3"/><path d="M24 45c5 4 11 4 16 0" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg><span>Website designed by <b>getseensite.com</b></span></a>
</div></footer>
<div class="badge">Free sample made by <b>Get Seen Site</b></div>
<button type="button" class="adminbtn" id="adminBtn"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>Owner admin</button>
<aside class="sheet" id="cart" hidden aria-label="Your cart"><div class="sheet-in">
<div class="sheet-h"><h3>Your cart</h3><button type="button" class="x" data-close aria-label="Close">×</button></div>
<ul class="clist" id="cartList"></ul>
<div class="ctotal"><span>Total</span><b id="cartTotal"></b></div>
<form id="orderForm" class="oform"><input name="n" required placeholder="Your name" autocomplete="name"><input name="p" required placeholder="Phone or WhatsApp" type="tel" autocomplete="tel"><input name="a" required placeholder="Delivery address, or write Pickup"><button class="btn" type="submit">Place order</button></form>
<div class="done" id="done" hidden></div>
</div></aside>
<aside class="sheet" id="admin" hidden aria-label="Owner admin"><div class="sheet-in">
<div class="sheet-h"><h3>Owner admin</h3><button type="button" class="x" data-close aria-label="Close">×</button></div>
<p class="anote">This is how ${esc(name)} updates the site without a designer. On the finished site this page is private, behind your password.</p>
<div class="atabs" role="group"><button type="button" data-tab="items">Items and prices</button><button type="button" data-tab="orders">Orders</button><button type="button" data-tab="social">Social and videos</button><button type="button" data-tab="settings">Settings</button></div>
<div id="adminBody"></div>
</div></aside>
<script>(${sampleRuntime.toString()})(${js(sampleData(a, c, name, wa, photos, tags))});</script>
</body></html>`;
}

const DEMOS = [
  {cat:'food',name:"Ada's Kitchen",line:'Home-style jollof, small chops and party trays, delivered hot.',city:'Abuja, Nigeria',hours:'Mon to Sat, 9am to 8pm',pal:'sunset',mood:'friendly',tags:['Jollof rice','Small chops','Party trays','Office lunch'],url:'adaskitchen.com'},
  {cat:'salon',name:'Crown & Co Studio',line:'Braids, silk presses and bridal glam in a calm, luxury studio.',city:'London, UK',hours:'Tue to Sun, 10am to 7pm',pal:'noir',mood:'elegant',tags:['Knotless braids','Silk press','Bridal glam','Wig install'],url:'crownandco.studio'},
  {cat:'pro',name:'Okafor Consulting',line:'Tax, accounting and company set-up for growing businesses.',city:'Lagos, Nigeria',hours:'Mon to Fri, 8am to 5pm',pal:'cobalt',mood:'bold',tags:['Tax filing','Bookkeeping','Company registration','Advisory'],url:'okaforconsulting.com'}
];

window.GS = {CATS, PALETTES, MOODS, DEMOS, build, esc};
})();
