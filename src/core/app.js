import projectsData from '../data/projects.json';
import { renderHeader } from './header.js';
import { renderChapters, renderFeaturedStageContent } from './chapters.js';
import { renderProcessModal } from './modal.js';

export function initCore(root) {
  const projects = Array.isArray(projectsData) ? projectsData : [];
  const featuredProject = projects.find((item) => item.featured) || projects[0];

  const state = {
    mobileMenuOpen: false,
    activeBeatIndex: 0,
    activeProcessProjectId: null,
  };

  let beatObserver = null;

  function syncScrollLock() {
    const shouldLock = state.mobileMenuOpen || Boolean(state.activeProcessProjectId);
    const overflowValue = shouldLock ? 'hidden' : '';
    document.documentElement.style.overflow = overflowValue;
    document.body.style.overflow = overflowValue;
  }

  function syncActiveBeatUI(nextIndex) {
    if (!featuredProject || !Array.isArray(featuredProject.beats)) return;
    if (nextIndex < 0 || nextIndex >= featuredProject.beats.length) return;
    if (state.activeBeatIndex === nextIndex) return;

    state.activeBeatIndex = nextIndex;

    root.querySelectorAll('[data-story-beat]').forEach((el) => {
      const idx = Number(el.dataset.storyBeat);
      const isActive = idx === state.activeBeatIndex;
      el.dataset.active = String(isActive);
      el.classList.toggle('opacity-100', isActive);
      el.classList.toggle('opacity-70', !isActive);
    });

    const stage = root.querySelector('#featured-stage');
    if (stage) {
      stage.innerHTML = renderFeaturedStageContent(featuredProject, state.activeBeatIndex);
    }
  }

  function observeStoryBeats() {
    if (beatObserver) {
      beatObserver.disconnect();
      beatObserver = null;
    }

    const beatElements = root.querySelectorAll('[data-story-beat]');
    if (!beatElements.length || typeof IntersectionObserver === 'undefined') return;

    beatObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const nextIndex = Number(visible[0].target.dataset.storyBeat);
          syncActiveBeatUI(nextIndex);
        }
      },
      {
        rootMargin: '-32% 0px -42% 0px',
        threshold: [0.25, 0.5, 0.75],
      }
    );

    beatElements.forEach((el) => beatObserver.observe(el));
  }

  function render() {
    const processProject = projects.find((item) => item.id === state.activeProcessProjectId);

    root.innerHTML = `
      <div class="min-h-screen bg-[var(--bg-base)] text-[var(--ink-primary)]">
        ${renderHeader(state)}
        ${renderChapters(state, projects)}
        ${renderProcessModal(processProject)}
      </div>
    `;

    syncScrollLock();
    observeStoryBeats();
  }

  function handleClick(event) {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.dataset.action;

    if (action === 'toggle-mobile-menu') {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      state.activeProcessProjectId = null;
      render();
      return;
    }

    if (action === 'close-mobile-menu') {
      if (state.mobileMenuOpen) {
        state.mobileMenuOpen = false;
        render();
      }
      return;
    }

    if (action === 'open-process') {
      const projectId = trigger.dataset.projectId;
      if (projects.some((item) => item.id === projectId)) {
        state.activeProcessProjectId = projectId;
        state.mobileMenuOpen = false;
        render();
      }
      return;
    }

    if (action === 'close-process') {
      if (state.activeProcessProjectId) {
        state.activeProcessProjectId = null;
        render();
      }
      return;
    }

    if (action === 'scroll-to') {
      const targetId = trigger.dataset.target;
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        event.preventDefault();
        if (state.mobileMenuOpen) {
          state.mobileMenuOpen = false;
          render();
        }
        const freshTarget = document.getElementById(targetId);
        freshTarget?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    if (action === 'select-beat') {
      const nextIndex = Number(trigger.dataset.beatIndex);
      if (!Number.isNaN(nextIndex)) {
        syncActiveBeatUI(nextIndex);
      }
    }
  }

  function handleKeydown(event) {
    if (event.key !== 'Escape') return;

    if (state.activeProcessProjectId) {
      state.activeProcessProjectId = null;
      render();
      return;
    }

    if (state.mobileMenuOpen) {
      state.mobileMenuOpen = false;
      render();
    }
  }

  root.addEventListener('click', handleClick);
  window.addEventListener('keydown', handleKeydown);

  render();
}
