import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { annotate } from 'rough-notation';
import Atropos from 'atropos';
import 'atropos/css';
import { EXPERIMENTS } from '../config/experiments.js';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

const REDUCED_MOTION = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      // Ensure element itself is visible before splitting so opacity stays crisp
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

  // Fallback when scrollRevealText didn't run (e.g., reduced motion)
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
 * 3. Hand-drawn rough-notation accents:
 *    - Hero `regneark` word (drawn ONLY after SplitText promise resolves)
 *    - `#statement` key phrase (`uden faste abonnementer.`) triggered via ScrollTrigger
 */
export function initRoughNotation(heroRevealPromise = Promise.resolve(false)) {
  if (typeof window === 'undefined' || !EXPERIMENTS.roughNotation) return null;

  const reduced = REDUCED_MOTION();
  const annotations = [];
  const triggers = [];

  // Hero underline: wait until SplitText has finished splitting & animating
  heroRevealPromise.then(() => {
    const heroEm = document.querySelector('#top .hero-sentence-headline em');
    if (!heroEm) return;

    // Wait one extra frame so final layout/bounding box is settled
    window.requestAnimationFrame(() => {
      const heroAnnotation = annotate(heroEm, {
        type: 'underline',
        color: '#5A8DF2',
        strokeWidth: 2.2,
        padding: 3,
        iterations: 2,
        animate: !reduced,
        animationDuration: 680,
      });
      annotations.push(heroAnnotation);
      heroAnnotation.show();
    });
  });

  // Statement underline: triggered when scrolled into view
  const statementText = document.querySelector('#statement [data-scroll-reveal-text]');
  if (statementText) {
    const phraseTarget = wrapStatementPhrase(statementText, [
      'uden',
      'faste',
      'abonnementer.',
    ]);

    if (phraseTarget) {
      const statementAnnotation = annotate(phraseTarget, {
        type: 'underline',
        color: '#5A8DF2',
        strokeWidth: 2,
        padding: 2,
        iterations: 2,
        animate: !reduced,
        animationDuration: 760,
      });
      annotations.push(statementAnnotation);

      if (reduced) {
        statementAnnotation.show();
      } else {
        const trigger = ScrollTrigger.create({
          trigger: statementText,
          start: 'top 62%',
          once: true,
          onEnter: () => {
            statementAnnotation.show();
          },
        });
        triggers.push(trigger);
      }
    }
  }

  return {
    destroy() {
      triggers.forEach((st) => st.kill());
      annotations.forEach((a) => a.remove());
    },
  };
}

/**
 * Helper to wrap an element's children in the required Atropos 3D structure.
 */
function wrapElementWithAtropos(hostEl, extraClass = '') {
  if (!hostEl) return null;
  if (hostEl.querySelector(':scope > .wow-atropos-stage')) return null;

  const wrapper = document.createElement('div');
  wrapper.className = `atropos wow-atropos ${extraClass}`.trim();

  const scale = document.createElement('div');
  scale.className = 'atropos-scale';

  const rotate = document.createElement('div');
  rotate.className = 'atropos-rotate';

  const inner = document.createElement('div');
  inner.className = 'atropos-inner';

  while (hostEl.firstChild) {
    inner.appendChild(hostEl.firstChild);
  }

  rotate.appendChild(inner);
  scale.appendChild(rotate);
  wrapper.appendChild(scale);

  hostEl.appendChild(wrapper);
  hostEl.dataset.atroposMounted = 'true';

  const instance = Atropos({
    el: wrapper,
    activeOffset: 24,
    shadow: false,
    highlight: true,
    rotateXMax: 8,
    rotateYMax: 8,
    duration: 360,
  });

  return instance;
}

/**
 * 4. Multi-layer 3D depth with Atropos on:
 *    - #om-mig Editorial Portrait
 *    - Skovbryn Gårdbutik media preview stage (NOT Damsgaard Galloway's Before/After slider)
 */
export function initAtroposDepth() {
  if (typeof window === 'undefined' || !EXPERIMENTS.atroposDepth || REDUCED_MOTION()) {
    return null;
  }

  const instances = [];
  let skovbrynInstance = null;

  // 1) #om-mig Editorial Portrait
  const portraitCard = document.querySelector('[data-editorial-portrait]');
  if (portraitCard && portraitCard.dataset.atroposMounted !== 'true') {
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
      activeOffset: 20,
      shadow: false,
      highlight: true,
      rotateXMax: 8,
      rotateYMax: 8,
      duration: 380,
    });
    instances.push(portraitInstance);
  }

  // 2) Skovbryn Gårdbutik preview stage ONLY (never wrap Damsgaard Galloway Before/After slider)
  const skovbrynStage = document.querySelector('#project-stage-skovbryn-gaardbutik');
  let skovbrynObserver = null;

  function mountSkovbryn() {
    if (!skovbrynStage) return;
    if (skovbrynStage.querySelector(':scope > .wow-atropos-stage')) return;
    skovbrynInstance?.destroy?.();
    skovbrynInstance = wrapElementWithAtropos(skovbrynStage, 'wow-atropos-stage');
  }

  if (skovbrynStage) {
    mountSkovbryn();
    skovbrynObserver = new MutationObserver(() => {
      if (!skovbrynStage.querySelector(':scope > .wow-atropos-stage')) {
        mountSkovbryn();
      }
    });
    skovbrynObserver.observe(skovbrynStage, { childList: true });
  }

  return {
    destroy() {
      skovbrynObserver?.disconnect();
      skovbrynInstance?.destroy?.();
      instances.forEach((inst) => inst?.destroy?.());
    },
  };
}

/**
 * 5. Fast numeric ScrambleText decode for step counters (`01 / 04` -> `04 / 04`).
 * Falls back to instant text swap when `EXPERIMENTS.scrambleText` is false or
 * `prefers-reduced-motion: reduce` is active.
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
