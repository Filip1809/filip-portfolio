import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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

  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  let isPaused = false;

  function syncOverlayLock() {
    const modalRoot = document.querySelector('#modal-root');
    const mobileOverlay = document.querySelector('#mobile-overlay');
    const bodyLocked = document.body.style.overflow === 'hidden';
    const shouldPause =
      Boolean(modalRoot && modalRoot.children.length > 0) ||
      Boolean(mobileOverlay) ||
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
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl) return;

    // Lad kernen håndtere lukning hvis mobilmenuen er åben
    if (document.getElementById('mobile-overlay')) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    const offset = targetId === 'top' ? 0 : -108;
    lenis.scrollTo(targetEl, { offset });
  }

  document.addEventListener('click', handleAnchorClick, true);
  syncOverlayLock();

  return {
    lenis,
    destroy() {
      document.removeEventListener('click', handleAnchorClick, true);
      modalObserver?.disconnect();
      bodyObserver.disconnect();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    },
  };
}
