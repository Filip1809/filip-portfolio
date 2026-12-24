import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Flip } from 'gsap/Flip';
import { annotate } from 'rough-notation';
import Atropos from 'atropos';
import 'atropos/css';
import { EXPERIMENTS } from '../config/experiments.js';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin, Flip);

const REDUCED_MOTION = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CAN_HOVER = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * 1. Ultra-subtle inline-SVG film grain overlay
 */
export function initFilmGrain() {
  if (typeof document === 'undefined' || !EXPERIMENTS.filmGrain) return null;
  if (document.querySelector('[data-film-grain="true"]')) return null;

  const grain = document.createElement('div');
  grain.className = 'wow-film-grain';
  grain.dataset.filmGrain = 'true';
  grain.setAttribute('aria-hidden', 'true');
  document.body.appendChild(grain);

  return {
    destroy() {
      grain.remove();
    },
  };
}

/**
 * 2. GSAP SplitText Hero headline reveal (preserves aria-label for screen readers)
 * Returns a Promise that resolves once the reveal finishes (so rough-notation can draw cleanly afterward).
 */
export function initSplitTextHero() {
  if (typeof window === 'undefined' || !EXPERIMENTS.splitTextHero || REDUCED_MOTION()) {
    return Promise.resolve(false);
  }

  const headline = document.querySelector('#top .hero-sentence-headline');
  if (!headline) return Promise.resolve(false);

  if (!headline.getAttribute('aria-label')) {
    const cleanLabel = (headline.textContent || '').replace(/\s+/g, ' ').trim();
    if (cleanLabel) {
      headline.setAttribute('aria-label', cleanLabel);
    }
  }

  return new Promise((resolve) => {
    const startReveal = () => {
      gsap.set(headline, { opacity: 1, y: 0, clearProps: 'transform' });

      const split = SplitText.create(headline, {
        type: 'words',
        mask: 'words',
        wordsClass: 'wow-split-word',
        aria: 'none',
      });

      if (!split.words?.length) {
        resolve(true);
        return;
      }

      gsap.from(split.words, {
        yPercent: 112,
        opacity: 0,
        duration: 0.72,
        stagger: 0.04,
        ease: 'power3.out',
        clearProps: 'opacity',
        onComplete: () => {
          resolve(true);
        },
      });
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(startReveal, startReveal);
    } else {
      startReveal();
    }
  });
}

/**
 * Helper: wraps a contiguous sequence of words inside #statement into a targetable inline span
 * (works even after scrollRevealText.js has wrapped individual words in .scroll-reveal-word spans).
 */
function wrapStatementPhrase(container, phraseWords) {
  const wordNodes = Array.from(container.querySelectorAll('.scroll-reveal-word'));
  const normalizedTargets = phraseWords.map((w) => w.toLowerCase());

  if (wordNodes.length > 0) {
    for (let i = 0; i <= wordNodes.length - normalizedTargets.length; i++) {
      let matched = true;
      for (let j = 0; j < normalizedTargets.length; j++) {
        const text = (wordNodes[i + j].textContent || '').trim().toLowerCase();
        if (text !== normalizedTargets[j]) {
          matched = false;
          break;
        }
      }
      if (matched) {
        const wrapper = document.createElement('span');
        wrapper.className = 'wow-notation-phrase';
        const first = wordNodes[i];
        first.parentNode.insertBefore(wrapper, first);
        for (let j = 0; j < normalizedTargets.length; j++) {
          const node = wordNodes[i + j];
          wrapper.appendChild(node);
          if (j < normalizedTargets.length - 1) {
            const nextSibling = wrapper.nextSibling;
            if (nextSibling && nextSibling.nodeType === Node.TEXT_NODE) {
              wrapper.appendChild(nextSibling);
            } else {
              wrapper.appendChild(document.createTextNode(' '));
            }
          }
        }
        return wrapper;
      }
    }
    return null;
  }

  const targetText = phraseWords.join(' ');
  const fullText = container.textContent || '';
  const idx = fullText.toLowerCase().indexOf(targetText.toLowerCase());
  if (idx === -1) return null;

  const before = fullText.slice(0, idx);
  const match = fullText.slice(idx, idx + targetText.length);
  const after = fullText.slice(idx + targetText.length);

  container.textContent = '';
  if (before) container.appendChild(document.createTextNode(before));
  const wrapper = document.createElement('span');
  wrapper.className = 'wow-notation-phrase';
  wrapper.textContent = match;
  container.appendChild(wrapper);
  if (after) container.appendChild(document.createTextNode(after));
  return wrapper;
}

/**
 * 3. Hand-drawn rough-notation accents with debounced resize refresh:
 *    - Hero `regneark` word (Cobalt #5A8DF2, drawn after SplitText resolves)
 *    - `#statement` key phrase (`uden faste abonnementer.`) in restrained Emerald (#34D399)
 */
