/* Seenie: a mascot that stays in place while its eyes follow the pointer.
   Every element with class "mascot" gets one. Uses GSAP when it is there. */
(() => {
  const G = window.gsap;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EYES = [{cx: 74, cy: 104}, {cx: 126, cy: 104}];
  const RX = 25, RY = 29, LID_H = 74;
  const lidY = (cy, f) => cy - RY - LID_H + f * (RY * 2); // f: 0 open, 1 closed
  const MOUTH = {
    calm: 'M88 150 Q100 157 112 150',
    happy: 'M81 144 Q100 170 119 144',
    sleepy: 'M92 152 Q100 153 108 152',
    wow: 'M93 149 Q100 163 107 149'
  };
  const P = {x: innerWidth / 2, y: innerHeight * .3, moved: 0, typed: 0, has: false};
  const all = [];
  let mood = 'calm', n = 0;

  const markup = (i) => `<svg viewBox="0 0 200 200" class="m-svg" focusable="false">
  <defs>
    <linearGradient id="mb${i}" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#48484a"/><stop offset=".45" stop-color="#1d1d1f"/><stop offset="1" stop-color="#050505"/></linearGradient>
    <radialGradient id="mi${i}" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#9fd3ff"/><stop offset=".45" stop-color="#2997ff"/><stop offset="1" stop-color="#0040dd"/></radialGradient>
    <radialGradient id="mg${i}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2997ff" stop-opacity=".55"/><stop offset="1" stop-color="#2997ff" stop-opacity="0"/></radialGradient>
    ${EYES.map((e, k) => `<clipPath id="mc${i}${k}"><ellipse cx="${e.cx}" cy="${e.cy}" rx="${RX}" ry="${RY}"/></clipPath>`).join('')}
  </defs>
  <ellipse class="m-shadow" cx="100" cy="190" rx="56" ry="7"/>
  <g class="m-body">
    <g class="m-antenna">
      <path d="M100 36V20" stroke="#2c2c2e" stroke-width="5" stroke-linecap="round"/>
      <circle cx="100" cy="15" r="16" fill="url(#mg${i})" class="m-glow"/>
      <circle class="m-light" cx="100" cy="15" r="7" fill="#2997ff"/>
    </g>
    <rect x="22" y="34" width="156" height="148" rx="60" fill="url(#mb${i})"/>
    <rect x="23" y="35" width="154" height="146" rx="59" fill="none" stroke="rgba(160,200,255,.28)" stroke-width="1.5"/>
    <path d="M58 52Q100 38 142 52" stroke="rgba(255,255,255,.2)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g class="m-face">
      ${EYES.map((e, k) => `<g class="m-eye">
        <ellipse class="m-white" cx="${e.cx}" cy="${e.cy}" rx="${RX}" ry="${RY}" fill="#fff"/>
        <g clip-path="url(#mc${i}${k})">
          <g class="m-pupil">
            <circle cx="${e.cx}" cy="${e.cy}" r="14.5" fill="url(#mi${i})"/>
            <circle class="m-dot" cx="${e.cx}" cy="${e.cy}" r="7" fill="#000"/>
            <circle cx="${e.cx - 5}" cy="${e.cy - 6}" r="4" fill="#fff"/>
          </g>
          <rect class="m-lid" x="${e.cx - 30}" y="${lidY(e.cy, 0)}" width="60" height="${LID_H}" fill="#252527"/>
        </g>
      </g>`).join('')}
      <ellipse class="m-cheek" cx="50" cy="140" rx="11" ry="6" fill="#2997ff"/>
      <ellipse class="m-cheek" cx="150" cy="140" rx="11" ry="6" fill="#2997ff"/>
      <path class="m-mouth" d="${MOUTH.calm}" stroke="#f5f5f7" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    </g>
  </g>
</svg>`;

  class Mascot {
    constructor(el) {
      const i = ++n;
      el.innerHTML = markup(i);
      this.el = el;
      this.name = el.dataset.name || '';
      this.svg = el.querySelector('svg');
      this.body = el.querySelector('.m-body');
      this.face = el.querySelector('.m-face');
      this.mouth = el.querySelector('.m-mouth');
      this.cheeks = el.querySelectorAll('.m-cheek');
      this.shadow = el.querySelector('.m-shadow');
      this.pupils = [...el.querySelectorAll('.m-pupil')];
      this.lids = [...el.querySelectorAll('.m-lid')];
      this.visible = true;
      this.lidF = 0;
      new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; }).observe(el);
      if (G) {
        G.set(this.body, {svgOrigin: '100 182'});
        this.qx = this.pupils.map(p => G.quickTo(p, 'x', {duration: .4, ease: 'power3'}));
        this.qy = this.pupils.map(p => G.quickTo(p, 'y', {duration: .4, ease: 'power3'}));
        this.fx = G.quickTo(this.face, 'x', {duration: .7, ease: 'power3'});
        this.fy = G.quickTo(this.face, 'y', {duration: .7, ease: 'power3'});
        this.rot = G.quickTo(this.body, 'rotation', {duration: .9, ease: 'power3'});
        G.set(this.cheeks, {opacity: 0});
        if (!reduce) this.blinkLater();
      }
    }
    set(p, x, y) { // pupil without GSAP
      p.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    }
    look(tx, ty) {
      const r = this.svg.getBoundingClientRect();
      if (!r.width) return;
      const k = 200 / r.width;
      EYES.forEach((e, j) => {
        const cx = r.left + e.cx / k, cy = r.top + e.cy / k;
        const dx = tx - cx, dy = ty - cy, d = Math.hypot(dx, dy) || 1;
        const m = Math.min(d * k / 4, 11);
        const x = dx / d * m, y = dy / d * m * .85;
        if (G) { this.qx[j](x); this.qy[j](y); } else this.set(this.pupils[j], x, y);
      });
      if (!G || reduce) return;
      const bx = r.left + r.width / 2, by = r.top + r.height * .55;
      const clamp = (v) => Math.max(-1, Math.min(1, v));
      this.fx(clamp((tx - bx) / (innerWidth * .5)) * 9);
      this.fy(clamp((ty - by) / (innerHeight * .5)) * 7);
      this.rot(clamp((tx - bx) / innerWidth * 2) * 6);
    }
    lid(f, dur = .25) {
      this.lidF = f;
      if (!G) return;
      this.lids.forEach((l, j) => G.to(l, {attr: {y: lidY(EYES[j].cy, f)}, duration: dur, ease: 'power2.out', overwrite: 'auto'}));
    }
    blink() {
      if (!G || this.lidF > .2) return;
      this.lids.forEach((l, j) => G.to(l, {attr: {y: lidY(EYES[j].cy, 1)}, duration: .07, ease: 'power1.in', yoyo: true, repeat: 1, overwrite: 'auto'}));
    }
    blinkLater() {
      G.delayedCall(2 + Math.random() * 4.5, () => {
        if (this.visible) { this.blink(); if (Math.random() < .25) G.delayedCall(.22, () => this.blink()); }
        this.blinkLater();
      });
    }
    feel(m) {
      if (!G) return;
      G.to(this.mouth, {attr: {d: MOUTH[m] || MOUTH.calm}, duration: .35, ease: 'back.out(2)', overwrite: 'auto'});
      G.to(this.cheeks, {opacity: m === 'happy' ? .55 : 0, duration: .3, overwrite: 'auto'});
      G.to(this.el.querySelectorAll('.m-dot'), {attr: {r: m === 'happy' ? 8.5 : m === 'wow' ? 4.5 : 7}, duration: .3, overwrite: 'auto'});
      if (m === 'sleepy') this.lid(.55, .9);
      else if (this.lidF > .2) this.lid(0, .2);
    }
    bounce(big) {
      if (!G || reduce) return;
      G.fromTo(this.body, {scaleX: big ? 1.14 : 1.05, scaleY: big ? .82 : .93}, {scaleX: 1, scaleY: 1, duration: big ? 1 : .7, ease: 'elastic.out(1,.35)', overwrite: 'auto'});
      if (big) G.fromTo(this.body, {y: 0}, {y: -26, duration: .28, ease: 'power2.out', yoyo: true, repeat: 1});
    }
    wiggle() {
      if (!G || reduce) return;
      G.fromTo(this.body, {rotation: -6}, {rotation: 0, duration: .9, ease: 'elastic.out(1.2,.25)'});
    }
  }

  const setMood = (m) => {
    if (m === mood) return;
    mood = m;
    all.forEach(s => s.feel(m));
  };

  // Inputs
  addEventListener('pointermove', (e) => {
    P.x = e.clientX; P.y = e.clientY; P.has = true;
    if (mood === 'sleepy') { setMood('calm'); all.forEach(s => s.bounce(true)); }
    P.moved = performance.now();
  }, {passive: true});
  document.addEventListener('pointerover', (e) => {
    const t = e.target;
    if (t.closest?.('.mascot')) { setMood('wow'); const s = all.find(s => s.el.contains(t)); s && s.wiggle(); return; }
    setMood(t.closest?.('a,button,[role=radio],summary,label,.work-card,.plan') ? 'happy' : 'calm');
  });
  addEventListener('pointerdown', (e) => {
    const own = all.find(s => s.el.contains(e.target));
    all.forEach(s => s.visible && s.bounce(s === own));
  }, {passive: true});
  document.addEventListener('keydown', () => { P.typed = performance.now(); if (mood === 'sleepy') setMood('calm'); });
  document.addEventListener('focusin', () => { P.typed = performance.now(); });

  // What the eyes look at this frame
  const target = (s, t) => {
    if (s.name === 'gen') {
      const r = s.svg.getBoundingClientRect();
      return [r.left + r.width / 2 + Math.sin(t / 260) * 400, r.top + r.height * .9];
    }
    const a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && t - P.typed < 4000) {
      const r = a.getBoundingClientRect();
      const len = (a.value || '').length;
      return [r.left + Math.min(16 + len * 8.5, r.width - 10), r.top + r.height / 2];
    }
    if (!P.has || t - P.moved > 3500) { // looks around on its own
      const r = s.svg.getBoundingClientRect(), w = t / 1000;
      return [r.left + r.width / 2 + Math.cos(w * .8 + s.el.offsetLeft) * 300, r.top + r.height / 2 + Math.sin(w * 1.3) * 160];
    }
    return [P.x, P.y];
  };

  const frame = () => {
    const t = performance.now();
    if (P.has && t - P.moved > 16000 && t - P.typed > 16000 && mood !== 'sleepy') setMood('sleepy');
    for (const s of all) if (s.visible) { const [x, y] = target(s, t); s.look(x, y); }
  };

  const init = () => {
    document.querySelectorAll('.mascot').forEach(el => all.push(new Mascot(el)));
    if (G) G.ticker.add(frame); else (function loop() { frame(); requestAnimationFrame(loop); })();
  };
  window.Seenie = {init, all, setMood, get: (name) => all.find(s => s.name === name)};
})();
