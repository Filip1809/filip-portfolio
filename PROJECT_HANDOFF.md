# PROJECT_HANDOFF: Filips portefølje

> **Status lige nu:** **Fase 3 + Wow Lab er bygget og merget ind på `fase-3-motion`** (seneste commit: `2e1d1a2`). Siden kører som en levende, poleret portefølje med WebGL-hero, blød desktop-scroll, interaktiv Før/Efter-slider, 4 spilbare arbejdsbænk-demoer, 3D-globus i `#kontakt`, `Ctrl+K` hurtigmenu og ren, støjfri dansk copy.
>
> **Næste fase:** **Fase 4: Lancering og sidste finish** (kontaktformular-endpoint, endelige LinkedIn/Instagram-links, favicon/Open Graph og deploy til GitHub Pages).

---

## 0. Status-tjekliste og forløb

Forklaring på markører: `[x]` = afsluttet, `[>]` = her er vi nu, `[ ]` = kommende.

- `[x] Fase 1: Teknisk opsætning` (afsluttet). Vite, Tailwind CSS v4, mappestruktur, `.gitignore` og Git-grundlag.
- `[x] Fase 2: Statisk hjemmeside` (afsluttet). Hele grundsiden i `src/core/` med Soft Charcoal-farver, danske tekster, skarpe WebP-screenshots, portræt, proces-modal, mobilmenu og kontaktformular.
- `[x] Fase 3: Levende oplevelse og bevægelse` (afsluttet og merget på `fase-3-motion`).
  - `[x] Trin 1: Forberedelse og fremtidssikring` (`19d0380`). Isoleret `#modal-root`, centreret desktop-topbar, generiske `data-module-slot`/`data-before-after`-hooks, opdaterede WebP-screenshots (senere opgraderet til `1920x1200` for Damsgaard hero og rådgivning), globalt `cursor: pointer`, klikbar `Pause`/`Afspil`-knap på showcases.
  - `[x] Trin 2: Glidende scroll, svævende topbar, fuldskærms-hero og statement` (`7325119`). `lenis` + `gsap` (`ScrollTrigger`), åben-til-kompakt `w-fit` desktop-dock ved scroll, fuldskærms `min-h-[100svh]` Hero med kinetic button-roll og ord-for-ord oplysning på `#statement`.
  - `[x] Trin 3: Begge glidende bånd` (`9f47364`). Øverste `16:10` billedbånd i `#top` med deep-linking direkte til projektfaner/slides, samt uendeligt tech-ikon pill-bånd (`Værktøjerne i min hverdag`) med brand-farvede SVG-ikoner.
  - `[x] Trin 4: Sticky ydelser, interaktiv arbejdsbænk og dansk FAQ` (`a4b5a5a`). `#ydelser` flyttet op med fastlåst venstre kolonne og 4 farvekodede ydelseskort; `#tilgang` ombygget til interaktiv 4-trins tidslinje + 50/50 mørk arbejdsbænk med 4 spilbare Vanilla JS-sandkasser; eksklusiv 5-spørgsmåls dansk `#faq`-harmonika.
  - `[x] Trin 5: Fælles projektkort, Før/Efter-slider, lyd-knap, udskåret portræt og kontakt-kort`. Relative `./media/...`-stier (`base: './'`), udskåret hjørne-hak på `#om-mig`-portræt med status-badge (`Klar til nye opgaver`), indrammet `Værktøjerne i min hverdag`-kort, Før/Efter-slider på Damsgaard Galloway (`damsgaard-before-1.webp` mod `damsgaard-hero.webp`), Web Audio API mikro-klik og skulptureret `#kontakt`-kort med `Kopiér`-knap.
  - `[x] Wow Lab (Batch 1, 2 og 3A, merget i caf8a46)`. Centralt feature-flag-switchboard i `src/config/experiments.js` med de 12 udvalgte effekter (se Sektion 2). Batch 3B, Studio Lab, Danmark-urbjælken og GitHub-puls blev bevidst testet og fjernet før merge.
  - `[x] Oprydning af mikro-copy og støj (420e370 til 2e1d1a2)`. Fjernet al overflødig brugervejledning og små labels for et roligere, mere redaktionelt udtryk (se Sektion 3).
