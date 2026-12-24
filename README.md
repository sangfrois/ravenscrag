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
