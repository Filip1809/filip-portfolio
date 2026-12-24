export function initUiSound() {
  if (typeof window === 'undefined') return null;

  let enabled = false;
  let audioCtx = null;

  function ensureContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTick(pitch = 620, volume = 0.032) {
    if (!enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.62, now + 0.026);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1900, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.032);
    } catch {
      // ignore audio errors
    }
  }

  function syncToggleButtons() {
    document.querySelectorAll('[data-action="toggle-ui-sound"]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(enabled));
      btn.setAttribute(
        'aria-label',
        enabled ? 'Slå diskrete kliklyde fra' : 'Slå diskrete kliklyde til'
      );
      btn.dataset.soundOn = String(enabled);
      const offIcon = btn.querySelector('[data-sound-icon="off"]');
      const onIcon = btn.querySelector('[data-sound-icon="on"]');
      if (offIcon) offIcon.classList.toggle('hidden', enabled);
      if (onIcon) onIcon.classList.toggle('hidden', !enabled);
      const statusPill = btn.querySelector('[data-sound-status]');
      if (statusPill) {
        statusPill.textContent = enabled ? 'Til' : 'Fra';
        statusPill.dataset.active = String(enabled);
      }
    });
    window.__portfolioSoundEnabled = enabled;
    window.dispatchEvent(
      new CustomEvent('portfolio:sound-changed', { detail: { enabled } })
    );
  }

  function handleClick(event) {
    const toggleBtn = event.target.closest('[data-action="toggle-ui-sound"]');
    if (toggleBtn) {
      enabled = !enabled;
      syncToggleButtons();
      if (enabled) {
        ensureContext();
        playTick(720, 0.036);
      }
      return;
    }

    if (!enabled) return;

    const interactive = event.target.closest(
      'header [data-action="scroll-to"], .btn-primary, .btn-secondary, [data-action="jump-qa-card"], [data-action="select-workbench-step"], [data-action="wb-prev"], [data-action="wb-next"], [data-action="wb-reset"], [data-action="toggle-sitemap-module"], [data-action="set-preview-device"], [data-action="toggle-preview-density"], [data-action="toggle-demo-status"], [data-action="toggle-ownership-check"], [data-action="toggle-faq"], [data-action="select-beat"], [data-action="select-project-view"], [data-action="select-about-tab"], [data-action="open-process"], [data-action="close-process"], [data-action="copy-email"], [data-work-jump]'
    );
    if (interactive) {
      playTick(interactive.classList.contains('btn-primary') ? 680 : 560, 0.03);
    }
  }

  function handleExternalTick(event) {
    if (!enabled) return;
    const pitch = Number(event.detail?.pitch) || 560;
    const volume = Number(event.detail?.volume) || 0.026;
    playTick(pitch, volume);
  }

  syncToggleButtons();
  document.addEventListener('click', handleClick);
  window.addEventListener('portfolio:ui-tick', handleExternalTick);

  return {
    destroy() {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('portfolio:ui-tick', handleExternalTick);
      if (audioCtx && typeof audioCtx.close === 'function') {
        audioCtx.close().catch(() => {});
      }
      audioCtx = null;
    },
  };
}
