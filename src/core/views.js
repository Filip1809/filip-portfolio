import { escapeHtml } from './utils.js';

const FILTER_OPTIONS = [
  { id: 'alle', label: 'Alle' },
  { id: 'hjemmeside', label: 'Hjemmesider' },
  { id: 'vaerktoej', label: 'Værktøjer' },
];

export function renderTopBar(state, projects) {
  const activeProject = projects.find((item) => item.id === state.selectedProjectId);

  let breadcrumb = 'vaerksted / overblik';
  if (state.view === 'project' && activeProject) {
    breadcrumb = `vaerksted / projekter / ${activeProject.id}`;
  } else if (state.view === 'contact') {
    breadcrumb = 'vaerksted / kontakt';
  }

  return `
    <div class="hidden items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] px-8 py-3 lg:flex">
      <div class="font-tech flex items-center gap-2 text-xs text-[var(--ink-muted)]">
        <span class="text-[var(--accent-bright)]">&gt;</span>
        <span>${escapeHtml(breadcrumb)}</span>
      </div>
      <div class="font-tech flex items-center gap-4 text-[11px] text-[var(--ink-muted)]">
        <span>PROJEKTER: ${String(projects.length).padStart(2, '0')}</span>
        <span class="text-[var(--border-default)]">|</span>
        <span>FILIP DAMSGAARD JOHANNESEN</span>
      </div>
    </div>
  `;
}

export function renderOverview(state, projects) {
  const filteredProjects =
    state.filter === 'alle'
      ? projects
      : projects.filter((project) => project.category === state.filter);

  const filterButtons = FILTER_OPTIONS.map((option) => {
    const isActive = state.filter === option.id;
    const count =
      option.id === 'alle'
        ? projects.length
        : projects.filter((project) => project.category === option.id).length;

    return `
      <button
        type="button"
        data-action="set-filter"
        data-filter="${option.id}"
        data-active="${isActive}"
        class="ws-filter-btn font-tech flex items-center gap-2 px-3 py-1.5 text-xs tracking-wide"
      >
        <span>${escapeHtml(option.label)}</span>
        <span class="text-[11px] text-[var(--ink-muted)]">${count}</span>
      </button>
    `;
  }).join('');

  const cards = filteredProjects
    .map(
      (project) => `
      <article class="ws-card group flex flex-col justify-between">
        <button
          type="button"
          data-action="select-project"
          data-project-id="${escapeHtml(project.id)}"
          class="flex h-full w-full flex-col justify-between p-5 text-left sm:p-6"
        >
          <div>
            <div class="font-tech flex items-center justify-between gap-3 text-[11px]">
              <span class="text-[var(--accent-bright)]">
                ${escapeHtml(project.code)} · ${escapeHtml(project.categoryLabel.toUpperCase())}
              </span>
              <span class="border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 text-[10px] tracking-wider uppercase text-[var(--ink-secondary)]">
                ${escapeHtml(project.status)}
              </span>
            </div>

            <h2 class="mt-3 text-lg font-semibold tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-white">
              ${escapeHtml(project.title)}
            </h2>

            <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              ${escapeHtml(project.summary)}
            </p>
          </div>

          <div class="mt-6 border-t border-[var(--border-subtle)] pt-4">
            <div class="flex flex-wrap gap-1.5">
              ${project.stack
                .map(
                  (tech) => `
                  <span class="font-tech border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]">
                    ${escapeHtml(tech)}
                  </span>
                `
                )
                .join('')}
            </div>

            <div class="font-tech mt-4 flex items-center justify-between text-xs">
              <span class="text-[var(--ink-muted)]">${escapeHtml(project.year)}</span>
              <span class="text-[var(--accent-bright)] transition-transform group-hover:translate-x-0.5">
                Åbn projekt &rarr;
              </span>
            </div>
          </div>
        </button>
      </article>
    `
    )
    .join('');

  return `
    <section class="mx-auto max-w-5xl space-y-8">
      <!-- Introduktionspanel -->
      <div class="ws-panel-lit p-6 sm:p-8">
        <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div class="max-w-2xl">
            <p class="font-tech text-xs tracking-[0.14em] uppercase text-[var(--accent-bright)]">
              Det levende værksted
            </p>
            <h1 class="mt-2.5 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Hjemmesider og praktiske værktøjer bygget fra bunden.
            </h1>
            <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Jeg hedder Filip Damsgaard Johannesen. Her samler jeg mine kundeløsninger, demoer og små digitale værktøjer på én fast arbejdsflade. Klik på et projekt for at se opbygning, funktioner og teknik.
            </p>
          </div>

          <div class="grid shrink-0 grid-cols-2 gap-2.5 sm:w-auto">
            <div class="ws-inset px-4 py-3">
              <div class="font-tech text-[10px] tracking-wider uppercase text-[var(--ink-muted)]">Projekter</div>
              <div class="font-tech mt-1 text-lg font-semibold text-[var(--ink-primary)]">
                ${String(projects.length).padStart(2, '0')}
              </div>
            </div>
            <div class="ws-inset px-4 py-3">
              <div class="font-tech text-[10px] tracking-wider uppercase text-[var(--ink-muted)]">Fokus</div>
              <div class="font-tech mt-1 text-sm font-medium text-[var(--accent-bright)]">Web / Tools</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Filter og projektliste -->
      <div>
        <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div class="font-tech text-xs tracking-[0.12em] uppercase text-[var(--ink-muted)]">
            Udvalgt arbejde (${filteredProjects.length})
          </div>
          <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrér projekter">
            ${filterButtons}
          </div>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          ${cards}
        </div>
      </div>
    </section>
  `;
}

