# PROJECT_HANDOFF: Filips portefølje

> **Vigtig forudsætning (læs først):** Siden er **ikke færdig**. Selvom strukturen, teksterne og billederne står pænt lige nu, er det nuværende projekt kun et **statisk grundfundament (Fase 2)**. Det er i den nuværende **Fase 3** (`Trin 1` til `Trin 5`), at siden for alvor gøres **levende** med scroll-drevet rytme, udvalgte npm-pakker og interaktive signatur-moduler bygget med skarpe WebP-screenshots og ren kode.
>
> **Kodegrundlag:** Beskrivelsen herunder er 100 % faktuel og afspejler det, der findes i kodebasen lige nu på branch `fase-3-motion` (commit `2accfea`, identisk med `main`), efterfulgt af den låste plan for Fase 3.

---

## 0. Projektets 4 faser, trin-tjekliste og roller

Faser er de 4 store stadier i hele projektet. Trin (`Trin 1` til `Trin 5`) er de små, overskuelige opgaver inde i Fase 3, så vi bygger og tester én ting ad gangen.

Forklaring på markører: `[x]` = afsluttet, `[>]` = her er vi nu, `[ ]` = kommende.

### Status-tjekliste
- `[x] Fase 1: Teknisk opsætning` (afsluttet). Vite, Tailwind CSS v4, mappestruktur, `.gitignore` og Git-grundlag.
- `[x] Fase 2: Statisk hjemmeside` (afsluttet som base). Hele grundsiden i `src/core/` med Soft Charcoal-farver, danske tekster, 16 rigtige WebP-screenshots, portræt, proces-popup, mobilmenu og kontaktformular, uden animationer endnu.
- `[>] Fase 3: Levende oplevelse og bevægelse` (her er vi nu, branch `fase-3-motion`). Opdelt i 5 små trin med egen branch pr. trin:
  - `[>] Trin 1: Forberedelse og fremtidssikring` (`refactor/modal-root`). Adskiller `Læs processen`-popup i `#modal-root` så den aldrig forstyrrer animationer, strammer desktop-topbaren (centrerede links + hvid `KONTAKT`-knap), fjerner de to genvejslinks i åbningssektionen og gør `src/data/projects.json` klar med generelle felter (`featured`, `showInTopStrip`, valgfri `beforeImage`/`afterImage`), så nye projekter senere nemt kan lægges ind.
  - `[ ] Trin 2: Glidende desktop-scroll og diskret blå glød` (`feat/smooth-scroll` og `feat/hero-aurora`). Spørg før installation af `lenis` og `gsap`. Tilføjer blød scroll kun på computere med mus/trackpad (normal scroll beholdes på mobil) og en rolig, svag Cobalt Blue glød lavt i højre hjørne bag `#top`.
  - `[ ] Trin 3: Begge glidende bånd` (`feat/marquee-strips`). Bygger billedbåndet øverst med 6 til 8 udvalgte screenshots fra `projects.json` (klik hopper direkte til projektet) samt det rolige bånd med værktøjer og fokusområder mellem projekter og arbejdsgang (ingen synlig pause-knap).
  - `[ ] Trin 4: Fastlåst venstre side og 4 proceskort` (`feat/sticky-process`). Erstatter de gamle statiske blokke for Ydelser, Pris og "Det laver jeg ikke" med én sektion over projekterne (fastlåst venstre side og 4 scrollende spørgsmål/svar-kort til højre). Opgraderer derefter `#tilgang` til 4 kort (`01` til `04`) med små visuelle previews og en rigtig klikbar kontakt i kort `03`.
  - `[ ] Trin 5: Stakkede projektkort og Før/Efter-slider` (`feat/case-banners-before-after`). Samler hvert projekt i én fælles skabelon, hvor trin `01` automatisk bliver en trækbar Før/Efter-slider, hvis projektet har både `beforeImage` og `afterImage` (inkl. én rolig sideværts bevægelse første gang det ses). Giver kortene en blid stakkeeffekt på desktop-skærme, der er både brede nok (fra 1024px) og høje nok (fra 760px).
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
- **Runtime-afhængigheder lige nu:** `0` eksterne runtime-pakker installeret endnu (kun de 3 dev-pakker i `package.json`; Fase 3-pakker installeres først efter godkendelse).
- **Eksterne services i brug / forberedt:**
  - **Google Fonts:** Indlæser `Plus Jakarta Sans` (vægte 400 til 800) direkte fra `index.html`.
  - **Kontaktformular:** Klargjort i `src/core/site.js` og `src/core/app.js` til enten **Formspree** eller **Web3Forms** via `fetch` POST (endpoint er endnu tomt og skal indsættes før lancering).
  - **Hosting:** Klargjort til statisk build (`npm run build` → `dist/`) på GitHub Pages, men endnu ikke deployed.

