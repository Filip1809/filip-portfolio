# Arkitektur: Filips portefølje

## Vision
En personlig dansk porteføljehjemmeside for Filip Damsgaard Johannesen, bygget som et selvsikkert, mørkt digitalt studie med redaktionel scroll-fortælling. Selve porteføljen står som et flagskibsprojekt i sig selv med skarpt håndværk, stærke overskrifter, jordnær dansk tone, god luft og levende scroll-animationer.

## Visuel retning
- **Farver:** Soft Charcoal (`#141518` base, `#1B1D22` løftede flader, `#090B10` fuldskærms-mobiloverlay), skarpt hvid tekst (`#F3F4F6`), lys grå sekundærtekst (`#B4BCCD`), afdæmpet metadata (`#788091`) og cobalt blue (`#5A8DF2` / `#7AA7E0`) som bevidst accent.
- **Typografi:** `Plus Jakarta Sans` overalt med kraftige, tæt satte agency-overskrifter og ren, rolig brødtekst.
- **Struktur:** Kontinuerlig 7-sektions opbygning med fast topnavigation på desktop, fuldskærms-overlay som mobilmenu (`#090B10`) og proces-modaler på begge cases:
  1. **Åbning:** Selvsikker typografi, CTA til projekterne, afdæmpet 1px-faktapanel (`FOKUS`, `PRIS`, `DRIFT`, `STATUS`) på højre side og direkte genveje til hovedcasene.
  2. **Hovedcase (Damsgaard Galloway):** Stort `16:10` fuldbredde-preview med 60 fps WebP-skærmserier og hover-pause, 3 klikbare fortælletrin (`01 Udgangspunktet`, `02 Redesignet`, `03 Det danske CMS`) direkte under billedet, hverdagseffekt-stribe, live-link og `Læs processen`-modal. Klargjort til Før/Efter-modul i Fase 3.
  3. **Case 2 (Skovbryn Gårdbutik):** Stort `16:10` fuldbredde-preview med skifteknapper (`01 Gårdbutik`, `02 Admin-panel`), hverdagseffekt-stribe, 2-kolonne-oversigt, live-demo-link og `Læs processen`-modal.
  4. **Ydelser:** Tre konkrete ydelseskort (`Ny hjemmeside fra bunden`, `Skræddersyet dansk admin-panel`, `Praktiske webværktøjer`) efterfulgt af fuldbredde-blokken `PRIS OG RAMMER`.
  5. **Arbejdsgang:** Fire konkrete arbejdstrin (`Sådan arbejder jeg`) samt fuldbredde-blokken `Det laver jeg ikke`.
  6. **Om mig:** 2-kolonne-sektion med fast `4:5` portrætbillede til venstre og personlig baggrund + fakta-liste til højre.
  7. **Kontakt:** Klikbar e-mail (`mailto:`) med `Kopiér`-knap øverst, nedtonede sociale links under og en 3-felters kontaktformular klargjort til Formspree eller Web3Forms.

## Teknisk stack
- **Build tool & dev-server:** Vite (styret via terminal/CLI)
- **Styling:** Tailwind CSS v4 + globale tema-variabler i `src/style.css`
- **Logik:** Vanilla JavaScript (ES-moduler, intet tungt JS-framework)
- **Bevægelse (Fase 3):** Målrettede npm-pakker som `gsap` (ScrollTrigger) og `lenis` til glidende scroll-fortælling
- **Data:** Adskilt i `src/data/projects.json` og `src/core/site.js` frem for hardkodet indhold
- **Hosting & versionsstyring:** Git + GitHub (deploy til GitHub Pages via `npm run build`)

## Mappestruktur
- `index.html` - Indgangspunkt og font-indlæsning (`Plus Jakarta Sans`)
- `src/main.js` - Binder kerne og aktive moduler sammen
- `src/style.css` - Tailwind-import, Soft Charcoal tema-variabler, showcase-overgange og knap-/kortstates
- `src/core/` - Sidens klippefaste skelet:
  - `app.js` - Tilstand, 60 fps showcase-styring, hover-pause, scroll-lås, kopiér-e-mail og kontaktformular
  - `chapters.js` - Alle 7 sektioner og fuldbredde case-previews
  - `header.js` - Desktop-topbar og fuldskærms-mobilmenu i `#090B10`
  - `modal.js` - Mørk proces-modal (`Læs processen`)
  - `site.js` - Central profil-, kontakt- og formular-konfiguration (`CONTACT_CONFIG`)
  - `utils.js` - HTML-escaping og hjælpefunktioner
- `src/modules/` - Isolerede moduler til Fase 3 (scroll-fortælling med GSAP/Lenis, Før/Efter-modul til Damsgaard Galloway m.m.)
- `src/data/projects.json` - Strukturerede data, fortælletrin, proces-gennemgange og medie-serier til projekterne
- `public/media/` - Optimerede WebP-billeder (live `1440×900` screenshots og `4:5` portræt)

## Reglen om isolering (vigtigst for stabilitet)
- `src/core/` skal altid stå skarpt, hurtigt og fuldt læsbart helt alene uden moduler.
- Hver avanceret animation eller interaktiv funktion bygges som sit eget selvstændige modul i `src/modules/` og kobles på via `data-module-slot`, `data-scroll-chapter` og `data-reveal`-markører i DOM'en.
- Et modul i `src/modules/` skal kunne slås fra i `src/main.js` eller slettes helt, uden at kernen går i stykker.

## Ansvarsfordeling i kodebasen
- **Beslutningslag (Filip + Gemini):** Styrer sektionsrækkefølge, UX-adfærd, hvilke projekter/skærme der fremhæves, og datastrukturen i `src/data/projects.json`.
- **Udførelseslag (Antigravity):** Sikrer at `src/core/` altid kører stabilt alene, bygger Fase 3-eksperimenter som isolerede moduler i `src/modules/` (koblet på i `src/main.js`), og bruger `src/data/projects.json` som samlet datakilde, så nye projekter og demos kan tilføjes uden at ændre modul-kode.
- **Branch-model:** Hvert trin i Fase 3 udvikles på sin egen branch ud fra `fase-3-motion` og merges først tilbage, når Filip har godkendt det live i browseren.

## Hovedcases (indhold i `projects.json`)
1. **Damsgaard Galloway** (Hovedcase / Kundeløsning) - Komplet redesign af hjemmeside til dansk kvægavlsbrug med specialbygget dansk CMS i Firebase og billedhåndtering i Cloudinary. Indeholder `beforeImage` og `afterImage` klar til Før/Efter-sammenligning i Fase 3.
2. **Skovbryn Gårdbutik** (Case / Demo) - Realistisk portefølje-demo af en dansk gårdbutik med stalddørssalg, sæsonvarer og indbygget lokalt ejer-panel.
*(Strukturen i `projects.json` er bygget, så nye kundecases og værktøjer let kan tilføjes senere.)*

## Byggerækkefølge
- **Fase 1 (Opsætning):** Vite + Tailwind + `.gitignore` + Git-repo og første rene commit. *(Færdig)*
- **Fase 2 (Skelet, indhold & UX):** 7-sektions redaktionel opbygning i Soft Charcoal + bold agency-typografi, `projects.json`, 60 fps live WebP-showcases med hover-pause, proces-modaler, fuldskærms-mobilmenu, kontaktformular og kodeoprydning. *(Færdig)*
- **Fase 3 (Scroll-fortælling & signatur-moduler):** Installer `lenis` + `gsap` (ScrollTrigger) og byg scroll-animationer samt et interaktivt Før/Efter-modul til Damsgaard Galloway i `src/modules/` på egne Git-branches.
