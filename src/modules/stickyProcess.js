import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, Flip);

function updateStepCounter(el, current, total) {
  if (!el) return;
  const curText = String(current).padStart(2, '0');
  const totText = String(total).padStart(2, '0');
  el.innerHTML = `<span class="tabular-nums">${curText}</span> <span class="opacity-55">/</span> <span class="tabular-nums">${totText}</span>`;
}

export function initStickyProcess() {
  if (typeof window === 'undefined') return null;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const mm = gsap.matchMedia();
  const triggers = [];
  let feedbackTimer = null;
  let jumpLockTimer = null;
  let isJumpingQa = false;

  function getDocumentTop(el) {
    let top = 0;
    let node = el;
    while (node) {
      top += node.offsetTop;
      node = node.offsetParent;
    }
    return top;
  }

  function getQaSlotTargets() {
    const column = document.querySelector('.qa-stack-column');
    const slots = Array.from(document.querySelectorAll('[data-qa-slot]'));
    if (!column || !slots.length) return [];

    const colTop = getDocumentTop(column);
    const gapPx = window.innerWidth >= 1024 ? 36 : 20;
    const targets = [];
    let offsetWithinCol = 0;

    for (let i = 0; i < slots.length; i += 1) {
      targets.push(Math.max(0, colTop + offsetWithinCol - (116 + i * 12)));
      offsetWithinCol += slots[i].offsetHeight + gapPx;
    }
    return targets;
  }

  let lastQaIndex = -1;

  function setActiveQaStep(activeIndex) {
    const progressWrap = document.querySelector('[data-qa-progress]');
    const counter = document.querySelector('[data-qa-progress-counter]');
    const pills = document.querySelectorAll('[data-action="jump-qa-card"]');
    const total = pills.length || 4;
    const clamped = Math.max(0, Math.min(total - 1, activeIndex));
    const activePill = pills[clamped];
    const activeAccent = activePill?.dataset.accent || 'cobalt';

    if (progressWrap) {
      progressWrap.dataset.accent = activeAccent;
    }
    if (counter && clamped !== lastQaIndex) {
      lastQaIndex = clamped;
      updateStepCounter(counter, clamped + 1, total);
    }
    pills.forEach((pill) => {
      const idx = Number(pill.dataset.qaIndex);
      pill.dataset.active = String(idx === clamped);
    });
  }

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

  function ensureWorkbenchFlipIndicator(wb) {
    const tablist = wb?.querySelector('[role="tablist"]');
    if (!tablist) return null;
    let indicator = tablist.querySelector('[data-wb-flip-pill]');
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.className = 'wb-flip-pill';
      indicator.dataset.wbFlipPill = 'true';
      indicator.setAttribute('aria-hidden', 'true');
      const activeTab = tablist.querySelector('[data-active="true"]') || tablist.firstElementChild;
      if (activeTab) {
        activeTab.appendChild(indicator);
      }
    }
    return indicator;
  }

  function selectWorkbenchStep(nextIndex) {
    const wb = document.querySelector('[data-workbench]');
    if (!wb) return;
    const tabs = Array.from(wb.querySelectorAll('[data-action="select-workbench-step"]'));
    const total = tabs.length;
    if (!total) return;

    const clamped = Math.max(0, Math.min(total - 1, nextIndex));
    const activeTab = tabs[clamped];
    const accent = activeTab?.dataset.accent || 'cobalt';

    const useFlip = !prefersReducedMotion;
    const indicator = ensureWorkbenchFlipIndicator(wb);
    const stage = wb.querySelector('.wb-stage');
    const flipState = useFlip && indicator ? Flip.getState(indicator) : null;
    const stageHeightBefore = useFlip && stage ? stage.offsetHeight : 0;

    wb.dataset.activeStep = String(clamped);
    wb.dataset.accent = accent;

    tabs.forEach((tab, idx) => {
      const isSelected = idx === clamped;
      tab.dataset.active = String(isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      if (isSelected && indicator && indicator.parentNode !== tab) {
        tab.appendChild(indicator);
      }
    });

    const fill = wb.querySelector('[data-wb-progress-fill]');
    if (fill) {
      fill.style.width = `${((clamped + 1) / total) * 100}%`;
    }

    wb.querySelectorAll('[data-wb-info-panel]').forEach((panel) => {
      const idx = Number(panel.dataset.wbInfoPanel);
      const isSelected = idx === clamped;
      panel.dataset.active = String(isSelected);
      panel.classList.toggle('hidden', !isSelected);
      if (isSelected) {
        const badge = panel.querySelector('.service-step-badge');
        if (badge) {
          updateStepCounter(badge, clamped + 1, total);
        }
      }
    });

    wb.querySelectorAll('[data-wb-sandbox-panel]').forEach((panel) => {
      const idx = Number(panel.dataset.wbSandboxPanel);
      const isSelected = idx === clamped;
      panel.dataset.active = String(isSelected);
      panel.classList.toggle('hidden', !isSelected);
    });

    if (flipState) {
      Flip.from(flipState, {
        duration: 0.34,
        ease: 'power3.out',
        absolute: false,
      });
    }

    if (useFlip && stage && stageHeightBefore > 0) {
      const stageHeightAfter = stage.offsetHeight;
      if (Math.abs(stageHeightAfter - stageHeightBefore) > 2) {
        gsap.fromTo(
          stage,
          { height: stageHeightBefore },
          {
            height: stageHeightAfter,
            duration: 0.32,
            ease: 'power2.out',
            clearProps: 'height',
            onComplete: () => ScrollTrigger.refresh(),
          }
        );
      }
    }

    const prevBtn = wb.querySelector('[data-action="wb-prev"]');
    const nextBtn = wb.querySelector('[data-action="wb-next"]');
    if (prevBtn) prevBtn.disabled = clamped === 0;
    if (nextBtn) {
      nextBtn.disabled = false;
      if (clamped === total - 1) {
        nextBtn.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M2.5 8a5.5 5.5 0 1 1 1.4 3.7" />
            <path d="M2.5 4.5V8h3.5" />
          </svg>
          <span class="sm:hidden">Forfra</span>
          <span class="hidden sm:inline">Start forfra</span>
        `;
      } else {
        nextBtn.innerHTML =
          '<span>Næste<span class="hidden sm:inline"> trin</span></span><span aria-hidden="true">&rarr;</span>';
      }
    }
  }

  function resetActiveSandbox() {
    const wb = document.querySelector('[data-workbench]');
    const activeStep = Number(wb?.dataset.activeStep || 0);

    if (activeStep === 0) {
      const defaults = new Set(['forside', 'admin', 'kontakt']);
      const allBtns = document.querySelectorAll('[data-action="toggle-sitemap-module"]');
      allBtns.forEach((btn) => {
        const id = btn.dataset.moduleId;
        const on = defaults.has(id);
        btn.setAttribute('aria-pressed', String(on));
        const node = document.querySelector(`[data-sitemap-node="${id}"]`);
        if (node) node.dataset.active = String(on);
      });
      const countEl = document.querySelector('[data-sitemap-count]');
      if (countEl) countEl.textContent = `3 / ${allBtns.length} moduler valgt`;
      return;
    }

    if (activeStep === 1) {
      const frame = document.querySelector('[data-reflow-frame]');
      if (frame) {
        frame.dataset.device = 'desktop';
        frame.dataset.density = 'airy';
      }
      document.querySelectorAll('[data-action="set-preview-device"]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.device === 'desktop'));
      });
      const densityBtn = document.querySelector('[data-action="toggle-preview-density"]');
      if (densityBtn) {
        densityBtn.setAttribute('aria-pressed', 'false');
        const label = densityBtn.querySelector('[data-density-label]');
        if (label) label.textContent = 'Luftig';
      }
      return;
    }

    if (activeStep === 2) {
      const defaultMsg = 'Stalddørssalg lørdag kl. 10-14';
      const input = document.querySelector('[data-cms-headline-input]');
      const liveHeadline = document.querySelector('[data-cms-live-headline]');
      if (input) input.value = defaultMsg;
      if (liveHeadline) liveHeadline.textContent = defaultMsg;

      const statusBtn = document.querySelector('[data-action="toggle-demo-status"]');
      if (statusBtn) {
        statusBtn.setAttribute('aria-pressed', 'false');
        const dotEl = statusBtn.querySelector('[data-demo-status-dot]');
        const textEl = statusBtn.querySelector('[data-demo-status-text]');
        if (textEl) textEl.textContent = 'Åben';
        if (dotEl) {
          dotEl.classList.add('bg-emerald-400');
          dotEl.classList.remove('bg-[var(--ink-muted)]');
        }
      }
      const liveBadge = document.querySelector('[data-cms-live-badge]');
      const liveBadgeText = document.querySelector('[data-cms-live-badge-text]');
      if (liveBadge) liveBadge.dataset.soldOut = 'false';
      if (liveBadgeText) liveBadgeText.textContent = 'Åben nu';
      return;
    }

    if (activeStep === 3) {
      const allChecks = Array.from(
        document.querySelectorAll('[data-action="toggle-ownership-check"]')
      );
      allChecks.forEach((btn) => btn.setAttribute('aria-pressed', 'true'));
      const bar = document.querySelector('[data-ownership-bar]');
      const label = document.querySelector('[data-ownership-label]');
      if (bar) bar.style.width = '100%';
      if (label) label.textContent = `${allChecks.length}/${allChecks.length} klar · 100 % dit ejerskab`;
    }
  }

  function mountAnimations() {
    // Desktop (>= 1024px): mål på den IKKE-sticky .qa-stack-column så 01 -> 02 -> 03 -> 04 altid rammes præcist
    mm.add('(min-width: 1024px)', () => {
      const column = document.querySelector('.qa-stack-column');
      const slots = Array.from(document.querySelectorAll('[data-qa-slot]'));
      if (!column || !slots.length) return;

      const cards = slots.map((slot) => slot.querySelector('[data-qa-card]'));
      const total = slots.length;

      const stackTrigger = ScrollTrigger.create({
        trigger: column,
        start: 'top 22%',
        end: 'bottom 72%',
        onUpdate(self) {
          const p = self.progress;
          if (!isJumpingQa) {
            const targets = getQaSlotTargets();
            const currentY = window.scrollY;
            let activeIdx = 0;
            for (let i = 0; i < targets.length; i += 1) {
              if (currentY >= targets[i] - 90) {
                activeIdx = i;
              }
            }
            setActiveQaStep(activeIdx);
          }

          if (prefersReducedMotion) return;

          // Blid, opak dæmpning + let skalering af underliggende kort uden sticky-drift
          for (let i = 0; i < total - 1; i += 1) {
            const card = cards[i];
            if (!card) continue;
            const segStart = (i + 0.35) / total;
            const segEnd = (i + 1.0) / total;
            const local = Math.max(0, Math.min(1, (p - segStart) / (segEnd - segStart)));
            const scale = 1 - 0.04 * local;
            const brightness = 1 - 0.38 * local;
            card.style.transform = `scale(${scale.toFixed(4)})`;
            card.style.filter = `brightness(${brightness.toFixed(3)})`;
          }

          const lastCard = cards[total - 1];
          if (lastCard) {
            lastCard.style.transform = 'scale(1)';
            lastCard.style.filter = 'brightness(1)';
          }
        },
        onLeaveBack() {
          setActiveQaStep(0);
          cards.forEach((card) => {
            if (!card) return;
            card.style.transform = '';
            card.style.filter = '';
          });
        },
      });
      triggers.push(stackTrigger);
    });

    // #ydelser-kortstakken holdes synlig fra start (opacity: 1), ingen forsinket indgang der skjuler kort 01

    // Genafspilbare scroll-indgange for Trin 4-sektioner (toggleActions: play none none reset)
    if (!prefersReducedMotion) {
      const replayTargets = [
        document.querySelector('#tilgang-workbench'),
        document.querySelector('#faq'),
      ].filter(Boolean);

      replayTargets.forEach((el) => {
        const tween = gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reset',
            },
          }
        );
        if (tween.scrollTrigger) {
          triggers.push(tween.scrollTrigger);
        }
      });
    }

    ScrollTrigger.refresh();
  }

  function handleClick(event) {
    // 1. Hop til valgt kort fra venstre #ydelser fremdriftsindikator (delt ikke-sticky target-beregning + Lenis)
    const jumpBtn = event.target.closest('[data-action="jump-qa-card"]');
    if (jumpBtn) {
      const idx = Number(jumpBtn.dataset.qaIndex);
      const targets = getQaSlotTargets();
      if (typeof targets[idx] === 'number') {
        const targetTop = targets[idx];

        isJumpingQa = true;
        setActiveQaStep(idx);
        if (jumpLockTimer) window.clearTimeout(jumpLockTimer);
        jumpLockTimer = window.setTimeout(() => {
          isJumpingQa = false;
        }, 1200);

        if (window.__portfolioLenisActive) {
          window.dispatchEvent(
            new CustomEvent('portfolio:scroll-to-y', { detail: { top: targetTop } })
          );
        } else {
          window.scrollTo({ top: targetTop, behavior: 'smooth' });
        }
      }
      return;
    }

    // 2. #tilgang arbejdsbænk: trin-tabs, Forrige / Næste trin / Start forfra og Nulstil
    const tabBtn = event.target.closest('[data-action="select-workbench-step"]');
    if (tabBtn) {
      const idx = Number(tabBtn.dataset.stepIndex);
      if (!Number.isNaN(idx)) {
        selectWorkbenchStep(idx);
      }
      return;
    }

    if (event.target.closest('[data-action="wb-prev"]')) {
      const wb = document.querySelector('[data-workbench]');
      const current = Number(wb?.dataset.activeStep || 0);
      selectWorkbenchStep(current - 1);
      return;
    }

    if (event.target.closest('[data-action="wb-next"]')) {
      const wb = document.querySelector('[data-workbench]');
      const tabs = wb?.querySelectorAll('[data-action="select-workbench-step"]');
      const total = tabs?.length || 4;
      const current = Number(wb?.dataset.activeStep || 0);
      selectWorkbenchStep(current >= total - 1 ? 0 : current + 1);
      return;
    }

    if (event.target.closest('[data-action="wb-reset"]')) {
      resetActiveSandbox();
      return;
    }

    // 3. Sandkasse 01: Live Sitemap-moduler
    const sitemapBtn = event.target.closest('[data-action="toggle-sitemap-module"]');
    if (sitemapBtn) {
      const modId = sitemapBtn.dataset.moduleId;
      const nextActive = sitemapBtn.getAttribute('aria-pressed') !== 'true';
      sitemapBtn.setAttribute('aria-pressed', String(nextActive));

      const node = document.querySelector(`[data-sitemap-node="${modId}"]`);
      if (node) node.dataset.active = String(nextActive);

      const allBtns = document.querySelectorAll('[data-action="toggle-sitemap-module"]');
      const activeCount = Array.from(allBtns).filter(
        (b) => b.getAttribute('aria-pressed') === 'true'
      ).length;
      const countEl = document.querySelector('[data-sitemap-count]');
      if (countEl) {
        countEl.textContent = `${activeCount} / ${allBtns.length} moduler valgt`;
      }
      return;
    }

    // 4. Sandkasse 02: Live Desktop / Mobil reflow + tæthed
    const deviceBtn = event.target.closest('[data-action="set-preview-device"]');
    if (deviceBtn) {
      const nextDevice = deviceBtn.dataset.device;
      const frame = document.querySelector('[data-reflow-frame]');
      if (frame && nextDevice) {
        frame.dataset.device = nextDevice;
      }
      document.querySelectorAll('[data-action="set-preview-device"]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.device === nextDevice));
      });
      return;
    }

    const densityBtn = event.target.closest('[data-action="toggle-preview-density"]');
    if (densityBtn) {
      const frame = document.querySelector('[data-reflow-frame]');
      const isCompact = densityBtn.getAttribute('aria-pressed') === 'true';
      const nextCompact = !isCompact;
      densityBtn.setAttribute('aria-pressed', String(nextCompact));
      if (frame) {
        frame.dataset.density = nextCompact ? 'compact' : 'airy';
      }
      const label = densityBtn.querySelector('[data-density-label]');
      if (label) {
        label.textContent = nextCompact ? 'Kompakt' : 'Luftig';
      }
      return;
    }

    // 5. Sandkasse 03: Live split-screen Mini-CMS status-kontakt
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
        dotEl.classList.toggle('bg-emerald-400', !nextSoldOut);
        dotEl.classList.toggle('bg-[var(--ink-muted)]', nextSoldOut);
      }
      if (liveBadge) liveBadge.dataset.soldOut = String(nextSoldOut);
      if (liveBadgeText) liveBadgeText.textContent = nextSoldOut ? 'Udsolgt' : 'Åben nu';

      flashCmsSaved();
      return;
    }

    // 6. Sandkasse 04: Ejerskabs-tjekliste
    const ownerBtn = event.target.closest('[data-action="toggle-ownership-check"]');
    if (ownerBtn) {
      const nextChecked = ownerBtn.getAttribute('aria-pressed') !== 'true';
      ownerBtn.setAttribute('aria-pressed', String(nextChecked));

      const allChecks = Array.from(
        document.querySelectorAll('[data-action="toggle-ownership-check"]')
      );
      const checkedCount = allChecks.filter(
        (b) => b.getAttribute('aria-pressed') === 'true'
      ).length;
      const pct = Math.round((checkedCount / allChecks.length) * 100);

      const bar = document.querySelector('[data-ownership-bar]');
      const label = document.querySelector('[data-ownership-label]');
      if (bar) bar.style.width = `${pct}%`;
      if (label) {
        label.textContent = `${checkedCount}/${allChecks.length} klar · ${pct} % dit ejerskab`;
      }
      return;
    }

    // 7. Eksklusiv enkelt-åben FAQ-harmonika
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

  function handleKeydown(event) {
    const tabBtn = event.target.closest('[data-action="select-workbench-step"]');
    if (!tabBtn) return;

    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();

    const tabs = Array.from(document.querySelectorAll('[data-action="select-workbench-step"]'));
    const current = Number(tabBtn.dataset.stepIndex || 0);
    const next =
      event.key === 'ArrowRight'
        ? (current + 1) % tabs.length
        : (current - 1 + tabs.length) % tabs.length;
    selectWorkbenchStep(next);
    tabs[next]?.focus();
  }

  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('keydown', handleKeydown);

  // Initialize step counters & Flip pill on load
  const initialQaCounter = document.querySelector('[data-qa-progress-counter]');
  if (initialQaCounter) {
    lastQaIndex = 0;
    updateStepCounter(initialQaCounter, 1, 4);
  }
  const initialWb = document.querySelector('[data-workbench]');
  if (initialWb) {
    ensureWorkbenchFlipIndicator(initialWb);
    const activeBadge = initialWb.querySelector('[data-wb-info-panel="0"] .service-step-badge');
    if (activeBadge) updateStepCounter(activeBadge, 1, 4);
  }

  mountAnimations();

  return {
    destroy() {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('input', handleInput);
      document.removeEventListener('keydown', handleKeydown);
      if (feedbackTimer) window.clearTimeout(feedbackTimer);
      if (jumpLockTimer) window.clearTimeout(jumpLockTimer);
      mm.revert();
      triggers.forEach((st) => st.kill());
      triggers.length = 0;
    },
  };
}
