import { SITE_PROFILE } from './site.js';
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
          <span class="block h-[3px] w-full overflow-hidden bg-white/25 transition-colors group-hover:bg-white/45">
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

        <!-- Ren fremdriftslinje direkte under billedet, så intet på skærmbilledet dækkes -->
        <div class="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-2.5 sm:px-6">
          <div class="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--ink-secondary)]">
            <span data-showcase-label>${escapeHtml(slides[0].label || '')}</span>
            <span data-showcase-counter class="text-[var(--ink-muted)]">01 / ${String(slides.length).padStart(2, '0')}</span>
          </div>
          <div class="mt-1 flex items-center gap-2">
            ${progressBars}
          </div>
        </div>
      </div>
    `;
  }

  if (media.type === 'video' && media.src) {
    const posterAttr = media.poster ? `poster="${escapeHtml(media.poster)}"` : '';
    return `
      <video
        src="${escapeHtml(media.src)}"
        ${posterAttr}
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        aria-label="${escapeHtml(media.alt || '')}"
        class="h-full w-full object-cover"
      ></video>
    `;
  }

  if (!media.src) return '';

  return `
    <img
      src="${escapeHtml(media.src)}"
      alt="${escapeHtml(media.alt || '')}"
      loading="lazy"
      decoding="async"
      class="h-full w-full object-cover"
    />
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
      class="mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 sm:pt-18 sm:pb-20 lg:pt-24 lg:pb-24"
    >
      <div>
        <p data-reveal class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
          ${escapeHtml(SITE_PROFILE.name)} · ${escapeHtml(SITE_PROFILE.base)}
        </p>

        <h1
          data-reveal
          class="display-agency mt-5 max-w-4xl text-[clamp(2rem,5vw,4.25rem)] text-[var(--ink-primary)]"
        >
          Ærlige hjemmesider, der virker
          <span class="text-[var(--accent)]">i hverdagen.</span>
        </h1>

        <p
          data-reveal
          class="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
        >
          Jeg bygger hurtige hjemmesider og skærer alt det overflødige væk. Her finder du rigtige løsninger bygget til mennesker, der hellere vil passe deres forretning end slås med et tungt CMS.
        </p>

        <div data-reveal class="mt-8">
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

      <!-- Direkte kapitel-indgang i bunden af åbningen -->
      <div class="mt-12 grid gap-x-8 sm:mt-16 sm:grid-cols-2">
        ${indexLinks}
      </div>
    </section>
  `;
}

export function renderFeaturedStageContent(project, activeBeatIndex) {
  const beats = Array.isArray(project.beats) ? project.beats : [];
  const activeBeat = beats[activeBeatIndex] || beats[0];
  const media =
    activeBeat?.media ||
    (project.image ? { type: 'image', src: project.image, alt: project.title } : null);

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
      <!-- Fast 16:10 mediecontainer med 60 fps silkeblød skærmserie -->
      ${renderMediaContent(media, `featured-${activeBeatIndex}`)}

      <!-- Trin-vælger og rolig billedtekst -->
      <div class="space-y-3 p-4 sm:px-6 sm:py-4">
        <div class="flex flex-wrap items-center justify-between gap-2.5">
          <div class="flex flex-wrap gap-2">
            ${stepTabs}
          </div>
          <span class="text-xs text-[var(--ink-muted)]">${escapeHtml(project.status)}</span>
        </div>
        ${
          media?.caption
            ? `<p class="text-xs text-[var(--ink-muted)]">${escapeHtml(media.caption)}</p>`
            : ''
        }
      </div>
    </div>
  `;
}

