import { escapeHtml } from './utils.js';

function renderGallery(gallery) {
  if (!Array.isArray(gallery) || gallery.length === 0) return '';

  return `
    <div class="grid gap-4 sm:grid-cols-3">
      ${gallery
        .map(
          (item) => `
          <figure class="overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[#FFFFFF]">
            <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
              <img
                src="${escapeHtml(item.src)}"
                alt="${escapeHtml(item.alt || item.label || '')}"
                loading="eager"
                decoding="async"
                class="h-full w-full object-cover object-top"
              />
              <span class="absolute top-2 left-2 rounded-[5px] border border-[var(--border-subtle)] bg-[#FFFFFF] px-2 py-0.5 text-[10px] font-semibold text-[var(--ink-primary)]">
                ${escapeHtml(item.label || '')}
              </span>
            </div>
            <figcaption class="px-3 py-2.5 text-[12px] leading-snug text-[var(--ink-secondary)]">
              ${escapeHtml(item.caption || '')}
            </figcaption>
          </figure>
        `
        )
        .join('')}
    </div>
  `;
}

function renderList(items) {
  if (!Array.isArray(items) || items.length === 0) return '';

  return `
    <ul class="mt-3 space-y-2">
      ${items
        .map(
          (item) => `
          <li class="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
            <span>${escapeHtml(item)}</span>
          </li>
        `
        )
        .join('')}
    </ul>
  `;
}

function renderArchitectureText(nodes) {
  if (!Array.isArray(nodes) || nodes.length === 0) return '';

  return `
    <dl class="mt-3 grid gap-4 border-t border-[var(--border-subtle)] pt-3 sm:grid-cols-3">
      ${nodes
        .map(
          (node) => `
          <div>
            <dt class="text-xs font-semibold text-[var(--ink-primary)]">${escapeHtml(node.title)}</dt>
            <dd class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">${escapeHtml(node.detail)}</dd>
          </div>
        `
        )
        .join('')}
    </dl>
  `;
}

