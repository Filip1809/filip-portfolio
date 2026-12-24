import { EXPERIMENTS } from '../config/experiments.js';
import { SITE_PROFILE } from '../core/site.js';

const CACHE_KEY = 'portfolio_github_pulse_v1';
const CACHE_TTL_MS = 30 * 60 * 1000;

function extractGithubUsername() {
  const socials = Array.isArray(SITE_PROFILE?.socials) ? SITE_PROFILE.socials : [];
  const githubEntry = socials.find(
    (item) =>
      String(item?.label || '').toLowerCase() === 'github' ||
      /github\.com\//i.test(String(item?.url || ''))
  );
  if (!githubEntry?.url) return null;

  try {
    const parsed = new URL(githubEntry.url);
    const segment = parsed.pathname.split('/').filter(Boolean)[0];
    return segment ? segment.trim() : null;
  } catch {
    return null;
  }
}

function formatRelativeDanish(isoDate) {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return '';

  const diffSeconds = Math.max(0, Math.round((Date.now() - timestamp) / 1000));
  if (diffSeconds < 60) return 'lige nu';

  const diffMinutes = Math.round(diffSeconds / 60);
  if (diffMinutes < 60) return `for ${diffMinutes} min. siden`;

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) {
    return diffHours === 1 ? 'for 1 time siden' : `for ${diffHours} timer siden`;
  }

  const diffDays = Math.round(diffHours / 24);
  if (diffDays === 1) return 'i går';
  if (diffDays < 7) return `for ${diffDays} dage siden`;

  const diffWeeks = Math.round(diffDays / 7);
  if (diffWeeks < 5) {
    return diffWeeks === 1 ? 'for 1 uge siden' : `for ${diffWeeks} uger siden`;
  }

  const diffMonths = Math.max(1, Math.round(diffDays / 30));
  return diffMonths === 1 ? 'for 1 md. siden' : `for ${diffMonths} mdr. siden`;
}

function readCache(username) {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      parsed.username !== username ||
      typeof parsed.savedAt !== 'number' ||
      Date.now() - parsed.savedAt > CACHE_TTL_MS ||
      !parsed.data?.name ||
      !parsed.data?.pushedAt
    ) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(username, data) {
  try {
    window.sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        username,
        savedAt: Date.now(),
        data,
      })
    );
  } catch {
    // Ignore storage quota or privacy-mode errors silently
  }
}

function renderPulseLine(data) {
  const slot = document.querySelector('[data-module-slot="github-pulse"]');
  if (!slot || !data?.name || !data?.pushedAt) return null;

  const relTime = formatRelativeDanish(data.pushedAt);
  if (!relTime) return null;

  const existing = slot.querySelector('[data-github-pulse]');
  if (existing) existing.remove();

  const el = document.createElement('a');
  el.className = 'github-pulse-line';
  el.dataset.githubPulse = 'true';
  el.href = data.url || 'https://github.com';
  el.target = '_blank';
  el.rel = 'noreferrer';
  el.setAttribute(
    'aria-label',
    `Seneste kode på GitHub: ${data.name}, opdateret ${relTime}`
  );

  const dot = document.createElement('span');
  dot.className = 'github-pulse-dot';
  dot.setAttribute('aria-hidden', 'true');

  const text = document.createElement('span');
  text.textContent = `Seneste kode · ${data.name} · ${relTime}`;

  el.appendChild(dot);
  el.appendChild(text);
  slot.appendChild(el);

  return el;
}

/**
 * Whisper-subtle live GitHub heartbeat in the footer.
 * - Uses the real username from `SITE_PROFILE.socials` (`Filip1809`)
 * - Caches response in `sessionStorage` for 30 minutes
 * - Fails completely silently and renders nothing if offline or rate-limited
 */
export function initGithubPulse() {
  if (typeof window === 'undefined' || !EXPERIMENTS.githubPulse) return null;

  const username = extractGithubUsername();
  if (!username) return null;

  const slot = document.querySelector('[data-module-slot="github-pulse"]');
  if (!slot) return null;

  let destroyed = false;
  let renderedEl = null;

  const cached = readCache(username);
  if (cached) {
    renderedEl = renderPulseLine(cached);
    return {
      destroy() {
        destroyed = true;
        renderedEl?.remove();
      },
    };
  }

  const controller = new AbortController();

  fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=1`, {
    signal: controller.signal,
    headers: { Accept: 'application/vnd.github+json' },
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((repos) => {
      if (destroyed || !Array.isArray(repos) || !repos.length) return;
      const latest = repos[0];
      if (!latest?.name || !latest?.pushed_at) return;

      const data = {
        name: latest.name,
        pushedAt: latest.pushed_at,
        url: latest.html_url || `https://github.com/${username}/${latest.name}`,
      };
      writeCache(username, data);
      renderedEl = renderPulseLine(data);
    })
    .catch(() => {
      // Fail completely silently when offline, aborted, or rate-limited
    });

  return {
    destroy() {
      destroyed = true;
      controller.abort();
      renderedEl?.remove();
    },
  };
}
