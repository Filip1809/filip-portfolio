import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Bevarede letvægts-interaktioner:
 * 1. Live dansk CMS split-screen demo i #tilgang ("03 Eget panel")
 * 2. Eksklusiv enkelt-åben FAQ-harmonika i #faq
 */
export function initStickyProcess() {
  if (typeof window === 'undefined') return null;

  let feedbackTimer = null;

  function flashCmsSaved() {
    const feedbackEl = document.querySelector('[data-demo-status-feedback]');
    if (!feedbackEl) return;
    if (feedbackTimer) window.clearTimeout(feedbackTimer);
    feedbackEl.style.opacity = '1';
    feedbackTimer = window.setTimeout(() => {
      if (document.body.contains(feedbackEl)) {
        feedbackEl.style.opacity = '0';
      }
    }, 1800);
  }

  function handleClick(event) {
    // 1. Live dansk CMS demo: status-kontakt (Åben / Udsolgt)
    const statusBtn = event.target.closest('[data-action="toggle-demo-status"]');
    if (statusBtn) {
      const isSoldOut = statusBtn.getAttribute('aria-pressed') === 'true';
      const nextSoldOut = !isSoldOut;
      statusBtn.setAttribute('aria-pressed', String(nextSoldOut));

      const dotEl = statusBtn.querySelector('[data-demo-status-dot]');
      const textEl = statusBtn.querySelector('[data-demo-status-text]');
      const liveBadge = document.querySelector('[data-cms-live-badge]');
      const liveBadgeText = document.querySelector('[data-cms-live-badge-text]');

      if (textEl) textEl.textContent = nextSoldOut ? 'Udsolgt' : 'Åben';
      if (dotEl) {
        dotEl.classList.toggle('bg-[#166534]', !nextSoldOut);
        dotEl.classList.toggle('bg-[var(--ink-muted)]', nextSoldOut);
      }
      if (liveBadge) liveBadge.dataset.soldOut = String(nextSoldOut);
      if (liveBadgeText) liveBadgeText.textContent = nextSoldOut ? 'Udsolgt' : 'Åben i dag';

      flashCmsSaved();
      return;
    }

    // 2. Eksklusiv enkelt-åben FAQ-harmonika
    const faqBtn = event.target.closest('[data-action="toggle-faq"]');
    if (faqBtn) {
      const faqId = faqBtn.dataset.faqId;
      const item = faqId
        ? document.querySelector(`[data-faq-item="${faqId}"]`)
        : faqBtn.closest('[data-faq-item]');
      if (!item) return;

      const isOpen = item.dataset.open === 'true';
      const nextOpen = !isOpen;

      if (nextOpen) {
        document.querySelectorAll('[data-faq-item][data-open="true"]').forEach((openItem) => {
          if (openItem !== item) {
            openItem.dataset.open = 'false';
            const openBtn = openItem.querySelector('[data-action="toggle-faq"]');
            openBtn?.setAttribute('aria-expanded', 'false');
          }
        });
      }

      item.dataset.open = String(nextOpen);
      faqBtn.setAttribute('aria-expanded', String(nextOpen));

      window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 280);
    }
  }

  function handleInput(event) {
    const input = event.target.closest('[data-cms-headline-input]');
    if (!input) return;

    const liveHeadline = document.querySelector('[data-cms-live-headline]');
    if (liveHeadline) {
      const val = input.value.trim();
      liveHeadline.textContent = val || 'Skriv en kort besked...';
    }
    flashCmsSaved();
  }

  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);

  return {
    destroy() {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('input', handleInput);
      if (feedbackTimer) window.clearTimeout(feedbackTimer);
    },
  };
}
