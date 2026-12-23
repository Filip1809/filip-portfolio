import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollRevealText() {
  if (typeof window === 'undefined') return null;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReducedMotion) return null;

  const triggers = [];

  function mount() {
    const elements = document.querySelectorAll('[data-scroll-reveal-text]');
    elements.forEach((el) => {
      if (el.dataset.scrollRevealInit === 'true') return;
      el.dataset.scrollRevealInit = 'true';

      const rawText = (el.textContent || '').trim();
      if (!rawText) return;

      const words = rawText.split(/\s+/);
      el.textContent = '';

      const wordSpans = words.map((word, index) => {
        const span = document.createElement('span');
        span.className = 'scroll-reveal-word';
        span.textContent = word;
        el.appendChild(span);

        if (index < words.length - 1) {
          el.appendChild(document.createTextNode(' '));
        }

        return span;
      });

      gsap.set(wordSpans, { opacity: 0.24 });

      const tween = gsap.to(wordSpans, {
        opacity: 1,
        stagger: 0.06,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          end: 'bottom 46%',
          scrub: 0.4,
        },
      });

      if (tween.scrollTrigger) {
        triggers.push(tween.scrollTrigger);
      }
    });

    ScrollTrigger.refresh();
  }

  mount();

  const appRoot = document.querySelector('#app');
  const observer = appRoot
    ? new MutationObserver(() => {
        mount();
      })
    : null;

  if (observer && appRoot) {
    observer.observe(appRoot, { childList: true });
  }

  return {
    destroy() {
      observer?.disconnect();
      triggers.forEach((st) => st.kill());
      triggers.length = 0;
    },
  };
}
