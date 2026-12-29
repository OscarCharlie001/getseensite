{
/* ---------- Settings Obi can change ---------- */
const CONFIG = {
  tagline: 'Get seen on every screen.',
  highlight: 'seen',            // word in the tagline drawn in blue
  studioEmail: 'info@getseensite.com', // where customer requests are sent (email only)
  // A "round" of changes = one list of changes sent together. Extra rounds are charged at extraRound.
  extraRound: {ngn: 20000, usd: 20},
  plans: [
    {id:'starter',name:'Starter',ngn:120000,usd:120,rounds:1,blurb:'A one-page site that gets you found.',items:['One page: about, services, photos','WhatsApp button and contact form','Owner admin to update prices, items and photos','Social links and your trending videos','Listed on Google','Mobile friendly']},
    {id:'business',name:'Business',ngn:250000,usd:250,rounds:2,pop:true,blurb:'A full site for a growing business.',items:['Up to 5 pages','Add to cart, orders or bookings','Owner admin to add items yourself','Google Business Profile set up','Basic SEO so people find you']},
    {id:'shop',name:'Online shop',ngn:450000,usd:450,rounds:3,blurb:'Sell online, day and night.',items:['Product pages and add to cart','Online checkout and WhatsApp orders','Owner admin for products, stock and orders','Training to run it yourself']}
  ],
  faqs: [
    ['How does the free sample work?','You answer six questions, add photos from your phone, and a one-page sample appears in your browser. There is no payment and no sign-up to see it. If you like it, you pick a plan and email info@getseensite.com to finish and launch it.'],
    ['Who is this for?','Small businesses anywhere, including salons, restaurants, shops, law firms, schools, clinics, churches, gyms and similar local businesses. Prices are shown in Naira and US dollars.'],
    ['Is the sample really free?','Yes. You answer the questions, add photos and see your sample site straight away. You only pay if you want us to finish it and put it online.'],
    ['Do I own my website?','Yes. Your web address and hosting are registered in your name and paid at cost, so you keep full control.'],
    ['How long does it take?','Most sites go live in 3 to 7 days after the first payment, including one round of changes.'],
    ['How do I pay?','Half before we start building and half before your site goes live. Nigerian clients can pay in Naira by bank transfer.'],
    ['Do you work with businesses outside Nigeria?','Yes. We build for small businesses anywhere, and prices are shown in US dollars too.'],
    ['What do I need to get started?','Your business name, a few lines about what you do, some photos from your phone and a WhatsApp number. That’s enough for your sample.'],
    ['How many changes are included?','Each plan includes set rounds of changes: Starter 1, Business 2 and Online shop 3. A round is one list of changes sent together within 7 days of seeing your site. Extra rounds cost ₦20,000 ($20) each.'],
    ['Why are changes limited?','So every client gets their site on time. Your free sample is your brief: you approve the content and look before we build, and we build exactly that. Small updates like prices, items and photos you can make yourself any time in your owner admin.'],
    ['Can I update my site myself?','Yes. Every site comes with a private owner admin where you add items, change prices, swap photos and see orders, without waiting for us.'],
    ['Can customers order from my site?','Yes, on Business and Online shop. Customers add items to a cart and send their order. You see it in your owner admin and on WhatsApp, and online payment can be switched on.']
  ]
};
const {CATS, PALETTES, MOODS, DEMOS, build, esc} = window.GS;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const fmt = (n, cur) => cur === 'usd' ? '$' + n.toLocaleString('en-US') : '₦' + n.toLocaleString('en-NG');
$('#yr').textContent = new Date().getFullYear();

/* ---------- Motion libraries: GSAP (+ScrollTrigger, SplitText) and Lenis ---------- */
const G = window.gsap, ST = window.ScrollTrigger, Split = window.SplitText;
const motion = !!(G && ST) && !reduce;
if (G) G.registerPlugin(...[ST, Split].filter(Boolean));
const refresh = () => { if (motion) requestAnimationFrame(() => ST.refresh()); };

/* ---------- Headline ---------- */
const h1 = $('#tagline');
h1.innerHTML = CONFIG.tagline.split(' ').map(w =>
  w.toLowerCase().replace(/[^a-z]/g, '') === CONFIG.highlight ? `<span class="hl">${esc(w)}</span>` : esc(w)
).join(' ');

/* ---------- Smooth scrolling with Lenis ---------- */
let lenis = null;
if (motion && window.Lenis) {
  lenis = new Lenis({lerp: .085, smoothWheel: true, wheelMultiplier: 1});
  lenis.on('scroll', ST.update);
  G.ticker.add((t) => lenis.raf(t * 1000));
  G.ticker.lagSmoothing(0);
}
const scrollToEl = (el) => {
  if (lenis) lenis.scrollTo(el, {offset: -56, duration: 1.4});
  else el.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'});
};
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href'), t = id === '#top' ? document.body : $(id);
  if (!t) return;
  e.preventDefault();
  scrollToEl(t);
  if (a.classList.contains('skip')) { const f = $('[role=radio],input,button', t); f && f.focus({preventScroll: true}); }
});
$('#claimDlg').addEventListener('close', () => lenis && lenis.start());

/* ---------- Nav ---------- */
const nav = $('.nav');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 8), {passive: true});

/* ---------- Seenie the mascot ---------- */
window.Seenie.init();
const dock = $('#dock');
dock.addEventListener('click', () => scrollToEl($('#build')));
const seen = new Map();
const dockIO = new IntersectionObserver((es) => {
  es.forEach(e => seen.set(e.target, e.isIntersecting));
  dock.classList.toggle('show', ![...seen.values()].some(Boolean));
});
['.mascot-hero', '.mascot-final'].forEach(s => dockIO.observe($(s)));

/* ---------- Hero entrance (blur-in letters, in the style of React Bits) ---------- */
if (motion) {
  const tl = G.timeline({defaults: {ease: 'expo.out'}});
  tl.from('.mascot-hero', {y: 50, scale: .5, opacity: 0, duration: 1.6, ease: 'elastic.out(1,.55)'}, 0);
  if (Split) {
    const sp = Split.create(h1, {type: 'words,chars', wordsClass: 'word', charsClass: 'char'});
    tl.from(sp.chars, {yPercent: 70, opacity: 0, filter: 'blur(14px)', duration: 1.2, stagger: .022}, .2);
  }
  tl.from(['.kicker', '.lede', '.hero .row', '.fine'], {y: 26, opacity: 0, duration: 1.1, stagger: .09}, .35);
}

/* ---------- Showcase: devices rise and straighten as you scroll (Apple style) ---------- */
if (motion) {
  const mm = G.matchMedia();
  mm.add('(min-width: 768px)', () => {
    G.fromTo('.devices', {scale: .72, rotationX: 26, y: 70, transformPerspective: 1600, transformOrigin: '50% 100%'},
      {scale: 1, rotationX: 0, y: 0, ease: 'none', scrollTrigger: {trigger: '#showcase', start: 'top bottom', end: 'top 60px', scrub: 1}});
    const tl = G.timeline({scrollTrigger: {trigger: '#showcase', start: 'top 52px', end: '+=70%', scrub: 1, pin: true, anticipatePin: 1}});
    tl.from('.phone', {xPercent: 60, rotationY: -35, opacity: 0, transformPerspective: 1200, ease: 'power2.out'})
      .from('.cap', {y: 40, opacity: 0, stagger: .3, ease: 'power2.out'}, '-=.2');
  });
  mm.add('(max-width: 767px)', () => {
    G.from('.devices', {y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: {trigger: '#showcase', start: 'top 85%'}});
  });
}

