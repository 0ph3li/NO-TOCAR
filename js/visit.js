/* ═══════════════════════════════════════════════════════════════
   NO TOCAR — visit
   concept, design & code by ghostly.grl ♥

   01 head: the gate says one word, live on misiones time: Open. / Closed.
      closed turns the poster dark. forty people at a time, counted
   02 the road: four kilometres of ruta 12, town to gate. the kilometre
      posts slide past and your volume drops from 96 dB to 0
   03 the gate: prices and what to know
   04 the pocket check: tap what you are carrying (NT.pockets)
   05 find us
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM } = NT;
  const G = window.gsap && window.ScrollTrigger && !RM;

  /* ═══════════ 01 the gate, right now ═══════════ */
  const vh = $('.vh'), stateEl = $('.js-state'), lead = $('.js-vlead'), inEl = $('.js-in'), nextK = $('.js-nextk'), nextEl = $('.js-next');
  const hm = (d) => String(Math.floor(d / 60)).padStart(2, '0') + 'h ' + String(d % 60).padStart(2, '0') + 'm';
  /* how many are on the walkway: a slow wave over the day, the same for everybody at the same minute */
  const inside = (m) => Math.max(3, Math.min(40, Math.round(26 + 12 * Math.sin((m - 450) / 660 * Math.PI) + 5 * Math.sin(m / 7))));
  const paint = (n = NT.now()) => {
    const open = NT.isOpen(n), late = open && n.mins >= 1020;
    vh.classList.toggle('is-closed', !open);
    vh.dataset.ground = open ? 'yellow' : 'dark';
    stateEl.textContent = open ? 'Open' : 'Closed';
    const k = open ? inside(n.mins) : 0;
    inEl.textContent = k;
    if (!open) { lead.textContent = n.mins < 450 ? 'We open at 07.30h. Until then it is theirs.' : 'Closed for the night. The owls have the place.'; nextK.textContent = 'opens in'; nextEl.textContent = hm((450 - n.mins + 1440) % 1440); }
    else if (late) { lead.textContent = 'Open, but the gate stopped letting people in at 17.00h. Tomorrow.'; nextK.textContent = 'closes in'; nextEl.textContent = hm(1110 - n.mins); }
    else { lead.textContent = k >= 40 ? 'Open and full. Wait in the shade, somebody always leaves.' : `Open. There is room for ${40 - k} more, if they whisper.`; nextK.textContent = 'last entry in'; nextEl.textContent = hm(1020 - n.mins); }
    dispatchEvent(new Event('scroll')); /* the header reads the ground again */
  };
  paint(); document.addEventListener('nt:minute', (e) => paint(e.detail));
  NT.gate = paint; /* try: NT.gate({ mins: 1300 }) */

  /* ═══════════ 04 the pocket check ═══════════ */
  NT.pockets = [
    { t: 'Water', ok: 1, say: 'Yes. Drink it quietly.' },
    { t: 'Perfume', ok: 0, say: 'No. The tapir smells you from the car park and goes to the mud.' },
    { t: 'A hat', ok: 1, say: 'Yes. Not the one with the bell.' },
    { t: 'Snacks', ok: 0, say: 'No. The coati hears a wrapper at eighty metres. We spent months on him.' },
    { t: 'Binoculars', ok: 1, say: 'Yes. This is the correct way to get closer.' },
    { t: 'The flash', ok: 0, say: 'No. Photos are fine. Lightning is not.' },
    { t: 'A pencil', ok: 1, say: 'Yes. Draw what it did, not what it looks like.' },
    { t: 'A speaker', ok: 0, say: 'No. And we will remember your face.' },
    { t: 'Your phone', ok: 1, say: 'Yes, on silent, since km 1638.' },
    { t: 'A drone', ok: 0, say: 'No. To a macaw that is a hawk.' },
    { t: 'Bread for them', ok: 0, say: 'No. Kind, and no. They have to forget that people mean food.' },
    { t: 'Patience', ok: 1, say: 'Yes. Bring more than you think.' },
    { t: 'Your dog', ok: 0, say: 'No. Not even the small polite one.' },
  ];
  const box = $('.js-pc'), pcN = $('.js-pc-n'), pcSay = $('.js-pc-say');
  if (box) {
    box.innerHTML = NT.pockets.map((p, i) => `<button class="pc-i" data-i="${i}" data-cur="${p.ok ? 'tap' : 'tap. go on'}" style="--rot:${[-3, 2, -2, 3][i % 4]}deg"><span>${p.t}</span></button>`).join('');
    const seen = new Set();
    $$('.pc-i', box).forEach((b) => b.addEventListener('click', () => {
      const p = NT.pockets[+b.dataset.i];
      b.classList.add(p.ok ? 'is-yes' : 'is-no'); seen.add(b.dataset.i);
      pcN.textContent = seen.size + '/' + NT.pockets.length; pcSay.textContent = p.say;
      if (!p.ok) NT.spook && NT.spook(0.5);
      if (seen.size === NT.pockets.length) setTimeout(() => { pcSay.textContent = 'That is everything. Six stay in the car, seven come in. You may walk.'; }, 2600);
    }));
  }

  if (!G) { $$('.rd-strip li').forEach((l) => l.classList.add('is-on')); $('.js-vol').textContent = '0'; return; }

  /* ═══════════ 01 head ═══════════ */
  gsap.set('.vh-w', { yPercent: 30, opacity: 0 });
  gsap.set('.vh-an', { yPercent: 60 });
  gsap.set('.vh-side', { opacity: 0 });
  NT.ready.then(() => {
    gsap.timeline({ delay: 0.15 })
      .to('.vh-w', { yPercent: 0, opacity: 1, duration: 1.2, ease: 'expo.out' })
      .to('.vh-an', { yPercent: 0, duration: 1.6, ease: 'power3.out' }, 0.5)
      .to('.vh-side', { opacity: 1, duration: 0.6 }, 0.8);
  });
  gsap.to('.vh-w', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.vh', start: 'top top', end: 'bottom top', scrub: true } });

  /* ═══════════ 02 the road ═══════════ */
  const strip = $('.js-strip'), posts = $$('li', strip), vol = $('.js-vol'), dot = $('.js-rd-dot'), line = $('.rd-line');
  let on = -1;
  const road = (p) => {
    const i = Math.min(posts.length - 1, Math.round(p * (posts.length - 1)));
    if (i !== on) { on = i; posts.forEach((l, k) => l.classList.toggle('is-on', k === i)); }
    vol.textContent = Math.round(96 * (1 - p));
    dot.style.transform = `translateX(${p * (line.offsetWidth - 14)}px)`;
  };
  road(0);
  gsap.timeline({ scrollTrigger: { trigger: '.rd', start: 'top top', end: '+=320%', pin: '.rd-pin', scrub: 0.6, invalidateOnRefresh: true, onUpdate: (st) => road(st.progress) } })
    .to({}, { duration: 0.1 })
    .to(strip, { x: () => -(posts[posts.length - 1].offsetLeft - posts[0].offsetLeft), duration: 1, ease: 'none' }, 0.1)
    .fromTo('.rd-im', { scale: 1, yPercent: 0 }, { scale: 1.25, yPercent: -4, duration: 1.2, ease: 'none' }, 0)
    .to({}, { duration: 0.1 });

  /* ═══════════ 03 + 04 + 05 ═══════════ */
  gsap.from('.gt-list li', { xPercent: -4, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: '.gt-grid', start: 'top 84%' }, clearProps: 'opacity,transform' });
  gsap.fromTo('.gt-im', { yPercent: 12 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.gt-ph', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.pc-i', { y: -60, rotation: () => gsap.utils.random(-14, 14), opacity: 0, duration: 0.8, stagger: 0.05, ease: 'bounce.out', scrollTrigger: { trigger: '.pc-items', start: 'top 82%' }, clearProps: 'opacity,transform' });
  gsap.from('.pc-h', { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.pc', start: 'top bottom', end: 'top 20%', scrub: 0.5 } });
  gsap.fromTo('.fu-im', { yPercent: 10 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.fu', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.ft-big', { letterSpacing: '.02em' }, { letterSpacing: '-.065em', ease: 'none', scrollTrigger: { trigger: '.ft', start: 'top 90%', end: 'top 20%', scrub: 0.5 } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
