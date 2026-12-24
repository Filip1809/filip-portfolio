import gsap from 'gsap';

export function initHeroEntrance() {
  if (typeof window === 'undefined') return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReducedMotion) return;

  const hero = document.querySelector('#top');
  if (!hero) return;

  const targets = Array.from(hero.querySelectorAll('[data-hero-enter]'));
  if (!targets.length) return;

  gsap.fromTo(
    targets,
    {
      opacity: 0,
      y: 10,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.45,
      stagger: 0.05,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    }
  );
}
