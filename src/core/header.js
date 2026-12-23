import { SITE_PROFILE } from './site.js';
import { escapeHtml } from './utils.js';

const MOBILE_NAV_ITEMS = [
  { num: '01', label: 'Arbejde', target: 'arbejde' },
  { num: '02', label: 'Ydelser', target: 'ydelser' },
  { num: '03', label: 'Arbejdsgang', target: 'tilgang' },
  { num: '04', label: 'Om mig', target: 'om-mig' },
  { num: '05', label: 'Kontakt', target: 'kontakt' },
];

export function renderHeader(state) {
  const mobileMenuLinks = MOBILE_NAV_ITEMS.map(
    (item) => `
      <li>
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
    <header class="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#141518]">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-4">
        <a
          href="#top"
          data-action="scroll-to"
          data-target="top"
          class="justify-self-start text-sm font-extrabold tracking-[-0.03em] uppercase text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-soft)]"
        >
          ${escapeHtml(SITE_PROFILE.shortName)}
        </a>

        <!-- Centreret desktop-navigation -->
        <nav aria-label="Hovednavigation" class="hidden items-center justify-center gap-7 md:flex">
          <a
            href="#arbejde"
            data-action="scroll-to"
            data-target="arbejde"
            class="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Arbejde
          </a>
          <a
            href="#ydelser"
            data-action="scroll-to"
            data-target="ydelser"
            class="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Ydelser
          </a>
          <a
            href="#tilgang"
            data-action="scroll-to"
            data-target="tilgang"
            class="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Arbejdsgang
          </a>
          <a
            href="#om-mig"
            data-action="scroll-to"
            data-target="om-mig"
            class="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Om mig
          </a>
        </nav>

        <!-- Kompakt solid hvid CTA-knap til højre på desktop -->
        <div class="hidden items-center justify-end md:flex">
          <a
            href="#kontakt"
            data-action="scroll-to"
            data-target="kontakt"
            class="btn-primary px-4 py-2 text-xs"
          >
            Kontakt
          </a>
        </div>

        <!-- Mobil-menuknap -->
        <button
          type="button"
          data-action="toggle-mobile-menu"
          aria-expanded="${state.mobileMenuOpen}"
          aria-controls="mobile-overlay"
          class="ui-control-radius border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-soft)] md:hidden"
        >
          Menu
        </button>
      </div>
    </header>

    ${
      state.mobileMenuOpen
        ? `
      <div
        id="mobile-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Mobilnavigation"
        class="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-overlay)] px-5 py-4 md:hidden"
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

        <!-- Bund med sociale medier og kontakt -->
        <div class="border-t border-[var(--border-subtle)] pt-5 pb-2">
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
    `
        : ''
    }
  `;
}