/* ---------- Marquee that speeds up with your scroll (React Bits ScrollVelocity) ---------- */
const track = $('#track');
if (motion) {
  let x = 0, half = 0, dir = 1, on = true;
  const measure = () => { half = track.scrollWidth / 2; };
  measure(); addEventListener('resize', measure);
  document.fonts && document.fonts.ready.then(measure);
  new IntersectionObserver(([e]) => { on = e.isIntersecting; }).observe(track);
  G.ticker.add((t, dt) => {
    if (!on || !half) return;
    const v = lenis ? lenis.velocity : 0;
    if (Math.abs(v) > .5) dir = v > 0 ? 1 : -1;
    x -= (55 + Math.min(Math.abs(v) * 45, 1100)) * dt / 1000 * dir;
    if (x <= -half) x += half;
    if (x > 0) x -= half;
    track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
  });
} else if (!reduce) document.documentElement.classList.add('css-tick');

/* ---------- Statement lights up word by word (React Bits ScrollReveal) ---------- */
if (motion && Split) {
  const sp = Split.create('#say', {type: 'words', wordsClass: 'word'});
  $$('#say .grad .word').forEach(w => w.classList.add('grad'));
  G.fromTo(sp.words, {opacity: .14}, {opacity: 1, ease: 'none', stagger: .08,
    scrollTrigger: {trigger: '#say', start: 'top 80%', end: 'bottom 45%', scrub: true}});
}

/* ---------- Numbers count up (React Bits CountUp) ---------- */
$$('.count').forEach(el => {
  if (!motion) return;
  const to = +el.dataset.to, o = {v: +(el.dataset.from || 0)};
  el.textContent = o.v;
  ST.create({trigger: el, start: 'top 88%', once: true, onEnter: () =>
    G.to(o, {v: to, duration: to > 9 ? 2.2 : 1.4, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); }})});
});

/* ---------- Sections fade up as they arrive ---------- */
if (motion) {
  G.set('.up', {opacity: 0, y: 44});
  ST.batch('.up', {start: 'top 90%', once: true, onEnter: (b) =>
    G.to(b, {opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .1, overwrite: 'auto'})});
}

/* ---------- Glowing card edges follow the pointer (21st.dev glowing effect) ---------- */
const glows = $$('.glow');
document.addEventListener('pointermove', (e) => {
  for (const el of glows) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) continue;
    el.style.setProperty('--x', (e.clientX - r.left) + 'px');
    el.style.setProperty('--y', (e.clientY - r.top) + 'px');
  }
}, {passive: true});

/* ---------- Tilted cards and magnetic buttons (React Bits TiltedCard, Magnet) ---------- */
if (motion && fine) {
  $$('.tilt').forEach(el => {
    G.set(el, {transformPerspective: 1000});
    const rx = G.quickTo(el, 'rotationX', {duration: .7, ease: 'power3'});
    const ry = G.quickTo(el, 'rotationY', {duration: .7, ease: 'power3'});
    const sc = G.quickTo(el, 'scale', {duration: .7, ease: 'power3'});
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      rx(-((e.clientY - r.top) / r.height - .5) * 10); ry(((e.clientX - r.left) / r.width - .5) * 12); sc(1.02);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); sc(1); });
  });
  let mag = null;
  document.addEventListener('pointermove', (e) => {
    const b = e.target.closest?.('.mag');
    if (mag && mag !== b) G.to(mag, {x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.4)', overwrite: 'auto'});
    mag = b;
    if (!b) return;
    const r = b.getBoundingClientRect(), cx = r.left + r.width / 2 - (+G.getProperty(b, 'x') || 0), cy = r.top + r.height / 2 - (+G.getProperty(b, 'y') || 0);
    G.to(b, {x: (e.clientX - cx) * .22, y: (e.clientY - cy) * .32, duration: .45, ease: 'power3', overwrite: 'auto'});
  }, {passive: true});
}

/* ---------- Sparks on click (React Bits ClickSpark) ---------- */
if (motion) {
  const cv = $('#sparks'), cx = cv.getContext('2d'), sparks = [];
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  addEventListener('pointerdown', (e) => {
    const t = performance.now();
    for (let i = 0; i < 9; i++) sparks.push({x: e.clientX, y: e.clientY, a: i / 9 * Math.PI * 2, t});
  }, {passive: true});
  G.ticker.add(() => {
    if (!sparks.length) return;
    const now = performance.now();
    cx.clearRect(0, 0, innerWidth, innerHeight);
    cx.strokeStyle = '#2997ff'; cx.lineWidth = 2; cx.lineCap = 'round';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i], p = (now - s.t) / 450;
      if (p >= 1) { sparks.splice(i, 1); continue; }
      const e = 1 - Math.pow(1 - p, 3), d = 8 + e * 26, len = 10 * (1 - e);
      cx.globalAlpha = 1 - p;
      cx.beginPath();
      cx.moveTo(s.x + Math.cos(s.a) * d, s.y + Math.sin(s.a) * d);
      cx.lineTo(s.x + Math.cos(s.a) * (d + len), s.y + Math.sin(s.a) * (d + len));
      cx.stroke();
    }
    cx.globalAlpha = 1;
  });
}
if (motion && document.fonts) document.fonts.ready.then(refresh);

/* ---------- Showcase screens: real sites from the generator, cycling ---------- */
const fA = $('#demoA'), fB = $('#demoB'), fP = $('#demoP');
const fit = () => {
  const s = $('.frames').clientWidth / 1280;
  [fA, fB].forEach(f => { f.style.transform = `scale(${s})`; });
  const ph = $('.phone'), pad = parseFloat(getComputedStyle(ph).paddingLeft) || 0;
  fP.style.transform = `scale(${(ph.clientWidth - pad * 2) / 390})`;
};
const fitRO = new ResizeObserver(fit);
fitRO.observe($('.frames')); fitRO.observe($('.phone'));
let di = 0, front = fA;
const showDemo = (i) => {
  const d = DEMOS[i], html = build(d);
  const back = front === fA ? fB : fA;
  back.srcdoc = html; fP.srcdoc = html;
  back.onload = () => { back.style.opacity = 1; front.style.opacity = 0; front = back; $('#demoUrl').textContent = d.url; };
};
fA.srcdoc = build(DEMOS[0]); fP.srcdoc = fA.srcdoc; fB.style.opacity = 0;
if (!reduce) setInterval(() => { if (!document.hidden) { di = (di + 1) % DEMOS.length; showDemo(di); } }, 5200);

/* ---------- Builder ---------- */
const KEY = 'gs-draft-v1';
const STEPS = ['Business', 'About', 'Services', 'Contact', 'Photos', 'Look'];
const blank = () => ({cat: '', name: '', line: '', years: '', tags: [], who: '', city: '', wa: '', ig: '', tt: '', fb: '', yt: '', vids: ['', '', '', ''], mail: '', hours: '', addr: '', lat: null, lng: null, photos: [], logo: '', pal: 'cobalt', mood: 'elegant'});
let A = blank(), step = 0;
try { Object.assign(A, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(A)); }
  catch (e) { try { localStorage.setItem(KEY, JSON.stringify({...A, photos: [], logo: ''})); } catch (e2) {} }
};
const fields = {name: '#bName', line: '#bLine', years: '#bYears', who: '#bWho', city: '#bCity', wa: '#bWa', ig: '#bIg', tt: '#bTt', fb: '#bFb', yt: '#bYt', mail: '#bMail', hours: '#bHours', addr: '#bAddr'};
Object.entries(fields).forEach(([k, s]) => {
  const el = $(s); el.value = A[k] || '';
  el.addEventListener('input', () => { A[k] = el.value; save(); });
});

