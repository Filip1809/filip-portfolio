import { SITE_PROFILE } from './site.js';
import { escapeHtml } from './utils.js';

function renderOpeningChapter(projects) {
  const indexLinks = projects
    .map(
      (project) => `
      <a
        href="#${escapeHtml(project.id)}"
        data-action="scroll-to"
        data-target="${escapeHtml(project.id)}"
        class="group flex items-baseline justify-between gap-4 border-t border-[var(--border-subtle)] py-4 transition-colors hover:border-[var(--accent)]"
      >
        <span class="flex items-baseline gap-3">
          <span class="text-xs font-bold text-[var(--accent-soft)]">${escapeHtml(project.number)}</span>
          <span class="text-sm font-bold tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-soft)] sm:text-base">
            ${escapeHtml(project.title)}
          </span>
        </span>
        <span class="text-xs text-[var(--ink-muted)] transition-colors group-hover:text-[var(--ink-secondary)]">
          ${escapeHtml(project.label)} &darr;
        </span>
      </a>
    `
    )
    .join('');

  return `
    <section
      id="top"
      data-scroll-chapter="opening"
      class="mx-auto flex min-h-[calc(100vh-65px)] max-w-6xl flex-col justify-between px-5 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-14"
    >
      <div>
        <p data-reveal class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
          ${escapeHtml(SITE_PROFILE.name)} · ${escapeHtml(SITE_PROFILE.base)}
        </p>

        <h1
          data-reveal
          class="display-agency mt-6 max-w-4xl text-[clamp(2.15rem,5.2vw,4.35rem)] text-[var(--ink-primary)]"
        >
          Hjemmesider med tyngde, fart og
          <span class="text-[var(--accent)]">håndværk.</span>
        </h1>

        <div class="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <p
            data-reveal
            class="max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg md:col-span-7"
          >
            Jeg designer og bygger skarpe hjemmesider og enkle administrationsløsninger til mindre virksomheder. Skrevet rent fra bunden, hurtigt på mobilen og bygget til at blive brugt i hverdagen.
          </p>

          <div data-reveal class="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
            <a
              href="#damsgaard-galloway"
              data-action="scroll-to"
              data-target="damsgaard-galloway"
              class="btn-primary px-6 py-3.5 text-xs"
            >
              <span>Se udvalgt arbejde</span>
              <span aria-hidden="true">&darr;</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Direkte kapitel-indgang i bunden af åbningen -->
      <div class="mt-16 grid gap-x-8 sm:grid-cols-2">
        ${indexLinks}
      </div>
    </section>
  `;
}