- `[>] Fase 4: Lancering og sidste finish` (her er vi nu).
  - `[ ]` Tilslutte rigtig `formEndpoint` / `web3FormsKey` i `src/core/site.js`.
  - `[ ]` Indsætte endelige LinkedIn- og Instagram-URL'er i `src/core/site.js`.
  - `[ ]` Tilføje favicon, meta-beskrivelse og Open Graph delingsbillede i `index.html`.
  - `[ ]` Endeligt mobil-/desktop-tjek og live deploy på GitHub Pages (`npm run build` -> `dist/`).

### Roller og arbejdsgang
- **Filip (Creative Director):** Sidste ord på design, stemning, indhold, UX og live-tjek i browseren.
- **UI/UX-designer / sparringspartner:** Gennemgår det aktuelle preview, rytme, typografi og hierarki og leverer skarpe, afgrænsede ændringsønsker.
- **Antigravity (Udvikler):** Minimal, ren kode pr. aftalt opgave, `npm run build`-verifikation og rene danske Conventional Commits.

---

## 1. Teknisk stack & arkitektur

- **Build tool:** `vite` (`^8.4.5`) med `base: './'` (klargjort til GitHub Pages).
- **Styling:** `tailwindcss` (`^4.3.5`) + `@tailwindcss/vite` (`^4.3.5`) + globale tema-variabler og custom komponentklasser i `src/style.css`.
- **Logik:** Ren Vanilla JavaScript (ES-moduler, intet JS-framework).
- **Nuvarande bundle-størrelse (`npm run build`, ~340 ms):**
  - `dist/index.html`: `0.85 kB` (`0.49 kB` gzip)
  - `dist/assets/index-*.css`: `89.26 kB` (`16.93 kB` gzip)
  - `dist/assets/photoswipe.esm-*.js`: `58.75 kB` (`17.04 kB` gzip, lazy-loaded ved zoom i modal)
  - `dist/assets/index-*.js`: `476.93 kB` (`150.82 kB` gzip)

### Aktive runtime npm-pakker (`package.json`)
| Pakke | Version | Formål |
|---|---|---|
| `lenis` | `^1.3.32` | Blød desktop-scroll på enheder med mus/trackpad (`pointer: fine`) |
| `gsap` | `^3.15.1` | ScrollTrigger, SplitText, DrawSVG, Flip og quickTo magnetic pull |
| `ogl` | `^1.0.11` | Letvægts WebGL-shader til Hero (`Liquid Cobalt` bølger + cursor-wake) |
| `rough-notation` | `^0.5.1` | Håndtegnede accent-streger på Hero-nøgleord og `#statement`-frase |
| `atropos` | `^2.0.2` | 4-lags 3D-dybdeeffekt på `#om-mig`-portrættet |
| `cobe` | `^2.2.1` | Minimalistisk mørk 3D-globus i `#kontakt` med markør på Danmark |
| `number-flow` | `^0.6.2` | Mekanisk rullende tal på trintællere og Før/Efter-slider-indikator |
| `photoswipe` | `^5.4.4` | Spring-physics lightbox-zoom på screenshots i `Læs processen`-modaler |

### Nuværende moduler i `src/modules/`
- `smoothScroll.js` — Lenis desktop-scroll synkroniseret med `ScrollTrigger`.
- `heroWebgl.js` — OGL `Liquid Cobalt` WebGL-shader i `#top` (falder tilbage til `heroAurora.js` ved manglende WebGL eller `prefers-reduced-motion`).
- `heroAurora.js` — Ren CSS-fallback til Hero-baggrunden.
- `heroEntrance.js` — Rolig load-indgang på `#top`.
- `scrollRevealText.js` — Ord-for-ord oplysning på `#statement` ved scroll.
- `marqueeStrips.js` — Øverste `16:10` screenshot-bånd (med deep-linking) og `Værktøjerne i min hverdag`-båndet.
- `stickyProcess.js` — Sticky `#ydelser`-layout, interaktiv `#tilgang`-arbejdsbænk (4 sandkasser), dansk `#faq`-harmonika og `GSAP Flip` aktiv-tab indikator.
- `caseShowcase.js` — Interaktiv Før/Efter-slider på Damsgaard Galloway (`50%` start, mus/touch/klik/piletaster).
- `caseLightbox.js` — Lazy-loaded PhotoSwipe v5 lightbox for screenshots inde i `#process-modal`.
- `cobeGlobe.js` — Interaktiv COBE 3D-globus i `#kontakt` (drag-to-spin + blid recentering mod Danmark).
- `commandPalette.js` — `Ctrl+K` / `⌘K` hurtigmenu + global bund-toast (`showGlobalToast`).
- `numberFlowWidgets.js` — NumberFlow-komponenter til rullende tal og slider-procentpill.
- `uiSound.js` — Diskrete Web Audio API mikro-klik styret fra nederste højre studio-pill (slået til som standard efter seneste finpudsning).
- `wowEffects.js` — `filmGrain`, `splitTextHero`, `roughNotation`, `atroposDepth`, `cardSpotlight`, `magneticCta` og `gsapExtras` (`DrawSVG`/`Flip`).

