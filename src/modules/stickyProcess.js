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
    const activePill = pills[activeIndex];
    const activeAccent = activePill?.dataset.accent || 'cobalt';

    if (progressWrap) {
      progressWrap.dataset.accent = activeAccent;
    }
    if (counter) {
      counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(pills.length || 4).padStart(2, '0')}`;
    }
    pills.forEach((pill) => {
      const idx = Number(pill.dataset.qaIndex);
      pill.dataset.active = String(idx === activeIndex);
    });
  }

  function mountAnimations() {
    // Desktop (>= 1024px) overlappende kortstak i #ydelser + aktivt trin i venstre kolonne
    mm.add('(min-width: 1024px)', () => {
      const slots = Array.from(document.querySelectorAll('[data-qa-slot]'));
      if (!slots.length) return;

      slots.forEach((slot, idx) => {
        const activeTrigger = ScrollTrigger.create({
          trigger: slot,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => setActiveQaStep(idx),
          onEnterBack: () => setActiveQaStep(idx),
        });
        triggers.push(activeTrigger);

        if (!prefersReducedMotion && idx < slots.length - 1) {
          const currentCard = slot.querySelector('[data-qa-card]');
          const nextSlot = slots[idx + 1];
          if (currentCard && nextSlot) {
            const tween = gsap.fromTo(
              currentCard,
              {
                scale: 1,
                filter: 'brightness(1)',
              },
              {
                scale: 0.96,
                filter: 'brightness(0.62)',
                ease: 'none',
                scrollTrigger: {
                  trigger: nextSlot,
                  start: 'top 58%',
                  end: 'top 18%',
                  scrub: 0.35,
                },
              }
            );
            if (tween.scrollTrigger) {
              triggers.push(tween.scrollTrigger);
            }
          }
        }
      });
    });

    // Forskudt 01 -> 04 pop-in i #tilgang (springes over ved reduced motion)
    if (!prefersReducedMotion) {
      const grid = document.querySelector('#tilgang-grid');
      const nodes = document.querySelectorAll('[data-process-node]');
      const cards = document.querySelectorAll('[data-process-card]');

      if (grid && cards.length) {
        if (nodes.length) {
          const nodeTween = gsap.fromTo(
            nodes,
            { opacity: 0, y: 12, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.45,
              stagger: 0.1,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: grid,
                start: 'top 82%',
                once: true,
              },
            }
          );
          if (nodeTween.scrollTrigger) triggers.push(nodeTween.scrollTrigger);
        }

        const cardTween = gsap.fromTo(
          cards,
          { opacity: 0, y: 24, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 80%',
              once: true,
            },
          }
        );
        if (cardTween.scrollTrigger) triggers.push(cardTween.scrollTrigger);
      }
    }

    ScrollTrigger.refresh();
  }

  function handleClick(event) {
    // Hop til valgt spørgsmål/svar-kort fra venstre fremdriftsindikator (virker både op og ned)
    const jumpBtn = event.target.closest('[data-action="jump-qa-card"]');
    if (jumpBtn) {
      const idx = Number(jumpBtn.dataset.qaIndex);
      const column = document.querySelector('.qa-stack-column');
      const slots = Array.from(document.querySelectorAll('[data-qa-slot]'));
      if (column && slots[idx]) {
        setActiveQaStep(idx);
        const colTop = column.getBoundingClientRect().top + window.scrollY;
        const gapPx = window.innerWidth >= 1024 ? 36 : 20;
        let offsetWithinCol = 0;
        for (let i = 0; i < idx; i += 1) {
          offsetWithinCol += slots[i].offsetHeight + gapPx;
        }
        const targetTop = colTop + offsetWithinCol - (116 + idx * 12);
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
      return;
    }

    // Live dansk status-kontakt i proceskort 03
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

    // Eksklusiv enkelt-åben FAQ-harmonika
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

  document.addEventListener('click', handleClick);
  mountAnimations();

  return {
    destroy() {
      document.removeEventListener('click', handleClick);
      if (feedbackTimer) window.clearTimeout(feedbackTimer);
      mm.revert();
      triggers.forEach((st) => st.kill());
      triggers.length = 0;
    },
  };
}
