import {
  ShaderMount,
  ditheringFragmentShader,
  DitheringShapes,
  DitheringTypes,
  meshGradientFragmentShader,
  defaultObjectSizing,
  ShaderFitOptions,
  getShaderColorFromString,
} from '@paper-design/shaders';
import { EXPERIMENTS } from '../config/experiments.js';

const MAX_PIXEL_COUNT = 1920 * 1080 * 1.5;

function buildSizingUniforms(overrides = {}) {
  const s = { ...defaultObjectSizing, ...overrides };
  return {
    u_fit: ShaderFitOptions[s.fit] ?? ShaderFitOptions.cover,
    u_scale: s.scale,
    u_rotation: s.rotation,
    u_originX: s.originX,
    u_originY: s.originY,
    u_offsetX: s.offsetX,
    u_offsetY: s.offsetY,
    u_worldWidth: s.worldWidth,
    u_worldHeight: s.worldHeight,
  };
}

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

function createDitheringUniforms({ colorBack, colorFront, size = 3.0, shape = DitheringShapes.warp, scale = 1.0 }) {
  return {
    ...buildSizingUniforms({ fit: 'cover', scale }),
    u_colorBack: getShaderColorFromString(colorBack),
    u_colorFront: getShaderColorFromString(colorFront),
    u_shape: shape,
    u_type: DitheringTypes['4x4'],
    u_pxSize: size,
  };
}

function createMeshUniforms({ colors, distortion = 0.72, swirl = 0.25, grainMixer = 0.12, grainOverlay = 0.08 }) {
  return {
    ...buildSizingUniforms({ fit: 'cover', scale: 1.0 }),
    u_colors: colors.map((hex) => getShaderColorFromString(hex)),
    u_colorsCount: colors.length,
    u_distortion: distortion,
    u_swirl: swirl,
    u_grainMixer: grainMixer,
    u_grainOverlay: grainOverlay,
  };
}

/**
 * Zero-dependency `@paper-design/shaders` module:
 * 1) Subtle ambient Charcoal + Cobalt shader layer behind `#statement`
 * 2) Live Hero A/B switcher controlled from Tweakpane "Studio Lab"
 */
export function initPaperShaders(heroWebglController = null) {
  if (typeof window === 'undefined' || !EXPERIMENTS.paperShaders) {
    if (typeof window !== 'undefined') {
      delete window.__portfolioPaperShaders;
    }
    return null;
  }

  if (!canUseWebGL()) return null;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let currentSpeed = prefersReducedMotion ? 0 : 0.45;
  let statementEnabled = true;
  let heroMode = 'ogl'; // 'ogl' | 'dithering' | 'mesh'

  let statementSlot = null;
  let statementMount = null;

  let heroPaperSlot = null;
  let heroPaperMount = null;

  function effectiveSpeed(multiplier = 1) {
    return prefersReducedMotion ? 0 : Number((currentSpeed * multiplier).toFixed(3));
  }

  function disposeStatement() {
    if (statementMount) {
      statementMount.dispose();
      statementMount = null;
    }
    if (statementSlot) {
      statementSlot.remove();
      statementSlot = null;
    }
  }

  function mountStatement() {
    if (!statementEnabled || statementMount) return;
    const section = document.querySelector('#statement');
    if (!section) return;

    section.classList.add('has-paper-shader');

    statementSlot = document.createElement('div');
    statementSlot.className = 'statement-paper-layer';
    statementSlot.setAttribute('aria-hidden', 'true');
    section.prepend(statementSlot);

    try {
      statementMount = new ShaderMount(
        statementSlot,
        ditheringFragmentShader,
        createDitheringUniforms({
          colorBack: '#141518',
          colorFront: '#5A8DF2',
          shape: DitheringShapes.warp,
          size: 3.0,
          scale: 1.15,
        }),
        { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' },
        effectiveSpeed(0.85),
        0,
        1,
        MAX_PIXEL_COUNT
      );
    } catch {
      disposeStatement();
    }
  }

  function disposeHeroPaper() {
    if (heroPaperMount) {
      heroPaperMount.dispose();
      heroPaperMount = null;
    }
    if (heroPaperSlot) {
      heroPaperSlot.remove();
      heroPaperSlot = null;
    }
  }

  function setHeroMode(nextMode) {
    const allowed = new Set(['ogl', 'dithering', 'mesh']);
    const mode = allowed.has(nextMode) ? nextMode : 'ogl';
    const heroWebgl = heroWebglController || window.__portfolioHeroWebgl;

    if (mode === 'ogl') {
      disposeHeroPaper();
      heroWebgl?.setPaused?.(false);
      heroMode = 'ogl';
      return heroMode;
    }

    const heroSection = document.querySelector('#top');
    if (!heroSection) return heroMode;

    // Pause OGL Hero so two WebGL canvases never compete
    heroWebgl?.setPaused?.(true);
    disposeHeroPaper();

    heroPaperSlot = document.createElement('div');
    heroPaperSlot.className = 'hero-paper-layer';
    heroPaperSlot.setAttribute('aria-hidden', 'true');
    heroSection.prepend(heroPaperSlot);

    try {
      if (mode === 'dithering') {
        heroPaperMount = new ShaderMount(
          heroPaperSlot,
          ditheringFragmentShader,
          createDitheringUniforms({
            colorBack: '#141518',
            colorFront: '#5A8DF2',
            shape: DitheringShapes.swirl,
            size: 2.5,
            scale: 1.0,
          }),
          { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' },
          effectiveSpeed(1.0),
          0,
          1,
          MAX_PIXEL_COUNT
        );
      } else {
        heroPaperMount = new ShaderMount(
          heroPaperSlot,
          meshGradientFragmentShader,
          createMeshUniforms({
            colors: ['#141518', '#1A2744', '#5A8DF2', '#0F172A'],
            distortion: 0.78,
            swirl: 0.28,
            grainMixer: 0.14,
            grainOverlay: 0.08,
          }),
          { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' },
          effectiveSpeed(1.0),
          0,
          1,
          MAX_PIXEL_COUNT
        );
      }
      heroMode = mode;
    } catch {
      disposeHeroPaper();
      heroWebgl?.setPaused?.(false);
      heroMode = 'ogl';
    }

    return heroMode;
  }

  function setStatementEnabled(enabled) {
    statementEnabled = Boolean(enabled);
    if (statementEnabled) {
      mountStatement();
    } else {
      disposeStatement();
    }
  }

  function setSpeed(nextSpeed) {
    currentSpeed = Math.max(0, Math.min(2.5, Number(nextSpeed) || 0));
    statementMount?.setSpeed(effectiveSpeed(0.85));
    heroPaperMount?.setSpeed(effectiveSpeed(1.0));
  }

  // Mount initial subtle ambient shader behind #statement
  mountStatement();

  const api = {
    setHeroMode,
    getHeroMode: () => heroMode,
    setStatementEnabled,
    isStatementEnabled: () => statementEnabled,
    setSpeed,
    getSpeed: () => currentSpeed,
    destroy() {
      disposeStatement();
      disposeHeroPaper();
      const heroWebgl = heroWebglController || window.__portfolioHeroWebgl;
      heroWebgl?.setPaused?.(false);
      delete window.__portfolioPaperShaders;
    },
  };

  window.__portfolioPaperShaders = api;
  return api;
}
