import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import projectsData from '../data/projects.json';
import { escapeHtml } from '../core/utils.js';

gsap.registerPlugin(ScrollTrigger);

const TECH_BADGES = [
  {
    label: 'HTML',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26"/><path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#EF652A"/><path d="M7.6 7.5h8.8l-.3 2.3H9.9l.2 2.2h5.8l-.5 5.1-3.4 1-3.4-1-.2-2.5h2.2l.1 1.1 1.3.4 1.3-.4.2-1.8H8.1l-.5-6.4z" fill="#FFFFFF"/></svg>',
  },
  {
    label: 'CSS',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6"/><path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#33A9DC"/><path d="M7.5 7.5h9l-.3 2.2H9.8l.2 1.9h5.9l-.5 5.2-3.4 1-3.4-1-.2-2.4h2.2l.1 1 1.3.4 1.3-.4.2-1.8H8.3l-.2-2h5.5l.1-1.9H7.7l-.2-2.2z" fill="#FFFFFF"/></svg>',
  },
  {
    label: 'JavaScript',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E"/><path d="M11.6 10.2v5.4c0 1.4-.8 2.2-2.2 2.2-1 0-1.7-.5-2.1-1.3l1.4-.8c.2.4.4.7.8.7.4 0 .6-.2.6-.9v-5.3h1.5zm4.8 1.2c-.3-.5-.7-.8-1.3-.8-.6 0-1 .3-1 .8 0 .5.4.8 1.2 1.1l.6.2c1.4.5 2.1 1.2 2.1 2.5 0 1.5-1.1 2.5-2.8 2.5-1.4 0-2.4-.7-2.9-1.7l1.3-.8c.3.6.8 1 1.5 1 .7 0 1.2-.3 1.2-.9 0-.6-.4-.9-1.3-1.2l-.6-.2c-1.2-.4-2-1.1-2-2.4 0-1.4 1.1-2.3 2.6-2.3 1.2 0 2 .5 2.5 1.4l-1.1.8z" fill="#141518"/></svg>',
  },
  {
    label: 'Tailwind CSS',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 6.5c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.4-1-1-2.1-2.1-4.6-2.1zM7 12.5c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.4-1-1-2.1-2.1-4.6-2.1z" fill="#38BDF8"/></svg>',
  },
  {
    label: 'Vite',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 5.4L12.5 19.6a.6.6 0 0 1-1 0L3.8 5.4a.6.6 0 0 1 .6-.9l7.6 1.4 7.6-1.4a.6.6 0 0 1 .6.9z" fill="#BD34FE"/><path d="M15.8 3.6l-5.6 1.1-.4 5.7 2.5-.6-.7 3.6 1.9-.5-.9 4.5 5.1-7.4-2.8.6 1.9-5.3a.5.5 0 0 0-.5-.7h-.5z" fill="#FFEA83"/></svg>',
  },
  {
    label: 'Firebase',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.6 17.8L8.1 4.2c.1-.5.8-.6 1-.1l2.5 4.7-6 9z" fill="#FFA000"/><path d="M5.6 17.8l9.8-9.7c.4-.4 1-.2 1.1.3l1.9 9.4-6.4 3.6-6.4-3.6z" fill="#FFCA28"/><path d="M11.6 8.8l2-3.7c.3-.5 1-.4 1.1.1l1.2 4.3-4.3-.7z" fill="#F57C00"/></svg>',
  },
  {
    label: 'Cloudinary',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.2 18.2h9.4a4.2 4.2 0 0 0 .9-8.3A5.8 5.8 0 0 0 6.4 8.3a4 4 0 0 0 .8 9.9z" fill="#3448C5"/><path d="M7.2 18.2h9.4a4.2 4.2 0 0 0 .9-8.3A5.8 5.8 0 0 0 6.4 8.3a4 4 0 0 0 .8 9.9z" fill="url(#cldGrad)" opacity="0.75"/><path d="M12 10.5l-2.4 2.4h1.5v3h1.8v-3h1.5L12 10.5z" fill="#FFFFFF"/><defs><linearGradient id="cldGrad" x1="4" y1="5" x2="20" y2="18" gradientUnits="userSpaceOnUse"><stop stop-color="#5A8DF2"/><stop offset="1" stop-color="#38BDF8"/></linearGradient></defs></svg>',
  },
  {
    label: 'GitHub',
    icon: '<svg viewBox="0 0 24 24" fill="#F3F4F6" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.48.09.65-.2.65-.46v-1.6c-2.65.58-3.2-1.13-3.2-1.13-.43-1.1-1.06-1.4-1.06-1.4-.87-.6.07-.59.07-.59.96.07 1.46.98 1.46.98.85 1.46 2.24 1.04 2.78.8.09-.62.33-1.04.6-1.28-2.11-.24-4.33-1.06-4.33-4.7 0-1.04.37-1.89.98-2.56-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.62.98a9.1 9.1 0 0 1 4.78 0c1.82-1.24 2.62-.98 2.62-.98.51 1.31.19 2.28.09 2.52.61.67.98 1.52.98 2.56 0 3.65-2.22 4.46-4.34 4.7.34.3.65.88.65 1.77v2.62c0 .26.17.55.66.46A9.5 9.5 0 0 0 12 2.5z"/></svg>',
  },
];

