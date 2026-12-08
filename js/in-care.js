/* ═══════════════════════════════════════════════════════════════
   NO TOCAR — in care
   concept, design & code by ghostly.grl ♥

   01 head: the count rolls up to 47, like the dawn round
   02 walkway: eight cards, each opens a guest file
   03 quarantine: thirty-nine guests as a line-up. closed.
   04 next out: a live countdown to 06.10h in misiones
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM } = NT;
  const G = window.gsap && window.ScrollTrigger && !RM;

  /* ═══════════ the guests you may see ═══════════ */
  const WALK = (NT.guests = [
    { n: '0412', sp: 'Jaguar cub', lat: 'Panthera onca', c: 'pk', sh: 'a', img: 'HOME/card-jaguar.jpg', where: 'block c · walkway east', why: 'hit on ruta 12', since: '14 september', out: 'when she hunts alone', eats: 'whatever she finds. we only hide it', look: 'She sleeps on the log until four. Watch the ears: they turn before she does.' },
    { n: '0388', sp: 'Toco toucan', lat: 'Ramphastos toco', c: 'or', sh: 'b', img: 'HOME/card-toucan.jpg', where: 'flight cage · north', why: 'seized from a suitcase at the border', since: '2 august', out: 'when the beak heals', eats: 'papaya, figs, the odd lizard', look: 'The beak is hollow and weighs less than an egg. He throws the fruit up to swallow it.' },
    { n: '0420', sp: 'Broad-snouted caiman', lat: 'Caiman latirostris', c: 'bl', sh: 'c', img: 'HOME/card-caiman.jpg', where: 'the pond · keep back', why: 'found in a swimming pool', since: '19 november', out: 'friday, 06.10h', eats: 'fish, snails, once a week', look: 'Count the seconds between two blinks. If the back is dry, he is warm enough.' },
    { n: '0397', sp: 'Black howler', lat: 'Alouatta caraya', c: 'gr', sh: 'd', img: 'HOME/card-howler.jpg', where: 'the big fig · look up', why: 'six years as a pet', since: '30 march', out: 'staying. he teaches the young ones', eats: 'leaves. only leaves. he checks', look: 'At 09.30 he howls and the young ones copy him. That is the whole lesson.' },
    { n: '0405', sp: 'Ocelot', lat: 'Leopardus pardalis', c: 'gr', sh: 'b', img: 'INCARE/ocelot.jpg', note: 'PHOTO · ocelot in low light, close', where: 'block c · the dark end', why: 'caught in a chicken coop', since: '21 october', out: 'in two weeks, at night', eats: 'not chickens. not any more', look: 'Nocturnal. In daylight you get a tail, if you are quiet. That counts.' },
    { n: '0416', sp: 'Red-and-green macaw', lat: 'Ara chloropterus', c: 'bl', sh: 'd', img: 'INCARE/macaw.jpg', note: 'PHOTO · red-and-green macaw, wings open or perched', where: 'flight cage · south', why: 'sold at a market, wings clipped', since: '6 november', out: 'when the feathers grow back', eats: 'palm nuts, cracked by herself', look: 'Flight practice at 17.00. She turns left badly. Right is fine.' },
    { n: '0409', sp: 'South American coati', lat: 'Nasua nasua', c: 'pk', sh: 'c', img: 'INCARE/coati.jpg', note: 'PHOTO · coati, nose up, on the ground', where: 'the ground pen · walkway west', why: 'raised on biscuits by tourists', since: '28 october', out: 'when he stops begging', eats: 'beetles, fruit, no biscuits', look: 'The nose moves on its own. He digs with it. Do not offer him anything.' },
    { n: '0423', sp: 'Lowland tapir calf', lat: 'Tapirus terrestris', c: 'or', sh: 'a', img: 'INCARE/tapir.jpg', note: 'PHOTO · tapir calf with stripes, side view', where: 'the mud · bring patience', why: 'orphaned by a truck', since: '1 december', out: 'next winter', eats: 'milk, then leaves, then everything', look: 'Striped like a watermelon. The stripes fade as she grows, so draw them now.' },
  ]);

  /* ═══════════ the ones you may not ═══════════ */
  const Q = `Capybara|dog bite;Crab-eating fox|wire snare;Plush-crested jay|kept in a cage;Plush-crested jay|same cage;Burrowing owl|flew into a window;Black-and-white tegu|released pet;Yellow anaconda|ruta 12;Red-footed tortoise|found in a suitcase;Red-footed tortoise|same suitcase;Southern tamandua|power line;Nine-banded armadillo|dog bite;Chestnut-eared aracari|fell from the nest;Blue-fronted amazon|seized at the border;Blue-fronted amazon|seized at the border;Blue-fronted amazon|seized at the border;Maroon-bellied parakeet|sold at a market;Great kiskadee|glue trap;Azara's agouti|ruta 101;Neotropical otter|fishing net;Black capuchin|kept on a chain;Black capuchin|kept as a pet;Margay|chicken coop;Tayra|ruta 12;Paca|hunters' dog;Brown brocket deer|fence wire;Collared peccary|orphaned;Roadside hawk|ruta 12, obviously;Tropical screech owl|fell from the nest;Tropical screech owl|same nest;Ferruginous pygmy owl|window;White-eared opossum|dog bite;White-eared opossum|mother hit on the road;Green-billed toucan|slingshot;Surucua trogon|window;Swallow-tailed hummingbird|found inside a kitchen;False coral snake|garden, shovel;Boa constrictor|released pet;Hilaire's side-necked turtle|fishing hook;Giant anteater|fire`;
  const qEl = $('.js-q');
  if (qEl) Q.split(';').forEach((s, i) => {
    const [sp, why] = s.split('|'), el = document.createElement('span');
    el.textContent = sp; el.dataset.cur = 'nº ' + String(426 + i).padStart(4, '0') + ' · ' + why;
    qEl.appendChild(el);
  });

  /* ═══════════ cards ═══════════ */
  const grid = $('.js-cards');
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const two = (s) => { const w = s.split(' '); const h = Math.ceil(w.length / 2); return esc(w.slice(0, h).join(' ')) + '<br>' + esc(w.slice(h).join(' ')); };
  if (grid) {
    grid.innerHTML = WALK.map((g) => `
      <button class="card card--${g.c}" id="${g.n}" data-n="${g.n}" data-cur="open nº ${g.n}">
        <span class="card-top"><span>No Toc<i>a</i>r</span><span>${esc(g.where).replace(' · ', '<br>')}</span></span>
        <i class="card-sun"></i>
        <span class="slot card-im card-im--${g.sh}${g.tint ? ' card-im--tint' : ''}" data-img="${g.img}" data-note="${g.note || ''}"></span>
        <span class="card-t">${two(g.sp)}</span>
        <span class="card-n">Nº ${g.n}</span>
        <span class="card-d">${esc(g.why)}<br>leaving ${esc(g.out)}</span>
      </button>`).join('');
    NT.slots(grid);
  }

  /* ═══════════ the guest file ═══════════ */
  const file = $('.file');
  const open = (n) => {
    const g = WALK.find((x) => x.n === n); if (!g || !file) return;
    $('.file-n', file).textContent = 'Nº ' + g.n;
    $('.file-sp', file).textContent = g.sp;
    $('.file-lat', file).textContent = g.lat;
    $('.file-ph', file).innerHTML = `<span class="slot${g.tint ? ' card-im--tint' : ''}" data-img="${g.img}"></span>`;
    NT.slots(file);
    $('.file-rows', file).innerHTML = [['arrived', g.since], ['reason', g.why], ['where', g.where], ['eats', g.eats], ['leaving', g.out]].map(([k, v]) => `<p class="raw-row"><span>${k}</span><b>${esc(v)}</b></p>`).join('');
    $('.file-look', file).textContent = g.look;
    file.scrollTop = 0; file.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-file'); NT.lenis && NT.lenis.stop();
    history.replaceState(null, '', '#' + g.n);
    if (G) gsap.fromTo($$('.file > *:not(.file-x)', file), { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.045, delay: 0.2, ease: 'expo.out' });
  };
  const close = () => {
    if (!document.body.classList.contains('has-file')) return;
    document.body.classList.remove('has-file'); file.setAttribute('aria-hidden', 'true');
    NT.lenis && NT.lenis.start(); history.replaceState(null, '', location.pathname);
  };
  grid && grid.addEventListener('click', (e) => { const c = e.target.closest('.card'); if (c) open(c.dataset.n); });
  $('.file-x') && $('.file-x').addEventListener('click', close);
  $('.file-bg') && $('.file-bg').addEventListener('click', close);
  addEventListener('keydown', (e) => e.key === 'Escape' && close());
  NT.file = open;

  /* arriving from a card on the home page: in-care.html#0412 */
  const want = location.hash.slice(1);
  if (WALK.some((g) => g.n === want)) NT.ready.then(() => setTimeout(() => {
    const el = document.getElementById(want);
    NT.lenis ? NT.lenis.scrollTo(el, { offset: -innerHeight * 0.2, duration: 1.4 }) : el.scrollIntoView({ block: 'center' });
    el.classList.add('is-hit'); setTimeout(() => { el.classList.remove('is-hit'); open(want); }, 1500);
  }, 900));

  /* ═══════════ date + countdown to the next 06.10h ═══════════ */
  const paint = (n = NT.now()) => {
    $$('.js-weekday').forEach((el) => (el.textContent = n.weekday));
    $$('.js-date').forEach((el) => (el.textContent = n.day + ' ' + n.month));
    const d = (370 - n.mins + 1440) % 1440, h = String(Math.floor(d / 60)).padStart(2, '0'), m = String(d % 60).padStart(2, '0');
    $$('.js-next').forEach((el) => (el.textContent = h + 'h ' + m + 'm'));
    $$('.js-next-h').forEach((el) => (el.textContent = h));
    $$('.js-next-m').forEach((el) => (el.textContent = m));
  };
  paint(); document.addEventListener('nt:minute', (e) => paint(e.detail));

  /* ═══════════ 01 the count: digits roll up, one animal at a time ═══════════ */
  const rolls = $$('.roll').map((r) => {
    const d = +r.dataset.d, inner = document.createElement('span');
    inner.innerHTML = Array.from({ length: d + 1 }, (_, i) => `<i>${i}</i>`).join('');
    r.appendChild(inner); return { inner, d };
  });
  const settle = () => rolls.forEach((r) => (r.inner.style.transform = `translateY(${-r.d * 0.84}em)`));
  if (!G) { settle(); return; }

  gsap.set('.ih-an', { yPercent: 40, opacity: 0 });
  gsap.set(['.ih-org', '.ih-meta', '.ih-w', '.ih-txt > *'], { opacity: 0 });
  NT.ready.then(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    rolls.forEach((r, i) => tl.to(r.inner, { y: () => -r.d * 0.84 + 'em', duration: 1.5 + i * 0.5, ease: 'power3.inOut' }, 0));
    tl.to('.ih-w', { opacity: 1, duration: 0.01 }, 1.7)
      .to(['.ih-org', '.ih-meta'], { opacity: 1, duration: 0.5, stagger: 0.1 }, 0.3)
      .to('.ih-an', { yPercent: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, 0.6)
      .to('.ih-txt > *', { opacity: 1, duration: 0.5, stagger: 0.12 }, 1.2);
  });
  gsap.to('.ih-an', { y: () => -innerHeight * 0.14, ease: 'none', scrollTrigger: { trigger: '.ih', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.ih-num', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.ih', start: 'top top', end: 'bottom top', scrub: true } });

  /* ═══════════ 02 cards dealt in two hands ═══════════ */
  ScrollTrigger.batch('.iw-grid .card', {
    start: 'top 92%', once: true,
    onEnter: (els) => gsap.from(els, { y: innerHeight * 0.4, rotate: (i) => [-9, 6, -5, 10][i % 4], duration: 1.1, stagger: 0.09, ease: 'expo.out', clearProps: 'transform' }),
  });

  /* ═══════════ 03 quarantine: the names are read out ═══════════ */
  gsap.from('.iq-hd h2', { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '.iq', start: 'top bottom', end: 'top 20%', scrub: 0.5 } });
  gsap.from('.iq-list span', { opacity: 0, duration: 0.01, stagger: 0.035, ease: 'none', scrollTrigger: { trigger: '.iq-list', start: 'top 82%' }, clearProps: 'opacity' });

  /* ═══════════ 04 next out: the caiman walks off the top of the page ═══════════ */
  gsap.fromTo('.io-an', { yPercent: 45 }, { yPercent: -55, ease: 'none', scrollTrigger: { trigger: '.io', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.io-list .tl-r', { xPercent: -4, opacity: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: '.io-list', start: 'top 86%' }, clearProps: 'opacity,transform' });
  gsap.fromTo('.ft-big', { letterSpacing: '.02em' }, { letterSpacing: '-.065em', ease: 'none', scrollTrigger: { trigger: '.ft', start: 'top 90%', end: 'top 20%', scrub: 0.5 } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
