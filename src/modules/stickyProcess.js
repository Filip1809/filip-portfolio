/**
 * Bevarede letvægts-interaktioner:
 * 1. Live dansk CMS split-screen demo i #tilgang ("03 Eget panel")
 *    - Redigér forsidebesked, butiksstatus, varepriser, lagerstatus, forsidebillede og nulstil
 * 2. Eksklusiv enkelt-åben FAQ-harmonika i #faq
 */
const DEFAULT_HEADLINE = 'Stalddørssalg lørdag kl. 10-14';
const DEFAULT_PRICES = ['1250', '95'];
const DEFAULT_PHOTO = {
  src: './media/cms-farm-1.jpg',
  alt: 'Galloway-kvæg på grøn vestjysk eng i morgensol',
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
    const nameEls = document.querySelectorAll(`[data-cms-live-item-name="${index}"]`);
    const priceEls = document.querySelectorAll(`[data-cms-live-price="${index}"]`);
    const stockEls = document.querySelectorAll(`[data-cms-live-stock="${index}"]`);

    if (btn) {
      btn.setAttribute('aria-pressed', String(isSoldOut));
      btn.textContent = isSoldOut ? 'Udsolgt' : 'På lager';
    }
    nameEls.forEach((nameEl) => {
      nameEl.classList.toggle('line-through', isSoldOut);
      nameEl.classList.toggle('text-[var(--ink-muted)]', isSoldOut);
      nameEl.classList.toggle('text-[var(--ink-primary)]', !isSoldOut);
    });
    priceEls.forEach((priceEl) => {
      priceEl.classList.toggle('text-[var(--ink-muted)]', isSoldOut);
      priceEl.classList.toggle('text-[var(--ink-primary)]', !isSoldOut);
    });
    stockEls.forEach((stockEl) => {
      stockEl.textContent = isSoldOut ? 'Udsolgt' : 'På lager';
      stockEl.classList.toggle('bg-[#166534]/10', !isSoldOut);
      stockEl.classList.toggle('text-[#166534]', !isSoldOut);
      stockEl.classList.toggle('bg-[var(--bg-band)]', isSoldOut);
      stockEl.classList.toggle('text-[var(--ink-muted)]', isSoldOut);
    });
  }

  function applyStoreStatus(isOpen) {
    const statusBtn = document.querySelector('[data-action="toggle-demo-status"]');
    if (statusBtn) statusBtn.setAttribute('aria-pressed', String(isOpen));

    const dotEl = statusBtn?.querySelector('[data-demo-status-dot]');
    const textEl = statusBtn?.querySelector('[data-demo-status-text]');
    const liveBadges = document.querySelectorAll('[data-cms-live-badge]');
    const liveBadgeTexts = document.querySelectorAll('[data-cms-live-badge-text]');

    if (textEl) textEl.textContent = isOpen ? 'Åben' : 'Lukket';
    if (dotEl) {
      dotEl.classList.toggle('bg-[#166534]', isOpen);
      dotEl.classList.toggle('bg-[var(--ink-muted)]', !isOpen);
    }
    liveBadges.forEach((liveBadge) => {
      liveBadge.dataset.soldOut = String(!isOpen);
    });
    liveBadgeTexts.forEach((liveBadgeText) => {
      liveBadgeText.textContent = isOpen ? 'Åben i dag' : 'Lukket i dag';
    });
  }

  function applyPhoto(src, alt) {
    const livePhotos = document.querySelectorAll('[data-cms-live-photo]');
    if (livePhotos.length > 0 && src) {
      livePhotos.forEach((livePhoto) => {
        livePhoto.style.opacity = '0.45';
        livePhoto.setAttribute('src', src);
        if (alt) livePhoto.setAttribute('alt', alt);
      });
      window.requestAnimationFrame(() => {
        livePhotos.forEach((livePhoto) => {
          livePhoto.style.opacity = '1';
        });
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
      const isOpen = statusBtn.getAttribute('aria-pressed') === 'true';
      applyStoreStatus(!isOpen);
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
      const liveHeadlines = document.querySelectorAll('[data-cms-live-headline]');
      if (headlineInput) headlineInput.value = DEFAULT_HEADLINE;
      liveHeadlines.forEach((el) => {
        el.textContent = DEFAULT_HEADLINE;
      });

      applyStoreStatus(true);
      DEFAULT_PRICES.forEach((price, idx) => {
        const input = document.querySelector(`[data-cms-price-input="${idx}"]`);
        const livePrices = document.querySelectorAll(`[data-cms-live-price="${idx}"]`);
        if (input) input.value = price;
        livePrices.forEach((el) => {
          el.textContent = formatDkk(price);
        });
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
      const liveHeadlines = document.querySelectorAll('[data-cms-live-headline]');
      const val = headlineInput.value.trim();
      liveHeadlines.forEach((el) => {
        el.textContent = val || 'Skriv en kort besked...';
      });
      flashCmsSaved();
      return;
    }

    const priceInput = event.target.closest('[data-cms-price-input]');
    if (priceInput) {
      const idx = priceInput.dataset.cmsPriceInput;
      const livePrices = document.querySelectorAll(`[data-cms-live-price="${idx}"]`);
      const formatted = formatDkk(priceInput.value);
      livePrices.forEach((el) => {
        el.textContent = formatted;
      });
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
