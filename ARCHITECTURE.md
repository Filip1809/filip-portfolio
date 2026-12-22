# Arkitektur: Filips portefølje

## Vision
En personlig dansk porteføljehjemmeside for Filip Damsgaard Johannesen, bygget som et selvsikkert, mørkt digitalt studie med redaktionel scroll-fortælling. Selve porteføljen skal stå som et flagskibsprojekt i sig selv med skarpt håndværk, stærke overskrifter, god luft og levende scroll-animationer.

## Visuel retning
- **Farver:** Soft Charcoal (`#141518` base, `#1B1D22` løftede flader), skarpt hvid tekst (`#F3F4F6`), rolig grå sekundærtekst (`#A4ABB8`) og cobalt blue (`#5A8DF2` / `#7AA7E0`) som bevidst accent.
- **Typografi:** `Plus Jakarta Sans` overalt med kraftige, tæt satte agency-overskrifter og ren, rolig brødtekst.
- **Struktur:** Kontinuerlig 5-kapitlers scroll-fortælling frem for en klassisk dashboard-sidemenu:
  1. **Åbning:** Minimal topnavigation og fuld skærmhøjde med selvsikker typografi og direkte indgang til projekterne.
  2. **Tilgang:** Kort, præcis fortælling om håndværk, fart og enkle løsninger uden tunge skabeloner.
  3. **Hovedcase (Damsgaard Galloway):** Asymmetrisk scroll-kapitel med fortælletrin ved siden af en fastgjort visningsramme, forberedt til et interaktivt Før/Efter-modul i Fase 3.
  4. **Case 2 (Skovbryn Gårdbutik):** Kontrasterende asymmetrisk præsentation af gårdbutik-demoen og det lokale admin-panel.
  5. **Kontakt:** Enkel, stærk afslutning med direkte kontaktoplysninger.

## Teknisk stack
- **Build tool & dev-server:** Vite (styret via terminal/CLI)
- **Styling:** Tailwind CSS v4 + globale tema-variabler i `src/style.css`
- **Logik:** Vanilla JavaScript (ES-moduler, intet tungt JS-framework)
- **Bevægelse (Fase 3):** Målrettede npm-pakker som `gsap` (ScrollTrigger) og `lenis` til glidende scroll-fortælling
- **Data:** Adskilt i `src/data/projects.json` frem for hardkodet indhold
- **Hosting & versionsstyring:** Git + GitHub (deploy til GitHub Pages via `npm run build`)

## Mappestruktur
- `index.html` - Indgangspunkt og font-indlæsning (`Plus Jakarta Sans`)
- `src/main.js` - Binder kerne og aktive moduler sammen
- `src/style.css` - Tailwind-import, Soft Charcoal tema-variabler og typografiklasser
- `src/core/` - Sidens klippefaste skelet (topnavigation, 5-kapitlers struktur, projektvisning og mobilvisning)
- `src/modules/` - Isolerede moduler til Fase 3 (scroll-fortælling med GSAP/Lenis, Før/Efter-modul til Damsgaard Galloway m.m.)
- `src/data/projects.json` - Strukturerede data og fortælletrin til projekterne
- `public/` - Statiske filer (rigtige skærmbilleder, før/efter-billeder og ikoner)

## Reglen om isolering (vigtigst for stabilitet)
- `src/core/` skal altid stå skarpt, hurtigt og fuldt læsbart helt alene uden moduler.
- Hver avanceret animation eller interaktiv funktion bygges som sit eget selvstændige modul i `src/modules/` og kobles på via `data-module-slot`-markører i DOM'en.
- Et modul i `src/modules/` skal kunne slås fra i `src/main.js` eller slettes helt, uden at kernen går i stykker.

## Hovedcases (indhold i `projects.json`)
1. **Damsgaard Galloway** (Hovedcase / Kundeløsning) - Komplet redesign af hjemmeside til dansk kvægavlsbrug med specialbygget dansk CMS i Firebase og billedhåndtering i Cloudinary. Forberedt til Før/Efter-sammenligning i Fase 3.
2. **Skovbryn Gårdbutik** (Case / Demo) - Realistisk portefølje-demo af en dansk gårdbutik med stalddørssalg, sæsonvarer og indbygget lokalt admin-panel.
*(Strukturen i `projects.json` er bygget, så nye kundecases og værktøjer let kan tilføjes senere.)*

## Byggerækkefølge
- **Fase 1 (Opsætning):** Vite + Tailwind + `.gitignore` + Git-repo og første rene commit. *(Færdig)*
- **Fase 2 (Skelet):** Byg den nye 5-kapitlers redaktionelle struktur i Soft Charcoal + bold agency-typografi, kobl `projects.json` på, tjek desktop og mobil og gør klar til deploy.
- **Fase 3 (Scroll-fortælling & signatur-moduler):** Installer `lenis` + `gsap` (ScrollTrigger) og byg scroll-animationer samt et interaktivt Før/Efter-modul til Damsgaard Galloway i `src/modules/` på egne Git-branches.