function collectTopStripItems(projects) {
  const featured = (Array.isArray(projects) ? projects : []).filter(
    (project) => project.featured !== false
  );

  const buckets = featured.map((project, projectIdx) => {
    const items = [];
    const seen = new Set();

    const pushSlide = (slide, stageKind, stageIndex, slideIndex) => {
      if (!slide || !slide.showInTopStrip || !slide.src || seen.has(slide.src)) {
        return;
      }
      seen.add(slide.src);
      const shortProject = (project.title || '').split(' ')[0] || project.title || '';
      const fallbackLabel = slide.label
        ? `${shortProject} · ${slide.label}`
        : project.title || '';

      items.push({
        projectId: project.id,
        projectTitle: project.title || '',
        stageKind,
        stageIndex,
        slideIndex,
        src: slide.src,
        alt: slide.alt || fallbackLabel,
        stripLabel: slide.stripLabel || fallbackLabel,
      });
    };

    if (Array.isArray(project.beats)) {
      project.beats.forEach((beat, beatIndex) => {
        if (Array.isArray(beat?.media?.slides)) {
          beat.media.slides.forEach((slide, slideIndex) => {
            pushSlide(slide, 'beat', beatIndex, slideIndex);
          });
        }
      });
    }

    if (Array.isArray(project.views)) {
      project.views.forEach((view, viewIndex) => {
        if (Array.isArray(view?.slides)) {
          view.slides.forEach((slide, slideIndex) => {
            pushSlide(slide, 'view', viewIndex, slideIndex);
          });
        }
      });
    }

    if (Array.isArray(project.slides)) {
      project.slides.forEach((slide, slideIndex) => {
        pushSlide(slide, 'slide', 0, slideIndex);
      });
    }

    // Vend rækkefølgen på hvert andet projekt, så mørkere fotos naturligt skifter med lyse admin-sider
    return projectIdx % 2 === 1 ? items.reverse() : items;
  });

  const interleaved = [];
  let cursor = 0;
  let added = true;
  while (added) {
    added = false;
    for (const bucket of buckets) {
      if (cursor < bucket.length) {
        interleaved.push(bucket[cursor]);
        added = true;
      }
    }
    cursor += 1;
  }

  return interleaved;
}

function renderTopStripCards(items, isClone = false) {
  return items
    .map(
      (item) => `
      <a
        href="#${escapeHtml(item.projectId)}"
        data-action="scroll-to"
        data-target="${escapeHtml(item.projectId)}"
        data-stage-kind="${escapeHtml(item.stageKind)}"
        data-stage-index="${item.stageIndex}"
        data-slide-index="${item.slideIndex}"
        ${isClone ? 'tabindex="-1"' : ''}
        aria-label="Hop til ${escapeHtml(item.projectTitle)}: ${escapeHtml(item.stripLabel)}"
        class="top-marquee-card group"
      >
        <div class="top-marquee-media">
          <img
            src="${escapeHtml(item.src)}"
            alt="${isClone ? '' : escapeHtml(item.alt)}"
            loading="eager"
            decoding="async"
            draggable="false"
            class="top-marquee-img h-full w-full object-cover object-top"
          />
          <div class="top-marquee-scrim" aria-hidden="true"></div>
          <span class="top-marquee-label">
            ${escapeHtml(item.stripLabel)}
          </span>
        </div>
      </a>
    `
    )
    .join('');
}

