import { CONTACT_CONFIG, SITE_PROFILE } from './site.js';
import { escapeHtml } from './utils.js';
import {
  SERVICES_ITEMS,
  WORKBENCH_STEPS,
  FAQ_ITEMS,
  ABOUT_TRACK,
  ABOUT_PERSPECTIVES,
} from '../data/content.js';

function renderZoomHintBadge() {
  return `
    <button
      type="button"
      data-action="zoom-stage"
      aria-label="Forstør billede i fuld skærm"
      class="stage-zoom-hint"
    >
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M10 2h4v4M6 14H2v-4M14 2l-4.5 4.5M2 14l4.5-4.5" />
      </svg>
      <span>Forstør</span>
    </button>
  `;
}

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
          width="1600"
          height="1000"
          data-stage-zoomable="true"
          data-slide-index="${index}"
          data-active="${index === 0}"
          loading="${index === 0 ? 'eager' : 'lazy'}"
          decoding="async"
          class="showcase-slide h-full w-full object-cover object-top"
        />
      `
      )
      .join('');

    const slideTabs = slides
      .map(
        (slide, index) => `
        <button
          type="button"
          data-action="select-slide"
          data-showcase-id="${escapeHtml(showcaseId)}"
          data-slide-index="${index}"
          data-slide-label="${escapeHtml(slide.label || `Skærm ${index + 1}`)}"
          data-active="${index === 0}"
          aria-pressed="${index === 0}"
          class="manual-slide-btn"
        >
          ${String(index + 1).padStart(2, '0')} · ${escapeHtml(slide.label || `Skærm ${index + 1}`)}
        </button>
      `
      )
      .join('');

    return `
      <div
        data-showcase="${escapeHtml(showcaseId)}"
        data-slide-count="${slides.length}"
        data-current-slide="0"
        class="select-none"
      >
        <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
          ${slidesMarkup}
          ${renderZoomHintBadge()}
        </div>

        <div class="flex items-center justify-between gap-3 bg-[var(--bg-surface)] px-3.5 py-2.5 sm:px-5 sm:py-3">
          <div class="mobile-subtab-rail" role="group" aria-label="Skift mellem skærmbilleder">
            ${slideTabs}
          </div>
          <span data-showcase-counter class="hidden shrink-0 text-[11px] font-medium tabular-nums text-[var(--ink-muted)] md:inline">01 / ${String(slides.length).padStart(2, '0')}</span>
        </div>
      </div>
    `;
  }

  if (!media.src) return '';

  return `
    <div class="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-band)]">
      <img
        src="${escapeHtml(media.src)}"
        alt="${escapeHtml(media.alt || '')}"
        width="1600"
        height="1000"
        data-stage-zoomable="true"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover object-top"
      />
      ${renderZoomHintBadge()}
    </div>
  `;
}

function renderOpeningChapter() {
  return `
    <section
      id="top"
      data-scroll-chapter="opening"
      class="bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 pt-7 pb-5 sm:px-8 sm:pt-9 sm:pb-6 lg:pt-9 lg:pb-7">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <!-- Venstre: Stram, venstrestillet Hero -->
          <div class="lg:col-span-8">
            <h1
              data-hero-enter
              class="hero-sentence-headline max-w-3xl text-[clamp(2rem,4.1vw,3.35rem)] font-bold tracking-[-0.03em] text-[var(--ink-primary)]"
            >
              Gennemførte hjemmesider du selv kan opdatere.
            </h1>

            <p
              data-hero-enter
              class="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]"
            >
              Jeg bygger hurtige, troværdige hjemmesider til små virksomheder, tilpasset din forretning frem for en tung færdigskabelon. Du får dit eget danske admin-panel, så du selv kan rette priser, billeder og tekst uden faste bureau-abonnementer.
            </p>

            <div
              data-hero-enter
              class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <a
                href="#arbejde"
                data-action="scroll-to"
                data-target="arbejde"
                class="btn-primary px-5 py-2.5 text-[14px]"
              >
                Se projekter &darr;
              </a>
              <a
                href="#kontakt"
                data-action="scroll-to"
                data-target="kontakt"
                class="text-[14px] font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                Skriv en besked
              </a>
            </div>
          </div>

          <!-- Højre: Rolig 4-rækkes faktakolonne flugtet med toppen -->
          <dl
            data-hero-enter
            class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-4 lg:mt-1"
          >
            <div class="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt class="text-[var(--ink-muted)]">Fokus</dt>
              <dd class="text-right font-medium text-[var(--ink-primary)]">Små virksomheder</dd>
            </div>
            <div class="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt class="text-[var(--ink-muted)]">Leverance</dt>
              <dd class="text-right font-medium text-[var(--ink-primary)]">Hjemmeside og eget panel</dd>
            </div>
            <div class="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt class="text-[var(--ink-muted)]">Område</dt>
              <dd class="text-right font-medium text-[var(--ink-primary)]">Hele Danmark</dd>
            </div>
            <div class="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt class="text-[var(--ink-muted)]">Svar på mail</dt>
              <dd class="text-right font-medium text-[var(--ink-primary)]">Typisk samme dag</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  `;
}

export function renderBeatsStageContent(project, activeBeatIndex) {
  const beats = Array.isArray(project.beats) ? project.beats : [];
  const activeBeat = beats[activeBeatIndex] || beats[0];
  const hasBeforeAfter = Boolean(project.beforeImage && project.afterImage);

  if (hasBeforeAfter && activeBeatIndex === 0) {
    return `
      <div
        data-before-after-mount="true"
        data-before-src="${escapeHtml(project.beforeImage)}"
        data-after-src="${escapeHtml(project.afterImage)}"
        data-project-title="${escapeHtml(project.title)}"
      >
        <div class="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-band)]">
          <img
            src="${escapeHtml(project.afterImage)}"
            alt="${escapeHtml(project.afterImageAlt || project.title)}"
            width="1920"
            height="1200"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            class="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    `;
  }

  const media =
    activeBeat?.media ||
    (project.image ? { type: 'image', src: project.image, alt: project.afterImageAlt || project.title } : null);

  return `
    <div>
      ${renderMediaContent(media, `project-${project.id}-beat-${activeBeatIndex}`)}
    </div>
  `;
}

