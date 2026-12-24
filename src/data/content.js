export const SERVICES_ITEMS = [
  {
    num: '01',
    accent: 'cobalt',
    icon: 'browser',
    tag: 'Til lokale virksomheder',
    title: 'Hjemmesider fra bunden',
    short: 'Hurtige, overskuelige sider uden tunge færdigtemaer, så kunderne straks finder pris og kontakt.',
    description:
      'Hurtige, overskuelige sider kodet rent i HTML, CSS og JavaScript uden tunge færdigtemaer. Strukturen er skåret til fra start, så dine besøgende straks finder priser, billeder og kontakt.',
    highlight: 'I praksis: En let, lynhurtig side der står skarpt på både computer og telefon uden plugins der går i stykker.',
    tags: ['Ren kode', 'Hurtig indlæsning', 'Bygget til rigtige kunder'],
  },
  {
    num: '02',
    accent: 'emerald',
    icon: 'sliders',
    tag: 'Slut med tunge CMS-systemer',
    title: 'Eget dansk admin-panel',
    short: 'Ret priser, tekst og billeder selv på under et minut. Kun de knapper, du bruger.',
    description:
      'Ret priser, tekst, billeder og lagerstatus selv på under et minut uden at ringe til en udvikler. Du får kun de få knapper og felter, du faktisk bruger i hverdagen, på almindeligt dansk.',
    highlight: 'I praksis: Nye billeder komprimeres automatisk via Cloudinary, og ændringer slår igennem på siden med det samme.',
    tags: ['Dansk admin-panel', 'Ret på 30 sek.', 'Ingen teknisk snilde'],
  },
  {
    num: '03',
    accent: 'amber',
    icon: 'wrench',
    tag: 'Til konkrete opgaver',
    title: 'Små praktiske webværktøjer',
    short: 'Beregnere, forudbestilling og tjeklister, der sparer tid i hverdagen.',
    description:
      'Skræddersyede beregnere, forudbestilling, tjeklister eller interne værktøjer der sparer tid i hverdagen. Perfekt når et rodet regneark eller manuelle mails begynder at stjæle for mange timer.',
    highlight: 'I praksis: Et fokuseret værktøj direkte i browseren, bygget præcis omkring din egen arbejdsgang.',
    tags: ['Tilpasset din drift', 'Ingen spildtid', 'Enkel betjening'],
  },
  {
    num: '04',
    accent: 'coral',
    icon: 'shield',
    tag: 'Klare linjer fra start',
    title: 'Det laver jeg ikke',
    short: 'Ingen tunge temaer og ingen låste abonnementer. Du ejer kode og domæne fra dag ét.',
    description:
      'Ingen tunge WordPress-temaer, ingen månedlige låse-abonnementer og intet uigennemskueligt bureau-sprog. Du ejer både domæne og kode fra dag ét og får altid lige ud besked på jævnt dansk.',
    highlight: 'I praksis: Du betaler for løsningen én gang og er aldrig låst til et dyrt fast abonnement.',
    tags: ['0 kr./md. låsning', 'Fuldt ejerskab', 'Klar snak'],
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
    shortText: 'Kort snak om de få sider, der giver værdi. Slå moduler til og fra herunder.',
    text: 'Vi tager en kort, uformel snak om hvad dine kunder leder efter, og hvilke få sider der faktisk giver værdi. Prøv selv at slå moduler til og fra i oversigten.',
    deliverables: [
      'Klar sideoversigt uden fyldsider',
      'Fast pris på skrift før opstart',
      'Aftale om billeder og tekst på jævnt dansk',
    ],
  },
  {
    num: '02',
    id: 'prototype',
    tabLabel: 'Prototype',
    accent: 'amber',
    timeframe: 'Dag 3-5',
    title: 'Klikbar prototype i rigtig kode',
    shortText: 'Klikbart testlink før opkobling. Skift mellem Desktop og Mobil herunder.',
    text: 'I stedet for statiske skitser får du hurtigt et rigtigt link, du kan klikke rundt i og teste på både skærm og telefon. Skift mellem Desktop og Mobil i forhåndsvisningen.',
    deliverables: [
      'Levende udkast på privat testlink',
      'Gennemtestet layout på store og små skærme',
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
    shortText: 'Skriv i feltet eller vip kontakten og se forsiden opdatere live.',
    text: 'Når design og tekst sidder i skabet, kobler jeg rigtige data og dit eget danske panel på. Skriv i feltet eller vip kontakten i demoen og se forsiden opdatere live.',
    deliverables: [
      'Kun de felter og knapper du bruger i hverdagen',
      'Automatisk billedkomprimering i Cloudinary',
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
    shortText: 'Du ejer selv hele koden og betaler 0 kr./md. i fast binding.',
    text: 'Når du har godkendt siden, går den live på dit eget domæne med fuld gennemsigtighed. Du ejer al koden selv og betaler 0 kr. om måneden i faste låse-gebyrer.',
    deliverables: [
      'Du ejer selv hele koden uden binding',
      'Dit eget domæne stående i dit eget navn',
      'Kort gennemgang så du er 100 % selvkørende',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    id: 'pris',
    question: 'Hvad koster en hjemmeside, og hvordan fungerer fast pris?',
    answer:
      'Prisen afhænger af, om du kun skal bruge en skarp forside, eller om vi også bygger et dansk admin-panel til dine egne opdateringer. Fordi jeg arbejder selvstændigt uden bureau-led og kontorhusleje, ligger prisen i et helt andet leje end hos et klassisk webbureau. Du får altid et uforpligtende, fast pristilbud på skrift, før vi går i gang.',
  },
  {
    id: 'tidsplan',
    question: 'Hvor lang tid tager det fra første snak til færdig side?',
    answer:
      'De fleste mindre firmahjemmesider er klar til en første klikbar prototype på 5 til 7 dage og helt i drift på 2 til 4 uger. Tidsplanen afhænger mest af, hvor hurtigt vi har billeder og grundinfo klar, og jeg hjælper gerne med at skære teksterne til undervejs.',
  },
  {
    id: 'ejerskab',
    question: 'Ejer jeg selv min kode, mit domæne og mine billeder?',
    answer:
      'Ja, 100 %. Domænet står i dit eget navn, koden er din, og jeg låser dig aldrig inde i et lukket system. Hvis du en dag vil flytte siden eller lade en anden udvikler arbejde videre på den, kan du gøre det uden at spørge mig om lov.',
  },
  {
    id: 'selvredigering',
    question: 'Kan jeg finde ud af at rette siden selv, hvis jeg ikke er teknisk?',
    answer:
      'Det er hele pointen. I stedet for et uoverskueligt kontrolpanel med 80 menupunkter får du kun de få felter og knapper, du rent faktisk har brug for på almindeligt dansk. Hvis du kan sende en SMS eller lægge et billede op på Facebook, kan du også bruge panelet.',
  },
  {
    id: 'udvidelser',
    question: 'Hvad hvis jeg får brug for nye funktioner eller rettelser senere?',
    answer:
      'Du skriver bare direkte til mig. Mindre justeringer klares hurtigt uden fast serviceaftale, og hvis din forretning vokser og får brug for en ny side, en bestillingsliste eller ekstra felter i panelet, aftaler vi bare en ny fast pris på udvidelsen.',
  },
];

export const ABOUT_TRACK = [
  {
    accent: 'emerald',
    title: 'Landbrug & praksis',
    text: 'Vant til at ting bare skal virke i en travl hverdag uden dikkedarer.',
  },
  {
    accent: 'amber',
    title: 'Detail & kundekontakt',
    text: 'Hurtig forståelse for hvad rigtige kunder faktisk leder efter.',
  },
  {
    accent: 'cobalt',
    title: 'Håndkodet web',
    text: 'Selvlært frontend og enkle danske paneler bygget fra bunden.',
  },
];

export const ABOUT_PERSPECTIVES = [
  {
    id: 'short',
    label: 'Kort sagt',
    headline: 'Enkelt håndværk uden bureau-sprog.',
    body: 'Jeg ser en hjemmeside som et arbejdsredskab, ikke et dyrt pynteprojekt. Når man ved, hvor travlt der er på gulvet eller i stalden, har man nul tålmodighed med langsomme systemer og smart konsulentsnak. Du får lige ud besked og en løsning, der bare kører.',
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
        title: 'Nulløsning uden plugins',
        text: 'Ingen skjulte tema-afhængigheder, ren arkitektur der er let at udvide.',
      },
    ],
    chips: ['HTML / CSS / Vanilla JS', 'Vite & Tailwind v4', 'Firebase & Cloudinary'],
  },
];
