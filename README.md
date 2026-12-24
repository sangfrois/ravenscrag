# ravenscrag

An archival scrollytelling web app by François Lespinasse, tracing Ravenscrag, the Allan Memorial Institute, Cameron’s experiments, institutional accountability, and the Kahnistensera’s continuing demands for investigation.

The experience is titled *Manufactured Innocence*. This repository contains its source, generated static site, bibliography, and archival assets.

## Build and preview

Requires Node.js (tested with Node 24). No npm dependencies.

```sh
npm run build
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. Deploy the `dist/` directory to a static web host.

## Source layout

- `build.mjs`, `revision3.mjs`: narrative and HTML generation.
- `sources.mjs`, `new-sources.mjs`: source records and academic citations.
- `dist/style.css`, `dist/app.js`: responsive presentation and interactions.
- `dist/assets/`: photographs and documentary facsimiles.
- `dist/asset-provenance.json`: image credits, provenance, and reuse notes.

The site includes scroll-triggered sequences, full-size image viewing, citation dialogs, a searchable bibliography, RIS export, and a linear Quiet view. It distinguishes allegations, legal procedure, institutional positions, and interpretation. Some photographic catalogue details remain unconfirmed and are marked in the notes.

## Rights

Archival assets retain their respective copyrights, watermarks, credits, and licence conditions. Inclusion in this repository does not grant blanket permission to reuse them. See individual source records and the provenance ledger. No blanket open-source licence is asserted.

## Snapshot

Imported from saved Site source commit `360920b3b3d61673741961d0def77e4294ced94c`. The narrative reflects the October 2026 research edition; this import does not update its historical or legal research. Hosting-specific Site identity is omitted from this portable repository.

## Motion and editorial design

The December 2026 presentation pass adds an archival light-table treatment,
a scroll-responsive WebGL sculpture of three documentary layers, and an official
CBC moving-image reading list (1984 and 1985 reports). The sculpture is interpretive,
not a reconstruction. Original images and watermarks remain intact.

Motion uses native scrolling, transform/opacity transitions and progressive CSS
scroll timelines. The shader draws only on visible scroll/resize changes, caps
pixel density at 1.25, and falls back to a static composition when WebGL is absent.
Quiet view and reduced-motion preferences disable motion. No video autoplays;
footage opens on CBC's official channel.

Design references:
- Russell Samora, [Responsive scrollytelling best practices](https://pudding.cool/process/responsive-scrollytelling/), The Pudding (2017).
- Chrome for Developers, [Scrollytelling](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scrollytelling).

The local `research/` folder contains working briefs and is intentionally ignored.
These briefs inform questions and source discovery, not public evidentiary citations.
