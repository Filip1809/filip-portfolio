import { SITE_PROFILE } from './site.js';
import { escapeHtml } from './utils.js';

const NAV_ITEMS = [
  { label: 'Projekter', target: 'arbejde' },
  { label: 'Ydelser', target: 'ydelser' },
  { label: 'Arbejdsgang', target: 'tilgang' },
  { label: 'Om mig', target: 'om-mig' },
];

export function renderHeader(state) {
  const desktopNavLinks = NAV_ITEMS.map(
    (item) => `
      <a
        href="#${item.target}"
        data-action="scroll-to"
        data-target="${item.target}"
        class="inline-flex min-h-[40px] items-center px-2.5 py-2 text-[14px] font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
      >
        ${escapeHtml(item.label)}
      </a>
    `
  ).join('');

  const mobileMenuLinks = [...NAV_ITEMS, { label: 'Kontakt', target: 'kontakt' }]
    .map(
      (item, index) => `
      <li class="mobile-menu-item" style="--menu-index: ${index}">
        <a
          href="#${item.target}"
          data-action="scroll-to"
          data-target="${item.target}"
          class="group flex items-baseline gap-4 border-b border-[var(--border-subtle)] py-4 transition-colors hover:border-[var(--accent)]"
        >
          <span class="text-xs font-semibold tabular-nums text-[var(--accent)]">${String(index + 1).padStart(2, '0')}</span>
          <span class="text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
            ${escapeHtml(item.label)}
          </span>
        </a>
      </li>
    `
    )
    .join('');

  const mobileSocialLinks = SITE_PROFILE.socials
    .map(
      (social) => `
      <a
        href="${escapeHtml(social.url)}"
        target="_blank"
        rel="noreferrer"
        class="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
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
      class="site-header sticky inset-x-0 top-0 z-40 w-full border-b border-[var(--border-subtle)]"
    >
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          data-action="scroll-to"
          data-target="top"
          class="text-[15px] font-bold tracking-[-0.02em] text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
        >
          ${escapeHtml(SITE_PROFILE.shortName)}
        </a>

        <!-- Desktop navigation -->
        <div class="hidden items-center gap-4 md:flex lg:gap-5">
          <nav aria-label="Primær navigation" class="flex items-center gap-2 lg:gap-3">
            ${desktopNavLinks}
          </nav>
          <a
            href="#kontakt"
            data-action="scroll-to"
            data-target="kontakt"
            class="btn-primary min-h-[38px] px-4 py-2 text-[13px]"
          >
            Kontakt
          </a>
        </div>

        <!-- Mobil menu-knap -->
        <button
          type="button"
          data-action="toggle-mobile-menu"
          aria-expanded="${state.mobileMenuOpen}"
          aria-controls="mobile-overlay"
          class="ui-control-radius inline-flex min-h-[44px] items-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:hidden"
        >
          Menu
        </button>
      </div>
    </header>

    <div
      id="mobile-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Mobilnavigation"
      data-open="${state.mobileMenuOpen}"
      aria-hidden="${!state.mobileMenuOpen}"
      ${state.mobileMenuOpen ? '' : 'inert'}
      class="mobile-overlay fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-base)] px-5 py-4 md:hidden"
    >
      <!-- Topbjælke i overlay -->
      <div class="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
        <span class="text-[15px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
          ${escapeHtml(SITE_PROFILE.shortName)}
        </span>
        <button
          type="button"
          data-action="close-mobile-menu"
          class="ui-control-radius inline-flex min-h-[44px] items-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Luk
        </button>
      </div>

      <!-- Menupunkter -->
      <nav aria-label="Fuldskærmsnavigation" class="my-auto py-6">
        <ul class="border-t border-[var(--border-subtle)]">
          ${mobileMenuLinks}
        </ul>
      </nav>

      <!-- Bund med sociale medier og info -->
      <div class="mobile-menu-item border-t border-[var(--border-subtle)] pt-5 pb-2" style="--menu-index: ${NAV_ITEMS.length + 1}">
        <div class="text-xs font-semibold text-[var(--ink-muted)]">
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
