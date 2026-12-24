import { CONTACT_CONFIG, SITE_PROFILE } from './site.js';
import { escapeHtml, renderRollLabel } from './utils.js';
import {
  SERVICES_ITEMS,
  WORKBENCH_STEPS,
  FAQ_ITEMS,
  ABOUT_TRACK,
  ABOUT_PERSPECTIVES,
} from '../data/content.js';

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
      class="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div data-module-slot="hero-ambient" aria-hidden="true"></div>

      <div class="relative z-10 mx-auto my-auto flex max-w-5xl flex-col items-center justify-center px-5 pt-16 pb-8 text-center sm:px-8 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-8">
        <p
          data-reveal
          data-hero-enter
          class="inline-flex items-center gap-2 text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)]"
        >
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
          <span>Filip Damsgaard · Webudvikler</span>
        </p>

        <h1
          data-reveal
          data-hero-enter
          class="hero-sentence-headline mt-6 max-w-4xl text-[clamp(2.15rem,4.7vw,3.95rem)] font-extrabold tracking-[-0.035em] text-[var(--ink-primary)]"
        >
          En hjemmeside burde være nemmere at opdatere end et
          <em class="font-bold italic text-[var(--accent-soft)]">regneark</em>.
        </h1>

        <div
          data-reveal
          data-hero-enter
          class="mt-10 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
        >
          <a
            href="#arbejde"
            data-action="scroll-to"
            data-target="arbejde"
            class="btn-primary w-full px-6 py-3.5 text-xs sm:w-auto"
          >
            ${renderRollLabel('Se udvalgt arbejde', '&darr;')}
          </a>
          <a
            href="#ydelser"
            data-action="scroll-to"
            data-target="ydelser"
            class="btn-secondary w-full bg-[var(--bg-surface)]/65 px-6 py-3.5 text-xs sm:w-auto"
          >
            ${renderRollLabel('Sådan hjælper jeg')}
          </a>
        </div>
      </div>

      <!-- Generisk slot klar til det glidende billedbånd i Fase 3, Trin 3 -->
      <div data-module-slot="top-strip"></div>
    </section>
  `;
}

function renderStatementChapter() {
  return `
    <section
      id="statement"
      data-scroll-chapter="statement"
      class="bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-28 lg:py-36">
        <p
          data-scroll-reveal-text
          class="text-2xl font-bold leading-[1.32] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem]"
        >
          En god hjemmeside skal ikke bare se pæn ud. Den skal være nem at rette i hverdagen, hurtig på mobilen og bygget uden faste abonnementer.
        </p>
      </div>
    </section>
  `;
}

export function renderBeatsStageContent(project, activeBeatIndex) {
  const beats = Array.isArray(project.beats) ? project.beats : [];
  const activeBeat = beats[activeBeatIndex] || beats[0];
  const hasBeforeAfter = Boolean(project.beforeImage && project.afterImage);

  // Trin 01 ("Udgangspunktet") på Damsgaard Galloway monterer interaktiv Før/Efter-skyder
  if (hasBeforeAfter && activeBeatIndex === 0) {
    return `
      <div
        data-before-after-mount="true"
        data-before-src="${escapeHtml(project.beforeImage)}"
        data-after-src="${escapeHtml(project.afterImage)}"
        data-project-title="${escapeHtml(project.title)}"
      >
        <div class="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-base)]">
          <img
            src="${escapeHtml(project.afterImage)}"
            alt="${escapeHtml(project.title)}"
            loading="eager"
            decoding="async"
            class="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    `;
  }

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
            class="flex h-full w-full cursor-pointer flex-col justify-between p-4 text-left sm:p-5"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span class="text-xs font-bold text-[var(--accent-soft)]">${escapeHtml(beat.step)}</span>
                <span class="text-[11px] font-medium text-[var(--ink-muted)]">${escapeHtml(beat.stageLabel || '')}</span>
              </div>
              <h3 class="mt-1.5 text-sm font-extrabold tracking-[-0.02em] uppercase text-[var(--ink-primary)] sm:text-[15px]">
                ${escapeHtml(beat.title)}
              </h3>
              <p class="mt-1 text-xs leading-snug text-[var(--ink-secondary)]">
                ${escapeHtml(beat.teaser || beat.text)}
              </p>
            </div>

            <div class="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2 text-[10px] font-bold uppercase tracking-[0.08em]">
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
      class="py-8 sm:py-10 lg:py-12"
    >
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="work-case-card p-5 sm:p-8 lg:p-10">
          <!-- Kapitelhoved -->
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
                ${escapeHtml(project.number)} · ${escapeHtml(project.label)} · ${escapeHtml(project.year)}
              </p>
              <h2
                data-reveal
                class="heading-agency mt-2.5 text-2xl text-[var(--ink-primary)] sm:text-4xl lg:text-[2.6rem]"
              >
                ${escapeHtml(project.title)}
              </h2>
            </div>

            <div class="text-left sm:text-right">
              <div class="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                Status
              </div>
              <div class="mt-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true"></span>
                <span>${escapeHtml(project.status)}</span>
              </div>
            </div>
          </div>

          <p class="mt-4 max-w-3xl text-sm font-medium leading-relaxed text-[var(--ink-secondary)] sm:text-base lg:text-lg">
            ${escapeHtml(project.headline)}
          </p>

          ${renderImpactStrip(project.impact)}

          <!-- Stort fuldbredde 16:10 preview-vindue med generiske Fase 3-hooks -->
          <div class="mt-6 lg:mt-8">
            <div
              id="project-stage-${escapeHtml(project.id)}"
              data-project-stage="${escapeHtml(project.id)}"
              ${getStageSlotAttrs(project)}
              class="work-stage-frame overflow-hidden"
            >
              ${renderBeatsStageContent(project, activeBeatIndex)}
            </div>

            <!-- Kort ledetekst så klikbarheden er tydelig med det samme -->
            <div class="mt-3.5 text-xs text-[var(--ink-muted)]">
              <span>Klik på et trin for at skifte visning</span>
            </div>

            <!-- Klikbare fortælletrin i stram 3-kolonne-række der flugter med billedet -->
            <div class="mt-2.5 grid gap-3 lg:grid-cols-3">
              ${beatsMarkup}
            </div>

            <!-- Samlet bundlinje med metadata og handlinger -->
            <div class="mt-6 flex flex-col gap-5 border-t border-[var(--border-subtle)] pt-5 lg:flex-row lg:items-center lg:justify-between">
              <div class="flex flex-col gap-3">
                <div class="text-xs text-[var(--ink-muted)]">
                  <span class="font-bold uppercase tracking-[0.08em]">Rolle:</span>
                  <span class="ml-1.5 text-[var(--ink-secondary)]">${escapeHtml(project.role)}</span>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${project.stack
                    .map(
                      (tech) => `
                      <span class="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-secondary)]">
                        ${escapeHtml(tech)}
                      </span>
                    `
                    )
                    .join('')}
                </div>
              </div>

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
                      ${renderRollLabel(project.links.liveLabel || 'Besøg side', '&nearr;')}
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
                  ${renderRollLabel('Læs processen')}
                </button>
              </div>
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
      class="py-8 sm:py-10 lg:py-12"
    >
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="work-case-card p-5 sm:p-8 lg:p-10">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
                ${escapeHtml(project.number)} · ${escapeHtml(project.label)} · ${escapeHtml(project.year)}
              </p>
              <h2
                data-reveal
                class="heading-agency mt-2.5 text-2xl text-[var(--ink-primary)] sm:text-4xl lg:text-[2.6rem]"
              >
                ${escapeHtml(project.title)}
              </h2>
            </div>

            <div class="text-left sm:text-right">
              <div class="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                Type
              </div>
              <div class="mt-1 inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-primary)]">
                ${escapeHtml(project.category)}
              </div>
            </div>
          </div>

          <p class="mt-4 max-w-3xl text-sm font-medium leading-relaxed text-[var(--ink-secondary)] sm:text-base lg:text-lg">
            ${escapeHtml(project.headline)}
          </p>

          ${renderImpactStrip(project.impact)}

          <!-- Stort fuldbredde 16:10 preview-vindue med skifteknapper -->
          <div class="mt-8 lg:mt-10">
            <div
              id="project-stage-${escapeHtml(project.id)}"
              data-project-stage="${escapeHtml(project.id)}"
              ${getStageSlotAttrs(project)}
              class="work-stage-frame overflow-hidden"
            >
              ${renderViewsStageContent(project, activeViewIndex)}
            </div>

            <!-- Stram bundrække uden overflødig "Det viser demoen"-boks -->
            <div class="mt-6 flex flex-col gap-5 border-t border-[var(--border-subtle)] pt-5 lg:flex-row lg:items-center lg:justify-between">
              <div class="flex flex-col gap-3">
                <p class="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Fungerende demo med slagtedatoer, forudbestilling af kødkasser og lokalt ejer-panel, hvor du kan teste at rette priser og melde varer udsolgt uden login.
                </p>
                <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span class="text-xs text-[var(--ink-muted)]">
                    <span class="font-bold uppercase tracking-[0.08em]">Rolle:</span>
                    <span class="ml-1.5 text-[var(--ink-secondary)]">${escapeHtml(project.role)}</span>
                  </span>
                  <div class="flex flex-wrap gap-1.5">
                    ${project.stack
                      .map(
                        (tech) => `
                        <span class="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-secondary)]">
                          ${escapeHtml(tech)}
                        </span>
                      `
                      )
                      .join('')}
                  </div>
                </div>
              </div>

              <div class="flex shrink-0 flex-wrap gap-3">
                ${
                  project.links?.live
                    ? `
                    <a
                      href="${escapeHtml(project.links.live)}"
                      target="_blank"
                      rel="noreferrer"
                      class="btn-primary px-5 py-3 text-xs"
                    >
                      ${renderRollLabel(project.links.liveLabel || 'Prøv live-demo', '&nearr;')}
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
                  ${renderRollLabel('Læs processen')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderServiceIcon(iconKey) {
  if (iconKey === 'browser') {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9.5h18"/><path d="M7.5 6.8h.01M10.5 6.8h.01"/></svg>';
  }
  if (iconKey === 'sliders') {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>';
  }
  if (iconKey === 'wrench') {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0 5 5l-8.4 8.4a2.1 2.1 0 0 1-3-3l8.4-8.4a4 4 0 0 0-2-2z"/></svg>';
  }
  return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-2.9 8.6-7 10-4.1-1.4-7-5.4-7-10V6l7-3z"/><path d="M9.5 12l1.8 1.8 3.5-3.6"/></svg>';
}

function renderServicesChapter() {
  const firstAccent = SERVICES_ITEMS[0]?.accent || 'cobalt';

  const serviceStepPills = SERVICES_ITEMS.map(
    (item, index) => `
      <button
        type="button"
        data-action="jump-qa-card"
        data-qa-index="${index}"
        data-accent="${escapeHtml(item.accent)}"
        data-active="${index === 0}"
        aria-label="Hop til ydelse ${escapeHtml(item.num)}: ${escapeHtml(item.title)}"
        class="qa-progress-pill"
      >
        <span>${escapeHtml(item.num)}</span>
      </button>
    `
  ).join('');

  const serviceCardsMarkup = SERVICES_ITEMS.map(
    (item, index) => `
      <div
        id="ydelser-kort-${index + 1}"
        data-qa-slot="${index}"
        data-accent="${escapeHtml(item.accent)}"
        class="qa-stack-slot"
        style="--stack-index: ${index}"
      >
        <article
          data-qa-card="${index}"
          data-accent="${escapeHtml(item.accent)}"
          class="qa-card service-accent-card p-5 sm:p-7"
        >
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2.5">
              <span class="service-step-badge inline-flex h-7 items-center rounded-full px-2.5 text-xs font-bold">
                ${escapeHtml(item.num)}
              </span>
              <span class="service-icon-box inline-flex h-8 w-8 items-center justify-center rounded-[8px]">
                ${renderServiceIcon(item.icon)}
              </span>
            </div>
            <span class="hidden text-xs font-medium text-[var(--ink-muted)] sm:inline">${escapeHtml(item.tag)}</span>
          </div>

          <h3 class="mt-4 text-lg font-extrabold tracking-[-0.025em] text-[var(--ink-primary)] sm:mt-5 sm:text-2xl">
            ${escapeHtml(item.title)}
          </h3>

          <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:hidden">
            ${escapeHtml(item.short || item.description)}
          </p>
          <p class="mt-3 hidden text-sm leading-relaxed text-[var(--ink-secondary)] sm:block sm:text-[15px]">
            ${escapeHtml(item.description)}
          </p>

          <div class="service-highlight-line mt-5 hidden rounded-[8px] px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:block sm:text-[13px]">
            ${escapeHtml(item.highlight)}
          </div>

          <div class="mt-4 flex flex-wrap gap-2 sm:mt-5">
            ${(item.tags || [])
              .map(
                (tag, tagIndex) => `
                <span class="${tagIndex > 1 ? 'hidden sm:inline-flex' : 'inline-flex'} items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-1 text-[11px] font-semibold text-[var(--ink-secondary)]">
                  ${escapeHtml(tag)}
                </span>
              `
              )
              .join('')}
          </div>
        </article>
      </div>
    `
  ).join('');

  return `
    <section
      id="ydelser"
      data-scroll-chapter="services"
      class="border-t border-[var(--border-subtle)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <!-- Fastlåst venstre side på desktop (>= 1024px) -->
          <div class="lg:sticky lg:top-[116px] lg:col-span-5 lg:self-start">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Ydelser
            </p>
            <h2
              data-reveal
              class="heading-agency mt-3 text-3xl text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem]"
            >
              Tre konkrete ting, jeg bygger.
            </h2>
            <p class="mt-5 hidden text-sm leading-relaxed text-[var(--ink-secondary)] sm:block sm:text-base">
              Jeg bygger selvstændigt uden projektledere, sælgere og kontorhusleje. Derfor får du hurtige løsninger, direkte kontakt og en pris i et helt andet leje end hos et klassisk webbureau.
            </p>
            <p class="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:hidden">
              Selvstændig udvikler uden bureau-led. Hurtige løsninger og direkte kontakt.
            </p>

            <!-- Skulptureret prisnote -->
            <div class="qa-price-note mt-6 px-4 py-3.5">
              <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-primary)]">
                <span class="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
                <span>Fast pris uden bureau-tillæg</span>
              </div>
              <p class="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Uforpligtende bud på skrift før opstart. Ingen binding og 0 kr./md. i abonnement.
              </p>
            </div>

            <!-- Aktiv fremdriftsindikator for kortstakken på desktop (skifter farve med det aktive kort) -->
            <div
              data-qa-progress
              data-accent="${escapeHtml(firstAccent)}"
              class="mt-6 hidden lg:block"
              aria-label="Aktiv ydelse i oversigten"
            >
              <div class="mb-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                <span>Hvad jeg bygger</span>
                <span data-qa-progress-counter class="qa-progress-counter">01 / 04</span>
              </div>
              <div class="qa-progress-bar grid grid-cols-4 gap-1.5 p-1">
                ${serviceStepPills}
              </div>
            </div>

            <!-- Desktop CTA -->
            <div class="mt-7 hidden lg:block">
              <a
                href="#kontakt"
                data-action="scroll-to"
                data-target="kontakt"
                class="btn-primary px-6 py-3.5 text-xs"
              >
                ${renderRollLabel('Få et uforpligtende bud', '&rarr;')}
              </a>
            </div>
          </div>

          <!-- Overlappende sticky kortstak på desktop, normal 1-kolonne på mobil -->
          <div class="qa-stack-column lg:col-span-7">
            ${serviceCardsMarkup}

            <!-- Mobil/tablet CTA under 4. kort (< 1024px) -->
            <div class="pt-4 lg:hidden">
              <a
                href="#kontakt"
                data-action="scroll-to"
                data-target="kontakt"
                class="btn-primary w-full px-6 py-3.5 text-xs sm:w-auto"
              >
                ${renderRollLabel('Få et uforpligtende bud', '&rarr;')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderWorkbenchSandbox(stepId) {
  if (stepId === 'struktur') {
    const modules = [
      { id: 'forside', label: 'Forside & ydelser', path: '/ydelser', active: true },
      { id: 'admin', label: 'Dansk admin-panel', path: '/admin', active: true },
      { id: 'priser', label: 'Prisliste / varer', path: '/priser', active: false },
      { id: 'kontakt', label: 'Kontakt & kort', path: '/kontakt', active: true },
    ];

    return `
      <div class="workbench-sandbox-inner">
        <div class="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
          <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">Live sidestruktur</span>
          <span data-sitemap-count class="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/12 px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-soft)]">3 / 4 moduler valgt</span>
        </div>

        <div class="mt-3 grid grid-cols-2 gap-1.5 sm:mt-4 sm:gap-2">
          ${modules
            .map(
              (mod) => `
              <button
                type="button"
                data-action="toggle-sitemap-module"
                data-module-id="${mod.id}"
                aria-pressed="${mod.active}"
                class="wb-toggle-chip flex min-h-[40px] items-center justify-between gap-2 px-2.5 py-1.5 text-left text-[11px] font-semibold sm:min-h-[44px] sm:px-3 sm:py-2 sm:text-xs"
              >
                <span class="truncate">${escapeHtml(mod.label)}</span>
                <span class="wb-chip-dot shrink-0" aria-hidden="true"></span>
              </button>
            `
            )
            .join('')}
        </div>

        <!-- Mini visuelt sitemap-diagram -->
        <div class="mt-3 rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 p-2.5 sm:mt-5 sm:p-4">
          <div class="flex flex-col items-center">
            <div class="rounded-[6px] border border-[var(--accent)]/60 bg-[var(--accent)]/15 px-3 py-1 text-[11px] font-bold text-[var(--ink-primary)]">
              ditdomæne.dk
            </div>
            <div class="h-3 w-px bg-[var(--border-strong)] sm:h-4" aria-hidden="true"></div>
            <div class="grid w-full grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
              ${modules
                .map(
                  (mod) => `
                  <div
                    data-sitemap-node="${mod.id}"
                    data-active="${mod.active}"
                    class="wb-sitemap-node rounded-[6px] border px-2 py-1.5 text-center sm:py-2"
                  >
                    <div class="text-[10px] font-bold text-[var(--ink-primary)]">${escapeHtml(mod.path)}</div>
                    <div class="mt-0.5 truncate text-[10px] text-[var(--ink-muted)]">${escapeHtml(mod.label)}</div>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (stepId === 'prototype') {
    return `
      <div class="workbench-sandbox-inner">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div class="inline-flex rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5" role="group" aria-label="Skift skærmstørrelse">
            <button
              type="button"
              data-action="set-preview-device"
              data-device="desktop"
              aria-pressed="true"
              class="wb-seg-btn min-h-[36px] px-3 py-1.5 text-xs font-bold"
            >
              Desktop
            </button>
            <button
              type="button"
              data-action="set-preview-device"
              data-device="mobile"
              aria-pressed="false"
              class="wb-seg-btn min-h-[36px] px-3 py-1.5 text-xs font-bold"
            >
              Mobil
            </button>
          </div>

          <button
            type="button"
            data-action="toggle-preview-density"
            aria-pressed="false"
            class="ui-control-radius min-h-[36px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--card-accent)] hover:text-[var(--ink-primary)]"
          >
            Tæthed: <span data-density-label class="text-[var(--ink-primary)]">Luftig</span>
          </button>
        </div>

        <div class="mt-4 flex justify-center">
          <div
            data-reflow-frame
            data-device="desktop"
            data-density="airy"
            class="wb-reflow-frame"
          >
            <div class="flex items-center justify-between border-b border-[var(--border-subtle)] px-3 py-2">
              <div class="flex items-center gap-1.5">
                <span class="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]"></span>
                <span class="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]"></span>
              </div>
              <span class="text-[10px] font-medium text-[var(--ink-muted)]">udkast.link</span>
              <span class="h-2 w-8 rounded-full bg-[var(--card-accent)]/70"></span>
            </div>

            <div class="wb-reflow-body">
              <div class="rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3">
                <div class="h-2 w-1/3 rounded-full bg-[var(--card-accent)]/75"></div>
                <div class="mt-2 h-2.5 w-4/5 rounded-full bg-[var(--ink-primary)]/85"></div>
                <div class="mt-1.5 h-1.5 w-3/5 rounded-full bg-[var(--ink-muted)]/50"></div>
              </div>

              <div class="wb-reflow-grid">
                <div class="rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5">
                  <div class="h-1.5 w-1/2 rounded-full bg-[var(--ink-primary)]/70"></div>
                  <div class="mt-1.5 h-1.5 w-4/5 rounded-full bg-[var(--ink-muted)]/45"></div>
                </div>
                <div class="rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5">
                  <div class="h-1.5 w-2/3 rounded-full bg-[var(--ink-primary)]/70"></div>
                  <div class="mt-1.5 h-1.5 w-3/4 rounded-full bg-[var(--ink-muted)]/45"></div>
                </div>
                <div class="rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5">
                  <div class="h-1.5 w-1/2 rounded-full bg-[var(--ink-primary)]/70"></div>
                  <div class="mt-1.5 h-1.5 w-4/5 rounded-full bg-[var(--ink-muted)]/45"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (stepId === 'panel') {
    return `
      <div class="workbench-sandbox-inner">
        <div class="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">Live split-screen Mini-CMS</span>
          <span
            data-demo-status-feedback
            aria-live="polite"
            class="rounded-full border border-emerald-400/40 bg-emerald-400/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 opacity-0 transition-opacity duration-200"
          >
            Gemt live
          </span>
        </div>

        <div class="mt-3 grid gap-2.5 sm:mt-4 sm:grid-cols-2 sm:gap-3.5">
          <!-- Venstre mini-rude: Admin-kontrol -->
          <div class="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 sm:p-3.5">
            <div class="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Dit admin-panel
            </div>

            <label for="wb-cms-input" class="mt-2 block text-[11px] font-semibold text-[var(--ink-secondary)] sm:mt-3">
              Dagens besked på forsiden
            </label>
            <input
              id="wb-cms-input"
              type="text"
              maxlength="40"
              value="Stalddørssalg lørdag kl. 10-14"
              data-cms-headline-input
              class="ws-input mt-1 !py-1.5 !text-xs sm:mt-1.5 sm:!py-2"
            />

            <button
              type="button"
              data-action="toggle-demo-status"
              aria-pressed="false"
              class="demo-status-switch mt-2 flex min-h-[40px] w-full items-center justify-between gap-2 rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-base)] px-3 py-1.5 text-left transition-colors hover:border-emerald-400 sm:mt-3 sm:min-h-[44px] sm:py-2"
            >
              <span class="min-w-0">
                <span class="block text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Status</span>
                <span class="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
                  <span data-demo-status-dot class="inline-block h-2 w-2 rounded-full bg-emerald-400"></span>
                  <span data-demo-status-text>Åben</span>
                </span>
              </span>
              <span class="demo-switch-track" aria-hidden="true">
                <span class="demo-switch-thumb"></span>
              </span>
            </button>
          </div>

          <!-- Højre mini-rude: Live forside-visning -->
          <div class="flex flex-col justify-between rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5 sm:p-3.5">
            <div>
              <div class="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2 sm:pb-2.5">
                <span class="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">Live forside</span>
                <span
                  data-cms-live-badge
                  data-sold-out="false"
                  class="wb-live-badge inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                >
                  <span class="wb-live-badge-dot h-1.5 w-1.5 rounded-full"></span>
                  <span data-cms-live-badge-text>Åben nu</span>
                </span>
              </div>

              <div class="mt-2 sm:mt-3.5">
                <div class="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  Aktuelt på gården
                </div>
                <p
                  data-cms-live-headline
                  class="mt-1 text-sm font-bold leading-snug text-[var(--ink-primary)] sm:mt-1.5"
                >
                  Stalddørssalg lørdag kl. 10-14
                </p>
              </div>
            </div>

            <div class="mt-2.5 hidden border-t border-[var(--border-subtle)] pt-2.5 text-[10px] text-[var(--ink-muted)] sm:mt-4 sm:block">
              Opdaterer øjeblikkeligt på hvert tastetryk
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const handoverChecks = [
    { id: 'code', label: 'Du ejer selv hele koden' },
    { id: 'domain', label: 'Dit eget domæne i dit navn' },
    { id: 'nolock', label: '0 kr./md. i fast binding' },
    { id: 'clean', label: 'Hurtig kode uden tunge plugins' },
  ];

  return `
    <div class="workbench-sandbox-inner">
      <div class="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">Overlevering & ejerskab</span>
        <span data-ownership-label class="text-xs font-bold text-emerald-400">4/4 klar · 100 % dit ejerskab</span>
      </div>

      <div class="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
        <div
          data-ownership-bar
          class="h-full rounded-full bg-emerald-400 transition-all duration-300"
          style="width: 100%"
        ></div>
      </div>

      <div class="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
        ${handoverChecks
          .map(
            (check) => `
            <button
              type="button"
              data-action="toggle-ownership-check"
              data-check-id="${check.id}"
              aria-pressed="true"
              class="wb-check-row flex min-h-[38px] w-full items-center justify-between gap-3 rounded-[8px] border px-3 py-1.5 text-left text-xs font-semibold sm:min-h-[44px] sm:px-3.5 sm:py-2"
            >
              <span>${escapeHtml(check.label)}</span>
              <span class="wb-check-box inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px]" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2.2 6.2L4.8 8.8L9.8 3.2" />
                </svg>
              </span>
            </button>
          `
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderProcessChapter() {
  const firstStep = WORKBENCH_STEPS[0];

  const timelineTabsMarkup = WORKBENCH_STEPS.map(
    (step, index) => `
      <button
        type="button"
        role="tab"
        id="wb-tab-${escapeHtml(step.id)}"
        aria-selected="${index === 0}"
        aria-controls="wb-panel-${escapeHtml(step.id)}"
        tabindex="${index === 0 ? '0' : '-1'}"
        data-action="select-workbench-step"
        data-step-index="${index}"
        data-accent="${escapeHtml(step.accent)}"
        data-active="${index === 0}"
        class="wb-timeline-tab flex min-h-[40px] items-center gap-1.5 px-2.5 py-1.5 text-left sm:min-h-[48px] sm:gap-2.5 sm:px-3.5 sm:py-2.5"
      >
        <span class="wb-tab-num inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold sm:h-6 sm:w-6 sm:text-[11px]">
          ${escapeHtml(step.num)}
        </span>
        <span class="text-xs font-bold tracking-[0.02em] sm:text-sm">${escapeHtml(step.tabLabel)}</span>
      </button>
    `
  ).join('');

  const leftPanelsMarkup = WORKBENCH_STEPS.map(
    (step, index) => `
      <div
        id="wb-panel-${escapeHtml(step.id)}"
        role="tabpanel"
        aria-labelledby="wb-tab-${escapeHtml(step.id)}"
        data-wb-info-panel="${index}"
        data-active="${index === 0}"
        class="wb-panel ${index === 0 ? '' : 'hidden'}"
      >
        <div class="flex flex-wrap items-center gap-2">
          <span class="service-step-badge inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-bold sm:h-7 sm:px-3 sm:text-xs">
            ${escapeHtml(step.num)} / 04
          </span>
          <span class="inline-flex h-6 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 text-[11px] font-semibold text-[var(--ink-secondary)] sm:h-7 sm:px-3 sm:text-xs">
            ${escapeHtml(step.timeframe)}
          </span>
        </div>

        <h3 class="mt-2.5 text-lg font-extrabold tracking-[-0.025em] text-[var(--ink-primary)] sm:mt-5 sm:text-2xl lg:text-[1.7rem]">
          ${escapeHtml(step.title)}
        </h3>
        <p class="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:hidden">
          ${escapeHtml(step.shortText || step.text)}
        </p>
        <p class="mt-3 hidden text-sm leading-relaxed text-[var(--ink-secondary)] sm:block sm:text-[15px]">
          ${escapeHtml(step.text)}
        </p>

        <div class="mt-6 hidden border-t border-[var(--border-subtle)] pt-5 sm:block">
          <div class="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            Det får du i hånden:
          </div>
          <ul class="mt-3 space-y-2">
            ${step.deliverables
              .map(
                (item) => `
                <li class="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]">
                  <span class="wb-bullet-dot mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true"></span>
                  <span>${escapeHtml(item)}</span>
                </li>
              `
              )
              .join('')}
          </ul>
        </div>
      </div>
    `
  ).join('');

  const sandboxPanelsMarkup = WORKBENCH_STEPS.map(
    (step, index) => `
      <div
        data-wb-sandbox-panel="${index}"
        data-active="${index === 0}"
        class="wb-sandbox-panel ${index === 0 ? '' : 'hidden'}"
      >
        ${renderWorkbenchSandbox(step.id)}
      </div>
    `
  ).join('');

  const faqItemsMarkup = FAQ_ITEMS.map(
    (item) => `
      <div class="faq-item" data-faq-item="${escapeHtml(item.id)}" data-open="false">
        <button
          type="button"
          data-action="toggle-faq"
          data-faq-id="${escapeHtml(item.id)}"
          aria-expanded="false"
          aria-controls="faq-panel-${escapeHtml(item.id)}"
          class="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
        >
          <span class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
            ${escapeHtml(item.question)}
          </span>
          <span class="faq-icon inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] border border-[var(--border-strong)] text-[var(--ink-secondary)]" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
              <path d="M8 3.25v9.5M3.25 8h9.5" />
            </svg>
          </span>
        </button>
        <div
          id="faq-panel-${escapeHtml(item.id)}"
          class="faq-panel-wrap"
        >
          <div class="overflow-hidden">
            <p class="border-t border-[var(--border-subtle)] px-5 pt-4 pb-5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:px-6 sm:text-[15px]">
              ${escapeHtml(item.answer)}
            </p>
          </div>
        </div>
      </div>
    `
  ).join('');

  return `
    <section
      id="tilgang"
      data-scroll-chapter="craft"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/35"
    >
      <div class="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
            Sådan arbejder jeg
          </p>
          <h2
            data-reveal
            class="heading-agency mt-2 max-w-4xl text-2xl leading-[1.12] text-[var(--ink-primary)] sm:mt-3 sm:text-4xl lg:text-[2.75rem]"
          >
            <span class="sm:hidden">Løsninger, der virker i praksis.</span>
            <span class="hidden sm:inline">Mindre støj. Mere tydelighed. Løsninger, der faktisk virker i praksis.</span>
          </h2>
        </div>

        <!-- Interaktiv trin-tidslinje + bred 50/50 mørk arbejdsbænk -->
        <div
          id="tilgang-workbench"
          data-workbench
          data-active-step="0"
          data-accent="${escapeHtml(firstStep.accent)}"
          class="mt-5 sm:mt-12"
        >
          <!-- Sammenhængende interaktiv trin-bjælke (01 til 04) -->
          <div class="wb-timeline-shell p-1 sm:p-1.5">
            <div role="tablist" aria-label="Arbejdsproces i 4 trin" class="grid grid-cols-2 gap-1 sm:grid-cols-4 sm:gap-1.5">
              ${timelineTabsMarkup}
            </div>
            <div class="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-[var(--bg-base)] sm:mt-2">
              <div
                data-wb-progress-fill
                class="wb-progress-fill h-full rounded-full"
                style="width: 25%"
              ></div>
            </div>
          </div>

          <!-- Bred 50/50 scene -->
          <div class="wb-stage mt-2.5 grid sm:mt-4 lg:grid-cols-12">
            <!-- Venstre kolonne: Trin-info og leverancer -->
            <div class="flex flex-col justify-between p-3.5 sm:p-8 lg:col-span-5">
              <div>
                ${leftPanelsMarkup}
              </div>

              <div class="mt-3.5 flex items-center justify-between gap-1.5 border-t border-[var(--border-subtle)] pt-3 sm:mt-6 sm:gap-3 sm:pt-5 lg:mt-8">
                <button
                  type="button"
                  data-action="wb-prev"
                  disabled
                  class="ui-control-radius inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[44px] sm:flex-none sm:px-4 sm:py-2"
                >
                  <span aria-hidden="true">&larr;</span>
                  <span>Forrige</span>
                </button>
                <button
                  type="button"
                  data-action="wb-reset"
                  aria-label="Nulstil dette trin"
                  class="ui-control-radius inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink-secondary)] transition-colors hover:border-[var(--card-accent)] hover:text-[var(--ink-primary)] sm:min-h-[44px] sm:flex-none sm:px-4 sm:py-2"
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M2.5 8a5.5 5.5 0 1 1 1.4 3.7" />
                    <path d="M2.5 4.5V8h3.5" />
                  </svg>
                  <span>Nulstil</span>
                </button>
                <button
                  type="button"
                  data-action="wb-next"
                  class="ui-control-radius inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap border border-[var(--border-strong)] bg-[var(--bg-base)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink-primary)] transition-colors hover:border-[var(--card-accent)] sm:min-h-[44px] sm:flex-none sm:px-4 sm:py-2"
                >
                  <span>Næste<span class="hidden sm:inline"> trin</span></span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>

            <!-- Højre kolonne: Spilbar Vanilla JS-sandkasse -->
            <div class="border-t border-[var(--border-subtle)] p-2.5 sm:p-7 lg:col-span-7 lg:border-t-0 lg:border-l">
              <div class="wb-sandbox-frame h-full p-2.5 sm:p-5">
                ${sandboxPanelsMarkup}
              </div>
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
      <div class="faq-item" data-faq-item="${escapeHtml(item.id)}" data-open="false">
        <button
          type="button"
          data-action="toggle-faq"
          data-faq-id="${escapeHtml(item.id)}"
          aria-expanded="false"
          aria-controls="faq-panel-${escapeHtml(item.id)}"
          class="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left sm:px-6"
        >
          <span class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
            ${escapeHtml(item.question)}
          </span>
          <span class="faq-icon inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] border border-[var(--border-strong)] text-[var(--ink-secondary)]" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
              <path d="M8 3.25v9.5M3.25 8h9.5" />
            </svg>
          </span>
        </button>
        <div
          id="faq-panel-${escapeHtml(item.id)}"
          class="faq-panel-wrap"
        >
          <div class="overflow-hidden">
            <p class="border-t border-[var(--border-subtle)] px-5 pt-3.5 pb-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:px-6 sm:text-[15px]">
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
      data-step4-replay
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/30"
    >
      <div class="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div class="lg:col-span-4">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Ofte stillede spørgsmål
            </p>
            <h2 class="heading-agency mt-3 text-2xl text-[var(--ink-primary)] sm:text-3xl">
              Kort og klart, før vi starter.
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              De fem ting jeg oftest bliver spurgt om, når vi tager den første uforpligtende snak.
            </p>
          </div>

          <div class="space-y-2.5 lg:col-span-8">
            ${faqItemsMarkup}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAboutChapter() {
  const trackMarkup = ABOUT_TRACK.map(
    (step) => `
      <div class="relative flex flex-col gap-1.5" data-accent="${escapeHtml(step.accent)}">
        <div class="flex items-center gap-2">
          <span class="about-track-node h-2.5 w-2.5 shrink-0 rounded-full" aria-hidden="true"></span>
          <span class="text-xs font-bold text-[var(--ink-primary)]">${escapeHtml(step.title)}</span>
        </div>
        <p class="pl-[18px] text-xs leading-relaxed text-[var(--ink-secondary)]">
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
        class="about-tab-btn min-h-[38px] whitespace-nowrap px-3.5 py-1.5 text-xs font-bold"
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
        class="about-tab-panel ${index === 0 ? '' : 'hidden'}"
      >
        <h3 class="text-base font-extrabold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-lg">
          ${escapeHtml(tab.headline)}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          ${escapeHtml(tab.body)}
        </p>
        ${
          Array.isArray(tab.points) && tab.points.length > 0
            ? `<div class="mt-4 grid gap-2.5 sm:grid-cols-3">
                ${tab.points
                  .map(
                    (pt) => `
                    <div class="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-base)]/80 p-3">
                      <div class="text-xs font-bold text-[var(--ink-primary)]">${escapeHtml(pt.title)}</div>
                      <p class="mt-1 text-[11px] leading-snug text-[var(--ink-secondary)]">${escapeHtml(pt.text)}</p>
                    </div>
                  `
                  )
                  .join('')}
              </div>`
            : ''
        }
        <div class="mt-4 flex flex-wrap gap-1.5">
          ${tab.chips
            .map(
              (chip) => `
              <span class="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-secondary)]">
                ${escapeHtml(chip)}
              </span>
            `
            )
            .join('')}
        </div>
      </div>
    `
  ).join('');

  return `
    <section
      id="om-mig"
      data-scroll-chapter="about"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 pt-14 pb-12 sm:px-8 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <!-- Venstre: Mørkt redaktionelt portræt med blå bagglød, bundfade og svage hjørne-sigtekorn -->
          <div class="lg:col-span-5">
            <div
              data-module-slot="about-portrait"
              data-editorial-portrait
              class="editorial-portrait-card relative aspect-[4/5] w-full max-w-xs overflow-hidden sm:max-w-sm lg:max-w-md"
            >
              <!-- Lag 1 (-6): Dyb Cobalt radial studie-bagglød -->
              <div data-atropos-offset="-6" class="editorial-portrait-glow" aria-hidden="true"></div>
              <!-- Lag 2 (-3): Ultra-svagt teknisk prik-/gittermønster bag motivet -->
              <div data-atropos-offset="-3" class="editorial-portrait-grid" aria-hidden="true"></div>

              <!-- Lag 3 (0): Portræt med blød mørk bundfade -->
              <img
                data-atropos-offset="0"
                src="${escapeHtml(SITE_PROFILE.portrait)}"
                alt="Portræt af ${escapeHtml(SITE_PROFILE.name)}"
                loading="lazy"
                decoding="async"
                class="relative z-10 h-full w-full object-cover object-top"
              />

              <!-- Cursor-reaktiv spotlight overlay -->
              <div class="editorial-portrait-spot" aria-hidden="true"></div>

              <!-- Mørk bundfade -->
              <div class="editorial-portrait-fade" aria-hidden="true"></div>

              <!-- Lag 4 (+6): Fine hjørne-kryds (+), koordinat-tag og redaktionel signatur -->
              <span data-atropos-offset="6" class="editorial-cross editorial-cross-tl" aria-hidden="true">+</span>
              <span data-atropos-offset="6" class="editorial-cross editorial-cross-tr" aria-hidden="true">+</span>
              <span data-atropos-offset="6" class="editorial-cross editorial-cross-bl" aria-hidden="true">+</span>
              <span data-atropos-offset="6" class="editorial-cross editorial-cross-br" aria-hidden="true">+</span>
              <div data-atropos-offset="6" class="editorial-portrait-coord" aria-hidden="true">
                56&deg; N &middot; DK
              </div>
              <div data-atropos-offset="6" class="absolute inset-x-0 bottom-0 z-20 px-5 pb-4 pt-10">
                <div class="text-sm font-bold tracking-[-0.01em] text-[var(--ink-primary)]">
                  ${escapeHtml(SITE_PROFILE.shortName)}
                </div>
                <div class="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  Webudvikler &middot; ${escapeHtml(SITE_PROFILE.base)}
                </div>
              </div>
            </div>
          </div>

          <!-- Højre: Personlig overskrift + 2 interaktive mini-bento-blokke -->
          <div class="lg:col-span-7">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Om mig · Bag skærmen
            </p>
            <h2
              data-reveal
              class="heading-agency mt-2.5 text-3xl text-[var(--ink-primary)] sm:text-4xl lg:text-[2.55rem]"
            >
              Rødder i den virkelige verden frem for bureauverdenen.
            </h2>

            <!-- Bento 1: 3-trins baggrundsstribe -->
            <div class="about-bento-card mt-6 p-5">
              <div class="mb-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Baggrund i tre trin
              </div>
              <div class="about-track-grid grid gap-4 sm:grid-cols-3 sm:gap-5">
                ${trackMarkup}
              </div>
            </div>

            <!-- Bento 2: Interaktiv Kort sagt / Lidt mere nørdet switcher -->
            <div class="about-bento-card mt-4 p-5" data-about-switcher>
              <div class="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
                <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Vælg vinkel
                </span>
                <div
                  role="tablist"
                  aria-label="Vælg beskrivelse i Om mig"
                  class="inline-flex w-full rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-base)] p-1 sm:w-auto"
                >
                  ${tabButtonsMarkup}
                </div>
              </div>

              ${tabPanelsMarkup}
            </div>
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
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div class="contact-card-shell p-6 sm:p-10 lg:p-12">
          <div data-module-slot="contact-globe" aria-hidden="true"></div>
          <div class="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <!-- Venstre: Direkte kontaktvej med e-mail øverst og tydelige sociale links under -->
            <div class="relative z-10 lg:col-span-5">
              <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
                Kontakt
              </p>
              <h2
                data-reveal
                class="heading-agency mt-3 text-3xl text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem]"
              >
                Skal vi bygge noget, der
                <span class="text-[var(--accent)]">holder?</span>
              </h2>
              <p class="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Skriv helt uformelt, hvad du går og overvejer eller bøvler med. Det behøver hverken være en færdig kravspecifikation eller et pænt oplæg. Jeg vender hurtigt tilbage med et ærligt svar.
              </p>

              <!-- Direkte kontaktliste med E-mail øverst -->
              <dl class="mt-7 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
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
                      class="ui-control-radius inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-base)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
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
                  <dt class="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Navn
                  </dt>
                  <dd class="mt-2 text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                    ${escapeHtml(SITE_PROFILE.name)}
                  </dd>
                </div>
              </dl>

              <!-- Tydelige sociale links + live dansk ur ved siden af COBE-globussen -->
              <div class="mt-6 flex flex-wrap items-center gap-2.5">
                ${secondarySocials}
              </div>
              <div data-module-slot="contact-clock" class="mt-4"></div>
            </div>

            <!-- Højre: Stilren 3-felters kontaktformular klar til Formspree / Web3Forms -->
            <div class="relative z-10 flex lg:col-span-7">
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
                    ${renderRollLabel('Send besked', '&rarr;')}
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
      </div>

      <!-- Rolig bundlinje -->
      <footer class="border-t border-[var(--border-subtle)]">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-[var(--ink-muted)] sm:px-8">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>&copy; 2026 ${escapeHtml(SITE_PROFILE.name)}</span>
            <div data-module-slot="github-pulse"></div>
          </div>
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

  const projectJumpBar = featuredProjects
    .map(
      (project, index) => `
      <a
        href="#${escapeHtml(project.id)}"
        data-action="scroll-to"
        data-target="${escapeHtml(project.id)}"
        data-work-jump="${escapeHtml(project.id)}"
        data-active="${index === 0}"
        class="work-jump-pill inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
      >
        <span class="text-[11px] font-bold text-[var(--accent-soft)]">${escapeHtml(project.number)}</span>
        <span>${escapeHtml(project.title)}</span>
      </a>
    `
    )
    .join('');

  return `
    <main>
      ${renderOpeningChapter()}
      ${renderStatementChapter()}
      ${renderServicesChapter()}
      <div id="arbejde" data-module-slot="work-stack" class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)] pt-14 pb-6 sm:pt-20 sm:pb-10">
        <div class="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-4 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-6">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Udvalgt arbejde
            </p>
            <h2 class="heading-agency mt-2 text-3xl text-[var(--ink-primary)] sm:text-4xl">
              To projekter bygget i praksis.
            </h2>
          </div>
          <nav aria-label="Hop mellem projekter" class="flex flex-wrap gap-2">
            ${projectJumpBar}
          </nav>
        </div>
        ${projectSections}
      </div>
      <div data-module-slot="skills-strip"></div>
      ${renderProcessChapter()}
      ${renderAboutChapter()}
      ${renderFaqChapter()}
      ${renderContactChapter()}
    </main>
  `;
}
