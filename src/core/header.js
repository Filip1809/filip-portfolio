export function renderHeader(state) {
  return `
    <header class="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#141518]">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          data-action="scroll-to"
          data-target="top"
          class="text-sm font-extrabold tracking-[-0.04em] uppercase text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-soft)]"
        >
          Filip Damsgaard
        </a>

        <!-- Desktop-navigation -->
        <nav aria-label="Hovednavigation" class="hidden items-center gap-8 md:flex">
          <a
            href="#damsgaard-galloway"
            data-action="scroll-to"
            data-target="damsgaard-galloway"
            class="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Arbejde
          </a>
          <a
            href="#tilgang"
            data-action="scroll-to"
            data-target="tilgang"
            class="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Tilgang
          </a>
          <a
            href="#kontakt"
            data-action="scroll-to"
            data-target="kontakt"
            class="btn-secondary px-4 py-2 text-xs uppercase tracking-[0.06em]"
          >
            Kontakt
          </a>
        </nav>

        <!-- Mobil-menuknap -->
        <button
          type="button"
          data-action="toggle-mobile-menu"
          aria-expanded="${state.mobileMenuOpen}"
          aria-controls="mobile-nav"
          class="border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.06em] text-[var(--ink-primary)] md:hidden"
        >
          ${state.mobileMenuOpen ? 'Luk' : 'Menu'}
        </button>
      </div>

      ${
        state.mobileMenuOpen
          ? `
        <nav
          id="mobile-nav"
          aria-label="Mobilnavigation"
          class="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-5 md:hidden"
        >
          <div class="flex flex-col gap-4">
            <a
              href="#damsgaard-galloway"
              data-action="scroll-to"
              data-target="damsgaard-galloway"
              class="text-lg font-extrabold tracking-[-0.03em] uppercase text-[var(--ink-primary)]"
            >
              Arbejde
            </a>
            <a
              href="#tilgang"
              data-action="scroll-to"
              data-target="tilgang"
              class="text-lg font-extrabold tracking-[-0.03em] uppercase text-[var(--ink-primary)]"
            >
              Tilgang
            </a>
            <a
              href="#kontakt"
              data-action="scroll-to"
              data-target="kontakt"
              class="text-lg font-extrabold tracking-[-0.03em] uppercase text-[var(--accent-soft)]"
            >
              Kontakt
            </a>
          </div>
        </nav>
      `
          : ''
      }
    </header>
  `;
}
