import { SITE_PROFILE } from './site.js';
import { escapeHtml, renderRollLabel } from './utils.js';

const MOBILE_NAV_ITEMS = [
  { num: '01', label: 'Arbejde', target: 'arbejde' },
  { num: '02', label: 'Ydelser', target: 'ydelser' },
  { num: '03', label: 'Arbejdsgang', target: 'tilgang' },
  { num: '04', label: 'Om mig', target: 'om-mig' },
  { num: '05', label: 'Kontakt', target: 'kontakt' },
];

export function renderHeader(state) {
  const mobileMenuLinks = MOBILE_NAV_ITEMS.map(
    (item, index) => `
      <li class="mobile-menu-item" style="--menu-index: ${index}">
        <a
          href="#${item.target}"
          data-action="scroll-to"
          data-target="${item.target}"
          class="group flex items-baseline gap-4 border-b border-[var(--border-subtle)] py-4 transition-colors hover:border-[var(--accent)]"
        >
          <span class="text-xs font-bold tracking-[0.12em] text-[var(--accent-soft)]">${item.num}</span>
          <span class="display-agency text-2xl text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
            ${escapeHtml(item.label)}
          </span>
        </a>
      </li>
    `
  ).join('');

  const mobileSocialLinks = SITE_PROFILE.socials
    .map(
      (social) => `
      <a
        href="${escapeHtml(social.url)}"
        target="_blank"
        rel="noreferrer"
        class="text-sm font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-soft)]"
      >
        ${escapeHtml(social.label)} &nearr;
      </a>
    `
    )
    .join('');

  return `
    <header
      data-site-header
      data-scrolled="false"
      class="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#141518] md:fixed md:inset-x-0 md:top-4 md:pointer-events-none md:border-b-0 md:bg-transparent md:px-6"
    >
      <!-- Mobil topbar (< md) -->
      <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8 md:hidden">
        <a
          href="#top"
          data-action="scroll-to"
          data-target="top"
          class="text-sm font-extrabold tracking-[-0.03em] uppercase text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-soft)]"
        >
          ${escapeHtml(SITE_PROFILE.shortName)}
        </a>

        <button
          type="button"
          data-action="toggle-mobile-menu"
          aria-expanded="${state.mobileMenuOpen}"
          aria-controls="mobile-overlay"
          class="ui-control-radius border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-soft)]"
        >
          Menu
        </button>
      </div>

      <!-- Åben desktop-topbar ved load -> kompakt w-fit mørk dock ved scroll (md+) -->
      <div class="floating-nav-pill pointer-events-auto mx-auto hidden w-fit items-center gap-5 rounded-full px-5 py-2 md:flex lg:gap-7 lg:px-6 lg:py-2.5">
        <nav aria-label="Venstre navigation" class="flex items-center gap-1.5 lg:gap-2">
          <a
            href="#arbejde"
            data-action="scroll-to"
            data-target="arbejde"
            class="inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2.5 text-[15px] font-medium text-[var(--ink-secondary)] transition-colors hover:bg-white/[0.06] hover:text-[var(--ink-primary)]"
          >
            Arbejde
          </a>
          <a
            href="#ydelser"
            data-action="scroll-to"
            data-target="ydelser"
            class="inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2.5 text-[15px] font-medium text-[var(--ink-secondary)] transition-colors hover:bg-white/[0.06] hover:text-[var(--ink-primary)]"
          >
            Ydelser
          </a>
        </nav>

        <a
          href="#top"
          data-action="scroll-to"
          data-target="top"
          aria-label="Filip Damsgaard, til toppen"
          class="nav-avatar-trigger relative flex shrink-0 items-center justify-center rounded-full"
        >
          <span class="nav-avatar-ring block h-12 w-12 overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)]">
            <img
              src="${escapeHtml(SITE_PROFILE.portrait)}"
              alt="${escapeHtml(SITE_PROFILE.shortName)}"
              loading="eager"
              decoding="async"
              class="h-full w-full object-cover object-top"
            />
          </span>
        </a>

        <div class="flex items-center gap-2 lg:gap-3">
          <a
            href="#om-mig"
            data-action="scroll-to"
            data-target="om-mig"
            class="inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2.5 text-[15px] font-medium text-[var(--ink-secondary)] transition-colors hover:bg-white/[0.06] hover:text-[var(--ink-primary)]"
          >
            Om mig
          </a>
          <a
            href="#kontakt"
            data-action="scroll-to"
            data-target="kontakt"
            class="btn-primary btn-pill min-h-[44px] px-6 py-2.5 text-[13px]"
          >
            ${renderRollLabel('Kontakt')}
          </a>
        </div>
      </div>
    </header>

    <!-- Diskret flydende studio-pill nederst til højre (kun desktop md+) -->
    <aside
      class="studio-utility-pill hidden md:flex"
      aria-label="Hurtigmenu og kliklyde"
      data-studio-pill
    >
      <button
        type="button"
        data-action="open-command-palette"
        data-studio-cmd-btn
        aria-label="Åbn hurtigmenu"
        class="studio-pill-btn studio-pill-cmd"
      >
        <span data-studio-kbd class="studio-pill-kbd">Ctrl K</span>
      </button>
      <span class="studio-pill-divider" aria-hidden="true" data-studio-divider></span>
      <button
        type="button"
        data-action="toggle-ui-sound"
        aria-pressed="false"
        aria-label="Slå diskrete kliklyde til"
        data-sound-on="false"
        class="studio-pill-btn studio-pill-sound"
      >
        <svg data-sound-icon="off" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M22 9l-6 6M16 9l6 6" />
        </svg>
        <svg data-sound-icon="on" class="hidden" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      </button>
    </aside>

    <div
      id="mobile-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Mobilnavigation"
      data-open="${state.mobileMenuOpen}"
      aria-hidden="${!state.mobileMenuOpen}"
      ${state.mobileMenuOpen ? '' : 'inert'}
      class="mobile-overlay fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-overlay)] px-5 py-4 md:hidden"
    >
      <!-- Topbjælke i overlay -->
      <div class="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
        <span class="text-sm font-extrabold tracking-[-0.03em] uppercase text-[var(--ink-primary)]">
          ${escapeHtml(SITE_PROFILE.shortName)}
        </span>
        <button
          type="button"
          data-action="close-mobile-menu"
          class="ui-control-radius border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-soft)]"
        >
          Luk
        </button>
      </div>

      <!-- Nummererede all-caps menupunkter -->
      <nav aria-label="Fuldskærmsnavigation" class="my-auto py-5">
        <ul class="border-t border-[var(--border-subtle)]">
          ${mobileMenuLinks}
        </ul>
      </nav>

      <!-- Bund med lydkontrol, sociale medier og kontakt -->
      <div class="mobile-menu-item border-t border-[var(--border-subtle)] pt-5 pb-2" style="--menu-index: ${MOBILE_NAV_ITEMS.length}">
        <button
          type="button"
          data-action="toggle-ui-sound"
          aria-pressed="false"
          aria-label="Slå diskrete kliklyde til"
          data-sound-on="false"
          class="mobile-sound-row mb-5 flex w-full items-center justify-between rounded-[10px] border border-[var(--border-subtle)] bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-[var(--accent)]"
        >
          <span class="flex items-center gap-3 text-sm font-semibold text-[var(--ink-primary)]">
            <span class="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--ink-secondary)]">
              <svg data-sound-icon="off" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M22 9l-6 6M16 9l6 6" />
              </svg>
              <svg data-sound-icon="on" class="hidden" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            </span>
            <span>Kliklyde</span>
          </span>
          <span data-sound-status class="sound-status-pill" data-active="false">Fra</span>
        </button>

        <div class="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          Find mig her
        </div>
        <div class="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          ${mobileSocialLinks}
        </div>
        <div class="mt-4 flex items-center justify-between text-xs text-[var(--ink-muted)]">
          <span>${escapeHtml(SITE_PROFILE.name)}</span>
          <span>${escapeHtml(SITE_PROFILE.base)}</span>
        </div>
      </div>
    </div>
  `;
}
