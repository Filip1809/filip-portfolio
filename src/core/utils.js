export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderRollLabel(label, iconHtml = '') {
  const inner = `<span>${escapeHtml(label)}</span>${iconHtml ? `<span aria-hidden="true">${iconHtml}</span>` : ''}`;
  return `<span class="btn-roll-mask"><span class="btn-roll-text btn-roll-current">${inner}</span><span class="btn-roll-text btn-roll-next" aria-hidden="true">${inner}</span></span>`;
}
