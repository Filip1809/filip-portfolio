import createGlobe from 'cobe';
import { EXPERIMENTS } from '../config/experiments.js';

const DENMARK_COORDS = [56.2639, 9.5018];

// Starting angles so Europe / Denmark faces forward calmly
const INITIAL_PHI = 4.55;
const INITIAL_THETA = 0.42;
const AUTO_ROTATE_SPEED = 0.0014;
const RECENTER_DELAY_MS = 2500;
const BASE_MARKER_SIZE = 0.048;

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

function getDanishClockText() {
  try {
    const time = new Intl.DateTimeFormat('da-DK', {
      timeZone: 'Europe/Copenhagen',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
    return `Danmark · ${time}`;
  } catch {
    return 'Danmark · CET';
  }
}

function shortestAngleDiff(current, target) {
  const twoPi = Math.PI * 2;
  let diff = ((target - current + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
  return diff;
}

/**
 * Minimalist dark-mode 3D globe powered by COBE inside the `#kontakt` closing card.
 * - Matches Soft Charcoal + Cobalt Blue (#5A8DF2) palette
 * - Breathing marker pin on Denmark
 * - Smooth drag-to-spin; gently recenters toward Europe/Denmark ~2.5s after release
 * - Minimal live Danish clock pill (`Danmark · HH:MM`) that spins straight back to Denmark on click
 * - Pauses automatically via IntersectionObserver when scrolled out of view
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

  slot.appendChild(stage);

  // Live Danish clock pill mounted inside the contact card shell (clickable to recenter on Denmark)
  const cardShell = slot.closest('.contact-card-shell') || section;
  const clockBtn = document.createElement('button');
  clockBtn.type = 'button';
  clockBtn.className = 'cobe-clock-pill';
  clockBtn.setAttribute('aria-label', 'Dansk tid, klik for at dreje globussen tilbage til Danmark');
  clockBtn.title = 'Klik for at fokusere på Danmark';
  clockBtn.innerHTML = `<span class="cobe-clock-dot" aria-hidden="true"></span><span data-cobe-clock-text>${getDanishClockText()}</span>`;
  cardShell.appendChild(clockBtn);

  const clockTextEl = clockBtn.querySelector('[data-cobe-clock-text]');
  const updateClock = () => {
    if (clockTextEl) {
      clockTextEl.textContent = getDanishClockText();
    }
  };
  const clockInterval = window.setInterval(updateClock, 60_000);

  let globe = null;
  let rafId = null;
  let isVisible = false;
  let isDragging = false;
  let isRecentering = false;
  let activePointerId = null;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let lastReleaseTime = 0;
  let phi = INITIAL_PHI;
  let theta = INITIAL_THETA;
  let velocityPhi = 0;
  let velocityTheta = 0;
  let currentSize = 0;
  let pulseStart = performance.now();
  let resizeObserver = null;
  let visibilityObserver = null;

  function triggerRecenter() {
    isRecentering = true;
    velocityPhi = 0;
    velocityTheta = 0;
    lastReleaseTime = 0;
    startLoop();
  }

  clockBtn.addEventListener('click', triggerRecenter);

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
        markers: [{ location: DENMARK_COORDS, size: BASE_MARKER_SIZE }],
        opacity: 0.92,
      });
    } catch {
      stage.remove();
      clockBtn.remove();
      globe = null;
    }
  }

  function renderFrame(now) {
    if (!globe) return;

    if (!isDragging) {
      if (isRecentering) {
        const dPhi = shortestAngleDiff(phi, INITIAL_PHI);
        const dTheta = INITIAL_THETA - theta;
        phi += dPhi * (reduced ? 1 : 0.085);
        theta += dTheta * (reduced ? 1 : 0.085);

        if (Math.abs(dPhi) < 0.004 && Math.abs(dTheta) < 0.004) {
          phi = INITIAL_PHI;
          theta = INITIAL_THETA;
          isRecentering = false;
        }
      } else {
        phi += velocityPhi;
        theta += velocityTheta;

        // Clamp tilt gently so the globe stays balanced
        theta = Math.max(-0.5, Math.min(1.05, theta));

        // Inertial decay
        velocityPhi *= 0.92;
        velocityTheta *= 0.92;
        if (Math.abs(velocityPhi) < 0.00001) velocityPhi = 0;
        if (Math.abs(velocityTheta) < 0.00001) velocityTheta = 0;

        const idleLongEnough =
          lastReleaseTime > 0 && now - lastReleaseTime >= RECENTER_DELAY_MS;

        if (idleLongEnough && !reduced) {
          isRecentering = true;
        } else if (!reduced && lastReleaseTime === 0) {
          // Gentle calm drift around Europe/Denmark before user drags
          phi += AUTO_ROTATE_SPEED * Math.cos(((now - pulseStart) * 0.00022));
        }
      }
    }

    // Subtle breathing pulse on Denmark marker
    const pulse = reduced
      ? 0
      : Math.sin(((now - pulseStart) * 0.0032)) * 0.016;
    const markerSize = Math.max(0.036, BASE_MARKER_SIZE + pulse);

    globe.update({
      phi,
      theta,
      markers: [{ location: DENMARK_COORDS, size: markerSize }],
    });
  }

  function loop(now) {
    if (!globe || !isVisible) {
      rafId = null;
      return;
    }

    renderFrame(now);

    if (
      reduced &&
      !isDragging &&
      !isRecentering &&
      velocityPhi === 0 &&
      velocityTheta === 0
    ) {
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
    isRecentering = false;
    activePointerId = event.pointerId;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    lastReleaseTime = 0;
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
    lastReleaseTime = performance.now();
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

  window.requestAnimationFrame(() => {
    stage.dataset.ready = 'true';
  });

  return {
    recenter: triggerRecenter,
    destroy() {
      stopLoop();
      window.clearInterval(clockInterval);
      clockBtn.removeEventListener('click', triggerRecenter);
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
      clockBtn.remove();
    },
  };
}
