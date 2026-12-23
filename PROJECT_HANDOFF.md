# PROJECT_HANDOFF: Filips portefølje

> **Vigtig forudsætning (læs først):** Siden er **ikke færdig**. Selvom strukturen, teksterne og billederne står pænt lige nu, er det nuværende projekt kun et **statisk grundfundament (Fase 2)**. Det er i den nuværende **Fase 3** (`Trin 1` til `Trin 5`), at siden for alvor gøres **levende** med scroll-drevet rytme, udvalgte npm-pakker og interaktive signatur-moduler bygget med skarpe WebP-screenshots og ren kode.
>
> **Kodegrundlag:** Beskrivelsen herunder er 100 % faktuel og afspejler det, der findes i kodebasen lige nu på branch `feat/case-banners-before-after` (Fase 3, Trin 5), efter afslutning af **Fase 3, Trin 4** (`a4b5a5a`).

---

## 0. Projektets 4 faser, trin-tjekliste og roller

Faser er de 4 store stadier i hele projektet. Trin (`Trin 1` til `Trin 5`) er de små, overskuelige opgaver inde i Fase 3, så vi bygger og tester én ting ad gangen.

Forklaring på markører: `[x]` = afsluttet, `[>]` = her er vi nu, `[ ]` = kommende.

### Status-tjekliste
- `[x] Fase 1: Teknisk opsætning` (afsluttet). Vite, Tailwind CSS v4, mappestruktur, `.gitignore` og Git-grundlag.
- `[x] Fase 2: Statisk hjemmeside` (afsluttet som base). Hele grundsiden i `src/core/` med Soft Charcoal-farver, danske tekster, 16 rigtige WebP-screenshots, portræt, proces-popup, mobilmenu og kontaktformular, uden animationer endnu.
- `[>] Fase 3: Levende oplevelse og bevægelse` (her er vi nu, branch `fase-3-motion`). Opdelt i 5 små trin med egen branch pr. trin:
  - `[x] Trin 1: Forberedelse og fremtidssikring` (`refactor/modal-root`, merget i `19d0380`). Adskilte `Læs processen`-popup i `#modal-root`, centrerede desktop-topbaren med kompakt solid hvid `KONTAKT`-knap, fjernede genvejslinks i `#top` med fleksibel `min-h-[80vh]`, indførte generiske `data-module-slot`/`data-before-after`-hooks samt `featured` og 8 `showInTopStrip`-billeder i `src/data/projects.json`, opdaterede case-billederne til skarpe `1440x900` WebP (inkl. fuldskærms `damsgaard-hero.webp` uden hvid bundkant og usynligt maskeret privat Gmail i CMS-billederne), og løste live UI-rettelser: globalt `cursor: pointer` på knapper, venstrestakket `NAVN` i `#kontakt`, skarpe indrammede sociale link-knapper, fuldhøjde justeret kontaktformular, tydelig hover på mobilens `Menu`/`Luk`-knapper, fjernelse af utilsigtet billed-hover-pause samt tilføjelse af en klikbar `Pause`/`Afspil`-knap i fremdriftsbjælken.
  - `[x] Trin 2: Glidende desktop-scroll, svævende topbar, fuldskærms-hero og scroll-belyst statement` (`feat/smooth-scroll-hero`, merget i `7325119`). Installerede `lenis` og `gsap` isoleret i `src/modules/`. Landede blød desktop-scroll på enheder med mus/trackpad (`pointer: fine`, pauser ved åben popup/mobilmenu, rettede anker-scroll-landinger), åben desktop-topbar ved load der glider over i en kompakt `w-fit` mørk dock med 1px topkant-highlight ved scroll (`44px+` klikflader, `48px` centreret cirkulært portræt uden tooltip, pill-formet `KONTAKT`), fuldskærms `min-h-[100svh]` centreret sentence-case Hero (`En hjemmeside burde være nemmere at opdatere end et *regneark*.`) med stille øjenbryn + Cobalt Blue prik, same-text kinetic roll på alle CTA-knapper, skulpturel diagonal Cobalt Blue lysbølge med blød bundfade og korn-struktur, scroll-belyst dansk udsagn (`#statement` via `scrollRevealText.js`), rolig første indgangsanimation (`heroEntrance.js`), blødere hjørne-variabler globalt (`7px`/`11px`) og egen Cobalt Blue tekstmarkering (`::selection`).
  - `[x] Trin 3: Begge glidende bånd` (`feat/marquee-strips`, merget i `9f47364`). Byggede billedbåndet øverst i `#top` med 8 udvalgte screenshots fra `projects.json` i skulpturelle mørke `#1B1D22`-rammer med `1px` topkant-highlight, blid hvile-dæmpning der lyser op ved hover, korte menneskelige hover-labels og smart deep-linking (klik scroller til projektet og skifter automatisk til den matchende fane/slide). Byggede samtidig det scroll-styrede tech-ikon pill-bånd (`gsap` `ScrollTrigger` `scrub: 1`) lige efter `#arbejde` med inline monochrome SVG-ikoner (`HTML`, `CSS`, `JavaScript`, `Tailwind CSS`, `Vite`, `Firebase`, `Cloudinary`, `GitHub`) uden pause-knap.
  - `[x] Trin 4: Fastlåst venstre side, interaktiv arbejdsbænk og dansk FAQ` (`feat/sticky-process`, `a4b5a5a`). Rykkede `#ydelser` op mellem `#statement` og `#arbejde` med fastlåst venstre kolonne, 4 farvekodede overlappende ydelseskort (`Cobalt`, `Emerald`, `Amber`, `Coral`), præcis ikke-sticky `01 / 04`-fremdrift og brand-farvede SVG-logoer i `skills-strip`. Ombyggede `#tilgang` til en sammenhængende interaktiv trin-tidslinje (`01 Struktur` til `04 Ejerskab`) + bred 50/50 mørk arbejdsbænk med 4 spilbare Vanilla JS-sandkasser (Live Sitemap-bygger, Desktop/Mobil reflow, Live split-screen Mini-CMS med redigerbart tekstfelt + `Åben`/`Udsolgt`-kontakt og Ejerskabs-tjekliste), `Nulstil`-knap mellem `Forrige` og `Næste`, komprimeret mobilvisning til én `390x844`-skærm, eksklusiv 5-spørgsmåls dansk `#faq`-harmonika med centreret SVG `+`-ikon, blød animeret mobilmenu og genafspilbare scroll-indgange (`toggleActions: "play none none reset"`).
  - `[>] Trin 5: Samlede projektkort, Før/Efter-slider, lyd-knap, udskåret portræt og skulptureret kontakt-kort` (`feat/case-banners-before-after`, bygget og afventer live-tjek). Relative `./media/...`-stier i `projects.json` og `site.js` til GitHub Pages (`base: './'`). Udskåret hjørne-hak (`#141518`) i nederste højre hjørne af `#om-mig`-portrættet med grøn status-badge (`Klar til nye opgaver`). Indrammet `skills-strip` i en `#1B1D22`-boks med `Værktøjerne i min hverdag`, brand-farvede hover-kanter og `#1B1D22` kantfade. Samlede `#arbejde`-projektkort i ens `#1B1D22`-layout med top hop-bjælke og interaktiv Før/Efter-slider (`src/modules/caseShowcase.js`) på Damsgaard Galloway (`./media/damsgaard-before-1.webp` mod `./media/damsgaard-hero.webp`, 50% start, mus/touch/klik/piletaster). Valgfri, sløjfet-som-standard lyd-knap i topbaren (`src/modules/uiSound.js`, Web Audio API mikro-klik). Skulptureret `#kontakt`-kort med blid Cobalt hjørneglød, `1px` topkant-highlight og `Kopiér e-mail`-knap med grønt flueben (`Kopieret`).
