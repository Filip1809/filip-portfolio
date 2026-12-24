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

## Kreativ retning: Editorial Nordic Light ("Architectural Paper & Ink")
- **Rolig, dagslysbaseret stil:** Porteføljen skal føles som et troværdigt, jordnært dansk studie bygget til små danske virksomheder. Ingen mørke tech-effekter eller pynt for pyntens skyld.
- **Palette:**
  - Papirbund: `#F7F6F2`
  - Løftede flader: `#FFFFFF` / `#EFECE6`
  - Kanter (`1px` hairlines): `#E2DFD7` / `#C9C4B8`
  - Tekst (blæk): `#151618` (primær), `#4E535D` (sekundær), `#737882` (afdæmpet)
  - Accent (kun én): Deep Nordic Cobalt `#1F4B99` (hover `#183C7D`)
- **Typografi:** `Plus Jakarta Sans` i sentence case overalt. Brug åbne redaktionelle kolonner og skarpe `1px`-linjer frem for bokse inden i bokse.
- **Header og Hero:** Fuldbredde sticky header uden flydende pill-kollisioner over skærmbilleder. Asymmetrisk, arbejdsfokuseret Hero med `Damsgaard Galloway` (Før/Efter-slider) placeret direkte over `#ydelser`.
- **Stier og sprog:**
  - Behold alle billedstier relative (`./media/...`) og `base: './'` i `vite.config.js`.
  - Skriv al brugervendt dansk tekst naturligt og jordnært uden tankestreger (ingen em-dashes).
  - Åbn eller inspicér aldrig `.webp`/`.png`-filer i `inspiration-raw/`.

## Eksplicitte forbud (Hard Bans)
- Ingen mørk-mode hero-glød eller WebGL-røg (`ogl`).
- Ingen kursive serif-accentord eller glødende eyebrow-prikker.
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