function mountTopStrip() {
  const slot = document.querySelector('[data-module-slot="top-strip"]');
  if (!slot || slot.dataset.marqueeMounted === 'true') return false;

  const items = collectTopStripItems(projectsData);
  if (!items.length) return false;

  slot.dataset.marqueeMounted = 'true';
  slot.className = 'relative z-10 w-full pb-5 pt-2 sm:pb-7 lg:pb-8';
  slot.innerHTML = `
    <div
      class="top-marquee-shell"
      aria-label="Udvalgte skærmbilleder fra projekterne"
    >
      <div class="marquee-viewport top-marquee-viewport">
        <div class="marquee-track top-marquee-track">
          <div class="marquee-group top-marquee-group">
            ${renderTopStripCards(items, false)}
          </div>
          <div class="marquee-group top-marquee-group marquee-clone" aria-hidden="true">
            ${renderTopStripCards(items, true)}
          </div>
        </div>
      </div>
    </div>
  `;

  return true;
}

function renderTechPills(isClone = false) {
  return TECH_BADGES.map(
    (badge) => `
      <span
        class="tech-pill${isClone ? ' tech-pill-clone' : ''}"
        data-brand="${escapeHtml(badge.label.toLowerCase().replace(/\s+/g, '-'))}"
        ${isClone ? 'aria-hidden="true"' : ''}
      >
        <span class="tech-pill-icon">${badge.icon}</span>
        <span>${escapeHtml(badge.label)}</span>
      </span>
    `
  ).join('');
}

export function initMarqueeStrips() {
  if (typeof window === 'undefined') return null;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const scrollTriggers = [];

  function mountSkillsStrip() {
    const slot = document.querySelector('[data-module-slot="skills-strip"]');
    if (!slot || slot.dataset.marqueeMounted === 'true') return false;

    slot.dataset.marqueeMounted = 'true';
    slot.className = 'w-full';
    slot.innerHTML = `
      <section
        id="vaerktoejer"
        aria-label="Værktøjerne i min hverdag"
        class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)] py-10 sm:py-14"
      >
        <div class="mx-auto max-w-6xl px-5 sm:px-8">
          <div class="skills-card-shell" data-skills-card-shell>
            <div class="flex flex-wrap items-start justify-between gap-3 px-5 pt-6 pb-4 sm:px-8 sm:pt-7 sm:pb-5">
              <div>
                <p class="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-soft)]">
                  Værktøjskasse
                </p>
                <h2 class="heading-agency mt-1.5 text-xl text-[var(--ink-primary)] sm:text-2xl">
                  Værktøjerne i min hverdag
                </h2>
              </div>

              <div class="matter-controls" data-matter-controls data-active="false" hidden>
                <button
                  type="button"
                  data-action="reset-matter"
                  class="matter-reset-btn"
                  aria-label="Slip værktøjerne igen"
                  title="Slip igen"
                  hidden
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                </button>
                <button
                  type="button"
                  data-action="toggle-matter"
                  class="matter-toggle-btn"
                  aria-pressed="false"
                >
                  <span data-matter-toggle-label>Tyngdekraft</span>
                </button>
              </div>
            </div>

            <div class="skills-stage border-t border-[var(--border-subtle)]" data-skills-stage data-mode="marquee">
              <div class="marquee-viewport skills-card-viewport py-5 sm:py-6">
                <div class="marquee-track skills-marquee-track">
                  <div class="marquee-group skills-glide-group">${renderTechPills(false)}</div>
                  <div class="marquee-group skills-glide-group marquee-clone" aria-hidden="true">${renderTechPills(true)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    return true;
  }

  function handleDeepLinkClick(event) {
    const card = event.target.closest('.top-marquee-card[data-target]');
    if (!card) return;

    const projectId = card.dataset.target;
    const stageKind = card.dataset.stageKind;
    const stageIndex = Number(card.dataset.stageIndex);
    const slideIndex = Number(card.dataset.slideIndex);

    if (projectId && stageKind) {
      window.dispatchEvent(
        new CustomEvent('portfolio:select-project-stage', {
          detail: {
            projectId,
            stageKind,
            stageIndex,
            slideIndex,
          },
        })
      );
    }
  }

  // Lyt på window i capture-fasen så fane-skift altid sker før anker-scroll
  window.addEventListener('click', handleDeepLinkClick, true);

  function mountAll() {
    const mountedTop = mountTopStrip();
    const mountedSkills = mountSkillsStrip();
    if (mountedTop || mountedSkills) {
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }
  }

  mountAll();

  const appRoot = document.querySelector('#app');
  const observer = appRoot
    ? new MutationObserver(() => {
        mountAll();
      })
    : null;

  if (observer && appRoot) {
    observer.observe(appRoot, { childList: true });
  }

  return {
    destroy() {
      window.removeEventListener('click', handleDeepLinkClick, true);
      observer?.disconnect();
      scrollTriggers.forEach((st) => st.kill());
      scrollTriggers.length = 0;
    },
  };
}