function renderCraftChapter() {
  const pillars = [
    {
      num: '01',
      title: 'Bygget fra bunden',
      text: 'Ingen tunge standardskabeloner eller sløve page-buildere. Hver side formes direkte efter indholdet og virksomhedens rytme.',
    },
    {
      num: '02',
      title: 'Nemt at opdatere',
      text: 'Når kunden skal rette priser, tekster eller billeder, bygger jeg et enkelt dansk admin-panel, der kun har de felter, der giver mening.',
    },
    {
      num: '03',
      title: 'Skarpt på alle skærme',
      text: 'Typografi, billeder og tempo bliver testet grundigt på både telefon og stor skærm, så oplevelsen føles gennemført overalt.',
    },
  ];

  return `
    <section
      id="tilgang"
      data-scroll-chapter="craft"
      class="border-t border-[var(--border-subtle)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Tilgang
            </p>
            <p class="mt-3 max-w-xs text-sm leading-relaxed text-[var(--ink-muted)]">
              Selve denne portefølje er bygget efter samme princip: ren kode, høj fart og fuldt fokus på indholdet.
            </p>
          </div>

          <div class="lg:col-span-8">
            <h2
              data-reveal
              class="display-agency text-3xl text-[var(--ink-primary)] sm:text-5xl"
            >
              Mindre støj. Mere tydelighed. Løsninger, der faktisk virker i praksis.
            </h2>

            <div class="mt-14 grid gap-8 border-t border-[var(--border-subtle)] pt-10 sm:grid-cols-3">
              ${pillars
                .map(
                  (pillar) => `
                  <div data-reveal>
                    <div class="text-xs font-bold text-[var(--accent-soft)]">${pillar.num}</div>
                    <h3 class="mt-3 text-base font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                      ${escapeHtml(pillar.title)}
                    </h3>
                    <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      ${escapeHtml(pillar.text)}
                    </p>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderFeaturedStageContent(project, activeBeatIndex) {
  const beats = Array.isArray(project.beats) ? project.beats : [];
  const activeBeat = beats[activeBeatIndex] || beats[0];

  const pointsMarkup = (activeBeat?.points || [])
    .map(
      (point) => `
      <li class="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
        <span class="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" aria-hidden="true"></span>
        <span>${escapeHtml(point)}</span>
      </li>
    `
    )
    .join('');

  const stepTabs = beats
    .map(
      (beat, index) => `
      <button
        type="button"
        data-action="select-beat"
        data-beat-index="${index}"
        aria-pressed="${index === activeBeatIndex}"
        class="px-3 py-1.5 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
          index === activeBeatIndex
            ? 'bg-[var(--accent)] text-white'
            : 'border border-[var(--border-subtle)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
        }"
      >
        ${escapeHtml(beat.step)} ${escapeHtml(beat.title)}
      </button>
    `
    )
    .join('');

  return `
    <div>
      <!-- Fast 16:10 billedcontainer klar til rigtige screenshots i Fase 3 -->
      <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-base)]">
        ${
          project.image
            ? `
            <img
              src="${escapeHtml(project.image)}"
              alt="${escapeHtml(project.title)}"
              class="h-full w-full object-cover"
            />
          `
            : `
            <div class="flex h-full flex-col justify-between bg-gradient-to-br from-[#212736] via-[#191c24] to-[#141518] p-6 sm:p-8">
              <div class="flex items-center justify-between gap-3">
                <span class="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent-soft)]">
                  ${escapeHtml(activeBeat?.stageLabel || project.label)}
                </span>
                <span class="text-xs text-[var(--ink-muted)]">
                  ${escapeHtml(project.domain)}
                </span>
              </div>

              <div class="my-auto py-4">
                <div class="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Trin ${escapeHtml(activeBeat?.step || '01')} af ${String(beats.length).padStart(2, '0')}
                </div>
                <h3 class="heading-agency mt-2 max-w-lg text-xl text-[var(--ink-primary)] sm:text-3xl">
                  ${escapeHtml(activeBeat?.stageHeadline || project.title)}
                </h3>
                <ul class="mt-4 space-y-2">
                  ${pointsMarkup}
                </ul>
              </div>

              <div class="text-xs text-[var(--ink-muted)]">
                Klar til rigtige billeder og Før/Efter-modul i Fase 3
              </div>
            </div>
          `
        }
      </div>

      <!-- Trin-vælger under billedrammen -->
      <div class="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6 sm:py-4">
        <div class="flex flex-wrap gap-2">
          ${stepTabs}
        </div>
        <span class="text-xs text-[var(--ink-muted)]">${escapeHtml(project.status)}</span>
      </div>
    </div>
  `;
}

function renderFeaturedProjectChapter(project, activeBeatIndex) {
  if (!project) return '';

  const beats = Array.isArray(project.beats) ? project.beats : [];
  const beatsMarkup = beats
    .map((beat, index) => {
      const isActive = index === activeBeatIndex;
      return `
        <article
          data-story-beat="${index}"
          data-active="${isActive}"
          class="story-beat py-2 pl-6 transition-opacity ${isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'}"
        >
          <button
            type="button"
            data-action="select-beat"
            data-beat-index="${index}"
            class="block w-full text-left"
          >
            <div class="flex items-center gap-3">
              <span class="text-xs font-bold text-[var(--accent-soft)]">${escapeHtml(beat.step)}</span>
              <h3 class="text-lg font-extrabold tracking-[-0.02em] uppercase text-[var(--ink-primary)] sm:text-xl">
                ${escapeHtml(beat.title)}
              </h3>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              ${escapeHtml(beat.text)}
            </p>
          </button>
        </article>
      `;
    })
    .join('');

  return `
    <section
      id="${escapeHtml(project.id)}"
      data-scroll-chapter="featured-case"
      data-project-id="${escapeHtml(project.id)}"
      class="border-t border-[var(--border-subtle)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <!-- Kapitelhoved -->
        <div class="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              ${escapeHtml(project.number)} · ${escapeHtml(project.label)} · ${escapeHtml(project.year)}
            </p>
            <h2
              data-reveal
              class="display-agency mt-3 text-4xl text-[var(--ink-primary)] sm:text-5xl"
            >
              ${escapeHtml(project.title)}
            </h2>
          </div>

          <div class="text-left sm:text-right">
            <div class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
              Status
            </div>
            <div class="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
              ${escapeHtml(project.status)}
            </div>
          </div>
        </div>

        <p class="mt-6 max-w-3xl text-lg font-medium leading-relaxed text-[var(--ink-secondary)] sm:text-xl">
          ${escapeHtml(project.headline)}
        </p>

        <!-- Asymmetrisk sticky scroll-fortælling -->
        <div class="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          <!-- Venstre: Fortælletrin -->
          <div class="space-y-12 lg:col-span-5 lg:py-4">
            ${beatsMarkup}

            <!-- Teknisk nøgleinfo og handlinger -->
            <div class="border-t border-[var(--border-subtle)] pt-8">
              <dl class="space-y-4 text-sm">
                <div class="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <dt class="font-semibold text-[var(--ink-muted)]">Rolle</dt>
                  <dd class="text-[var(--ink-primary)] sm:text-right">${escapeHtml(project.role)}</dd>
                </div>
                <div class="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <dt class="font-semibold text-[var(--ink-muted)]">Teknologi</dt>
                  <dd class="text-[var(--ink-primary)] sm:text-right">${escapeHtml(project.stack.join(', '))}</dd>
                </div>
              </dl>

              <div class="mt-7 flex flex-wrap gap-3">
                ${
                  project.links?.live
                    ? `
                    <a
                      href="${escapeHtml(project.links.live)}"
                      target="_blank"
                      rel="noreferrer"
                      class="btn-primary px-5 py-3 text-xs"
                    >
                      <span>${escapeHtml(project.links.liveLabel || 'Besøg side')}</span>
                      <span aria-hidden="true">&nearr;</span>
                    </a>
                  `
                    : ''
                }
                <button
                  type="button"
                  data-action="open-process"
                  data-project-id="${escapeHtml(project.id)}"
                  class="btn-secondary px-5 py-3 text-xs"
                >
                  Læs processen
                </button>
              </div>
            </div>
          </div>

          <!-- Højre: Fastgjort visningsramme (slot til Fase 3 Før/Efter-modul) -->
          <div class="lg:sticky lg:top-24 lg:col-span-7">
            <div
              id="featured-stage"
              data-module-slot="damsgaard-before-after"
              class="stage-frame-accent overflow-hidden"
            >
              ${renderFeaturedStageContent(project, activeBeatIndex)}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderSecondaryProjectChapter(project) {
  if (!project) return '';

  const highlightsMarkup = (project.highlights || [])
    .map(
      (item, index) => `
      <li class="flex items-start gap-3 border-t border-[var(--border-subtle)] py-3.5 first:border-t-0 first:pt-0">
        <span class="text-xs font-bold text-[var(--accent-soft)]">${String(index + 1).padStart(2, '0')}</span>
        <span class="text-sm leading-relaxed text-[var(--ink-secondary)]">${escapeHtml(item)}</span>
      </li>
    `
    )
    .join('');

  return `
    <section
      id="${escapeHtml(project.id)}"
      data-scroll-chapter="secondary-case"
      data-project-id="${escapeHtml(project.id)}"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/45"
    >
      <div class="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div class="grid gap-12 lg:grid-cols-12 lg:items-center">
          <!-- Venstre: Fast 16:10 visningsramme -->
          <div class="order-2 lg:order-1 lg:col-span-7">
            <div
              data-module-slot="skovbryn-preview"
              class="stage-frame overflow-hidden"
            >
              <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-base)]">
                ${
                  project.image
                    ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" class="h-full w-full object-cover" />`
                    : `
                    <div class="flex h-full flex-col justify-between bg-gradient-to-br from-[#23262f] via-[#1a1c22] to-[#141518] p-6 sm:p-8">
                      <div class="flex items-center justify-between gap-3">
                        <span class="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent-soft)]">
                          ${escapeHtml(project.category)}
                        </span>
                        <span class="text-xs text-[var(--ink-muted)]">${escapeHtml(project.domain)}</span>
                      </div>

                      <div class="my-auto py-4">
                        <h3 class="display-agency text-2xl text-[var(--ink-primary)] sm:text-4xl">
                          ${escapeHtml(project.title)}
                        </h3>
                        <p class="mt-3 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
                          ${escapeHtml(project.solution)}
                        </p>
                      </div>

                      <div class="text-xs text-[var(--ink-muted)]">
                        Klar til rigtigt screenshot i Fase 3
                      </div>
                    </div>
                  `
                }
              </div>

              <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs text-[var(--ink-muted)] sm:px-6">
                <span>${escapeHtml(project.stack.join(' · '))}</span>
                <span>${escapeHtml(project.status)}</span>
              </div>
            </div>
          </div>

          <!-- Højre: Tekst, nøglepunkter og handlinger -->
          <div class="order-1 lg:order-2 lg:col-span-5">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              ${escapeHtml(project.number)} · ${escapeHtml(project.label)} · ${escapeHtml(project.year)}
            </p>
            <h2
              data-reveal
              class="display-agency mt-3 text-3xl text-[var(--ink-primary)] sm:text-5xl"
            >
              ${escapeHtml(project.title)}
            </h2>
            <p class="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
              ${escapeHtml(project.summary)}
            </p>

            <ul class="mt-8">
              ${highlightsMarkup}
            </ul>

            <div class="mt-8 border-t border-[var(--border-subtle)] pt-6 text-sm">
              <div class="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <span class="font-semibold text-[var(--ink-muted)]">Rolle</span>
                <span class="text-[var(--ink-primary)]">${escapeHtml(project.role)}</span>
              </div>
            </div>

            <div class="mt-7 flex flex-wrap gap-3">
              ${
                project.links?.live
                  ? `
                  <a
                    href="${escapeHtml(project.links.live)}"
                    target="_blank"
                    rel="noreferrer"
                    class="btn-primary px-5 py-3 text-xs"
                  >
                    <span>${escapeHtml(project.links.liveLabel || 'Prøv live-demo')}</span>
                    <span aria-hidden="true">&nearr;</span>
                  </a>
                `
                  : ''
              }
              <button
                type="button"
                data-action="open-process"
                data-project-id="${escapeHtml(project.id)}"
                class="btn-secondary px-5 py-3 text-xs"
              >
                Læs processen
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAboutChapter() {
  return `
    <section
      id="om-mig"
      data-scroll-chapter="about"
      class="border-t border-[var(--border-subtle)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div class="grid gap-12 lg:grid-cols-12 lg:items-center">
          <!-- Venstre: Fast 4:5 portrætramme klar til billede i Fase 3 -->
          <div class="lg:col-span-5">
            <div
              data-module-slot="about-portrait"
              class="stage-frame relative aspect-[4/5] w-full max-w-md overflow-hidden"
            >
              <div class="flex h-full flex-col justify-between bg-gradient-to-b from-[#20232b] via-[#191b20] to-[#141518] p-6 sm:p-8">
                <div class="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                  <span class="font-bold uppercase tracking-[0.12em] text-[var(--accent-soft)]">Portræt</span>
                  <span>4:5</span>
                </div>

                <div>
                  <div class="text-base font-bold text-[var(--ink-primary)]">
                    ${escapeHtml(SITE_PROFILE.name)}
                  </div>
                  <p class="mt-1 text-xs text-[var(--ink-muted)]">
                    Billedramme klar til rigtigt portræt i Fase 3
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Højre: Jordnær dansk intro og fakta-liste -->
          <div class="lg:col-span-7">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Om mig · Bag skærmen
            </p>
            <h2
              data-reveal
              class="display-agency mt-3 text-3xl text-[var(--ink-primary)] sm:text-5xl"
            >
              Praktisk webudvikling uden unødigt fyld.
            </h2>

            <p class="mt-6 text-base leading-relaxed text-[var(--ink-secondary)]">
              Jeg hedder Filip Damsgaard Johannesen og bygger hjemmesider og enkle webværktøjer fra bunden. Jeg holder af at få design, struktur og kode til at hænge stramt sammen, så en løsning både ser skarp ud og er nem for ejeren at passe i hverdagen.
            </p>
            <p class="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              Uanset om det er en ny side til en lokal virksomhed eller et mindre administrationspanel, foretrækker jeg gennemtænkt håndværk og hurtig kode frem for tunge standardskabeloner.
            </p>

            <dl class="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              <div class="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Base</dt>
                <dd class="text-sm font-semibold text-[var(--ink-primary)]">${escapeHtml(SITE_PROFILE.base)}</dd>
              </div>
              <div class="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Fokus</dt>
                <dd class="text-sm font-semibold text-[var(--ink-primary)]">Hjemmesider, dansk CMS og enkle værktøjer</dd>
              </div>
              <div class="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Værktøjskasse</dt>
                <dd class="text-sm font-semibold text-[var(--ink-primary)]">HTML, CSS, JavaScript, Tailwind, Vite, Firebase</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderContactChapter() {
  const socialRows = SITE_PROFILE.socials
    .map(
      (social) => `
      <div class="flex items-center justify-between gap-4 py-4">
        <dt class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
          ${escapeHtml(social.label)}
        </dt>
        <dd class="text-sm font-semibold text-[var(--ink-primary)]">
          <a
            href="${escapeHtml(social.url)}"
            target="_blank"
            rel="noreferrer"
            class="transition-colors hover:text-[var(--accent-soft)]"
          >
            ${escapeHtml(social.handle)} &nearr;
          </a>
        </dd>
      </div>
    `
    )
    .join('');

  return `
    <section
      id="kontakt"
      data-scroll-chapter="contact"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/35"
    >
      <div class="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div class="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Kontakt
            </p>
            <h2
              data-reveal
              class="display-agency mt-4 text-4xl text-[var(--ink-primary)] sm:text-5xl"
            >
              Skal vi bygge noget, der
              <span class="text-[var(--accent)]">holder?</span>
            </h2>
            <p class="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
              Har du en mindre virksomhed, der mangler en ny hjemmeside eller et enkelt dansk admin-panel uden dyre abonnementer, så tag fat i mig.
            </p>
          </div>

          <div class="lg:col-span-5">
            <dl class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              <div class="flex items-center justify-between gap-4 py-4">
                <dt class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Navn</dt>
                <dd class="text-sm font-semibold text-[var(--ink-primary)]">${escapeHtml(SITE_PROFILE.name)}</dd>
              </div>
              ${socialRows}
              <div class="flex items-center justify-between gap-4 py-4">
                <dt class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">E-mail</dt>
                <dd class="text-sm text-[var(--ink-secondary)]">${escapeHtml(SITE_PROFILE.emailPlaceholder)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <!-- Rolig bundlinje -->
      <footer class="border-t border-[var(--border-subtle)]">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-[var(--ink-muted)] sm:px-8">
          <span>&copy; 2026 ${escapeHtml(SITE_PROFILE.name)}</span>
          <a
            href="#top"
            data-action="scroll-to"
            data-target="top"
            class="font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Til toppen &uarr;
          </a>
        </div>
      </footer>
    </section>
  `;
}

export function renderChapters(state, projects) {
  const featuredProject = projects.find((item) => item.featured) || projects[0];
  const secondaryProjects = projects.filter((item) => item.id !== featuredProject?.id);

  return `
    <main>
      ${renderOpeningChapter(projects)}
      ${renderCraftChapter()}
      ${renderFeaturedProjectChapter(featuredProject, state.activeBeatIndex)}
      ${secondaryProjects.map((project) => renderSecondaryProjectChapter(project)).join('')}
      ${renderAboutChapter()}
      ${renderContactChapter()}
    </main>
  `;
}