- `[ ] Fase 4: Lancering og sidste finish` (kommende). Tilslutning af kontaktformular (Formspree eller Web3Forms), endelige LinkedIn- og Instagram-links, favicon og delingsbillede (Open Graph), sidste hastighedstjek og live udgivelse på GitHub Pages.

### Roller og arbejdsgang
- **Aktivt setup:** Filip (Creative Director: godkendelse og live-tjek), Gemini (UI/UX-sparring og prompts), Antigravity (udvikling, branch-disciplin og opdatering af tjekliste/handoff).
- **Regel:** Ét afgrænset trin pr. branch via 4-trins loopet (se `RULES.md` og `ARCHITECTURE.md`). Ingen kode eller npm-pakker uden godkendt plan først.
- **Fremdriftsregel:** Opdatér altid tjeklisten i Sektion 0 og statuslinjen i Sektion 6, når et trin afsluttes og merges.

---

## 1. Projektoversigt & Tech Stack

**Formål:** Personlig dansk porteføljehjemmeside for Filip Damsgaard Johannesen (selvlært webudvikler i Danmark). Siden er bygget som et mørkt, selvsikkert digitalt studie rettet 50/50 mod lokale danske erhvervsdrivende (kunder) og tekniske læsere (udviklere og arbejdsgivere).

### Teknisk stack og pakker (nuværende kodebase)
- **Build tool & dev-server:** `vite` (`^8.4.5`) med `base: './'` i `vite.config.js` (klargjort til GitHub Pages).
- **Styling:** `tailwindcss` (`^4.3.5`) + `@tailwindcss/vite` (`^4.3.5`) samt globale CSS-variabler og custom komponentklasser i `src/style.css`.
- **Frontend-logik:** Ren Vanilla JavaScript (ES-moduler, intet tungt JS-framework).
- **Runtime-afhængigheder lige nu:** `lenis` (blød desktop-scroll på `pointer: fine`) og `gsap` (indgangsanimationer og `ScrollTrigger`-synkronisering), begge isoleret i `src/modules/`.
- **Eksterne services i brug / forberedt:**
  - **Google Fonts:** Indlæser `Plus Jakarta Sans` (vægte 400 til 800) direkte fra `index.html`.
  - **Kontaktformular:** Klargjort i `src/core/site.js` og `src/core/app.js` til enten **Formspree** eller **Web3Forms** via `fetch` POST (endpoint er endnu tomt og skal indsættes før lancering).
  - **Hosting:** Klargjort til statisk build (`npm run build` → `dist/`) på GitHub Pages, men endnu ikke deployed.