---

## 2. Aktive Wow Lab-features (`src/config/experiments.js`)

Alle 12 aktive flag står til `true` og kan slås fra enkeltvis uden fejl:

| Flag | Batch | Effekt |
|---|---|---|
| `filmGrain` | Batch 1 | Ultradiskret inline-SVG filmkorn over mørke flader |
| `webglHero` | Batch 1 | Reaktiv OGL WebGL-shader bag `#top` (CSS-fallback ved reduced motion) |
| `splitTextHero` | Batch 1 | Maskeret opadgående `GSAP SplitText`-indgang på Hero-overskrift |
| `roughNotation` | Batch 1 | Håndtegnede accenter på Hero-nøgleord og `#statement`-frase |
| `atroposDepth` | Batch 1 | 4-lags 3D-tilt/dybde på `#om-mig`-portrættet |
| `cobeGlobe` | Batch 2 | Mørk 3D WebGL-globus i `#kontakt` med markør på Danmark (uden urbælte) |
| `commandPalette` | Batch 2 | `Ctrl+K` / `⌘K` hurtigmenu (sektioner, cases, kopiér mail/link, kliklyde) |
| `cardSpotlight` | Batch 2 | Diskret Cobalt-lysglans der følger musen på mørke kort (kun desktop-hover) |
| `magneticCta` | Batch 2 | Blid `5px` magnetisk muse-tiltrækning på primære Hero- og `#kontakt`-CTA'er |
| `numberFlow` | Batch 3A | Rullende tal (`NumberFlow`) på trintællere og Før/Efter-slider-indikator |
| `photoSwipe` | Batch 3A | Lightbox-zoom i `Læs processen`-modalerne |
| `gsapExtras` | Batch 3A | `DrawSVG` på arkitekturflow i modal og `Flip`-pill på aktive tabs |

---

## 3. Bevidst fjernet under gennemgang (så det ikke foreslås igen)

### Fjernede features og pakker
- **Batch 3B (`matterPhysics` / `matter-js`):** 2D-tyngdekrafts-sandkasse i værktøjsbåndet blev testet og rullet tilbage (`7bb0733`). Pakken er afinstalleret.
- **Batch 3B (`paperShaders` / `@paper-design/shaders`):** Ambient `#statement`-shader og Hero A/B-vælger blev rullet tilbage (`7bb0733`). Pakken er afinstalleret.
- **Studio Lab (`tweakpane` v4):** Skjult live-inspector panel blev fjernet helt (`aa24cce`). Pakken er afinstalleret.
- **Danmark-urbjælke ved globussen (`contact-clock`):** Fjernet fra `#kontakt` / `cobeGlobe.js` (`fc9aec3`) for et renere udtryk.
- **GitHub Pulse (`githubPulse`):** Live push-prik i footeren blev fjernet (`b6b81f1`).

### Fjernet mikro-copy, vejledninger og støj
For at holde siden rolig og professionel (uden overflødig brugervejledning) er følgende fjernet:
- Bundlinjen under Før/Efter-slideren (`"Træk skyderen eller brug piletasterne for at sammenligne"` + `"50% før / 50% efter"`).
- Ledeteksten `"Klik på et trin for at skifte visning"` over de 3 Damsgaard-kort (`mt-4` afbalanceret afstand).
- Labelen `"Vælg vinkel"` over `#om-mig`-fanerne (`Kort sagt` / `Lidt mere nørdet`).
- `Rolle:`-linjen (`Design, frontend og skræddersyet dansk CMS`) i bunden af begge projektsektioner.
- `beat.stageLabel`-småteksterne (fx `Efter redesign`) oppe i hjørnet på projekttrin-kortene.
- Billedteksten (`media.caption`) i `Skovbryn Gårdbutik`-visningsskifteren.
- Side-labels (`item.tag`, fx `Til lokale virksomheder`) oppe i hjørnet på `#ydelser`-kortene.
- Den ekstra 2-linjers forklaringstekst under `Skovbryn Gårdbutik` (`Fungerende demo med slagtedatoer...`).

