import 'number-flow';
import { EXPERIMENTS } from '../config/experiments.js';

const TWO_DIGIT_FORMAT = {
  minimumIntegerDigits: 2,
  maximumFractionDigits: 0,
  useGrouping: false,
};

/**
 * Creates a configured `<number-flow>` web component using Danish locale
 * and respecting `prefers-reduced-motion`.
 */
export function createNumberFlowEl(initialValue, { format, prefix, suffix, className } = {}) {
  const el = document.createElement('number-flow');
  el.locales = 'da-DK';
  el.respectMotionPreference = true;
  if (format) el.format = format;
  if (prefix) el.numberPrefix = prefix;
  if (suffix) el.numberSuffix = suffix;
  if (className) el.className = className;
  el.update(initialValue);
  return el;
}

/**
 * Upgrades a step counter element like `01 / 04` to use a rolling `<number-flow>` index.
 * Falls back to plain text when `EXPERIMENTS.numberFlow` is false.
 */
export function updateStepCounter(containerEl, stepNumber, totalNumber = 4) {
  if (!containerEl) return;
  const clamped = Math.max(1, Number(stepNumber) || 1);
  const totalStr = String(totalNumber).padStart(2, '0');

  if (!EXPERIMENTS.numberFlow) {
    containerEl.textContent = `${String(clamped).padStart(2, '0')} / ${totalStr}`;
    return;
  }

  let flowEl = containerEl.querySelector('number-flow[data-nf-step]');
  if (!flowEl) {
    containerEl.textContent = '';
    containerEl.classList.add('nf-step-counter');
    flowEl = createNumberFlowEl(clamped, {
      format: TWO_DIGIT_FORMAT,
      className: 'nf-digit',
    });
    flowEl.dataset.nfStep = 'true';

    const sep = document.createElement('span');
    sep.className = 'nf-step-total';
    sep.textContent = ` / ${totalStr}`;

    containerEl.appendChild(flowEl);
    containerEl.appendChild(sep);
    return;
  }

  if (flowEl.value !== clamped) {
    flowEl.update(clamped);
  }
}

function getDanishTimeParts() {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('da-DK', {
    timeZone: 'Europe/Copenhagen',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? now.getHours());
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? now.getMinutes());
  return { hour, minute };
}

/**
 * Creates a restrained live Danish clock pill (`HH:MM` CET/CEST) next to the COBE globe.
 * Uses `<number-flow>` when `EXPERIMENTS.numberFlow` is true; plain text otherwise.
 */
export function mountDanishClockPill(slotEl) {
  if (!slotEl || typeof document === 'undefined') return null;

  const pill = document.createElement('div');
  pill.className = 'nf-clock-pill';
  pill.dataset.danishClock = 'true';
  pill.setAttribute('aria-label', 'Lokal tid i Danmark');

  const dot = document.createElement('span');
  dot.className = 'nf-clock-dot';
  dot.setAttribute('aria-hidden', 'true');

  const city = document.createElement('span');
  city.className = 'nf-clock-city';
  city.textContent = 'Danmark';

  const sepDot = document.createElement('span');
  sepDot.className = 'nf-clock-sep';
  sepDot.setAttribute('aria-hidden', 'true');
  sepDot.textContent = '·';

  const timeWrap = document.createElement('span');
  timeWrap.className = 'nf-clock-time';

  const { hour: initH, minute: initM } = getDanishTimeParts();

  let hourNode = null;
  let minuteNode = null;
  let plainTimeNode = null;

  if (EXPERIMENTS.numberFlow) {
    hourNode = createNumberFlowEl(initH, {
      format: TWO_DIGIT_FORMAT,
      className: 'nf-digit',
    });
    const colon = document.createElement('span');
    colon.className = 'nf-clock-colon';
    colon.textContent = ':';
    minuteNode = createNumberFlowEl(initM, {
      format: TWO_DIGIT_FORMAT,
      className: 'nf-digit',
    });
    timeWrap.appendChild(hourNode);
    timeWrap.appendChild(colon);
    timeWrap.appendChild(minuteNode);
  } else {
    plainTimeNode = document.createElement('span');
    plainTimeNode.textContent = `${String(initH).padStart(2, '0')}:${String(initM).padStart(2, '0')}`;
    timeWrap.appendChild(plainTimeNode);
  }

  pill.appendChild(dot);
  pill.appendChild(city);
  pill.appendChild(sepDot);
  pill.appendChild(timeWrap);
  slotEl.appendChild(pill);

  let lastH = initH;
  let lastM = initM;

  const timerId = window.setInterval(() => {
    if (!document.body.contains(pill)) {
      window.clearInterval(timerId);
      return;
    }
    const { hour, minute } = getDanishTimeParts();
    if (hour === lastH && minute === lastM) return;
    lastH = hour;
    lastM = minute;

    if (hourNode && minuteNode) {
      hourNode.update(hour);
      minuteNode.update(minute);
    } else if (plainTimeNode) {
      plainTimeNode.textContent = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    }
  }, 1000);

  return {
    destroy() {
      window.clearInterval(timerId);
      pill.remove();
    },
  };
}

/**
 * Adds a restrained live `%` pill attached to the Before/After slider handle.
 * Only mounts when `EXPERIMENTS.numberFlow` is true.
 */
export function attachSliderPercentPill(sliderEl) {
  if (!EXPERIMENTS.numberFlow || !sliderEl) return null;
  const handle = sliderEl.querySelector('[data-ba-handle]');
  if (!handle || handle.querySelector('[data-ba-nf-pill]')) return null;

  const pill = document.createElement('span');
  pill.className = 'ba-nf-pill';
  pill.dataset.baNfPill = 'true';
  pill.setAttribute('aria-hidden', 'true');

  const initialPct = Number(sliderEl.dataset.percent || 50);
  const flowEl = createNumberFlowEl(initialPct, {
    format: { maximumFractionDigits: 0, useGrouping: false },
    suffix: '%',
    className: 'nf-digit',
  });
  pill.appendChild(flowEl);
  handle.appendChild(pill);

  return {
    update(pct) {
      const rounded = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
      if (flowEl.value !== rounded) {
        flowEl.update(rounded);
      }
    },
    setActive(active) {
      pill.dataset.active = String(Boolean(active));
    },
    destroy() {
      pill.remove();
    },
  };
}
