import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initCore } from './core/app.js';
import { initSmoothScroll } from './modules/smoothScroll.js';
import { initHeroAurora } from './modules/heroAurora.js';
import { initHeroWebgl } from './modules/heroWebgl.js';
import { initHeroEntrance } from './modules/heroEntrance.js';
import { initScrollRevealText } from './modules/scrollRevealText.js';
import { initMarqueeStrips } from './modules/marqueeStrips.js';
import { initStickyProcess } from './modules/stickyProcess.js';
import { initCaseShowcase } from './modules/caseShowcase.js';
import { initUiSound } from './modules/uiSound.js';
import {
  initFilmGrain,
  initSplitTextHero,
  initRoughNotation,
  initAtroposDepth,
  initCardSpotlight,
  initMagneticCta,
  initGsapExtras,
} from './modules/wowEffects.js';
import { initCobeGlobe } from './modules/cobeGlobe.js';
import { initCommandPalette } from './modules/commandPalette.js';
import { initCaseLightbox } from './modules/caseLightbox.js';
import { initStudioLab } from './modules/studioLab.js';
import { initGithubPulse } from './modules/githubPulse.js';
import { initMatterTools } from './modules/matterTools.js';
import { initPaperShaders } from './modules/paperShaders.js';

gsap.registerPlugin(ScrollTrigger);

const root = document.querySelector('#app');

if (root) {
  initCore(root);

  // Isolerede Fase 3-moduler (kan slås fra enkeltvis uden at påvirke src/core/)
  initSmoothScroll();

  // WebGL Hero shader; falder kun tilbage til heroAurora.js hvis webglHero er false,
  // WebGL ikke er tilgængelig, eller prefers-reduced-motion er aktiv
  const heroWebgl = initHeroWebgl();
  if (!heroWebgl) {
    initHeroAurora();
  }

  initHeroEntrance();
  initScrollRevealText();
  initMarqueeStrips();
  initStickyProcess();
  initCaseShowcase();
  initUiSound();

  // Wow Lab (Batch 1, 2, 3A & Polish) — styres via src/config/experiments.js
  initFilmGrain();
  const heroRevealPromise = initSplitTextHero();
  initRoughNotation(heroRevealPromise);
  initAtroposDepth();
  initCobeGlobe();
  initCommandPalette();
  initCardSpotlight();
  initMagneticCta();
  initCaseLightbox();
  initMatterTools();
  initPaperShaders(heroWebgl);
  initStudioLab(heroWebgl);
  initGsapExtras();
  initGithubPulse();

  window.requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}
