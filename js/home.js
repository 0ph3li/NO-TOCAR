/* ═══════════════════════════════════════════════════════════════
   NO TOCAR — home
   concept, design & code by ghostly.grl ♥

   01 hero: the letters arrive from the edges, the animal steps out
   02 rules: pinned. NO stays, the word rolls like a counter
   03 today: the programme knows what time it is in misiones
   04 in care: the cards are dealt onto the forest
   05 field school: the title is pulled out to full width
   06 released: three panels drift apart, the number counts
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, clamp } = NT;
  const G = window.gsap && window.ScrollTrigger && !RM;

  /* ═══════════ 03 today: date + what is happening now ═══════════ */
  const rows = $$('.tl-r');
  const paint = (n = NT.now()) => {
    $$('.js-weekday').forEach((el) => (el.textContent = n.weekday));
    $$('.js-date').forEach((el) => (el.textContent = n.day + ' ' + n.month));
    $$('.js-day').forEach((el) => (el.textContent = n.weekday.slice(0, 2) + String(n.day).padStart(2, '0')));
    let cur = -1;
    rows.forEach((r, i) => { const [h, m] = r.dataset.t.split(':').map(Number); if (h * 60 + m <= n.mins) cur = i; });
    rows.forEach((r, i) => { r.classList.toggle('is-now', i === cur); r.classList.toggle('is-past', cur > -1 && i < cur); });
  };
  paint();
  document.addEventListener('nt:minute', (e) => paint(e.detail));

  /* ═══════════ 02 rules: steps (works without gsap too) ═══════════ */
  const words = $('.rules-words'), txt = $$('.rules-txt p'), idx = $('.rules-i');
  let step = -1;
  const setStep = (i) => {
    if (i === step) return; step = i;
    if (words) words.style.transform = `translateY(${-i}em)`;
    txt.forEach((p, k) => p.classList.toggle('is-on', k === i));
    if (idx) idx.textContent = String(i + 1).padStart(2, '0');
    if (i > 0) NT.spook(0.6);   /* every new rule startles the frog a little */
  };
  setStep(0);

  if (!G) return;

  /* ═══════════ 01 hero ═══════════ */
  gsap.set('.hero-no', { xPercent: -115 });
  gsap.set('.hero-to', { xPercent: 115 });
  gsap.set('.hero-an', { yPercent: 60, opacity: 0 });
  gsap.set(['.hero-a p', '.hero-c > *', '.hero-b > *', '.hero-st'], { opacity: 0 });
  const heroIn = () => {
    gsap.timeline({ delay: 0.15 })
      .to('.hero-no', { xPercent: 0, duration: 1.1, ease: 'expo.out' })
      .to('.hero-to', { xPercent: 0, duration: 1.1, ease: 'expo.out' }, '<.08')
      .to('.hero-an', { yPercent: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }, '<.35')
      .to(['.hero-a p', '.hero-c > *'], { opacity: 1, duration: 0.01, stagger: 0.07, ease: 'none' }, '<.2')   /* printed on, line by line */
      .to('.hero-b > *', { opacity: 1, duration: 0.5, stagger: 0.12 }, '<.3')
      .fromTo('.hero-st', { opacity: 0, scale: 1.8, rotate: -30 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.25, ease: 'power4.in' }, '<.2');
  };
  NT.ready.then(heroIn);

  /* letters and animal leave at different speeds */
  gsap.to('.hero-no', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-to', { yPercent: 22, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-an', { y: () => -innerHeight * 0.16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* ═══════════ 02 rules: pin, roll the word, turn the arc, move the circles ═══════════ */
  words.style.transition = 'transform .55s cubic-bezier(.7, 0, .2, 1)';
  const N = 5;
  ScrollTrigger.create({
    trigger: '.rules', start: 'top top', end: () => '+=' + innerHeight * 3.2, pin: '.rules-pin', anticipatePin: 1,
    onUpdate: (st) => setStep(clamp(Math.floor(st.progress * N), 0, N - 1)),
  });
  const rsc = { trigger: '.rules', start: 'top bottom', end: () => '+=' + innerHeight * 5.2, scrub: 0.6 };
  gsap.fromTo('.rules-arc', { rotate: -40 }, { rotate: 150, ease: 'none', transformOrigin: '50% 50%', scrollTrigger: rsc });
  gsap.fromTo('.rc-1', { xPercent: -20, yPercent: 10 }, { xPercent: 26, yPercent: -6, ease: 'none', scrollTrigger: rsc });
  gsap.fromTo('.rc-2', { xPercent: 30, yPercent: -30 }, { xPercent: -18, yPercent: 26, ease: 'none', scrollTrigger: rsc });
  gsap.fromTo('.rc-3', { xPercent: -10, yPercent: 40 }, { xPercent: 40, yPercent: -30, ease: 'none', scrollTrigger: rsc });

  /* ═══════════ 03 today: the big date slides under the rules, rows are ruled in ═══════════ */
  gsap.fromTo('.today-big', { xPercent: -12 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.today', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('.tl-g').forEach((g) => {
    gsap.from($$('.tl-r', g), {
      xPercent: -4, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out',
      scrollTrigger: { trigger: g, start: 'top 86%' }, clearProps: 'opacity,transform',
    });
  });
  gsap.fromTo('.today-an', { yPercent: 18 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.today', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ═══════════ 04 in care: cards dealt, forest drifts ═══════════ */
  gsap.fromTo('.care-bg', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.care', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.card', {
    y: () => innerHeight * 0.5, rotate: (i) => [-9, 6, -5, 10][i], duration: 1.1, stagger: 0.1, ease: 'expo.out',
    scrollTrigger: { trigger: '.care-row', start: 'top 88%' },
  });

  /* ═══════════ 05 field school ═══════════ */
  gsap.fromTo('.school-hd h2', { scaleX: 0.5 }, { scaleX: 1.16, ease: 'none', scrollTrigger: { trigger: '.school', start: 'top 90%', end: 'top 10%', scrub: 0.5 } });
  gsap.fromTo('.school-an', { yPercent: 22 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.school', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.school-f li', { xPercent: 40, opacity: 0, duration: 0.7, stagger: 0.09, ease: 'expo.out', scrollTrigger: { trigger: '.school-f', start: 'top 85%' } });

  /* ═══════════ 06 released: panels drift apart, the number counts ═══════════ */
  [['.rel-p1', 14, -10], ['.rel-p2', 4, -22], ['.rel-p3', -6, -34]].forEach(([s, a, b]) =>
    gsap.fromTo(s, { yPercent: a }, { yPercent: b, ease: 'none', scrollTrigger: { trigger: '.rel', start: 'top bottom', end: 'bottom top', scrub: true } }));
  const cnt = $('.js-count');
  if (cnt) {
    const to = +cnt.dataset.to, o = { v: to - 240 };
    const fmt = (v) => Math.round(v).toLocaleString('en-US');
    cnt.textContent = fmt(o.v);
    gsap.to(o, { v: to, duration: 2.4, ease: 'power3.out', onUpdate: () => (cnt.textContent = fmt(o.v)), scrollTrigger: { trigger: '.rel-big', start: 'top 85%' } });
  }
  gsap.from('.rel-big span', { xPercent: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.rel-big', start: 'top 85%' } });

  /* ═══════════ footer ═══════════ */
  gsap.fromTo('.ft-big', { letterSpacing: '.02em' }, { letterSpacing: '-.065em', ease: 'none', scrollTrigger: { trigger: '.ft', start: 'top 90%', end: 'top 20%', scrub: 0.5 } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
