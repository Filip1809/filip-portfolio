import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';
import { EXPERIMENTS } from '../config/experiments.js';

const FALLBACK_WIDTH = 1600;
const FALLBACK_HEIGHT = 1000;

function getImageDimensions(imgEl) {
  if (!imgEl) return { width: FALLBACK_WIDTH, height: FALLBACK_HEIGHT };
  const w = imgEl.naturalWidth || 0;
  const h = imgEl.naturalHeight || 0;
  if (w > 0 && h > 0) {
    return { width: w, height: h };
  }
  return { width: FALLBACK_WIDTH, height: FALLBACK_HEIGHT };
}

/**
 * Spring-physics PhotoSwipe v5 lightbox for screenshots inside `"Læs processen"` case modals.
 * - Dynamically imports `photoswipe` core only when opened
 * - Uses natural image dimensions with a safe 16:10 (1600x1000) fallback
 * - Sits strictly above `#process-modal` via CSS z-index
 * - Stops `Escape` in capture phase while open so only PhotoSwipe closes, never the underlying modal
 */
export function initCaseLightbox() {
  if (typeof window === 'undefined' || !EXPERIMENTS.photoSwipe) return null;

  const modalRoot = document.querySelector('#modal-root');
  if (!modalRoot) return null;

  let lightbox = null;
  let isOpen = false;

  function syncModalImages() {
    const images = modalRoot.querySelectorAll('#process-modal figure img');
    images.forEach((img, index) => {
      if (img.dataset.pswpReady === 'true') return;
      img.dataset.pswpReady = 'true';
      img.dataset.pswpIndex = String(index);
      img.classList.add('pswp-zoomable-img');
      img.setAttribute('role', 'button');
      img.setAttribute('tabindex', '0');
      const baseAlt = img.getAttribute('alt') || 'Projektbillede';
      img.setAttribute('aria-label', `Forstør billede: ${baseAlt}`);

      const applyDims = () => {
        const { width, height } = getImageDimensions(img);
        img.dataset.pswpWidth = String(width);
        img.dataset.pswpHeight = String(height);
      };

      applyDims();
      if (!img.complete) {
        img.addEventListener('load', applyDims, { once: true });
      }
    });
  }

  function buildDataSource() {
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

  function ensureLightbox() {
    if (lightbox) return lightbox;

    lightbox = new PhotoSwipeLightbox({
      pswpModule: () => import('photoswipe'),
      mainClass: 'pswp-studio-theme',
      bgOpacity: 0.94,
      spacing: 0.08,
      paddingFn: () => ({ top: 48, bottom: 48, left: 24, right: 24 }),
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
      // Keep flag slightly past current key event tick so Escape never leaks to app.js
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

  function openAt(index) {
    const dataSource = buildDataSource();
    if (!dataSource.length) return;

    const lb = ensureLightbox();
    isOpen = true;
    lb.loadAndOpen(Math.max(0, Math.min(dataSource.length - 1, index)), dataSource);
  }

  function handleClick(event) {
    const img = event.target.closest('#process-modal figure img');
    if (!img) return;
    event.preventDefault();
    event.stopPropagation();
    const images = Array.from(modalRoot.querySelectorAll('#process-modal figure img'));
    const idx = images.indexOf(img);
    if (idx !== -1) {
      openAt(idx);
    }
  }

  function handleKeydownOnImg(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const img = event.target.closest('#process-modal figure img');
    if (!img) return;
    event.preventDefault();
    const images = Array.from(modalRoot.querySelectorAll('#process-modal figure img'));
    const idx = images.indexOf(img);
    if (idx !== -1) {
      openAt(idx);
    }
  }

  // Capture-phase guard so Escape closes ONLY PhotoSwipe when it is open above the case modal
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
    syncModalImages();
  });
  observer.observe(modalRoot, { childList: true, subtree: true });

  syncModalImages();
  modalRoot.addEventListener('click', handleClick);
  modalRoot.addEventListener('keydown', handleKeydownOnImg);
  window.addEventListener('keydown', handleEscapeCapture, true);

  return {
    isOpen: () => isOpen,
    destroy() {
      observer.disconnect();
      modalRoot.removeEventListener('click', handleClick);
      modalRoot.removeEventListener('keydown', handleKeydownOnImg);
      window.removeEventListener('keydown', handleEscapeCapture, true);
      lightbox?.destroy();
      lightbox = null;
      isOpen = false;
    },
  };
}