### Vigtigste mapper og filer
- `index.html`: Indgangspunkt (`lang="da"`), Google Fonts-import og `#app`-container.
- `vite.config.js`: Vite-konfiguration med Tailwind v4-plugin og relativ `base: './'`.
- `package.json`: Scripts (`dev`, `build`, `preview`) og dev-afhængigheder.
- `ARCHITECTURE.md` & `RULES.md`: Projektets arkitektur-, design- og arbejdsregler.
- `PROJECT_HANDOFF.md`: Levende handoff-dokument, som holdes løbende opdateret ved hver plan, beslutning og afsluttet ændring.
- `src/main.js`: Samler `src/style.css` og starter kernen (`initCore`). Her kobles kommende Fase 3-moduler på, så de kan slås fra enkeltvis.
- `src/style.css`: Globalt farvesystem (CSS-variabler), agency-typografi, knapper, 60 fps showcase-animationer, kort-tilstande og formularfelter.
- `src/core/`: Sidens selvbærende kerne:
  - `app.js`: Tilstandsstyring, 60 fps showcase-timer + hover-pause, scroll-lås, `Kopiér`-e-mail, formularvalidering/afsendelse og klik-/tastaturhåndtering.
  - `header.js`: Fast desktop-topbar og fuldskærms-mobilmenu (`#090B10`).
  - `chapters.js`: Alle 7 nuværende grundsektioner, fuldbredde case-previews, prisblok, arbejdsgang, Om mig og kontaktformular.
  - `modal.js`: Mørk proces-modal (`Læs processen`) for begge projekter.
  - `site.js`: Central konfiguration af kontakt-e-mail (`Fdj@newlines.dk`), formular-endpoint, profilfakta og sociale links.
  - `utils.js`: HTML-escaping (`escapeHtml`).
- `src/data/projects.json`: Alt projektindhold, hverdagstal, proces-gennemgange, `beforeImage`/`afterImage` og billedserier for de to cases.
- `src/modules/`: Tom mappe (indeholder kun `.gitkeep`), reserveret til isolerede Fase 3-moduler.
- `public/media/`: 17 komprimerede WebP-billeder (samlet ca. 1,4 MB): 16 live `1440×900` projekt-screenshots og 1 `4:5` portrætbillede (`filip-portraet.webp`).

---

## 2. Sider, Sektioner & Indhold (nuværende Fase 2-grundudgave)

Siden er en **single-page portefølje** uden separate undersider/routes. Navigationen bruger anker-links med glidende scroll til sektionerne, suppleret af en modal til dybdegående projektproces og et fuldskærms-overlay til mobilnavigation.

### Fast topnavigation (`header.js`)
- **Venstre:** Ordmærke `FILIP DAMSGAARD` (scroller til `#top`).
- **Højre (desktop `md:` og op):** `Arbejde`, `Ydelser`, `Arbejdsgang`, `Om mig` og indrammet `KONTAKT`-knap.
- **Mobil (`< md`):** `MENU`-knap, som åbner et fuldskærms-overlay i `#090B10` med nummererede all-caps punkter (`01 ARBEJDE`, `02 YDELSER`, `03 ARBEJDSGANG`, `04 OM MIG`, `05 KONTAKT`) samt sociale links i bunden.

### Sektionerne i rækkefølge (`chapters.js`)

*(Bemærk: Alle sektioner herunder er statiske Fase 2-grundudgaver. De er IKKE endeligt færdige endnu, men udgør fundamentet, som vi itererer videre på og gør levende i Fase 3.)*

