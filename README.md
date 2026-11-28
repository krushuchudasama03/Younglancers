# Younglancers — Young Creators Crew

> **"Designing ideas. Building real things."**
> A 3D, scroll-driven studio site for Younglancers — three young makers in Junagadh shipping websites, software, AI systems and presentation decks.

Static, zero-build, GitHub Pages ready. Live at `https://krushuchudasama03.github.io/Younglancers/`.

---

## The crew

| Who | Role |
| --- | --- |
| **Krushnarajsinh Chudasama** | Co-Founder & Chief Developer — web, AI & security |
| **Rishi** | Emerging Developer & Presentation Design — decks & front-end |
| **Yuvi** | Presentation Design & Slide Systems — decks & data visualisation |

## The site

- **Scroll-driven 3D conveyor** — six shipped builds arranged on a gold ring rendered with Three.js. Scroll rotates the ring, the overlay updates with the active project, dots jump to any card, and a gold monogram + dust field sits behind the ring.
- **Filterable work index** — Sentinel Shield AI, FocusForge, CivilAssist AI, JARVIS v7/v8, Younglancers and the Cyber Shield deck. Local demos open in a full-screen lightbox; external products open live.
- **Services** — websites & software, presentation design, and AI/security/vision, each credited to the crew member who leads it.
- **Crew chapter** — the trio, photography, and studio philosophy. No personal portfolio framing.
- **Track record, heritage, FAQ, contact** — founder distinctions, the Raa Chudasama story behind the name, commissioning questions, and a direct email line.
- **Editorial art direction** — porcelain canvas, ink typography (Cinzel + Instrument Serif + Inter), champagne-gold accents, grain, and a dark heritage chapter.
- **Genuine accessibility** — semantic landmarks, visible focus rings, keyboard-operable accordion/filters/lightbox, `aria-live` project announcements, and full `prefers-reduced-motion` support.
- **Graceful degradation** — if WebGL or the Three.js CDN is unavailable, a static screenshot grid replaces the conveyor and every link still works.

## Sections

1. Hero — studio positioning, proof metrics, layered product preview
2. Conveyor — 3D project ring driven by scroll (400vh sticky stage)
3. Work index — filterable six-build grid with live links
4. Services — the three disciplines and who leads each
5. Crew — the trio, founder photography, studio standards
6. Track record — WSRO Judges' Choice, Sahodaya Debate, MUN, oratory
7. Heritage — Raa Chudasama dynasty timeline and royal seal
8. FAQ — commissioning questions in an accessible accordion
9. Contact — direct email, copy-to-clipboard, product links

## Project structure

```
.
├── index.html                  # Single-page studio site
├── assets/
│   ├── css/
│   │   ├── style.css           # Tokens, typography, header, hero, grid, sections
│   │   └── components.css      # 3D conveyor, heritage, contact, demo lightbox
│   ├── js/
│   │   ├── app.js              # Navigation, reveals, filters, accordion, lightbox
│   │   └── conveyor.js         # Three.js ring, dust field, monogram, scroll sync
│   └── img/
│       ├── projects/           # Production screenshots used by cards and conveyor
│       └── *.jpg               # Crew photography and dynasty seal
├── demos/
│   ├── sentinel-shield.html    # Live cyber-defense workspace
│   ├── cyber-shield-deck.html  # 10-slide interactive executive deck
│   ├── jarvis-viewer.html      # JARVIS v7/v8 source + architecture viewer
│   ├── jarvis_v7.py
│   └── jarvis_v8.py
├── favicon.svg
├── .nojekyll
└── package.json
```

## Run locally

```bash
npx serve .
# or
python -m http.server 8000
```

Then open `http://localhost:3000` (or `:8000`). A local server is recommended: the Three.js module and demo iframes behave best over HTTP rather than `file://`.

## Tech

- Semantic HTML5 + hand-written CSS (custom properties, grid, fluid `clamp()` scale)
- Vanilla ES modules — no framework, no bundler, no build step
- [Three.js](https://threejs.org) 0.160.1 (ESM via CDN import map) for the conveyor
- Google Fonts: Cinzel, Instrument Serif, Inter, JetBrains Mono

## Deploy

The repository root is the site. On GitHub Pages:

1. **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: **main**, folder: **/ (root)**
4. Save — the site publishes in about 30 seconds.

No Actions workflow, no build output, and all asset paths are relative (`./assets/...`), so project-page URLs work without 404s.

## Notes

- There is no sign-up, login, member circle or account section anywhere on the site.
- Demos in `demos/` are shipped source and run entirely client-side.
- All screenshots and photography are stored locally in `assets/img/`.

© 2026 Younglancers. Handcrafted by the crew — no templates.
