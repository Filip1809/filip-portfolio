/**
 * Bevarede letvægts-interaktioner:
 * 1. Live dansk CMS split-screen demo i #tilgang ("03 Eget panel")
 *    - Redigér forsidebesked, butiksstatus, varepriser, lagerstatus, forsidebillede og nulstil
 * 2. Eksklusiv enkelt-åben FAQ-harmonika i #faq
 */
const DEFAULT_HEADLINE = 'Stalddørssalg lørdag kl. 10-14';
const DEFAULT_PRICES = ['1250', '95'];
const DEFAULT_PHOTO = {
  src: './media/skovbryn-hero.webp',
  alt: 'Gårdbutik forside med kvæg på marken',
};

function formatDkk(raw) {
  const num = Number(String(raw).replace(/[^\d]/g, ''));
  if (!Number.isFinite(num) || raw === '') return '0 kr.';
  return `${num.toLocaleString('da-DK')} kr.`;
}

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

  function applyItemSoldState(index, isSoldOut) {
    const btn = document.querySelector(
      `[data-action="toggle-cms-item"][data-item-index="${index}"]`
    );
    const nameEl = document.querySelector(`[data-cms-live-item-name="${index}"]`);
    const priceEl = document.querySelector(`[data-cms-live-price="${index}"]`);
    const stockEl = document.querySelector(`[data-cms-live-stock="${index}"]`);

    if (btn) {
      btn.setAttribute('aria-pressed', String(isSoldOut));
      btn.textContent = isSoldOut ? 'Udsolgt' : 'På lager';
    }
    if (nameEl) {
      nameEl.classList.toggle('line-through', isSoldOut);
      nameEl.classList.toggle('text-[var(--ink-muted)]', isSoldOut);
      nameEl.classList.toggle('text-[var(--ink-primary)]', !isSoldOut);
    }
    if (priceEl) {
      priceEl.classList.toggle('text-[var(--ink-muted)]', isSoldOut);
      priceEl.classList.toggle('text-[var(--ink-primary)]', !isSoldOut);
    }
    if (stockEl) {
      stockEl.textContent = isSoldOut ? 'Udsolgt' : 'På lager';
      stockEl.classList.toggle('bg-[#166534]/10', !isSoldOut);
      stockEl.classList.toggle('text-[#166534]', !isSoldOut);
      stockEl.classList.toggle('bg-[var(--bg-band)]', isSoldOut);
      stockEl.classList.toggle('text-[var(--ink-muted)]', isSoldOut);
    }
  }

  function applyStoreStatus(isClosed) {
    const statusBtn = document.querySelector('[data-action="toggle-demo-status"]');
    if (statusBtn) statusBtn.setAttribute('aria-pressed', String(isClosed));

    const dotEl = statusBtn?.querySelector('[data-demo-status-dot]');
    const textEl = statusBtn?.querySelector('[data-demo-status-text]');
    const liveBadge = document.querySelector('[data-cms-live-badge]');
    const liveBadgeText = document.querySelector('[data-cms-live-badge-text]');

    if (textEl) textEl.textContent = isClosed ? 'Lukket' : 'Åben';
    if (dotEl) {
      dotEl.classList.toggle('bg-[#166534]', !isClosed);
      dotEl.classList.toggle('bg-[var(--ink-muted)]', isClosed);
    }
    if (liveBadge) liveBadge.dataset.soldOut = String(isClosed);
    if (liveBadgeText) liveBadgeText.textContent = isClosed ? 'Lukket i dag' : 'Åben i dag';
  }

  function applyPhoto(src, alt) {
    const livePhoto = document.querySelector('[data-cms-live-photo]');
    if (livePhoto && src) {
      livePhoto.style.opacity = '0.45';
      livePhoto.setAttribute('src', src);
      if (alt) livePhoto.setAttribute('alt', alt);
      window.requestAnimationFrame(() => {
        livePhoto.style.opacity = '1';
      });
    }
    document.querySelectorAll('[data-action="select-cms-photo"]').forEach((btn) => {
      const isActive = btn.dataset.photoSrc === src;
      btn.dataset.active = String(isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function handleClick(event) {
    // 1a. Live dansk CMS demo: gårdbutik-status (Åben / Lukket)
    const statusBtn = event.target.closest('[data-action="toggle-demo-status"]');
    if (statusBtn) {
      const isClosed = statusBtn.getAttribute('aria-pressed') === 'true';
      applyStoreStatus(!isClosed);
      flashCmsSaved();
      return;
    }

    // 1b. Live dansk CMS demo: vare på lager / udsolgt
    const itemBtn = event.target.closest('[data-action="toggle-cms-item"]');
    if (itemBtn) {
      const idx = itemBtn.dataset.itemIndex;
      const isSoldOut = itemBtn.getAttribute('aria-pressed') === 'true';
      applyItemSoldState(idx, !isSoldOut);
      flashCmsSaved();
      return;
    }

    // 1c. Live dansk CMS demo: skift forsidebillede
    const photoBtn = event.target.closest('[data-action="select-cms-photo"]');
    if (photoBtn) {
      applyPhoto(photoBtn.dataset.photoSrc, photoBtn.dataset.photoAlt);
      flashCmsSaved();
      return;
    }

    // 1d. Live dansk CMS demo: nulstil alle felter
    const resetBtn = event.target.closest('[data-action="reset-cms-demo"]');
    if (resetBtn) {
      const headlineInput = document.querySelector('[data-cms-headline-input]');
      const liveHeadline = document.querySelector('[data-cms-live-headline]');
      if (headlineInput) headlineInput.value = DEFAULT_HEADLINE;
      if (liveHeadline) liveHeadline.textContent = DEFAULT_HEADLINE;

      applyStoreStatus(false);
      DEFAULT_PRICES.forEach((price, idx) => {
        const input = document.querySelector(`[data-cms-price-input="${idx}"]`);
        const livePrice = document.querySelector(`[data-cms-live-price="${idx}"]`);
        if (input) input.value = price;
        if (livePrice) livePrice.textContent = formatDkk(price);
        applyItemSoldState(String(idx), false);
      });
      applyPhoto(DEFAULT_PHOTO.src, DEFAULT_PHOTO.alt);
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
    }
  }

  function handleInput(event) {
    const headlineInput = event.target.closest('[data-cms-headline-input]');
    if (headlineInput) {
      const liveHeadline = document.querySelector('[data-cms-live-headline]');
      if (liveHeadline) {
        const val = headlineInput.value.trim();
        liveHeadline.textContent = val || 'Skriv en kort besked...';
      }
      flashCmsSaved();
      return;
    }

    const priceInput = event.target.closest('[data-cms-price-input]');
    if (priceInput) {
      const idx = priceInput.dataset.cmsPriceInput;
      const livePrice = document.querySelector(`[data-cms-live-price="${idx}"]`);
      if (livePrice) {
        livePrice.textContent = formatDkk(priceInput.value);
      }
      flashCmsSaved();
    }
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
