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

// Restrained Soft Charcoal (#141518) + deep Cobalt Blue (#5A8DF2) silk/aurora waves
const FRAGMENT_SHADER = `
  precision mediump float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;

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
      p = rot * p * 1.95;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Subtle pointer & scroll drift
    vec2 mouseShift = (uMouse - 0.5) * vec2(0.28, 0.18);
    p -= mouseShift * 0.55;
    p.y += uScroll * 0.22;

    float t = uTime * 0.16;

    // Layered silk waves
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.7, -t * 0.35)),
      fbm(p * 1.35 + vec2(-t * 0.45, t * 0.55))
    );

    float ridge1 = fbm(p * 1.65 + q * 1.35 + vec2(t * 0.4, -t * 0.25));
    float ridge2 = fbm(p * 2.1 - q * 0.95 + vec2(-t * 0.3, t * 0.32));

    // Diagonal sculptural ribbon mask (lower-right sweeping softly up-left)
    float diag = uv.y + (uv.x - 0.5) * 0.38;
    float ribbon = exp(-pow((diag - 0.34 - (ridge1 - 0.5) * 0.36) * 2.35, 2.0));
    float upperGlow = exp(-pow((diag - 0.88 + (ridge2 - 0.5) * 0.28) * 2.4, 2.0)) * 0.45;

    // Soft pointer spotlight
    float distMouse = length((uv - uMouse) * vec2(aspect, 1.0));
    float pointerGlow = exp(-distMouse * distMouse * 5.0) * 0.22;

    vec3 baseCharcoal = vec3(0.078, 0.082, 0.094);   // #141518
    vec3 deepNavy     = vec3(0.078, 0.157, 0.360);   // deep cobalt navy
    vec3 cobalt       = vec3(0.353, 0.553, 0.949);   // #5A8DF2
    vec3 silkLight    = vec3(0.580, 0.718, 0.980);   // soft cobalt crest

    vec3 col = baseCharcoal;
    col = mix(col, deepNavy, clamp(ribbon * 0.68 + upperGlow * 0.55, 0.0, 1.0));

    float silkBand = smoothstep(0.42, 0.82, ridge1) * ribbon;
    col += cobalt * (silkBand * 0.34 + pointerGlow * (0.45 + ribbon * 0.55));
    col += silkLight * pow(clamp(silkBand, 0.0, 1.0), 2.4) * 0.18;

    // Center text-legibility vignette
    float centerDist = length((uv - vec2(0.5, 0.46)) * vec2(1.05, 1.25));
    float centerVignette = smoothstep(0.18, 0.82, centerDist);
    col = mix(mix(col, baseCharcoal, 0.42), col, centerVignette);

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
  let scrollTarget = 0;
  let scrollCurrent = 0;

  const geometry = new Triangle(gl);
  const program = new Program(gl, {
    vertex: VERTEX_SHADER,
    fragment: FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: [slot.clientWidth || window.innerWidth, slot.clientHeight || window.innerHeight] },
      uMouse: { value: mouseCurrent },
      uScroll: { value: 0 },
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
  let startTime = performance.now();

  function renderFrame(now) {
    if (contextLost || !isVisible) {
      rafId = 0;
      return;
    }

    const elapsed = (now - startTime) * 0.001;
    mouseCurrent[0] += (mouseTarget[0] - mouseCurrent[0]) * 0.045;
    mouseCurrent[1] += (mouseTarget[1] - mouseCurrent[1]) * 0.045;
    scrollCurrent += (scrollTarget - scrollCurrent) * 0.06;

    program.uniforms.uTime.value = elapsed;
    program.uniforms.uMouse.value = mouseCurrent;
    program.uniforms.uScroll.value = scrollCurrent;

    renderer.render({ scene: mesh });
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function startLoop() {
    if (rafId || contextLost || !isVisible) return;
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

  return {
    active: true,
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
    },
  };
}
