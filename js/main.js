/* ═══════════════════════════════════════════════════════════════
   NO TOCAR — main
   concept, design & code by ghostly.grl ♥

   helpers (window.NT, localStorage nt-), image slots, lenis,
   the calm engine (animals shy away from noise, come out when
   you stay still), cursor ring, the NO TOCAR stamp, loader,
   misiones clock, header, tab title, konami, console
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const NT = (window.NT = {});
  const $ = (NT.$ = (s, r = document) => r.querySelector(s));
  const $$ = (NT.$$ = (s, r = document) => [...r.querySelectorAll(s)]);
  const RM = (NT.RM = matchMedia('(prefers-reduced-motion: reduce)').matches);
  const FINE = (NT.FINE = matchMedia('(hover: hover) and (pointer: fine)').matches);
  const clamp = (NT.clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)));

  NT.get = (k, d) => { try { const v = localStorage.getItem('nt-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  NT.set = (k, v) => { try { v == null ? localStorage.removeItem('nt-' + k) : localStorage.setItem('nt-' + k, JSON.stringify(v)); } catch (e) {} };

  /* ═══════════ image slots: drop a file in img/ and it appears ═══════════ */
  NT.fillSlot = (el) => {
    const path = el.dataset.img;
    el.dataset.label = 'img/' + path + (el.dataset.note ? ' — ' + el.dataset.note : '');
    const base = path.replace(/\.(jpe?g|png|webp|gif)$/i, '');
    const tries = [path, base + '.png', base + '.jpg', base + '.webp'].filter((v, i, a) => a.indexOf(v) === i);
    const go = (i) => {
      if (i >= tries.length) return;
      const im = new Image(); im.alt = ''; im.decoding = 'async';
      im.onload = () => {
        if (el.classList.contains('slot--png')) el.style.aspectRatio = im.naturalWidth + ' / ' + im.naturalHeight;   /* cut-outs keep their own shape */
        el.prepend(im); el.classList.add('has-img');
        window.ScrollTrigger && ScrollTrigger.refresh();
      };
      im.onerror = () => go(i + 1);
      im.src = 'img/' + tries[i];
    };
    go(0);
  };
  NT.slots = (root = document) => $$('.slot[data-img]:not([data-filled])', root).forEach((el) => { el.dataset.filled = 1; NT.fillSlot(el); });
  NT.slots();

  /* ═══════════ lenis ═══════════ */
  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && !RM) {
    const lenis = (NT.lenis = new Lenis({ duration: 1.1, smoothWheel: true }));
    if (window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    lenis.stop();
  }

  /* ═══════════ misiones clock ═══════════ */
  const TZ = 'America/Argentina/Buenos_Aires';
  NT.now = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', weekday: 'long', day: 'numeric', month: 'long', hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const h = +p.hour % 24, m = +p.minute;
    return { h, m, mins: h * 60 + m, hhmm: String(h).padStart(2, '0') + ':' + p.minute, weekday: p.weekday, day: +p.day, month: p.month.toLowerCase() };
  };
  NT.isOpen = (n = NT.now()) => n.mins >= 450 && n.mins < 1110;
  const tick = () => {
    const n = NT.now();
    $$('.js-clock').forEach((el) => (el.textContent = n.hhmm));
    $$('.js-open').forEach((el) => { const o = NT.isOpen(n); el.textContent = o ? 'open' : 'closed'; el.classList.toggle('is-open', o); });
    document.dispatchEvent(new CustomEvent('nt:minute', { detail: n }));
  };
  tick(); setInterval(tick, 20000);
  $$('.js-year').forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ═══════════ the calm engine ═══════════
     noise = how fast you move + how fast you scroll.
     calm climbs while you stay still, and drops the moment you don't.
     every .shy animal backs away from a loud pointer and steps out again when it is quiet. */
  const root = document.documentElement;
  const ptr = { x: innerWidth / 2, y: innerHeight / 2, px: 0, py: 0, t: performance.now(), on: false };
  let speed = 0, calm = 0, locked = false;
  NT.noise = 0;
  NT.calmValue = () => calm;
  NT.spook = (amount = 1) => { if (!locked) { calm = 0; speed = Math.max(speed, amount * 2); } };

  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const now = performance.now(), dt = Math.max(8, now - ptr.t);
    const v = Math.hypot(e.clientX - ptr.x, e.clientY - ptr.y) / dt;
    speed = Math.max(speed, v);
    ptr.x = e.clientX; ptr.y = e.clientY; ptr.t = now; ptr.on = true;
  }, { passive: true });

  const shy = $$('.shy').map((el) => ({ el, k: parseFloat(el.dataset.shy) || 1, x: 0, y: 0, s: 1, r: 0 }));
  const dbEl = $('.js-db'), barEl = $('.noise-bar i'), sayEl = $('.js-noise-s');
  let said = '';
  const say = (t) => { if (sayEl && t !== said) { said = t; sayEl.textContent = t; } };

  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(64, now - last); last = now;
    const sv = NT.lenis ? Math.abs(NT.lenis.velocity || 0) : 0;
    speed *= Math.pow(0.9, dt / 16);
    const noise = (NT.noise = clamp(speed / 2.2 + sv / 45));
    if (locked) calm = 1;
    else if (noise > 0.16) calm = clamp(calm - dt / 260);
    else calm = clamp(calm + dt / 1700);
    root.style.setProperty('--calm', calm.toFixed(3));

    if (barEl) barEl.style.transform = `scaleX(${noise.toFixed(3)})`;
    if (dbEl) dbEl.textContent = String(Math.round(18 + noise * 74)).padStart(2, '0');
    say(noise > 0.5 ? 'too loud. everyone is hiding.' : calm >= 1 ? 'good. they are looking at you.' : calm > 0.35 ? 'keep still…' : 'stay still. they come out.');

    if (!RM) {
      for (const a of shy) {
        const r = a.el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) continue;
        const cx = r.left + r.width / 2 - a.x, cy = r.top + r.height / 2 - a.y;
        let tx = 0, ty = 0;
        const fear = 1 - calm;
        if (ptr.on && FINE) {
          const dx = cx - ptr.x, dy = cy - ptr.y, d = Math.hypot(dx, dy) || 1;
          const reach = Math.max(r.width, r.height) * 0.75;
          const push = clamp(1 - d / reach) * fear * 70 * a.k;
          tx = (dx / d) * push; ty = (dy / d) * push;
        }
        ty += fear * 16 * a.k + noise * 26 * a.k;           /* they sink back a little when it is loud */
        const ts = 0.955 + calm * 0.065 - noise * 0.03;      /* and step forward when it is quiet */
        const tr = (tx / 70) * 3;
        const e = 1 - Math.pow(0.9, dt / 16);
        a.x += (tx - a.x) * e; a.y += (ty - a.y) * e; a.s += (ts - a.s) * e; a.r += (tr - a.r) * e;
        a.el.style.transform = `translate3d(${a.x.toFixed(2)}px, ${a.y.toFixed(2)}px, 0) rotate(${a.r.toFixed(2)}deg) scale(${a.s.toFixed(4)})`;
      }
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  /* ═══════════ cursor: the ring fills while you are still ═══════════ */
  const cur = $('.cur'), curL = $('.cur-l');
  if (cur && FINE) {
    let cx = ptr.x, cy = ptr.y;
    const move = () => { cx += (ptr.x - cx) * 0.35; cy += (ptr.y - cy) * 0.35; cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(move); };
    move();
    const label = (t) => { curL.textContent = t || ''; cur.classList.toggle('has-l', !!t); };
    document.addEventListener('pointerover', (e) => {
      const an = e.target.closest('.shy');
      const el = e.target.closest('[data-cur]');
      cur.classList.toggle('is-no', !!an);
      label(an ? 'no tocar' : el ? el.dataset.cur : '');
    });
  }

  /* ═══════════ the stamp: you tried to touch one ═══════════ */
  const touchOut = () => {
    const n = NT.get('touch', 0);
    $$('.js-touch').forEach((el) => (el.textContent = n));
    $$('.js-touch-s').forEach((el) => (el.textContent = n === 0 ? 'Thank you.' : n < 4 ? 'We saw.' : n < 10 ? 'We keep count, you know.' : 'The caiman has been told.'));
  };
  touchOut();
  document.addEventListener('click', (e) => {
    const an = e.target.closest('.shy');
    if (!an) return;
    e.preventDefault();
    NT.set('touch', NT.get('touch', 0) + 1); touchOut();
    NT.spook(2);
    const s = document.createElement('div');
    s.className = 'no-stamp'; s.textContent = 'NO TOCAR.';
    s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
    s.style.setProperty('--rot', (Math.random() * 22 - 11).toFixed(1) + 'deg');
    document.body.appendChild(s);
    if (window.gsap && !RM) {
      gsap.fromTo(s, { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.16, ease: 'power4.in' });
      gsap.to(s, { opacity: 0, duration: 0.5, delay: 1.1, onComplete: () => s.remove() });
    } else setTimeout(() => s.remove(), 1400);
  });

  /* ═══════════ header: light on dark grounds, steps aside while you scroll down ═══════════ */
  const hd = $('.hd');
  if (hd) {
    const grounds = $$('[data-ground]');
    let ly = scrollY;
    const onScroll = () => {
      const y = scrollY;
      hd.classList.toggle('is-away', y > ly && y > innerHeight * 0.6);
      ly = y;
      const g = grounds.find((s) => { const r = s.getBoundingClientRect(); return r.top <= 30 && r.bottom > 30; });
      hd.classList.toggle('is-light', !!g && /forest|green|dark/.test(g.dataset.ground));
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ═══════════ loader: the noise drops to zero, then the three panels lift ═══════════ */
  NT.ready = new Promise((res) => {
    const done = () => { document.body.classList.remove('is-loading'); NT.lenis && NT.lenis.start(); res(); };
    const ld = $('.ld');
    if (!ld || RM || !window.gsap) { done(); return; }
    const bars = $('.ld-bars'), db = $('.ld-db');
    for (let i = 0; i < 28; i++) bars.appendChild(document.createElement('i'));
    const bs = $$('i', bars);
    const st = { v: 96 };
    const wob = () => bs.forEach((b) => gsap.set(b, { scaleY: Math.max(0.02, (st.v / 96) * (0.25 + Math.random() * 0.75)) }));
    const iv = setInterval(wob, 70); wob();
    const tl = gsap.timeline({ onComplete: () => { ld.style.display = 'none'; } });
    tl.to(st, { v: 0, duration: 1.2, ease: 'power2.in', onUpdate: () => (db.textContent = String(Math.round(st.v)).padStart(2, '0')) })
      .add(() => { clearInterval(iv); gsap.set(bs, { scaleY: 0.02 }); })
      .to('.ld-k', { opacity: 0, duration: 0.2 }, '+=.25')
      .to('.ld-in', { opacity: 0, duration: 0.15 }, '<')
      .add(() => { done(); document.dispatchEvent(new Event('nt:in')); })
      .to('.ld-p', { yPercent: (i) => (i % 2 ? 101 : -101), duration: 0.95, ease: 'expo.inOut', stagger: 0.09 });
  });

  /* ═══════════ tab title ═══════════ */
  const title = document.title;
  document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'shh. they came out — NO TOCAR' : title; });

  /* ═══════════ konami: you have been very quiet ═══════════ */
  const K = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let ki = 0;
  addEventListener('keydown', (e) => {
    ki = e.key === K[ki] ? ki + 1 : e.key === K[0] ? 1 : 0;
    if (ki === K.length) { ki = 0; NT.quiet(); }
  });
  NT.quiet = (ms = 12000) => { locked = true; setTimeout(() => (locked = false), ms); return 'not a sound. everyone is out for ' + ms / 1000 + ' seconds.'; };

  /* ═══════════ console ═══════════ */
  console.log(`%c
        /\\_/\\
       ( o.o )   the cat is watching the birds.
        > ^ <    the cat is not touching the birds.
       /  ♥  \\
      (_|   |_)  no tocar — they are not staying.

  try: NT.quiet()  ·  NT.now()  ·  NT.isOpen()  ·  NT.record()
  concept, design & code by ghostly.grl ♥`, 'color:#1f9a3c;font-family:monospace');
  NT.record = () => { const n = NT.get('touch', 0); return n ? `touch attempts: ${n}. we saw.` : 'touch attempts: 0. thank you.'; };
})();
