import Lenis from 'lenis';
import gsap from 'gsap';

export function initSmoothScroll() {
  if (typeof window === 'undefined') return null;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (prefersReducedMotion || !hasFinePointer) {
    return null;
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });

  const onTick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  let isPaused = false;

  function syncOverlayLock() {
    const modalRoot = document.querySelector('#modal-root');
    const mobileOverlay = document.querySelector('#mobile-overlay');
    const mobileOpen = Boolean(
      mobileOverlay && mobileOverlay.dataset.open === 'true'
    );
    const bodyLocked = document.body.style.overflow === 'hidden';
    const shouldPause =
      Boolean(modalRoot && modalRoot.children.length > 0) ||
      mobileOpen ||
      bodyLocked;

    if (shouldPause && !isPaused) {
      lenis.stop();
      isPaused = true;
    } else if (!shouldPause && isPaused) {
      lenis.start();
      isPaused = false;
    }
  }

  const modalRoot = document.querySelector('#modal-root');
  const modalObserver = modalRoot
    ? new MutationObserver(syncOverlayLock)
    : null;
  if (modalObserver && modalRoot) {
    modalObserver.observe(modalRoot, { childList: true });
  }

  const bodyObserver = new MutationObserver(syncOverlayLock);
  bodyObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ['style'],
  });

  function handleAnchorClick(event) {
    if (isPaused) return;
    const trigger = event.target.closest('a[data-action="scroll-to"]');
    if (!trigger) return;

    const targetId = trigger.dataset.target;
    if (targetId === 'top') {
      const mobileOverlay = document.querySelector('#mobile-overlay');
      if (mobileOverlay && mobileOverlay.dataset.open === 'true') return;
      event.preventDefault();
      event.stopPropagation();
      lenis.scrollTo(0);
      return;
    }

    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl) return;

    // Lad kernen håndtere lukning hvis mobilmenuen er åben
    const mobileOverlay = document.querySelector('#mobile-overlay');
    if (mobileOverlay && mobileOverlay.dataset.open === 'true') return;

    event.preventDefault();
    event.stopPropagation();
    lenis.scrollTo(targetEl, { offset: -72 });
  }

  document.addEventListener('click', handleAnchorClick, true);

  function handleScrollToY(event) {
    if (isPaused) return;
    const top = event.detail?.top;
    if (typeof top === 'number' && !Number.isNaN(top)) {
      lenis.scrollTo(top);
    }
  }

  window.addEventListener('portfolio:scroll-to-y', handleScrollToY);
  window.__portfolioLenisActive = true;
  window.__portfolioLenis = lenis;
  syncOverlayLock();

  return {
    lenis,
    destroy() {
      document.removeEventListener('click', handleAnchorClick, true);
      window.removeEventListener('portfolio:scroll-to-y', handleScrollToY);
      window.__portfolioLenisActive = false;
      if (window.__portfolioLenis === lenis) {
        delete window.__portfolioLenis;
      }
      modalObserver?.disconnect();
      bodyObserver.disconnect();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    },
  };
}
