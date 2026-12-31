import projectsData from '../data/projects.json';
import { CONTACT_CONFIG, SITE_PROFILE } from './site.js';
import { renderHeader } from './header.js';
import {
  renderChapters,
  renderBeatsStageContent,
  renderViewsStageContent,
} from './chapters.js';
import { renderProcessModal, renderPrivacyModal } from './modal.js';

export function initCore(root) {
  const projects = Array.isArray(projectsData) ? projectsData : [];
  const modalRoot = document.querySelector('#modal-root');

  const state = {
    mobileMenuOpen: false,
    beatByProject: {},
    viewByProject: {},
    activeProcessProjectId: null,
    privacyModalOpen: false,
  };

  let lockedScrollY = null;
  let copyResetTimer = null;
  let modalCloseTimer = null;
  const showcaseControllers = new Map();

  function clearShowcaseTimers(scope = root) {
    if (scope === root) {
      showcaseControllers.forEach((ctrl) => ctrl.destroy());
      showcaseControllers.clear();
      return;
    }

    scope.querySelectorAll('[data-showcase]').forEach((el) => {
      const id = el.dataset.showcase;
      const ctrl = showcaseControllers.get(id);
      if (ctrl) {
        ctrl.destroy();
        showcaseControllers.delete(id);
      }
    });
  }

  function setupShowcases(scope = root) {
    const containers = scope.querySelectorAll('[data-showcase]');

    containers.forEach((container) => {
      const id = container.dataset.showcase;
      const slideCount = Number(container.dataset.slideCount || 0);
      if (!id || slideCount <= 1) return;

      const existing = showcaseControllers.get(id);
      if (existing) {
        existing.destroy();
        showcaseControllers.delete(id);
      }

      let currentIndex = 0;

      function applySlide(nextIndex) {
        currentIndex = ((nextIndex % slideCount) + slideCount) % slideCount;
        container.dataset.currentSlide = String(currentIndex);

        const slides = container.querySelectorAll('img[data-slide-index]');
        slides.forEach((el) => {
          const idx = Number(el.dataset.slideIndex);
          el.dataset.active = String(idx === currentIndex);
        });

        const tabButtons = container.querySelectorAll('button[data-action="select-slide"]');
        tabButtons.forEach((btn) => {
          const idx = Number(btn.dataset.slideIndex);
          const isActive = idx === currentIndex;
          btn.dataset.active = String(isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });

        const activeBtn = container.querySelector(
          `button[data-action="select-slide"][data-slide-index="${currentIndex}"]`
        );
        const labelEl = container.querySelector('[data-showcase-label]');
        const counterEl = container.querySelector('[data-showcase-counter]');

        if (labelEl && activeBtn) {
          labelEl.textContent = activeBtn.dataset.slideLabel || activeBtn.textContent?.trim() || '';
        }

        if (counterEl) {
          counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slideCount).padStart(2, '0')}`;
        }
      }

      showcaseControllers.set(id, {
        goTo: applySlide,
        destroy() {},
      });
    });
  }

  function syncScrollLock(restoreScroll = true) {
    const shouldLock =
      state.mobileMenuOpen || Boolean(state.activeProcessProjectId) || state.privacyModalOpen;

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

  function syncMobileMenuUI(restoreScroll = true) {
    const overlay = root.querySelector('#mobile-overlay');
    const toggleBtn = root.querySelector('[data-action="toggle-mobile-menu"]');

    if (overlay) {
      overlay.dataset.open = String(state.mobileMenuOpen);
      overlay.setAttribute('aria-hidden', String(!state.mobileMenuOpen));
      if (state.mobileMenuOpen) {
        overlay.removeAttribute('inert');
      } else {
        overlay.setAttribute('inert', '');
      }
    }

    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', String(state.mobileMenuOpen));
    }

    syncScrollLock(restoreScroll);
  }

  function renderModal(restoreScroll = true) {
    if (!modalRoot) return;
    if (modalCloseTimer) {
      window.clearTimeout(modalCloseTimer);
      modalCloseTimer = null;
    }

    const processProject = projects.find((item) => item.id === state.activeProcessProjectId);
    if (processProject) {
      modalRoot.innerHTML = renderProcessModal(processProject);
      syncScrollLock(restoreScroll);
      return;
    }

    if (state.privacyModalOpen) {
      modalRoot.innerHTML = renderPrivacyModal(SITE_PROFILE, CONTACT_CONFIG);
      syncScrollLock(restoreScroll);
      return;
    }

    const existingModal = modalRoot.querySelector('[data-modal-dialog="true"]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (existingModal && !prefersReducedMotion) {
      existingModal.dataset.closing = 'true';
      modalCloseTimer = window.setTimeout(() => {
        modalCloseTimer = null;
        if (!state.activeProcessProjectId && !state.privacyModalOpen) {
          modalRoot.innerHTML = '';
          syncScrollLock(restoreScroll);
        }
      }, 190);
      return;
    }

    modalRoot.innerHTML = '';
    syncScrollLock(restoreScroll);
  }

  function syncProjectBeatUI(projectId, nextIndex) {
    const project = projects.find((item) => item.id === projectId);
    if (!project || !Array.isArray(project.beats)) return;
    if (nextIndex < 0 || nextIndex >= project.beats.length) return;
    if ((state.beatByProject[projectId] || 0) === nextIndex) return;

    state.beatByProject[projectId] = nextIndex;

    root
      .querySelectorAll(`[data-story-beat][data-project-id="${projectId}"]`)
      .forEach((el) => {
        const idx = Number(el.dataset.storyBeat);
        const isActive = idx === nextIndex;
        el.dataset.active = String(isActive);

        const button = el.querySelector('button[data-action="select-beat"]');
        if (button) {
          button.setAttribute('aria-pressed', String(isActive));
        }
      });

    root
      .querySelectorAll(`[data-mobile-beat-tab][data-project-id="${projectId}"]`)
      .forEach((btn) => {
        const idx = Number(btn.dataset.mobileBeatTab);
        const isActive = idx === nextIndex;
        btn.dataset.active = String(isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

    const mobileDesc = root.querySelector(`[data-mobile-beat-desc="${projectId}"]`);
    if (mobileDesc) {
      const activeBeat = project.beats[nextIndex];
      mobileDesc.textContent = activeBeat?.teaser || activeBeat?.text || '';
      mobileDesc.classList.remove('stage-swap-enter');
      void mobileDesc.offsetWidth;
      mobileDesc.classList.add('stage-swap-enter');
    }

    const stage = root.querySelector(`[data-project-stage="${projectId}"]`);
    if (stage) {
      clearShowcaseTimers(stage);
      stage.innerHTML = renderBeatsStageContent(project, nextIndex);
      const firstChild = stage.firstElementChild;
      if (firstChild) {
        firstChild.classList.add('stage-swap-enter');
      }
      setupShowcases(stage);
    }
  }

  function syncProjectViewUI(projectId, nextIndex) {
    const project = projects.find((item) => item.id === projectId);
    if (!project || !Array.isArray(project.views)) return;
    const flatSlides = project.views.flatMap((view) =>
      Array.isArray(view.slides) && view.slides.length > 0 ? view.slides : [view]
    );
    if (nextIndex < 0 || nextIndex >= flatSlides.length) return;
    if ((state.viewByProject[projectId] || 0) === nextIndex) return;

    state.viewByProject[projectId] = nextIndex;
    const nextSlide = flatSlides[nextIndex];

    const stage = root.querySelector(`[data-project-stage="${projectId}"]`);
    if (!stage) return;

    const viewsStage = stage.querySelector('[data-views-stage="true"]');
    const imgEl = viewsStage?.querySelector('img[data-stage-zoomable="true"]');

    if (viewsStage && imgEl && nextSlide) {
      viewsStage.dataset.currentView = String(nextIndex);

      const buttons = viewsStage.querySelectorAll('button[data-action="select-project-view"]');
      buttons.forEach((btn) => {
        const idx = Number(btn.dataset.viewIndex);
        const isActive = idx === nextIndex;
        btn.dataset.active = String(isActive);
        btn.setAttribute('aria-pressed', String(isActive));
        if (isActive) {
          btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
        }
      });

      const counter = viewsStage.querySelector('[data-views-counter]');
      if (counter) {
        counter.textContent = `${String(nextIndex + 1).padStart(2, '0')} / ${String(flatSlides.length).padStart(2, '0')}`;
      }

      const swapImg = () => {
        imgEl.setAttribute('src', nextSlide.src);
        imgEl.setAttribute('alt', nextSlide.alt || project.title);
        imgEl.classList.remove('stage-swap-enter');
        void imgEl.offsetWidth;
        imgEl.classList.add('stage-swap-enter');
      };

      const preloader = new Image();
      preloader.src = nextSlide.src;
      if (preloader.complete) {
        swapImg();
      } else if (typeof preloader.decode === 'function') {
        preloader.decode().then(swapImg).catch(swapImg);
      } else {
        preloader.onload = swapImg;
        preloader.onerror = swapImg;
      }
      return;
    }

    clearShowcaseTimers(stage);
    stage.innerHTML = renderViewsStageContent(project, nextIndex);
    setupShowcases(stage);
  }

  function preloadCaseImages() {
    const urls = new Set();
    projects.forEach((p) => {
      p.beats?.forEach((b) => b.media?.slides?.forEach((s) => s.src && urls.add(s.src)));
      p.views?.forEach((v) => {
        if (Array.isArray(v.slides)) {
          v.slides.forEach((s) => s.src && urls.add(s.src));
        } else if (v.src) {
          urls.add(v.src);
        }
      });
    });
    const run = () => {
      urls.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 1500 });
    } else {
      window.setTimeout(run, 800);
    }
  }

  async function handleCopyEmail(button) {
    const email = CONTACT_CONFIG.email;
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const helper = document.createElement('textarea');
      helper.value = email;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(helper);
    }

    if (copyResetTimer) {
      window.clearTimeout(copyResetTimer);
    }

    const originalHtml = button.dataset.originalHtml || button.innerHTML;
    if (!button.dataset.originalHtml) {
      button.dataset.originalHtml = originalHtml;
    }

    if (copied) {
      button.innerHTML = `
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#166534" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 8.5l3.2 3.2L13 4.8" />
        </svg>
        <span style="color: #166534;">Kopieret</span>
      `;
      button.style.borderColor = 'rgba(22, 101, 52, 0.45)';
    } else {
      button.textContent = email;
      button.style.borderColor = 'var(--accent)';
    }
    button.style.color = 'var(--ink-primary)';

    copyResetTimer = window.setTimeout(() => {
      if (document.body.contains(button)) {
        button.innerHTML = button.dataset.originalHtml;
        button.style.borderColor = '';
        button.style.color = '';
      }
    }, 2000);
  }

  function setFormFeedback(feedbackEl, type, message) {
    if (!feedbackEl) return;
    feedbackEl.classList.remove(
      'hidden',
      'border-[var(--accent)]',
      'bg-[var(--accent)]/10',
      'text-[var(--ink-primary)]',
      'border-red-500/60',
      'bg-red-500/10',
      'text-red-700'
    );

    if (type === 'error') {
      feedbackEl.classList.add('border-red-500/60', 'bg-red-500/10', 'text-red-700');
    } else {
      feedbackEl.classList.add(
        'border-[var(--accent)]',
        'bg-[var(--accent)]/10',
        'text-[var(--ink-primary)]'
      );
    }

    feedbackEl.textContent = message;
  }

  async function handleContactSubmit(event) {
    const form = event.target.closest('#contact-form');
    if (!form) return;

    event.preventDefault();

    const feedbackEl = form.querySelector('#contact-feedback');
    const submitBtn = form.querySelector('[data-contact-submit]');
    const formData = new FormData(form);

    const name = String(formData.get('name') || '').trim();
    const contact = String(formData.get('contact') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !contact || !message) {
      setFormFeedback(
        feedbackEl,
        'error',
        'Udfyld venligst både navn, e-mail/telefon og en kort beskrivelse af opgaven.'
      );
      return;
    }

    if (!CONTACT_CONFIG.formEndpoint) {
      setFormFeedback(
        feedbackEl,
        'success',
        `Tak for beskeden, ${name}. Formularen er klar til opkobling ved lancering (se CONTACT_CONFIG i src/core/site.js). Indtil da kan du skrive direkte til ${CONTACT_CONFIG.email}.`
      );
      form.reset();
      return;
    }

    const payload = {
      name,
      contact,
      message,
    };

    if (formData.get('botcheck')) {
      form.reset();
      return;
    }

    if (CONTACT_CONFIG.web3FormsKey) {
      payload.access_key = CONTACT_CONFIG.web3FormsKey;
      payload.subject = 'Ny henvendelse fra filipdamsgaard.dk';
      payload.from_name = name;
    }

    try {
      if (submitBtn) submitBtn.disabled = true;

      const response = await fetch(CONTACT_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || (result && result.success === false)) {
        throw new Error('Request failed');
      }

      setFormFeedback(
        feedbackEl,
        'success',
        `Tak for din besked, ${name}. Jeg vender tilbage hurtigst muligt.`
      );
      form.reset();
    } catch {
      setFormFeedback(
        feedbackEl,
        'error',
        `Noget gik galt ved afsendelsen. Prøv igen, eller skriv direkte til ${CONTACT_CONFIG.email}.`
      );
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  function syncHeaderScroll() {
    const header = root.querySelector('[data-site-header]');
    if (!header) return;
    const currentY = lockedScrollY !== null ? lockedScrollY : window.scrollY;
    header.dataset.scrolled = String(currentY >= 40);
  }

  function render(restoreScroll = true) {
    clearShowcaseTimers(root);

    root.innerHTML = `
      <div class="min-h-screen bg-[var(--bg-base)] text-[var(--ink-primary)]">
        ${renderHeader(state)}
        ${renderChapters(state, projects)}
      </div>
    `;

    syncScrollLock(restoreScroll);
    syncHeaderScroll();
    setupShowcases(root);
  }

  function handleClick(event) {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.dataset.action;

    if (action === 'toggle-mobile-menu') {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      if (state.activeProcessProjectId || state.privacyModalOpen) {
        state.activeProcessProjectId = null;
        state.privacyModalOpen = false;
        renderModal(false);
      }
      syncMobileMenuUI(true);
      return;
    }

    if (action === 'close-mobile-menu') {
      if (state.mobileMenuOpen) {
        state.mobileMenuOpen = false;
        syncMobileMenuUI(true);
      }
      return;
    }

    if (action === 'open-process') {
      const projectId = trigger.dataset.projectId;
      if (projects.some((item) => item.id === projectId)) {
        state.activeProcessProjectId = projectId;
        state.privacyModalOpen = false;
        if (state.mobileMenuOpen) {
          state.mobileMenuOpen = false;
          syncMobileMenuUI(false);
        }
        renderModal();
      }
      return;
    }

    if (action === 'close-process') {
      if (state.activeProcessProjectId) {
        state.activeProcessProjectId = null;
        renderModal(true);
      }
      return;
    }

    if (action === 'open-privacy') {
      state.privacyModalOpen = true;
      state.activeProcessProjectId = null;
      if (state.mobileMenuOpen) {
        state.mobileMenuOpen = false;
        syncMobileMenuUI(false);
      }
      renderModal();
      return;
    }

    if (action === 'close-privacy') {
      if (state.privacyModalOpen) {
        state.privacyModalOpen = false;
        renderModal(true);
      }
      return;
    }

    if (action === 'scroll-to') {
      const targetId = trigger.dataset.target;
      if (targetId === 'top') {
        event.preventDefault();
        if (state.mobileMenuOpen) {
          state.mobileMenuOpen = false;
          syncMobileMenuUI(false);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        event.preventDefault();
        if (state.mobileMenuOpen) {
          state.mobileMenuOpen = false;
          syncMobileMenuUI(true);
        }
        const freshTarget = document.getElementById(targetId);
        freshTarget?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    if (action === 'select-beat') {
      const projectId = trigger.dataset.projectId;
      const nextIndex = Number(trigger.dataset.beatIndex);
      if (projectId && !Number.isNaN(nextIndex)) {
        syncProjectBeatUI(projectId, nextIndex);
      }
      return;
    }

    if (action === 'select-project-view') {
      const projectId = trigger.dataset.projectId;
      const nextIndex = Number(trigger.dataset.viewIndex);
      if (projectId && !Number.isNaN(nextIndex)) {
        syncProjectViewUI(projectId, nextIndex);
      }
      return;
    }

    if (action === 'select-slide') {
      const showcaseId = trigger.dataset.showcaseId;
      const slideIndex = Number(trigger.dataset.slideIndex);
      const ctrl = showcaseId ? showcaseControllers.get(showcaseId) : null;
      if (ctrl && !Number.isNaN(slideIndex)) {
        ctrl.goTo(slideIndex);
      }
      return;
    }

    if (action === 'copy-email') {
      handleCopyEmail(trigger);
    }
  }

  function handleKeydown(event) {
    if (event.key !== 'Escape') return;

    if (state.activeProcessProjectId || state.privacyModalOpen) {
      state.activeProcessProjectId = null;
      state.privacyModalOpen = false;
      renderModal(true);
      return;
    }

    if (state.mobileMenuOpen) {
      state.mobileMenuOpen = false;
      syncMobileMenuUI(true);
    }
  }

  function handleProjectStageEvent(event) {
    const detail = event.detail;
    if (!detail || !detail.projectId) return;

    const { projectId, stageKind, stageIndex, slideIndex } = detail;
    const numericStage = Number(stageIndex);
    const numericSlide = Number(slideIndex);

    if (stageKind === 'beat' && !Number.isNaN(numericStage)) {
      syncProjectBeatUI(projectId, numericStage);
      const showcaseId = `project-${projectId}-beat-${numericStage}`;
      const ctrl = showcaseControllers.get(showcaseId);
      if (ctrl && !Number.isNaN(numericSlide)) {
        ctrl.goTo(numericSlide);
      }
      return;
    }

    if (stageKind === 'view' && !Number.isNaN(numericStage)) {
      syncProjectViewUI(projectId, numericStage);
      const showcaseId = `project-${projectId}-view-${numericStage}`;
      const ctrl = showcaseControllers.get(showcaseId);
      if (ctrl && !Number.isNaN(numericSlide)) {
        ctrl.goTo(numericSlide);
      }
    }
  }

  root.addEventListener('click', handleClick);
  modalRoot?.addEventListener('click', handleClick);
  root.addEventListener('submit', handleContactSubmit);
  window.addEventListener('keydown', handleKeydown);
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  window.addEventListener('portfolio:select-project-stage', handleProjectStageEvent);

  if (root.dataset.prerendered === 'true' && root.children.length > 0) {
    syncScrollLock(false);
    syncHeaderScroll();
    setupShowcases(root);
  } else {
    render();
  }
  renderModal(false);
  preloadCaseImages();
}
