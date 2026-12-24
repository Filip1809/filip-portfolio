import { EXPERIMENTS } from '../config/experiments.js';
import { CONTACT_CONFIG } from '../core/site.js';
import { escapeHtml } from '../core/utils.js';

function isMacPlatform() {
  if (typeof navigator === 'undefined') return false;
  const platform = navigator.userAgentData?.platform || navigator.platform || '';
  return /mac/i.test(platform);
}

function playUiTick(pitch = 560, volume = 0.024) {
  window.dispatchEvent(
    new CustomEvent('portfolio:ui-tick', { detail: { pitch, volume } })
  );
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.appendChild(helper);
  helper.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(helper);
  return ok;
}

function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  if (window.__portfolioLenis && typeof window.__portfolioLenis.scrollTo === 'function') {
    window.__portfolioLenis.scrollTo(target, { offset: 0 });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openCaseModal(projectId) {
  const trigger = document.querySelector(
    `[data-action="open-process"][data-project-id="${projectId}"]`
  );
  if (trigger) {
    trigger.click();
  }
}

function toggleSoundAndSync() {
  const soundBtn = document.querySelector('[data-action="toggle-ui-sound"]');
  if (soundBtn) {
    soundBtn.click();
    return soundBtn.getAttribute('aria-pressed') === 'true';
  }
  return false;
}

function getSoundEnabled() {
  const soundBtn = document.querySelector('[data-action="toggle-ui-sound"]');
  return soundBtn?.getAttribute('aria-pressed') === 'true';
}

const ICONS = {
  nav: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>',
  case: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/></svg>',
  copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  sound: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
};

function buildCommands() {
  const soundOn = getSoundEnabled();

  return [
    // Navigation
    {
      id: 'nav-ydelser',
      group: 'Navigation',
      label: 'Ydelser',
      hint: 'Hvad jeg bygger',
      keywords: 'ydelser services pris',
      icon: ICONS.nav,
      run: () => scrollToSection('ydelser'),
    },
    {
      id: 'nav-arbejde',
      group: 'Navigation',
      label: 'Arbejde',
      hint: 'Udvalgte projekter',
      keywords: 'arbejde projekter cases',
      icon: ICONS.nav,
      run: () => scrollToSection('arbejde'),
    },
    {
      id: 'nav-tilgang',
      group: 'Navigation',
      label: 'Tilgang',
      hint: 'Arbejdsgang i 4 trin',
      keywords: 'tilgang proces arbejdsgang',
      icon: ICONS.nav,
      run: () => scrollToSection('tilgang'),
    },
    {
      id: 'nav-om-mig',
      group: 'Navigation',
      label: 'Om mig',
      hint: 'Baggrund og erfaring',
      keywords: 'om mig filip baggrund',
      icon: ICONS.nav,
      run: () => scrollToSection('om-mig'),
    },
    {
      id: 'nav-faq',
      group: 'Navigation',
      label: 'Spørgsmål',
      hint: 'Ofte stillede spørgsmål',
      keywords: 'faq spørgsmål svar pris',
      icon: ICONS.nav,
      run: () => scrollToSection('faq'),
    },
    {
      id: 'nav-kontakt',
      group: 'Navigation',
      label: 'Kontakt',
      hint: 'Skriv eller kopiér e-mail',
      keywords: 'kontakt mail skriv besked',
      icon: ICONS.nav,
      run: () => scrollToSection('kontakt'),
    },

    // Cases
    {
      id: 'case-damsgaard',
      group: 'Cases',
      label: 'Damsgaard Galloway (processen)',
      hint: 'Åbn case-gennemgang',
      keywords: 'damsgaard galloway case proces cms firebase',
      icon: ICONS.case,
      run: () => openCaseModal('damsgaard-galloway'),
    },
    {
      id: 'case-skovbryn',
      group: 'Cases',
      label: 'Skovbryn Gårdbutik (processen)',
      hint: 'Åbn case-gennemgang',
      keywords: 'skovbryn gårdbutik demo case proces admin',
      icon: ICONS.case,
      run: () => openCaseModal('skovbryn-gaardbutik'),
    },

    // Handlinger
    {
      id: 'act-copy-email',
      group: 'Handlinger',
      label: 'Kopiér e-mail',
      hint: CONTACT_CONFIG.email,
      keywords: 'kopiér email e-mail mail kontakt adresse',
      icon: ICONS.copy,
      keepOpenBriefly: true,
      run: async ({ showFeedback }) => {
        const ok = await copyText(CONTACT_CONFIG.email);
        showFeedback(ok ? `E-mail kopieret: ${CONTACT_CONFIG.email}` : CONTACT_CONFIG.email);
      },
    },
    {
      id: 'act-toggle-sound',
      group: 'Handlinger',
      label: soundOn ? 'Slå kliklyde fra' : 'Slå kliklyde til',
      hint: soundOn ? 'Aktiv nu' : 'Slået fra',
      keywords: 'lyd kliklyde lydløs audio sound',
      icon: ICONS.sound,
      run: () => {
        toggleSoundAndSync();
      },
    },
  ];
}

/**
 * Keyboard-first Ctrl+K / ⌘K Command Palette.
 * Pure Vanilla JS + CSS, synchronized cleanly with Lenis and `uiSound`.
 */
export function initCommandPalette() {
  if (typeof window === 'undefined' || !EXPERIMENTS.commandPalette) return null;

  const isMac = isMacPlatform();
  const shortcutLabel = isMac ? '⌘K' : 'Ctrl K';

  // Mount understated shortcut pill in the floating top bar next to the sound button
  const triggerSlot = document.querySelector('[data-module-slot="command-palette-trigger"]');
  let triggerBtn = null;

  if (triggerSlot && !triggerSlot.querySelector('[data-action="open-command-palette"]')) {
    triggerBtn = document.createElement('button');
    triggerBtn.type = 'button';
    triggerBtn.dataset.action = 'open-command-palette';
    triggerBtn.setAttribute('aria-label', 'Åbn hurtigmenu');
    triggerBtn.setAttribute('aria-keyshortcuts', isMac ? 'Meta+K' : 'Control+K');
    triggerBtn.className = 'cmd-palette-trigger';
    triggerBtn.innerHTML = `<span class="cmd-palette-kbd">${escapeHtml(shortcutLabel)}</span>`;
    triggerSlot.appendChild(triggerBtn);
  }

  let isOpen = false;
  let activeIndex = 0;
  let filteredCommands = [];
  let overlay = null;
  let input = null;
  let listEl = null;
  let feedbackEl = null;
  let feedbackTimer = null;
  let closeTimer = null;
  let savedOverflow = '';
  let previousFocus = null;

  function ensureModal() {
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.className = 'cmd-palette-backdrop';
    overlay.dataset.commandPalette = 'true';
    overlay.dataset.open = 'false';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Hurtigmenu');

    overlay.innerHTML = `
      <div class="cmd-palette-panel" role="document">
        <div class="cmd-palette-header">
          <svg class="cmd-palette-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="text"
            class="cmd-palette-input"
            placeholder="Hop til sektion, case eller handling..."
            aria-label="Søg i hurtigmenu"
            autocomplete="off"
            spellcheck="false"
          />
          <button type="button" class="cmd-palette-esc" data-cmd-close aria-label="Luk hurtigmenu">
            Esc
          </button>
        </div>

        <div class="cmd-palette-feedback hidden" role="status" aria-live="polite"></div>

        <div class="cmd-palette-list" data-lenis-prevent role="listbox" aria-label="Kommandoer"></div>

        <div class="cmd-palette-footer">
          <div class="cmd-palette-hints">
            <span><kbd>&uarr;</kbd><kbd>&darr;</kbd> Naviger</span>
            <span><kbd>&crarr;</kbd> Vælg</span>
            <span><kbd>Esc</kbd> Luk</span>
          </div>
          <span class="cmd-palette-shortcut-note">${escapeHtml(shortcutLabel)}</span>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    input = overlay.querySelector('.cmd-palette-input');
    listEl = overlay.querySelector('.cmd-palette-list');
    feedbackEl = overlay.querySelector('.cmd-palette-feedback');

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay || event.target.closest('[data-cmd-close]')) {
        close();
        return;
      }
      const itemBtn = event.target.closest('[data-cmd-index]');
      if (itemBtn) {
        const idx = Number(itemBtn.dataset.cmdIndex);
        if (!Number.isNaN(idx)) {
          executeCommand(idx);
        }
      }
    });

    input.addEventListener('input', () => {
      activeIndex = 0;
      renderList(input.value);
    });

    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (!filteredCommands.length) return;
        activeIndex = (activeIndex + 1) % filteredCommands.length;
        syncActiveItem();
        playUiTick(520, 0.018);
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (!filteredCommands.length) return;
        activeIndex = (activeIndex - 1 + filteredCommands.length) % filteredCommands.length;
        syncActiveItem();
        playUiTick(520, 0.018);
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        if (filteredCommands.length > 0) {
          executeCommand(activeIndex);
        }
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    });

    return overlay;
  }

  function showFeedback(message) {
    if (!feedbackEl) return;
    if (feedbackTimer) window.clearTimeout(feedbackTimer);
    feedbackEl.textContent = message;
    feedbackEl.classList.remove('hidden');
  }

  function hideFeedback() {
    if (!feedbackEl) return;
    if (feedbackTimer) window.clearTimeout(feedbackTimer);
    feedbackEl.classList.add('hidden');
    feedbackEl.textContent = '';
  }

  function renderList(query = '') {
    if (!listEl) return;

    const q = query.trim().toLowerCase();
    const all = buildCommands();
    filteredCommands = q
      ? all.filter((cmd) => {
          const hay = `${cmd.label} ${cmd.hint} ${cmd.group} ${cmd.keywords}`.toLowerCase();
          return hay.includes(q);
        })
      : all;

    if (!filteredCommands.length) {
      listEl.innerHTML = `
        <div class="cmd-palette-empty">
          Ingen resultater for "${escapeHtml(query.trim())}"
        </div>
      `;
      return;
    }

    if (activeIndex >= filteredCommands.length) {
      activeIndex = 0;
    }

    const groups = new Map();
    filteredCommands.forEach((cmd, idx) => {
      if (!groups.has(cmd.group)) groups.set(cmd.group, []);
      groups.get(cmd.group).push({ cmd, idx });
    });

    const parts = [];
    groups.forEach((items, groupName) => {
      parts.push(`<div class="cmd-palette-group-label">${escapeHtml(groupName)}</div>`);
      items.forEach(({ cmd, idx }) => {
        const isActive = idx === activeIndex;
        parts.push(`
          <button
            type="button"
            role="option"
            aria-selected="${isActive}"
            data-cmd-index="${idx}"
            data-active="${isActive}"
            class="cmd-palette-item"
          >
            <span class="cmd-palette-item-icon">${cmd.icon}</span>
            <span class="cmd-palette-item-text">
              <span class="cmd-palette-item-label">${escapeHtml(cmd.label)}</span>
              <span class="cmd-palette-item-hint">${escapeHtml(cmd.hint)}</span>
            </span>
            <span class="cmd-palette-item-enter" aria-hidden="true">&crarr;</span>
          </button>
        `);
      });
    });

    listEl.innerHTML = parts.join('');
  }

  function syncActiveItem() {
    if (!listEl) return;
    const buttons = listEl.querySelectorAll('[data-cmd-index]');
    buttons.forEach((btn) => {
      const idx = Number(btn.dataset.cmdIndex);
      const isActive = idx === activeIndex;
      btn.dataset.active = String(isActive);
      btn.setAttribute('aria-selected', String(isActive));
      if (isActive) {
        btn.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function lockScroll() {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.__portfolioLenis && typeof window.__portfolioLenis.stop === 'function') {
      window.__portfolioLenis.stop();
    }
  }

  function unlockScroll() {
    document.body.style.overflow = savedOverflow;
    if (window.__portfolioLenis && typeof window.__portfolioLenis.start === 'function') {
      window.__portfolioLenis.start();
    }
  }

  function open() {
    if (isOpen) return;
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    previousFocus = document.activeElement;
    ensureModal();
    hideFeedback();
    activeIndex = 0;
    input.value = '';
    renderList('');

    isOpen = true;
    lockScroll();
    overlay.style.display = 'flex';
    // Force reflow so CSS transition plays cleanly
    void overlay.offsetWidth;
    overlay.dataset.open = 'true';
    playUiTick(660, 0.025);

    window.requestAnimationFrame(() => {
      input?.focus();
    });
  }

  function close({ restoreFocus = true } = {}) {
    if (!isOpen || !overlay) return;
    isOpen = false;
    overlay.dataset.open = 'false';
    unlockScroll();

    closeTimer = window.setTimeout(() => {
      if (!isOpen && overlay) {
        overlay.style.display = 'none';
      }
    }, 200);

    if (restoreFocus && previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus();
    }
  }

  async function executeCommand(idx) {
    const cmd = filteredCommands[idx];
    if (!cmd) return;

    playUiTick(700, 0.028);

    if (cmd.keepOpenBriefly) {
      await cmd.run({ showFeedback });
      if (feedbackTimer) window.clearTimeout(feedbackTimer);
      feedbackTimer = window.setTimeout(() => {
        close();
      }, 950);
      return;
    }

    close({ restoreFocus: false });
    // Wait one tick so Lenis is started again before smooth-scroll jumps
    window.requestAnimationFrame(() => {
      cmd.run({ showFeedback });
    });
  }

  function handleGlobalKeydown(event) {
    const isShortcut =
      (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';

    if (isShortcut) {
      const target = event.target;
      const isFormField =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      // Ignore Ctrl/Cmd+K inside inputs/textareas UNLESS it's our own palette input
      if (isFormField && target !== input) return;

      event.preventDefault();
      if (isOpen) {
        close();
      } else {
        open();
      }
      return;
    }

    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      close();
    }
  }

  function handleTriggerClick() {
    open();
  }

  document.addEventListener('keydown', handleGlobalKeydown);
  triggerBtn?.addEventListener('click', handleTriggerClick);

  return {
    open,
    close,
    destroy() {
      document.removeEventListener('keydown', handleGlobalKeydown);
      triggerBtn?.removeEventListener('click', handleTriggerClick);
      if (feedbackTimer) window.clearTimeout(feedbackTimer);
      if (closeTimer) window.clearTimeout(closeTimer);
      if (isOpen) {
        unlockScroll();
      }
      overlay?.remove();
      triggerBtn?.remove();
      overlay = null;
      triggerBtn = null;
    },
  };
}
