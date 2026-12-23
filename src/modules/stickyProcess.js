import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initStickyProcess() {
  if (typeof window === 'undefined') return null;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const mm = gsap.matchMedia();
  const triggers = [];
  let feedbackTimer = null;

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
    if (counter) {
      counter.textContent = `${String(clamped + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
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

  function selectWorkbenchStep(nextIndex) {
    const wb = document.querySelector('[data-workbench]');
    if (!wb) return;
    const tabs = Array.from(wb.querySelectorAll('[data-action="select-workbench-step"]'));
    const total = tabs.length;
    if (!total) return;

    const clamped = Math.max(0, Math.min(total - 1, nextIndex));
    const activeTab = tabs[clamped];
    const accent = activeTab?.dataset.accent || 'cobalt';

    wb.dataset.activeStep = String(clamped);
    wb.dataset.accent = accent;

    tabs.forEach((tab, idx) => {
      const isSelected = idx === clamped;
      tab.dataset.active = String(isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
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
    });

    wb.querySelectorAll('[data-wb-sandbox-panel]').forEach((panel) => {
      const idx = Number(panel.dataset.wbSandboxPanel);
      const isSelected = idx === clamped;
      panel.dataset.active = String(isSelected);
      panel.classList.toggle('hidden', !isSelected);
    });

    const prevBtn = wb.querySelector('[data-action="wb-prev"]');
    const nextBtn = wb.querySelector('[data-action="wb-next"]');
    if (prevBtn) prevBtn.disabled = clamped === 0;
    if (nextBtn) nextBtn.disabled = clamped === total - 1;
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
          const activeIdx = Math.min(total - 1, Math.floor(p * total));
          setActiveQaStep(activeIdx);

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
    // 1. Hop til valgt kort fra venstre #ydelser fremdriftsindikator (bruger ikke-sticky kolonne-offset)
    const jumpBtn = event.target.closest('[data-action="jump-qa-card"]');
    if (jumpBtn) {
      const idx = Number(jumpBtn.dataset.qaIndex);
      const column = document.querySelector('.qa-stack-column');
      const slots = Array.from(document.querySelectorAll('[data-qa-slot]'));
      if (column && slots[idx]) {
        const colTop = column.getBoundingClientRect().top + window.scrollY;
        const gapPx = window.innerWidth >= 1024 ? 36 : 20;
        let offsetWithinCol = 0;
        for (let i = 0; i < idx; i += 1) {
          offsetWithinCol += slots[i].offsetHeight + gapPx;
        }
        const targetTop = colTop + offsetWithinCol - (116 + idx * 12);
        setActiveQaStep(idx);
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
      return;
    }

    // 2. #tilgang arbejdsbænk: trin-tabs og Forrige / Næste trin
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
      const current = Number(wb?.dataset.activeStep || 0);
      selectWorkbenchStep(current + 1);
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
  mountAnimations();

  return {
    destroy() {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('input', handleInput);
      document.removeEventListener('keydown', handleKeydown);
      if (feedbackTimer) window.clearTimeout(feedbackTimer);
      mm.revert();
      triggers.forEach((st) => st.kill());
      triggers.length = 0;
    },
  };
}
