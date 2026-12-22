import projectsData from '../data/projects.json';
import { renderHeader } from './header.js';
import {
  renderChapters,
  renderFeaturedStageContent,
  renderSecondaryStageContent,
} from './chapters.js';
import { renderProcessModal } from './modal.js';

export function initCore(root) {
  const projects = Array.isArray(projectsData) ? projectsData : [];
  const featuredProject = projects.find((item) => item.featured) || projects[0];

  const state = {
    mobileMenuOpen: false,
    activeBeatIndex: 0,
    secondaryViewByProject: {},
    activeProcessProjectId: null,
  };

  let lockedScrollY = null;

  function syncScrollLock(restoreScroll = true) {
    const shouldLock = state.mobileMenuOpen || Boolean(state.activeProcessProjectId);

    if (shouldLock && lockedScrollY === null) {
      lockedScrollY = window.scrollY;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${lockedScrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      return;
    }

    if (!shouldLock && lockedScrollY !== null) {
      const savedY = lockedScrollY;
      lockedScrollY = null;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      if (restoreScroll) {
        window.scrollTo({ top: savedY, behavior: 'instant' });
      }
    }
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

      const button = el.querySelector('button[data-action="select-beat"]');
      if (button) {
        button.setAttribute('aria-pressed', String(isActive));
      }
    });

    const stage = root.querySelector('#featured-stage');
    if (stage) {
      stage.innerHTML = renderFeaturedStageContent(featuredProject, state.activeBeatIndex);
    }
  }

  function syncSecondaryViewUI(projectId, nextIndex) {
    const project = projects.find((item) => item.id === projectId);
    if (!project || !Array.isArray(project.views)) return;
    if (nextIndex < 0 || nextIndex >= project.views.length) return;
    if ((state.secondaryViewByProject[projectId] || 0) === nextIndex) return;

    state.secondaryViewByProject[projectId] = nextIndex;

    const stage = root.querySelector(`#secondary-stage-${projectId}`);
    if (stage) {
      stage.innerHTML = renderSecondaryStageContent(project, nextIndex);
    }
  }

  function render(restoreScroll = true) {
    const processProject = projects.find((item) => item.id === state.activeProcessProjectId);

    root.innerHTML = `
      <div class="min-h-screen bg-[var(--bg-base)] text-[var(--ink-primary)]">
        ${renderHeader(state)}
        ${renderChapters(state, projects)}
        ${renderProcessModal(processProject)}
      </div>
    `;

    syncScrollLock(restoreScroll);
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
          render(true);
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
      return;
    }

    if (action === 'select-secondary-view') {
      const projectId = trigger.dataset.projectId;
      const nextIndex = Number(trigger.dataset.viewIndex);
      if (projectId && !Number.isNaN(nextIndex)) {
        syncSecondaryViewUI(projectId, nextIndex);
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
