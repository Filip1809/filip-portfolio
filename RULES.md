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
  - Skriv al brugervendt dansk tekst naturligt og jordnært uden tankestreger (ingen em-dashes) og uden retoriske kontrast-vendinger som "ikke X, det er Y".
  - Hold den danske `Privatlivspolitik`-modal opdateret, hver gang kontaktformular, databehandlere, cookies eller tracking ændres.
  - Åbn eller inspicér aldrig `.webp`/`.png`-filer i `inspiration-raw/`.

## Eksplicitte forbud (Hard Bans)
- Ingen retoriske kontrast-vendinger ("ikke X, det er Y") eller tankestreger (em-dashes) i brugervendt dansk tekst.
- Ingen flueben (`✓`) i punktlister; brug rene typografiske midtpunkter (`·`) eller `1px`-linjer i stedet.
- Ingen frosted glass eller `backdrop-blur` på fastgjorte bjælker; hold sticky flader helt solide.
- Ingen pil-forskydning (`translateX`) ved hover; hold hover-overgange rent farve- eller kantbaserede.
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

## Jura, GDPR og tilgængelighed (dansk/EU-standard)
Enhver offentlig side og kundeside skal som standard overholde dansk og EU-lovgivning (GDPR, Cookiebekendtgørelsen, Markedsføringsloven, E-handelsloven og WCAG 2.1 AA):
- **Privatlivspolitik og formularnote (GDPR art. 13):** Enhver side med kontaktformular eller brugerdata skal have en dansk `Privatlivspolitik` (side eller modal) linket i footeren på alle sider og lige ved siden af send-knappen. Oplys dataansvarlig (navn, adresse, CVR, e-mail), formål, tredjeparts-databehandlere (f.eks. Web3Forms, Cloudflare, Firebase, Sanity, Cloudinary, Google Fonts), opbevaringsperiode og brugerrettigheder (herunder klageadgang til Datatilsynet). Indsaml kun strengt nødvendige felter.
- **Nul tracking som standard:** Tilføj aldrig analytics, marketing-pixels eller tredjeparts `<iframe>`-embeds (Google Maps, YouTube, sociale widgets), medmindre kunden beder om det. Brug almindelige eksterne links (`rel="noopener noreferrer"`). Hvis ikke-nødvendige cookies eller trackere nogensinde tilføjes, skal de først blokeres bag et gyldigt cookie-samtykkebanner; ellers skal det fremgå tydeligt i privatlivspolitikken, at der ikke bruges tracking-cookies.
- **Virksomhedsoplysninger, priser og ærlig tekst:** Vis virksomhedsnavn, fysisk adresse, e-mail, telefon og CVR i footer og kontaktside (på kundesider og hvor relevant). Generér aldrig falske anmeldelser, opdigtede udtalelser eller udokumenterede påstande. Angiv forbrugerpriser tydeligt `inkl. moms` (samt fragt- og leveringsvilkår hvor relevant), markér sponsorer og partnere tydeligt, og medtag korte uforpligtende forbehold/vilkår ved opslag og ydelser.
- **Ophavsret og offentlige filer:** Brug kun fotos og logoer, som kunden ejer eller har gyldig licens til, og sørg for at offentlige PDF'er og dokumenter aldrig eksponerer utilsigtede personoplysninger om tredjepart.
- **Tastatur og WCAG 2.1 AA-tilgængelighed:** Inkludér altid `lang`-attribut, skip-to-content-link, beskrivende `alt`-tekster, tydelige knaplabels, WCAG AA-kontrast, synlige `:focus-visible`-rammer på alle kontroller (aldrig `outline: none` uden en højkontrast-erstatning), `aria-invalid` ved formularfejl samt tastatur-fokusfælde og fokusgendannelse i modaler og mobilmenuer.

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
