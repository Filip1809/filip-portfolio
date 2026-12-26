import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { renderHeader } from './src/core/header.js';
import { renderChapters } from './src/core/chapters.js';

function prerenderHomepage() {
  return {
    name: 'prerender-homepage',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const projectsJson = readFileSync(
          new URL('./src/data/projects.json', import.meta.url),
          'utf8'
        );
        const projects = JSON.parse(projectsJson);
        const initialState = {
          mobileMenuOpen: false,
          beatByProject: {},
          viewByProject: {},
          activeProcessProjectId: null,
        };

        const markup = `
      <div class="min-h-screen bg-[var(--bg-base)] text-[var(--ink-primary)]">
        ${renderHeader(initialState)}
        ${renderChapters(initialState, projects)}
      </div>
    `;

        return html.replace(
          '<div id="app"></div>',
          () => `<div id="app" data-prerendered="true">${markup}</div>`
        );
      },
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [tailwindcss(), prerenderHomepage()],
});