const radios = (box, items, key, html) => {
  box.innerHTML = items.map(it => `<button type="button" role="radio" class="${box.id.slice(0, -1)}" data-v="${it.id}" aria-checked="${A[key] === it.id}">${html(it)}</button>`).join('');
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[role=radio]'); if (!b) return;
    A[key] = b.dataset.v; save();
    $$('[role=radio]', box).forEach(x => x.setAttribute('aria-checked', x === b));
    if (key === 'cat') { renderSugs(); setTimeout(() => go(1), 260); }
  });
  box.addEventListener('keydown', (e) => {
    if (!/Arrow/.test(e.key)) return;
    const all = $$('[role=radio]', box), i = all.indexOf(document.activeElement);
    const n = all[(i + (/Right|Down/.test(e.key) ? 1 : -1) + all.length) % all.length];
    n.focus(); e.preventDefault();
  });
};
radios($('#cats'), CATS, 'cat', c => `${c.icon}<span>${esc(c.label)}<br><small>${esc(c.ex)}</small></span>`);
radios($('#pals'), PALETTES, 'pal', p => `<span class="sw"><i style="background:${p.bg}"></i><i style="background:${p.brand}"></i><i style="background:${p.accent}"></i><i style="background:${p.ink}"></i></span>${esc(p.name)}`);
radios($('#moods'), MOODS, 'mood', m => `<b style="font-family:${m.font};font-weight:${m.hw}">${esc(m.name)}</b><span>${esc(m.desc)}</span>`);
const moodFonts = document.createElement('link');
moodFonts.rel = 'stylesheet';
moodFonts.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=Archivo:wght@800&family=Fredoka:wght@600&display=swap';
document.head.append(moodFonts);

