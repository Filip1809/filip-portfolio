function mountAurora() {
  const slot = document.querySelector('[data-module-slot="hero-ambient"]');
  if (!slot || slot.dataset.auroraMounted === 'true') return;

  slot.dataset.auroraMounted = 'true';
  slot.className = 'hero-aurora-layer';
  slot.setAttribute('aria-hidden', 'true');
  slot.innerHTML = `
    <div class="hero-wave hero-wave-upper"></div>
    <div class="hero-wave hero-wave-navy"></div>
    <div class="hero-wave hero-wave-cobalt"></div>
    <div class="hero-wave hero-wave-highlight"></div>
    <div class="hero-wave-vignette"></div>
    <div class="hero-aurora-grain"></div>
  `;
}

export function initHeroAurora() {
  mountAurora();

  const appRoot = document.querySelector('#app');
  if (!appRoot) return null;

  const observer = new MutationObserver(() => {
    mountAurora();
  });
  observer.observe(appRoot, { childList: true });

  return {
    destroy() {
      observer.disconnect();
    },
  };
}
