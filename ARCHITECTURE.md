# Arkitektur: Filips portefølje ("Det levende værksted")

## Vision
En dansk, personlig porteføljehjemmeside for Filip Damsgaard Johannesen, der fungerer som et digitalt værksted med en stram app-følelse frem for en klassisk scroll-brochure. Siden skal give plads til både kundehjemmesider og små, praktiske digitale værktøjer, og udstråle kreativitet og håndværk uden at blive tung.

## Teknisk stack
- **Build tool & dev-server:** Vite (styret via terminal/CLI)
- **Styling:** Tailwind CSS
- **Logik:** Vanilla JavaScript (ES-moduler, intet tungt JS-framework i V1)
- **Data:** Adskilt i JSON-filer frem for hardkodet HTML
- **Hosting & versionsstyring:** Git + GitHub (deploy til GitHub Pages via `npm run build`)

## Mappestruktur
- `index.html` - Indgangspunkt for siden
- `src/main.js` - Binder kerne og aktive moduler sammen
- `src/style.css` - Tailwind-import og globale tema-variabler
- `src/core/` - Sidens klippefaste skelet (hovedlayout, navigation, projektvisning, mobilvisning, kontakt)
- `src/modules/` - Isolerede kreative moduler (interaktive detaljer, animationer, små værktøjer/sandkasser)
- `src/data/projects.json` - Indhold og metadata til alle projekter
- `public/` - Statiske filer (billeder, skærmbilleder, ikoner)

## Reglen om isolering (vigtigst for stabilitet)
- `src/core/` skal altid kunne køre lynhurtigt og stabilt helt alene.
- Hver kreativ eller legende funktion bygges som sit eget selvstændige modul i `src/modules/`.
- Et modul i `src/modules/` skal kunne slås fra i `src/main.js` eller slettes helt, uden at kernen går i stykker.

## Startprojekter (indhold til `projects.json`)
1. **Damsgaard Galloway** (Hjemmeside) - Kundeløsning til dansk kvægavlsbrug med skræddersyet dansk CMS.
2. **Skovbryn Gårdbutik** (Hjemmeside / Demo) - Realistisk portefølje-demo af en dansk gårdbutik med stalddørssalg og admin-panel.
3. **Budget-tracker** (Værktøj) - Interaktiv dark-mode webapp til overblik over udgifter i flere valutaer.
*(Strukturen skal gøre det let at tilføje nye værktøjer senere, fx en materialeberegner eller regnskabs-hjælpeværktøjer.)*

## Byggerækkefølge
- **Fase 1 (Opsætning):** Initialisér Vite + Tailwind + `.gitignore` + Git-repo og første rene commit.
- **Fase 2 (Skelet):** Byg grundlayoutet for "det levende værksted", kobl `projects.json` på, tjek mobilvisning og lav første live deploy.
- **Fase 3 (Signatur-detaljer):** Byg 2-3 skarpe, lette kreative moduler i `src/modules/` ét ad gangen på egne Git-branches.