export function initRoughNotation(heroRevealPromise = Promise.resolve(false)) {
  if (typeof window === 'undefined' || !EXPERIMENTS.roughNotation) return null;

  const reduced = REDUCED_MOTION();
  const entries = [];
  const triggers = [];
  let resizeTimer = null;
  let lastWidth = window.innerWidth;

  function createAndRegister(el, options, showImmediately) {
    const instance = annotate(el, options);
    const entry = { el, options, instance, shown: false };
    entries.push(entry);
    if (showImmediately) {
      entry.shown = true;
      instance.show();
    }
    return entry;
  }

  // Hero underline: wait until SplitText has finished splitting & animating
  heroRevealPromise.then(() => {
    const heroEm = document.querySelector('#top .hero-sentence-headline em');
    if (!heroEm) return;

    window.requestAnimationFrame(() => {
      createAndRegister(
        heroEm,
        {
          type: 'underline',
          color: '#5A8DF2',
          strokeWidth: 2.2,
          padding: 3,
          iterations: 2,
          animate: !reduced,
          animationDuration: 680,
        },
        true
      );
    });
  });

  // Statement underline: match Hero's Cobalt (#5A8DF2) underline on regneark
  const statementText = document.querySelector('#statement [data-scroll-reveal-text]');
  if (statementText) {
    const phraseTarget = wrapStatementPhrase(statementText, [
      'uden',
      'faste',
      'abonnementer.',
    ]);

    if (phraseTarget) {
      const statementEntry = createAndRegister(
        phraseTarget,
        {
          type: 'underline',
          color: '#5A8DF2',
          strokeWidth: 2.2,
          padding: 3,
          iterations: 2,
          animate: !reduced,
          animationDuration: 680,
        },
        reduced
      );

      if (!reduced) {
        const trigger = ScrollTrigger.create({
          trigger: statementText,
          start: 'top 62%',
          once: true,
          onEnter: () => {
            if (!statementEntry.shown) {
              statementEntry.shown = true;
              statementEntry.instance.show();
            }
          },
        });
        triggers.push(trigger);
      }
    }
  }

  // Debounced resize refresh so rough-notation SVGs stay aligned across breakpoints
  function handleResize() {
    const currentWidth = window.innerWidth;
    if (Math.abs(currentWidth - lastWidth) < 2) return;
    lastWidth = currentWidth;

    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      entries.forEach((entry) => {
        if (!entry.shown || !document.body.contains(entry.el)) return;
        entry.instance?.remove();
        entry.instance = annotate(entry.el, {
          ...entry.options,
          animate: false,
        });
        entry.instance.show();
      });
    }, 180);
  }

  window.addEventListener('resize', handleResize, { passive: true });

  return {
    destroy() {
      window.removeEventListener('resize', handleResize);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      triggers.forEach((st) => st.kill());
      entries.forEach((entry) => entry.instance?.remove());
    },
  };
}

/**
 * 4. Multi-layer 4-layer 3D depth with Atropos on #om-mig Editorial Portrait ONLY.
 *    (Skovbryn Gårdbutik stays crisp, flat, and unified with Damsgaard Galloway.)
 */
export function initAtroposDepth() {
  if (typeof window === 'undefined' || !EXPERIMENTS.atroposDepth || REDUCED_MOTION()) {
    return null;
  }

  const portraitCard = document.querySelector('[data-editorial-portrait]');
  if (!portraitCard || portraitCard.dataset.atroposMounted === 'true') {
    return null;
  }

  const outer = document.createElement('div');
  outer.className = 'atropos wow-atropos wow-atropos-portrait';

  const scale = document.createElement('div');
  scale.className = 'atropos-scale';

  const rotate = document.createElement('div');
  rotate.className = 'atropos-rotate';

  const inner = document.createElement('div');
  inner.className = 'atropos-inner wow-atropos-portrait-inner';

  portraitCard.parentNode.insertBefore(outer, portraitCard);
  portraitCard.classList.add('wow-portrait-inside-atropos');
  inner.appendChild(portraitCard);
  rotate.appendChild(inner);
  scale.appendChild(rotate);
  outer.appendChild(scale);

  portraitCard.dataset.atroposMounted = 'true';

  const portraitInstance = Atropos({
    el: outer,
    activeOffset: 24,
    shadow: false,
    highlight: true,
    rotateXMax: 10,
    rotateYMax: 10,
    duration: 380,
  });

  return {
    destroy() {
      portraitInstance?.destroy?.();
    },
  };
}

/**
 * 5. Cursor-following subtle radial Cobalt sheen (~6% opacity) on main dark cards.
 *    Desktop `@media (hover: hover)` only; rAF-throttled.
 */