// Services tags
const renderTags = () => {
  $('#tags').innerHTML = A.tags.map((t, i) => `<span class="tag">${esc(t)}<button type="button" data-i="${i}" aria-label="Remove ${esc(t)}">×</button></span>`).join('');
  renderSugs();
};
const renderSugs = () => {
  const c = CATS.find(c => c.id === A.cat);
  $('#sugs').innerHTML = (c ? c.sug : []).filter(s => !A.tags.includes(s)).map(s => `<button type="button" class="sug">+ ${esc(s)}</button>`).join('');
};
const addTag = (t) => {
  t = t.trim(); if (!t || A.tags.includes(t)) return;
  if (A.tags.length >= 6) { $('#err').textContent = 'Six is the most for your sample. Remove one to add another.'; return; }
  A.tags.push(t); save(); renderTags();
};
$('#tags').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { A.tags.splice(+b.dataset.i, 1); save(); renderTags(); } });
$('#sugs').addEventListener('click', (e) => { const b = e.target.closest('.sug'); if (b) addTag(b.textContent.replace(/^\+ /, '')); });
$('#tagInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(e.target.value); e.target.value = ''; } });
$('#tagAdd').addEventListener('click', () => { addTag($('#tagInput').value); $('#tagInput').value = ''; });
renderTags();

// Photos: shrunk on the device before use
const shrink = (file, max, type = 'image/jpeg') => new Promise((res, rej) => {
  const fr = new FileReader();
  fr.onerror = rej;
  fr.onload = () => {
    const im = new Image();
    im.onerror = rej;
    im.onload = () => {
      const s = Math.min(1, max / Math.max(im.width, im.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s);
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      res(cv.toDataURL(type, .82));
    };
    im.src = fr.result;
  };
  fr.readAsDataURL(file);
});
const renderThumbs = () => {
  $('#thumbs').innerHTML = A.photos.map((p, i) => `<li><img src="${p}" alt="Photo ${i + 1}"><button type="button" data-i="${i}" aria-label="Remove photo ${i + 1}">×</button></li>`).join('');
};
const addFiles = async (files) => {
  const imgs = [...files].filter(f => f.type.startsWith('image/'));
  for (const f of imgs) {
    if (A.photos.length >= 6) { $('#err').textContent = 'Six photos is the most for your sample.'; break; }
    try { A.photos.push(await shrink(f, 1400)); renderThumbs(); } catch (e) { $('#err').textContent = 'One photo could not be read. Try a JPG or PNG.'; }
  }
  save();
};
$('#photoIn').addEventListener('change', (e) => { addFiles(e.target.files); e.target.value = ''; });
const drop = $('#drop');
['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', (e) => addFiles(e.dataTransfer.files));
$('#thumbs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { A.photos.splice(+b.dataset.i, 1); save(); renderThumbs(); } });
$('#logoIn').addEventListener('change', async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try { A.logo = await shrink(f, 400, 'image/png'); $('#logoName').textContent = 'Logo added: ' + f.name; save(); } catch (err) {}
});
renderThumbs();
if (A.logo) $('#logoName').textContent = 'Logo added';

// Trending video links
if (!Array.isArray(A.vids)) A.vids = ['', '', '', ''];
$$('[data-vid]').forEach(el => {
  el.value = A.vids[+el.dataset.vid] || '';
  el.addEventListener('input', () => { A.vids[+el.dataset.vid] = el.value.trim(); save(); });
});


// ---------- Map pin: search, tap or use current location (Leaflet + free map tiles, loaded only on the Contact step) ----------
window.GSMap = (() => {
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  let map, pin, loading, busy = false;
  const cap = () => $('#pickCap');
  const caption = () => {
    const where = [A.addr.trim(), A.city.trim()].filter(Boolean).join(', ');
    cap().innerHTML = A.lat != null ? `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 22s7-6.6 7-12.5A7 7 0 0 0 5 9.5C5 15.4 12 22 12 22Z" fill="#0071e3"/><circle cx="12" cy="9.5" r="2.6" fill="#fff"/></svg><span><b>Find us at</b> ${esc(where || 'your pinned location')}</span>` : '<span>No pin yet. Your site will use your address to show the map.</span>';
  };
  const load = () => loading || (loading = new Promise((res, rej) => {
    if (window.L) return res(window.L);
    const css = document.createElement('link');
    Object.assign(css, {rel: 'stylesheet', href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', integrity: 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=', crossOrigin: ''});
    const js = document.createElement('script');
    Object.assign(js, {src: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', integrity: 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=', crossOrigin: ''});
    js.onload = () => window.L ? res(window.L) : rej(); js.onerror = rej;
    setTimeout(rej, 9000);
    document.head.append(css, js);
  }));
  const icon = () => L.divIcon({className: 'gs-pin', html: '<i></i>', iconSize: [34, 44], iconAnchor: [17, 42]});
  const setPin = (lat, lng, zoom, look = true) => {
    A.lat = +(+lat).toFixed(6); A.lng = +(+lng).toFixed(6); save();
    if (map) {
      if (!pin) { pin = L.marker([A.lat, A.lng], {icon: icon(), draggable: true}).addTo(map); pin.on('dragend', () => { const p = pin.getLatLng(); setPin(p.lat, p.lng, null); }); }
      else pin.setLatLng([A.lat, A.lng]);
      if (zoom) map.flyTo([A.lat, A.lng], zoom, {duration: reduce ? 0 : 1.1});
    }
    caption();
    if (look) reverse();
  };
  const geo = async (url) => { const r = await fetch(url, {headers: {'Accept-Language': 'en'}}); if (!r.ok) throw 0; return r.json(); };
  // Fills the address box from the pin, only when the box is empty
  const reverse = async () => {
    if (A.addr.trim()) return;
    try {
      const j = await geo(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${A.lat}&lon=${A.lng}`);
      const a = j.address || {};
      const line = [[a.house_number, a.road].filter(Boolean).join(' '), a.suburb || a.neighbourhood || a.quarter].filter(Boolean).join(', ');
      if (line && !A.addr.trim()) { A.addr = line; $('#bAddr').value = line; save(); caption(); }
    } catch (e) {}
  };
  const find = async (q) => {
    q = (q || '').trim(); if (!q || busy) return;
    busy = true; $('#mapGo').disabled = true; $('#mapRes').innerHTML = '<li class="muted">Searching…</li>';
    try {
      const j = await geo('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=' + encodeURIComponent(q));
      if (!j.length) $('#mapRes').innerHTML = '<li class="muted">No match. Try a nearby landmark or your area, or tap the map.</li>';
      else {
        $('#mapRes').innerHTML = j.map((r, i) => `<li><button type="button" data-i="${i}">${esc(r.display_name)}</button></li>`).join('');
        $('#mapRes').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const r = j[+b.dataset.i]; $('#mapRes').innerHTML = ''; setPin(r.lat, r.lon, 17, false); };
        if (j.length === 1) { $('#mapRes').innerHTML = ''; setPin(j[0].lat, j[0].lon, 17, false); }
      }
    } catch (e) { $('#mapRes').innerHTML = '<li class="muted">Search isn’t available right now. Tap the map to place your pin instead.</li>'; }
    busy = false; $('#mapGo').disabled = false;
  };
  const open = async () => {
    caption();
    if (map) { setTimeout(() => map.invalidateSize(), 60); return; }
    $('#pickMap').classList.add('loading');
    try { await load(); } catch (e) {
      $('#pickMap').classList.remove('loading'); $('#pickMap').classList.add('off');
      $('#pickMap').textContent = 'The map couldn’t load here. Type your address above and your site will still show it on a map.';
      return;
    }
    $('#pickMap').classList.remove('loading');
    const has = A.lat != null;
    map = L.map('pickMap', {zoomControl: true, scrollWheelZoom: false}).setView(has ? [A.lat, A.lng] : [9.0765, 7.3986], has ? 16 : 6);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {maxZoom: 19, subdomains: 'abcd', attribution: '&copy; OpenStreetMap contributors &copy; CARTO'}).addTo(map);
    map.on('click', (e) => setPin(e.latlng.lat, e.latlng.lng, null));
    if (has) setPin(A.lat, A.lng, null, false);
    else if (A.addr.trim() || A.city.trim()) find([A.addr, A.city].filter(Boolean).join(', '));
    setTimeout(() => map.invalidateSize(), 80);
  };
  $('#mapGo').addEventListener('click', () => find($('#mapQ').value));
  $('#mapQ').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); find($('#mapQ').value); } });
  $('#mapMe').addEventListener('click', () => {
    if (!navigator.geolocation) { cap().textContent = 'Your browser can’t share your location. Search or tap the map instead.'; return; }
    cap().textContent = 'Finding you…';
    navigator.geolocation.getCurrentPosition((p) => setPin(p.coords.latitude, p.coords.longitude, 17), () => { cap().textContent = 'Location wasn’t shared. Search or tap the map instead.'; }, {enableHighAccuracy: true, timeout: 10000});
  });
  $('#bAddr').addEventListener('input', caption);
  return {open, find: (q) => { if (map) find(q); }};
})();

// Step navigation
const sets = $$('.step'), crumbs = $('#crumbs');
const check = (i) => {
  if (i === 0 && !A.cat) return 'Pick the closest match to carry on.';
  if (i === 1 && !A.name.trim()) return 'Add your business name to carry on.';
  if (i === 3 && !A.wa.trim() && !A.mail.trim()) return 'Add a WhatsApp number or an email so customers can reach you.';
  return '';
};
const go = (i) => {
  const msg = i > step ? check(step) : '';
  $('#err').textContent = msg;
  if (msg) return;
  step = Math.max(0, Math.min(i, STEPS.length - 1));
  sets.forEach((s, k) => s.hidden = k !== step);
  crumbs.innerHTML = STEPS.map((s, k) => `<li class="${k === step ? 'on' : k < step ? 'done' : ''}">${s}</li>`).join('');
  $('#progBar').style.width = ((step + 1) / (STEPS.length + 1) * 100) + '%';
  $('#back').style.visibility = step ? 'visible' : 'hidden';
  if (step === 3) window.GSMap?.open();
  $('#next').textContent = step === STEPS.length - 1 ? 'Build my free site' : 'Next';
  const first = $('input,textarea,[role=radio][aria-checked=true],[role=radio]', sets[step]);
  if (first && document.activeElement !== document.body) first.focus({preventScroll: true});
};
$('#next').addEventListener('click', () => step === STEPS.length - 1 ? generate() : go(step + 1));
$('#back').addEventListener('click', () => go(step - 1));
$('#wform').addEventListener('submit', (e) => e.preventDefault());
go(0);

// ---------- AI logo ideas: simple marks drawn from the business name, colours and feel ----------
const LOGO = (() => {
  const FONT = {elegant: ["Georgia,'Times New Roman',serif", 600], bold: ["'Arial Black','Helvetica Neue',Arial,sans-serif", 900], friendly: ["'Trebuchet MS',Verdana,sans-serif", 700]};
  const ini = (n) => { const w = n.replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/).filter(x => !/^(and|the|of|by)$/i.test(x)); return ((w[0] || 'G')[0] + (w[1] ? w[1][0] : '')).toUpperCase(); };
  const inner = (icon) => (icon.match(/<svg[^>]*>([\s\S]*)<\/svg>/) || [, ''])[1];
  const svg = (body) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${body}</svg>`);
  const txt = (t, x, y, size, fill, f, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="${f[0].replace(/"/g, "'")}" font-weight="${f[1]}" font-size="${size}" fill="${fill}" ${extra}>${esc(t)}</text>`;
  const ico = (icon, x, y, s, color) => `<g transform="translate(${x - 12 * s} ${y - 12 * s}) scale(${s})" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner(icon)}</g>`;
  const make = (round = 0) => {
    const c = CATS.find(x => x.id === A.cat) || CATS[CATS.length - 1];
    const base = PALETTES.find(x => x.id === A.pal) || PALETTES[0];
    const others = PALETTES.filter(x => x !== base);
    const p = round ? others[(round - 1) % others.length] : base;
    const f = FONT[A.mood] || FONT.elegant, I2 = ini(A.name), I1 = I2[0];
    const b = p.brand, a = p.accent, k = p.dark ? '#0f0f12' : p.ink, light = p.dark ? '#f5f1e8' : '#fff';
    const sz = I2.length > 1 ? 82 : 104;
    return [
      svg(`<circle cx="100" cy="100" r="92" fill="${b}"/><circle cx="100" cy="100" r="78" fill="none" stroke="${a}" stroke-width="3" opacity=".9"/>${txt(I2, 100, 104, sz, light, f, 'letter-spacing="2"')}`),
      svg(`<rect x="10" y="10" width="180" height="180" rx="48" fill="${b}"/>${ico(c.icon, 100, 100, 4.6, light)}<circle cx="156" cy="44" r="12" fill="${a}"/>`),
      svg(`<circle cx="100" cy="100" r="84" fill="none" stroke="${b}" stroke-width="12"/>${txt(I2, 100, 104, sz * .9, k, f)}<circle cx="100" cy="16" r="10" fill="${a}"/>`),
      svg(`<path d="M100 8 178 42v58c0 46-33 80-78 92C55 180 22 146 22 100V42Z" fill="${a}"/><path d="M100 24 164 52v48c0 38-27 66-64 77C63 166 36 138 36 100V52Z" fill="${b}"/>${txt(I1, 100, 108, 96, light, f)}`),
      svg(`<defs><clipPath id="q"><rect x="10" y="10" width="180" height="180" rx="36"/></clipPath></defs><g clip-path="url(#q)"><rect width="200" height="200" fill="${b}"/><path d="M200 0V200H0Z" fill="${a}"/></g>${txt(I1, 100, 104, 130, light, f, 'stroke="' + b + '" stroke-width="2"')}`),
      svg(`<circle cx="100" cy="100" r="92" fill="${p.soft}"/>${ico(c.icon, 100, 72, 3.2, b)}${txt(I2, 100, 142, 44, k, f, 'letter-spacing="6"')}`)
    ];
  };
  return {make};
})();

// ---------- AI assist: a small helper under every builder question ----------
// Writes suggestions on the device from the answers given so far. No data leaves the page.
// A live AI model can be plugged in later by replacing AI.write(field) with a call to a server.
const AI = (() => {
  const C = () => CATS.find(c => c.id === A.cat) || null;
  const pick = (k, list) => { const n = (AI_N[k] = (AI_N[k] ?? -1) + 1); return list[n % list.length]; };
  const AI_N = {};
  const town = () => (A.city || '').split(',')[0].trim();
  const low = (s) => /^[A-Z]{2,}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
  const list = (a) => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const fit = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;]$/, '') + '.';
  const D = {
    salon: {names: ['Glow Studio', 'Crown and Curls', 'Luxe Beauty Bar', 'The Style Room', 'Radiance Salon', '{T} Beauty Lounge'], gain: 'so you leave looking and feeling your best',
      who: ['Brides, busy professionals and anyone with a big day ahead', 'Students and young professionals who love a fresh look', 'Men and women who want a clean, reliable salon'],
      hours: ['Tue to Sat, 9am to 7pm', 'Mon to Sat, 8am to 8pm'], pics: ['Your salon chairs and mirrors', 'Before and after shots of real clients', 'A close-up of your best hairstyle or nails', 'You and your team at work'], look: [['berry', 'elegant'], ['noir', 'elegant']]},
    food: {names: ['{T} Kitchen', "Mama's Pot", 'Spice Route Kitchen', 'Golden Plate', 'The Jollof Spot', 'Taste of Home'], gain: 'made fresh and delivered hot',
      who: ['Busy families, offices and party hosts', 'Office workers who want a hot lunch fast', 'Anyone planning a wedding, birthday or office party'],
      hours: ['Mon to Sun, 10am to 9pm', 'Mon to Sat, 8am to 8pm'], pics: ['Your best dish, shot from above in daylight', 'Party trays or packs ready for delivery', 'Your kitchen or counter, clean and bright', 'Happy customers or your team cooking'], look: [['sunset', 'friendly'], ['forest', 'bold']]},
    shop: {names: ['Thread and Style', 'The Closet {T}', 'Urban Thread', 'Chic Corner', 'Style Haven', 'Luxe Finds'], gain: 'with quality pieces at fair prices',
      who: ['Stylish women and men who love good quality', 'Online shoppers who want fast delivery', 'Gift buyers looking for something special'],
      hours: ['Mon to Sat, 9am to 8pm', 'Open online 24/7, store Mon to Sat 10am to 7pm'], pics: ['Your best sellers on a plain background', 'Someone wearing or using your products', 'Your shop front or display shelves', 'Packaging ready to ship'], look: [['noir', 'elegant'], ['berry', 'bold']]},
    pro: {names: ['{T} Advisory', 'Clearpath Consulting', 'Summit Partners', 'Trustline Associates', 'Keystone Advisory', 'Bright Ledger'], gain: 'with clear advice you can trust',
      who: ['Small business owners and startups', 'Families and individuals who need trusted advice', 'Companies that need reliable support'],
      hours: ['Mon to Fri, 8am to 5pm', 'Mon to Fri, 9am to 6pm, Sat by appointment'], pics: ['A friendly professional photo of you', 'Your office or meeting room', 'Your team together', 'You with a client (with their permission)'], look: [['cobalt', 'bold'], ['ocean', 'elegant']]},
    school: {names: ['Bright Minds Academy', 'Little Stars School', 'Future Leaders Academy', 'Smart Start Tutors', 'Wise Owl Learning', '{T} Learning Hub'], gain: 'helping every learner reach their best',
      who: ['Parents who want the best start for their children', 'Students preparing for exams', 'Working adults learning new skills'],
      hours: ['Mon to Fri, 7:30am to 3pm', 'Mon to Sat, 9am to 6pm'], pics: ['Your classrooms, bright and tidy', 'Pupils learning or playing (with parents’ permission)', 'Your teachers together', 'Your building or gate with your sign'], look: [['cobalt', 'friendly'], ['forest', 'friendly']]},
    health: {names: ['CarePoint Clinic', 'Wellspring Health', 'Vital Care', '{T} Family Clinic', 'Pulse Fitness', 'LifeLine Pharmacy'], gain: 'with caring staff who put you first',
      who: ['Families who want care close to home', 'Busy workers who need quick appointments', 'Anyone working toward a healthier life'],
      hours: ['Mon to Sat, 8am to 8pm', 'Open 24 hours, 7 days a week'], pics: ['Your reception or waiting area', 'Your team in uniform', 'Your equipment or gym floor', 'Your building with your sign'], look: [['ocean', 'friendly'], ['cobalt', 'elegant']]},
    events: {names: ['Golden Moments Events', 'Frame and Flash Studio', 'Perfect Day Planners', 'Lumiere Studio', 'Elegance Events', '{T} Event Co.'], gain: 'so every moment is beautiful and remembered',
      who: ['Couples planning their wedding', 'Companies hosting launches and dinners', 'Families celebrating birthdays and milestones'],
      hours: ['By appointment, 7 days a week', 'Mon to Sat, 9am to 6pm'], pics: ['Your best event set-up or decor', 'Your favourite photos from real events', 'You and your team at work', 'Close-ups of details: flowers, cakes, tables'], look: [['noir', 'elegant'], ['berry', 'elegant']]},
    church: {names: ['Grace Community Church', 'Hope Rising Foundation', 'Living Word Assembly', 'Light House Ministry', 'Helping Hands Foundation', 'New Dawn Community'], gain: 'serving our community with love',
      who: ['Families looking for a church home', 'Young people who want to grow and serve', 'Partners and donors who want to make a difference'],
      hours: ['Sundays 8am and 10am, Wednesdays 6pm', 'Office open Mon to Fri, 9am to 4pm'], pics: ['Your building or meeting place', 'Your members or volunteers together', 'Outreach or community projects', 'Your leaders, smiling'], look: [['forest', 'elegant'], ['cobalt', 'elegant']]},
    other: {names: ['{T} Pro Services', 'Reliable Hands', 'Swift Solutions', 'Prime Works', 'Trusted Fix', 'Bright Build Co.'], gain: 'done right, on time and at a fair price',
      who: ['Homeowners and landlords', 'Busy offices and shops', 'Anyone who wants the job done right the first time'],
      hours: ['Mon to Sat, 8am to 6pm', 'Mon to Sat, 7am to 7pm, emergencies any time'], pics: ['Before and after photos of your work', 'You and your team in uniform', 'Your van, tools or workshop', 'A finished job you are proud of'], look: [['forest', 'bold'], ['cobalt', 'bold']]}
  };
  const d = () => D[A.cat] || D.other;
  const KW = {
    salon: 'hair salon barber nail makeup beauty spa lash braid wig skin pedicure',
    food: 'food restaurant cater cake bak chop kitchen jollof drink cafe lounge grill juice pastr meal snack suya',
    shop: 'shop store fashion cloth boutique shoe bag sell jewel fabric wear perfume gadget phone supermarket',
    pro: 'law lawyer account consult tax audit estate property insur agency design marketing software tech',
    school: 'school tutor teach lesson class academy training educat creche nursery',
    health: 'clinic hospital pharm doctor nurse dental gym fitness health therap lab',
    events: 'event wedding photo video decor planner party rental usher dj',
    church: 'church ministry ngo foundation charity mosque community nonprofit fellowship'
  };
  const guessCat = (txt) => {
    const t = txt.toLowerCase(); let best = 'other', top = 0;
    Object.entries(KW).forEach(([id, w]) => { const n = w.split(' ').filter(k => t.includes(k)).length; if (n > top) { top = n; best = id; } });
    return best;
  };
  const services = () => (A.tags.length ? A.tags : (C() ? C().sug : [])).slice(0, 3).map(low);
  const ZONES = {'Africa/Lagos': 'Nigeria', 'Africa/Accra': 'Ghana', 'Africa/Nairobi': 'Kenya', 'Africa/Johannesburg': 'South Africa', 'Africa/Addis_Ababa': 'Ethiopia', 'Africa/Cairo': 'Egypt', 'Europe/London': 'United Kingdom', 'Asia/Dubai': 'United Arab Emirates', 'America/Toronto': 'Canada', 'America/New_York': 'United States', 'America/Chicago': 'United States', 'America/Denver': 'United States', 'America/Los_Angeles': 'United States'};
  const TOWNS = {'Nigeria': 'abuja,lagos,ibadan,kano,enugu,owerri,port harcourt,benin,benin city,warri,onitsha,aba,uyo,calabar,jos,kaduna,ilorin,abeokuta,asaba,awka,akure,lekki,ikeja', 'Ghana': 'accra,kumasi,takoradi,tema', 'Kenya': 'nairobi,mombasa,kisumu', 'South Africa': 'johannesburg,cape town,durban,pretoria', 'United Kingdom': 'london,manchester,birmingham,leeds', 'Ethiopia': 'addis ababa'};
  const CODES = [['nigeria', '234'], ['ghana', '233'], ['kenya', '254'], ['south africa', '27'], ['ethiopia', '251'], ['united kingdom', '44'], ['uk', '44'], ['united states', '1'], ['usa', '1'], ['canada', '1']];
  // Social links: an empty box gets a handle idea from the name; a filled box is tidied into a full link
  const social = (k, label) => {
    const v = (A[k] || '').trim();
    const make = {ig: (h) => 'https://www.instagram.com/' + h, tt: (h) => 'https://www.tiktok.com/@' + h, fb: (h) => 'https://www.facebook.com/' + h, yt: (h) => 'https://www.youtube.com/@' + h}[k];
    if (!v) {
      const s = slug(A.name || '');
      if (!s) return {note: `Add your business name on the About step first, then I can suggest ${/^[AEIOU]/.test(label) ? 'an' : 'a'} ${label} handle.`};
      return {v: pick(k, ['@' + s, '@' + s + (slug(town()) || 'official'), '@' + s + '_official', '@the' + s]), note: `${/^[AEIOU]/.test(label) ? 'An' : 'A'} ${label} handle idea. Only use it if it’s yours, so the link on your site works.`};
    }
    if (/^https?:\/\//i.test(v)) return {v: v.replace(/^http:/i, 'https:'), note: 'Your link looks good. Visitors tap it to open your page.'};
    if (/^(www\.)?[\w-]+\.(com|net)\//i.test(v)) return {v: 'https://' + v, note: 'I made it a full link. Check it opens your page.'};
    const h = v.replace(/^@/, '').replace(/[^\w.\-]/g, '');
    return {v: make(h), note: `I turned @${h} into a full ${label} link. Check it opens your page.`};
  };
  const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');

  // Each helper: [field key, element to place it after, the question in plain words, button text, writer]
  // A writer returns {v: text to type into the field} or {note: words to show}, and may act itself.
  const W = {
    name() {
      const t = town();
      const opts = d().names.filter(n => t || !n.includes('{T}')).map(n => n.replace('{T}', t));
      return {v: pick('name', opts), note: 'A name idea. Make sure no one nearby already uses it.'};
    },
    line() {
      const s = services(), nm = A.name.trim() || 'We', t = town(), g = d().gain;
      const where = t ? ' in ' + t : '';
      const who = A.who.trim() ? low(A.who.trim()) : 'people' + (t ? ' across ' + t : ' near you');
      const opts = [
        `${nm} ${nm === 'We' ? 'offer' : 'offers'} ${list(s)}${where}, ${g}.`,
        `${list(s).replace(/^./, c => c.toUpperCase())} for ${who}, ${g}.`,
        `${C() ? C().heads[0] : 'Quality you can count on'}: ${list(s)}${where}.`
      ];
      return {v: fit(pick('line', opts), 180), note: 'Written from your answers. Change any word to make it sound like you.'};
    },
    years() {
      return {note: 'If you are not sure, “Prefer not to say” is fine. Your site will lead with what you do instead.'};
    },
    tags() {
      const c = C();
      if (!c) return {note: 'Pick your type of business first, then I can suggest services.'};
      const add = c.sug.filter(s => !A.tags.includes(s)).slice(0, Math.max(0, Math.min(3, 6 - A.tags.length)));
      if (!add.length) return {note: A.tags.length >= 6 ? 'You already have six, the most for your sample.' : 'You have all my suggestions. Type your own above.'};
      add.forEach(addTag);
      return {note: 'I added ' + list(add.map(low)) + '. Remove any that you don’t offer.'};
    },
    who() { return {v: pick('who', d().who), note: 'A suggestion based on your type of business.'}; },
    city() {
      let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
      const known = Object.entries(TOWNS).find(([, ts]) => ts.split(',').includes(town().toLowerCase()));
      const country = known ? known[0] : ZONES[tz];
      if (!country) return {note: 'Type your town and country, for example Abuja, Nigeria.'};
      if (A.city.toLowerCase().includes(country.toLowerCase())) return {note: 'Looks good. Customers will see this on your site.'};
      return {v: (A.city.trim() ? A.city.trim() + ', ' : '') + country, note: known ? 'I added your country. Check it’s right.' : 'I filled in your country from your device. Add your town in front if it’s missing.'};
    },
    wa() {
      let raw = A.wa.trim();
      if (!raw) return {note: 'Type the number your customers can WhatsApp, and I’ll tidy it with the country code.'};
      let n = raw.replace(/[^\d+]/g, '');
      const code = (CODES.find(([c]) => A.city.toLowerCase().includes(c)) || [])[1];
      if (n.startsWith('00')) n = '+' + n.slice(2);
      if (!n.startsWith('+')) {
        if (n.startsWith('0') && code) n = '+' + code + n.slice(1);
        else if (code && !n.startsWith(code)) n = '+' + code + n;
        else if (code) n = '+' + n;
        else return {note: 'Add your country code at the start, like +234, so people abroad can reach you too.'};
      }
      const d2 = n.slice(1), cc = (CODES.find(([, c]) => d2.startsWith(c)) || [, d2.slice(0, 3)])[1], rest = d2.slice(cc.length);
      const pretty = '+' + cc + ' ' + rest.replace(/(\d{3})(\d{3})(\d+)/, '$1 $2 $3');
      return {v: pretty, note: rest.length < 7 || rest.length > 11 ? 'This number looks short or long. Please check it.' : 'Tidied with the country code. Check it’s right.'};
    },
    ig() { return social('ig', 'Instagram'); },
    tt() { return social('tt', 'TikTok'); },
    fb() { return social('fb', 'Facebook'); },
    yt() { return social('yt', 'YouTube'); },
    vids() {
      const got = A.vids.map((u, i) => [i, u.trim()]).filter(([, u]) => u);
      if (!got.length) return {note: `Open ${A.tt || A.ig ? 'your TikTok or Instagram' : 'your social media page'}, sort by most viewed or pick your best 3 or 4 videos, tap Share, then Copy link and paste each one here.`};
      const kinds = {yt: 'YouTube', tt: 'TikTok', ig: 'Instagram', fb: 'Facebook'}, found = {}, bad = [];
      got.forEach(([i, u]) => {
        let v = u.replace(/^http:\/\//i, 'https://'); if (!/^https:\/\//i.test(v) && /^[\w.-]+\.[a-z]{2,}\//i.test(v)) v = 'https://' + v;
        const k = /youtu\.?be/i.test(v) ? 'yt' : /tiktok/i.test(v) ? 'tt' : /instagram/i.test(v) ? 'ig' : /facebook|fb\.watch/i.test(v) ? 'fb' : '';
        if (!/^https:\/\/[^\s"<>]+$/i.test(v) || !k) bad.push(i + 1); else { found[kinds[k]] = (found[kinds[k]] || 0) + 1; A.vids[i] = v; $('#vid' + i).value = v; }
      });
      save();
      const ok = Object.entries(found).map(([k, n]) => `${n} ${k}`).join(', ');
      return {note: (ok ? `Found ${ok} video${got.length - bad.length > 1 ? 's' : ''}. ` : '') + (bad.length ? `Link ${bad.join(' and ')} doesn’t look like a video link. Copy it again from the app.` : 'All set, they’ll show on your site.')};
    },
    mail() {
      let m = A.mail.trim().toLowerCase();
      if (!m) return {note: 'Type your email and I’ll check it. A free Gmail with your business name looks professional too.'};
      const fixes = [[/@gmial\.|@gmal\.|@gamil\.|@gmai\./, '@gmail.'], [/@yahooo?\.|@yaho\./, '@yahoo.'], [/@hotmial\.|@hotmal\./, '@hotmail.'], [/\.con$|\.cmo$|\.ocm$/, '.com']];
      const before = m; fixes.forEach(([r, f]) => { m = m.replace(r, f); });
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(m)) return {v: m, note: 'This email doesn’t look complete. Please check it.'};
      return {v: m, note: m !== before.replace(/\s/g, '') ? 'I fixed a small typo. Check it’s right.' : 'Looks good.'};
    },
    addr() {
      const v = A.addr.trim(), t = A.city.trim();
      if (!v && A.lat != null) return {note: 'Your pin is on the map. Type your street and area so customers can read it too.'};
      if (!v) return {note: 'Write it the way a taxi driver would find you: number and street, area, then a landmark. For example: 12 Aminu Kano Crescent, Wuse 2, opposite Banex Plaza.'};
      let out = v.replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ').replace(/(^|, )([a-z])/g, (m, a, b) => a + b.toUpperCase());
      const town = t.split(',')[0].trim();
      if (town && !out.toLowerCase().includes(town.toLowerCase())) out += ', ' + town;
      window.GSMap?.find(out + (t && !out.includes(t) ? ', ' + t : ''));
      return {v: out, note: 'Tidied and added your town. I’m also finding it on the map below, so check the pin is in the right place.'};
    },
    hours() { return {v: pick('hours', d().hours), note: 'Typical hours for your kind of business. Change them to your real hours.'}; },
    photos() { return {note: 'Photos that work well: ' + d().pics.map(low).join('; ') + '. Use daylight and hold your phone steady.'}; },
    look() {
      const [p, m] = pick('look', d().look);
      $(`#pals [data-v="${p}"]`).click(); $(`#moods [data-v="${m}"]`).click();
      const P = PALETTES.find(x => x.id === p), M = MOODS.find(x => x.id === m);
      return {note: `${P.name} with a ${M.name.toLowerCase()} feel suits ${C() ? C().label.toLowerCase() : 'your business'}. Press again for another idea.`};
    }
  };
  const ROWS = [
    ['name', '#bName', 'your business name', 'Suggest a name'],
    ['line', '#bLine', 'what to write', 'Write it for me'],
    ['years', '#bYears', 'this', 'Help me choose'],
    ['tags', '#sugs', 'what to list', 'Suggest services'],
    ['who', '#bWho', 'your best customers', 'Suggest for me'],
    ['city', '#bCity', 'how to write it', 'Fill it for me'],
    ['wa', '#bWa', 'the format', 'Tidy my number'],
    ['ig', '#bIg', 'your Instagram', 'Help me with this'],
    ['tt', '#bTt', 'your TikTok', 'Help me with this'],
    ['fb', '#bFb', 'your Facebook page', 'Help me with this'],
    ['yt', '#bYt', 'your YouTube', 'Help me with this'],
    ['mail', '#bMail', 'your email', 'Check my email'],
    ['hours', '#bHours', 'your hours', 'Suggest hours'],
    ['addr', '#bAddr', 'your address', 'Help me write it'],
    ['photos', '.logo-row', 'which photos to add', 'Give me photo ideas'],
    ['vids', '#vidsIn .grid2', 'which videos to add', 'Check my links'],
    ['look', '#moods', 'which look', 'Pick a look for me']
  ];
  const SPARK = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9L12 2.5Z" fill="currentColor"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" fill="currentColor" opacity=".6"/></svg>';
  const row = (k, about, btn, extra = '') => {
    const el = document.createElement('div');
    el.className = 'aih'; el.dataset.ai = k;
    el.innerHTML = `<span class="aih-t">${SPARK}Not sure about ${about}? <b>Let AI assist you.</b></span>${extra}<button type="button" class="aib">${SPARK}<span>${btn}</span></button><p class="aih-note" aria-live="polite"></p>`;
    return el;
  };
  const type = (el, text) => new Promise(res => {
    el.classList.add('ai-typing');
    if (reduce || text.length > 140) { el.value = text; el.classList.remove('ai-typing'); return res(); }
    let i = 0; el.value = '';
    const tick = () => { el.value = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 14 + Math.random() * 22); else { setTimeout(() => el.classList.remove('ai-typing'), 500); res(); } };
    tick();
  });
  const run = async (k, box) => {
    const b = $('.aib', box), note = $('.aih-note', box);
    if (b.disabled) return;
    b.disabled = true; b.classList.add('thinking'); note.textContent = '';
    window.Seenie?.setMood?.('wow');
    await new Promise(r => setTimeout(r, reduce ? 0 : 450));
    const r = W[k]() || {};
    const sel = fields[k];
    if (r.v != null && sel) { const el = $(sel); await type(el, r.v); A[k] = el.value; save(); el.focus({preventScroll: true}); }
    note.textContent = r.note || '';
    b.disabled = false; b.classList.remove('thinking');
    window.Seenie?.get?.('dock')?.wiggle?.();
    window.Seenie?.setMood?.('happy');
  };
  const init = () => {
    ROWS.forEach(([k, after, about, btn]) => {
      const box = row(k, about, btn);
      $(after).insertAdjacentElement('afterend', box);
      $('.aib', box).addEventListener('click', () => run(k, box));
    });
    // Business type: describe it in a few words and the helper picks the closest match
    const cb = row('cat', 'which one fits', 'Pick for me', '<input class="aih-in" id="catDesc" maxlength="80" placeholder="Describe your business in a few words" aria-label="Describe your business in a few words">');
    $('#cats').insertAdjacentElement('afterend', cb);
    const pickCat = () => {
      const v = $('#catDesc').value.trim(), note = $('.aih-note', cb);
      if (!v) { note.textContent = 'Type a few words first, for example “I sell shoes and bags online”.'; $('#catDesc').focus(); return; }
      const id = guessCat(v), c = CATS.find(x => x.id === id);
      note.textContent = `That sounds like ${c.label.toLowerCase()}. Taking you to the next step.`;
      window.Seenie?.setMood?.('wow');
      setTimeout(() => $(`#cats [data-v="${id}"]`).click(), reduce ? 0 : 700);
    };
    $('.aib', cb).addEventListener('click', pickCat);
    // Logo ideas drawn from the name, colours and feel. Chosen logos are saved as SVG pictures.
    const lb = document.createElement('div');
    lb.className = 'ailogo';
    lb.append(row('logo', 'a logo', 'Design logos for me'));
    lb.insertAdjacentHTML('beforeend', '<div class="logos" id="logos" role="group" aria-label="Logo ideas"></div>');
    $('.logo-row').insertAdjacentElement('afterend', lb);
    $('.aih-t', lb).innerHTML = SPARK + 'No logo yet? <b>Let AI design one for you.</b>';
    const lgBtn = $('.aib', lb), lgNote = $('.aih-note', lb);
    lgBtn.addEventListener('click', async () => {
      if (!A.name.trim()) { lgNote.textContent = 'Add your business name on the About step first.'; return; }
      lgBtn.disabled = true; lgBtn.classList.add('thinking'); window.Seenie?.setMood?.('wow');
      await new Promise(r => setTimeout(r, reduce ? 0 : 700));
      const set = LOGO.make(AI_N.logo = (AI_N.logo ?? -1) + 1);
      $('#logos').innerHTML = set.map((svg, i) => `<button type="button" class="lg" style="animation-delay:${i * 70}ms" aria-pressed="${A.logo === svg}" aria-label="Logo idea ${i + 1}"><img alt="" src="${svg}"></button>`).join('');
      lgNote.textContent = 'Tap one to use it on your sample. Press again for more ideas. Your designer polishes the one you choose.';
      lgBtn.disabled = false; lgBtn.classList.remove('thinking'); $('span', lgBtn).textContent = 'More logo ideas';
      window.Seenie?.setMood?.('happy');
    });
    $('#logos').addEventListener('click', (e) => {
      const b = e.target.closest('.lg'); if (!b) return;
      const src = $('img', b).getAttribute('src');
      A.logo = src; save();
      $$('.lg', $('#logos')).forEach(x => x.setAttribute('aria-pressed', x === b));
      $('#logoName').textContent = 'AI logo chosen';
    });
    $('#catDesc').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); pickCat(); } });
  };
  return {init, write: (k) => W[k](), guessCat};
})();
AI.init();

