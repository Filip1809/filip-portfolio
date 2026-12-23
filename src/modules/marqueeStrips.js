import projectsData from '../data/projects.json';
import { escapeHtml } from '../core/utils.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SKILLS_STRIP_ITEMS = [
  'HTML',
  'CSS',
  'JavaScript',
  'Tailwind CSS',
  'Vite',
  'Firebase',
  'Cloudinary',
  'Danske admin-paneler',
  'Mobil først',
  'Fast pris',
  'Ingen låsning',
];

function collectTopStripItems(projects) {
  const featured = (Array.isArray(projects) ? projects : []).filter(
    (project) => project.featured !== false
  );

  const buckets = featured.map((project) => {
    const items = [];
    const seen = new Set();

    const pushSlide = (slide) => {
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
        src: slide.src,
        alt: slide.alt || fallbackLabel,
        stripLabel: slide.stripLabel || fallbackLabel,
      });
    };

    if (Array.isArray(project.beats)) {
      project.beats.forEach((beat) => {
        if (Array.isArray(beat?.media?.slides)) {
          beat.media.slides.forEach(pushSlide);
        }
      });
    }

    if (Array.isArray(project.views)) {
      project.views.forEach((view) => {
        if (Array.isArray(view?.slides)) {
          view.slides.forEach(pushSlide);
        }
      });
    }

    if (Array.isArray(project.slides)) {
      project.slides.forEach(pushSlide);
    }

    return items;
  });

  // Flet projekterne skiftevis, så båndet viser variation på tværs af cases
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
            class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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

function renderSkillsItems() {
  return SKILLS_STRIP_ITEMS.map(
    (label) => `
      <span class="skills-marquee-item">${escapeHtml(label)}</span>
      <span class="skills-marquee-dot" aria-hidden="true"></span>
    `
  ).join('');
}

function mountSkillsStrip() {
  const slot = document.querySelector('[data-module-slot="skills-strip"]');
  if (!slot || slot.dataset.marqueeMounted === 'true') return false;

  slot.dataset.marqueeMounted = 'true';
  slot.className = 'w-full';
  slot.innerHTML = `
    <section
      aria-label="Værktøjer og fokusområder"
      class="skills-marquee-shell border-y border-[var(--border-subtle)] bg-[var(--bg-base)] py-4 sm:py-5"
    >
      <div class="marquee-viewport skills-marquee-viewport">
        <div class="marquee-track skills-marquee-track">
          <div class="marquee-group skills-marquee-group">
            ${renderSkillsItems()}
          </div>
          <div class="marquee-group skills-marquee-group marquee-clone" aria-hidden="true">
            ${renderSkillsItems()}
          </div>
        </div>
      </div>
    </section>
  `;

  return true;
}

export function initMarqueeStrips() {
  if (typeof window === 'undefined') return null;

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
      observer?.disconnect();
    },
  };
}
