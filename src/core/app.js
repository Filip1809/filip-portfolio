import projectsData from '../data/projects.json';
import { renderSidebar } from './sidebar.js';
import {
  renderContact,
  renderOverview,
  renderProjectDetail,
  renderTopBar,
} from './views.js';

function parseHashRoute(projects) {
  const hash = window.location.hash.replace(/^#/, '');

  if (hash === 'kontakt') {
    return { view: 'contact', selectedProjectId: null };
  }

  if (hash.startsWith('projekt/')) {
    const projectId = hash.slice('projekt/'.length);
    const match = projects.find((item) => item.id === projectId);
    if (match) {
      return { view: 'project', selectedProjectId: match.id };
    }
  }

  return { view: 'overview', selectedProjectId: null };
}

function updateHash(state) {
  let targetHash = '#overblik';

  if (state.view === 'contact') {
    targetHash = '#kontakt';
  } else if (state.view === 'project' && state.selectedProjectId) {
    targetHash = `#projekt/${state.selectedProjectId}`;
  }

  if (window.location.hash !== targetHash) {
    window.history.pushState(null, '', targetHash);
  }
}

export function initCore(root) {
  const projects = Array.isArray(projectsData) ? projectsData : [];
  const initialRoute = parseHashRoute(projects);

  const state = {
    view: initialRoute.view,
    selectedProjectId: initialRoute.selectedProjectId,
    filter: 'alle',
    mobileMenuOpen: false,
  };

  function render() {
    const activeProject = projects.find((item) => item.id === state.selectedProjectId);

    let mainContent = '';
    if (state.view === 'project' && activeProject) {
      mainContent = renderProjectDetail(activeProject, projects);
    } else if (state.view === 'contact') {
      mainContent = renderContact();
    } else {
      mainContent = renderOverview(state, projects);
    }

    root.innerHTML = `
      <div class="min-h-screen bg-[var(--bg-base)] text-[var(--ink-primary)]">
        ${renderSidebar(state, projects)}

        <div class="flex min-h-screen flex-col lg:pl-72">
          ${renderTopBar(state, projects)}

          <main class="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
            ${mainContent}
          </main>
        </div>
      </div>
    `;
  }

  function handleClick(event) {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.dataset.action;

    if (action === 'navigate') {
      state.view = trigger.dataset.view || 'overview';
      if (state.view !== 'project') {
        state.selectedProjectId = null;
      }
      state.mobileMenuOpen = false;
      updateHash(state);
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (action === 'select-project') {
      const projectId = trigger.dataset.projectId;
      if (!projects.some((item) => item.id === projectId)) return;

      state.view = 'project';
      state.selectedProjectId = projectId;
      state.mobileMenuOpen = false;
      updateHash(state);
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (action === 'set-filter') {
      state.filter = trigger.dataset.filter || 'alle';
      render();
      return;
    }

    if (action === 'toggle-mobile-menu') {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
      return;
    }

    if (action === 'close-mobile-menu') {
      state.mobileMenuOpen = false;
      render();
    }
  }

  function handleKeydown(event) {
    if (event.key === 'Escape' && state.mobileMenuOpen) {
      state.mobileMenuOpen = false;
      render();
    }
  }

  function handleHashChange() {
    const route = parseHashRoute(projects);
    state.view = route.view;
    state.selectedProjectId = route.selectedProjectId;
    state.mobileMenuOpen = false;
    render();
  }

  root.addEventListener('click', handleClick);
  window.addEventListener('keydown', handleKeydown);
  window.addEventListener('hashchange', handleHashChange);

  render();
}
