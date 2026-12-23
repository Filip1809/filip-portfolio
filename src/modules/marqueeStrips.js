import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import projectsData from '../data/projects.json';
import { escapeHtml } from '../core/utils.js';

gsap.registerPlugin(ScrollTrigger);

const TECH_BADGES = [
  {
    label: 'HTML',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3l1.6 15.8L12 21l6.4-2.2L20 3H4z"/><path d="M8.5 8h7l-.3 3H9.3l.3 3.2L12 15l2.4-.8.2-2"/></svg>',
  },
  {
    label: 'CSS',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3l1.6 15.8L12 21l6.4-2.2L20 3H4z"/><path d="M8 8h8l-.5 3.5H9.5"/><path d="M9.8 14.5l2.2.8 2.2-.8.3-3"/></svg>',
  },
  {
    label: 'JavaScript',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10.5 10v5.2a1.8 1.8 0 0 1-3 .9"/><path d="M16.5 11.2c-.3-.7-1-1.2-1.8-1.2-1 0-1.7.6-1.7 1.4 0 2 3.8 1.2 3.8 3.6 0 1-.8 1.8-2 1.8-1 0-1.8-.5-2.1-1.3"/></svg>',
  },
  {
    label: 'Tailwind CSS',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10.5c1-2.5 2.6-3.7 5-3.5 3.3.3 3.7 3.7 7 3.5-1 2.5-2.6 3.7-5 3.5-3.3-.3-3.7-3.7-7-3.5z"/><path d="M3 16c1-2.5 2.6-3.7 5-3.5 3.3.3 3.7 3.7 7 3.5-1 2.5-2.6 3.7-5 3.5-3.3-.3-3.7-3.7-7-3.5z"/></svg>',
  },
  {
    label: 'Vite',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3L4.5 13.5h6.2L10 21l9.5-11h-6.2L13 3z"/></svg>',
  },
  {
    label: 'Firebase',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 17.5L8.2 4.5l3.8 7 3.8-4.5 2.7 10.5L12 21l-6.5-3.5z"/><path d="M5.5 17.5L12 11.5"/></svg>',
  },
  {
    label: 'Cloudinary',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 18h9a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 6.8 8.6 3.8 3.8 0 0 0 7.5 18z"/><path d="M12 11.5v4"/><path d="M10.2 13.3L12 11.5l1.8 1.8"/></svg>',
  },
  {
    label: 'GitHub',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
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
        aria-label="Teknologier og værktøjskasse"
        class="skills-marquee-shell border-y border-[var(--border-subtle)] bg-[var(--bg-base)] py-6 sm:py-7"
      >
        <div class="skills-glide-viewport">
          <div class="skills-glide-track" data-skills-glide-track>
            <div class="skills-glide-group" aria-hidden="true">${renderTechPills(true)}</div>
            <div class="skills-glide-group">${renderTechPills(false)}</div>
            <div class="skills-glide-group" aria-hidden="true">${renderTechPills(true)}</div>
          </div>
        </div>
      </section>
    `;

    if (!prefersReducedMotion) {
      const shell = slot.querySelector('.skills-marquee-shell');
      const track = slot.querySelector('[data-skills-glide-track]');
      if (shell && track) {
        const tween = gsap.fromTo(
          track,
          { x: 110 },
          {
            x: -110,
            ease: 'none',
            scrollTrigger: {
              trigger: shell,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
        if (tween.scrollTrigger) {
          scrollTriggers.push(tween.scrollTrigger);
        }
      }
    }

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
