import { escapeHtml } from './utils.js';

function renderProcessList(items) {
  return (items || [])
    .map(
      (item, index) => `
      <li class="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
        <span class="mt-0.5 text-xs font-bold text-[var(--accent-soft)]">${String(index + 1).padStart(2, '0')}</span>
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
      class="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 sm:items-center sm:p-6"
    >
      <button
        type="button"
        data-action="close-process"
        aria-label="Luk procesvisning"
        class="fixed inset-0 cursor-default"
      ></button>

      <div class="ui-card-radius relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[var(--border-strong)] bg-[var(--bg-surface)]">
        <!-- Modal-top -->
        <div class="sticky top-0 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-5 sm:px-8">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Proces · ${escapeHtml(project.number)} ${escapeHtml(project.category)}
            </p>
            <h2
              id="process-modal-title"
              class="heading-agency mt-1 text-xl uppercase text-[var(--ink-primary)] sm:text-2xl"
            >
              ${escapeHtml(project.title)}
            </h2>
          </div>

          <button
            type="button"
            data-action="close-process"
            class="ui-control-radius border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-soft)]"
          >
            Luk
          </button>
        </div>

        <!-- Indhold -->
        <div class="space-y-8 px-6 py-6 sm:px-8 sm:py-8">
          <p class="text-base leading-relaxed text-[var(--ink-primary)]">
            ${escapeHtml(process.intro)}
          </p>

          <div class="border-t border-[var(--border-subtle)] pt-6">
            <h3 class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Udfordringer
            </h3>
            <ul class="mt-4 space-y-3">
              ${renderProcessList(process.challenges)}
            </ul>
          </div>

          <div class="border-t border-[var(--border-subtle)] pt-6">
            <h3 class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Tekniske valg
            </h3>
            <ul class="mt-4 space-y-3">
              ${renderProcessList(process.decisions)}
            </ul>
          </div>

          <div class="border-t border-[var(--border-subtle)] pt-6">
            <h3 class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
              Resultat og læring
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              ${escapeHtml(process.outcome)}
            </p>
          </div>

          <!-- Bundhandling -->
          <div class="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
            <span class="text-xs text-[var(--ink-muted)]">
              ${escapeHtml(project.stack.join(' · '))}
            </span>

            ${
              project.links?.live
                ? `
                <a
                  href="${escapeHtml(project.links.live)}"
                  target="_blank"
                  rel="noreferrer"
                  class="btn-primary px-5 py-2.5 text-xs"
                >
                  <span>${escapeHtml(project.links.liveLabel || 'Besøg side')}</span>
                  <span aria-hidden="true">&nearr;</span>
                </a>
              `
                : ''
            }
          </div>
        </div>
      </div>
    </div>
  `;
}
