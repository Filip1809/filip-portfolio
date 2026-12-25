const FALLBACK_WIDTH = 1600;
const FALLBACK_HEIGHT = 1000;

function getImageDimensions(imgEl) {
  if (!imgEl) return { width: FALLBACK_WIDTH, height: FALLBACK_HEIGHT };
  const w = imgEl.naturalWidth || Number(imgEl.getAttribute('width')) || 0;
  const h = imgEl.naturalHeight || Number(imgEl.getAttribute('height')) || 0;
  if (w > 0 && h > 0) {
    return { width: w, height: h };
  }
  return { width: FALLBACK_WIDTH, height: FALLBACK_HEIGHT };
}

/**
 * Spring-physics PhotoSwipe v5 lightbox for:
 * 1. Screenshots inside `"Læs processen"` case modals
 * 2. Case stage screenshots on Damsgaard Galloway ("Ny side", "Admin") & Skovbryn Gårdbutik
 * - Dynamically imports `photoswipe/lightbox`, `photoswipe`, and CSS only when opened
 * - Stops `Escape` in capture phase while open so only PhotoSwipe closes, never the underlying modal
 */
export function initCaseLightbox() {
  if (typeof window === 'undefined') return null;

  const modalRoot = document.querySelector('#modal-root');
  const workRoot = document.querySelector('#arbejde') || document.querySelector('#app');
  if (!modalRoot && !workRoot) return null;

  let lightbox = null;
  let isOpen = false;

  function decorateZoomableImage(img) {
    if (!img || img.dataset.pswpReady === 'true') return;
    img.dataset.pswpReady = 'true';
    img.classList.add('pswp-zoomable-img');
    img.setAttribute('role', 'button');
    img.setAttribute('tabindex', '0');
    const baseAlt = img.getAttribute('alt') || 'Projektbillede';
    img.setAttribute('aria-label', `Forstør billede i fuld skærm: ${baseAlt}`);

    const applyDims = () => {
      const { width, height } = getImageDimensions(img);
      img.dataset.pswpWidth = String(width);
      img.dataset.pswpHeight = String(height);
    };

    applyDims();
    if (!img.complete) {
      img.addEventListener('load', applyDims, { once: true });
    }
  }

  function syncImages() {
    if (modalRoot) {
      modalRoot.querySelectorAll('#process-modal figure img').forEach(decorateZoomableImage);
    }
    if (workRoot) {
      workRoot.querySelectorAll('img[data-stage-zoomable="true"]').forEach(decorateZoomableImage);
    }
  }

  function buildModalDataSource() {
    if (!modalRoot) return [];
    const images = Array.from(modalRoot.querySelectorAll('#process-modal figure img'));
    return images.map((img) => {
      const { width, height } = getImageDimensions(img);
      const figure = img.closest('figure');
      const captionEl = figure?.querySelector('figcaption');
      return {
        src: img.currentSrc || img.getAttribute('src') || '',
        width: Number(img.dataset.pswpWidth) || width,
        height: Number(img.dataset.pswpHeight) || height,
        alt: img.getAttribute('alt') || '',
        caption: captionEl?.textContent?.trim() || img.getAttribute('alt') || '',
        element: img,
      };
    });
  }

  function buildStageDataSource(clickedImg) {
    // 1. Multi-slide showcase (Damsgaard Galloway "Ny side" / "Admin")
    const showcase = clickedImg.closest('[data-showcase]');
    if (showcase) {
      const slides = Array.from(showcase.querySelectorAll('img[data-stage-zoomable="true"]'));
      const startIndex = Math.max(0, slides.indexOf(clickedImg));
      const items = slides.map((img) => {
        const { width, height } = getImageDimensions(img);
        return {
          src: img.currentSrc || img.getAttribute('src') || '',
          width: Number(img.dataset.pswpWidth) || width,
          height: Number(img.dataset.pswpHeight) || height,
          alt: img.getAttribute('alt') || '',
          caption: img.getAttribute('alt') || '',
          element: img === clickedImg ? img : undefined,
        };
      });
      return { items, startIndex };
    }

    // 2. Views stage (Skovbryn Gårdbutik — 6 slides via tab metadata)
    const viewsStage = clickedImg.closest('[data-views-stage="true"]');
    if (viewsStage) {
      const tabButtons = Array.from(
        viewsStage.querySelectorAll('button[data-action="select-project-view"][data-slide-src]')
      );
      const currentIdx = Number(viewsStage.dataset.currentView || 0);
      if (tabButtons.length > 0) {
        const items = tabButtons.map((btn, idx) => ({
          src: btn.dataset.slideSrc || '',
          width: 1440,
          height: 900,
          alt: btn.dataset.slideAlt || btn.dataset.slideLabel || '',
          caption: btn.dataset.slideLabel || btn.dataset.slideAlt || '',
          element: idx === currentIdx ? clickedImg : undefined,
        }));
        return { items, startIndex: Math.max(0, Math.min(items.length - 1, currentIdx)) };
      }
    }

    // 3. Single zoomable stage image fallback
    const { width, height } = getImageDimensions(clickedImg);
    return {
      items: [
        {
          src: clickedImg.currentSrc || clickedImg.getAttribute('src') || '',
          width: Number(clickedImg.dataset.pswpWidth) || width,
          height: Number(clickedImg.dataset.pswpHeight) || height,
          alt: clickedImg.getAttribute('alt') || '',
          caption: clickedImg.getAttribute('alt') || '',
          element: clickedImg,
        },
      ],
      startIndex: 0,
    };
  }

  async function ensureLightbox() {
    if (lightbox) return lightbox;

    const [{ default: PhotoSwipeLightbox }] = await Promise.all([
      import('photoswipe/lightbox'),
      import('photoswipe/style.css'),
    ]);

    lightbox = new PhotoSwipeLightbox({
      pswpModule: () => import('photoswipe'),
      mainClass: 'pswp-studio-theme',
      bgOpacity: 0.96,
      spacing: 0.08,
      initialZoomLevel: 'fit',
      secondaryZoomLevel: 1.5,
      maxZoomLevel: 2.5,
      paddingFn: () => ({ top: 48, bottom: 48, left: 16, right: 16 }),
      wheelToZoom: true,
      pinchToClose: true,
      closeOnVerticalDrag: true,
      returnFocus: true,
      arrowPrevTitle: 'Forrige billede',
      arrowNextTitle: 'Næste billede',
      closeTitle: 'Luk fuldskærm',
      zoomTitle: 'Zoom ind eller ud',
    });

    lightbox.on('openingAnimationStart', () => {
      isOpen = true;
    });

    lightbox.on('afterInit', () => {
      isOpen = true;
      const pswpEl = lightbox?.pswp?.element;
      if (pswpEl) {
        pswpEl.setAttribute('data-lenis-prevent', '');
      }
    });

    lightbox.on('close', () => {
      window.setTimeout(() => {
        isOpen = false;
      }, 0);
    });

    lightbox.on('destroy', () => {
      isOpen = false;
    });

    lightbox.init();
    return lightbox;
  }

  async function openItems(dataSource, index) {
    if (!dataSource.length) return;
    const lb = await ensureLightbox();
    isOpen = true;
    lb.loadAndOpen(Math.max(0, Math.min(dataSource.length - 1, index)), dataSource);
  }

  function triggerFromImage(img) {
    if (img.closest('#process-modal')) {
      const images = Array.from(modalRoot.querySelectorAll('#process-modal figure img'));
      const idx = images.indexOf(img);
      if (idx !== -1) {
        openItems(buildModalDataSource(), idx);
      }
      return;
    }

    if (img.dataset.stageZoomable === 'true') {
      const { items, startIndex } = buildStageDataSource(img);
      openItems(items, startIndex);
    }
  }

  function handleClick(event) {
    const zoomBtn = event.target.closest('button[data-action="zoom-stage"]');
    if (zoomBtn) {
      const container = zoomBtn.closest('[data-showcase], [data-views-stage="true"], [data-project-stage]');
      const activeImg =
        container?.querySelector('img[data-stage-zoomable="true"][data-active="true"]') ||
        container?.querySelector('img[data-stage-zoomable="true"]');
      if (activeImg) {
        event.preventDefault();
        event.stopPropagation();
        triggerFromImage(activeImg);
      }
      return;
    }

    const img = event.target.closest('#process-modal figure img, img[data-stage-zoomable="true"]');
    if (!img) return;
    event.preventDefault();
    event.stopPropagation();
    triggerFromImage(img);
  }

  function handleKeydownOnImg(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const img = event.target.closest('#process-modal figure img, img[data-stage-zoomable="true"]');
    if (!img) return;
    event.preventDefault();
    triggerFromImage(img);
  }

  function handleEscapeCapture(event) {
    if (event.key !== 'Escape') return;
    const pswpDomOpen = Boolean(document.querySelector('.pswp.pswp--open'));
    if (!isOpen && !pswpDomOpen) return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    if (lightbox?.pswp) {
      lightbox.pswp.close();
    }
  }

  const observer = new MutationObserver(() => {
    syncImages();
  });
  if (modalRoot) observer.observe(modalRoot, { childList: true, subtree: true });
  if (workRoot) observer.observe(workRoot, { childList: true, subtree: true });

  syncImages();
  document.addEventListener('click', handleClick);
  document.addEventListener('keydown', handleKeydownOnImg);
  window.addEventListener('keydown', handleEscapeCapture, true);

  return {
    isOpen: () => isOpen,
    destroy() {
      observer.disconnect();
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKeydownOnImg);
      window.removeEventListener('keydown', handleEscapeCapture, true);
      lightbox?.destroy();
      lightbox = null;
      isOpen = false;
    },
  };
}