// Generate
const GEN = ['Reading your answers', 'Writing your headline', 'Picking your colours and fonts', 'Placing your photos', 'Making it look great on phones'];
const out = $('#out');
const show = (el) => { ['#wform', '#gen', '#result'].forEach(s => $(s).hidden = $(s) !== el); refresh(); };
function generate() {
  const bad = [0, 1, 3].map(check).find(Boolean);
  if (bad) { $('#err').textContent = bad; return; }
  show($('#gen'));
  $('#progBar').style.width = '92%';
  $('#genSteps').innerHTML = GEN.map(g => `<li>${g}</li>`).join('');
  const li = $$('#genSteps li');
  const html = build(A);
  let k = 0;
  const stepT = reduce ? 0 : 520;
  const adv = () => {
    li.forEach((l, j) => { l.className = j < k ? 'done' : j === k ? 'on' : ''; });
    if (k++ < li.length) return setTimeout(adv, stepT);
    out.srcdoc = html;
    show($('#result'));
    $('#progBar').style.width = '100%';
    scrollToEl($('#build')); refresh();
  };
  adv();
}
$$('.result .seg button').forEach(b => b.addEventListener('click', () => {
  $$('.result .seg button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
  $('#preview').classList.toggle('mob', b.dataset.view === 'mob');
}));
$('#edit').addEventListener('click', () => { show($('#wform')); go(1); });
$('#redo').addEventListener('click', () => {
  const pi = (PALETTES.findIndex(p => p.id === A.pal) + 1) % PALETTES.length;
  A.pal = PALETTES[pi].id;
  if (pi % 2 === 0) A.mood = MOODS[(MOODS.findIndex(m => m.id === A.mood) + 1) % MOODS.length].id;
  save();
  $$('#pals [role=radio]').forEach(x => x.setAttribute('aria-checked', x.dataset.v === A.pal));
  $$('#moods [role=radio]').forEach(x => x.setAttribute('aria-checked', x.dataset.v === A.mood));
  out.srcdoc = build(A);
});

/* ---------- Pricing ---------- */
let cur = 'ngn';
const renderPlans = () => {
  $('#plans').innerHTML = CONFIG.plans.map(p => `<article class="plan${p.pop ? ' pop' : ''}">
    ${p.pop ? '<span class="tagp">Most chosen</span>' : ''}
    <h3>${esc(p.name)}</h3><p class="muted">${esc(p.blurb)}</p>
    <div class="price">${fmt(p[cur], cur)} <small>one-off</small></div>
    <ul>${[...p.items, `${p.rounds} round${p.rounds > 1 ? 's' : ''} of changes included`].map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    <button type="button" class="btn ${p.pop ? 'btn-light' : 'btn-blue'} mag" data-plan="${p.id}">Choose ${esc(p.name)}</button>
  </article>`).join('') + `<p class="plan-note">A round of changes is one list sent together within 7 days. Extra rounds are ${fmt(CONFIG.extraRound[cur], cur)} each. You approve your sample before we build, and update prices, items and photos yourself in your owner admin.</p>`;
};
$$('.cur button').forEach(b => b.addEventListener('click', () => {
  cur = b.dataset.cur;
  $$('.cur button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
  renderPlans();
}));
renderPlans();
$('#faqs').innerHTML = CONFIG.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

/* ---------- Claim dialog (payment is not connected yet) ---------- */
const dlg = $('#claimDlg');
let plan = 'business';
const renderPick = () => {
  $('#planPick').innerHTML = CONFIG.plans.map(p => `<button type="button" role="radio" class="pp" data-v="${p.id}" aria-checked="${p.id === plan}"><b>${esc(p.name)}</b><span>${fmt(p[cur], cur)}</span></button>`).join('');
  const p = CONFIG.plans.find(x => x.id === plan);
  $('#claimSum').innerHTML = `${esc(p.name)} plan: <b>${fmt(p[cur], cur)}</b>. You pay <b>${fmt(p[cur] / 2, cur)}</b> to start and the rest before your site goes live. Domain and hosting are extra, at cost.`;
};
$('#planPick').addEventListener('click', (e) => { const b = e.target.closest('.pp'); if (b) { plan = b.dataset.v; renderPick(); } });
const openClaim = (p) => {
  if (p) plan = p;
  $('#cName').value = $('#cName').value || '';
  $('#cWa').value = $('#cWa').value || A.wa || '';
  $('#cMail').value = $('#cMail').value || A.mail || '';
  $('#claimSent').hidden = true; $('#claimSend').hidden = false; $('#claimErr').textContent = '';
  renderPick();
  dlg.showModal(); if (lenis) lenis.stop();
};
$('#claim').addEventListener('click', () => openClaim());
$('#plans').addEventListener('click', (e) => { const b = e.target.closest('[data-plan]'); if (b) openClaim(b.dataset.plan); });
$('#claimForm').addEventListener('submit', (e) => {
  const sub = e.submitter && e.submitter.value;
  if (sub !== 'send') return;
  e.preventDefault();
  const name = $('#cName').value.trim(), wa = $('#cWa').value.trim(), mail = $('#cMail').value.trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(mail)) { $('#claimErr').textContent = 'Add your name and email so we can reply.'; return; }
  $('#claimErr').textContent = '';
  const p = CONFIG.plans.find(x => x.id === plan);
  const msg = [`New Get Seen Site request`, `Plan: ${p.name} (${fmt(p[cur], cur)})`, `Name: ${name}`, `Email: ${mail}`, wa && `Phone: ${wa}`,
    A.name && `Business: ${A.name}`, A.cat && `Type: ${(CATS.find(c => c.id === A.cat) || {}).label}`, A.city && `City: ${A.city}`,
    `Has a domain: ${$('#cDomain').checked ? 'yes' : 'no'}`, $('#cNotes').value.trim() && `Changes: ${$('#cNotes').value.trim()}`].filter(Boolean).join('\n');
  const box = $('#claimSent');
  const ways = [];
  if (CONFIG.studioEmail) {
    const mailto = `mailto:${CONFIG.studioEmail}?subject=${encodeURIComponent(`Website request: ${p.name} plan${A.name ? ' for ' + A.name : ''}`)}&body=${encodeURIComponent(msg)}`;
    ways.push(`<a class="btn btn-blue" href="${mailto}">Send by email</a>`);
  }
  if (ways.length) {
    box.innerHTML = `<h4>Almost done</h4><p>Tap below to send your request to us by email. We’ll reply with payment details for your first half.</p><p style="margin-top:12px;display:flex;flex-wrap:wrap;gap:10px">${ways.join('')}</p>${CONFIG.studioEmail ? `<p style="margin-top:10px;font-size:14px;color:var(--grey)">Email not opening? Write to us at <a href="mailto:${CONFIG.studioEmail}">${CONFIG.studioEmail}</a>.</p>` : ''}`;
  } else {
    box.innerHTML = `<h4>Preview mode</h4><p>This preview doesn’t send requests yet. Once Get Seen Site is live, this button sends your request straight to us.</p>`;
  }
  box.hidden = false; $('#claimSend').hidden = true;
});
}
