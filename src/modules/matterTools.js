import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIMENTS } from '../config/experiments.js';

let matterModulePromise = null;

async function loadMatter() {
  if (!matterModulePromise) {
    matterModulePromise = import('matter-js').then((mod) => mod.default || mod);
  }
  return matterModulePromise;
}

/**
 * Playable 2D gravity sandbox inside "Værktøjerne i min hverdag".
 * - Calm infinite marquee by default
 * - Dynamically imports `matter-js` ONLY when activated
 * - Removes Matter's mousewheel listeners so Lenis page scroll is never blocked
 * - Respects `EXPERIMENTS.matterPhysics` and `prefers-reduced-motion: reduce`
 */
export function initMatterTools() {
  if (typeof window === 'undefined') return null;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  function syncControlsVisibility() {
    const controls = document.querySelector('[data-matter-controls]');
    if (!controls) return;
    const nextHidden = !(Boolean(EXPERIMENTS.matterPhysics) && !prefersReducedMotion);
    if (controls.hidden !== nextHidden) {
      controls.hidden = nextHidden;
    }
  }

  if (!EXPERIMENTS.matterPhysics || prefersReducedMotion) {
    syncControlsVisibility();
    delete window.__portfolioMatterTools;
    return null;
  }

  let active = false;
  let busy = false;
  let MatterRef = null;
  let engine = null;
  let runner = null;
  let mouse = null;
  let mouseConstraint = null;
  let bodies = [];
  let wallBodies = [];
  let pillNodes = [];
  let arenaEl = null;
  let resizeObserver = null;
  let afterUpdateHandler = null;
  let refreshTimer = null;

  function getShell() {
    return document.querySelector('[data-skills-card-shell]');
  }

  function getControls() {
    return {
      controls: document.querySelector('[data-matter-controls]'),
      toggleBtn: document.querySelector('[data-action="toggle-matter"]'),
      toggleLabel: document.querySelector('[data-matter-toggle-label]'),
      resetBtn: document.querySelector('[data-action="reset-matter"]'),
    };
  }

  function updateButtons() {
    const { controls, toggleBtn, toggleLabel, resetBtn } = getControls();
    if (!controls || !toggleBtn || !toggleLabel) return;
    const nextActive = String(active);
    const nextLabel = active ? 'Tilbage til bånd' : 'Tyngdekraft';

    if (controls.hidden) controls.hidden = false;
    if (controls.dataset.active !== nextActive) controls.dataset.active = nextActive;
    if (toggleBtn.getAttribute('aria-pressed') !== nextActive) {
      toggleBtn.setAttribute('aria-pressed', nextActive);
    }
    if (toggleLabel.textContent !== nextLabel) {
      toggleLabel.textContent = nextLabel;
    }
    if (resetBtn && resetBtn.hidden !== !active) {
      resetBtn.hidden = !active;
    }
  }

  function notifyState() {
    window.dispatchEvent(
      new CustomEvent('portfolio:matter-changed', { detail: { active } })
    );
  }

  function getArenaHeight() {
    return window.innerWidth < 640 ? 240 : 280;
  }

  function scheduleScrollTriggerRefresh() {
    if (refreshTimer) window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 340);
  }

  function clearPhysicsWorld() {
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }

    if (MatterRef && engine && afterUpdateHandler) {
      MatterRef.Events.off(engine, 'afterUpdate', afterUpdateHandler);
      afterUpdateHandler = null;
    }

    if (mouse && mouse.element && mouse.mousedown) {
      mouse.element.removeEventListener('mousedown', mouse.mousedown);
      mouse.element.removeEventListener('mousemove', mouse.mousemove);
      mouse.element.removeEventListener('mouseup', mouse.mouseup);
      mouse.element.removeEventListener('touchstart', mouse.mousedown);
      mouse.element.removeEventListener('touchmove', mouse.mousemove);
      mouse.element.removeEventListener('touchend', mouse.mouseup);
      if (mouse.mousewheel) {
        mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
        mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
        mouse.element.removeEventListener('wheel', mouse.mousewheel);
      }
    }

    if (MatterRef && runner) {
      MatterRef.Runner.stop(runner);
    }
    if (MatterRef && engine) {
      MatterRef.World.clear(engine.world, false);
      MatterRef.Engine.clear(engine);
    }

    runner = null;
    engine = null;
    mouse = null;
    mouseConstraint = null;
    bodies = [];
    wallBodies = [];
    pillNodes = [];

    if (arenaEl) {
      arenaEl.innerHTML = '';
      arenaEl.remove();
      arenaEl = null;
    }
  }

  function buildWalls(Matter, width, height) {
    const thickness = 80;
    const floor = Matter.Bodies.rectangle(
      width / 2,
      height + thickness / 2,
      width + thickness * 2,
      thickness,
      { isStatic: true, friction: 0.4, restitution: 0.35 }
    );
    const left = Matter.Bodies.rectangle(
      -thickness / 2,
      height / 2 - 120,
      thickness,
      height + 600,
      { isStatic: true, friction: 0.25, restitution: 0.45 }
    );
    const right = Matter.Bodies.rectangle(
      width + thickness / 2,
      height / 2 - 120,
      thickness,
      height + 600,
      { isStatic: true, friction: 0.25, restitution: 0.45 }
    );
    return [floor, left, right];
  }

  function positionPillsFromTop(Matter, width) {
    const count = bodies.length;
    const margin = Math.min(48, width * 0.08);
    const usable = Math.max(120, width - margin * 2);

    bodies.forEach((body, idx) => {
      const node = pillNodes[idx];
      const pillW = node?.offsetWidth || 110;
      const spreadX =
        count > 1 ? margin + (usable / (count - 1)) * idx : width / 2;
      const jitterX = (Math.random() - 0.5) * Math.min(36, usable / Math.max(count, 2));
      const clampedX = Math.max(pillW / 2 + 10, Math.min(width - pillW / 2 - 10, spreadX + jitterX));
      const dropY = -28 - (idx % 3) * 44 - Math.random() * 24;

      Matter.Body.setPosition(body, { x: clampedX, y: dropY });
      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 3.2,
        y: Math.random() * 1.4,
      });
      Matter.Body.setAngle(body, (Math.random() - 0.5) * 0.45);
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.06);
    });
  }

  function syncDom() {
    for (let i = 0; i < bodies.length; i += 1) {
      const body = bodies[i];
      const node = pillNodes[i];
      if (!node) continue;
      const w = node.offsetWidth;
      const h = node.offsetHeight;
      node.style.transform = `translate3d(${(body.position.x - w / 2).toFixed(2)}px, ${(body.position.y - h / 2).toFixed(2)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
    }
  }

  async function activate() {
    if (active || busy) return;
    const shell = getShell();
    if (!shell) return;

    const stage = shell.querySelector('[data-skills-stage]');
    const sourceGroup = shell.querySelector('.skills-glide-group:not(.marquee-clone)');
    if (!stage || !sourceGroup) return;

    busy = true;
    try {
      const Matter = await loadMatter();
      MatterRef = Matter;

      const sourcePills = Array.from(sourceGroup.querySelectorAll('.tech-pill'));
      if (!sourcePills.length) return;

      const arenaHeight = getArenaHeight();
      stage.dataset.mode = 'physics';
      stage.style.height = `${arenaHeight}px`;

      arenaEl = document.createElement('div');
      arenaEl.className = 'matter-arena';
      arenaEl.dataset.matterArena = 'true';
      arenaEl.setAttribute('aria-label', 'Interaktiv tyngdekrafts-boks med værktøjer');
      stage.appendChild(arenaEl);

      // Clone all 8 brand-colored tech badges into the physics arena
      pillNodes = sourcePills.map((orig) => {
        const clone = orig.cloneNode(true);
        clone.classList.add('matter-pill');
        clone.removeAttribute('aria-hidden');
        clone.setAttribute('draggable', 'false');
        arenaEl.appendChild(clone);
        return clone;
      });

      const width = Math.max(240, arenaEl.clientWidth || stage.clientWidth || 640);
      const height = arenaHeight;

      engine = Matter.Engine.create({
        gravity: { x: 0, y: 1.05, scale: 0.001 },
      });

      wallBodies = buildWalls(Matter, width, height);
      bodies = pillNodes.map((node) => {
        const w = Math.max(40, node.offsetWidth);
        const h = Math.max(28, node.offsetHeight);
        return Matter.Bodies.rectangle(width / 2, -40, w, h, {
          chamfer: { radius: Math.min(h * 0.45, 16) },
          restitution: 0.56,
          friction: 0.22,
          frictionAir: 0.012,
          density: 0.0018,
        });
      });

      Matter.World.add(engine.world, [...wallBodies, ...bodies]);
      positionPillsFromTop(Matter, width);

      // Grab & throw with mouse/touch while NEVER hijacking vertical scroll
      mouse = Matter.Mouse.create(arenaEl);
      if (mouse.mousewheel) {
        mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
        mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
        mouse.element.removeEventListener('wheel', mouse.mousewheel);
      }
      mouse.pixelRatio = window.devicePixelRatio || 1;

      mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.2,
          render: { visible: false },
        },
      });
      Matter.World.add(engine.world, mouseConstraint);

      afterUpdateHandler = () => {
        syncDom();
      };
      Matter.Events.on(engine, 'afterUpdate', afterUpdateHandler);

      runner = Matter.Runner.create();
      Matter.Runner.run(runner, engine);

      let lastWidth = width;
      resizeObserver = new ResizeObserver(() => {
        if (!active || !arenaEl || !engine || !MatterRef) return;
        const nextWidth = Math.max(240, arenaEl.clientWidth);
        const nextHeight = getArenaHeight();
        if (Math.abs(nextWidth - lastWidth) < 2 && nextHeight === Number.parseInt(stage.style.height, 10)) {
          return;
        }
        lastWidth = nextWidth;
        stage.style.height = `${nextHeight}px`;

        MatterRef.World.remove(engine.world, wallBodies);
        wallBodies = buildWalls(MatterRef, nextWidth, nextHeight);
        MatterRef.World.add(engine.world, wallBodies);

        // Clamp any out-of-bounds pills softly back inside the arena
        bodies.forEach((body, idx) => {
          const w = pillNodes[idx]?.offsetWidth || 100;
          const clampedX = Math.max(w / 2 + 8, Math.min(nextWidth - w / 2 - 8, body.position.x));
          const clampedY = Math.min(nextHeight - 24, body.position.y);
          if (clampedX !== body.position.x || clampedY !== body.position.y) {
            MatterRef.Body.setPosition(body, { x: clampedX, y: clampedY });
          }
        });

        scheduleScrollTriggerRefresh();
      });
      resizeObserver.observe(stage);

      active = true;
      updateButtons();
      notifyState();
      scheduleScrollTriggerRefresh();
    } catch {
      clearPhysicsWorld();
      const s = getShell()?.querySelector('[data-skills-stage]');
      if (s) {
        s.dataset.mode = 'marquee';
        s.style.height = '';
      }
      active = false;
      updateButtons();
    } finally {
      busy = false;
    }
  }

  function deactivate() {
    if (!active && !arenaEl) return;
    const shell = getShell();
    const stage = shell?.querySelector('[data-skills-stage]');
    clearPhysicsWorld();
    if (stage) {
      stage.dataset.mode = 'marquee';
      stage.style.height = '';
    }
    active = false;
    updateButtons();
    notifyState();
    scheduleScrollTriggerRefresh();
  }

  function dropAgain() {
    if (!active || !MatterRef || !arenaEl || !bodies.length) return;
    const width = Math.max(240, arenaEl.clientWidth || 640);
    positionPillsFromTop(MatterRef, width);
  }

  function toggle() {
    if (active) {
      deactivate();
      return false;
    }
    activate();
    return true;
  }

  function handleClick(event) {
    const toggleBtn = event.target.closest('[data-action="toggle-matter"]');
    if (toggleBtn) {
      event.preventDefault();
      toggle();
      return;
    }
    const resetBtn = event.target.closest('[data-action="reset-matter"]');
    if (resetBtn) {
      event.preventDefault();
      dropAgain();
    }
  }

  document.addEventListener('click', handleClick);

  // Sync button state once when marqueeStrips finishes mounting (idempotent, no subtree loop)
  const appRoot = document.querySelector('#app');
  const mountObserver = appRoot
    ? new MutationObserver(() => {
        if (document.querySelector('[data-matter-controls]')) {
          syncControlsVisibility();
          updateButtons();
          mountObserver.disconnect();
        }
      })
    : null;
  if (mountObserver && appRoot && !document.querySelector('[data-matter-controls]')) {
    mountObserver.observe(appRoot, { childList: true, subtree: true });
  }

  syncControlsVisibility();
  updateButtons();

  const api = {
    activate,
    deactivate,
    dropAgain,
    toggle,
    isActive: () => active,
    destroy() {
      document.removeEventListener('click', handleClick);
      mountObserver?.disconnect();
      if (refreshTimer) window.clearTimeout(refreshTimer);
      deactivate();
      delete window.__portfolioMatterTools;
    },
  };

  window.__portfolioMatterTools = api;
  return api;
}
