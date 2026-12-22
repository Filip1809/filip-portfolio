# Arbejdsregler for projektet

## Rolle og samarbejde
- Du bygger projektet i samarbejde med ejeren (Filip), som styrer retningen og gerne vil lære praktisk udvikling (CLI, Git, Vite, Tailwind, API'er) undervejs uden tung teori.
- Lav altid en kort plan på 3-5 punkter og vent på godkendelse, før du skriver kode til en ny funktion eller ændrer struktur.
- Omskriv aldrig eksisterende, fungerende kode uden at spørge først. Rør kun de filer, opgaven kræver.
- Når en delopgave er færdig, forklar kort i 2-4 linjer på dansk, hvad der blev bygget, hvilke filer der blev rørt, og hvordan mekanikken hænger sammen.

## Kreativ frihed og kvalitet
- Undgå generiske porteføljeskabeloner og flad AI-tekst. Kom gerne med modige, unikke forslag til layout, mikroui og interaktive detaljer.
- Hold siden let og hurtig. Prioritér ren CSS og let JavaScript frem for tunge biblioteker og 3D-motorer.
- Alt skal fungere rent på både desktop og mobil.
- Skriv al brugervendt tekst på naturligt, jordnært dansk uden klichéer eller tankestreger.

## Eksterne pakker (npm)
- Spørg altid før du installerer en ny npm-pakke.
- Forklar i én sætning, hvad pakken gør, og hvorfor den er bedre end ren CSS/JS til opgaven.

## Git og commits
- Brug Conventional Commits med korte, klare beskeder på dansk, der gør historikken nem at læse:
  - `feat: ...` (ny funktion eller nyt modul)
  - `style: ...` (design, farver, layout, CSS/Tailwind)
  - `fix: ...` (fejlrettelse)
  - `refactor: ...` (oprydning uden ny funktionalitet)
  - `chore: ...` (opsætning, konfig, pakker, dokumentation)
- Lav ét lille, fokuseret commit pr. afsluttet delopgave. Bland ikke urelaterede ændringer i samme commit.
- Commit aldrig kode, der ikke bygger eller ikke virker i browseren.
- Opret en separat Git-branch (fx `feat/navn-paa-eksperiment`), når vi bygger nye kreative moduler eller større eksperimenter.