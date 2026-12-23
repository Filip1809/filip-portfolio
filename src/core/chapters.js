import { CONTACT_CONFIG, SITE_PROFILE } from './site.js';
import { escapeHtml } from './utils.js';

function renderMediaContent(media, showcaseId) {
  if (!media) return '';

  if (media.type === 'reel' && Array.isArray(media.slides) && media.slides.length > 0) {
    const slides = media.slides;
    const slidesMarkup = slides
      .map(
        (slide, index) => `
        <img
          src="${escapeHtml(slide.src)}"
          alt="${escapeHtml(slide.alt || '')}"
          data-slide-index="${index}"
          data-active="${index === 0}"
          loading="${index === 0 ? 'eager' : 'lazy'}"
          decoding="async"
          class="showcase-slide h-full w-full object-cover object-top"
        />
      `
      )
      .join('');

    const progressBars = slides
      .map(
        (slide, index) => `
        <button
          type="button"
          data-action="select-slide"
          data-showcase-id="${escapeHtml(showcaseId)}"
          data-slide-index="${index}"
          data-state="${index === 0 ? 'active' : 'pending'}"
          aria-label="Vis billede ${index + 1}: ${escapeHtml(slide.label || '')}"
          class="showcase-bar group flex-1 py-2 text-left"
        >
          <span class="block h-[3px] w-full overflow-hidden bg-white/25 transition-colors group-hover:bg-white/50">
            <span class="showcase-bar-fill"></span>
          </span>
        </button>
      `
      )
      .join('');

    return `
      <div
        data-showcase="${escapeHtml(showcaseId)}"
        data-slide-count="${slides.length}"
        data-current-slide="0"
        data-paused="false"
        class="select-none"
      >
        <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-base)]">
          ${slidesMarkup}
        </div>

        <!-- Ren fremdriftslinje direkte under billedet med klikbar Pause/Afspil-knap -->
        <div class="bg-[var(--bg-surface)]/80 px-4 py-2.5 sm:px-6">
          <div class="flex items-center justify-between gap-3 text-[11px] font-semibold text-[var(--ink-secondary)]">
            <span data-showcase-label>${escapeHtml(slides[0].label || '')}</span>
            <div class="flex items-center gap-3">
              <button
                type="button"
                data-action="toggle-showcase-pause"
                data-showcase-id="${escapeHtml(showcaseId)}"
                aria-pressed="false"
                aria-label="Sæt billedserien på pause"
                class="showcase-pause-btn inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
              >
                <span data-pause-icon class="inline-flex items-center gap-[2px]" aria-hidden="true">
                  <span class="block h-2 w-[2px] bg-current"></span>
                  <span class="block h-2 w-[2px] bg-current"></span>
                </span>
                <span data-pause-text>Pause</span>
              </button>
              <span data-showcase-counter class="text-[var(--ink-muted)]">01 / ${String(slides.length).padStart(2, '0')}</span>
            </div>
          </div>
          <div class="mt-1.5 flex items-center gap-2">
            ${progressBars}
          </div>
        </div>
      </div>
    `;
  }

  if (!media.src) return '';

  return `
    <div class="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-base)]">
      <img
        src="${escapeHtml(media.src)}"
        alt="${escapeHtml(media.alt || '')}"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover"
      />
    </div>
  `;
}

