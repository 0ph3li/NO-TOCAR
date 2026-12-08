/* ═══════════════════════════════════════════════════════════════
   NO TOCAR — released
   concept, design & code by ghostly.grl ♥

   01 head: the number counts up to 4,212. scroll and the animal walks away
      from you: smaller, higher, gone
   02 the crate: three planks lift one after the other, the forest is behind
   03 the ledger: the last twelve out (NT.gone), filters, one bar a year
   04 seen again: three camera traps. they keep walking to the right
   05 the whole count
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM } = NT;
  const G = window.gsap && window.ScrollTrigger && !RM;

  /* ═══════════ 03 the ledger ═══════════ */
  NT.gone = [
    { n: '0381–83', sp: 'Three toco toucans', k: 'bird', d: 96, out: '2 dec, 06.10h', where: 'km 12, the old logging road', back: 0 },
    { n: '0402', sp: 'Margay', k: 'mammal', d: 41, out: '27 nov, 21.40h', where: 'the ravine behind block c', back: 0 },
    { n: '0376', sp: 'Coati, a family of four', k: 'mammal', d: 128, out: '19 nov, 06.10h', where: 'urugua-í, north gate', back: 1 },
    { n: '0399', sp: 'Tegu lizard', k: 'reptile', d: 23, out: '14 nov, 11.00h', where: 'the warm rocks, km 1641', back: 0 },
    { n: '0361', sp: 'Black-fronted piping guan', k: 'bird', d: 210, out: '8 nov, 06.10h', where: 'the river, upstream', back: 0 },
    { n: '0394', sp: 'Crab-eating fox', k: 'mammal', d: 52, out: '30 oct, 20.15h', where: 'the edge of the yerba fields', back: 1 },
    { n: '0390', sp: 'Yellow anaconda', k: 'reptile', d: 37, out: '22 oct, 07.00h', where: 'the marsh. we did not stay', back: 0 },
    { n: '0352', sp: 'Capuchin, two brothers', k: 'mammal', d: 301, out: '11 oct, 06.10h', where: 'yacutinga, the tall trees', back: 0 },
    { n: '0385', sp: 'Ferruginous pygmy owl', k: 'bird', d: 19, out: '3 oct, 19.50h', where: 'out of the window, honestly', back: 0 },
    { n: '0370', sp: 'Broad-snouted caiman', k: 'reptile', d: 144, out: '26 sep, 06.10h', where: 'the lagoon at km 1629', back: 0 },
    { n: '0344', sp: 'Lowland tapir', k: 'mammal', d: 512, out: '14 sep, 05.50h', where: 'the salt lick, 9 km north', back: 1 },
    { n: '0379', sp: 'Surucua trogon', k: 'bird', d: 12, out: '9 sep, 06.10h', where: 'the fig by the gate', back: 0 },
  ];
  const list = $('.js-lg'), nEl = $('.js-lg-n');
  if (list) {
    list.innerHTML = NT.gone.map((g) => `<li class="lg-r" data-k="${g.k}" data-back="${g.back}"><span>nº ${g.n}</span><span><span class="lg-w">${g.sp}</span></span><span class="lg-d">${g.d} days</span><span class="lg-d">${g.out}</span><span class="lg-d">${g.where}</span><span><b class="lg-b${g.back ? ' is-yes' : ''}">${g.back ? 'once' : 'no'}</b></span></li>`).join('');
    const rows = $$('.lg-r', list);
    $$('.lg-fil .pill').forEach((b) => b.addEventListener('click', () => {
      $$('.lg-fil .pill').forEach((o) => o.classList.toggle('is-on', o === b));
      const f = b.dataset.f;
      const on = rows.filter((r) => { const s = f === 'all' || (f === 'back' ? r.dataset.back === '1' : r.dataset.k === f); r.hidden = !s; return s; });
      nEl.textContent = on.length;
      if (G) { gsap.fromTo(on, { xPercent: -6, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.5, stagger: 0.04, ease: 'power3.out', clearProps: 'opacity,transform' }); ScrollTrigger.refresh(); }
    }));
  }

  /* one bar a year, 1998 → 2026. together they make 4,212 */
  const YEARS = [38, 61, 74, 92, 88, 105, 97, 121, 134, 118, 142, 151, 139, 163, 170, 158, 177, 169, 184, 192, 176, 201, 143, 188, 207, 214, 196, 205, 109];
  const bars = $('.js-yr'), yl = $('.js-yr-l');
  if (bars) {
    const max = Math.max(...YEARS);
    bars.innerHTML = YEARS.map((v, i) => `<i style="--h:${(v / max).toFixed(3)}" data-cur="${1998 + i} · ${v}" data-y="${1998 + i}" data-v="${v}"></i>`).join('');
    const base = yl.textContent;
    $$('i', bars).forEach((b) => {
      b.addEventListener('pointerenter', () => { yl.textContent = `${b.dataset.y} · ${b.dataset.v} out${b.dataset.y === '2026' ? ' so far' : ''}`; });
      b.addEventListener('pointerleave', () => { yl.textContent = base; });
    });
  }

  /* ═══════════ 02 the crate: which line is up ═══════════ */
  const steps = $$('.cr-steps li'), crN = $('.js-cr-n');
  let cur = -1;
  const step = (i) => { if (i === cur) return; cur = i; steps.forEach((s, k) => s.classList.toggle('is-on', k === i)); crN.textContent = `${i + 1} / ${steps.length}`; };
  step(0);

  if (!G) { step(steps.length - 1); $('.cr-door') && ($('.cr-door').style.display = 'none'); return; }

  /* ═══════════ 01 head ═══════════ */
  const num = $('.js-gone'), o = { v: 0 };
  const fmt = (v) => Math.round(v).toLocaleString('en-US');
  num.textContent = '0';
  gsap.set('.rh-walk', { scale: 1.5, yPercent: 30, opacity: 0 });
  gsap.set(['.rh-side', '.rh-scroll', '.rh-num span'], { opacity: 0 });
  NT.ready.then(() => {
    gsap.timeline({ delay: 0.15 })
      .to(o, { v: 4212, duration: 2.2, ease: 'power3.out', onUpdate: () => { num.textContent = fmt(o.v); } })
      .to('.rh-walk', { scale: 1, yPercent: 0, opacity: 1, duration: 1.6, ease: 'power3.out' }, 0.2)
      .to('.rh-num span', { opacity: 1, duration: 0.4 }, 1.9)
      .to(['.rh-side', '.rh-scroll'], { opacity: 1, duration: 0.6, stagger: 0.1 }, 1.2);
  });
  /* it walks away: smaller, higher, and it does not look round */
  gsap.fromTo('.rh-an', { scale: 1, yPercent: 0 }, { scale: 0.12, yPercent: -62, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.rh', start: 'top top', end: 'bottom 12%', scrub: 0.6 } });

  /* ═══════════ 02 the crate ═══════════ */
  const planks = $$('.cr-door i');
  gsap.timeline({ scrollTrigger: { trigger: '.cr', start: 'top top', end: '+=260%', pin: '.cr-pin', scrub: 0.6, onUpdate: (st) => step(Math.min(steps.length - 1, Math.floor(st.progress * steps.length * 0.999))) } })
    .to({}, { duration: 0.22 })
    .to(planks[1], { yPercent: -101, duration: 0.3, ease: 'power2.inOut' })
    .to(planks[0], { yPercent: -101, duration: 0.3, ease: 'power2.inOut' }, '-=0.18')
    .to(planks[2], { yPercent: -101, duration: 0.3, ease: 'power2.inOut' }, '-=0.18')
    .fromTo('.cr-im', { scale: 1.18 }, { scale: 1, duration: 0.7, ease: 'none' }, 0.22)
    .to({}, { duration: 0.1 });

  /* ═══════════ 03 ledger + bars ═══════════ */
  gsap.from('.lg-r', { xPercent: -5, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: '.lg-list', start: 'top 84%' }, clearProps: 'opacity,transform' });
  gsap.from('.yr-bars i', { scaleY: 0, duration: 0.9, stagger: 0.025, ease: 'expo.out', scrollTrigger: { trigger: '.yr', start: 'top 82%' }, clearProps: 'transform' });
  gsap.fromTo('.lg-an', { xPercent: -140 }, { xPercent: 20, ease: 'none', scrollTrigger: { trigger: '.lg', start: 'top bottom', end: 'top top', scrub: 0.8 } });

  /* ═══════════ 04 seen again: they keep walking to the right ═══════════ */
  [['.sa-f--a', -4, 8], ['.sa-f--b', -22, 10], ['.sa-f--c', -34, 14]].forEach(([s, a, b]) =>
    gsap.fromTo(s, { xPercent: a }, { xPercent: b, ease: 'none', scrollTrigger: { trigger: '.sa-row', start: 'top bottom', end: 'bottom top', scrub: 0.6 } }));
  gsap.from('.sa-h', { xPercent: -14, ease: 'none', scrollTrigger: { trigger: '.sa', start: 'top bottom', end: 'top 20%', scrub: 0.5 } });

  /* ═══════════ 05 the whole count ═══════════ */
  $$('.wc-list li').forEach((li) => {
    const b = $('b', li), to = +b.textContent.replace(/\D/g, ''), c = { v: 0 };
    gsap.to(c, { v: to, duration: 1.4, ease: 'power3.out', onUpdate: () => { b.textContent = fmt(c.v); }, scrollTrigger: { trigger: li, start: 'top 88%' } });
  });
  gsap.fromTo('.ft-big', { letterSpacing: '.02em' }, { letterSpacing: '-.065em', ease: 'none', scrollTrigger: { trigger: '.ft', start: 'top 90%', end: 'top 20%', scrub: 0.5 } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
