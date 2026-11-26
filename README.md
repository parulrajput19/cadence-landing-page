# Cadence — Responsive Landing Page

A responsive, accessible landing page built with semantic HTML5, modern CSS (Flexbox, Grid, custom properties, fluid typography, mobile-first media queries), and vanilla JavaScript.

## Project Structure

- `index.html` — Semantic HTML5 document structure (header, nav, hero, social proof, features, workflow, pricing, FAQ, CTA form, footer)
- `css/styles.css` — Mobile-first responsive stylesheet with CSS variables, Flexbox/Grid layouts, and reduced-motion support
- `js/main.js` — Vanilla JS interactivity:
  - Accessible mobile navigation toggle (`aria-expanded`, `Escape` key & outside-click dismissal)
  - Interactive hero workspace view switcher (`Board`, `Focus`, `Timeline`)
  - Feature category filter pills
  - Monthly / Annual pricing toggle
  - Accessible FAQ accordion
  - Email CTA form validation with live-region status feedback
  - Active navigation link highlighting on scroll
- `WIREFRAME.md` — Initial wireframe sketches and responsive layout plan
- `cadence-landing-page.zip` — Packaged deliverable archive

## Viewing Locally

Open `index.html` directly in any modern browser, or serve locally via:

```bash
python -m http.server 8000
```