function renderImpactStrip(impactItems) {
  if (!Array.isArray(impactItems) || impactItems.length === 0) return '';

  return `
    <div class="mt-8 grid gap-4 border-y border-[var(--border-subtle)] py-6 sm:grid-cols-3 sm:gap-6">
      ${impactItems
        .map(
          (item) => `
          <div>
            <div class="text-base font-extrabold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-lg">
              ${escapeHtml(item.value)}
            </div>
            <p class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              ${escapeHtml(item.label)}
            </p>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderOpeningChapter() {
  return `
    <section
      id="top"
      data-scroll-chapter="opening"
      class="relative overflow-hidden"
    >
      <div data-module-slot="hero-ambient" aria-hidden="true"></div>

      <div class="relative z-10 mx-auto flex max-w-6xl flex-col justify-center px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[80vh] lg:py-20">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div class="lg:col-span-8">
            <p
              data-reveal
              data-hero-enter
              class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]"
            >
              ${escapeHtml(SITE_PROFILE.name)} · ${escapeHtml(SITE_PROFILE.base)}
            </p>

            <h1
              data-reveal
              data-hero-enter
              class="display-agency mt-5 max-w-4xl text-[clamp(2rem,4.9vw,4.15rem)] text-[var(--ink-primary)]"
            >
              Ærlige hjemmesider, der virker
              <span class="text-[var(--accent)]">i hverdagen.</span>
            </h1>

            <p
              data-reveal
              data-hero-enter
              class="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
            >
              Jeg bygger hurtige hjemmesider og skærer alt det overflødige væk. Her finder du rigtige løsninger bygget til mennesker, der hellere vil passe deres forretning end slås med et tungt CMS.
            </p>

            <div data-reveal data-hero-enter class="mt-8">
              <a
                href="#arbejde"
                data-action="scroll-to"
                data-target="arbejde"
                class="btn-primary px-6 py-3.5 text-xs"
              >
                <span>Se udvalgt arbejde</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>
          </div>

          <!-- Varmt, personligt hilsenkort til højre på desktop-hero -->
          <aside
            data-hero-enter
            aria-label="Hilsen fra Filip"
            class="ui-card-radius border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-6 lg:col-span-4"
          >
            <div class="flex items-center gap-3.5">
              <div class="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-base)]">
                <img
                  src="${escapeHtml(SITE_PROFILE.portrait)}"
                  alt="Portræt af ${escapeHtml(SITE_PROFILE.name)}"
                  loading="eager"
                  decoding="async"
                  class="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <div class="text-sm font-bold text-[var(--ink-primary)]">
                  ${escapeHtml(SITE_PROFILE.shortName)}
                </div>
                <div class="mt-0.5 text-xs text-[var(--ink-muted)]">
                  Selvlært webudvikler
                </div>
              </div>
            </div>

            <p class="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Hej, jeg er Filip. Jeg bygger hjemmesider, der er lette at bruge og nemme at snakke om.
            </p>

            <div class="mt-5 border-t border-[var(--border-subtle)] pt-4">
              <div class="flex items-center gap-2 text-xs font-semibold text-[var(--ink-primary)]">
                <span class="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
                <span>Åben for nye projekter</span>
              </div>
              <p class="mt-1.5 text-xs text-[var(--ink-muted)]">
                Danmark · fast pris · direkte kontakt
              </p>
              <a
                href="#kontakt"
                data-action="scroll-to"
                data-target="kontakt"
                class="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--accent-soft)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <span>Skriv direkte</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>
          </aside>
        </div>
      </div>

      <!-- Generisk slot klar til det glidende billedbånd i Fase 3, Trin 3 -->
      <div data-module-slot="top-strip"></div>
    </section>
  `;
}

export function renderBeatsStageContent(project, activeBeatIndex) {
  const beats = Array.isArray(project.beats) ? project.beats : [];
  const activeBeat = beats[activeBeatIndex] || beats[0];
  const media =
    activeBeat?.media ||
    (project.image ? { type: 'image', src: project.image, alt: project.title } : null);

  return `
    <div>
      <!-- Fast 16:10 fuldbredde-mediecontainer med 60 fps silkeblød skærmserie -->
      ${renderMediaContent(media, `project-${project.id}-beat-${activeBeatIndex}`)}
    </div>
  `;
}

export function renderViewsStageContent(project, activeViewIndex) {
  const views = Array.isArray(project.views) ? project.views : [];
  const activeView = views[activeViewIndex] || views[0];
  const media =
    activeView ||
    (project.image ? { type: 'image', src: project.image, alt: project.title } : null);

  const viewTabs = views
    .map(
      (view, index) => `
      <button
        type="button"
        data-action="select-project-view"
        data-project-id="${escapeHtml(project.id)}"
        data-view-index="${index}"
        aria-pressed="${index === activeViewIndex}"
        class="stage-tab-btn px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em]"
      >
        ${escapeHtml(view.step)} ${escapeHtml(view.label)}
      </button>
    `
    )
    .join('');

  return `
    <div>
      ${renderMediaContent(media, `project-${project.id}-view-${activeViewIndex}`)}

      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-4 py-3.5 sm:px-6">
        <div class="flex flex-wrap gap-2">
          ${viewTabs}
        </div>
        <span class="text-xs text-[var(--ink-muted)]">${escapeHtml(media?.caption || '')}</span>
      </div>
    </div>
  `;
}

function getStageSlotAttrs(project) {
  const hasBeforeAfter = Boolean(project.beforeImage && project.afterImage);
  if (!hasBeforeAfter) {
    return 'data-module-slot="project-preview"';
  }
  return `data-module-slot="project-preview" data-before-after="true" data-before-src="${escapeHtml(project.beforeImage)}" data-after-src="${escapeHtml(project.afterImage)}"`;
}

function renderBeatsProjectChapter(project, activeBeatIndex, index) {
  const beats = Array.isArray(project.beats) ? project.beats : [];
  const isAlternateBg = index % 2 === 1;

  const beatsMarkup = beats
    .map((beat, beatIndex) => {
      const isActive = beatIndex === activeBeatIndex;
      return `
        <article
          data-story-beat="${beatIndex}"
          data-project-id="${escapeHtml(project.id)}"
          data-active="${isActive}"
          class="story-beat flex flex-col"
        >
          <button
            type="button"
            data-action="select-beat"
            data-project-id="${escapeHtml(project.id)}"
            data-beat-index="${beatIndex}"
            aria-pressed="${isActive}"
            class="flex h-full w-full cursor-pointer flex-col justify-between p-5 text-left sm:p-6"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span class="text-xs font-bold text-[var(--accent-soft)]">${escapeHtml(beat.step)}</span>
                <span class="text-[11px] font-medium text-[var(--ink-muted)]">${escapeHtml(beat.stageLabel || '')}</span>
              </div>
              <h3 class="mt-3 text-base font-extrabold tracking-[-0.02em] uppercase text-[var(--ink-primary)] sm:text-lg">
                ${escapeHtml(beat.title)}
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                ${escapeHtml(beat.text)}
              </p>
            </div>

            <div class="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-[11px] font-bold uppercase tracking-[0.08em]">
              <span class="beat-cue-inactive">
                <span>Vis trin</span>
                <span aria-hidden="true">&rarr;</span>
              </span>
              <span class="beat-cue-active">
                <span class="inline-block h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true"></span>
                <span>Aktiv visning</span>
              </span>
            </div>
          </button>
        </article>
      `;
    })
    .join('');

  return `
    <section
      id="${escapeHtml(project.id)}"
      data-scroll-chapter="project-case"
      data-project-id="${escapeHtml(project.id)}"
      class="border-t border-[var(--border-subtle)] ${isAlternateBg ? 'bg-[var(--bg-surface)]/45' : ''}"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <!-- Kapitelhoved -->
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              ${escapeHtml(project.number)} · ${escapeHtml(project.label)} · ${escapeHtml(project.year)}
            </p>
            <h2
              data-reveal
              class="display-agency mt-3 text-3xl text-[var(--ink-primary)] sm:text-5xl"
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

        <p class="mt-5 max-w-3xl text-base font-medium leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          ${escapeHtml(project.headline)}
        </p>

        ${renderImpactStrip(project.impact)}

        <!-- Stort fuldbredde 16:10 preview-vindue med generiske Fase 3-hooks -->
        <div class="mt-10 lg:mt-12">
          <div
            id="project-stage-${escapeHtml(project.id)}"
            data-project-stage="${escapeHtml(project.id)}"
            ${getStageSlotAttrs(project)}
            class="stage-frame-accent overflow-hidden"
          >
            ${renderBeatsStageContent(project, activeBeatIndex)}
          </div>

          <!-- Kort ledetekst så klikbarheden er tydelig med det samme -->
          <div class="mt-5 text-xs text-[var(--ink-muted)]">
            <span>Klik på et trin for at skifte visning</span>
          </div>

          <!-- Klikbare fortælletrin i stram 3-kolonne-række der flugter med billedet -->
          <div class="mt-3 grid gap-4 lg:grid-cols-3">
            ${beatsMarkup}
          </div>

          <!-- Samlet bundlinje med metadata og handlinger -->
          <div class="mt-8 flex flex-col gap-6 border-t border-[var(--border-subtle)] pt-6 lg:flex-row lg:items-center lg:justify-between">
            <dl class="flex flex-col gap-4 text-sm sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-2">
              <div>
                <dt class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">Rolle</dt>
                <dd class="mt-1 text-[var(--ink-primary)]">${escapeHtml(project.role)}</dd>
              </div>
              <div>
                <dt class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">Teknologi</dt>
                <dd class="mt-1 text-[var(--ink-primary)]">${escapeHtml(project.stack.join(', '))}</dd>
              </div>
            </dl>

            <div class="flex flex-wrap gap-3">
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
      </div>
    </section>
  `;
}

function renderViewsProjectChapter(project, activeViewIndex, index) {
  const isAlternateBg = index % 2 === 1;
  const highlightsMarkup = (project.highlights || [])
    .map(
      (item, itemIndex) => `
      <li class="flex items-start gap-3 border-t border-[var(--border-subtle)] py-3.5 first:border-t-0 first:pt-0 last:pb-0">
        <span class="text-xs font-bold text-[var(--accent-soft)]">${String(itemIndex + 1).padStart(2, '0')}</span>
        <span class="text-sm leading-relaxed text-[var(--ink-secondary)]">${escapeHtml(item)}</span>
      </li>
    `
    )
    .join('');

  return `
    <section
      id="${escapeHtml(project.id)}"
      data-scroll-chapter="project-case"
      data-project-id="${escapeHtml(project.id)}"
      class="border-t border-[var(--border-subtle)] ${isAlternateBg ? 'bg-[var(--bg-surface)]/45' : ''}"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              ${escapeHtml(project.number)} · ${escapeHtml(project.label)} · ${escapeHtml(project.year)}
            </p>
            <h2
              data-reveal
              class="display-agency mt-3 text-3xl text-[var(--ink-primary)] sm:text-5xl"
            >
              ${escapeHtml(project.title)}
            </h2>
          </div>

          <div class="text-left sm:text-right">
            <div class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
              Type
            </div>
            <div class="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
              ${escapeHtml(project.category)}
            </div>
          </div>
        </div>

        <p class="mt-5 max-w-3xl text-base font-medium leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          ${escapeHtml(project.headline)}
        </p>

        ${renderImpactStrip(project.impact)}

        <!-- Stort fuldbredde 16:10 preview-vindue med skifteknapper -->
        <div class="mt-10 lg:mt-12">
          <div
            id="project-stage-${escapeHtml(project.id)}"
            data-project-stage="${escapeHtml(project.id)}"
            ${getStageSlotAttrs(project)}
            class="stage-frame overflow-hidden"
          >
            ${renderViewsStageContent(project, activeViewIndex)}
          </div>

          <!-- Stram 2-kolonne-række under billedet der flugter fra kant til kant -->
          <div class="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div class="lg:col-span-6">
              <p class="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                ${escapeHtml(project.summary)}
              </p>

              <dl class="mt-6 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5 text-sm sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-2">
                <div>
                  <dt class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">Rolle</dt>
                  <dd class="mt-1 text-[var(--ink-primary)]">${escapeHtml(project.role)}</dd>
                </div>
                <div>
                  <dt class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-muted)]">Teknologi</dt>
                  <dd class="mt-1 text-[var(--ink-primary)]">${escapeHtml(project.stack.join(', '))}</dd>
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

            <div class="ui-card-radius border border-[var(--border-subtle)] bg-[var(--bg-base)]/75 p-5 sm:p-6 lg:col-span-6">
              <div class="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent-soft)]">
                Det viser demoen
              </div>
              <ul>
                ${highlightsMarkup}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderServicesChapter() {
  const services = [
    {
      num: '01',
      title: 'Ny hjemmeside fra bunden',
      tag: 'Til lokale virksomheder',
      text: 'En skarp, hurtig hjemmeside bygget direkte til din forretning. Uden standardtemaer der ligner naboen, og gennemtestet på telefon så kunderne straks finder priser, billeder og kontakt.',
      fit: 'God til gårde, håndværkere, klinikker og mindre forretninger.',
    },
    {
      num: '02',
      title: 'Skræddersyet dansk admin-panel',
      tag: 'Slut med tunge CMS-systemer',
      text: 'Et simpelt panel på dansk med præcis de knapper, du bruger i hverdagen: ret en pris, slå en vare udsolgt eller upload billeder fra telefonen, som automatisk komprimeres.',
      fit: 'Bygget på Firebase og Cloudinary med lav eller nul fast drift.',
    },
    {
      num: '03',
      title: 'Praktiske webværktøjer',
      tag: 'Til konkrete opgaver',
      text: 'Har du en tilbagevendende opgave i et rodet regneark, en bestillingsliste eller en prisberegner? Jeg bygger små, fokuserede værktøjer i browseren, der sparer tid hver uge.',
      fit: 'Ren JavaScript og klare brugerflader uden unødige klik.',
    },
  ];

  return `
    <section
      id="ydelser"
      data-scroll-chapter="services"
      class="border-t border-[var(--border-subtle)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div class="max-w-3xl">
          <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
            Hvad jeg kan hjælpe med
          </p>
          <h2
            data-reveal
            class="display-agency mt-3 text-3xl text-[var(--ink-primary)] sm:text-5xl"
          >
            Tre konkrete ting, jeg bygger.
          </h2>
        </div>

        <div class="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
          ${services
            .map(
              (service) => `
              <article class="stage-frame flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div class="flex items-center justify-between gap-3">
                    <span class="text-xs font-bold text-[var(--accent-soft)]">${service.num}</span>
                    <span class="text-xs text-[var(--ink-muted)]">${escapeHtml(service.tag)}</span>
                  </div>
                  <h3 class="heading-agency mt-5 text-xl text-[var(--ink-primary)]">
                    ${escapeHtml(service.title)}
                  </h3>
                  <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    ${escapeHtml(service.text)}
                  </p>
                </div>

                <p class="mt-6 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
                  ${escapeHtml(service.fit)}
                </p>
              </article>
            `
            )
            .join('')}
        </div>

        <!-- Rolig fuldbredde-blok om pris og rammer i samme stil som "Det laver jeg ikke" -->
        <div class="ui-card-radius mt-8 border border-[var(--border-strong)] bg-[var(--bg-surface)]/55 p-6 sm:p-8">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <span class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Pris og rammer
            </span>
            <span class="text-xs text-[var(--ink-muted)]">Ingen binding eller skjulte gebyrer</span>
          </div>

          <div class="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div class="lg:col-span-8">
              <h3 class="heading-agency text-xl text-[var(--ink-primary)] sm:text-2xl">
                Fast pris uden bureau-tillæg
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Fordi jeg bygger selvstændigt uden projektledere, sælgere og kontorhusleje, ligger prisen i et helt andet leje end hos et klassisk webbureau. Skriv kort om hvad du har brug for, så får du et uforpligtende bud på en fast pris, før vi går i gang. Ingen binding og ingen månedlige gebyrer.
              </p>
            </div>

            <div class="lg:col-span-4 lg:text-right">
              <a
                href="#kontakt"
                data-action="scroll-to"
                data-target="kontakt"
                class="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-soft)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <span>Få et uforpligtende bud</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderProcessChapter() {
  const steps = [
    {
      num: '01',
      title: 'Ærlig snak om hverdagen',
      text: 'Vi starter med, hvad der faktisk skal virke hos dig, og hvad dine kunder spørger om. Ingen lange workshops eller smarte buzzwords.',
    },
    {
      num: '02',
      title: 'Hurtig, klikbar prototype',
      text: 'I stedet for at tale i løse skitser får du hurtigt en levende version på et link, som du kan klikke rundt i på din egen telefon.',
    },
    {
      num: '03',
      title: 'Bygget med enkelt panel',
      text: 'Når design og tekst sidder i skabet, kobler jeg de rigtige data og eventuelt dit eget danske admin-panel på, så du selv har styringen.',
    },
    {
      num: '04',
      title: 'I drift uden låsning',
      text: 'Du ejer din kode og din side. Ingen dyre månedlige licenser for at få lov til at rette en åbningstid eller lægge et billede op.',
    },
  ];

  const antiList = [
    {
      title: 'Ingen tunge WordPress-temaer',
      text: 'Jeg lapper ikke på sløve skabeloner fyldt med plugins, der går i stykker ved næste opdatering.',
    },
    {
      title: 'Intet konsulentsnak',
      text: 'Du får lige ud besked på jævnt dansk, også hvis en enklere og billigere løsning giver bedre mening.',
    },
    {
      title: 'Ingen unødvendige abonnementer',
      text: 'Mindre sider behøver ikke koste flere tusinde kroner om året i faste systemgebyrer.',
    },
  ];

  return `
    <section
      id="tilgang"
      data-scroll-chapter="craft"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/45"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-8">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Sådan arbejder jeg
            </p>
            <h2
              data-reveal
              class="display-agency mt-3 text-3xl text-[var(--ink-primary)] sm:text-5xl"
            >
              Mindre støj. Mere tydelighed. Løsninger, der faktisk virker i praksis.
            </h2>
          </div>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-4">
            En enkel proces i fire trin, så du hele tiden kan følge med og mærke løsningen i hænderne undervejs.
          </p>
        </div>

        <!-- 4 konkrete arbejdstrin -->
        <div class="mt-12 grid gap-8 border-t border-[var(--border-subtle)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          ${steps
            .map(
              (step) => `
              <div data-reveal>
                <div class="text-xs font-bold text-[var(--accent-soft)]">${step.num}</div>
                <h3 class="mt-3 text-base font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                  ${escapeHtml(step.title)}
                </h3>
                <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  ${escapeHtml(step.text)}
                </p>
              </div>
            `
            )
            .join('')}
        </div>

        <!-- Tydelig kant: Det laver jeg ikke -->
        <div class="ui-card-radius mt-14 border border-[var(--border-strong)] bg-[var(--bg-base)] p-6 sm:p-8">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <h3 class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Det laver jeg ikke
            </h3>
            <span class="text-xs text-[var(--ink-muted)]">Klare linjer fra start</span>
          </div>

          <div class="mt-6 grid gap-6 lg:grid-cols-3">
            ${antiList
              .map(
                (item) => `
                <div>
                  <div class="text-sm font-bold text-[var(--ink-primary)]">
                    ${escapeHtml(item.title)}
                  </div>
                  <p class="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    ${escapeHtml(item.text)}
                  </p>
                </div>
              `
              )
              .join('')}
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
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <!-- Venstre: Fast 4:5 portræt (afbalanceret på mobil og tablet) -->
          <div class="lg:col-span-5">
            <div
              data-module-slot="about-portrait"
              class="stage-frame relative aspect-[4/5] w-full max-w-xs overflow-hidden sm:max-w-sm lg:max-w-md"
            >
              <img
                src="${escapeHtml(SITE_PROFILE.portrait)}"
                alt="Portræt af ${escapeHtml(SITE_PROFILE.name)}"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <!-- Højre: Ægte, personlig historie og fakta-liste -->
          <div class="lg:col-span-7">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Om mig · Bag skærmen
            </p>
            <h2
              data-reveal
              class="display-agency mt-3 text-3xl text-[var(--ink-primary)] sm:text-5xl"
            >
              Rødder i den virkelige verden frem for bureauverdenen.
            </h2>

            <p class="mt-6 text-base leading-relaxed text-[var(--ink-secondary)]">
              Jeg er selvlært bygger med baggrund i detailhandel, familielandbrug og teknik. Det betyder, at jeg ser en hjemmeside som et arbejdsredskab, ikke som et dyrt pynteprojekt. Når man ved, hvor travlt der er på gulvet eller i stalden, har man nul tålmodighed med langsomme systemer og smart konsulentsnak.
            </p>
            <p class="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              Jeg siger tingene lige ud, går op i ren og hurtig kode og trives bedst, når design og teknik løser et helt konkret problem. Uanset om du er en lokal erhvervsdrivende med brug for en ny side, eller en udvikler der kigger med i motorrummet, er målet det samme: enkelt håndværk, der bare virker.
            </p>

            <dl class="mt-9 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              <div class="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Base</dt>
                <dd class="text-sm font-semibold text-[var(--ink-primary)]">${escapeHtml(SITE_PROFILE.base)}</dd>
              </div>
              <div class="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Baggrund</dt>
                <dd class="text-sm font-semibold text-[var(--ink-primary)]">Detailhandel, familielandbrug og selvlært webudvikling</dd>
              </div>
              <div class="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt class="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Værktøjskasse</dt>
                <dd class="text-sm font-semibold text-[var(--ink-primary)]">HTML, CSS, JavaScript, Tailwind, Vite, Firebase, Cloudinary</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderContactChapter() {
  const email = CONTACT_CONFIG.email;
  const secondarySocials = SITE_PROFILE.socials
    .map(
      (social) => `
      <a
        href="${escapeHtml(social.url)}"
        target="_blank"
        rel="noreferrer"
        class="ui-control-radius inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <span>${escapeHtml(social.label)}</span>
        <span aria-hidden="true">&nearr;</span>
      </a>
    `
    )
    .join('');

  return `
    <section
      id="kontakt"
      data-scroll-chapter="contact"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/35"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div class="grid gap-12 lg:grid-cols-12 lg:items-stretch">
          <!-- Venstre: Direkte kontaktvej med e-mail øverst og tydelige sociale links under -->
          <div class="lg:col-span-5">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Kontakt
            </p>
            <h2
              data-reveal
              class="display-agency mt-4 text-3xl text-[var(--ink-primary)] sm:text-5xl"
            >
              Skal vi bygge noget, der
              <span class="text-[var(--accent)]">holder?</span>
            </h2>
            <p class="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
              Skriv helt uformelt, hvad du går og overvejer eller bøvler med. Det behøver hverken være en færdig kravspecifikation eller et pænt oplæg. Jeg vender hurtigt tilbage med et ærligt svar.
            </p>

            <!-- Direkte kontaktliste med E-mail øverst -->
            <dl class="mt-8 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              <div class="py-4">
                <dt class="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  E-mail
                </dt>
                <dd class="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="mailto:${escapeHtml(email)}"
                    class="text-sm font-bold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-soft)] sm:text-base"
                  >
                    ${escapeHtml(email)}
                  </a>
                  <button
                    type="button"
                    data-action="copy-email"
                    class="ui-control-radius cursor-pointer border border-[var(--border-strong)] bg-[var(--bg-base)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
                  >
                    Kopiér
                  </button>
                </dd>
              </div>
              <div class="py-4">
                <dt class="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Navn
                </dt>
                <dd class="mt-2 text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                  ${escapeHtml(SITE_PROFILE.name)}
                </dd>
              </div>
            </dl>

            <!-- Tydelige sociale links med skarpe kanter -->
            <div class="mt-6 flex flex-wrap items-center gap-2.5">
              ${secondarySocials}
            </div>
          </div>

          <!-- Højre: Stilren 3-felters kontaktformular klar til Formspree / Web3Forms -->
          <div class="flex lg:col-span-7">
            <form
              id="contact-form"
              novalidate
              class="ui-card-radius flex h-full w-full flex-col border border-[var(--border-subtle)] bg-[var(--bg-base)] p-6 sm:p-8"
            >
              <div class="mb-6 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <span class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
                  Send en hurtig besked
                </span>
                <span class="text-xs text-[var(--ink-muted)]">Svar inden for 24 timer</span>
              </div>

              <div class="flex flex-1 flex-col gap-5">
                <div class="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      for="contact-name"
                      class="mb-2 block text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-secondary)]"
                    >
                      Navn
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autocomplete="name"
                      placeholder="Dit navn"
                      class="ws-input"
                    />
                  </div>

                  <div>
                    <label
                      for="contact-reply"
                      class="mb-2 block text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-secondary)]"
                    >
                      E-mail eller telefon
                    </label>
                    <input
                      id="contact-reply"
                      name="contact"
                      type="text"
                      required
                      placeholder="din@mail.dk eller tlf. nr."
                      class="ws-input"
                    />
                  </div>
                </div>

                <div class="flex flex-1 flex-col">
                  <label
                    for="contact-message"
                    class="mb-2 block text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-secondary)]"
                  >
                    Kort om opgaven
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    placeholder="Fortæl kort hvad du vil bygge, eller hvad du har brug for hjælp til."
                    class="ws-input min-h-[120px] flex-1 resize-y"
                  ></textarea>
                </div>

                <div class="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    data-contact-submit
                    class="btn-primary px-6 py-3.5 text-xs"
                  >
                    <span>Send besked</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>
                  <p class="text-xs text-[var(--ink-muted)]">
                    Helt uforpligtende, intet nyhedsbrev.
                  </p>
                </div>

                <div
                  id="contact-feedback"
                  role="status"
                  aria-live="polite"
                  class="ui-control-radius hidden border px-4 py-3 text-sm"
                ></div>
              </div>
            </form>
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
  const featuredProjects = projects.filter((item) => item.featured !== false);

  const projectSections = featuredProjects
    .map((project, index) => {
      if (Array.isArray(project.beats) && project.beats.length > 0) {
        return renderBeatsProjectChapter(
          project,
          state.beatByProject[project.id] || 0,
          index
        );
      }

      return renderViewsProjectChapter(
        project,
        state.viewByProject[project.id] || 0,
        index
      );
    })
    .join('');

  return `
    <main>
      ${renderOpeningChapter()}
      <div id="arbejde" data-module-slot="work-stack">
        ${projectSections}
      </div>
      <div data-module-slot="skills-strip"></div>
      ${renderServicesChapter()}
      ${renderProcessChapter()}
      ${renderAboutChapter()}
      ${renderContactChapter()}
    </main>
  `;
}
