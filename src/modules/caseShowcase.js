import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { escapeHtml } from '../core/utils.js';
import { EXPERIMENTS } from '../config/experiments.js';
import { attachSliderPercentPill } from './numberFlowWidgets.js';

gsap.registerPlugin(Flip);

function createBeforeAfterMarkup(beforeSrc, afterSrc, projectTitle) {
  return `
    <div
      class="ba-slider"
      data-ba-slider
      data-percent="50"
      style="--ba-pos: 50%;"
    >
      <div class="ba-viewport">
        <!-- Efter (bundlag, fuld bredde) -->
        <img
          src="${escapeHtml(afterSrc)}"
          alt="Efter redesign: ${escapeHtml(projectTitle)}"
          loading="eager"
          decoding="async"
          draggable="false"
          class="ba-img ba-img-after"
        />

        <!-- Før (klippet øverst lag) -->
        <div class="ba-before-layer" aria-hidden="true">
          <img
            src="${escapeHtml(beforeSrc)}"
            alt=""
            loading="eager"
            decoding="async"
            draggable="false"
            class="ba-img ba-img-before"
          />
        </div>

        <!-- Hjørne-labels -->
        <span class="ba-label ba-label-before" aria-hidden="true">Før: Gammel side</span>
        <span class="ba-label ba-label-after" aria-hidden="true">Efter: Nyt design</span>

        <!-- Skillelinje + håndtag (tastatur- og pointer-tilgængelig slider) -->
        <div
          class="ba-handle-wrap"
          role="slider"
          tabindex="0"
          aria-label="Sammenlign før og efter på ${escapeHtml(projectTitle)}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="50"
          data-ba-handle
        >
          <span class="ba-divider-line" aria-hidden="true"></span>
          <span class="ba-handle-knob" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5.8 4.2L2.4 8l3.4 3.8M10.2 4.2L13.6 8l-3.4 3.8" />
            </svg>
          </span>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 py-2.5 text-[11px] font-semibold text-[var(--ink-secondary)] sm:px-6">
        <span>Træk skyderen eller brug piletasterne for at sammenligne</span>
        <span class="text-[var(--ink-muted)]" data-ba-readout>50% før / 50% efter</span>
      </div>
    </div>
  `;
}

function attachSliderBehavior(slider) {
  if (slider.dataset.baBound === 'true') return;
  slider.dataset.baBound = 'true';

  const viewport = slider.querySelector('.ba-viewport');
  const handle = slider.querySelector('[data-ba-handle]');
  const readout = slider.querySelector('[data-ba-readout]');
  if (!viewport || !handle) return;

  const nfPill = attachSliderPercentPill(slider);

  let dragging = false;
  let percent = 50;

  function setPercent(next) {
    percent = Math.max(0, Math.min(100, Math.round(next)));
    slider.style.setProperty('--ba-pos', `${percent}%`);
    slider.dataset.percent = String(percent);
    slider.dataset.hideBefore = String(percent < 18);
    slider.dataset.hideAfter = String(percent > 82);
    handle.setAttribute('aria-valuenow', String(percent));
    if (readout) {
      readout.textContent = `${percent}% før / ${100 - percent}% efter`;
    }
    nfPill?.update(percent);
  }

  function updateFromClientX(clientX) {
    const rect = viewport.getBoundingClientRect();
    if (!rect.width) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(raw);
  }

  viewport.addEventListener('pointerdown', (event) => {
    // Kun primær knap / touch
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging = true;
    nfPill?.setActive(true);
    try {
      viewport.setPointerCapture(event.pointerId);
    } catch {
      // ignore if capture unavailable
    }
    updateFromClientX(event.clientX);
    handle.focus({ preventScroll: true });
  });

  viewport.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    updateFromClientX(event.clientX);
  });

  const stopDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    nfPill?.setActive(false);
    try {
      if (viewport.hasPointerCapture?.(event.pointerId)) {
        viewport.releasePointerCapture(event.pointerId);
      }
    } catch {
      // ignore
    }
  };

  viewport.addEventListener('pointerup', stopDrag);
  viewport.addEventListener('pointercancel', stopDrag);

  handle.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 10 : 5;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      nfPill?.setActive(true);
      setPercent(percent - step);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      nfPill?.setActive(true);
      setPercent(percent + step);
    } else if (event.key === 'Home') {
      event.preventDefault();
      nfPill?.setActive(true);
      setPercent(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      nfPill?.setActive(true);
      setPercent(100);
    }
  });

  handle.addEventListener('blur', () => {
    if (!dragging) nfPill?.setActive(false);
  });
}

