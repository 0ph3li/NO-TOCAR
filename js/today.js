/* ═══════════════════════════════════════════════════════════════
   NO TOCAR — today
   concept, design & code by ghostly.grl ♥

   01 head: the real hour in misiones, and what is happening in it
   02 the day: you scroll from the dawn round to the owls.
      the hour on the left rolls, a sun crosses the page,
      the ground goes dark → yellow → dark with the gates
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, clamp } = NT;
  const G = window.gsap && window.ScrollTrigger && !RM;

  /* ═══════════ the day ═══════════ */
  const DAY = (NT.day = [
    { k: 'Before the gates · staff only' },
    { t: '05:40', h: 'Dawn round.', p: 'We count everyone. Twice, if the number is wrong. It is usually the coati.', where: 'every block', who: 'staff only', night: 1 },
    { t: '06:10', h: 'Releases, when there are any.', p: 'The crate opens, we step back, nobody claps. Most of them do not look round.', where: 'off site, never the same place', who: 'staff only', night: 1 },
    { t: '07:00', h: 'Breakfast. Toucans first.', p: 'Thirty-one kilos of fruit, cut before sunrise. The toucans go first because they complain.', where: 'the kitchen, then everywhere', who: 'staff only', ph: 'TODAY/breakfast.jpg', sh: 'a' },
    { k: 'Open to visitors · voices down' },
    { t: '07:30', h: 'Gates open.', p: 'From here on, a whisper. The walkway is one way, two metres up, and it does not go faster if you do.', where: 'the gate', who: 'everyone' },
    { t: '08:00', h: 'Field school, first class.', p: 'Twelve children, one biologist, ninety minutes behind the glass with binoculars.', where: 'the glass room', who: 'ages 6 to 12, booked' },
    { t: '09:30', h: 'The howlers howl.', p: 'Nobody asked. It carries three kilometres and it means: this tree is taken.', where: 'the big fig, look up', who: 'everyone', ph: 'TODAY/howlers.jpg', sh: 'b' },
    { t: '11:00', h: 'The caiman takes the sun.', p: 'He walks out of the pond and stops. That is the event. Stay for the blink.', where: 'the pond, keep back', who: 'everyone' },
    { t: '13:00', h: 'Siesta. Everyone.', p: 'Yes, you too. The walkway stays open and nothing on it moves. It is the best hour to look.', where: 'everywhere', who: 'everyone, sitting down' },
    { t: '15:30', h: 'Field school, second class.', p: 'Same glass, different light. The afternoon class gets the tapir awake.', where: 'the glass room', who: 'ages 6 to 12, booked' },
    { t: '17:00', h: 'Flight cage: the macaws practise.', p: 'Forty metres, end to end, until the wings remember. Left turns are still bad.', where: 'flight cage, south side', who: 'everyone', ph: 'TODAY/macaws.jpg', sh: 'c' },
    { k: 'After dark · nobody, not even us' },
    { t: '18:30', h: 'Gates close. Lights off.', p: 'All of them. Half the house wakes up now and would rather not be watched.', where: 'the gate', who: 'out, please', night: 1 },
    { t: '19:30', h: 'Night feed.', p: 'For the ocelot and the margay. Left in the dark, hidden, found by smell.', where: 'block c, the dark end', who: 'one keeper, no torch', night: 1 },
    { t: '21:00', h: 'The owls start their shift.', p: 'We do not know what they do. That is the point of the place.', where: 'unknown', who: 'nobody', night: 1 },
  ]);
  const EV = DAY.filter((d) => d.t);
  const mins = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

  /* which one is happening at this real minute */
  const liveIdx = (n = NT.now()) => { let c = -1; EV.forEach((e, i) => { if (mins(e.t) <= n.mins) c = i; }); return c < 0 ? EV.length - 1 : c; };

  /* ═══════════ render the list ═══════════ */
  const list = $('.js-day-list');
  if (list) list.innerHTML = DAY.map((d) => d.k
    ? `<p class="td-k">${d.k}</p>`
    : `<article class="td-e" data-i="${EV.indexOf(d)}" id="h${d.t.replace(':', '')}"><h3><small>${d.t.replace(':', '.')}h</small>${d.h}</h3><p>${d.p}</p>${d.ph ? `<span class="slot td-ph td-ph--${d.sh}" data-img="${d.ph}"></span>` : ''}</article>`).join('');
  NT.slots(list);
  const els = $$('.td-e');

  /* ═══════════ head: the clock and "right now" ═══════════ */
  const paint = (n = NT.now()) => {
    $$('.js-weekday').forEach((el) => (el.textContent = n.weekday));
    $$('.js-date').forEach((el) => (el.textContent = n.day + ' ' + n.month));
    $$('.js-day').forEach((el) => (el.textContent = n.weekday.slice(0, 2) + String(n.day).padStart(2, '0')));
    $$('.js-clock-h').forEach((el) => (el.textContent = String(n.h).padStart(2, '0')));
    $$('.js-clock-m').forEach((el) => (el.textContent = String(n.m).padStart(2, '0')));
    const li = liveIdx(n);
    $$('.js-what').forEach((el) => (el.textContent = EV[li].h));
    els.forEach((el, i) => el.classList.toggle('is-live', i === li));
  };
  paint(); document.addEventListener('nt:minute', (e) => paint(e.detail));

  const toNow = $('.js-tonow');
  toNow && toNow.addEventListener('click', (e) => {
    e.preventDefault();
    const el = els[liveIdx()];
    NT.lenis ? NT.lenis.scrollTo(el, { offset: -innerHeight * 0.38, duration: 2.2 }) : el.scrollIntoView({ block: 'center' });
  });

  /* ═══════════ the hour on the left: every digit is a little drum ═══════════ */
  const drums = $$('.td-time .roll').map((r) => { const s = document.createElement('span'); s.innerHTML = '0123456789'.split('').map((d) => `<i>${d}</i>`).join(''); r.appendChild(s); return s; });
  const td = $('.td'), whereEl = $('.td-where'), whoEl = $('.td-who');
  let active = -1;
  const activate = (i) => {
    if (i === active || !EV[i]) return; active = i;
    const e = EV[i], dg = e.t.replace(':', '');
    drums.forEach((s, k) => (s.style.transform = `translateY(${-(+dg[k]) * 0.84}em)`));
    if (whereEl) whereEl.textContent = e.where;
    if (whoEl) whoEl.textContent = 'for: ' + e.who;
    els.forEach((el, k) => el.classList.toggle('is-on', k === i));
    const day = !e.night;
    td.classList.toggle('is-day', day); td.dataset.ground = day ? 'yellow' : 'dark';
    dispatchEvent(new Event('scroll'));       /* lets the header pick the right ink */
    if (e.night && i > 0) NT.spook(0.5);
  };
  activate(0);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((en) => en.forEach((x) => x.isIntersecting && activate(+x.target.dataset.i)), { rootMargin: '-46% 0px -52% 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* ═══════════ the sun: rises on the left, sets on the right ═══════════ */
  const sun = $('.td-sun'), dayList = $('.td-list');
  const sky = () => {
    if (!sun || !dayList) return;
    const r = dayList.getBoundingClientRect();
    const p = clamp((innerHeight * 0.5 - r.top) / r.height);
    const w = sun.offsetWidth, x = -w * 0.3 + (innerWidth - w * 0.4) * p, y = innerHeight * 0.92 - Math.sin(Math.PI * p) * innerHeight * 0.86 - w * 0.5;
    sun.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };
  addEventListener('scroll', sky, { passive: true }); addEventListener('resize', sky); sky();

  if (!G) return;

  /* ═══════════ head in ═══════════ */
  gsap.set('.th-an', { yPercent: 40, opacity: 0 });
  gsap.set('.th-day', { xPercent: -30 });
  gsap.set(['.th-org', '.th-meta', '.th-now > *'], { opacity: 0 });
  gsap.set('.th-clock', { yPercent: 110 });
  NT.ready.then(() => {
    gsap.timeline({ delay: 0.15 })
      .to('.th-day', { xPercent: 0, duration: 1.4, ease: 'expo.out' })
      .to('.th-clock', { yPercent: 0, duration: 1.1, ease: 'expo.out' }, 0.15)
      .to('.th-an', { yPercent: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, 0.4)
      .to(['.th-org', '.th-meta'], { opacity: 1, duration: 0.5, stagger: 0.1 }, 0.5)
      .to('.th-now > *', { opacity: 1, duration: 0.5, stagger: 0.12 }, 0.9);
  });
  gsap.to('.th-day', { x: () => innerWidth * 0.08, ease: 'none', scrollTrigger: { trigger: '.th', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.th-an', { y: () => -innerHeight * 0.14, ease: 'none', scrollTrigger: { trigger: '.th', start: 'top top', end: 'bottom top', scrub: true } });

  /* ═══════════ small print ═══════════ */
  gsap.from('.tr-cols > div', { y: 40, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.tr-cols', start: 'top 88%' } });
  gsap.fromTo('.ft-big', { letterSpacing: '.02em' }, { letterSpacing: '-.065em', ease: 'none', scrollTrigger: { trigger: '.ft', start: 'top 90%', end: 'top 20%', scrub: 0.5 } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