export function initCardSpotlight() {
  if (typeof window === 'undefined' || !EXPERIMENTS.cardSpotlight || !CAN_HOVER()) {
    return null;
  }

  const selector = [
    '#ydelser .qa-card',
    '#arbejde .showcase-frame',
    '#arbejde .project-meta-card',
    '#tilgang .wb-stage',
    '#om-mig .about-bento-card',
    '#kontakt .contact-card-shell',
  ].join(', ');

  const cards = Array.from(document.querySelectorAll(selector));
  if (!cards.length) return null;

  const cleanups = [];

  cards.forEach((card) => {
    card.dataset.cardSpotlight = 'true';
    let rafId = 0;
    let pendingX = 0;
    let pendingY = 0;

    function handleMove(event) {
      pendingX = event.clientX;
      pendingY = event.clientY;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${(pendingX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--mouse-y', `${(pendingY - rect.top).toFixed(1)}px`);
        rafId = 0;
      });
    }

    function handleEnter() {
      card.dataset.spotlightHover = 'true';
    }

    function handleLeave() {
      delete card.dataset.spotlightHover;
    }

    card.addEventListener('pointermove', handleMove, { passive: true });
    card.addEventListener('pointerenter', handleEnter, { passive: true });
    card.addEventListener('pointerleave', handleLeave, { passive: true });

    cleanups.push(() => {
      if (rafId) window.cancelAnimationFrame(rafId);
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerenter', handleEnter);
      card.removeEventListener('pointerleave', handleLeave);
      delete card.dataset.cardSpotlight;
      delete card.dataset.spotlightHover;
    });
  });

  return {
    destroy() {
      cleanups.forEach((fn) => fn());
    },
  };
}

/**
 * 6. Subtle springy 5px GSAP quickTo magnetic pull on primary Hero & #kontakt CTAs.
 *    Desktop `@media (hover: hover)` only; skipped under prefers-reduced-motion.
 */
export function initMagneticCta() {
  if (
    typeof window === 'undefined' ||
    !EXPERIMENTS.magneticCta ||
    !CAN_HOVER() ||
    REDUCED_MOTION()
  ) {
    return null;
  }

  const MAX_PULL = 5;
  const targets = Array.from(
    document.querySelectorAll('#top .btn-primary, #kontakt [data-contact-submit]')
  );
  if (!targets.length) return null;

  const cleanups = [];

  targets.forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.36, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.36, ease: 'power3.out' });

    function handleMove(event) {
      if (document.body.dataset.labDisableMagnetic === 'true') {
        gsap.set(el, { x: 0, y: 0 });
        return;
      }
      const rect = el.getBoundingClientRect();
      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      xTo(Math.max(-MAX_PULL, Math.min(MAX_PULL, relX * MAX_PULL)));
      yTo(Math.max(-MAX_PULL, Math.min(MAX_PULL, relY * MAX_PULL)));
    }

    function handleLeave() {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.45,
        ease: 'elastic.out(1, 0.5)',
        overwrite: true,
      });
    }

    el.addEventListener('pointermove', handleMove, { passive: true });
    el.addEventListener('pointerleave', handleLeave, { passive: true });

    cleanups.push(() => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
      gsap.set(el, { clearProps: 'x,y' });
    });
  });

  return {
    destroy() {
      cleanups.forEach((fn) => fn());
    },
  };
}

/**
 * 7. Zero-package GSAP Extras: DrawSVGPlugin on the inline SVG connector arrows
 *    inside `"03 Sådan er den bygget"` when the `"Læs processen"` modal opens.
 *    (Flip pill morphs are wired directly in caseShowcase.js & stickyProcess.js.)
 */
export function initGsapExtras() {
  if (typeof window === 'undefined' || !EXPERIMENTS.gsapExtras) return null;

  const modalRoot = document.querySelector('#modal-root');
  if (!modalRoot) return null;

  function animateModalConnectors() {
    if (REDUCED_MOTION()) return;
    const modal = modalRoot.querySelector('#process-modal');
    if (!modal || modal.dataset.drawSvgRan === 'true') return;
    const paths = modal.querySelectorAll('section svg path, section svg line');
    if (!paths.length) return;

    modal.dataset.drawSvgRan = 'true';
    gsap.fromTo(
      paths,
      { drawSVG: '0%' },
      {
        drawSVG: '100%',
        duration: 0.72,
        stagger: 0.16,
        delay: 0.18,
        ease: 'power2.out',
        clearProps: 'strokeDashoffset,strokeDasharray',
      }
    );
  }

  const observer = new MutationObserver(() => {
    animateModalConnectors();
  });
  observer.observe(modalRoot, { childList: true, subtree: true });
  animateModalConnectors();

  return {
    destroy() {
      observer.disconnect();
    },
  };
}

/**
 * Dormant helper: Fast numeric ScrambleText decode for step counters (`01 / 04` -> `04 / 04`).
 * Kept intact in wowEffects.js for potential future reuse (detached from #ydelser / #tilgang).
 */
export function scrambleStepCounter(el, nextText) {
  if (!el) return;
  const target = String(nextText).trim();
  const current = (el.dataset.scrambleTarget || el.textContent || '').trim();
  if (current === target) return;
  el.dataset.scrambleTarget = target;

  if (!EXPERIMENTS.scrambleText || REDUCED_MOTION()) {
    el.textContent = target;
    return;
  }

  gsap.killTweensOf(el);
  gsap.to(el, {
    duration: 0.32,
    scrambleText: {
      text: target,
      chars: '0123456789/',
      speed: 0.6,
    },
    ease: 'none',
    overwrite: true,
  });
}
