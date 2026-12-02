// All page motion. GSAP + ScrollTrigger, gated by prefers-reduced-motion.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// Smooth scrolling (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync. Off for reduced motion.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const el = document.querySelector(id);
    if (el) { e.preventDefault(); lenis.scrollTo(el as HTMLElement, { offset: 0 }); }
  }));
}

const ease = 'expo.out';
const mm = gsap.matchMedia();

// Slide-in offset for an element based on data-from (left / right / up).
const offset = (el: HTMLElement, d = 80) => {
  const f = el.dataset.from;
  return f === 'left' ? { x: -d } : f === 'right' ? { x: d } : { y: d * 0.75 };
};

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Hero: video zooms in, the info box slides in from the left, the name lifts line by line,
  // underlines draw left to right, then the menu drops in.
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('.hero-line', { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.3)
    .from('.hero-media', { scale: 1.12, duration: 2, ease: 'power3.out' }, 0)
    .from('.hero-fade', { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.8)
    .from('.nav-pill', { y: -60, autoAlpha: 0, duration: 0.9 }, 1.1);
  gsap.to('.hero-media', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Headings (main-site animation, upgraded): text rises from a mask, then the underline grows left to right.
  gsap.utils.toArray<HTMLElement>('.heading-anim').forEach((h) => {
    gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 85%', once: true } })
      .from(h.querySelector('.heading-text'), { yPercent: 105, duration: 1.1, ease })
      .from(h.querySelector('.heading-line'), { scaleX: 0, duration: 1.1, ease: 'power3.inOut' }, '-=0.55');
  });

  gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
    gsap.from(el, { y: 30, autoAlpha: 0, duration: 1, ease, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // Selected work (desktop): the section pins; scrolling picks which project is shown, and each change
  // plays as one complete timed transition (not tied to scroll position), so two slides never sit half-blended.
  mm.add('(min-width: 768px)', () => {
    const section = document.querySelector<HTMLElement>('.work');
    const slides = gsap.utils.toArray<HTMLElement>('.slide');
    const count = document.querySelector('.work-count');
    if (!section || slides.length < 2) return;
    section.classList.add('is-pinned');
    gsap.set(slides.slice(1), { autoAlpha: 0 });
    const steps = slides.length - 1;
    let current = 0;
    let busy: gsap.core.Timeline | null = null;

    const show = (to: number) => {
      if (to === current) return;
      const from = slides[current];
      const next = slides[to];
      const dir = to > current ? 1 : -1;
      busy?.progress(1);
      slides.forEach((s, k) => { if (k !== current && k !== to) gsap.set(s, { autoAlpha: 0 }); });
      busy = gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to(from, { autoAlpha: 0, xPercent: -6 * dir, scale: 0.96, duration: 0.55, ease: 'power2.in' }, 0)
        .fromTo(next, { autoAlpha: 0, xPercent: 8 * dir, scale: 1 }, { autoAlpha: 1, xPercent: 0, duration: 0.8 }, 0.35)
        .fromTo(next.querySelector('.slide-img'), { xPercent: 14 * dir, scale: 1.06 }, { xPercent: 0, scale: 1, duration: 1 }, 0.35)
        .fromTo(next.querySelector('.slide-copy')!.children, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06 }, 0.5)
        .set(from, { xPercent: 0, scale: 1 });
      current = to;
      if (count) count.textContent = String(to + 1).padStart(2, '0');
    };

    ScrollTrigger.create({
      trigger: section, start: 'top top', end: () => `+=${steps * window.innerHeight * 0.7}`, pin: true, invalidateOnRefresh: true,
      onUpdate: (st) => show(Math.min(steps, Math.round(st.progress * steps))),
    });
    return () => { section.classList.remove('is-pinned'); busy?.kill(); gsap.set(slides, { clearProps: 'all' }); };
  });
  mm.add('(max-width: 767px)', () => {
    gsap.utils.toArray<HTMLElement>('.slide').forEach((sl) => {
      gsap.from(sl, { y: 40, autoAlpha: 0, duration: 1, ease, scrollTrigger: { trigger: sl, start: 'top 88%', once: true } });
      // Scroll-linked: the screenshot drifts up and settles as the card moves through the viewport.
      const img = sl.querySelector('.slide-img');
      if (img) gsap.fromTo(img, { yPercent: 10, scale: 1.05 }, { yPercent: -4, scale: 1, ease: 'none', scrollTrigger: { trigger: sl, start: 'top bottom', end: 'bottom top', scrub: true } });
      // The copy fills in line by line as you scroll into it.
      gsap.fromTo(sl.querySelector('.slide-copy')!.children, { y: 30, autoAlpha: 0.15 }, { y: 0, autoAlpha: 1, stagger: 0.12, ease: 'none', scrollTrigger: { trigger: sl, start: 'top 80%', end: 'top 35%', scrub: true } });
    });
  });

  gsap.utils.toArray<HTMLElement>('.service-card').forEach((card) => {
    gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
      .from(card, { ...offset(card, 40), autoAlpha: 0, duration: 1, ease })
      .from(card.querySelectorAll('.service-logo'), { scale: 0.8, autoAlpha: 0, duration: 0.4, stagger: 0.04, ease: 'back.out(2)' }, '-=0.6');
  });
  // About: the statement fills in word by word as you scroll; text and stat tiles rise in.
  gsap.fromTo('.scrub-word', { opacity: 0.18 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.scrub-text', start: 'top 80%', end: 'bottom 50%', scrub: true } });
  gsap.from('.about-text > *', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease, scrollTrigger: { trigger: '.about-text', start: 'top 85%', once: true } });
  gsap.from('.fact', { y: 30, scale: 0.96, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease, scrollTrigger: { trigger: '.about-facts', start: 'top 88%', once: true } });

  // Counters.
  gsap.utils.toArray<HTMLElement>('.count').forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: Number(el.dataset.to || 0), duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
  });

  // Experience: the line draws top to bottom, items slide in from the left.
  gsap.from('.timeline-fill', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true } });
  gsap.utils.toArray<HTMLElement>('.tl-item').forEach((item) => {
    gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 82%', once: true } })
      .from(item.querySelector('.tl-dot'), { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: 'back.out(3)' })
      .from([item.children[1], item.children[2]], { x: -24, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease }, '-=0.3');
  });

  // Contact: lines rise into view.
  gsap.from('.contact-line', { yPercent: 110, duration: 1.1, stagger: 0.12, ease, scrollTrigger: { trigger: '.contact', start: 'top 75%', once: true } });
  gsap.fromTo('.contact-video', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: true } });
});
