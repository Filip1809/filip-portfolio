export const SERVICES_ITEMS = [
  {
    num: '01',
    accent: 'cobalt',
    icon: 'browser',
    tag: 'Til lokale virksomheder',
    title: 'Hjemmesider bygget fra bunden',
    short: 'Hurtige, gennemførte hjemmesider uden tunge færdigtemaer, så kunderne straks finder priser og kontakt.',
    description:
      'Hurtige, gennemførte hjemmesider til små virksomheder uden tunge færdigtemaer. Opbygningen er skåret til fra start, så dine kunder straks finder priser, billeder og kontakt.',
    highlight:
      'I praksis: En stabil side der åbner hurtigt på både telefon og computer uden udvidelser, der skal opdateres eller går i stykker.',
    tags: ['Bygget fra bunden', 'Hurtig indlæsning', 'Mobil og computer'],
  },
  {
    num: '02',
    accent: 'emerald',
    icon: 'sliders',
    tag: 'Slut med tunge systemer',
    title: 'Eget dansk admin-panel',
    short: 'Ret priser, åbningstider, tekst og billeder selv på under et minut. Kun de knapper, du bruger.',
    description:
      'Ret priser, åbningstider, tekst og billeder selv på under et minut uden at skrive til en udvikler. Du får kun de felter og knapper, du bruger i hverdagen, på almindeligt dansk.',
    highlight:
      'I praksis: Billeder fra telefonen bliver tilpasset automatisk ved upload, og dine ændringer vises på hjemmesiden med det samme.',
    tags: ['Dansk admin-panel', 'Ret på under 1 min.', 'Ingen teknisk bøvl'],
  },
  {
    num: '03',
    accent: 'amber',
    icon: 'wrench',
    tag: 'Til konkrete opgaver',
    title: 'Praktiske værktøjer til hverdagen',
    short: 'Prisberegnere, forudbestilling og tjeklister, der sparer tid i driften.',
    description:
      'Prisberegnere, forudbestilling af varer, tjeklister eller simple oversigter, der sparer tid i driften. Giver især mening, når et rodet regneark eller manuelle mails stjæler for mange timer.',
    highlight:
      'I praksis: Et enkelt værktøj direkte på hjemmesiden eller i browseren, bygget efter den måde du arbejder på.',
    tags: ['Tilpasset din drift', 'Ingen spildtid', 'Enkel betjening'],
  },
  {
    num: '04',
    accent: 'coral',
    icon: 'shield',
    tag: 'Klare linjer fra start',
    title: 'Det laver jeg ikke',
    short: 'Ingen tunge standardtemaer og ingen månedlige abonnementer. Du ejer domæne og hjemmeside fra dag ét.',
    description:
      'Ingen tunge standardtemaer, ingen månedlige bureau-abonnementer og ingen låste systemer. Du ejer både domæne og hjemmeside fra dag ét og får altid ren besked på almindeligt dansk.',
    highlight:
      'I praksis: Du betaler for arbejdet én gang og står frit, hvis du selv vil drive eller flytte siden senere.',
    tags: ['0 kr./md. i binding', 'Fuldt ejerskab', 'Klar snak'],
  },
];