export function renderProcessModal(project) {
  if (!project || !project.process) return '';

  const { process } = project;

  return `
    <div
      id="process-modal"
      data-modal-dialog="true"
      role="dialog"
      aria-modal="true"
      aria-labelledby="process-modal-title"
      class="process-modal-backdrop fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
    >
      <button
        type="button"
        data-action="close-process"
        aria-label="Luk procesvisning"
        class="fixed inset-0 cursor-default"
      ></button>

      <div
        data-lenis-prevent
        class="process-modal-panel relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-[var(--border-subtle)] bg-[#FFFFFF]"
      >
        <!-- Solid sticky modal-top -->
        <div class="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[#FFFFFF] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <div class="flex flex-wrap items-center gap-2.5 text-xs">
              <span class="font-semibold text-[var(--accent)]">
                Case-gennemgang · ${escapeHtml(project.number)}
              </span>
              <span class="text-[var(--ink-muted)]">
                ${escapeHtml(project.role)}
              </span>
            </div>
            <h2
              id="process-modal-title"
              class="heading-agency mt-1 text-xl text-[var(--ink-primary)] sm:text-2xl"
            >
              ${escapeHtml(project.title)}
            </h2>
            <p class="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              ${escapeHtml(process.intro)}
            </p>
          </div>

          <button
            type="button"
            data-action="close-process"
            aria-label="Luk case-gennemgang"
            class="ui-control-radius inline-flex min-h-[38px] shrink-0 items-center border border-[var(--border-strong)] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Luk
          </button>
        </div>

        <!-- Solid scrollbart indhold -->
        <div
          data-lenis-prevent
          class="process-modal-scroll flex-1 overflow-y-auto overscroll-contain bg-[#FFFFFF] px-5 py-6 sm:px-7"
        >
          <!-- Klikbare screenshots (PhotoSwipe lightbox) -->
          ${renderGallery(process.gallery)}

          <div class="mt-7 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
            <!-- 01 Udgangspunktet -->
            <section class="py-5">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">01</span>
                Udgangspunktet
              </h3>
              ${renderList(process.challenges)}
            </section>

            <!-- 02 Design og opbygning -->
            <section class="py-5">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">02</span>
                Design og opbygning
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                ${escapeHtml(process.designNote || process.decisions?.[0] || '')}
              </p>
              ${renderList(process.decisions)}
            </section>

            <!-- 03 Sådan fungerer løsningen -->
            <section class="py-5">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">03</span>
                Sådan fungerer løsningen
              </h3>
              ${renderArchitectureText(process.architecture)}
            </section>

            <!-- 04 Resultatet -->
            <section class="pt-5 pb-1">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">04</span>
                Resultatet
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                ${escapeHtml(process.outcome)}
              </p>
            </section>
          </div>
        </div>

        <!-- Solid sticky bundbjælke -->
        <div class="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[#FFFFFF] px-5 py-3.5 sm:px-7">
          <button
            type="button"
            data-action="close-process"
            class="btn-secondary px-4 py-2 text-[13px]"
          >
            Luk
          </button>
          ${
            project.links?.live
              ? `
              <a
                href="${escapeHtml(project.links.live)}"
                target="_blank"
                rel="noreferrer"
                class="btn-primary px-5 py-2.5 text-[13px]"
              >
                ${escapeHtml(project.links.liveLabel || 'Besøg side')} &nearr;
              </a>
            `
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

export function renderPrivacyModal(profile, contactConfig) {
  const ownerName = escapeHtml(profile?.name || 'Filip Damsgaard Johannesen');
  const email = escapeHtml(contactConfig?.email || 'fdj@newlines.dk');

  return `
    <div
      id="privacy-modal"
      data-modal-dialog="true"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      class="process-modal-backdrop fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
    >
      <button
        type="button"
        data-action="close-privacy"
        aria-label="Luk privatlivspolitik"
        class="fixed inset-0 cursor-default"
      ></button>

      <div
        data-lenis-prevent
        class="process-modal-panel relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden border border-[var(--border-subtle)] bg-[#FFFFFF]"
      >
        <div class="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[#FFFFFF] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <p class="text-xs font-semibold text-[var(--accent)]">
              Privatlivspolitik
            </p>
            <h2
              id="privacy-modal-title"
              class="heading-agency mt-1 text-xl text-[var(--ink-primary)] sm:text-2xl"
            >
              Sådan behandler jeg dine oplysninger
            </h2>
            <p class="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Kort og overskueligt om kontaktformular, e-mail og cookies på filipdamsgaard.dk.
            </p>
          </div>

          <button
            type="button"
            data-action="close-privacy"
            aria-label="Luk privatlivspolitik"
            class="ui-control-radius inline-flex min-h-[38px] shrink-0 items-center border border-[var(--border-strong)] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Luk
          </button>
        </div>

        <div
          data-lenis-prevent
          class="process-modal-scroll flex-1 overflow-y-auto overscroll-contain bg-[#FFFFFF] px-5 py-5 sm:px-7"
        >
          <div class="divide-y divide-[var(--border-subtle)]">
            <section class="pb-5">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">01</span>
                Dataansvarlig
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                ${ownerName}, Danmark. Har du spørgsmål til dine oplysninger, kan du altid skrive direkte til
                <a href="mailto:${email}" class="font-semibold text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-2 hover:text-[var(--accent)]">${email}</a>.
              </p>
            </section>

            <section class="py-5">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">02</span>
                Kontaktformular og e-mail
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Når du sender en besked via kontaktformularen, modtager jeg kun de oplysninger, du selv indtaster (navn, e-mail eller telefonnummer og din besked). Formularen sendes videre via Web3Forms, og oplysningerne bruges udelukkende til at besvare din henvendelse og aftale et eventuelt samarbejde.
              </p>
            </section>

            <section class="py-5">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">03</span>
                Opbevaring og sletning
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Jeg opbevarer kun din henvendelse, så længe vi er i dialog eller samarbejder, og deler aldrig dine oplysninger med tredjepart til markedsføring. Du kan til enhver tid bede om indsigt i eller sletning af dine oplysninger ved at skrive til
                <a href="mailto:${email}" class="font-semibold text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-2 hover:text-[var(--accent)]">${email}</a>.
              </p>
            </section>

            <section class="pt-5 pb-1">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">04</span>
                Cookies og sporing
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Denne hjemmeside sætter ingen reklame- eller sporingscookies og bruger ingen eksterne analyseværktøjer. Den interaktive admin-demo gemmer kun midlertidige ændringer i din egen browser, mens du afprøver den.
              </p>
            </section>
          </div>
        </div>

        <div class="flex shrink-0 items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[#FFFFFF] px-5 py-3.5 sm:px-7">
          <span class="text-xs text-[var(--ink-muted)]">Senest opdateret 2026</span>
          <button
            type="button"
            data-action="close-privacy"
            class="btn-secondary px-4 py-2 text-[13px]"
          >
            Luk
          </button>
        </div>
      </div>
    </div>
  `;
}
