import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initCore } from './core/app.js';
import { initSmoothScroll } from './modules/smoothScroll.js';
import { initHeroEntrance } from './modules/heroEntrance.js';
import { initStickyProcess } from './modules/stickyProcess.js';
import { initCaseShowcase } from './modules/caseShowcase.js';
import { initCaseLightbox } from './modules/caseLightbox.js';

gsap.registerPlugin(ScrollTrigger);

const root = document.querySelector('#app');

if (root) {
  initCore(root);

  // Bevarede isolerede moduler (kan slås fra enkeltvis uden at påvirke src/core/)
  initSmoothScroll();
  initHeroEntrance();
  initStickyProcess();
  initCaseShowcase();
  initCaseLightbox();

  window.requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}
