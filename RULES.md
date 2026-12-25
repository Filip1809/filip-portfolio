# Arbejdsregler for projektet

## Rolle og samarbejde
- Du bygger projektet i samarbejde med ejeren (Filip), som styrer retningen og gerne vil lære praktisk udvikling (CLI, Git, Vite, Tailwind, npm-pakker og animationer) undervejs uden tung teori eller indforstået designjargon.
- Lav altid en kort plan på 3-5 punkter i klart dansk sprog og vent på godkendelse, før du skriver kode til en ny funktion, afinstallerer/installerer pakker eller ændrer struktur.
- Omskriv aldrig eksisterende, fungerende kode uden at spørge først. Rør kun de filer, opgaven kræver.
- Når en delopgave er færdig, forklar kort i 2-4 linjer på dansk, hvad der blev bygget, hvilke filer der blev rørt, og hvordan mekanikken hænger sammen.
- **Levende handoff-dokument:** Hold altid `PROJECT_HANDOFF.md` opdateret, når større faser eller designbeslutninger ændres.

## Roller og arbejdsproces
- **Filip (Creative Director):** Har det sidste ord på design, stemning, indhold og UX. Tester ændringer live i browseren på desktop og mobil (390px), godkender planer før kode skrives, og beslutter hvornår en branch må merges.
- **Sparringspartner (UI/UX):** Hjælper med layout, rytme, tekstretning og designvalg og oversætter observationer til skarpe, afgrænsede prompts.
- **Antigravity (Udvikler):** Skriver minimal, ren kode inden for præcis det aftalte trin og den rigtige branch. Præsenterer en kort plan på 3 til 5 punkter før ændringer, kører `npm run build` og tjekker konsolfejl samt 390px / 768px / 1440px før aflevering.
- **Scope-regel:** Opfind ikke selv nye sektioner, ekstra animationer eller visuelle effekter uden for det aftalte trin. Spørg altid først ved tvivl eller nye npm-pakker.

## Kreativ retning: Editorial Nordic Light + Deep Ink ("Architectural Paper, Ink & Warm Clay")
- **Rolig, dagslysbaseret stil med bevidste dybe blækbånd:** Porteføljen skal føles som et troværdigt, jordnært dansk studie bygget til små danske virksomheder. Ingen overgjorte tech-effekter eller pynt for pyntens skyld.
- **Palette:**
  - Papirbund: `#F7F6F2`
  - Løftede flader: `#FFFFFF` / `#EFECE6`
  - Dybe blækbånd (`03 Eget panel` og footer): `#141517` / `#1C1E22`
  - Kanter (`1px` hairlines): `#E2DFD7` / `#C9C4B8` (lys), `#2B2E34` (mørk)
  - Tekst (blæk): `#151618` (primær), `#4E535D` (sekundær), `#5F646D` (afdæmpet)
  - Primære knapper: Charcoal Ink `#151618`
  - Signatur-accent: Warm Clay `#9A4D2E` (hover `#7D3D24`, på mørk bund `#E89B7A`)
- **Typografi:** `Plus Jakarta Sans` i sentence case som grundskrift, kombineret med selektiv `Newsreader` italic-serif på 1-2 accentord i hovedoverskrifter. Brug åbne redaktionelle kolonner og skarpe `1px`-linjer.
- **Header og Hero:** Fuldbredde solid sticky header. Asymmetrisk Hero med højkontrast S/H-portræt til højre og stram tillidsstribe under CTA'erne, efterfulgt af `Damsgaard Galloway` (Før/Efter-slider) direkte over `#ydelser`.
- **Stier og sprog:**
  - Behold alle billedstier relative (`./media/...`) og `base: './'` i `vite.config.js`.
  - Skriv al brugervendt dansk tekst naturligt og jordnært uden tankestreger (ingen em-dashes).
  - Åbn eller inspicér aldrig `.webp`/`.png`-filer i `inspiration-raw/`.

## Eksplicitte forbud (Hard Bans)
- Ingen mørk-mode hero-glød eller WebGL-røg (`ogl`).
- Ingen glødende eyebrow-prikker.
- Ingen kørende marquees (hverken hero-billedbånd eller tech-logo-ticker).
- Ingen 3D-portrætvipning (`atropos`) eller koordinat-HUD (`56° N · DK`, sigtekorn).
- Ingen `COBE`-globus.
- Ingen `Ctrl+K`-kommandopalet eller flydende værktøjspill nederst til højre.
- Ingen UI-kliklyde.
- Ingen regnbuefarvede service-ikoner.
- Ingen auto-skiftende case-study-timere.
- Ingen `<number-flow>`-tællere eller `rough-notation`-effekter.
- Ingen overgjort proces-legetøj: kun den live danske CMS split-screen demo (`03 Eget panel`) bevares som interaktivt proces-bevis.

## Eksterne pakker (npm)
- Aktive runtime-pakker: `lenis`, `gsap` og `photoswipe`.
- Spørg altid før du installerer en ny npm-pakke, og forklar i én sætning på dansk, hvad pakken gør.

## Git og commits
- Brug Conventional Commits med korte, klare beskeder på dansk:
  - `feat: ...` (ny funktion eller nyt modul)
  - `style: ...` (design, farver, layout, CSS/Tailwind)
  - `fix: ...` (fejlrettelse)
  - `refactor: ...` (oprydning uden ny funktionalitet)
  - `chore: ...` (opsætning, konfig, pakker, dokumentation)
- Lav ét lille, fokuseret commit pr. afsluttet delopgave. Bland ikke urelaterede ændringer i samme commit.
- Commit aldrig kode, der ikke bygger eller har konsolfejl.
