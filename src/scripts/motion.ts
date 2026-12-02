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
  // Hero: menu drops in, the bento cards rise and settle from a slight zoom, the name lifts out of its mask.
  gsap.timeline({ defaults: { ease } })
    .from('.nav-pill', { y: -80, autoAlpha: 0, duration: 1 }, 0.1)
    .from('.hero-card', { y: 50, scale: 0.96, autoAlpha: 0, duration: 1.2, stagger: 0.08 }, 0.15)
    .from('.hero-line', { yPercent: 110, duration: 1.2 }, 0.45)
    .from('.hero-fade', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.7)
    .from('.u-line', { scaleX: 0, duration: 0.9, stagger: 0.25, ease: 'power3.inOut' }, 1.1)
    .from('#top .logo-tile', { scale: 0.7, autoAlpha: 0, duration: 0.5, stagger: 0.05, ease: 'back.out(2)' }, 1);

  // Headings (main-site animation, upgraded): text rises from a mask, then the underline grows left to right.
  gsap.utils.toArray<HTMLElement>('.heading-anim').forEach((h) => {
    gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 85%', once: true } })
      .from(h.querySelector('.heading-text'), { yPercent: 105, duration: 1.1, ease })
      .from(h.querySelector('.heading-line'), { scaleX: 0, duration: 1.1, ease: 'power3.inOut' }, '-=0.55');
  });

  gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
    gsap.from(el, { y: 30, autoAlpha: 0, duration: 1, ease, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // Selected work (desktop): the section pins and works like a carousel. Each scroll step fades the
  // current card back and slides the next one in from the right; its screenshot glides in and settles,
  // and the copy rises. Scroll snaps to each project.
  mm.add('(min-width: 768px)', () => {
    const section = document.querySelector<HTMLElement>('.work');
    const slides = gsap.utils.toArray<HTMLElement>('.slide');
    const count = document.querySelector('.work-count');
    if (!section || slides.length < 2) return;
    section.classList.add('is-pinned');
    gsap.set(slides.slice(1), { autoAlpha: 0 });
    const steps = slides.length - 1;
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      scrollTrigger: {
        trigger: section, start: 'top top', end: () => `+=${steps * window.innerHeight * 0.9}`, pin: true, scrub: 0.8,
        snap: { snapTo: 1 / steps, duration: { min: 0.35, max: 0.9 }, delay: 0.05, ease: 'power2.inOut' }, invalidateOnRefresh: true,
        onUpdate: (st) => { if (count) count.textContent = String(Math.round(st.progress * steps) + 1).padStart(2, '0'); },
      },
    });
    slides.forEach((slide, i) => {
      const next = slides[i + 1];
      if (!next) return;
      tl.to(slide, { autoAlpha: 0, scale: 0.94, xPercent: -4, duration: 1 }, i)
        .fromTo(next, { autoAlpha: 0, xPercent: 8, scale: 1 }, { autoAlpha: 1, xPercent: 0, duration: 1 }, i)
        .fromTo(next.querySelector('.slide-img'), { xPercent: 18, scale: 1.08 }, { xPercent: 0, scale: 1, duration: 1.1 }, i)
        .fromTo(next.querySelector('.slide-copy')!.children, { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06 }, i + 0.35);
    });
    return () => { section.classList.remove('is-pinned'); gsap.set(slides, { clearProps: 'all' }); };
  });
  mm.add('(max-width: 767px)', () => {
    gsap.utils.toArray<HTMLElement>('.slide').forEach((sl) => {
      gsap.from(sl, { y: 40, autoAlpha: 0, duration: 1, ease, scrollTrigger: { trigger: sl, start: 'top 88%', once: true } });
    });
  });

  gsap.utils.toArray<HTMLElement>('.service-card').forEach((card) => {
    gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
      .from(card, { ...offset(card, 40), autoAlpha: 0, duration: 1, ease })
      .from(card.querySelectorAll('.service-logo'), { scale: 0.8, autoAlpha: 0, duration: 0.4, stagger: 0.04, ease: 'back.out(2)' }, '-=0.6');
  });
  gsap.from('.about-text p', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease, scrollTrigger: { trigger: '.about-text', start: 'top 85%', once: true } });
  gsap.from('.fact', { x: 30, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease, scrollTrigger: { trigger: '.about-facts', start: 'top 88%', once: true } });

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
