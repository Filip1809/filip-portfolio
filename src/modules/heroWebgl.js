import { Renderer, Program, Mesh, Triangle } from 'ogl';
import { EXPERIMENTS } from '../config/experiments.js';

const VERTEX_SHADER = `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Silky liquid Cobalt shader: #141518 base, deep indigo #1A2744, Cobalt #5A8DF2 ridges, #93C5FD peak crests
const FRAGMENT_SHADER = `
  precision mediump float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec2 uMouseVel;
  uniform float uWake;
  uniform float uScroll;
  uniform float uGlowIntensity;
  uniform float uWakeStrength;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.98;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Distance from pointer in aspect-corrected space
    vec2 toMouse = (uv - uMouse) * vec2(aspect, 1.0);
    float distMouse = length(toMouse);

    // Subtle liquid wake distortion pushed by pointer velocity
    float wakeRadius = 0.22 + uWake * 0.22;
    float wakeMask = exp(-(distMouse * distMouse) / max(wakeRadius * wakeRadius, 0.001));
    p -= uMouseVel * wakeMask * 1.35 * uWakeStrength;

    // Gentle drift from pointer & scroll
    vec2 mouseShift = (uMouse - 0.5) * vec2(0.24, 0.16);
    p -= mouseShift * 0.48;
    p.y += uScroll * 0.22;

    float t = uTime * 0.18;

    // Domain-warped liquid silk waves
    vec2 q = vec2(
      fbm(p * 1.38 + vec2(t * 0.65, -t * 0.32)),
      fbm(p * 1.32 + vec2(-t * 0.42, t * 0.52))
    );

    float ridge1 = fbm(p * 1.72 + q * 1.48 + vec2(t * 0.38, -t * 0.24));
    float ridge2 = fbm(p * 2.25 - q * 1.05 + vec2(-t * 0.28, t * 0.34));

    // Crisp folded-silk crest mask
    float fold = sin((ridge1 * 3.8 + ridge2 * 1.6) * 3.14159);
    float crest = smoothstep(0.55, 0.98, fold * 0.5 + 0.5);

    // Sculptural diagonal ribbon + calm upper echo
    float diag = uv.y + (uv.x - 0.5) * 0.36;
    float ribbon = exp(-pow((diag - 0.34 - (ridge1 - 0.5) * 0.34) * 2.25, 2.0));
    float upperGlow = exp(-pow((diag - 0.87 + (ridge2 - 0.5) * 0.26) * 2.35, 2.0)) * 0.48;

    // Soft luminous Cobalt ripple along cursor wake
    float rippleRing = exp(-pow((distMouse - (0.08 + uWake * 0.14)) * 9.0, 2.0)) * uWake * 0.32 * uWakeStrength;
    float pointerGlow = exp(-distMouse * distMouse * 4.4) * (0.18 + uWake * 0.28 * uWakeStrength) * uGlowIntensity;

    vec3 baseCharcoal = vec3(0.078, 0.082, 0.094);   // #141518
    vec3 deepIndigo   = vec3(0.102, 0.153, 0.267);   // #1A2744
    vec3 cobalt       = vec3(0.353, 0.553, 0.949);   // #5A8DF2
    vec3 skyCrest     = vec3(0.576, 0.773, 0.992);   // #93C5FD

    vec3 col = baseCharcoal;
    col = mix(col, deepIndigo, clamp((ribbon * 0.85 + upperGlow * 0.65) * uGlowIntensity, 0.0, 1.0));

    float silkBand = smoothstep(0.38, 0.84, ridge1) * ribbon;
    col += cobalt * ((silkBand * 0.42 * uGlowIntensity) + (pointerGlow + rippleRing) * (0.48 + ribbon * 0.52));

    // Delicate sky-blue highlights strictly on peak folds
    float peak = pow(clamp(silkBand * crest, 0.0, 1.0), 1.9);
    col += skyCrest * ((peak * 0.34 * uGlowIntensity) + rippleRing * 0.16);

    // Center text-legibility vignette
    float centerDist = length((uv - vec2(0.5, 0.46)) * vec2(1.05, 1.25));
    float centerVignette = smoothstep(0.18, 0.82, centerDist);
    col = mix(mix(col, baseCharcoal, 0.44), col, centerVignette);

    // Bottom fade seamlessly into #141518
    float bottomFade = smoothstep(0.0, 0.34, uv.y);
    col = mix(baseCharcoal, col, bottomFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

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
 * Mounts the OGL WebGL Hero shader when enabled and supported.
 * Returns `{ active: true, destroy }` on success, or `null` so caller can fall back to heroAurora.js.
 */
export function initHeroWebgl() {
  if (typeof window === 'undefined') return null;
  if (!EXPERIMENTS.webglHero) return null;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReducedMotion) return null;

  if (!canUseWebGL()) return null;

  const hero = document.querySelector('#top');
  const slot = document.querySelector('[data-module-slot="hero-ambient"]');
  if (!hero || !slot) return null;

  let renderer;
  let gl;
  let contextLost = false;

  try {
    renderer = new Renderer({
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      dpr: Math.min(window.devicePixelRatio || 1, 1.5),
    });
    gl = renderer.gl;
  } catch {
    return null;
  }

  if (!gl) return null;

  slot.dataset.webglMounted = 'true';
  slot.className = 'hero-webgl-layer';
  slot.setAttribute('aria-hidden', 'true');
  slot.innerHTML = '';

  const canvas = gl.canvas;
  canvas.className = 'hero-webgl-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  slot.appendChild(canvas);

  const mouseTarget = [0.5, 0.5];
  const mouseCurrent = [0.5, 0.5];
  const mouseVel = [0, 0];
  let wakeCurrent = 0;
  let wakeTarget = 0;
  let scrollTarget = 0;
  let scrollCurrent = 0;

  const liveParams = {
    waveSpeed: 1.0,
    glowIntensity: 1.0,
    wakeStrength: 1.0,
  };

  const geometry = new Triangle(gl);
  const program = new Program(gl, {
    vertex: VERTEX_SHADER,
    fragment: FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: [slot.clientWidth || window.innerWidth, slot.clientHeight || window.innerHeight] },
      uMouse: { value: mouseCurrent },
      uMouseVel: { value: mouseVel },
      uWake: { value: 0 },
      uScroll: { value: 0 },
      uGlowIntensity: { value: liveParams.glowIntensity },
      uWakeStrength: { value: liveParams.wakeStrength },
    },
  });
  const mesh = new Mesh(gl, { geometry, program });

  function resize() {
    if (contextLost) return;
    const width = Math.max(1, slot.clientWidth || hero.clientWidth || window.innerWidth);
    const height = Math.max(1, slot.clientHeight || hero.clientHeight || window.innerHeight);
    renderer.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setSize(width, height);
    program.uniforms.uResolution.value = [width, height];
  }

  function handlePointerMove(event) {
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseTarget[0] = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    mouseTarget[1] = Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height));
  }

  function handleScroll() {
    const rect = hero.getBoundingClientRect();
    const h = Math.max(1, rect.height);
    scrollTarget = Math.min(1.5, Math.max(0, -rect.top / h));
  }

  function handleContextLost(event) {
    event.preventDefault();
    contextLost = true;
    stopLoop();
  }

  canvas.addEventListener('webglcontextlost', handleContextLost, false);
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', handleScroll, { passive: true });
  hero.addEventListener('pointermove', handlePointerMove, { passive: true });

  resize();
  handleScroll();

  let rafId = 0;
  let isVisible = true;
  let isPaused = false;
  let shaderTime = 0;
  let lastFrameTime = performance.now();

  function renderFrame(now) {
    if (contextLost || !isVisible || isPaused) {
      rafId = 0;
      return;
    }

    const dt = Math.min(0.1, Math.max(0, (now - lastFrameTime) * 0.001));
    lastFrameTime = now;
    shaderTime += dt * liveParams.waveSpeed;

    const prevX = mouseCurrent[0];
    const prevY = mouseCurrent[1];

    // Smooth inertia follow
    mouseCurrent[0] += (mouseTarget[0] - mouseCurrent[0]) * 0.05;
    mouseCurrent[1] += (mouseTarget[1] - mouseCurrent[1]) * 0.05;

    const dx = mouseCurrent[0] - prevX;
    const dy = mouseCurrent[1] - prevY;
    mouseVel[0] += (dx * 3.5 - mouseVel[0]) * 0.14;
    mouseVel[1] += (dy * 3.5 - mouseVel[1]) * 0.14;

    const speed = Math.min(1, Math.hypot(dx, dy) * 38);
    wakeTarget = Math.max(speed, wakeTarget * 0.94);
    wakeCurrent += (wakeTarget - wakeCurrent) * 0.08;

    scrollCurrent += (scrollTarget - scrollCurrent) * 0.06;

    program.uniforms.uTime.value = shaderTime;
    program.uniforms.uMouse.value = mouseCurrent;
    program.uniforms.uMouseVel.value = mouseVel;
    program.uniforms.uWake.value = wakeCurrent;
    program.uniforms.uScroll.value = scrollCurrent;
    program.uniforms.uGlowIntensity.value = liveParams.glowIntensity;
    program.uniforms.uWakeStrength.value = liveParams.wakeStrength;

    renderer.render({ scene: mesh });
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function startLoop() {
    if (rafId || contextLost || !isVisible || isPaused) return;
    lastFrameTime = performance.now();
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isVisible = Boolean(entry?.isIntersecting);
      if (isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    },
    { threshold: 0.02 }
  );
  intersectionObserver.observe(hero);

  startLoop();

  const controller = {
    active: true,
    setWaveSpeed(val) {
      liveParams.waveSpeed = Math.max(0.05, Math.min(4.0, Number(val) || 1.0));
    },
    setGlowIntensity(val) {
      liveParams.glowIntensity = Math.max(0.1, Math.min(3.0, Number(val) || 1.0));
      program.uniforms.uGlowIntensity.value = liveParams.glowIntensity;
    },
    setWakeStrength(val) {
      liveParams.wakeStrength = Math.max(0.0, Math.min(3.0, Number(val) || 0.0));
      program.uniforms.uWakeStrength.value = liveParams.wakeStrength;
    },
    setPaused(paused) {
      isPaused = Boolean(paused);
      slot.style.visibility = isPaused ? 'hidden' : '';
      slot.style.opacity = isPaused ? '0' : '';
      if (isPaused) {
        stopLoop();
      } else {
        startLoop();
      }
    },
    getParams() {
      return { ...liveParams };
    },
    resetParams() {
      liveParams.waveSpeed = 1.0;
      liveParams.glowIntensity = 1.0;
      liveParams.wakeStrength = 1.0;
      program.uniforms.uGlowIntensity.value = 1.0;
      program.uniforms.uWakeStrength.value = 1.0;
    },
    destroy() {
      stopLoop();
      intersectionObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      hero.removeEventListener('pointermove', handlePointerMove);
      if (canvas.parentNode === slot) {
        slot.removeChild(canvas);
      }
      delete slot.dataset.webglMounted;
      delete window.__portfolioHeroWebgl;
    },
  };

  window.__portfolioHeroWebgl = controller;
  return controller;
}
