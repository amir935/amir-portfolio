'use client';

import { useEffect } from 'react';

/** Scroll-reveal, hover-scroll sizing and count-up numbers for the whole page. */
export default function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Fade sections in as they enter the viewport, staggering siblings in grids.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      if (siblings.length > 2) el.style.transitionDelay = `${(siblings.indexOf(el) % 5) * 70}ms`;
      io.observe(el);
    });

    // Tall screenshots pan exactly far enough to reach their bottom edge.
    const ro = new ResizeObserver((entries) =>
      entries.forEach((en) => en.target.style.setProperty('--h', `${en.target.clientHeight}px`))
    );
    document.querySelectorAll('.shot.scroll').forEach((s) => ro.observe(s));

    // Count the case-study numbers up from zero.
    const cio = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          cio.unobserve(e.target);
          if (reduce) return;
          const el = e.target;
          const end = Number(el.dataset.count);
          const t0 = performance.now();
          const tick = (t) => {
            const p = Math.min(1, (t - t0) / 1200);
            el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }),
      { threshold: 0.6 }
    );
    document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

    return () => {
      io.disconnect();
      ro.disconnect();
      cio.disconnect();
    };
  }, []);

  return null;
}
