import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initStickyProcess() {
  if (typeof window === 'undefined') return null;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const triggers = [];
  let feedbackTimer = null;

  function mountScrollReveals() {
    if (prefersReducedMotion) return;

    const cards = document.querySelectorAll('[data-step4-reveal]');
    cards.forEach((card) => {
      if (card.dataset.step4Animated === 'true') return;
      card.dataset.step4Animated = 'true';

      const tween = gsap.fromTo(
        card,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        }
      );

      if (tween.scrollTrigger) {
        triggers.push(tween.scrollTrigger);
      }
    });

    ScrollTrigger.refresh();
  }

  function handleClick(event) {
    const statusBtn = event.target.closest('[data-action="toggle-demo-status"]');
    if (statusBtn) {
      const isSoldOut = statusBtn.getAttribute('aria-pressed') === 'true';
      const nextSoldOut = !isSoldOut;
      statusBtn.setAttribute('aria-pressed', String(nextSoldOut));

      const dotEl = statusBtn.querySelector('[data-demo-status-dot]');
      const textEl = statusBtn.querySelector('[data-demo-status-text]');
      const preview = statusBtn.closest('.process-mini-preview');
      const feedbackEl = preview?.querySelector('[data-demo-status-feedback]');

      if (textEl) {
        textEl.textContent = nextSoldOut ? 'Udsolgt' : 'Åben';
      }

      if (dotEl) {
        dotEl.classList.toggle('bg-emerald-400', !nextSoldOut);
        dotEl.classList.toggle('bg-[var(--ink-muted)]', nextSoldOut);
      }

      if (feedbackEl) {
        if (feedbackTimer) window.clearTimeout(feedbackTimer);
        feedbackEl.style.opacity = '1';
        feedbackTimer = window.setTimeout(() => {
          if (document.body.contains(feedbackEl)) {
            feedbackEl.style.opacity = '0';
          }
        }, 2200);
      }
      return;
    }

    const faqBtn = event.target.closest('[data-action="toggle-faq"]');
    if (faqBtn) {
      const faqId = faqBtn.dataset.faqId;
      const item = faqId
        ? document.querySelector(`[data-faq-item="${faqId}"]`)
        : faqBtn.closest('[data-faq-item]');
      if (!item) return;

      const isOpen = item.dataset.open === 'true';
      const nextOpen = !isOpen;
      item.dataset.open = String(nextOpen);
      faqBtn.setAttribute('aria-expanded', String(nextOpen));

      window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 280);
    }
  }

  document.addEventListener('click', handleClick);
  mountScrollReveals();

  const appRoot = document.querySelector('#app');
  const observer = appRoot
    ? new MutationObserver(() => {
        mountScrollReveals();
      })
    : null;

  if (observer && appRoot) {
    observer.observe(appRoot, { childList: true });
  }

  return {
    destroy() {
      document.removeEventListener('click', handleClick);
      if (feedbackTimer) window.clearTimeout(feedbackTimer);
      observer?.disconnect();
      triggers.forEach((st) => st.kill());
      triggers.length = 0;
    },
  };
}
