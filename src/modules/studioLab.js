import { Pane } from 'tweakpane';
import { EXPERIMENTS } from '../config/experiments.js';
import { showGlobalToast } from './commandPalette.js';

const DEFAULTS = {
  waveSpeed: 1.0,
  glowIntensity: 1.0,
  wakeStrength: 1.0,
  heroBackend: 'ogl',
  statementShader: Boolean(EXPERIMENTS.paperShaders),
  paperSpeed: 0.45,
  matterGravity: false,
  filmGrain: Boolean(EXPERIMENTS.filmGrain),
  cardSpotlight: Boolean(EXPERIMENTS.cardSpotlight),
  roughNotation: Boolean(EXPERIMENTS.roughNotation),
  magneticCta: Boolean(EXPERIMENTS.magneticCta),
};

/**
 * Hidden `"Studio Lab"` live inspector powered by Tweakpane v4.
 * - 100% hidden on initial page load (zero clutter for normal visitors)
 * - Toggled cleanly from the `Ctrl+K` command palette (`Åbn Studio Lab` / `Luk Studio Lab`)
 * - Exposes live Hero WebGL shader sliders & visual-layer toggles
 */
export function initStudioLab(heroWebglController = null) {
  if (typeof window === 'undefined' || !EXPERIMENTS.studioLab) {
    if (typeof window !== 'undefined') {
      delete window.__portfolioStudioLab;
    }
    return null;
  }

  let wrapper = null;
  let pane = null;
  let isOpen = false;

  const params = { ...DEFAULTS };

  function syncVisualLayers() {
    document.body.dataset.labHideGrain = String(!params.filmGrain);
    document.body.dataset.labHideSpotlight = String(!params.cardSpotlight);
    document.body.dataset.labHideNotation = String(!params.roughNotation);
    document.body.dataset.labDisableMagnetic = String(!params.magneticCta);
  }

  function applyHeroParams() {
    const hero = heroWebglController || window.__portfolioHeroWebgl;
    if (!hero) return;
    hero.setWaveSpeed?.(params.waveSpeed);
    hero.setGlowIntensity?.(params.glowIntensity);
    hero.setWakeStrength?.(params.wakeStrength);
  }

  function applyPaperParams() {
    const paper = window.__portfolioPaperShaders;
    if (!paper) return;
    paper.setHeroMode?.(params.heroBackend);
    paper.setStatementEnabled?.(params.statementShader);
    paper.setSpeed?.(params.paperSpeed);
  }

  function applyMatterParam() {
    const matter = window.__portfolioMatterTools;
    if (!matter) return;
    if (params.matterGravity && !matter.isActive()) {
      matter.activate();
    } else if (!params.matterGravity && matter.isActive()) {
      matter.deactivate();
    }
  }

  function ensurePane() {
    if (pane && wrapper) return pane;

    wrapper = document.createElement('div');
    wrapper.className = 'studio-lab-panel';
    wrapper.dataset.studioLab = 'true';
    wrapper.dataset.open = 'false';
    wrapper.setAttribute('data-lenis-prevent', '');
    wrapper.setAttribute('aria-label', 'Studio Lab live-kontrolpanel');
    wrapper.hidden = true;
    document.body.appendChild(wrapper);

    pane = new Pane({
      title: 'Studio Lab',
      container: wrapper,
      expanded: true,
    });

    const heroFolder = pane.addFolder({
      title: 'Hero WebGL',
      expanded: true,
    });

    const waveInput = heroFolder.addBinding(params, 'waveSpeed', {
      label: 'Bølgehastighed',
      min: 0.1,
      max: 3.0,
      step: 0.05,
    });
    waveInput.on('change', () => applyHeroParams());

    const glowInput = heroFolder.addBinding(params, 'glowIntensity', {
      label: 'Cobalt-glød',
      min: 0.2,
      max: 2.2,
      step: 0.05,
    });
    glowInput.on('change', () => applyHeroParams());

    const wakeInput = heroFolder.addBinding(params, 'wakeStrength', {
      label: 'Muse-reaktion',
      min: 0.0,
      max: 2.5,
      step: 0.05,
    });
    wakeInput.on('change', () => applyHeroParams());

    if (EXPERIMENTS.paperShaders) {
      const paperFolder = pane.addFolder({
        title: 'Paper Shaders',
        expanded: true,
      });

      paperFolder
        .addBinding(params, 'heroBackend', {
          label: 'Hero-baggrund',
          options: {
            'OGL Liquid Cobalt': 'ogl',
            'Paper Dithering': 'dithering',
            'Paper Mesh': 'mesh',
          },
        })
        .on('change', () => applyPaperParams());

      paperFolder
        .addBinding(params, 'statementShader', {
          label: '#statement shader',
        })
        .on('change', () => applyPaperParams());

      paperFolder
        .addBinding(params, 'paperSpeed', {
          label: 'Hastighed',
          min: 0.0,
          max: 1.5,
          step: 0.05,
        })
        .on('change', () => applyPaperParams());
    }

    if (EXPERIMENTS.matterPhysics && window.__portfolioMatterTools) {
      const matterFolder = pane.addFolder({
        title: 'Værktøjer (Fysik)',
        expanded: false,
      });
      matterFolder
        .addBinding(params, 'matterGravity', {
          label: 'Tyngdekraft',
        })
        .on('change', () => applyMatterParam());
    }

    const layersFolder = pane.addFolder({
      title: 'Visuelle lag',
      expanded: true,
    });

    layersFolder
      .addBinding(params, 'filmGrain', { label: 'Film Grain' })
      .on('change', syncVisualLayers);
    layersFolder
      .addBinding(params, 'cardSpotlight', { label: 'Card Spotlight' })
      .on('change', syncVisualLayers);
    layersFolder
      .addBinding(params, 'roughNotation', { label: 'Rough Notation' })
      .on('change', syncVisualLayers);
    layersFolder
      .addBinding(params, 'magneticCta', { label: 'Magnetic CTA' })
      .on('change', syncVisualLayers);

    const resetBtn = pane.addButton({
      title: 'Nulstil til standard',
    });
    resetBtn.on('click', () => {
      Object.assign(params, DEFAULTS);
      pane.refresh();
      applyHeroParams();
      applyPaperParams();
      applyMatterParam();
      syncVisualLayers();
      showGlobalToast('Studio Lab nulstillet');
    });

    return pane;
  }

  function open() {
    ensurePane();
    isOpen = true;
    wrapper.hidden = false;
    void wrapper.offsetWidth;
    wrapper.dataset.open = 'true';
    showGlobalToast('Studio Lab åbnet');
    window.dispatchEvent(new CustomEvent('portfolio:studio-lab-changed', { detail: { open: true } }));
  }

  function close() {
    if (!wrapper || !isOpen) return;
    isOpen = false;
    wrapper.dataset.open = 'false';
    window.setTimeout(() => {
      if (!isOpen && wrapper) {
        wrapper.hidden = true;
      }
    }, 180);
    showGlobalToast('Studio Lab lukket');
    window.dispatchEvent(new CustomEvent('portfolio:studio-lab-changed', { detail: { open: false } }));
  }

  function toggle() {
    if (isOpen) {
      close();
    } else {
      open();
    }
    return isOpen;
  }

  const api = {
    open,
    close,
    toggle,
    isOpen: () => isOpen,
    destroy() {
      pane?.dispose();
      pane = null;
      wrapper?.remove();
      wrapper = null;
      isOpen = false;
      delete document.body.dataset.labHideGrain;
      delete document.body.dataset.labHideSpotlight;
      delete document.body.dataset.labHideNotation;
      delete document.body.dataset.labDisableMagnetic;
      delete window.__portfolioStudioLab;
    },
  };

  window.__portfolioStudioLab = api;
  return api;
}