export function initCaseShowcase() {
  if (typeof window === 'undefined') return null;

  function mountAll() {
    const slots = document.querySelectorAll('[data-before-after-mount="true"]');
    slots.forEach((slot) => {
      if (slot.dataset.baMounted === 'true') return;
      const beforeSrc = slot.dataset.beforeSrc;
      const afterSrc = slot.dataset.afterSrc;
      const title = slot.dataset.projectTitle || 'Projekt';
      if (!beforeSrc || !afterSrc) return;

      slot.dataset.baMounted = 'true';
      slot.innerHTML = createBeforeAfterMarkup(beforeSrc, afterSrc, title);

      const slider = slot.querySelector('[data-ba-slider]');
      if (slider) attachSliderBehavior(slider);
    });
  }

  mountAll();

  const workStack = document.querySelector('#arbejde') || document.querySelector('#app');
  const observer = workStack
    ? new MutationObserver(() => {
        mountAll();
      })
    : null;

  if (observer && workStack) {
    observer.observe(workStack, { childList: true, subtree: true });
  }

  // Aktiv markering i projekt-hop-bjælken og #om-mig vinkel-switcher (med GSAP Flip pill & height morph)
  function ensureAboutFlipIndicator(switcher) {
    const tablist = switcher?.querySelector('[role="tablist"]');
    if (!tablist || !EXPERIMENTS.gsapExtras) return null;
    let indicator = tablist.querySelector('[data-about-flip-pill]');
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.className = 'about-flip-pill';
      indicator.dataset.aboutFlipPill = 'true';
      indicator.setAttribute('aria-hidden', 'true');
      const activeTab = tablist.querySelector('[data-active="true"]') || tablist.firstElementChild;
      if (activeTab) {
        activeTab.appendChild(indicator);
      }
    }
    return indicator;
  }

  const initialAboutSwitcher = document.querySelector('[data-about-switcher]');
  if (initialAboutSwitcher) {
    ensureAboutFlipIndicator(initialAboutSwitcher);
  }

  function selectAboutTab(tabId) {
    const switcher = document.querySelector('[data-about-switcher]');
    if (!switcher) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const useFlip = EXPERIMENTS.gsapExtras && !prefersReduced;
    const indicator = ensureAboutFlipIndicator(switcher);
    const flipState = useFlip && indicator ? Flip.getState(indicator) : null;
    const heightBefore = useFlip ? switcher.offsetHeight : 0;

    switcher.querySelectorAll('[data-action="select-about-tab"]').forEach((btn) => {
      const isActive = btn.dataset.aboutTab === tabId;
      btn.dataset.active = String(isActive);
      btn.setAttribute('aria-selected', String(isActive));
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
      if (isActive && indicator && indicator.parentNode !== btn) {
        btn.appendChild(indicator);
      }
    });
    switcher.querySelectorAll('[data-about-panel]').forEach((panel) => {
      const isActive = panel.dataset.aboutPanel === tabId;
      panel.classList.toggle('hidden', !isActive);
    });

    if (flipState) {
      Flip.from(flipState, {
        duration: 0.34,
        ease: 'power3.out',
        absolute: false,
      });
    }

    if (useFlip && heightBefore > 0) {
      const heightAfter = switcher.offsetHeight;
      if (Math.abs(heightAfter - heightBefore) > 2) {
        gsap.fromTo(
          switcher,
          { height: heightBefore },
          {
            height: heightAfter,
            duration: 0.32,
            ease: 'power2.out',
            clearProps: 'height',
          }
        );
      }
    }
  }

  function handleJumpClick(event) {
    const aboutTabBtn = event.target.closest('[data-action="select-about-tab"]');
    if (aboutTabBtn && aboutTabBtn.dataset.aboutTab) {
      selectAboutTab(aboutTabBtn.dataset.aboutTab);
      return;
    }

    const btn = event.target.closest('[data-work-jump]');
    if (!btn) return;
    const targetId = btn.dataset.workJump;
    document.querySelectorAll('[data-work-jump]').forEach((el) => {
      el.dataset.active = String(el.dataset.workJump === targetId);
    });
  }

  function handleAboutTabKeydown(event) {
    const tab = event.target.closest('[data-action="select-about-tab"]');
    if (!tab) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const tabs = Array.from(document.querySelectorAll('[data-action="select-about-tab"]'));
    const idx = tabs.indexOf(tab);
    if (idx === -1) return;
    const nextIdx =
      event.key === 'ArrowRight'
        ? (idx + 1) % tabs.length
        : (idx - 1 + tabs.length) % tabs.length;
    const nextTab = tabs[nextIdx];
    if (nextTab?.dataset.aboutTab) {
      selectAboutTab(nextTab.dataset.aboutTab);
      nextTab.focus();
    }
  }

  // Rolig cursor-reaktiv spotlight/tilt på #om-mig redaktionelt portræt (kun desktop + ikke reduced motion)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  function bindPortraitTilt() {
    if (prefersReducedMotion || !hasFinePointer || EXPERIMENTS.atroposDepth) return;
    document.querySelectorAll('[data-editorial-portrait]').forEach((card) => {
      if (card.dataset.tiltBound === 'true') return;
      card.dataset.tiltBound = 'true';

      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        card.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
        const rotY = (px - 0.5) * 4.5;
        const rotX = (0.5 - py) * 4.5;
        card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  bindPortraitTilt();

  document.addEventListener('click', handleJumpClick);
  document.addEventListener('keydown', handleAboutTabKeydown);

  return {
    destroy() {
      observer?.disconnect();
      document.removeEventListener('click', handleJumpClick);
      document.removeEventListener('keydown', handleAboutTabKeydown);
    },
  };
}