### Vigtigste mapper og filer
- `index.html`: Indgangspunkt (`lang="da"`), Google Fonts-import, `#app`-container og dedikeret `#modal-root`-container til proces-modalen.
- `vite.config.js`: Vite-konfiguration med Tailwind v4-plugin og relativ `base: './'`.
- `package.json`: Scripts (`dev`, `build`, `preview`) og dev-afhængigheder.
- `ARCHITECTURE.md` & `RULES.md`: Projektets arkitektur-, design- og arbejdsregler.
- `PROJECT_HANDOFF.md`: Levende handoff-dokument, som holdes løbende opdateret ved hver plan, beslutning og afsluttet ændring.
- `src/main.js`: Samler `src/style.css` og starter kernen (`initCore`). Her kobles kommende Fase 3-moduler på, så de kan slås fra enkeltvis.
- `src/style.css`: Globalt farvesystem (CSS-variabler), hjørne-variabler (`--radius-control: 7px`, `--radius-card: 11px`), globalt `cursor: pointer` på klikbare knapper, Cobalt Blue `::selection`, same-text kinetic roll på CTA-knapper, diagonal Cobalt Blue lysbølge med bundfade, 60 fps showcase-animationer, kort-tilstande og formularfelter.
- `src/core/`: Sidens selvbærende kerne:
  - `app.js`: Tilstandsstyring, scroll-detektion til desktop-dock (`data-scrolled`), 60 fps showcase-timer med klikbar `Pause`/`Afspil`-knap, isoleret `#modal-root`-rendering, scroll-lås, `Kopiér`-e-mail, formularvalidering/afsendelse og klik-/tastaturhåndtering.
  - `header.js`: Åben fuldskærms-overlayet desktop-topbar (`md:fixed`) med `44px+` klikflader og `48px` centreret portræt, der glider over i en kompakt `w-fit` mørk dock ved scroll, samt sticky mobil-topbar og fuldskærms-mobilmenu (`#090B10`).
  - `chapters.js`: Fuldskærms centreret Hero (`#top`), scroll-belyst udsagn (`#statement`), generiske `data-module-slot`/`data-before-after`-hooks, fuldbredde case-previews, Ydelser, Arbejdsgang, Om mig og justeret kontaktformular.
  - `modal.js`: Mørk proces-modal (`Læs processen`) for begge projekter med afrundede hjørner og kinetic roll CTA.
  - `site.js`: Central konfiguration af kontakt-e-mail (`Fdj@newlines.dk`), formular-endpoint, profilfakta og sociale links.
  - `utils.js`: HTML-escaping (`escapeHtml`) og kinetic button-roll helper (`renderRollLabel`).
- `src/data/projects.json`: Alt projektindhold, `featured`-flag, 8 `showInTopStrip`-markeringer, hverdagstal, proces-gennemgange, `beforeImage`/`afterImage` og billedserier for de to cases.
- `src/modules/`: Isolerede Fase 3-moduler (`smoothScroll.js`, `heroAurora.js`, `heroEntrance.js`, `scrollRevealText.js`, `marqueeStrips.js`), koblet på i `src/main.js` så hvert modul kan slås fra uden at påvirke `src/core/`.
- `public/media/`: 17 komprimerede WebP-billeder (samlet ca. 1,3 MB): 16 skarpe `1440x900` projekt-screenshots og 1 `4:5` portrætbillede (`filip-portraet.webp`), uden ubrugte filer.

---

## 2. Sider, Sektioner & Indhold (efter Fase 3, Trin 3)

Siden er en **single-page portefølje** uden separate undersider/routes. Navigationen bruger anker-links med glidende scroll til sektionerne, suppleret af en isoleret modal (`#modal-root`) til dybdegående projektproces og et fuldskærms-overlay til mobilnavigation.

### Fast topnavigation (`header.js`)
- **Desktop (`md:` og op):** Ligger `md:fixed md:top-4` helt transparent over `#top` ved load (`scrollY < 40`), og glider ved scroll (`scrollY >= 40`) over i en kompakt, indholdstilpasset (`w-fit`) mørk dock (`rgba(24, 26, 32, 0.96)`, `1px` `--border-subtle` + `1px` lys topkant). Indeholder `15px` links med `44px`-høje klikflader og let hover-pill (`Arbejde`, `Ydelser` til venstre; `Om mig` til højre), `48px` centreret cirkulært portræt (`filip-portraet.webp`, diskret hover-vip + Cobalt Blue ring, uden tooltip) som link til `#top`, og en `44px` pill-formet hvid `KONTAKT`-knap (`btn-primary btn-pill` med same-text kinetic roll, Cobalt Blue på hover).
- **Mobil (`< md`):** Fuld bredde sticky mørk topbar med `FILIP DAMSGAARD` og `MENU`-knap med tydelig Cobalt Blue hover-state, som åbner fuldskærms-overlay i `#090B10` (`01 ARBEJDE` til `05 KONTAKT`, matchende `LUK`-knap og sociale links).

### Sektionerne i rækkefølge (`chapters.js`)

*(Bemærk: Sektion 1 og 2 er opgraderet i Fase 3, Trin 2. De glidende bånd, fastlåste kolonner, 4-trins proceskort + FAQ, stakkede projektkort + Før/Efter-slider og varmere kontakt-afslutning bygges i Fase 3, Trin 3 til Trin 5.)*

