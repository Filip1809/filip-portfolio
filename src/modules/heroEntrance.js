import gsap from 'gsap';
import { EXPERIMENTS } from '../config/experiments.js';

export function initHeroEntrance() {
  if (typeof window === 'undefined') return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReducedMotion) return;

  const hero = document.querySelector('#top');
  if (!hero) return;

  const allTargets = Array.from(hero.querySelectorAll('[data-hero-enter]'));
  // When SplitText owns the headline reveal, skip double-animating the <h1>
  const targets = EXPERIMENTS.splitTextHero
    ? allTargets.filter((el) => !el.classList.contains('hero-sentence-headline'))
    : allTargets;
  if (!targets.length) return;

  gsap.fromTo(
    targets,
    {
      opacity: 0,
      y: 16,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    }
  );
}