export function renderProjectDetail(project, projects) {
  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const highlightsMarkup = project.highlights
    .map(
      (item, index) => `
      <li class="flex items-start gap-3 border-t border-[var(--border-subtle)] py-3 first:border-t-0 first:pt-0 last:pb-0">
        <span class="font-tech mt-0.5 text-xs text-[var(--accent-bright)]">
          ${String(index + 1).padStart(2, '0')}
        </span>
        <span class="text-sm leading-relaxed text-[var(--ink-secondary)]">${escapeHtml(item)}</span>
      </li>
    `
    )
    .join('');

  const liveLinkMarkup = project.links?.live
    ? `<a href="${escapeHtml(project.links.live)}" target="_blank" rel="noreferrer" class="font-tech inline-flex w-full items-center justify-between border border-[var(--border-active)] bg-[var(--accent)]/15 px-3.5 py-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent)]/25"><span>Åbn live side</span><span>&nearr;</span></a>`
    : `<div class="font-tech flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-2.5 text-xs text-[var(--ink-muted)]"><span>Live link</span><span>Tilføjes senere</span></div>`;

  const repoLinkMarkup = project.links?.repo
    ? `<a href="${escapeHtml(project.links.repo)}" target="_blank" rel="noreferrer" class="font-tech inline-flex w-full items-center justify-between border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-active)]"><span>Se kildekode</span><span>&nearr;</span></a>`
    : `<div class="font-tech flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-2.5 text-xs text-[var(--ink-muted)]"><span>Kildekode</span><span>Privat / afventer</span></div>`;

  return `
    <section class="mx-auto max-w-5xl space-y-6">
      <!-- Tophandling -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          data-action="navigate"
          data-view="overview"
          class="font-tech inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-1.5 text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-default)] hover:text-[var(--ink-primary)]"
        >
          <span>&larr;</span>
          <span>Tilbage til overblik</span>
        </button>

        <div class="font-tech text-xs text-[var(--ink-muted)]">
          PROJEKT ${escapeHtml(project.code)} / ${String(projects.length).padStart(2, '0')}
        </div>
      </div>

      <!-- Projekthoved -->
      <div class="ws-panel-lit p-6 sm:p-8">
        <div class="font-tech flex flex-wrap items-center gap-2.5 text-xs">
          <span class="text-[var(--accent-bright)]">${escapeHtml(project.categoryLabel.toUpperCase())}</span>
          <span class="text-[var(--border-default)]">/</span>
          <span class="text-[var(--ink-muted)]">${escapeHtml(project.year)}</span>
          <span class="text-[var(--border-default)]">/</span>
          <span class="border border-[var(--border-default)] bg-[var(--bg-inset)] px-2 py-0.5 text-[11px] text-[var(--ink-primary)]">
            ${escapeHtml(project.status)}
          </span>
        </div>

        <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          ${escapeHtml(project.title)}
        </h1>

        <p class="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          ${escapeHtml(project.summary)}
        </p>
      </div>

      <!-- Indhold og teknisk inspektor -->
      <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div class="space-y-6">
          <!-- Forberedt visningsramme til skærmbillede -->
          <div class="ws-panel overflow-hidden">
            <div class="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4 py-2.5">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="h-2 w-2 border border-[var(--border-default)]"></span>
                <span class="h-2 w-2 border border-[var(--border-default)]"></span>
                <span class="h-2 w-2 border border-[var(--border-default)]"></span>
              </div>
              <span class="font-tech text-[11px] text-[var(--ink-muted)]">
                ${escapeHtml(project.previewUrl)}
              </span>
              <span class="font-tech text-[10px] uppercase text-[var(--accent-bright)]">
                Preview
              </span>
            </div>
            <div class="flex min-h-48 flex-col justify-between bg-[var(--bg-base)] p-6 sm:min-h-56">
              <div class="font-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Billedramme klar til skærmbillede i public/
              </div>
              <div class="mt-8 border-l-2 border-[var(--accent)] pl-4">
                <div class="text-base font-medium text-[var(--ink-primary)]">${escapeHtml(project.title)}</div>
                <div class="font-tech mt-1 text-xs text-[var(--ink-muted)]">
                  ${escapeHtml(project.stack.join(' · '))}
                </div>
              </div>
            </div>
          </div>

          <!-- Opgave og løsning -->
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="ws-panel p-5">
              <h2 class="font-tech text-xs tracking-[0.12em] uppercase text-[var(--accent-bright)]">
                Opgaven
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                ${escapeHtml(project.challenge)}
              </p>
            </div>

            <div class="ws-panel p-5">
              <h2 class="font-tech text-xs tracking-[0.12em] uppercase text-[var(--accent-bright)]">
                Løsningen
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                ${escapeHtml(project.solution)}
              </p>
            </div>
          </div>

          <!-- Nøglefunktioner -->
          <div class="ws-panel p-5 sm:p-6">
            <h2 class="font-tech text-xs tracking-[0.12em] uppercase text-[var(--accent-bright)]">
              Udvalgte funktioner
            </h2>
            <ul class="mt-4">
              ${highlightsMarkup}
            </ul>
          </div>
        </div>

        <!-- Højre metadata-panel -->
        <aside class="space-y-4">
          <div class="ws-panel p-5">
            <h2 class="font-tech text-xs tracking-[0.12em] uppercase text-[var(--ink-muted)]">
              Metadata
            </h2>
            <dl class="mt-4 space-y-3 text-sm">
              <div class="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
                <dt class="font-tech text-xs text-[var(--ink-muted)]">Rolle</dt>
                <dd class="text-right text-xs text-[var(--ink-primary)]">${escapeHtml(project.role)}</dd>
              </div>
              <div class="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
                <dt class="font-tech text-xs text-[var(--ink-muted)]">Kategori</dt>
                <dd class="text-right text-xs text-[var(--ink-primary)]">${escapeHtml(project.categoryLabel)}</dd>
              </div>
              <div class="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-2.5">
                <dt class="font-tech text-xs text-[var(--ink-muted)]">Status</dt>
                <dd class="text-right text-xs text-[var(--accent-bright)]">${escapeHtml(project.status)}</dd>
              </div>
              <div class="flex items-center justify-between gap-4">
                <dt class="font-tech text-xs text-[var(--ink-muted)]">År</dt>
                <dd class="font-tech text-right text-xs text-[var(--ink-primary)]">${escapeHtml(project.year)}</dd>
              </div>
            </dl>
          </div>

          <div class="ws-panel p-5">
            <h2 class="font-tech text-xs tracking-[0.12em] uppercase text-[var(--ink-muted)]">
              Teknologistak
            </h2>
            <div class="mt-3.5 flex flex-wrap gap-1.5">
              ${project.stack
                .map(
                  (tech) => `
                  <span class="font-tech border border-[var(--border-default)] bg-[var(--bg-inset)] px-2.5 py-1 text-xs text-[var(--ink-primary)]">
                    ${escapeHtml(tech)}
                  </span>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="ws-panel p-5">
            <h2 class="font-tech text-xs tracking-[0.12em] uppercase text-[var(--ink-muted)]">
              Links
            </h2>
            <div class="mt-3.5 space-y-2">
              ${liveLinkMarkup}
              ${repoLinkMarkup}
            </div>
          </div>
        </aside>
      </div>

      <!-- Bundnavigation mellem projekter -->
      <div class="grid gap-3 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2">
        ${
          prevProject
            ? `
            <button
              type="button"
              data-action="select-project"
              data-project-id="${escapeHtml(prevProject.id)}"
              class="ws-card p-4 text-left"
            >
              <div class="font-tech text-[11px] text-[var(--ink-muted)]">&larr; Forrige projekt</div>
              <div class="mt-1 text-sm font-medium text-[var(--ink-primary)]">${escapeHtml(prevProject.title)}</div>
            </button>
          `
            : '<div></div>'
        }
        ${
          nextProject
            ? `
            <button
              type="button"
              data-action="select-project"
              data-project-id="${escapeHtml(nextProject.id)}"
              class="ws-card p-4 text-left sm:text-right"
            >
              <div class="font-tech text-[11px] text-[var(--ink-muted)]">Næste projekt &rarr;</div>
              <div class="mt-1 text-sm font-medium text-[var(--ink-primary)]">${escapeHtml(nextProject.title)}</div>
            </button>
          `
            : '<div></div>'
        }
      </div>
    </section>
  `;
}

export function renderContact() {
  return `
    <section class="mx-auto max-w-4xl space-y-6">
      <div class="ws-panel-lit p-6 sm:p-8">
        <p class="font-tech text-xs tracking-[0.14em] uppercase text-[var(--accent-bright)]">
          Kontakt
        </p>
        <h1 class="mt-2.5 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          Har du brug for en skarp hjemmeside eller et praktisk værktøj?
        </h1>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          Jeg bygger hurtige, overskuelige hjemmesider til mindre virksomheder samt specialbyggede webværktøjer, der løser konkrete opgaver uden unødig kompleksitet.
        </p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div class="ws-panel p-5">
          <div class="font-tech text-xs tracking-[0.12em] uppercase text-[var(--ink-muted)]">
            Hvad jeg hjælper med
          </div>
          <ul class="mt-3.5 space-y-2.5 text-sm text-[var(--ink-secondary)]">
            <li class="flex items-start gap-2.5">
              <span class="font-tech text-xs text-[var(--accent-bright)]">01</span>
              <span>Firmahjemmesider med eget enkelt CMS i Firebase</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="font-tech text-xs text-[var(--accent-bright)]">02</span>
              <span>Hurtige frontends i ren JavaScript og Tailwind CSS</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="font-tech text-xs text-[var(--accent-bright)]">03</span>
              <span>Små digitale værktøjer, beregnere og administrationspaneler</span>
            </li>
          </ul>
        </div>

        <div class="ws-panel p-5">
          <div class="font-tech text-xs tracking-[0.12em] uppercase text-[var(--ink-muted)]">
            Direkte oplysninger
          </div>
          <dl class="mt-3.5 space-y-3 text-sm">
            <div class="border-b border-[var(--border-subtle)] pb-2.5">
              <dt class="font-tech text-[11px] text-[var(--ink-muted)]">Navn</dt>
              <dd class="mt-0.5 text-[var(--ink-primary)]">Filip Damsgaard Johannesen</dd>
            </div>
            <div class="border-b border-[var(--border-subtle)] pb-2.5">
              <dt class="font-tech text-[11px] text-[var(--ink-muted)]">E-mail</dt>
              <dd class="font-tech mt-0.5 text-xs text-[var(--ink-secondary)]">
                Klar til din foretrukne mailadresse
              </dd>
            </div>
            <div>
              <dt class="font-tech text-[11px] text-[var(--ink-muted)]">GitHub</dt>
              <dd class="font-tech mt-0.5 text-xs text-[var(--ink-secondary)]">
                github.com/Filip1809
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  `;
}
