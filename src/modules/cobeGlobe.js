import createGlobe from 'cobe';
import { EXPERIMENTS } from '../config/experiments.js';

const DENMARK_COORDS = [56.2639, 9.5018];

// Starting angles so Europe / Denmark faces forward calmly
const INITIAL_PHI = 4.55;
const INITIAL_THETA = 0.42;
const AUTO_ROTATE_SPEED = 0.0022;

const REDUCED_MOTION = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Minimalist dark-mode 3D globe powered by COBE inside the `#kontakt` closing card.
 * - Matches Soft Charcoal + Cobalt Blue (#5A8DF2) palette
 * - Highlights Denmark with one crisp glowing marker pin
 * - Supports pointer drag with gentle inertial easing
 * - Pauses automatically via IntersectionObserver when scrolled out of view
 * - Renders a calm static frame when `prefers-reduced-motion: reduce` is active
 */
export function initCobeGlobe() {
  if (typeof window === 'undefined' || !EXPERIMENTS.cobeGlobe) return null;
  if (!canUseWebGL()) return null;

  const slot = document.querySelector('[data-module-slot="contact-globe"]');
  const section = document.querySelector('#kontakt');
  if (!slot || !section) return null;

  const reduced = REDUCED_MOTION();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  const stage = document.createElement('div');
  stage.className = 'cobe-globe-stage';
  stage.dataset.cobeGlobe = 'true';

  const canvas = document.createElement('canvas');
  canvas.className = 'cobe-globe-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(canvas);

  const caption = document.createElement('div');
  caption.className = 'cobe-globe-caption';
  caption.setAttribute('aria-hidden', 'true');
  caption.innerHTML =
    '<span class="cobe-globe-dot"></span><span>Danmark · 56.26° N, 9.50° Ø</span>';
  stage.appendChild(caption);

  slot.appendChild(stage);

  let globe = null;
  let rafId = null;
  let isVisible = false;
  let isDragging = false;
  let activePointerId = null;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let phi = INITIAL_PHI;
  let theta = INITIAL_THETA;
  let velocityPhi = 0;
  let velocityTheta = 0;
  let currentSize = 0;
  let resizeObserver = null;
  let visibilityObserver = null;

  function getTargetSize() {
    const rect = stage.getBoundingClientRect();
    const measured = Math.round(rect.width || rect.height || 340);
    return Math.max(180, Math.min(520, measured));
  }

  function createOrResizeGlobe() {
    const size = getTargetSize();
    if (globe && Math.abs(size - currentSize) < 4) return;

    currentSize = size;
    if (globe) {
      globe.destroy();
      globe = null;
    }

    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
        phi,
        theta,
        dark: 1,
        diffuse: 1.15,
        mapSamples: 14000,
        mapBrightness: 3.5,
        baseColor: [0.16, 0.24, 0.38],
        markerColor: [0.353, 0.553, 0.949], // #5A8DF2
        glowColor: [0.22, 0.36, 0.62],
        markers: [{ location: DENMARK_COORDS, size: 0.045 }],
        opacity: 0.9,
      });
    } catch {
      stage.remove();
      globe = null;
    }
  }

  function renderFrame() {
    if (!globe) return;

    if (!isDragging) {
      if (!reduced) {
        phi += AUTO_ROTATE_SPEED;
      }
      phi += velocityPhi;
      theta += velocityTheta;

      // Clamp tilt gently so the globe stays balanced
      theta = Math.max(-0.5, Math.min(1.05, theta));

      // Inertial decay
      velocityPhi *= 0.92;
      velocityTheta *= 0.92;
      if (Math.abs(velocityPhi) < 0.00001) velocityPhi = 0;
      if (Math.abs(velocityTheta) < 0.00001) velocityTheta = 0;
    }

    globe.update({ phi, theta });
  }

  function loop() {
    if (!globe || !isVisible) {
      rafId = null;
      return;
    }

    renderFrame();

    // Under reduced motion, stop the loop once inertia settles
    if (reduced && !isDragging && velocityPhi === 0 && velocityTheta === 0) {
      rafId = null;
      return;
    }

    rafId = window.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (rafId !== null || !globe || !isVisible) return;
    rafId = window.requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function handlePointerDown(event) {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    isDragging = true;
    activePointerId = event.pointerId;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    velocityPhi = 0;
    velocityTheta = 0;
    canvas.setPointerCapture?.(event.pointerId);
    stage.dataset.dragging = 'true';
    startLoop();
  }

  function handlePointerMove(event) {
    if (!isDragging || event.pointerId !== activePointerId) return;
    const dx = event.clientX - lastPointerX;
    const dy = event.clientY - lastPointerY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;

    const deltaPhi = dx * 0.0065;
    const deltaTheta = dy * 0.005;
    phi += deltaPhi;
    theta = Math.max(-0.5, Math.min(1.05, theta + deltaTheta));
    velocityPhi = deltaPhi * 0.55;
    velocityTheta = deltaTheta * 0.4;

    if (reduced && globe) {
      globe.update({ phi, theta });
    }
  }

  function handlePointerUp(event) {
    if (!isDragging || event.pointerId !== activePointerId) return;
    isDragging = false;
    activePointerId = null;
    canvas.releasePointerCapture?.(event.pointerId);
    delete stage.dataset.dragging;
    startLoop();
  }

  function handleResize() {
    createOrResizeGlobe();
    if (globe) {
      globe.update({ phi, theta });
    }
  }

  canvas.addEventListener('pointerdown', handlePointerDown);
  window.addEventListener('pointermove', handlePointerMove);
  window.addEventListener('pointerup', handlePointerUp);
  window.addEventListener('pointercancel', handlePointerUp);

  createOrResizeGlobe();

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(stage);
  } else {
    window.addEventListener('resize', handleResize);
  }

  if (typeof IntersectionObserver !== 'undefined') {
    visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry && entry.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: '120px 0px' }
    );
    visibilityObserver.observe(section);
  } else {
    isVisible = true;
    startLoop();
  }

  // Reveal gracefully after mount
  window.requestAnimationFrame(() => {
    stage.dataset.ready = 'true';
  });

  return {
    destroy() {
      stopLoop();
      visibilityObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      globe?.destroy();
      globe = null;
      stage.remove();
    },
  };
}