export function renderSecondaryStageContent(project, activeViewIndex) {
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
        data-action="select-secondary-view"
        data-project-id="${escapeHtml(project.id)}"
        data-view-index="${index}"
        aria-pressed="${index === activeViewIndex}"
        class="px-3 py-1.5 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
          index === activeViewIndex
            ? 'bg-[var(--accent)] text-white'
            : 'border border-[var(--border-subtle)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
        }"
      >
        ${escapeHtml(view.step)} ${escapeHtml(view.label)}
      </button>
    `
    )
    .join('');

  return `
    <div>
      ${renderMediaContent(media, `secondary-${project.id}-${activeViewIndex}`)}

      <div class="space-y-3 p-4 sm:px-6 sm:py-4">
        <div class="flex flex-wrap items-center justify-between gap-2.5">
          <div class="flex flex-wrap gap-2">
            ${viewTabs}
          </div>
          <span class="text-xs text-[var(--ink-muted)]">${escapeHtml(project.status)}</span>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <span>${escapeHtml(media?.caption || '')}</span>
          <span>${escapeHtml(project.stack.join(' · '))}</span>
        </div>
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
          class="story-beat py-3 pl-5 sm:pl-6"
        >
          <button
            type="button"
            data-action="select-beat"
            data-beat-index="${index}"
            aria-pressed="${isActive}"
            class="block w-full cursor-pointer pr-2 text-left"
          >
            <div class="flex items-center gap-3">
              <span class="text-xs font-bold text-[var(--accent-soft)]">${escapeHtml(beat.step)}</span>
              <h3 class="text-base font-extrabold tracking-[-0.02em] uppercase text-[var(--ink-primary)] sm:text-lg">
                ${escapeHtml(beat.title)}
              </h3>
            </div>
            <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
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

        <!-- Responsivt layout: på mobil vises video-rammen først, på desktop sticky til højre -->
        <div class="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          <!-- Venstre på desktop / under video på mobil: Fortælletrin -->
          <div class="order-2 space-y-8 lg:order-1 lg:col-span-5 lg:space-y-10 lg:py-2">
            ${beatsMarkup}

            <!-- Teknisk nøgleinfo og handlinger -->
            <div class="border-t border-[var(--border-subtle)] pt-7">
              <dl class="space-y-3.5 text-sm">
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

          <!-- Højre på desktop / øverst på mobil: Fastgjort visningsramme -->
          <div class="order-1 lg:sticky lg:top-24 lg:order-2 lg:col-span-7">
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

function renderSecondaryProjectChapter(project, activeViewIndex) {
  if (!project) return '';

  const highlightsMarkup = (project.highlights || [])
    .map(
      (item, index) => `
      <li class="flex items-start gap-3 border-t border-[var(--border-subtle)] py-3 first:border-t-0 first:pt-0">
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

        <div class="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          <!-- Venstre på desktop / øverst på mobil: Fast 16:10 visningsramme -->
          <div class="lg:col-span-7">
            <div
              id="secondary-stage-${escapeHtml(project.id)}"
              data-module-slot="skovbryn-preview"
              class="stage-frame overflow-hidden"
            >
              ${renderSecondaryStageContent(project, activeViewIndex)}
            </div>
          </div>

          <!-- Højre på desktop: Beskrivelse, nøglepunkter og handlinger -->
          <div class="lg:col-span-5">
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              ${escapeHtml(project.summary)}
            </p>

            <ul class="mt-7">
              ${highlightsMarkup}
            </ul>

            <div class="mt-7 border-t border-[var(--border-subtle)] pt-6 text-sm">
              <div class="flex flex-col gap-1 sm:flex-row sm:justify-between">
                <span class="font-semibold text-[var(--ink-muted)]">Rolle</span>
                <span class="text-[var(--ink-primary)] sm:text-right">${escapeHtml(project.role)}</span>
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
        <div class="mt-14 border border-[var(--border-strong)] bg-[var(--bg-base)] p-6 sm:p-8">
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
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div class="lg:col-span-7">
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
            <p class="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
              Skriv helt uformelt, hvad du går og overvejer eller bøvler med. Det behøver hverken være en færdig kravspecifikation eller et pænt oplæg. Jeg vender hurtigt tilbage med et ærligt svar, også hvis du bare vil vende en idé eller snakke kode og samarbejde.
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
      ${renderFeaturedProjectChapter(featuredProject, state.activeBeatIndex)}
      ${secondaryProjects
        .map((project) =>
          renderSecondaryProjectChapter(project, state.secondaryViewByProject[project.id] || 0)
        )
        .join('')}
      ${renderServicesChapter()}
      ${renderProcessChapter()}
      ${renderAboutChapter()}
      ${renderContactChapter()}
    </main>
  `;
}
