import { escapeHtml } from './utils.js';

function renderNavContent(state, projects) {
  const isOverview = state.view === 'overview';
  const isContact = state.view === 'contact';

  const projectItems = projects
    .map((project) => {
      const isActive = state.view === 'project' && state.selectedProjectId === project.id;
      return `
        <li>
          <button
            type="button"
            data-action="select-project"
            data-project-id="${escapeHtml(project.id)}"
            data-active="${isActive}"
            ${isActive ? 'aria-current="page"' : ''}
            class="ws-nav-item flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm"
          >
            <span class="flex min-w-0 items-center gap-2.5">
              <span class="font-tech text-[11px] text-[var(--ink-muted)]">${escapeHtml(project.code)}</span>
              <span class="truncate font-medium">${escapeHtml(project.title)}</span>
            </span>
            <span class="font-tech shrink-0 border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 text-[10px] tracking-wider text-[var(--ink-muted)]">
              ${escapeHtml(project.shortTag)}
            </span>
          </button>
        </li>
      `;
    })
    .join('');

  return `
    <div class="flex h-full flex-col">
      <!-- Identitet -->
      <div class="relative border-b border-[var(--border-subtle)] px-5 py-5">
        <div
          class="pointer-events-none absolute inset-x-0 top-0 h-px"
          style="background: var(--accent-edge-top);"
        ></div>
        <button
          type="button"
          data-action="navigate"
          data-view="overview"
          class="group block w-full text-left"
        >
          <div class="flex items-center justify-between">
            <span class="font-tech text-[11px] tracking-[0.14em] uppercase text-[var(--accent-bright)]">
              Værksted // v1
            </span>
            <span class="h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true"></span>
          </div>
          <div class="mt-2 text-[15px] font-semibold tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-white">
            Filip D. Johannesen
          </div>
          <p class="mt-0.5 text-xs text-[var(--ink-muted)]">
            Hjemmesider og digitale værktøjer
          </p>
        </button>
      </div>

      <!-- Navigation -->
      <nav aria-label="Hovednavigation" class="flex-1 overflow-y-auto px-3 py-4">
        <div class="mb-5">
          <div class="font-tech mb-2 px-3 text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            Arbejdsflade
          </div>
          <ul class="space-y-1">
            <li>
              <button
                type="button"
                data-action="navigate"
                data-view="overview"
                data-active="${isOverview}"
                ${isOverview ? 'aria-current="page"' : ''}
                class="ws-nav-item flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium"
              >
                <span>Overblik</span>
                <span class="font-tech text-[11px] text-[var(--ink-muted)]">
                  ${String(projects.length).padStart(2, '0')}
                </span>
              </button>
            </li>
            <li>
              <button
                type="button"
                data-action="navigate"
                data-view="contact"
                data-active="${isContact}"
                ${isContact ? 'aria-current="page"' : ''}
                class="ws-nav-item flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium"
              >
                <span>Kontakt</span>
                <span class="font-tech text-[10px] uppercase text-[var(--ink-muted)]">Info</span>
              </button>
            </li>
          </ul>
        </div>

        <div>
          <div class="font-tech mb-2 flex items-center justify-between px-3 text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
            <span>Projekter</span>
            <span>JSON</span>
          </div>
          <ul class="space-y-1">
            ${projectItems}
          </ul>
        </div>
      </nav>

      <!-- Systemstatus i bunden -->
      <div class="border-t border-[var(--border-subtle)] bg-[var(--bg-inset)] px-5 py-3.5">
        <div class="font-tech flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
          <span class="flex items-center gap-2">
            <span class="inline-block h-1.5 w-1.5 bg-[var(--accent-bright)]" aria-hidden="true"></span>
            KERNE AKTIV
          </span>
          <span>DK</span>
        </div>
      </div>
    </div>
  `;
}

export function renderSidebar(state, projects) {
  const navMarkup = renderNavContent(state, projects);
  const activeProject = projects.find((item) => item.id === state.selectedProjectId);
  const mobileLabel =
    state.view === 'project' && activeProject
      ? activeProject.title
      : state.view === 'contact'
        ? 'Kontakt'
        : 'Overblik';

  return `
    <!-- Fast venstre sidemenu til desktop -->
    <aside
      aria-label="Sidemenu"
      class="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-72 lg:flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-rail)]"
    >
      ${navMarkup}
    </aside>

    <!-- Kompakt topbjælke til mobil -->
    <header class="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-rail)] px-4 py-3 lg:hidden">
      <button
        type="button"
        data-action="navigate"
        data-view="overview"
        class="flex min-w-0 items-center gap-2.5 text-left"
      >
        <span class="h-2 w-2 shrink-0 bg-[var(--accent)]" aria-hidden="true"></span>
        <span class="truncate text-sm font-semibold text-[var(--ink-primary)]">Filip D. Johannesen</span>
        <span class="font-tech hidden text-[11px] text-[var(--ink-muted)] sm:inline">/ ${escapeHtml(mobileLabel)}</span>
      </button>

      <button
        type="button"
        data-action="toggle-mobile-menu"
        aria-expanded="${state.mobileMenuOpen}"
        aria-controls="mobile-drawer"
        class="font-tech border border-[var(--border-default)] bg-[var(--bg-panel)] px-3 py-1.5 text-xs tracking-wider uppercase text-[var(--ink-primary)]"
      >
        ${state.mobileMenuOpen ? 'Luk' : 'Menu'}
      </button>
    </header>

    <!-- Mobil skuffemenu -->
    ${
      state.mobileMenuOpen
        ? `
      <div class="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
        <button
          type="button"
          data-action="close-mobile-menu"
          aria-label="Luk menu"
          class="fixed inset-0 bg-black/70"
        ></button>
        <aside
          id="mobile-drawer"
          class="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r border-[var(--border-default)] bg-[var(--bg-rail)]"
        >
          ${navMarkup}
        </aside>
      </div>
    `
        : ''
    }
  `;
}
