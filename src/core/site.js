// ============================================================================
// KONTAKT- OG FORMULARKONFIGURATION (Opdatér disse to steder før lancering)
// ============================================================================
export const CONTACT_CONFIG = {
  // 1. Kontakt-e-mail (bruges i mailto-link, Kopiér-knap og formular-beskeder):
  email: 'Fdj@newlines.dk',

  // 2. Indsæt dit statiske formular-endpoint her før lancering:
  //    - Formspree: 'https://formspree.io/f/DIN-FORM-ID'
  //    - Web3Forms: 'https://api.web3forms.com/submit' (og udfyld web3FormsKey herunder)
  formEndpoint: 'https://api.web3forms.com/submit',
  web3FormsKey: 'bb3d1571-2728-4c11-81df-daa1cca1257c',
};

export const SITE_PROFILE = {
  name: 'Filip Damsgaard Johannesen',
  shortName: 'Filip Damsgaard',
  base: 'Hele Danmark',
  portrait: './media/filip-portraet.webp',
  heroFacts: [
    { label: 'Fokus', value: 'Små virksomheder' },
    { label: 'Leverance', value: 'Hjemmeside og eget panel' },
    { label: 'Område', value: 'Hele Danmark' },
    { label: 'Svar på mail', value: 'Typisk samme dag' },
  ],
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com/Filip1809',
      url: 'https://github.com/Filip1809',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/filip-johannesen',
      url: 'https://www.linkedin.com/in/filip-johannesen/',
    },
    {
      label: 'Instagram',
      handle: 'instagram.com/filipdamsgaard.dk',
      url: 'https://www.instagram.com/filipdamsgaard.dk/',
    },
  ],
};
