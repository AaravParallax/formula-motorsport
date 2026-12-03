# FORMULA — The Motorsport Journal

An editorial, responsive motorsport website built with React, Vite, Three.js / React Three Fiber and GSAP.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Included

- Editorial landing page and responsive navigation
- Interactive procedural 3D conceptual open-wheel race car (drag to inspect)
- Engineering chapters with working tab controls
- Expandable motorsport history timeline
- Searchable and category-filterable glossary
- Primary-source links and editorial disclaimer
- Scroll reveals, responsive layouts and reduced-motion support
- SEO metadata, Open Graph metadata and custom SVG favicon

## Notes

The 3D car is an original procedural concept model assembled from Three.js geometry. It is not a manufacturer CAD model and does not represent a specific team or season. The content is educational and intentionally avoids season-dependent performance claims. Current technical and sporting rules should be checked against the relevant FIA documents.

The Google Fonts stylesheet is loaded remotely; the page falls back to Georgia and system sans-serif if unavailable. WebGL is required for the interactive 3D scene; the surrounding content remains accessible without it.
