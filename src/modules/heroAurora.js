function mountAurora() {
  const slot = document.querySelector('[data-module-slot="hero-ambient"]');
  if (!slot || slot.dataset.auroraMounted === 'true') return;

  slot.dataset.auroraMounted = 'true';
  slot.className = 'hero-aurora-layer';
  slot.setAttribute('aria-hidden', 'true');
  slot.innerHTML = `
    <div class="hero-aurora-blob hero-aurora-blob-navy"></div>
    <div class="hero-aurora-blob hero-aurora-blob-cobalt"></div>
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