---

## 4. Aktuel sektionsstruktur (single-page)

| # | Sektion & ID | Nøgleindhold |
|---|---|---|
| 1 | **Hero (`#top`)** | Fuldskærms `min-h-[100svh]` med WebGL `Liquid Cobalt`, centreret sentence-case overskrift, 2 CTA'er og øverste `16:10` screenshot-bånd |
| 2 | **Statement (`#statement`)** | Scroll-belyst dansk udsagn (ord-for-ord) med håndtegnet Cobalt-accent |
| 3 | **Ydelser (`#ydelser`)** | Fastlåst venstre kolonne + 4 farvekodede scrollende ydelseskort (uden overflødige hjørne-labels) |
| 4 | **Damsgaard Galloway (`#damsgaard-galloway`)** | Hovedcase med Før/Efter-slider på trin `01`, 3 klikbare trin-kort (uden `stageLabel`/ledetekst), tech-tags, `Besøg side` og `Læs processen`-modal |
| 5 | **Skovbryn Gårdbutik (`#skovbryn-gaardbutik`)** | Case/demo med 2 skifteknapper (`01 Gårdbutik`, `02 Admin-panel`), tech-tags, `Prøv live-demo` og `Læs processen`-modal |
| 6 | **Værktøjskasse** | Indrammet `#1B1D22`-boks med `Værktøjerne i min hverdag` og uendeligt bånd af 8 brand-farvede tech-pills |
| 7 | **Tilgang (`#tilgang`)** | Interaktiv 4-trins tidslinje (`01 Struktur` til `04 Ejerskab`) + 50/50 mørk arbejdsbænk med 4 spilbare sandkasser |
| 8 | **FAQ (`#faq`)** | Eksklusiv 5-spørgsmåls dansk harmonika |
| 9 | **Om mig (`#om-mig`)** | 4-lags Atropos `4:5` portræt med udskåret hjørne-hak (`Klar til nye opgaver`) + baggrund og ren `Kort sagt` / `Lidt mere nørdet` switcher |
| 10 | **Kontakt & Footer (`#kontakt`)** | `COBE` 3D-globus (ren, uden ur), `Fdj@newlines.dk` + `Kopiér`-knap, sociale links, 3-felters kontaktformular og minimalistisk footer med `Til toppen ↑` |

*(Derudover ligger en fast, diskret studio-pill nederst til højre med lyd-toggle og `Ctrl+K` trigger.)*

---

## 5. Visuelt designsystem (hurtigt overblik)

- **Farver:** Base `#141518`, kort `#1B1D22`, forhøjet/hover `#22262F`, mobiloverlay `#090B10`, rammer `#272B34` / `#373D4A`, tekst `#F3F4F6` / `#B4BCCD` / `#788091`, accent `#5A8DF2` / `#7AA7E0`.
- **Typografi:** `Plus Jakarta Sans` (400 til 800) overalt. Ingen seriffer eller pyntet monospace.
- **Hjørner:** `--radius-control: 7px`, `--radius-card: 11px`.
- **Tone:** Jordnært, konkret dansk uden AI-klichéer, falske terminal-labels eller tankestreger.

---

## 6. Åbne punkter til UI/UX-gennemgang og Fase 4

1. **Design-tjek efter støj-oprydningen:** Vurder om afstanden og balancen omkring projektkort, `#ydelser`-kort og `Skovbryn Gårdbutik`-bundlinje sidder skarpt på både `1440px`, `768px` og `390px` efter de fjernede labels.
2. **Yderligere indholdsoprydning (hvis ønsket):** Eventuel gennemgang af `#tilgang`-sandkasser, `#faq`-tekster eller hero-båndet.
3. **Lancering (Fase 4):** Formular-endpoint, rigtige LinkedIn-/Instagram-links, favicon, Open Graph-billede og deploy på GitHub Pages.
