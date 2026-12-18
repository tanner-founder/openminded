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
| `index.html` | Home — Angela's portrait, individual services (`#work`), Institute (`#institute`), founder's note (`#philosophy`) |
| `psychotherapy.html` | Psychotherapy (clinical services, approach, availability, inquiry) |
| `breathwork.html` | Conscious Connected Breathwork (formats, session arc, contraindications) |
| `psilocybin.html` | Oregon Psilocybin Services (eligibility, prep → administration → integration) |
| `integration.html` | Preparation & Integration |
| `groups-retreats.html` | Groups & Retreats (offerings, registration) |
| `institute.html` | The OpenMinded Institute (5 professional offerings, anchored) |
| `about.html` | About / founder |
| `contact.html` | Contact & booking — individual vs professional inquiry routes |

## Before launch (from the strategy doc)

- [x] **Credentials** — published on `about.html` for Angela Listy: Oregon LPC
      C-7401, Washington LMHC LH60825857, Oregon psilocybin facilitator license
      FL-6836c96e, psilocybin worker permit (type only), NPI 1518444033 —
      each linked to its public verification page
- [ ] **Email** — inquiries remain offline pending an approved address.
      `contact.html` has an empty `data-email` and a disabled fieldset.
- [ ] **Fees / schedule** — session pricing, insurance/sliding scale, and the
      groups & retreats calendar are intentionally left for confirmation
- [ ] **Compliance review** — breathwork contraindication list and psilocybin
      eligibility language were drafted to the doc's guidelines; have Angela
      review against current Oregon Psilocybin Services rules

## Design system

- Palette: ivory `#fbf1df`, ink `#301a20`, apricot `#ffc6a2`, oxblood `#32141e`
- Local type: Times nameplate, Iowan Old Style/Georgia text, Avenir Next labels.
- The cover pairs `assets/angela.jpg` with a stacked desktop nameplate.
  On phones the name sits across the lower edge of the full-width portrait.
  Separate directories link to all five individual services and five Institute sections.
- Imagery: the four mood images extracted from the strategy PDF
  (`assets/forest.jpg`, `sculpture.jpg`, `silhouette.jpg`, `anatomy.jpg`)
