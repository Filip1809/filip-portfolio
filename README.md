# Filip Damsgaard — Portefølje

Personlig porteføljehjemmeside for **Filip Damsgaard Johannesen** gennemførte og enkle danske admin-paneler til små virksomheder, håndværkere og gårdbutikker.

🔗 **Live hjemmeside:** [filip1809.github.io/filip-portfolio](https://filip1809.github.io/filip-portfolio/)

[![Forhåndsvisning af Filip Damsgaards portefølje](./public/media/og-preview.jpg)](https://filip1809.github.io/filip-portfolio/)

---

## Om projektet

Siden er bygget i en rolig, dagslysbaseret **Editorial Nordic Light**-retning med fokus på klarhed, hurtig indlæsning og konkret produktvisning frem for støj.

### Udvalgte funktioner
- **Før/Efter-slider** på hovedcasen (*Damsgaard Galloway*) direkte i showcase-sektionen
- **Interaktiv dansk CMS-demo** (split-screen forhåndsvisning i *Arbejdsgang*)
- **Proces-gennemgang & lightbox** med `PhotoSwipe` på case-detaljer
- **Blød desktop-scroll** med `Lenis` og diskret indgangsanimation med `GSAP`
- **Fuldt statisk kontaktformular** koblet på Web3Forms samt ét-kliks kopiér-e-mail

### Udvalgte cases
- **Damsgaard Galloway** — Komplet redesign af hjemmeside til dansk kvægavlsbrug med specialbygget dansk CMS (Firebase) og billedhåndtering (Cloudinary).
- **Skovbryn Gårdbutik** — Portefølje-demo af dansk gårdbutik med stalddørssalg, sæsonvarer og indbygget lokalt ejer-panel.

---

## Teknisk stack

- **Build & Dev:** [Vite](https://vite.dev/) (`base: './'` til ren statisk deploy)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + egne tema-variabler i `src/style.css`
- **Frontend:** Vanilla JavaScript (ES-moduler)
- **Interaktion & motion:** [GSAP](https://gsap.com/), [Lenis](https://lenis.darkroom.engineering/), [PhotoSwipe](https://photoswipe.com/)

---

## Mappestruktur

```text
├── index.html          # Indgangspunkt, SEO-metadata og font-indlæsning
├── public/media/       # Optimerede WebP-billeder og OG-preview
└── src/
    ├── main.js         # Samler kerne og isolerede moduler
    ├── style.css       # Tailwind v4-import og globale tema-styles
    ├── core/           # Stabilt skelet (header, sektioner, modal, kontakt)
    ├── modules/        # Isolerede interaktive moduler (slider, CMS-demo, lightbox, scroll)
    └── data/           # Indhold og case-data (projects.json, content.js)
```

---

## Lokal udvikling

```bash
# Installér afhængigheder
npm install

# Start udviklingsserver
npm run dev

# Byg til produktion
npm run build

# Forhåndsvis produktionsbygget lokalt
npm run preview
```

---

## Kontakt

- **Hjemmeside:** [filip1809.github.io/filip-portfolio](https://filip1809.github.io/filip-portfolio/)
- **E-mail:** [Fdj@newlines.dk](mailto:Fdj@newlines.dk)
- **GitHub:** [github.com/Filip1809](https://github.com/Filip1809)
- **LinkedIn:** [linkedin.com/in/filip-johannesen](https://www.linkedin.com/in/filip-johannesen/)
- **Instagram:** [@filipdamsgaard.dk](https://www.instagram.com/filipdamsgaard.dk/)
