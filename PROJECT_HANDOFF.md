# PROJECT_HANDOFF: Filips portefølje

> **Status lige nu:** **Live på eget domæne** (`https://filipdamsgaard.dk/`) via Cloudflare Workers (auto-deploy fra `main`) i **Editorial Nordic Light + Deep Ink ("Architectural Paper, Ink & Warm Clay")**. Pass A (mobil/UX-fejlrettelser + 3 rigtige gårdfotos), Pass B ("Me-Flavor" art-direction med S/H Hero-portræt, Warm Clay `#9A4D2E`, `Newsreader` italic-serif, mørk CMS-sektion og overdimensioneret `filipdamsgaard.`-footer), domæne-/SEO-opsætning (`canonical`, OG, JSON-LD, `robots.txt` og `sitemap.xml`), `www`-redirect i Cloudflare (`301`) samt build-time HTML pre-rendering i Vite er gennemført.
>
> **Næste fase:** **Google Search Console-indeksering** af `https://filipdamsgaard.dk/sitemap.xml` samt ekstern kreativ/UX-audit.

---

## 0. Status-tjekliste og forløb

Forklaring på markører: `[x]` = afsluttet, `[>]` = her er vi nu, `[ ]` = kommende.

- `[x] Fase 1: Teknisk opsætning` (Vite, Tailwind CSS v4, Git-grundlag).
- `[x] Fase 2: Statisk grundside` (`src/core/` med danske tekster, WebP-screenshots, portræt, proces-modal, mobilmenu og kontaktformular).
- `[x] Fase 3 + Wow Lab (arkiveret på archive/dark-wow-lab)`.
- `[x] Editorial Nordic Light-pivot (merget til main)`:
  - `[x] Pass 1: Dokumentation + oprydning` (`aa376fa`). Opdateret `ARCHITECTURE.md` og `RULES.md`, afinstalleret 5 udgåede pakker, slettet `experiments.js` og 9 udgåede moduler.
  - `[x] Pass 2: Lys palette, fuldbredde sticky header, asymmetrisk Hero og rolige cases` (`bb5d7b2`).
  - `[x] Pass 3: Strammere Hero, de-boxing og solid modal`.
- `[x] Fase 4: Lancering på GitHub Pages`:
  - `[x]` Tilsluttet Web3Forms i `src/core/site.js` (`fdj@newlines.dk`).
  - `[x]` Indsat endelige GitHub-, LinkedIn- og Instagram-links i `src/core/site.js`.
  - `[x]` Tilføjet favicon, SEO-metadata, JSON-LD og Open Graph split-kort (`public/media/og-preview.jpg`, `1200×630`).
  - `[x]` Oprettet dansk `README.md` med forhåndsvisning + sat GitHub "About"-link til `https://filip1809.github.io/filip-portfolio/`.
  - `[x]` Merget til `main` og deployet til `gh-pages`.
- `[x] Fase 5: Lighthouse-optimering og mobil/UX-finpudsning`:
  - `[x]` Kontrast på `--ink-muted` rettet til `#5F646D` (WCAG AA 100/100 på alle flader).
  - `[x]` Non-blocking Google Fonts, LCP-preload (`fetchpriority="high"`), eksplicitte billeddimensioner, `public/robots.txt`, fjernet ubrugt `ScrollTrigger` og lazy-loadet `PhotoSwipe`.
  - `[x]` Før/Efter-slider på *Damsgaard Galloway* sat til `35%` start med bund-labels, projekt-hop-links gjort til rene redaktionelle ankerlinks, og ensartet svartid (`Typisk svar samme dag`) + ring-op-mulighed i Kontakt.
  - `[x]` Fuldskærms-zoom (PhotoSwipe + `Forstør`-indikator) på case-billeder (*Damsgaard* `02`/`03` og *Skovbryn* `01`–`06`), blød åbne-/lukkeanimation på `"Læs processen"` og glidende fane-/pill-overgange.
  - `[x]` Udvidet `"03 Eget panel"` live CMS-demo med forsidebesked, gårdbutik-status (*Åben/Lukket*), live priser & lagerstatus (*På lager/Udsolgt*) på 2 varer, 3-foto billedskifter og *Nulstil*-knap.