export const WORKBENCH_STEPS = [
  {
    num: '01',
    id: 'struktur',
    tabLabel: 'Struktur',
    accent: 'cobalt',
    timeframe: 'Dag 1-2',
    title: 'Vi skærer opgaven ind til benet',
    shortText: 'Vi afklarer, hvilke sider dine kunder har brug for. Du får en fast pris på skrift, før jeg starter.',
    text: 'Vi tager en kort snak om, hvad dine kunder leder efter, og hvilke sider der faktisk giver værdi. Du får en fast pris på skrift, før jeg starter.',
    deliverables: [
      'Klar sideoversigt uden fyldsider',
      'Fast pris på skrift før opstart',
      'Aftale om billeder og tekst på almindeligt dansk',
    ],
  },
  {
    num: '02',
    id: 'prototype',
    tabLabel: 'Prototype',
    accent: 'amber',
    timeframe: 'Dag 3-5',
    title: 'Klikbart udkast på testlink',
    shortText: 'Du får et privat testlink, du kan prøve på mobil og computer, så vi kan rette til undervejs.',
    text: 'I stedet for statiske skitser får du hurtigt et privat testlink, du kan klikke rundt i på både computer og telefon, så vi kan rette til undervejs.',
    deliverables: [
      'Levende udkast på privat testlink',
      'Gennemtestet visning på store og små skærme',
      'Hurtige rettelser direkte inden endelig opkobling',
    ],
  },
  {
    num: '03',
    id: 'panel',
    tabLabel: 'Eget panel',
    accent: 'emerald',
    timeframe: 'Uge 2',
    title: 'Dit eget enkle danske admin-panel',
    shortText: 'Jeg bygger dit danske admin-panel med de få felter, du bruger i hverdagen. Prøv demoen lige herunder.',
    text: 'Når design og tekst sidder som aftalt, kobler jeg dit eget danske admin-panel på med præcis de felter, du bruger i hverdagen.',
    deliverables: [
      'Kun de felter og knapper du bruger i hverdagen',
      'Automatisk tilpasning af billeder ved upload',
      'Øjeblikkelig opdatering uden teknisk bøvl',
    ],
  },
  {
    num: '04',
    id: 'ejerskab',
    tabLabel: 'Ejerskab',
    accent: 'coral',
    timeframe: 'Klar til drift',
    title: 'I drift uden binding eller låsning',
    shortText: 'Siden går live på dit eget domæne. Du ejer det hele selv og betaler 0 kr. i fast binding.',
    text: 'Når du har godkendt siden, går den live på dit eget domæne. Du ejer det hele selv og betaler 0 kr. om måneden i fast binding.',
    deliverables: [
      'Du ejer selv hele hjemmesiden uden binding',
      'Dit eget domæne stående i dit eget navn',
      'Kort gennemgang så du er selvkørende fra dag ét',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    id: 'pris',
    question: 'Hvad koster en hjemmeside, og hvordan fungerer fast pris?',
    answer:
      'Prisen afhænger af, om du kun skal bruge en skarp informationsside, eller om vi også bygger et dansk admin-panel til dine egne opdateringer. Fordi jeg arbejder alene uden mellemled og dyr kontorhusleje, ligger prisen i et helt andet leje end hos et klassisk webbureau. Du får altid en fast pris på skrift, før jeg går i gang.',
  },
  {
    id: 'tidsplan',
    question: 'Hvor lang tid tager det fra første besked til færdig side?',
    answer:
      'De fleste mindre firmahjemmesider er klar som første klikbare testlink på 5 til 7 dage og helt i drift på 2 til 4 uger. Tidsplanen afhænger mest af, hvor hurtigt vi har billeder og grundinfo klar, og jeg hjælper gerne med at skrive og stramme teksterne til undervejs.',
  },
  {
    id: 'ejerskab',
    question: 'Ejer jeg selv min hjemmeside, mit domæne og mine billeder?',
    answer:
      'Ja, 100 %. Domænet står i dit eget navn, alle filer er dine, og du bliver aldrig låst inde i et lukket system. Hvis du en dag vil flytte hjemmesiden eller lade en anden arbejde videre på den, kan du gøre det uden at spørge mig om lov.',
  },
  {
    id: 'selvredigering',
    question: 'Kan jeg finde ud af at rette siden selv, hvis jeg ikke er teknisk?',
    answer:
      'Det er hele pointen. I stedet for et uoverskueligt kontrolpanel med 80 menupunkter får du kun de få felter og knapper, du bruger i hverdagen, på almindeligt dansk. Hvis du kan sende en SMS eller lægge et billede op på Facebook, kan du også bruge panelet.',
  },
  {
    id: 'udvidelser',
    question: 'Hvad hvis jeg får brug for nye funktioner eller rettelser senere?',
    answer:
      'Du skriver bare direkte til mig. Mindre justeringer klares hurtigt uden fast serviceaftale, og hvis din forretning vokser og får brug for en ny side, en bestillingsliste eller ekstra felter i panelet, aftaler vi bare en ny fast pris på udvidelsen.',
  },
  {
    id: 'drift-og-geografi',
    question: 'Hvad koster løbende drift, og arbejder du i hele Danmark?',
    answer:
      'Du betaler ingen fast månedlig betaling til mig. Dine eneste faste udgifter er typisk dit eget .dk-domæne (ca. 70 kr. om året) og evt. mailhotel, hvis du bruger firmamail. Jeg hjælper små virksomheder i hele Danmark over telefon, mail og skærmdeling, så afstanden ikke spiller nogen rolle.',
  },
];

export const ABOUT_TRACK = [
  {
    accent: 'emerald',
    title: 'Landbrug og praksis',
    text: 'Vant til at ting bare skal virke i en travl hverdag uden dikkedarer.',
  },
  {
    accent: 'amber',
    title: 'Detail og kundekontakt',
    text: 'Erfaring fra butiksgulvet med, hvad rigtige kunder faktisk spørger efter.',
  },
  {
    accent: 'cobalt',
    title: 'Web bygget fra bunden',
    text: 'Hurtige hjemmesider og enkle danske admin-paneler uden tunge systemer.',
  },
];

export const ABOUT_PERSPECTIVES = [
  {
    id: 'short',
    label: 'Kort sagt',
    headline: 'Ordentligt håndværk uden bureausnak.',
    body: 'Jeg ser en hjemmeside som et arbejdsredskab, ikke et dyrt pynteprojekt. Når man ved, hvor travlt der er på gulvet eller i stalden, har man nul tålmodighed med langsomme systemer og smart konsulentsnak. Du får ren besked og en hjemmeside, der bare virker.',
    points: [
      {
        title: 'Praktisk arbejdsgang',
        text: 'Kun de sider og knapper du rent faktisk bruger i hverdagen.',
      },
      {
        title: 'Direkte kontakt',
        text: 'Du snakker direkte med mig fra første mail til færdig side.',
      },
      {
        title: 'Fuldt ejerskab',
        text: 'Fast pris på skrift, dit eget domæne og ingen låste abonnementer.',
      },
    ],
    chips: ['Direkte kontakt', 'Fast pris', 'Let at rette selv'],
  },
  {
    id: 'tech',
    label: 'Lidt mere nørdet',
    headline: 'Ren kode uden tunge lag eller låsning.',
    body: 'Jeg bygger primært i semantisk HTML, CSS og Vanilla JS med Vite som build-værktøj. Det giver fuld kontrol over ydeevne, tilgængelighed og vedligeholdelse uden at skulle slæbe på et tungt framework eller 30 plugins, der går i stykker ved næste opdatering.',
    points: [
      {
        title: 'Hurtig frontend',
        text: 'HTML, CSS, Vanilla JS og Tailwind v4 samlet i et let Vite-build.',
      },
      {
        title: 'Letvægts-backend',
        text: 'Firebase Auth/Firestore og Cloudinary til live data og billeder.',
      },
      {
        title: 'Ingen plugin-gæld',
        text: 'Ingen skjulte tema-afhængigheder, bare ren kode som også en anden udvikler nemt kan bygge videre på.',
      },
    ],
    chips: ['HTML / CSS / Vanilla JS', 'Vite & Tailwind v4', 'Firebase & Cloudinary'],
  },
];
