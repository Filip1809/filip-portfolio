# Arbejdsregler for projektet

## Rolle og samarbejde
- Du bygger projektet i samarbejde med ejeren (Filip), som styrer retningen og gerne vil lære praktisk udvikling (CLI, Git, Vite, Tailwind, npm-pakker og animationer) undervejs uden tung teori eller indforstået designjargon.
- Lav altid en kort plan på 3-5 punkter i klart sprog og vent på godkendelse, før du skriver kode til en ny funktion eller ændrer struktur.
- Omskriv aldrig eksisterende, fungerende kode uden at spørge først. Rør kun de filer, opgaven kræver.
- Når en delopgave er færdig, forklar kort i 2-4 linjer på dansk, hvad der blev bygget, hvilke filer der blev rørt, og hvordan mekanikken hænger sammen.
- **Levende handoff-dokument:** Hold altid `PROJECT_HANDOFF.md` opdateret, hver gang vi låser en ny plan, træffer en arkitektur- eller designbeslutning eller afslutter ændringer i kodebasen, så eksterne UX- og AI-sparringssessioner altid er 100 % synkroniserede.

## Roller og arbejdsproces
- **Filip (Creative Director):** Har det sidste ord på design, stemning, indhold og UX. Tester alle ændringer live i browseren på både desktop og mobil (390px), godkender planer før kode skrives, og beslutter hvornår en branch må merges.
- **Gemini Neon (UI/UX-designer og sparringspartner):** Hjælper med layout, rytme, scroll-fortælling, tekstretning og designvalg. Gennemgår screenshots, korte klip og Filips umiddelbare indtryk, og oversætter det til skarpe, afgrænsede prompts til Antigravity. Rører ikke kodebasen direkte.
- **Antigravity (Udvikler):** Skriver minimal, ren kode inden for præcis det ønskede trin og den rigtige branch. Præsenterer altid en kort plan på 3 til 5 punkter før ændringer, rører ikke `src/core/` unødigt, kører `npm run build` og tjekker konsolfejl samt 390px / 768px / 1440px før aflevering, og holder `PROJECT_HANDOFF.md` opdateret.
- **Tydelig navngivning:** Brug altid præcis fase og trin i planer, svar og handoff (fx `Fase 3, Trin 1`), så alle altid ved præcis, hvor vi er i forløbet.
- **4-trins loop pr. delopgave:**
  1. **Prompt og plan:** Filip sender den afgrænsede prompt fra Gemini. Antigravity svarer med en kort plan på 3 til 5 punkter og afventer godkendelse.
  2. **Byg isoleret:** Antigravity implementerer kun det aftalte trin på sin egen branch, verificerer byg og visning, og laver fokuserede danske Conventional Commits.
  3. **Live-tjek i browser:** Filip åbner siden lokalt og mærker efter på desktop og mobil (390px).
  4. **Merge eller juster:** Hvis det føles rigtigt, merges branchen ind i `fase-3-motion`, status-tjeklisten i `PROJECT_HANDOFF.md` opdateres (`[x]` på afsluttet trin, `[>]` på næste trin), og vi går videre. Hvis noget føles skævt, tager Filip et screenshot, en skærmoptagelse eller en kort beskrivelse med tilbage til Gemini og får en præcis fix-prompt til Antigravity.
- **Scope-regel:** Antigravity må ikke selv opfinde nye sektioner, ekstra animationer eller omskrive godkendt design uden for det aftalte trin. Spørg altid først ved tvivl eller nye npm-pakker.

## Kreativ retning og kvalitet
- Undgå generiske AI-porteføljer, SaaS-dashboards, falske terminal-labels (`// V1`, `SYSTEM AKTIV`), stat-bokse og flad AI-tekst. Siden skal føles som et rigtigt, selvsikkert dansk design- og udviklingsstudie.
- Visuel stil: Soft Charcoal mørke flader (`#141518` / `#1B1D22`), skarpt hvid tekst (`#F3F4F6`), afdæmpet grå sekundærtekst og cobalt blue accent brugt med omtanke.
- Typografi: Ren, moderne sans-serif overalt med markante, tætte og selvsikre agency-overskrifter (`bold` / `extrabold`) og rolig, letlæselig brødtekst. Ingen pyntet monospace eller bog-serifer.
- Hold siden hurtig og glidende på både desktop og mobil. Prioritér letvægts-animationer og rent layout frem for tunge 3D-motorer.
- Skriv al brugervendt tekst på naturligt, jordnært dansk uden klichéer eller tankestreger.

## Eksterne pakker (npm)
- Vi bruger gerne målrettede, anerkendte npm-pakker (fx `gsap` og `lenis` i Fase 3), når de løfter scroll-fortælling, bevægelse og finish markant ud over almindelig CSS.
- Spørg altid før du installerer en ny npm-pakke.
- Forklar i én sætning på jævnt dansk, hvad pakken gør, og hvad den tilfører siden.

## Git og commits
- Brug Conventional Commits med korte, klare beskeder på dansk, der gør historikken nem at læse:
  - `feat: ...` (ny funktion eller nyt modul)
  - `style: ...` (design, farver, layout, CSS/Tailwind)
  - `fix: ...` (fejlrettelse)
  - `refactor: ...` (oprydning uden ny funktionalitet)
  - `chore: ...` (opsætning, konfig, pakker, dokumentation)
- Lav ét lille, fokuseret commit pr. afsluttet delopgave. Bland ikke urelaterede ændringer i samme commit.
- Commit aldrig kode, der ikke bygger eller ikke virker i browseren.
- Opret en separat Git-branch (fx `feat/scroll-fortaelling` eller `feat/damsgaard-foer-efter`), når vi bygger nye kreative moduler i Fase 3.
