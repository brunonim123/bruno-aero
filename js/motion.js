// Entrance motion for the ordinary sections. Uses GSAP, ScrollTrigger and SplitText from /vendor.
export async function initMotion(root = document) {
  const { gsap, ScrollTrigger, SplitText } = window;
  const done = () => document.documentElement.classList.remove('motion-pending');
  if (!gsap || !ScrollTrigger || !SplitText) { done(); return () => {}; }
  gsap.registerPlugin(ScrollTrigger, SplitText);

  // Line breaks must be measured with the real fonts, but never wait long for them.
  await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);

  const all = sel => gsap.utils.toArray(root.querySelectorAll(sel));
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const replay = (trigger, start) => ({ trigger, start, toggleActions: 'play reverse play reverse', invalidateOnRefresh: true });

    all('[data-m="lines"]').forEach(el => {
      SplitText.create(el, { wordDelimiter: { delimiter: /[ \n]+/, replaceWith: ' ' },
        type: 'lines', mask: 'lines', linesClass: 'm-line', autoSplit: true,
        onSplit: s => gsap.from(s.lines, { yPercent: 110, duration: 1.55, stagger: .13, ease: 'power3.out', scrollTrigger: replay(el, 'top 88%') }),
      });
    });

    const chars = (sel, yPercent, duration, stagger, start) => all(sel).forEach(el => {
      const s = SplitText.create(el, { type: 'chars', mask: 'chars' });
      gsap.from(s.chars, { yPercent, duration, stagger, ease: 'expo.out', scrollTrigger: replay(el, start) });
    });
    all('[data-m="wordmark"]').forEach(el => {
      const s = SplitText.create(el, { type: 'chars', mask: 'chars' });
      gsap.from(s.chars, { yPercent: 105, duration: 2.05, stagger: .11, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 96%', toggleActions: 'play reverse play reverse', invalidateOnRefresh: true },
      });
    });

    all('[data-m="block"]').forEach(el => gsap.from(el, { y: 28, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: replay(el, 'top 85%') }));

    const group = (name, from, duration, stagger) => all(`[data-m="${name}"]`).forEach(el => gsap.from(el.querySelectorAll('[data-m-item]'), {
      ...from, opacity: 0, duration, stagger, ease: 'power3.out', scrollTrigger: replay(el, 'top 85%'),
    }));
    group('rows', { x: -16 }, 1.2, .095);
    group('list', { y: 24 }, 1.1, .095);
  });

  done();
  return () => mm.revert();
}
