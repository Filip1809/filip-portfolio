// ============================================================================
// KONTAKT- OG FORMULARKONFIGURATION (Opdatér disse to steder før lancering)
// ============================================================================
export const CONTACT_CONFIG = {
  // 1. Kontakt-e-mail (bruges i mailto-link, Kopiér-knap og formular-beskeder):
  email: 'Fdj@newlines.dk',

  // 2. Indsæt dit statiske formular-endpoint her før lancering:
  //    - Formspree: 'https://formspree.io/f/DIN-FORM-ID'
  //    - Web3Forms: 'https://api.web3forms.com/submit' (og udfyld web3FormsKey herunder)
  formEndpoint: '',
  web3FormsKey: '',
};

export const SITE_PROFILE = {
  name: 'Filip Damsgaard Johannesen',
  shortName: 'Filip Damsgaard',
  base: 'Danmark',
  portrait: './media/filip-portraet.webp',
  heroFacts: [
    { label: 'Fokus', value: 'Skræddersyede sider & danske admin-paneler' },
    { label: 'Pris', value: 'Fast pris uden bureau-tillæg' },
    { label: 'Drift', value: '0 kr./md. i abonnement' },
    { label: 'Status', value: 'Åben for nye projekter', highlight: true },
  ],
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com/Filip1809',
      url: 'https://github.com/Filip1809',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/filip-damsgaard',
      url: 'https://linkedin.com/in/filip-damsgaard',
    },
    {
      label: 'Instagram',
      handle: 'instagram.com/filipdamsgaard',
      url: 'https://instagram.com/filipdamsgaard',
    },
  ],
};