- `[x] Fase 6: Pass A (mobilfejl + gårdfotos) og Pass B ("Me-Flavor" art-direction)`:
  - `[x]` 3 rigtige, tekstfrie danske gårdfotos (`cms-farm-1..3.jpg`) i `03 Eget panel`, klikbar top-højre `Forstør`-knap + PhotoSwipe fit, Skovbryn tab-scroll fix + preloading, solid sticky header + `Til toppen ↑` offset, fast `Opdateret`-badge og `Arbejde` → `Projekter`.
  - `[x]` Højkontrast S/H-portræt i Hero med tillidsstribe, Warm Clay (`#9A4D2E`) + Charcoal Ink (`#151618`) knapper + selektiv `Newsreader` italic-serif, Deep Charcoal Ink-bånd (`#141517`) på `03 Eget panel`, og overdimensioneret `filipdamsgaard.` wordmark-footer.
- `[>] Næste skridt`:
  - `[ ]` Gennemføre ekstern kreativ/UX-audit og vurdere eventuelle sidste finpudsninger.
  - `[ ]` Valgfrit: Tilføje vejledende startpris i FAQ (`src/data/content.js`).
  - `[x]` Eget domæne `filipdamsgaard.dk` koblet på Cloudflare Workers + opdateret `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`, `public/robots.txt`, `public/sitemap.xml` og `README.md`.
  - `[x]` Opsat Cloudflare `www.filipdamsgaard.dk` DNS-record + permanent `301`-redirect til `https://filipdamsgaard.dk` samt build-time HTML pre-rendering i `vite.config.js` med ren hydration i `src/core/app.js` (så Googlebot får al dansk tekst direkte i HTML uden JS-ventetid).
  - `[x]` Opdateret alle *Damsgaard Galloway*-screenshots (`damsgaard-hero`, `damsgaard-tilsalg`, `damsgaard-dyr-modal`, `damsgaard-naturpleje` samt `damsgaard-cms-1..3` med 5-faners admin-panel) i `public/media/` og omskrevet `#om-mig` i `src/data/content.js`, så profilen favner små virksomheder bredt ud over landbrug.
  - `[x]` Mobil- og flow-finpudsning: Flyttet `#ydelser` direkte under Hero (og opdateret nav-rækkefølgen) så `Se projekter ↓` hopper forbi Ydelser til `#arbejde`, udskiftet det store bund-portræt på mobil med en kompakt forfatter-bjælke øverst + 2×2 tillidsgitter, strammet `#ydelser` på mobil med kort tekst, omskrevet `#arbejde`-overskriften til *"Se hvordan det fungerer i praksis."*, og tilføjet en fastgjort kompakt live-preview-bjælke på mobil i `03 · Eget panel` (`src/core/header.js`, `src/core/chapters.js`, `src/modules/stickyProcess.js`).
  - `[x]` Redaktionel finpudsning (`style/editorial-refinements`): Fjernet sidste tankestreger (`—`) i FAQ og omskrevet to kontrast-formuleringer i `#om-mig`, udskiftet `✓`-flueben i Hero-tillidsstriben med midtpunkts-separeret typografi, tilføjet dansk `Privatlivspolitik`-modal fra både kontaktformular og footer (`src/core/modal.js`, `src/core/app.js`), gjort mobilens fastgjorte CMS-bjælke helt solid (`#141517`) og fjernet pil-forskydning ved hover på `.story-beat`.

---

## 1. Visuel retning: Editorial Nordic Light + Deep Ink ("Architectural Paper, Ink & Warm Clay")

- **Palette:**
  - Papirbund: `#F7F6F2`
  - Rene løftede flader: `#FFFFFF` og `#EFECE6`
  - Dybe blækbånd (`03 Eget panel` + footer): `#141517` / `#1C1E22`
  - Skarpe `1px`-linjer: `#E2DFD7` (subtil), `#C9C4B8` (markant), `#2B2E34` (mørk)
  - Primær / sekundær / afdæmpet blæk: `#151618` / `#4E535D` / `#5F646D`
  - Primære knapper: Charcoal Ink `#151618`
  - Signatur-accent: Warm Clay `#9A4D2E` (hover `#7D3D24`, på mørk bund `#E89B7A`)