| # | Sektion & ID | Hovedoverskrift | CTA'er / nøgleindhold | Nuværende stade |
|---|---|---|---|---|
| 1 | **Hero / Åbning** (`#top`) | `En hjemmeside burde være nemmere at opdatere end et regneark.` | Fuldskærms `min-h-[100svh]` fuld-bleed bag desktop-topbaren (intet indhold nedenunder kigger op før scroll). Stille øjenbryn med Cobalt Blue prik (`Filip Damsgaard · Webudvikler`), 3-linjers centreret sentence-case overskrift med kursiv `--accent-soft` slutord, to afrundede CTA-knapper med kinetic hover-roll (`Se udvalgt arbejde ↓` og `Sådan hjælper jeg` med `1px` topkant-highlight), bred diagonal Cobalt Blue lysbølge med blød bundfade (`heroAurora.js`), blid load-indgang (`heroEntrance.js`) og det skulpturelle, hvile-dæmpede billedbånd langs bunden (`marqueeStrips.js`) med smart deep-linking til projekterne. | **Trin 3 afsluttet** |
| 2 | **Scroll-belyst udsagn** (`#statement`) | *(3-linjers udsagn uden separat overskrift)* | `"En god hjemmeside skal ikke bare se pæn ud. Den skal være nem at rette i hverdagen, hurtig på mobilen og bygget uden faste abonnementer."` Lyser op ord for ord fra dæmpet grå til `#F3F4F6` ved scroll via `scrollRevealText.js` (står skarpt i `#F3F4F6` uden JS eller ved reduced motion). | **Trin 2 afsluttet** |
| 3 | **Hovedcase 01** (`#damsgaard-galloway`) | `DAMSGAARD GALLOWAY` | Hverdagseffekt-stribe (`Under 1 minut`, `23 dyr & 44 skuer`, `0 kr. i tema-gebyr`). Fuldbredde `16:10` showcase med 3 klikbare trin (`01 Udgangspunktet`, `02 Redesignet` med ny fuldskærms-hero + Om os/Rådgivning/Naturpleje, `03 Det danske CMS` med nye maskerede `/admin`-billeder). Bund: Rolle, Teknologi (`HTML, CSS, JavaScript, Firebase, Cloudinary`), `Besøg side ↗` og `Læs processen` (begge med kinetic hover-roll). | **Trin 1 klar** (nye WebP-billeder + generisk `data-before-after`-hook; klar til Før/Efter-slider og stakkeeffekt i Trin 5) |
| 4 | **Case 02** (`#skovbryn-gaardbutik`) | `SKOVBRYN GÅRDBUTIK` | Hverdagseffekt-stribe (`3 faner i ejer-panel`, `1 klik til udsolgt`, `Test uden login`). Fuldbredde `16:10` showcase med 2 skifteknapper (`01 Gårdbutik` inkl. nyt `Forudbestilling`-billede, `02 Admin-panel`). Under billedet: 2-kolonne-række med beskrivelse, Rolle, Teknologi (`HTML, CSS, JavaScript, LocalStorage, Admin-panel`), `Prøv live-demo ↗`, `Læs processen` samt boks `Det viser demoen`. | **Trin 1 klar** (opdaterede WebP-billeder + generiske slots; klar til fælles projektkort i Trin 5) |
| 5 | **Ydelser** (`#ydelser`) | `TRE KONKRETE TING, JEG BYGGER.` | 3 lige høje kort (`01 Ny hjemmeside fra bunden`, `02 Skræddersyet dansk admin-panel`, `03 Praktiske webværktøjer`) efterfulgt af fuldbredde-blokken `PRIS OG RAMMER` (`Fast pris uden bureau-tillæg`) med linket `Få et uforpligtende bud →`. | **Statisk grundudgave** (flyttes op og opgraderes til fastlåst venstre / scrollende højre i Trin 4) |
| 6 | **Arbejdsgang** (`#tilgang`) | `MINDRE STØJ. MERE TYDELIGHED. LØSNINGER, DER FAKTISK VIRKER I PRAKSIS.` | 4 arbejdstrin (`01 Ærlig snak om hverdagen`, `02 Hurtig, klikbar prototype`, `03 Bygget med enkelt panel`, `04 I drift uden låsning`) efterfulgt af fuldbredde-boksen `DET LAVER JEG IKKE`. | **Statisk grundudgave** (opgraderes til 4 proceskort med mini-previews, live kontakt og dansk FAQ i Trin 4) |
| 7 | **Om mig** (`#om-mig`) | `RØDDER I DEN VIRKELIGE VERDEN FREM FOR BUREAUVERDENEN.` | Venstre: rigtigt `4:5` studieportræt (`filip-portraet.webp`). Højre: personlig tekst om baggrund i detailhandel, familielandbrug og selvlært teknik + metadata-liste (`Base`, `Baggrund`, `Værktøjskasse`). | **Færdig grundudgave** (rigtigt portræt + tekst) |
| 8 | **Kontakt & Footer** (`#kontakt`) | `SKAL VI BYGGE NOGET, DER HOLDER?` | Venstre: klikbar e-mail (`Fdj@newlines.dk`) med `Kopiér`-knap, venstrestakket `NAVN` (`Filip Damsgaard Johannesen`) og indrammede afrundede link-knapper (`GitHub ↗`, `LinkedIn ↗`, `Instagram ↗`). Højre: 3-felters formular justeret i top og bund med venstre kolonne (`Navn`, `E-mail eller telefon`, `Kort om opgaven`, `Send besked →` med kinetic roll). Footer: copyright + `Til toppen ↑`. | **Trin 1 klar / opgraderes i Trin 5 + kobles op i Fase 4** (rigtig e-mail og GitHub; LinkedIn/Instagram-URL'er og formular-endpoint mangler) |

### Proces-modal (`modal.js`)
Begge cases har knappen `Læs processen`, som åbner en mørk modal med `intro`, `Udfordringer` (3 nummererede punkter), `Tekniske valg` (3 nummererede punkter), `Resultat og læring`, tech-stak og direkte live-link. Grundteksten er på dansk og kan også justeres/animeres videre i Fase 3.

---

## 3. Nuværende Visuel Stil & Designsystem

**Tema:** Mørkt tema (`color-scheme: dark`) i rolig, mat **Soft Charcoal**-palet med skarpe 1px-kanter, nul baggrundsgitre, nul glassmorphism og nul billig neon-glow.

### Farvepalet (`src/style.css`)
- **Basebaggrund (`--bg-base`):** `#141518` (Soft Charcoal)
- **Løftede flader / kort (`--bg-surface`):** `#1B1D22`
- **Hover / input-fokus (`--bg-elevated`):** `#22262F`
- **Mobil fuldskærms-overlay (`--bg-overlay`):** `#090B10`
- **Subtile 1px-rammer (`--border-subtle`):** `#272B34`
- **Tydeligere rammer / knapper (`--border-strong`):** `#373D4A`
- **Primær tekst (`--ink-primary`):** `#F3F4F6`
- **Sekundær brødtekst (`--ink-secondary`):** `#B4BCCD`
- **Afdæmpet metadata / labels (`--ink-muted`):** `#788091`
- **Primær accent (`--accent`):** `#5A8DF2` (Cobalt Blue)
- **Blødere accent til labels/links (`--accent-soft`):** `#7AA7E0`

### Typografi
- **Én samlet skrifttype overalt:** `Plus Jakarta Sans` (vægte 400, 500, 600, 700, 800, fuld dansk `Æ Ø Å`-understøttelse). Ingen seriffer og ingen pyntet monospace.
- **Hero-overskrift (`.hero-sentence-headline`):** Centreret **sentence-case** i `Plus Jakarta Sans` (`font-weight: 800`, `letter-spacing: -0.035em`, `line-height: 1.07`) med det fremhævede slutord i kursiv og `--accent-soft`.
- **Sektions-overskrifter (`.display-agency` & `.heading-agency`):** Kraftige agency-overskrifter (`font-weight: 800`, `letter-spacing: -0.025em`) på de underliggende sektioner.
- **Tekstmarkering (`::selection`):** Egen Cobalt Blue (`#5A8DF2`) markering med skarp hvid tekst.
- **Knapper og hjørner:** Bløde, venlige hjørner styret af fælles CSS-variabler i `src/style.css`: `--radius-control: 7px` (6px til 8px på knapper, inputs, sociale link-knapper og `Pause`/`Afspil`) og `--radius-card: 11px` (10px til 12px på kort, bokse, modal og showcase-rammer). Primær knap er solid hvid (`#F3F4F6`) med mørk tekst, som skifter til Cobalt Blue (`#5A8DF2`) ved hover. Sekundær knap har 1px ramme (`#373D4A`) og får blå kant + let blå tonet baggrund ved hover.

### Layout-stil & responsivitet
- **Container:** Centreret `max-w-6xl` (`1152px`, ca. `1088px` indre indholdsbredde på desktop) med konsistente sektionsafstande (`py-16 sm:py-24 lg:py-28`).
- **Fuldbredde case-previews:** Begge projekter har et fuldbredde `16:10`-preview øverst i casen, efterfulgt af kant-til-kant justerede kolonner (3 klikbare trin under Damsgaard, 2 kolonner under Skovbryn).
- **Breakpoints:** 3-kolonne-sektioner (`Ydelser`, `Det laver jeg ikke`, Damsgaard-trin) skifter først til 3 kolonner ved `lg:` (`1024px+`), så både mobil (`390px`) og tablet (`768px`) bevarer god plads og nul horisontalt overflow.

---

## 4. Interaktioner & Funktioner (hvad der virker nu)

Alt nedenstående er implementeret og testet på desktop (`1440px`), tablet (`768px`) og mobil (`390px`):

- **Blød desktop-scroll, anker-landing og åben-til-docked topbar (`smoothScroll.js`, `header.js`):** `lenis` + `gsap` `ScrollTrigger` giver rolig scroll udelukkende på enheder med mus/trackpad (`pointer: fine`), pauser automatisk ved åben popup/mobilmenu, lander ankerlinks præcist ved sektionstop uden indhold fra forrige sektion, og lader desktop-topbaren glide fra åben fuld-bleed til en kompakt `w-fit` mørk dock efter 40px scroll.
- **Hero-bevægelse, kinetic button-roll og scroll-belyst udsagn (`heroAurora.js`, `heroEntrance.js`, `scrollRevealText.js`):** Diagonal Cobalt Blue lysbølge med blød bundfade, rolig første load-indgang, same-text kinetic hover-roll på alle `btn-primary`/`btn-secondary` knapper, og ord-for-ord oplysning på `#statement` ved scroll (respekterer altid `prefers-reduced-motion: reduce`).
- **Øverste billedbånd med deep-linking og scroll-styret tech-bånd (`marqueeStrips.js`):** 8 kuraterede `16:10` WebP-kort glider uendeligt i bunden af `#top` i skulpturelle `#1B1D22`-rammer med `1px` topkant-highlight og hvile-dæmpning (`brightness(0.76)`), lyser op til `100 %` ved hover med dansk label, pauser ved hover/fokus, og scroller ved klik direkte til det valgte projekt samtidig med at matchende fane/slide aktiveres. Lige efter `#arbejde` glider 8 skulpturelle mørke tech-pill badges med inline monochrome SVG-ikoner sidelæns udelukkende ved scroll (`gsap` `ScrollTrigger` `scrub: 1`, ingen pause-knap, statisk ombrydning ved `prefers-reduced-motion: reduce`).
- **60 fps WebP-showcases med klikbar `Pause`/`Afspil`-knap:**
  - Hver projektvisning afspiller en skærmserie i `1440x900` WebP med glidende crossfade (`750ms`) og diskret skala-settle (`scale(1.028) -> 1`) hvert 4. sekund.
  - Under billedet (så intet dækkes) sidder skærmnavn, en klikbar `Pause`/`Afspil`-knap, tæller (`01 / 04`) og klikbare Cobalt Blue fremdriftslinjer.
  - Ingen utilsigtet pause ved hover over billedet under scroll. Brugeren styrer selv pause og genoptagelse via knappen og kan stadig skifte manuelt mellem slides, mens serien er sat på pause.
  - Respekterer `prefers-reduced-motion: reduce`.
- **Klikbare trin og visningsskifter:**
  - **Damsgaard Galloway:** De 3 kort under billedet (`01 Udgangspunktet`, `02 Redesignet`, `03 Det danske CMS`) fungerer som aktiv vælger med tydelig hover, blå topkant/ramme og `Vis trin →` / `Aktiv visning`.
  - **Skovbryn Gårdbutik:** Skifteknapper under billedet (`01 Gårdbutik`, `02 Admin-panel`) skifter mellem forsidens 3 skærme og ejer-panelets 3 faner.
- **Isoleret proces-modal (`#modal-root`):** `Læs processen` renderes udelukkende i `#modal-root` uden at genbygge `#app`, låser baggrundsscroll (`position: fixed`), og lukker rent ved klik udenfor, `Luk` eller `ESC` med bevaret scroll-position.
- **Globale knap-cursorer og mobilmenu (`< md`):** Alle aktive knapper og `[role="button"]` bruger globalt `cursor: pointer`. Fuldskærms-mobilmenuen har tydelig Cobalt Blue hover på `Menu`/`Luk`, låser baggrundsscroll, lukker ved valg af punkt, `Luk` eller `ESC` og scroller glidende til sektionen.
- **E-mail-kopiering:** `Kopiér`-knappen ved `Fdj@newlines.dk` kopierer adressen og skifter til `Kopieret` i 2 sekunder.
- **Kontaktformular:** Validerer alle 3 felter på dansk, viser tydelig fejl-/bekræftelsesbesked og er klar til `fetch` POST mod Formspree eller Web3Forms.

---

## 5. Låst Fase 3-plan (UX, sektioner og mobilregler)

### Grundprincip
Erstat og saml sektioner i stedet for at stable nyt oven på gammelt. Alt projektindhold styres fra `src/data/projects.json`, og alle hooks/slots skal være generiske (fx `data-before-after`, aldrig hardcodet til et bestemt projektnavn), så fremtidige projekter og demos nemt kan sættes ind. Ingen AI-genererede videoklip (vi holder os til skarpe WebP-screenshots og ægte kode-interaktioner).

### Låst rækkefølge og personlighedsvalg
1. **Åbning (`#top`) + øverste billedbånd + scroll-belyst udsagn (`#statement`):** Åben desktop-topbar ved load der glider over i en kompakt `w-fit` mørk dock ved scroll (`44px+` klikflader, `48px` centreret cirkulært portræt uden tooltip, `1px` topkant-highlight). Fuldskærms centreret sentence-case Hero (`min-h-[100svh]`) med stille tekstlinje + Cobalt Blue prik (`Filip Damsgaard · Webudvikler`), direkte overskrift (`En hjemmeside burde være nemmere at opdatere end et *regneark*.`), to afrundede CTA-knapper med same-text kinetic hover-roll (`Se udvalgt arbejde ↓` og `Sådan hjælper jeg` med `1px` topkant-highlight), og en bred, skulpturel diagonal Cobalt Blue lysbølge med blød bundfade og korn-struktur (plus blid indgangsanimation ved load). I bunden af `#top` kigger top-billedbåndet frem i Trin 3 (med korte, menneskelige hover-labels). Lige under `#top` ligger et roligt dansk udsagn (`#statement`), som lyser op ord for ord ved scroll via `scrollRevealText.js` (og står skarpt i `#F3F4F6` uden JS eller ved reduced motion).
2. **Fastlåst venstre / scrollende højre (`#ydelser`):** Flyttes op over projekterne i Trin 4. Erstatter de 3 statiske ydelseskort, `PRIS OG RAMMER`-blokken og `DET LAVER JEG IKKE`-boksen. Fastlåst venstre side (desktop >= 1024px) med overskrift, kort intro, inline `Fast pris uden bureau-tillæg` og knappen `Få et uforpligtende bud ->`. Højre side har 4 scrollende spørgsmål/svar-kort med Filips lille runde avatar ved hvert svar: (1) ny hjemmeside fra bunden, (2) skræddersyet dansk admin-panel, (3) praktiske webværktøjer, (4) `DET LAVER JEG IKKE` (ingen tunge temaer, ingen låsning/abonnementer, fuldt ejerskab). Al dansk korttekst lægges i rene data-lister, så den nemt kan justeres senere.
3. **Udvalgte projekter (`#arbejde`):** Viser alle projekter med `featured: true` fra `projects.json` i én fælles kortskabelon i Trin 5. De 3 tunge bundbokse erstattes af en kompakt segmenteret top-switcher med ikoner og diskret aktiv fremdriftslinje, tilpasset så titel + switcher + screenshot passer rent på en almindelig bærbar med én dynamisk beskrivelseslinje, plus en opfrisket, blødere `Læs processen`-popup. Har projektet både `beforeImage` og `afterImage`, bliver trin `01` automatisk en trækbar Før/Efter-slider (diskrete `FØR`/`EFTER`-mærker og én rolig sideværts bevægelse første gang det ses). På desktop >= 1024px bredde og >= 760px højde stakkes kortene blidt ved scroll (skalerer let ned til ca. 0.96 og dæmpes til ca. 0.55). På lavere skærme scrolles normalt, så knapper aldrig klippes af.
4. **Scroll-styret tech-ikon pill-bånd:** Skulpturelle mørke pill-badges (`#1B1D22`, `1px` `--border-subtle` + `1px` topkant-highlight) med inline monochrome SVG-ikoner (`HTML`, `CSS`, `JavaScript`, `Tailwind CSS`, `Vite`, `Firebase`, `Cloudinary`, `GitHub`) mellem `#arbejde` og `#tilgang`. Glider roligt sidelæns udelukkende ved scroll (`gsap` `ScrollTrigger` `scrub: 1`), står stille når brugeren stopper, har blød `#141518` side-fade, Cobalt Blue hover-kant og INGEN pause/play-knap. I Trin 5 indrammes båndet med en kort centreret dansk label over ikonerne (`Værktøjerne i min hverdag`).
5. **Interaktiv `#tilgang`-arbejdsbænk + dansk FAQ-harmonika (Trin 4):** Sammenhængende interaktiv trin-tidslinje (`01 Struktur`, `02 Prototype`, `03 Eget panel`, `04 Ejerskab`, med animeret fremdriftslinje og tastaturnavigation) over en bred 50/50 mørk arbejdsbænk med 4 rigtige spilbare Vanilla JS-sandkasser (Live Sitemap-bygger, Desktop/Mobil reflow, Live split-screen Mini-CMS med redigerbart tekstfelt + `Åben`/`Udsolgt`-kontakt og Ejerskabs-tjekliste). Direkte under arbejdsbænken ligger den eksklusive, enkelt-åbne danske **FAQ-harmonika** (`#faq`) med 5 praktiske spørgsmål og centrerede `16px` SVG `+`-ikoner.
6. **Om mig (`#om-mig`):** Beholdes som nu med `4:5` portræt, jordnær tekst og metadata. I Trin 5 opgraderes portrætrammen med et blødt CSS udskåret hjørne-hak (inverted-corner notch) til en kompakt, jordnær personlig detalje (ingen falske priser eller badges).
7. **Kontakt og footer (`#kontakt`) + valgfri lyd-toggle (Trin 5):** Beholder vores praktiske 2-kolonne `#kontakt`-opdeling (e-mail + `Kopiér`, `NAVN`, sociale links og 3-felters formular), samlet med sentence-case overskrift, skulpturel `1px` mørk topkant-finish og subtil mørk bunddybde/vandmærke langs bunden. Samtidig tilføjes en valgfri, **som standard slået-fra** lille lyd-toggle i topbaren bygget med ren Web Audio API (diskrete mikro-klik på kontakter, faner og FAQ, nul lydfiler).

### Mobilregler (390px)
- Behold naturlig touch-scroll (`lenis` kun på enheder med mus/trackpad, `pointer: fine`).
- Slå fastlåste kolonner og stakkede projektkort fra under 1024px.
- Flyt `#ydelser`-knappen ned under det 4. kort på mobil.
- Brug `touch-action: pan-y` og mindst `44x44px` gribeflade på Før/Efter-håndtaget.
- Gør billeder i det øverste bånd ca. `250px` brede med ca. `24px` side-fade.
- Hold status-kontakten i proceskort `03` mindst `44px` høj.

---

## 6. Status: Fundament vs. Ufærdigt

**Aktivt trin lige nu:** `Fase 3, Trin 4 (feat/sticky-process, afventer live-tjek)`

### Det der ligger klar nu (efter Fase 3, Trin 1 til Trin 3)
- Komplet teknisk opsætning med Vite, Tailwind CSS v4, `.gitignore` (inkl. lokal `media-raw/` og `inspiration-raw/`) og ren Git-historik på `main` + `fase-3-motion` (med `refactor/modal-root` merget i `19d0380`, `feat/smooth-scroll-hero` merget i `7325119` og `feat/marquee-strips` merget i `9f47364`).
- **Fase 3, Trin 1 landet:** Isoleret `#modal-root`, generiske `data-module-slot`/`data-before-after`-hooks plus `featured` og 8 `showInTopStrip`-markeringer i `src/data/projects.json`, 17 skarpe komprimerede WebP-billeder (inkl. fuldskærms `damsgaard-hero.webp`, nye undersider, opdateret Skovbryn-reservation og usynligt maskeret privat Gmail i CMS-screenshots; nul ubrugte filer), globalt `cursor: pointer`, venstrestakket `NAVN` i `#kontakt`, indrammede sociale link-knapper, fuldhøjde justeret kontaktformular, tydelig mobil-hover og klikbar `Pause`/`Afspil`-knap på showcases.
- **Fase 3, Trin 2 landet:** 4 isolerede moduler i `src/modules/` (`smoothScroll.js`, `heroAurora.js`, `heroEntrance.js`, `scrollRevealText.js`) drevet af `lenis` + `gsap`, åben-til-kompakt `w-fit` desktop-topbar med `44px+` klikflader og `48px` centreret portræt, fuldskærms `min-h-[100svh]` sentence-case Hero med skulpturel Cobalt Blue lysbølge og same-text kinetic roll CTAs, blødere hjørne-variabler (`7px`/`11px`), Cobalt Blue `::selection`, scroll-belyst `#statement` og præcise anker-landinger.
- **Fase 3, Trin 3 landet:** Isoleret `marqueeStrips.js` i `src/modules/` med skulpturelle, hvile-dæmpede `16:10` WebP-kort langs bunden af `#top` inkl. smart deep-linking til matchende projektfaner, samt scroll-styret tech-ikon pill-bånd (`HTML`, `CSS`, `JavaScript`, `Tailwind CSS`, `Vite`, `Firebase`, `Cloudinary`, `GitHub`) efter `#arbejde` drevet af `gsap` `ScrollTrigger` (`scrub: 1`).
- Rigtig kontakt-e-mail (`Fdj@newlines.dk`) og rigtige live GitHub Pages-links til både Damsgaard Galloway og Skovbryn Gårdbutik.
- Produktionsbyg (`vite build`) passerer rent på ~220 ms uden konsol- eller netværksfejl på `390px`, `768px` og `1440px`.

### Mangler / Ufærdigt før lancering (Fase 3 & Fase 4)
1. **Fase 3 (`Trin 4` til `Trin 5`):** De sidste 2 trin i tjeklisten i Sektion 0 mangler stadig at blive implementeret og testet live i browseren (fastlåst venstre/scrollende højre + 4 proceskort med live kontakt + dansk FAQ i Trin 4, samt stakkede projektkort med kompakt top-switcher + Før/Efter-slider + valgfri lyd-toggle + forfinet 2-kolonne `#kontakt` i Trin 5).
2. **Formular-endpoint (Fase 4):** `CONTACT_CONFIG.formEndpoint` (og evt. `web3FormsKey`) i `src/core/site.js` står tom `''`.
3. **Sociale profil-URL'er (Fase 4):** `LinkedIn` (`linkedin.com/in/filip-damsgaard`) og `Instagram` (`instagram.com/filipdamsgaard`) i `src/core/site.js` er foreløbige placeholders, mens `GitHub` (`github.com/Filip1809`) er rigtig.
4. **Favicon & Open Graph metadata (Fase 4):** `index.html` mangler eget favicon, meta-beskrivelse og share-billede til deling på LinkedIn m.m.
5. **Live deploy på GitHub Pages (Fase 4):** Opsættes når Fase 3 er landet og godkendt.

---

## 7. Vigtigste regler fra ARCHITECTURE.md og RULES.md

### Design- og tone-regler
- **Ingen AI-klichéer:** Ingen SaaS-dashboards, falske terminal-labels (`// V1`, `SYSTEM AKTIV`), unødige stat-bokse, baggrundsgitre, tung glassmorphism eller billig neon-glow.
- **Fast farve- og typografisystem:** Hold fast i Soft Charcoal (`#141518` / `#1B1D22`), skarpt hvid tekst (`#F3F4F6`), lys sekundærtekst (`#B4BCCD`), Cobalt Blue accent (`#5A8DF2` / `#7AA7E0`) og `Plus Jakarta Sans` med kraftige agency-overskrifter.
- **Sprog:** Al brugervendt tekst skal være på naturligt, jordnært dansk uden konsulentsnak, klichéer eller tankestreger.
- **Ydeevne og tilgængelighed:** Prioritér letvægts-animationer frem for tunge 3D-motorer, kør glidende på både desktop og mobil, og respekter altid `prefers-reduced-motion: reduce`.

### Tekniske og samarbejdsregler
- **Streng isolering af moduler:** `src/core/` skal altid kunne køre lynhurtigt og stabilt helt alene. Alle Fase 3-animationer og eksperimenter bygges i `src/modules/` og kobles på i `src/main.js` via `data-module-slot` / `data-scroll-chapter` / `data-reveal`, så ethvert modul kan slås fra eller slettes uden at ødelægge kernen.
- **Plan før kode:** Præsentér altid en kort plan på 3 til 5 punkter på jævnt dansk og afvent godkendelse, før ny kode eller strukturændringer skrives.
- **npm-pakker:** Målrettede pakker (som `gsap` og `lenis`) er velkomne, når de giver reel værdi, men der skal altid spørges først med én sætning på jævnt dansk om, hvad pakken gør.
- **Levende handoff-dokument:** `PROJECT_HANDOFF.md` skal holdes opdateret efter hver låst plan, arkitekturbeslutning eller afsluttet ændring.
- **Git-disciplin:** Danske Conventional Commits (`feat:`, `style:`, `fix:`, `refactor:`, `chore:`), ét fokuseret commit pr. afsluttet delopgave, kun verificeret/byggende kode og separate branches til kreative Fase 3-moduler.