| # | Sektion & ID | Hovedoverskrift | CTA'er / nøgleindhold | Nuværende stade |
|---|---|---|---|---|
| 1 | **Hero / Åbning** (`#top`) | `ÆRLIGE HJEMMESIDER, DER VIRKER I HVERDAGEN.` | Primær CTA: `Se udvalgt arbejde ↓`. Højre side (desktop): 1px-faktapanel (`FOKUS`, `PRIS`, `DRIFT`, `STATUS: Åben for nye projekter`). Bund: direkte genvejslinks til `01 Damsgaard Galloway` og `02 Skovbryn Gårdbutik`. | **Statisk grundudgave** (klar til ambient lys/liv og Fase 3-iteration) |
| 2 | **Hovedcase 01** (`#damsgaard-galloway`) | `DAMSGAARD GALLOWAY` | Hverdagseffekt-stribe (`Under 1 minut`, `23 dyr & 44 skuer`, `0 kr. i tema-gebyr`). Fuldbredde `16:10` showcase med 3 klikbare trin under billedet (`01 Udgangspunktet`, `02 Redesignet`, `03 Det danske CMS`). Bund: Rolle, Teknologi (`HTML, CSS, JavaScript, Firebase, Cloudinary`), CTA'er: `Besøg side ↗` og `Læs processen`. | **Statisk grundudgave** (rigtige screenshots + live link; mangler Fase 3 scroll-banner og Før/Efter-modul) |
| 3 | **Case 02** (`#skovbryn-gaardbutik`) | `SKOVBRYN GÅRDBUTIK` | Hverdagseffekt-stribe (`3 faner i ejer-panel`, `1 klik til udsolgt`, `Test uden login`). Fuldbredde `16:10` showcase med 2 skifteknapper (`01 Gårdbutik`, `02 Admin-panel`). Under billedet: 2-kolonne-række med beskrivelse, Rolle, Teknologi (`HTML, CSS, JavaScript, LocalStorage, Admin-panel`), `Prøv live-demo ↗`, `Læs processen` samt boks `Det viser demoen`. | **Statisk grundudgave** (rigtige screenshots + live demo-link; klar til Fase 3-løft) |
| 4 | **Ydelser** (`#ydelser`) | `TRE KONKRETE TING, JEG BYGGER.` | 3 lige høje kort (`01 Ny hjemmeside fra bunden`, `02 Skræddersyet dansk admin-panel`, `03 Praktiske webværktøjer`) efterfulgt af fuldbredde-blokken `PRIS OG RAMMER` (`Fast pris uden bureau-tillæg`) med linket `Få et uforpligtende bud →`. | **Statisk grundudgave** (oplagt kandidat til Sticky-Left / Scrolling-Right iteration i Fase 3) |
| 5 | **Arbejdsgang** (`#tilgang`) | `MINDRE STØJ. MERE TYDELIGHED. LØSNINGER, DER FAKTISK VIRKER I PRAKSIS.` | 4 arbejdstrin (`01 Ærlig snak om hverdagen`, `02 Hurtig, klikbar prototype`, `03 Bygget med enkelt panel`, `04 I drift uden låsning`) efterfulgt af fuldbredde-boksen `DET LAVER JEG IKKE` (ingen tunge WordPress-temaer, intet konsulentsnak, ingen unødvendige abonnementer). | **Statisk grundudgave** (oplagt til opgradering til 4-trins proceskort med mini-previews i Fase 3) |
| 6 | **Om mig** (`#om-mig`) | `RØDDER I DEN VIRKELIGE VERDEN FREM FOR BUREAUVERDENEN.` | Venstre: rigtigt `4:5` studieportræt (`filip-portraet.webp`). Højre: personlig tekst om baggrund i detailhandel, familielandbrug og selvlært teknik + metadata-liste (`Base`, `Baggrund`, `Værktøjskasse`). | **Statisk grundudgave** (rigtigt portræt + tekst; klar til Fase 3-finpudsning) |
| 7 | **Kontakt & Footer** (`#kontakt`) | `SKAL VI BYGGE NOGET, DER HOLDER?` | Venstre: klikbar e-mail (`Fdj@newlines.dk`) med `Kopiér`-knap, navn og nedtonede sociale links (`GitHub ↗`, `LinkedIn ↗`, `Instagram ↗`). Højre: 3-felters formular (`Navn`, `E-mail eller telefon`, `Kort om opgaven`, `Send besked →`). Footer: copyright + `Til toppen ↑`. | **Statisk grundudgave / delvist placeholder** (rigtig e-mail og GitHub; LinkedIn/Instagram-URL'er og formular-endpoint mangler) |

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
- **Display-overskrifter (`.display-agency`):** All-caps, `font-weight: 800`, `letter-spacing: -0.025em`, `word-spacing: 0.08em`, `line-height: 1.08`. Hero skalerer flydende med `clamp(2rem, 4.9vw, 4.15rem)`.
- **Underoverskrifter (`.heading-agency`):** `font-weight: 800`, `letter-spacing: -0.025em`, `line-height: 1.06`.
- **Knapper:** Skarpe hjørner (`border-radius: 0`), all-caps bold tekst (`0.04em` tracking). Primær knap er solid hvid (`#F3F4F6`) med mørk tekst, som skifter til Cobalt Blue (`#5A8DF2`) ved hover. Sekundær knap har 1px ramme (`#373D4A`) og får blå kant + let blå tonet baggrund ved hover.

### Layout-stil & responsivitet
- **Container:** Centreret `max-w-6xl` (`1152px`, ca. `1088px` indre indholdsbredde på desktop) med konsistente sektionsafstande (`py-16 sm:py-24 lg:py-28`).
- **Fuldbredde case-previews:** Begge projekter har et fuldbredde `16:10`-preview øverst i casen, efterfulgt af kant-til-kant justerede kolonner (3 klikbare trin under Damsgaard, 2 kolonner under Skovbryn).
- **Breakpoints:** 3-kolonne-sektioner (`Ydelser`, `Det laver jeg ikke`, Damsgaard-trin) skifter først til 3 kolonner ved `lg:` (`1024px+`), så både mobil (`390px`) og tablet (`768px`) bevarer god plads og nul horisontalt overflow.

---

## 4. Interaktioner & Funktioner (hvad der virker nu)

Alt nedenstående er implementeret og testet på desktop (`1440px`), tablet (`768px`) og mobil (`390px`):

- **60 fps WebP-showcases med hover-pause:**
  - Hver projektvisning afspiller en skærmserie i `1440×900` WebP med glidende crossfade (`750ms`) og diskret skala-settle (`scale(1.028) → 1`) hvert 4. sekund.
  - Under billedet (så intet dækkes) sidder skærmnavn, tæller (`01 / 04`) og klikbare Cobalt Blue fremdriftslinjer.
  - Ved hover pauses skiftet og fremdriftslinjen øjeblikkeligt med en diskret `På pause`-indikator i caption-linjen.
  - Respekterer `prefers-reduced-motion: reduce`.
- **Klikbare trin og visningsskifter:**
  - **Damsgaard Galloway:** De 3 kort under billedet (`01 Udgangspunktet`, `02 Redesignet`, `03 Det danske CMS`) fungerer som aktiv vælger med tydelig hover, blå topkant/ramme og `Vis trin →` / `Aktiv visning`.
  - **Skovbryn Gårdbutik:** Skifteknapper under billedet (`01 Gårdbutik`, `02 Admin-panel`) skifter mellem forsidens 3 skærme og ejer-panelets 3 faner.
- **Proces-modal (`Læs processen`):** Låser baggrundsscroll (`position: fixed`), lukker ved klik udenfor, `Luk` eller `ESC` med bevaret scroll-position.
- **Fuldskærms-mobilmenu (`< md`):** Låser baggrundsscroll, lukker ved valg af punkt, `Luk` eller `ESC` og scroller glidende til sektionen.
- **E-mail-kopiering:** `Kopiér`-knappen ved `Fdj@newlines.dk` kopierer adressen og skifter til `Kopieret` i 2 sekunder.
- **Kontaktformular:** Validerer alle 3 felter på dansk, viser tydelig fejl-/bekræftelsesbesked og er klar til `fetch` POST mod Formspree eller Web3Forms.

---

## 5. Låst Fase 3-plan (UX, sektioner og mobilregler)

### Grundprincip
Erstat og saml sektioner i stedet for at stable nyt oven på gammelt. Alt projektindhold styres fra `src/data/projects.json`, og alle hooks/slots skal være generiske (fx `data-before-after`, aldrig hardcodet til et bestemt projektnavn), så fremtidige projekter og demos nemt kan sættes ind. Ingen AI-genererede videoklip (vi holder os til skarpe WebP-screenshots og ægte kode-interaktioner).

### Låst rækkefølge (7 sektioner)
1. **Åbning (`#top`) + øverste billedbånd:** Cirka `80vh` på desktop, så et vandret glidende bånd med 6 til 8 udvalgte screenshots (`showInTopStrip: true`) kigger frem i bunden. De to genvejslinks i `#top` fjernes (klik på et billede i båndet scroller direkte til projektet). Svag, langsom Cobalt Blue (`#5A8DF2`) og dyb marineblå glød lavt i højre hjørne (ren CSS, lav styrke, diskret korn-struktur mod farvestriber, nul glød bag hvid tekst).
2. **Fastlåst venstre / scrollende højre (`#ydelser`):** Flyttes op over projekterne. Erstatter de 3 statiske ydelseskort, `PRIS OG RAMMER`-blokken og `DET LAVER JEG IKKE`-boksen. Fastlåst venstre side (desktop >= 1024px) med overskrift, kort intro, inline `Fast pris uden bureau-tillæg` og knappen `Få et uforpligtende bud ->`. Højre side har 4 scrollende spørgsmål/svar-kort: (1) ny hjemmeside fra bunden, (2) skræddersyet dansk admin-panel, (3) praktiske webværktøjer, (4) `DET LAVER JEG IKKE` (ingen tunge temaer, ingen låsning/abonnementer, fuldt ejerskab). Al dansk korttekst lægges i rene data-lister, så den nemt kan justeres senere.
3. **Udvalgte projekter (`#arbejde`):** Viser alle projekter med `featured: true` fra `projects.json` i én fælles kortskabelon, tilpasset i højden til en almindelig bærbar. Billede og trin samles i ét felt: har projektet både `beforeImage` og `afterImage`, bliver trin `01` automatisk en trækbar Før/Efter-slider (diskrete `FØR`/`EFTER`-mærker og én rolig sideværts bevægelse første gang det ses). På desktop >= 1024px bredde og >= 760px højde stakkes kortene blidt ved scroll (skalerer let ned til ca. 0.96 og dæmpes til ca. 0.55). På lavere skærme scrolles normalt, så knapper aldrig klippes af.
4. **Ærligt bånd med værktøjer og fokus:** Tyndt bånd fra kant til kant mellem `#arbejde` og `#tilgang` med blød `#141518` fade i siderne, dæmpet `#788091` tekst, tynde 1px-kanter top/bund, pause ved mouseover og INGEN synlig pause/play-knap (`HTML`, `CSS`, `JavaScript`, `Tailwind CSS`, `Vite`, `Firebase`, `Cloudinary`, `Danske admin-paneler`, `Mobil først`, `Fast pris`, `Ingen låsning`).
5. **4-trins proceskort (`#tilgang`):** De 4 trin (`01` til `04`) opgraderes til 4 kort (1 kolonne mobil, 2x2 tablet, 4 kolonner desktop) med lette HTML/SVG mini-previews i Soft Charcoal og Cobalt Blue øverst. Kort `03` (`Bygget med enkelt panel`) får en rigtig klikbar dansk status-kontakt (`Stalddørssalg: Åben`), der skifter live til `Udsolgt` og kort viser `Opdateret på 0,4 sek.`.
6. **Om mig (`#om-mig`):** Beholdes som nu med `4:5` portræt, jordnær tekst og metadata (samt evt. plads til et kort citat fra ejeren af Damsgaard Galloway senere).
7. **Kontakt og footer (`#kontakt`):** Beholdes som nu med e-mail, `Kopiér`-knap og 3-felters formular (valgfri meget svag blå glød langs bundkanten som spejling af `#top`).

### Mobilregler (390px)
- Behold naturlig touch-scroll (`lenis` kun på enheder med mus/trackpad, `pointer: fine`).
- Slå fastlåste kolonner og stakkede projektkort fra under 1024px.
- Flyt `#ydelser`-knappen ned under det 4. kort på mobil.
- Brug `touch-action: pan-y` og mindst `44x44px` gribeflade på Før/Efter-håndtaget.
- Gør billeder i det øverste bånd ca. `250px` brede med ca. `24px` side-fade.
- Hold status-kontakten i proceskort `03` mindst `44px` høj.

---

## 6. Status: Fundament vs. Ufærdigt

**Aktivt trin lige nu:** `Fase 3, Trin 1 (refactor/modal-root)`

### Det statiske fundament der ligger klar nu
- Komplet teknisk opsætning med Vite, Tailwind CSS v4, `.gitignore` (inkl. lokal `media-raw/`) og ren Git-historik på `main` + `fase-3-motion`.
- Grundstrukturen for de 7 sektioner, proces-modaler, mobil-overlay, fuldbredde WebP-showcases og responsivt layout på 390px, 768px og 1440px.
- Alle 17 billeder i `public/media/` er rigtige, komprimerede WebP-assets (nul ubrugte filer, og privat Gmail-adresse er maskeret væk i CMS-screenshots).
- Rigtig kontakt-e-mail (`Fdj@newlines.dk`) og rigtige live GitHub Pages-links til både Damsgaard Galloway og Skovbryn Gårdbutik.
- Produktionsbyg (`vite build`) passerer på ~90 ms uden konsol- eller netværksfejl.

### Mangler / Ufærdigt før lancering (Fase 3 & Fase 4)
1. **Fase 3 (`Trin 1` til `Trin 5`):** Alle 5 trin i tjeklisten i Sektion 0 mangler stadig at blive implementeret og testet live i browseren (`src/modules/` er endnu tom).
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
