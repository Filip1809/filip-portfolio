import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initCore } from './core/app.js';
import { initSmoothScroll } from './modules/smoothScroll.js';
import { initHeroAurora } from './modules/heroAurora.js';
import { initHeroEntrance } from './modules/heroEntrance.js';
import { initScrollRevealText } from './modules/scrollRevealText.js';
import { initMarqueeStrips } from './modules/marqueeStrips.js';
import { initStickyProcess } from './modules/stickyProcess.js';
import { initCaseShowcase } from './modules/caseShowcase.js';
import { initUiSound } from './modules/uiSound.js';

gsap.registerPlugin(ScrollTrigger);

const root = document.querySelector('#app');

if (root) {
  initCore(root);

  // Isolerede Fase 3-moduler (kan slås fra enkeltvis uden at påvirke src/core/)
  initSmoothScroll();
  initHeroAurora();
  initHeroEntrance();
  initScrollRevealText();
  initMarqueeStrips();
  initStickyProcess();
  initCaseShowcase();
  initUiSound();

  window.requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}