- **Typografi:** `Plus Jakarta Sans` i sentence case kombineret med selektiv `Newsreader` italic-serif på 1-2 accentord i hovedoverskrifter. Ingen glødende prikker, ingen tech-stack pill tags, ingen tankestreger (em-dashes) i dansk brødtekst.
- **Relative stier:** Alle billedstier er `./media/...` og `vite.config.js` bevarer `base: './'`.

---

## 2. Teknisk stack og aktive moduler

- **Build tool:** `vite` (`^8.4.5`) med `base: './'`
- **Styling:** `tailwindcss` (`^4.3.5`) + `@tailwindcss/vite` (`^4.3.5`) + globale tema-variabler i `src/style.css`
- **Logik:** Vanilla JavaScript (ES-moduler)
- **Aktive runtime npm-pakker:** `lenis`, `gsap`, `photoswipe` (kun lazy-loaded ved klik på et billede)

### Moduler i `src/modules/` (5 stk.)
- `smoothScroll.js`: Lenis smooth desktop-scroll drevet af `gsap.ticker` (uden ubrugt `ScrollTrigger`).
- `heroEntrance.js`: Rolig, afdæmpet load-indgang på Hero.
- `caseShowcase.js`: Damsgaard Galloway Før/Efter-slider (`35%` start, mus/touch/tastatur, bund-labels) og `#om-mig` underline-tab switcher.
- `caseLightbox.js`: Lazy-loaded PhotoSwipe v5 lightbox for både `#process-modal`-billeder og hovedbilleder på *Damsgaard Galloway* (`02`/`03`) og *Skovbryn Gårdbutik* (`01`–`06`). `Escape` lukker kun PhotoSwipe først.
- `stickyProcess.js`: Udvidet live dansk CMS split-screen demo i `#tilgang` (`03 Eget panel`) og enkelt-åben `#faq`-harmonika.

---

## 3. Sektionsstruktur (single-page)

1. **`header`:** Fuldbredde solid `sticky top-0` bjælke (`#F7F6F2` med `1px solid #E2DFD7` bundkant).
2. **`#top` (Hero):** Stram, asymmetrisk åbning med venstrestillet overskrift, CTA'er og tillidsstribe (2×2 gitter på mobil) samt højkontrast S/H-portræt til højre på desktop og kompakt forfatter-bjælke øverst på mobil.
3. **`#ydelser`:** Direkte under Hero som åben 2-kolonne redaktionel liste med fastlåst venstre kolonne og 4 rækker delt af `1px`-linjer (stram kort tekst på mobil).
4. **`#arbejde` (`#damsgaard-galloway`, `#skovbryn-gaardbutik`):** Under Ydelser (*"Se hvordan det fungerer i praksis."*) med redaktionelle ankerlinks (`↓`). Brugerstyrede visninger med glidende fane-overgange, Damsgaard Før/Efter-slider (`35%`), klikbar `Forstør`-knap + PhotoSwipe-zoom på case-billeder, og solid `#FFFFFF` `"Læs processen"`-modal med åbne-/lukkeanimation.
5. **`#tilgang`:** Statisk 4-kolonne procesoversigt (`01 Struktur` til `04 Ejerskab`) + mørkt Deep Charcoal Ink-bånd (`#141517`) med interaktiv live dansk CMS split-screen demo (forsidebesked, status, 2 varer med pris/udsolgt, 3 rigtige gårdfotos, nulstil samt fastgjort kompakt live-preview-bjælke på mobil).
6. **`#om-mig`:** Venstre kolonne med 3-punkts baggrund delt af `1px`-linjer og `Kort sagt` / `Lidt mere nørdet` underline-tabs til højre.
7. **`#faq`:** 6-spørgsmåls redaktionel harmonika delt af `1px`-linjer.
8. **`#kontakt` + `footer`:** Åben venstre kontaktkolonne på `#EFECE6`-bånd (`fdj@newlines.dk` + `Kopiér e-mail`, ring-op-mulighed, sociale links) parret med én `#FFFFFF` Web3Forms-kontaktformular (`Typisk svar samme dag`), efterfulgt af en Deep Ink-footer med overdimensioneret `filipdamsgaard.`-wordmark.