export function renderViewsStageContent(project, activeViewIndex) {
  const views = Array.isArray(project.views) ? project.views : [];
  const flatSlides = views.flatMap((view) =>
    Array.isArray(view.slides) && view.slides.length > 0 ? view.slides : [view]
  );
  const clampedIndex = Math.max(0, Math.min(flatSlides.length - 1, activeViewIndex || 0));
  const activeSlide = flatSlides[clampedIndex] || {
    src: project.image,
    alt: project.title,
    label: project.title,
  };

  const singleRowTabs = flatSlides
    .map(
      (slide, index) => `
      <button
        type="button"
        data-action="select-project-view"
        data-project-id="${escapeHtml(project.id)}"
        data-view-index="${index}"
        data-slide-src="${escapeHtml(slide.src)}"
        data-slide-alt="${escapeHtml(slide.alt || slide.label || project.title)}"
        data-slide-label="${escapeHtml(slide.label || `Visning ${index + 1}`)}"
        data-active="${index === clampedIndex}"
        aria-pressed="${index === clampedIndex}"
        class="manual-slide-btn"
      >
        ${String(index + 1).padStart(2, '0')} · ${escapeHtml(slide.label || `Visning ${index + 1}`)}
      </button>
    `
    )
    .join('');

  return `
    <div class="select-none" data-views-stage="true" data-current-view="${clampedIndex}">
      <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
        <img
          src="${escapeHtml(activeSlide.src)}"
          alt="${escapeHtml(activeSlide.alt || project.title)}"
          width="1440"
          height="900"
          data-stage-zoomable="true"
          loading="lazy"
          decoding="async"
          class="stage-swap-enter h-full w-full object-cover object-top"
        />
        ${renderZoomHintBadge()}
      </div>

      <div class="flex items-center justify-between gap-3 bg-[var(--bg-surface)] px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div class="mobile-subtab-rail" role="group" aria-label="Skift mellem visninger på ${escapeHtml(project.title)}">
          ${singleRowTabs}
        </div>
        <span data-views-counter class="hidden shrink-0 text-[11px] font-medium tabular-nums text-[var(--ink-muted)] md:inline">
          ${String(clampedIndex + 1).padStart(2, '0')} / ${String(flatSlides.length).padStart(2, '0')}
        </span>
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

function renderBeatsProjectChapter(project, activeBeatIndex) {
  const beats = Array.isArray(project.beats) ? project.beats : [];

  const activeBeat = beats[activeBeatIndex] || beats[0];

  const mobileBeatTabsMarkup = beats
    .map((beat, beatIndex) => {
      const isActive = beatIndex === activeBeatIndex;
      const shortLabels = ['Før', 'Ny side', 'Admin'];
      const shortLabel = shortLabels[beatIndex] || beat.title;
      return `
        <button
          type="button"
          data-action="select-beat"
          data-beat-index="${beatIndex}"
          data-mobile-beat-tab="${beatIndex}"
          data-project-id="${escapeHtml(project.id)}"
          data-active="${isActive}"
          aria-pressed="${isActive}"
          class="mobile-beat-tab"
        >
          ${escapeHtml(beat.step)} ${escapeHtml(shortLabel)}
        </button>
      `;
    })
    .join('');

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
            class="flex h-full w-full cursor-pointer flex-col justify-between p-4 text-left sm:p-5"
          >
            <div>
              <span class="text-xs font-semibold tabular-nums text-[var(--accent)]">${escapeHtml(beat.step)}</span>
              <h4 class="mt-1.5 text-[15px] font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                ${escapeHtml(beat.title)}
              </h4>
              <p class="mt-1 text-xs leading-snug text-[var(--ink-secondary)]">
                ${escapeHtml(beat.teaser || beat.text)}
              </p>
            </div>

            <div class="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2 text-[11px] font-medium">
              <span class="beat-cue-inactive">
                <span>Vis trin</span>
                <span aria-hidden="true">&rarr;</span>
              </span>
              <span class="beat-cue-active">
                <span>Valgt visning</span>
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
      class="py-6 sm:py-8 lg:py-10"
    >
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="work-case-card p-5 sm:p-8 lg:p-9">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-xs font-semibold text-[var(--accent)]">
                ${escapeHtml(project.number)} · ${escapeHtml(project.label)} · ${escapeHtml(project.year)}
              </p>
              <h3 class="heading-agency mt-1.5 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.25rem]">
                ${escapeHtml(project.title)}
              </h3>
            </div>

            <div class="text-left text-xs text-[var(--ink-muted)] sm:text-right">
              <div>${escapeHtml(project.category || project.label)}</div>
              <div class="mt-0.5 font-medium text-[var(--ink-secondary)]">${escapeHtml(project.status)}</div>
            </div>
          </div>

          <p class="mt-3.5 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            ${escapeHtml(project.headline)}
          </p>

          <div class="mt-6">
            <div
              id="project-stage-${escapeHtml(project.id)}"
              data-project-stage="${escapeHtml(project.id)}"
              ${getStageSlotAttrs(project)}
              class="work-stage-frame overflow-hidden"
            >
              ${renderBeatsStageContent(project, activeBeatIndex)}
            </div>

            <!-- Mobil (< 768px): Kompakt enkelt-rækkes 3-trins skifter + aktiv beskrivelse -->
            <div class="mt-3 md:hidden">
              <div class="grid grid-cols-3 gap-1 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-band)] p-1" role="group" aria-label="Skift mellem projekttrin">
                ${mobileBeatTabsMarkup}
              </div>
              <p
                data-mobile-beat-desc="${escapeHtml(project.id)}"
                class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
              >
                ${escapeHtml(activeBeat?.teaser || activeBeat?.text || '')}
              </p>
            </div>

            <!-- Desktop (>= 768px): 3-kolonne trin-kort -->
            <div class="mt-4 hidden gap-3 md:grid md:grid-cols-3">
              ${beatsMarkup}
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <p class="text-xs text-[var(--ink-muted)]">
                ${escapeHtml(project.role)}
              </p>

              <div class="flex flex-wrap gap-2.5">
                ${
                  project.links?.live
                    ? `
                    <a
                      href="${escapeHtml(project.links.live)}"
                      target="_blank"
                      rel="noreferrer"
                      class="btn-primary px-4 py-2.5 text-[13px]"
                    >
                      ${escapeHtml(project.links.liveLabel || 'Besøg side')} &nearr;
                    </a>
                  `
                    : ''
                }
                <button
                  type="button"
                  data-action="open-process"
                  data-project-id="${escapeHtml(project.id)}"
                  class="btn-secondary px-4 py-2.5 text-[13px]"
                >
                  Læs processen
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderViewsProjectChapter(project, activeViewIndex) {
  return `
    <section
      id="${escapeHtml(project.id)}"
      data-scroll-chapter="project-case"
      data-project-id="${escapeHtml(project.id)}"
      class="py-6 sm:py-8 lg:py-10"
    >
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="work-case-card p-5 sm:p-8 lg:p-9">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-xs font-semibold text-[var(--accent)]">
                ${escapeHtml(project.number)} · ${escapeHtml(project.label)} · ${escapeHtml(project.year)}
              </p>
              <h3 class="heading-agency mt-1.5 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.25rem]">
                ${escapeHtml(project.title)}
              </h3>
            </div>

            <div class="text-left text-xs text-[var(--ink-muted)] sm:text-right">
              <div>Type</div>
              <div class="mt-0.5 font-medium text-[var(--ink-secondary)]">${escapeHtml(project.category)}</div>
            </div>
          </div>

          <p class="mt-3.5 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            ${escapeHtml(project.headline)}
          </p>

          <div class="mt-6">
            <div
              id="project-stage-${escapeHtml(project.id)}"
              data-project-stage="${escapeHtml(project.id)}"
              ${getStageSlotAttrs(project)}
              class="work-stage-frame overflow-hidden"
            >
              ${renderViewsStageContent(project, activeViewIndex)}
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <p class="text-xs text-[var(--ink-muted)]">
                ${escapeHtml(project.role)}
              </p>

              <div class="flex shrink-0 flex-wrap gap-2.5">
                ${
                  project.links?.live
                    ? `
                    <a
                      href="${escapeHtml(project.links.live)}"
                      target="_blank"
                      rel="noreferrer"
                      class="btn-primary px-4 py-2.5 text-[13px]"
                    >
                      ${escapeHtml(project.links.liveLabel || 'Prøv live-demo')} &nearr;
                    </a>
                  `
                    : ''
                }
                <button
                  type="button"
                  data-action="open-process"
                  data-project-id="${escapeHtml(project.id)}"
                  class="btn-secondary px-4 py-2.5 text-[13px]"
                >
                  Læs processen
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderServicesChapter() {
  const rowsMarkup = SERVICES_ITEMS.map(
    (item) => `
      <article class="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7">
        <div class="sm:col-span-2">
          <span class="text-xs font-semibold tabular-nums text-[var(--ink-muted)]">${escapeHtml(item.num)}</span>
        </div>
        <div class="sm:col-span-10">
          <h3 class="text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-xl">
            ${escapeHtml(item.title)}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
            ${escapeHtml(item.description)}
          </p>
          ${
            item.highlight
              ? `<p class="mt-2.5 text-[13px] leading-relaxed text-[var(--ink-secondary)]">${escapeHtml(item.highlight)}</p>`
              : ''
          }
        </div>
      </article>
    `
  ).join('');

  return `
    <section
      id="ydelser"
      data-scroll-chapter="services"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <!-- Fastlåst venstre kolonne -->
          <div class="lg:sticky lg:top-[104px] lg:col-span-4 lg:self-start">
            <p class="text-xs font-semibold text-[var(--accent)]">
              Ydelser
            </p>
            <h2 class="heading-agency mt-2 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.15rem]">
              Hvad jeg bygger, og hvad jeg dropper.
            </h2>
            <p class="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              Jeg arbejder alene uden sælgere, projektledere og dyr kontorhusleje. Derfor snakker du direkte med mig og får en fast pris på skrift uden binding.
            </p>
            <div class="mt-6">
              <a
                href="#kontakt"
                data-action="scroll-to"
                data-target="kontakt"
                class="btn-primary px-5 py-2.5 text-[13px]"
              >
                Fortæl hvad du bøvler med &rarr;
              </a>
            </div>
          </div>

          <!-- Åben redaktionel liste med 1px linjer -->
          <div class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-8">
            ${rowsMarkup}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderProcessChapter() {
  const staticStepsMarkup = WORKBENCH_STEPS.map(
    (step) => `
      <div class="flex flex-col pt-5 lg:pt-0">
        <div class="flex items-baseline justify-between gap-2 text-xs">
          <span class="font-semibold tabular-nums text-[var(--accent)]">${escapeHtml(step.num)}</span>
          <span class="text-[var(--ink-muted)]">${escapeHtml(step.timeframe)}</span>
        </div>
        <h3 class="mt-2.5 text-base font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
          ${escapeHtml(step.tabLabel)}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          ${escapeHtml(step.shortText || step.text)}
        </p>
      </div>
    `
  ).join('');

  return `
    <section
      id="tilgang"
      data-scroll-chapter="craft"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-band)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div class="max-w-3xl">
          <p class="text-xs font-semibold text-[var(--accent)]">
            Sådan arbejder jeg
          </p>
          <h2 class="heading-agency mt-2 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.25rem]">
            Fra første snak til færdig side.
          </h2>
        </div>

        <!-- Del A: Statisk 4-kolonne oversigt med 1px linjer -->
        <div class="mt-10 grid gap-6 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:divide-x lg:divide-[var(--border-subtle)]">
          ${staticStepsMarkup}
        </div>

        <!-- Del B: Eneste interaktive proces-bevis (live dansk CMS split-screen demo) -->
        <div class="mt-12 overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[#FFFFFF] shadow-[0_2px_14px_rgba(21,22,24,0.04)]">
          <div class="border-b border-[var(--border-subtle)] px-5 py-4 sm:px-7">
            <div class="flex items-center justify-between gap-3">
              <span class="text-xs font-semibold text-[var(--accent)]">03 · Eget panel</span>
              <span
                data-demo-status-feedback
                aria-live="polite"
                class="shrink-0 rounded-full border border-[#166534]/30 bg-[#166534]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#166534] opacity-0 transition-opacity duration-200"
              >
                Opdateret
              </span>
            </div>
            <h3 class="mt-1 text-base font-bold text-[var(--ink-primary)]">
              Prøv hvordan et dansk admin-panel opdaterer forsiden
            </h3>
          </div>

          <div class="grid divide-y divide-[var(--border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0">
            <!-- Venstre: Redigering -->
            <div class="flex flex-col gap-4 p-5 sm:p-7">
              <div class="flex items-center justify-between gap-2">
                <div class="text-xs font-semibold text-[var(--accent)]">
                  Prøv selv: Ret din forside her
                </div>
                <button
                  type="button"
                  data-action="reset-cms-demo"
                  class="text-[11px] font-semibold text-[var(--ink-muted)] underline decoration-[var(--border-strong)] underline-offset-2 transition-colors hover:text-[var(--ink-primary)]"
                >
                  Nulstil
                </button>
              </div>

              <!-- 1. Forsidebesked -->
              <div>
                <label for="wb-cms-input" class="block text-xs font-semibold text-[var(--ink-secondary)]">
                  Dagens besked på forsiden
                </label>
                <input
                  id="wb-cms-input"
                  type="text"
                  maxlength="46"
                  value="Stalddørssalg lørdag kl. 10-14"
                  data-cms-headline-input
                  class="ws-input mt-1.5"
                />
              </div>

              <!-- 2. Butiksstatus -->
              <button
                type="button"
                data-action="toggle-demo-status"
                aria-pressed="true"
                class="demo-status-switch flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-base)] px-3.5 py-2 text-left transition-colors hover:border-[#166534]"
              >
                <span class="min-w-0">
                  <span class="block text-[11px] text-[var(--ink-muted)]">Gårdbutik-status</span>
                  <span class="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
                    <span data-demo-status-dot class="inline-block h-2 w-2 rounded-full bg-[#166534]"></span>
                    <span data-demo-status-text>Åben</span>
                  </span>
                </span>
                <span class="demo-switch-track" aria-hidden="true">
                  <span class="demo-switch-thumb"></span>
                </span>
              </button>

              <!-- 3. Priser & lager på 2 varer -->
              <div class="border-t border-[var(--border-subtle)] pt-3.5">
                <div class="text-xs font-semibold text-[var(--ink-secondary)]">
                  Priser og lagerstatus
                </div>
                <div class="mt-2 space-y-2">
                  <div class="flex items-center justify-between gap-2 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-2">
                    <label for="cms-price-0" class="min-w-0 flex-1 truncate text-xs font-semibold text-[var(--ink-primary)]">
                      Kødkasse 10 kg
                    </label>
                    <div class="flex shrink-0 items-center gap-1.5">
                      <input
                        id="cms-price-0"
                        type="number"
                        min="0"
                        max="99999"
                        step="5"
                        value="1250"
                        data-cms-price-input="0"
                        aria-label="Pris på Kødkasse 10 kg i kr."
                        class="w-[74px] rounded-[6px] border border-[var(--border-strong)] bg-[#FFFFFF] px-2 py-1 text-right text-xs font-semibold tabular-nums text-[var(--ink-primary)]"
                      />
                      <span class="text-[11px] text-[var(--ink-muted)]">kr.</span>
                      <button
                        type="button"
                        data-action="toggle-cms-item"
                        data-item-index="0"
                        aria-pressed="false"
                        class="cms-item-sold-btn"
                      >
                        På lager
                      </button>
                    </div>
                  </div>

                  <div class="flex items-center justify-between gap-2 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-2">
                    <label for="cms-price-1" class="min-w-0 flex-1 truncate text-xs font-semibold text-[var(--ink-primary)]">
                      Hakket oksekød 500 g
                    </label>
                    <div class="flex shrink-0 items-center gap-1.5">
                      <input
                        id="cms-price-1"
                        type="number"
                        min="0"
                        max="99999"
                        step="5"
                        value="95"
                        data-cms-price-input="1"
                        aria-label="Pris på Hakket oksekød 500 g i kr."
                        class="w-[74px] rounded-[6px] border border-[var(--border-strong)] bg-[#FFFFFF] px-2 py-1 text-right text-xs font-semibold tabular-nums text-[var(--ink-primary)]"
                      />
                      <span class="text-[11px] text-[var(--ink-muted)]">kr.</span>
                      <button
                        type="button"
                        data-action="toggle-cms-item"
                        data-item-index="1"
                        aria-pressed="false"
                        class="cms-item-sold-btn"
                      >
                        På lager
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 4. Skift forsidebillede -->
              <div class="border-t border-[var(--border-subtle)] pt-3.5">
                <div class="text-xs font-semibold text-[var(--ink-secondary)]">
                  Skift forsidebillede
                </div>
                <div class="mt-2 grid grid-cols-3 gap-2" role="group" aria-label="Vælg forsidebillede i demo">
                  <button
                    type="button"
                    data-action="select-cms-photo"
                    data-photo-src="./media/cms-farm-1.jpg"
                    data-photo-alt="Galloway-kvæg på grøn vestjysk eng i morgensol"
                    data-active="true"
                    aria-pressed="true"
                    class="cms-photo-btn"
                  >
                    <img src="./media/cms-farm-1.jpg" alt="Kvæg på engen" width="960" height="540" loading="lazy" decoding="async" class="h-full w-full object-cover" />
                  </button>
                  <button
                    type="button"
                    data-action="select-cms-photo"
                    data-photo-src="./media/cms-farm-2.jpg"
                    data-photo-alt="Gårdbutiksdisk med kødpakker, friske æg og sæsonvarer"
                    data-active="false"
                    aria-pressed="false"
                    class="cms-photo-btn"
                  >
                    <img src="./media/cms-farm-2.jpg" alt="Gårdbutik og varer" width="960" height="540" loading="lazy" decoding="async" class="h-full w-full object-cover" />
                  </button>
                  <button
                    type="button"
                    data-action="select-cms-photo"
                    data-photo-src="./media/cms-farm-3.jpg"
                    data-photo-alt="Vestjysk landskab og hvidkalket gård i eftermiddagssol"
                    data-active="false"
                    aria-pressed="false"
                    class="cms-photo-btn"
                  >
                    <img src="./media/cms-farm-3.jpg" alt="Gården og markerne" width="960" height="540" loading="lazy" decoding="async" class="h-full w-full object-cover" />
                  </button>
                </div>
              </div>
            </div>

            <!-- Højre: Mini-butiksforside der opdaterer live -->
            <div class="flex flex-col justify-center bg-[var(--bg-band)]/60 p-4 sm:p-6">
              <div class="overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-base)] shadow-[0_2px_10px_rgba(21,22,24,0.05)]">
                <!-- Mini-site header -->
                <div class="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[#FFFFFF] px-3.5 py-2.5 sm:px-4">
                  <span class="text-xs font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                    Skovbryn Gårdbutik
                  </span>
                  <div class="flex items-center gap-3 text-[11px] font-medium text-[var(--ink-muted)]">
                    <span>Gårdbutik</span>
                    <span class="hidden sm:inline">Kødkasser</span>
                    <span>Kontakt</span>
                  </div>
                </div>

                <!-- Live forsidebillede -->
                <div class="relative aspect-[16/7] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
                  <img
                    data-cms-live-photo
                    src="./media/cms-farm-1.jpg"
                    alt="Galloway-kvæg på grøn vestjysk eng i morgensol"
                    width="960"
                    height="540"
                    loading="lazy"
                    decoding="async"
                    class="h-full w-full object-cover transition-opacity duration-200"
                  />
                </div>

                <!-- Varmt papir-opslagsbånd + live varekort -->
                <div class="p-4 sm:p-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] font-medium text-[var(--ink-muted)]">
                      Aktuelt på gården
                    </span>
                    <span
                      data-cms-live-badge
                      data-sold-out="false"
                      class="wb-live-badge inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    >
                      <span class="wb-live-badge-dot h-1.5 w-1.5 rounded-full"></span>
                      <span data-cms-live-badge-text>Åben i dag</span>
                    </span>
                  </div>

                  <p
                    data-cms-live-headline
                    class="mt-2 text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--ink-primary)] sm:text-xl"
                  >
                    Stalddørssalg lørdag kl. 10-14
                  </p>

                  <!-- Live vareliste -->
                  <div class="mt-3.5 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] bg-[#FFFFFF] px-3">
                    <div data-cms-live-item="0" class="flex items-center justify-between gap-2 py-2.5 text-xs">
                      <span data-cms-live-item-name="0" class="font-semibold text-[var(--ink-primary)]">Kødkasse 10 kg</span>
                      <div class="flex items-center gap-2">
                        <span data-cms-live-price="0" class="font-bold tabular-nums text-[var(--ink-primary)]">1.250 kr.</span>
                        <span data-cms-live-stock="0" class="rounded-full bg-[#166534]/10 px-2 py-0.5 text-[10px] font-semibold text-[#166534]">På lager</span>
                      </div>
                    </div>
                    <div data-cms-live-item="1" class="flex items-center justify-between gap-2 py-2.5 text-xs">
                      <span data-cms-live-item-name="1" class="font-semibold text-[var(--ink-primary)]">Hakket oksekød 500 g</span>
                      <div class="flex items-center gap-2">
                        <span data-cms-live-price="1" class="font-bold tabular-nums text-[var(--ink-primary)]">95 kr.</span>
                        <span data-cms-live-stock="1" class="rounded-full bg-[#166534]/10 px-2 py-0.5 text-[10px] font-semibold text-[#166534]">På lager</span>
                      </div>
                    </div>
                  </div>

                  <div class="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
                    <span>Afhentning direkte ved stalden</span>
                    <a
                      href="https://filip1809.github.io/skovbryn-gaardbutik/"
                      target="_blank"
                      rel="noreferrer"
                      class="font-semibold text-[var(--accent)] underline decoration-[var(--border-strong)] underline-offset-2 hover:decoration-[var(--accent)]"
                    >
                      Prøv hele Skovbryn-panelet &nearr;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAboutChapter() {
  const trackMarkup = ABOUT_TRACK.map(
    (step, index) => `
      <div class="pt-4 sm:pt-0">
        <div class="text-xs font-semibold tabular-nums text-[var(--ink-muted)]">${String(index + 1).padStart(2, '0')}</div>
        <div class="mt-1 text-sm font-bold text-[var(--ink-primary)]">${escapeHtml(step.title)}</div>
        <p class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
          ${escapeHtml(step.text)}
        </p>
      </div>
    `
  ).join('');

  const tabButtonsMarkup = ABOUT_PERSPECTIVES.map(
    (tab, index) => `
      <button
        type="button"
        role="tab"
        id="about-tab-${escapeHtml(tab.id)}"
        aria-selected="${index === 0}"
        aria-controls="about-panel-${escapeHtml(tab.id)}"
        tabindex="${index === 0 ? '0' : '-1'}"
        data-action="select-about-tab"
        data-about-tab="${escapeHtml(tab.id)}"
        data-active="${index === 0}"
        class="about-underline-tab pb-2.5 text-sm font-semibold"
      >
        ${escapeHtml(tab.label)}
      </button>
    `
  ).join('');

  const tabPanelsMarkup = ABOUT_PERSPECTIVES.map(
    (tab, index) => `
      <div
        id="about-panel-${escapeHtml(tab.id)}"
        role="tabpanel"
        aria-labelledby="about-tab-${escapeHtml(tab.id)}"
        data-about-panel="${escapeHtml(tab.id)}"
        class="about-tab-panel pt-5 ${index === 0 ? '' : 'hidden'}"
      >
        <h3 class="text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
          ${escapeHtml(tab.headline)}
        </h3>
        <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
          ${escapeHtml(tab.body)}
        </p>
        ${
          Array.isArray(tab.points) && tab.points.length > 0
            ? `<dl class="mt-5 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                ${tab.points
                  .map(
                    (pt) => `
                    <div class="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                      <dt class="text-xs font-semibold text-[var(--ink-primary)] sm:col-span-4">${escapeHtml(pt.title)}</dt>
                      <dd class="text-xs leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">${escapeHtml(pt.text)}</dd>
                    </div>
                  `
                  )
                  .join('')}
              </dl>`
            : ''
        }
      </div>
    `
  ).join('');

  return `
    <section
      id="om-mig"
      data-scroll-chapter="about"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <!-- Venstre: Rent, statisk 4:5 portræt -->
          <div class="lg:col-span-5">
            <figure
              data-module-slot="about-portrait"
              class="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-band)] sm:max-w-sm lg:max-w-md"
            >
              <img
                src="${escapeHtml(SITE_PROFILE.portrait)}"
                alt="Portræt af ${escapeHtml(SITE_PROFILE.name)}, freelance webudvikler"
                width="960"
                height="1200"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover object-top"
              />
            </figure>
          </div>

          <!-- Højre: Åben redaktionel kolonne uden bokse og pills -->
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold text-[var(--accent)]">
              Om mig
            </p>
            <h2 class="heading-agency mt-2 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.25rem]">
              Rødder i praksis, ikke et webbureau.
            </h2>

            <!-- 3-kolonne baggrund delt af 1px linjer -->
            <div class="mt-7 grid gap-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-5 sm:grid-cols-3 sm:gap-6 sm:divide-y-0">
              ${trackMarkup}
            </div>

            <!-- Underline-tab toggle (Kort sagt / Lidt mere nørdet) -->
            <div class="mt-7" data-about-switcher>
              <div
                role="tablist"
                aria-label="Vælg beskrivelse i Om mig"
                class="flex items-center gap-6 border-b border-[var(--border-subtle)]"
              >
                ${tabButtonsMarkup}
              </div>

              ${tabPanelsMarkup}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFaqChapter() {
  const faqItemsMarkup = FAQ_ITEMS.map(
    (item) => `
      <div class="faq-item border-b border-[var(--border-subtle)]" data-faq-item="${escapeHtml(item.id)}" data-open="false">
        <button
          type="button"
          data-action="toggle-faq"
          data-faq-id="${escapeHtml(item.id)}"
          aria-expanded="false"
          aria-controls="faq-panel-${escapeHtml(item.id)}"
          class="flex min-h-[58px] w-full items-center justify-between gap-4 py-4 text-left"
        >
          <span class="text-[15px] font-semibold text-[var(--ink-primary)] sm:text-base">
            ${escapeHtml(item.question)}
          </span>
          <span class="faq-icon inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--ink-secondary)]" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
              <path d="M8 3.25v9.5M3.25 8h9.5" />
            </svg>
          </span>
        </button>
        <div
          id="faq-panel-${escapeHtml(item.id)}"
          class="faq-panel-wrap"
        >
          <div class="overflow-hidden">
            <p class="pb-5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              ${escapeHtml(item.answer)}
            </p>
          </div>
        </div>
      </div>
    `
  ).join('');

  return `
    <section
      id="faq"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div class="lg:col-span-4">
            <p class="text-xs font-semibold text-[var(--accent)]">
              Ofte stillede spørgsmål
            </p>
            <h2 class="heading-agency mt-2 text-2xl text-[var(--ink-primary)] sm:text-3xl">
              Spørgsmål om pris, tid og ejerskab.
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              De spørgsmål jeg oftest får, før vi går i gang.
            </p>
          </div>

          <div class="border-t border-[var(--border-subtle)] lg:col-span-8">
            ${faqItemsMarkup}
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
        class="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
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
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-band)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <!-- Venstre: Åben redaktionel kontaktkolonne (intet ydre kort) -->
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold text-[var(--accent)]">
              Kontakt
            </p>
            <h2 class="heading-agency mt-2 text-3xl text-[var(--ink-primary)] sm:text-4xl">
              Skal vi se på din hjemmeside?
            </h2>
            <p class="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              Skriv helt uformelt, hvad du går og overvejer eller bøvler med. Det behøver hverken være en færdig plan eller et langt oplæg. Foretrækker du en hurtig snak, så læg bare dit telefonnummer i formularen, så ringer jeg dig op.
            </p>

            <dl class="mt-7 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              <div class="py-4">
                <dt class="text-xs text-[var(--ink-muted)]">E-mail</dt>
                <dd class="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="mailto:${escapeHtml(email)}"
                    class="text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)] sm:text-base"
                  >
                    ${escapeHtml(email)}
                  </a>
                  <button
                    type="button"
                    data-action="copy-email"
                    class="ui-control-radius inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 border border-[var(--border-strong)] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>Kopiér e-mail</span>
                  </button>
                </dd>
              </div>
              <div class="py-4">
                <dt class="text-xs text-[var(--ink-muted)]">Navn</dt>
                <dd class="mt-1.5 text-sm font-medium text-[var(--ink-primary)]">
                  ${escapeHtml(SITE_PROFILE.name)}
                </dd>
              </div>
            </dl>

            <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              ${secondarySocials}
            </div>
          </div>

          <!-- Højre: Én ren #FFFFFF formular-container -->
          <div class="lg:col-span-7">
            <form
              id="contact-form"
              novalidate
              class="ui-card-radius flex w-full flex-col border border-[var(--border-subtle)] bg-[#FFFFFF] p-6 sm:p-8"
            >
              <div class="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <span class="text-xs font-semibold text-[var(--ink-primary)]">Send en hurtig besked</span>
                <span class="text-xs text-[var(--ink-muted)]">Typisk svar samme dag</span>
              </div>

              <div class="flex flex-col gap-4">
                <div class="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      for="contact-name"
                      class="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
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
                      class="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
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

                <div>
                  <label
                    for="contact-message"
                    class="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
                  >
                    Kort om opgaven
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    placeholder="Fortæl kort hvad du har brug for hjælp til, eller indsæt et link til din nuværende side."
                    class="ws-input min-h-[120px] resize-y"
                  ></textarea>
                </div>

                <div class="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    data-contact-submit
                    class="btn-primary px-5 py-3 text-[13px]"
                  >
                    Send besked &rarr;
                  </button>
                  <p class="text-xs text-[var(--ink-muted)]">
                    Ingen binding og intet nyhedsbrev.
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
      <footer class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-[var(--ink-muted)] sm:px-8">
          <span>&copy; 2026 ${escapeHtml(SITE_PROFILE.name)}</span>
          <a
            href="#top"
            data-action="scroll-to"
            data-target="top"
            class="font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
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
    .map((project) => {
      if (Array.isArray(project.beats) && project.beats.length > 0) {
        return renderBeatsProjectChapter(
          project,
          state.beatByProject[project.id] || 0
        );
      }

      return renderViewsProjectChapter(
        project,
        state.viewByProject[project.id] || 0
      );
    })
    .join('');

  const projectJumpBar = featuredProjects
    .map(
      (project) => `
      <a
        href="#${escapeHtml(project.id)}"
        data-action="scroll-to"
        data-target="${escapeHtml(project.id)}"
        data-work-jump="${escapeHtml(project.id)}"
        class="work-jump-link inline-flex min-h-[36px] items-center gap-1.5 border-b border-[var(--border-strong)] pb-0.5 text-xs font-semibold hover:border-[var(--accent)]"
      >
        <span class="text-[11px] font-semibold tabular-nums text-[var(--accent)]">${escapeHtml(project.number)}</span>
        <span>${escapeHtml(project.title)}</span>
        <span aria-hidden="true" class="text-[var(--ink-muted)]">&darr;</span>
      </a>
    `
    )
    .join('');

  return `
    <main>
      ${renderOpeningChapter()}
      <div id="arbejde" data-module-slot="work-stack" class="border-t border-[var(--border-subtle)] bg-[var(--bg-band)]/55 pt-8 pb-8 sm:pt-10 sm:pb-10">
        <div class="mx-auto flex max-w-6xl flex-col gap-3 px-5 pb-2 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-3">
          <div>
            <p class="text-xs font-semibold text-[var(--accent)]">
              Udvalgte projekter
            </p>
            <h2 class="heading-agency mt-1 text-2xl text-[var(--ink-primary)] sm:text-3xl">
              En kundeside og en live-demo.
            </h2>
          </div>
          <nav aria-label="Hop mellem projekter" class="flex flex-wrap gap-x-5 gap-y-2">
            ${projectJumpBar}
          </nav>
        </div>
        ${projectSections}
      </div>
      ${renderServicesChapter()}
      ${renderProcessChapter()}
      ${renderAboutChapter()}
      ${renderFaqChapter()}
      ${renderContactChapter()}
    </main>
  `;
}
