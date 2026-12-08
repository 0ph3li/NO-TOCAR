/* ═══════════════════════════════════════════════════════════════
   NO TOCAR — field school
   concept, design & code by ghostly.grl ♥

   01 head: the title is pulled out to full width
   02 exercise one: stay still for ten seconds. really.
      move and the count starts again. at ten, somebody comes to look at you
   03 the class, minute by minute
   04 questions: you guess, then you open
   05 bring a class: a request that stays in this browser (nt-class)
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const { $, $$, RM, clamp } = NT;
  const G = window.gsap && window.ScrollTrigger && !RM;

  /* ═══════════ 02 exercise one ═══════════ */
  const ex = $('.ex'), secs = $('.js-secs'), say = $('.js-say'), bestEl = $('.js-best');
  if (ex) {
    const GOAL = 10;
    let t = 0, last = performance.now(), seen = false, done = false, fails = 0, moved = false;
    let best = NT.get('still', 0);
    const fmt = (v) => v.toFixed(1).padStart(4, '0');
    bestEl.textContent = fmt(best);
    new IntersectionObserver((en) => { seen = en[0].isIntersecting; last = performance.now(); }, { threshold: 0.55 }).observe(ex);
    const lines = ['Again. From zero.', 'You moved. Everybody saw.', 'The coati does this better than you.', 'Again. Breathe through the nose.', 'A six year old got to forty.'];
    const tick = (now) => {
      const dt = (now - last) / 1000; last = now;
      if (seen && !done) {
        if (NT.noise > 0.1) {
          if (t > 1.2) { fails++; say.textContent = lines[(fails - 1) % lines.length]; NT.spook(0.4); }
          t = 0; moved = true;
        } else if (moved || t > 0) {
          t += Math.min(dt, 0.1);
          if (t > 6) say.textContent = 'Nearly. Do not get excited.';
          else if (t > 2.5) say.textContent = 'Good. Keep going.';
        } else t += Math.min(dt, 0.1);
        if (t > best) { best = t; bestEl.textContent = fmt(Math.min(best, GOAL)); }
        if (t >= GOAL) {
          done = true; t = GOAL; NT.set('still', GOAL); NT.quiet(8000);
          ex.classList.add('is-done');
          say.textContent = fails ? `Ten. It took you ${fails + 1} tries. Somebody came to look.` : 'Ten, first try. Somebody came to look.';
        }
        secs.textContent = fmt(t);
        ex.style.setProperty('--ex', clamp(t / GOAL).toFixed(3));
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    NT.again = () => { done = false; t = 0; fails = 0; ex.classList.remove('is-done'); say.textContent = 'From zero.'; return 'from zero.'; };
    say.addEventListener('click', () => done && NT.again());
  }

  /* ═══════════ 04 questions: one open at a time ═══════════ */
  const qs = $$('.qa-i');
  qs.forEach((d) => d.addEventListener('toggle', () => {
    if (!d.open) return;
    qs.forEach((o) => o !== d && (o.open = false));
    if (G) gsap.fromTo($('p', d), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' });
  }));

  /* ═══════════ 05 bring a class ═══════════ */
  const form = $('.bk-f');
  if (form) {
    let n = 12;
    const nEl = $('.js-n'), nMsg = $('.js-nmsg'), ok = $('.bk-ok');
    const paintN = () => { nEl.textContent = n; nMsg.textContent = n === 12 ? 'a full class' : n < 4 ? 'that is a family' : n + ' of 12'; };
    $$('.bk-step', form).forEach((b) => b.addEventListener('click', () => {
      const v = n + +b.dataset.d;
      if (v > 12) { nMsg.textContent = 'twelve is the limit. the animals counted'; return; }
      n = Math.max(1, v); paintN();
    }));
    const day = form.elements.day;
    const d = new Date(Date.now() + 864e5 * 7); day.min = new Date().toISOString().slice(0, 10); day.value = d.toISOString().slice(0, 10);

    const show = (c) => {
      ok.innerHTML = `<b>Nº ${c.no}</b><p>${c.school.replace(/</g, '&lt;')}, ${c.n} children, ${c.day} at ${c.hour}. Come ten minutes early and already whispering.</p>`;
      ok.classList.add('is-on');
    };
    const saved = NT.get('class');
    if (saved) show(saved);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const school = form.elements.school, rule = form.elements.rule;
      const bad = [[school, !school.value.trim()], [day, !day.value], [rule, !rule.checked]];
      bad.forEach(([el, b]) => el.closest('label').classList.toggle('is-bad', b));
      if (bad.some(([, b]) => b)) { (bad.find(([, b]) => b)[0]).focus(); return; }
      const c = { no: 'C-' + String(100 + Math.floor(Math.random() * 900)), school: school.value.trim(), n, day: new Date(day.value + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).toLowerCase(), hour: form.elements.hour.value };
      NT.set('class', c); show(c);
      if (G) gsap.fromTo(ok, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.6)' });
    });
  }

  if (!G) return;

  /* ═══════════ 01 head ═══════════ */
  gsap.set('.sh-hd h1', { scaleX: 0.4, opacity: 0 });
  gsap.set('.sh-an', { xPercent: -40, opacity: 0 });
  gsap.set(['.sh-hd p', '.sh-cta'], { opacity: 0 });
  gsap.set('.sh-f li', { xPercent: 40, opacity: 0 });
  NT.ready.then(() => {
    gsap.timeline({ delay: 0.15 })
      .to('.sh-hd h1', { scaleX: 1.16, opacity: 1, duration: 1.3, ease: 'expo.out' })
      .to('.sh-hd p', { opacity: 1, duration: 0.6 }, 0.5)
      .to('.sh-an', { xPercent: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }, 0.4)
      .to('.sh-f li', { xPercent: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: 'expo.out' }, 0.8)
      .to('.sh-cta', { opacity: 1, duration: 0.5 }, 1.3);
  });
  gsap.to('.sh-an', { y: () => -innerHeight * 0.12, ease: 'none', scrollTrigger: { trigger: '.sh', start: 'top top', end: 'bottom top', scrub: true } });

  /* ═══════════ 02 circles drift ═══════════ */
  gsap.fromTo('.ex-c1', { yPercent: -20 }, { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.ex', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ═══════════ 03 the class ═══════════ */
  gsap.from('.cl-list .tl-r', { xPercent: -4, opacity: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: '.cl-list', start: 'top 84%' }, clearProps: 'opacity,transform' });
  gsap.fromTo('.cl-im--a', { yPercent: 10 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.cl-ph', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.cl-im--b', { yPercent: 34 }, { yPercent: -22, ease: 'none', scrollTrigger: { trigger: '.cl-ph', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ═══════════ 04 + 05 ═══════════ */
  gsap.from('.qa-i', { opacity: 0, y: 30, duration: 0.6, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.qa-list', start: 'top 86%' }, clearProps: 'opacity,transform' });
  gsap.from('.bk-h', { xPercent: -20, ease: 'none', scrollTrigger: { trigger: '.bk', start: 'top bottom', end: 'top 25%', scrub: 0.5 } });
  gsap.fromTo('.ft-big', { letterSpacing: '.02em' }, { letterSpacing: '-.065em', ease: 'none', scrollTrigger: { trigger: '.ft', start: 'top 90%', end: 'top 20%', scrub: 0.5 } });

  /* the pill at the top walks you down to the form */
  $('.sh-cta').addEventListener('click', (e) => { e.preventDefault(); NT.lenis ? NT.lenis.scrollTo('#book', { duration: 2 }) : $('#book').scrollIntoView(); });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
