# PROJECT_HANDOFF: Filips portefølje

> **Status lige nu:** **Editorial Nordic Light ("Architectural Paper & Ink")** er fuldt gennemført på branchen `feat/editorial-light` (Pass 1, 2 og 3). Den tidligere mørke Soft Charcoal + Wow Lab-udgave er arkiveret på `archive/dark-wow-lab`.
>
> **Næste fase:** **Lancering og sidste finish** (kontaktformular-endpoint, endelige LinkedIn/Instagram-links, favicon/Open Graph og merge/deploy til GitHub Pages).

---

## 0. Status-tjekliste og forløb

Forklaring på markører: `[x]` = afsluttet, `[>]` = her er vi nu, `[ ]` = kommende.

- `[x] Fase 1: Teknisk opsætning` (Vite, Tailwind CSS v4, Git-grundlag).
- `[x] Fase 2: Statisk grundside` (`src/core/` med danske tekster, WebP-screenshots, portræt, proces-modal, mobilmenu og kontaktformular).
- `[x] Fase 3 + Wow Lab (arkiveret på archive/dark-wow-lab)`.
- `[x] Editorial Nordic Light-pivot (feat/editorial-light)`:
  - `[x] Pass 1: Dokumentation + oprydning` (`aa376fa`). Opdateret `ARCHITECTURE.md` og `RULES.md`, afinstalleret 5 udgåede pakker (`ogl`, `atropos`, `cobe`, `number-flow`, `rough-notation`), slettet `src/config/experiments.js` og 9 udgåede moduler, fjernet 1.243 linjer død CSS.
  - `[x] Pass 2: Lys palette, fuldbredde sticky header, asymmetrisk Hero og rolige cases` (`bb5d7b2`). Hele farvesystemet vendt til **Architectural Paper & Ink**, `sticky top-0` header, ny sektionsrækkefølge (`Hero -> Udvalgt arbejde -> Ydelser -> Arbejdsgang -> Om mig -> FAQ -> Kontakt`), `#statement` fjernet og alle auto-skiftende case-timere/LIVE-pills/KPI-striber fjernet.
  - `[x] Pass 3: Strammere Hero, de-boxing og solid modal`. Strammere Hero-proportioner, fjernet tech-stack pill tags, samlet Skovbryn Gårdbutik i én vandret skifterække, skarpt billedskift uden ghosting, solid `#FFFFFF` `#process-modal` uden SaaS-kort/flowbokse, åbent 2-kolonne `#ydelser`, statisk 4-trins `#tilgang` + enkeltstående live dansk CMS split-screen demo, de-boxet `#om-mig` med underline-tabs, ren `#faq` og de-boxet `#kontakt` med opret overskrift.
- `[>] Lancering og sidste finish` (næste skridt):
  - `[ ]` Tilslutte rigtig `formEndpoint` / `web3FormsKey` i `src/core/site.js`.
  - `[ ]` Indsætte endelige LinkedIn- og Instagram-URL'er i `src/core/site.js`.
  - `[ ]` Tilføje favicon, meta-beskrivelse og Open Graph delingsbillede i `index.html`.
  - `[ ]` Merge `feat/editorial-light` ind i `main` og deploy til GitHub Pages (`npm run build` -> `dist/`).

---

## 1. Visuel retning: Editorial Nordic Light ("Architectural Paper & Ink")

- **Palette:**
  - Papirbund: `#F7F6F2`
  - Rene løftede flader: `#FFFFFF`
  - Sekundært bånd: `#EFECE6`
  - Skarpe `1px`-linjer: `#E2DFD7` (subtil), `#C9C4B8` (markant)
  - Primær / sekundær / afdæmpet blæk: `#151618` / `#4E535D` / `#737882`
  - Eneste accent: Deep Nordic Cobalt `#1F4B99` (hover `#183C7D`)
- **Typografi:** `Plus Jakarta Sans` i sentence case overalt. Ingen kursive accentord, ingen glødende prikker, ingen tech-stack pill tags.
- **Relative stier:** Alle billedstier er `./media/...` og `vite.config.js` bevarer `base: './'`.

---

## 2. Teknisk stack og aktive moduler

- **Build tool:** `vite` (`^8.4.5`) med `base: './'`
- **Styling:** `tailwindcss` (`^4.3.5`) + `@tailwindcss/vite` (`^4.3.5`) + globale tema-variabler i `src/style.css`
- **Logik:** Vanilla JavaScript (ES-moduler)
- **Aktive runtime npm-pakker:** `lenis`, `gsap`, `photoswipe`

### Moduler i `src/modules/` (5 stk.)
- `smoothScroll.js`: Lenis smooth desktop-scroll synkroniseret med `ScrollTrigger`.
- `heroEntrance.js`: Rolig, afdæmpet load-indgang på Hero.
- `caseShowcase.js`: Damsgaard Galloway Før/Efter-slider (`50%` start, mus/touch/tastatur) og `#om-mig` underline-tab switcher.
- `caseLightbox.js`: Lazy-loaded PhotoSwipe v5 lightbox for screenshots inde i `#process-modal` (`Escape` lukker kun PhotoSwipe først).
- `stickyProcess.js`: Live dansk CMS split-screen demo i `#tilgang` (`03 Eget panel`) og enkelt-åben `#faq`-harmonika.

---

## 3. Sektionsstruktur (single-page)

1. **`header`:** Fuldbredde `sticky top-0` bjælke (`#F7F6F2/94` med blur og `1px solid #E2DFD7` bundkant).
2. **`#top` (Hero):** Stram, asymmetrisk åbning med venstrestillet overskrift/CTA og top-flugtet 4-rækkes faktakolonne til højre.
3. **`#arbejde` (`#damsgaard-galloway`, `#skovbryn-gaardbutik`):** Direkte under Hero. Brugerstyrede visninger med skarpt billedskift, Damsgaard Før/Efter-slider, én vandret skifterække på Skovbryn, og solid `#FFFFFF` `"Læs processen"`-modal + PhotoSwipe.
4. **`#ydelser`:** Åben 2-kolonne redaktionel liste med fastlåst venstre kolonne og 4 rækker delt af `1px`-linjer.
5. **`#tilgang`:** Statisk 4-kolonne procesoversigt (`01 Struktur` til `04 Ejerskab`) + én enkeltstående live dansk CMS split-screen demo i `#FFFFFF`-ramme.
6. **`#om-mig`:** Statisk `4:5`-portræt til venstre, 3-kolonne baggrund delt af `1px`-linjer og `Kort sagt` / `Lidt mere nørdet` underline-tabs til højre.
7. **`#faq`:** 5-spørgsmåls redaktionel harmonika delt af `1px`-linjer.
8. **`#kontakt` + `footer`:** Åben venstre kontaktkolonne på `#EFECE6`-bånd (opret overskrift, e-mail + `Kopiér e-mail`, sociale links) parret med én `#FFFFFF` kontaktformular.
