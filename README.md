# OpenMinded — Website

Static site for OpenMinded: Psychology · Breathwork · Integration · Education (Oregon).
Built from the brand strategy, architecture, and copy in `Angela Website.pdf`.

## Run locally

```bash
cd "Angela Website"
python3 -m http.server 8901
# open http://localhost:8901
```

No build step — plain HTML/CSS/JS. Deployable as-is to any static host
(Netlify, Vercel, GitHub Pages, S3, etc.).

## Pages

| File | Page |
|---|---|
| `index.html` | Home — philosophy, two pathways, services, Institute, about, CTA |
| `psychotherapy.html` | Psychotherapy (clinical services, approach, availability, inquiry) |
| `breathwork.html` | Conscious Connected Breathwork (formats, session arc, contraindications) |
| `psilocybin.html` | Oregon Psilocybin Services (eligibility, prep → administration → integration) |
| `integration.html` | Preparation & Integration |
| `groups-retreats.html` | Groups & Retreats (offerings, registration) |
| `institute.html` | The OpenMinded Institute (5 professional offerings, anchored) |
| `about.html` | About / founder |
| `contact.html` | Contact & booking — individual vs professional inquiry routes |

## Before launch (from the strategy doc)

- [ ] **Credentials** — confirm exact license type/numbers + Oregon psilocybin
      facilitator license status; placeholders marked with `TODO` comments
      in `about.html`, `psychotherapy.html`, `psilocybin.html`
- [ ] **Portrait** — replace `assets/silhouette.jpg` on the About page with a
      professional photo of Angela
- [ ] **Email** — replace `data-email="connect@openminded.example"` in
      `contact.html` (the form currently opens the visitor's mail app; or point
      it at a form service like Formspree)
- [ ] **Fees / schedule** — session pricing, insurance/sliding scale, and the
      groups & retreats calendar are intentionally left for confirmation
- [ ] **Compliance review** — breathwork contraindication list and psilocybin
      eligibility language were drafted to the doc's guidelines; have Angela
      review against current Oregon Psilocybin Services rules

## Design system

- Palette: warm ivory `#f3eee4`, charcoal `#2b2a25`, sage `#8d9c86`,
  clay `#a9805f`, deep forest `#21362a`
- Type: Fraunces (display serif) + Inter (text), via Google Fonts
- Imagery: the four mood images extracted from the strategy PDF
  (`assets/forest.jpg`, `sculpture.jpg`, `silhouette.jpg`, `anatomy.jpg`)
