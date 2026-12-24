import { escapeHtml } from './utils.js';

function renderGallery(gallery) {
  if (!Array.isArray(gallery) || gallery.length === 0) return '';

  return `
    <div class="grid gap-3.5 sm:grid-cols-3">
      ${gallery
        .map(
          (item) => `
          <figure class="overflow-hidden rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
              <img
                src="${escapeHtml(item.src)}"
                alt="${escapeHtml(item.caption || item.label || '')}"
                loading="eager"
                decoding="async"
                class="h-full w-full object-cover object-top"
              />
              <span class="absolute top-2 left-2 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 px-2 py-0.5 text-[10px] font-semibold text-[var(--ink-primary)] backdrop-blur-sm">
                ${escapeHtml(item.label || '')}
              </span>
            </div>
            <figcaption class="px-3 py-2.5 text-[11px] leading-snug text-[var(--ink-secondary)]">
              ${escapeHtml(item.caption || '')}
            </figcaption>
          </figure>
        `
        )
        .join('')}
    </div>
  `;
}

function renderArchitectureFlow(nodes) {
  if (!Array.isArray(nodes) || nodes.length === 0) return '';

  return `
    <div class="mt-4 grid gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
      ${nodes
        .map((node, index) => {
          const arrow =
            index < nodes.length - 1
              ? `<span class="hidden justify-center text-[var(--accent)] sm:inline-flex" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </span>`
              : '';
          return `
            <div class="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-3">
              <div class="text-xs font-bold text-[var(--ink-primary)]">${escapeHtml(node.title)}</div>
              <div class="mt-1 text-[11px] leading-snug text-[var(--ink-secondary)]">${escapeHtml(node.detail)}</div>
            </div>
            ${arrow}
          `;
        })
        .join('')}
    </div>
  `;
}

function renderOutcomeCards(cards) {
  if (!Array.isArray(cards) || cards.length === 0) return '';

  return `
    <div class="mt-4 grid gap-2.5 sm:grid-cols-3">
      ${cards
        .map(
          (card) => `
          <div class="rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-3">
            <div class="text-base font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
              ${escapeHtml(card.value)}
            </div>
            <div class="mt-1 text-[11px] leading-snug text-[var(--ink-secondary)]">
              ${escapeHtml(card.label)}
            </div>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderChallengesList(items) {
  return (items || [])
    .map(
      (item, index) => `
      <li class="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
        <span class="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[10px] font-semibold tabular-nums text-[var(--accent)]">
          ${index + 1}
        </span>
        <span>${escapeHtml(item)}</span>
      </li>
    `
    )
    .join('');
}

export function renderProcessModal(project) {
  if (!project || !project.process) return '';

  const { process } = project;

  return `
    <div
      id="process-modal"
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
        class="process-modal-panel relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <!-- Sticky modal-top -->
        <div class="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="text-xs font-semibold text-[var(--accent)]">
                Case-gennemgang · ${escapeHtml(project.number)}
              </span>
              <span class="text-xs text-[var(--ink-muted)]">
                ${escapeHtml(project.role)}
              </span>
            </div>
            <h2
              id="process-modal-title"
              class="heading-agency mt-1.5 text-xl text-[var(--ink-primary)] sm:text-2xl"
            >
              ${escapeHtml(project.title)}
            </h2>
            <p class="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              ${escapeHtml(process.intro)}
            </p>
          </div>

          <button
            type="button"
            data-action="close-process"
            aria-label="Luk case-gennemgang"
            class="ui-control-radius inline-flex min-h-[38px] shrink-0 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Luk</span>
          </button>
        </div>

        <!-- Scrollbart indhold med data-lenis-prevent -->
        <div
          data-lenis-prevent
          class="process-modal-scroll flex-1 space-y-5 overflow-y-auto overscroll-contain bg-[var(--bg-base)] px-5 py-5 sm:px-7 sm:py-6"
        >
          <!-- Visuel billedstribe -->
          ${renderGallery(process.gallery)}

          <!-- Stack-linje -->
          <div class="flex flex-wrap gap-1.5">
            ${(project.stack || [])
              .map(
                (tech) => `
                <span class="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)]">
                  ${escapeHtml(tech)}
                </span>
              `
              )
              .join('')}
          </div>

          <!-- 01 Udgangspunktet -->
          <section class="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
            <div class="flex items-center gap-2.5">
              <span class="inline-flex h-6 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-band)] px-2.5 text-[11px] font-semibold tabular-nums text-[var(--accent)]">01</span>
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">Udgangspunktet</h3>
            </div>
            <ul class="mt-3.5 space-y-2.5">
              ${renderChallengesList(process.challenges)}
            </ul>
          </section>

          <!-- 02 Design og brugeroplevelse -->
          <section class="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
            <div class="flex items-center gap-2.5">
              <span class="inline-flex h-6 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-band)] px-2.5 text-[11px] font-semibold tabular-nums text-[var(--accent)]">02</span>
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">Design og brugeroplevelse</h3>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              ${escapeHtml(process.designNote || process.decisions?.[0] || '')}
            </p>
            ${
              Array.isArray(process.decisions) && process.decisions.length > 0
                ? `<ul class="mt-3 space-y-1.5">
                    ${process.decisions
                      .map(
                        (item) => `
                        <li class="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                          <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
                          <span>${escapeHtml(item)}</span>
                        </li>
                      `
                      )
                      .join('')}
                  </ul>`
                : ''
            }
          </section>

          <!-- 03 Sådan er den bygget -->
          <section class="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
            <div class="flex items-center gap-2.5">
              <span class="inline-flex h-6 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-band)] px-2.5 text-[11px] font-semibold tabular-nums text-[var(--accent)]">03</span>
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">Sådan er den bygget</h3>
            </div>
            ${renderArchitectureFlow(process.architecture)}
          </section>

          <!-- 04 Resultat og læring -->
          <section class="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
            <div class="flex items-center gap-2.5">
              <span class="inline-flex h-6 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-band)] px-2.5 text-[11px] font-semibold tabular-nums text-[var(--accent)]">04</span>
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">Resultat og læring</h3>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              ${escapeHtml(process.outcome)}
            </p>
            ${renderOutcomeCards(process.outcomeCards)}
          </section>
        </div>

        <!-- Sticky bundbjælke -->
        <div class="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 sm:px-7">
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
