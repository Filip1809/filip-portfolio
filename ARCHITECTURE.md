# Arkitektur: Filips portefølje

## Vision
En personlig dansk porteføljehjemmeside for Filip Damsgaard Johannesen i en rolig, dagslysbaseret **Editorial Nordic Light ("Architectural Paper & Ink")**-retning, skabt til små danske virksomheder. Siden prioriterer klarhed, ærligt håndværk, stærke kundecases og hurtig indlæsning frem for effekter.

*(Den tidligere mørke Soft Charcoal + Wow Lab-udgave er arkiveret på branchen `archive/dark-wow-lab`.)*

## Visuel retning (Editorial Nordic Light + Deep Ink)
- **Farvepalette ("Architectural Paper, Ink & Warm Clay"):**
  - Papirbund (ground): `#F7F6F2` (varm alabast)
  - Løftede flader: `#FFFFFF` og `#EFECE6`
  - Dybe blækbånd (`03 Eget panel` + overdimensioneret wordmark-footer): `#141517` / `#1C1E22`
  - Skarpe `1px`-linjer (hairlines): `#E2DFD7` (subtil), `#C9C4B8` (markant), `#2B2E34` (mørk)
  - Primær blæk (tekst & knapper): `#151618`
  - Sekundær / afdæmpet tekst: `#4E535D` / `#5F646D`
  - Signatur-accent: Warm Clay `#9A4D2E` (hover `#7D3D24`, på mørk bund `#E89B7A`)
- **Typografi:** `Plus Jakarta Sans` i sentence case + selektiv `Newsreader` italic-serif på 1-2 accentord i hovedoverskrifter.
- **Struktur:**
  - Åbne redaktionelle kolonner og skarpe `1px`-skillelinjer frem for mørke kort-i-kort-bokse.
  - Fuldbredde sticky header (ingen flydende pill, der kolliderer med kundeskærmbilleder).
  - Asymmetrisk, arbejdsfokuseret Hero med `Damsgaard Galloway` (Før/Efter-slider) placeret direkte over `#ydelser`.
  - Relative billedstier (`./media/...`) og `base: './'` i Vite-konfigurationen, så siden kører rent på både lokal preview og GitHub Pages.

## Eksplicitte forbud (Hard Bans)
Følgende effekter og mønstre er permanent fjernet og må ikke snige sig tilbage:
- Ingen mørke hero-gløder eller WebGL-røg (`ogl`).
- Ingen glødende eyebrow-prikker.
- Ingen kørende marquees (hverken øverste hero-billedbånd eller tech-stack-ticker).
- Ingen 3D-portrætvipning (`atropos`), koordinat-HUD (`56° N · DK`) eller sigtekorn.
- Ingen `COBE`-globus i `#kontakt`.
- Ingen `Ctrl+K`-kommandopalet eller flydende værktøjspill nederst til højre.
- Ingen UI-kliklyde.
- Ingen regnbuefarvede service-ikoner eller `rough-notation`-streger.
- Ingen `<number-flow>`-tællere.
- Ingen auto-skiftende case-study-timere.
- Ingen overgjort proces-legetøj: **kun** den live danske CMS split-screen demo (`03 Eget panel`) bevares som eneste interaktive proces-bevis.

## Bevarede interaktive beviser
1. **Damsgaard Galloway Før/Efter-slider** (`src/modules/caseShowcase.js`)
2. **PhotoSwipe-lightbox** i `"Læs processen"`-modaler (`src/modules/caseLightbox.js`)
3. **Lenis smooth desktop-scroll** (`src/modules/smoothScroll.js`)
4. **Live dansk CMS split-screen demo** (`03 Eget panel` i `src/modules/stickyProcess.js`)

## Teknisk stack
- **Build tool & dev-server:** Vite (`base: './'`)
- **Styling:** Tailwind CSS v4 + globale tema-variabler i `src/style.css`
- **Logik:** Vanilla JavaScript (ES-moduler, intet tungt JS-framework)
- **Aktive npm-pakker:** `lenis`, `gsap` og `photoswipe`
- **Data:** Adskilt i `src/data/projects.json`, `src/data/content.js` og `src/core/site.js`
- **Hosting & versionsstyring:** Git + GitHub (deploy til GitHub Pages via `npm run build`)

## Mappestruktur
- `index.html` - Indgangspunkt og font-indlæsning (`Plus Jakarta Sans`)
- `src/main.js` - Binder kerne og de 5 bevarede moduler sammen
- `src/style.css` - Tailwind-import, tema-variabler og rene komponentstyles
- `src/core/` - Sidens klippefaste skelet:
  - `app.js` - Tilstand, showcase-styring, scroll-lås, kopiér-e-mail og kontaktformular
  - `chapters.js` - Alle sidens sektioner og fuldbredde case-previews
  - `header.js` - Desktop-header og mobilmenu-overlay
  - `modal.js` - Proces-modal (`Læs processen`)
  - `site.js` - Central profil-, kontakt- og formular-konfiguration (`CONTACT_CONFIG`)
  - `utils.js` - HTML-escaping og hjælpefunktioner
- `src/modules/` - De 5 bevarede, isolerede moduler:
  - `smoothScroll.js` - Lenis smooth desktop-scroll
  - `heroEntrance.js` - Diskret indgangsanimation på Hero
  - `stickyProcess.js` - Arbejdsgang-interaktion og live dansk CMS split-screen demo
  - `caseShowcase.js` - Før/Efter-slider og projekt-/Om mig-faner
  - `caseLightbox.js` - PhotoSwipe-lightbox inde i `"Læs processen"`-modaler
- `src/data/projects.json` - Strukturerede data, fortælletrin og proces-gennemgange
- `public/media/` - Optimerede WebP-billeder (refererede relativt som `./media/...`)

## Reglen om isolering
- `src/core/` skal altid fungere stabilt, hurtigt og fuldt læsbart uden moduler.
- Moduler i `src/modules/` skal kunne slås fra i `src/main.js`, uden at kernen går i stykker.

## Hovedcases (`src/data/projects.json`)
1. **Damsgaard Galloway** (Hovedcase / Kundeløsning) - Komplet redesign af hjemmeside til dansk kvægavlsbrug med specialbygget dansk CMS i Firebase og billedhåndtering i Cloudinary. Vises med interaktiv Før/Efter-slider direkte over `#ydelser`.
2. **Skovbryn Gårdbutik** (Case / Demo) - Realistisk portefølje-demo af en dansk gårdbutik med stalddørssalg, sæsonvarer og indbygget lokalt ejer-panel.

## Retnings-roadmap (`feat/editorial-light`)
- **Pass 1 (Dokumentation + oprydning):** Opdatér `ARCHITECTURE.md` og `RULES.md`, afinstallér 5 udgåede pakker (`ogl`, `atropos`, `cobe`, `number-flow`, `rough-notation`), slet `experiments.js` + 9 udgåede moduler, ryd dead CSS og referencer op.
- **Pass 2 (Lys palette + layout):** Skift til Editorial Nordic Light-farver, fuldbredde sticky header og asymmetrisk Hero med `Damsgaard Galloway` direkte over `#ydelser`.
- **Pass 3 (Redaktionel finpudsning):** De-boxing med åbne kolonner, `1px`-linjer, sentence-case typografi og afsluttende kvalitetstjek på mobil/tablet/desktop.
