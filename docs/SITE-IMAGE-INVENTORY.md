# Science of Origin — Website Image Inventory

**Audit date:** 2026-12-02  
**Repository:** `shifter888ai/ScienceOfOrigin`  
**Branch:** `redesign/science-of-origin-visuals`  
**Approved visual direction:** Dark cinematic; monochrome with subtle spectral colors.

## 1. Repository-wide inventory

The baseline recursive Git tree contained **291 image-format files**. The redesign adds three new SVGs, bringing the current inventory to **294 image-format files**:

| Location | Count | Classification |
|---|---:|---|
| `assets/` | 31 | Main-site artwork, logo and favicon assets, previews, and historical variants (28 baseline + 3 new) |
| `materials/` | 263 | Embedded Awakenology source/archive imagery |
| **Total** | **294** | |

The repository contains 114 root-level HTML source pages. The static-site builder assembles these pages into `dist/` and copies both `assets/` and `materials/` into the generated site.

## 2. Active main-site image references

The root-level page source currently references these three standalone editorial illustrations:

| Page | Existing asset | Redesign asset | Purpose |
|---|---|---|---|
| `entropy-assessment-spectrum-measurement.html` | `assets/entropy-assessment-humour.jpeg` | `assets/entropy-assessment-cinematic.svg` | Entropy assessment and spectrum measurement |
| `innovation-beyond-originator.html` | `assets/innovation-beyond-originator-cartoon.png` | `assets/innovation-beyond-originator-cinematic.svg` | Development beyond an originator |
| `productive-idleness.html` | `assets/productive-idleness-comic-q62.jpg` | `assets/productive-idleness-cinematic.svg` | Choice maintaining an idle state |

The redesign uses new SVG assets and updates the corresponding page references. Original raster files remain in the repository as historical source assets.

The main-site `research-map.html` also contains an interactive inline SVG network diagram. Its node, edge and legend styling has been updated to the approved cinematic monochrome palette with restrained cyan and violet accents. The graph data, relationships, navigation and interactions remain unchanged.

## 2A. Main-site asset register (all 31 files under `assets/`)

| Asset | Current classification |
|---|---|
| `entropy-assessment-humour.jpeg` | Original illustration; replaced on the page, retained unchanged |
| `entropy-assessment-humour.svg` | Earlier vector variation; not currently referenced by a root-level page |
| `entropy-assessment-cinematic.svg` | New active cinematic illustration |
| `eye.svg` | Historical Logo 1; the builder replaces the legacy source header containing this image with the shared inline Logo 4 header |
| `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `favicon-96.png` | Existing raster favicon variants; preserved |
| `favicon-backup-before-logo3/favicon-scaled.svg` | Historical favicon backup; preserved |
| `favicon-backup-before-scale/favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `favicon-96.png` | Historical favicon backups; preserved |
| `favicon-backup/favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `favicon-96.png` | Historical favicon backups; preserved |
| `favicon-bold-a.svg`, `favicon-bold-b.svg`, `favicon-bold-c.svg` | Historical favicon design variants; preserved |
| `favicon-large.svg`, `favicon-scaled.svg`, `favicon.svg` | Historical favicon variants; preserved |
| `favicon-logo3.svg` | Historical Logo 3; preserved |
| `innovation-beyond-originator-cartoon.png` | Original illustration; replaced on the page, retained unchanged |
| `innovation-beyond-originator-cartoon.svg` | Earlier vector variation; not currently referenced by a root-level page |
| `innovation-beyond-originator-cinematic.svg` | New active cinematic illustration |
| `logo-comparison.svg` | Historical logo comparison and documentation asset; preserved |
| `logo4.svg` | Canonical Logo 4 static mark and favicon; locked and preserved |
| `productive-idleness-comic-q62.jpg` | Original illustration; replaced on the page, retained unchanged |
| `productive-idleness-cinematic.svg` | New active cinematic illustration |

The source `index.html` contains an old `assets/eye.svg` brand image in its page-level header. The static-site builder replaces that complete header with `src/components/header.html`, so the generated site uses the shared inline Logo 4 mark instead. The source-only legacy reference is not an additional active standalone image.

## 3. Shared brand artwork and interface graphics

- `src/components/header.html` contains the shared inline Logo 4 mark.
- `assets/logo4.svg` is the canonical static Logo 4 artwork and favicon.
- `scripts/build-site.mjs` emits the canonical Logo 4 favicon reference on generated pages.
- `assets/eye.svg` and `assets/favicon-logo3.svg` are historical logo references.
- `research-map.html` renders the interactive research network as inline SVG; its visual palette is included in this redesign while preserving its data and interactions.
- `ask.html`, the shared header and the shared footer contain small inline SVG interface icons. These functional controls are not editorial illustrations and remain unchanged.

These assets are not part of this illustration redesign. Preserve Logo 4 geometry, the approved favicon, and historical logo references.

## 4. Embedded Awakenology archive

The 263 image-format files under `materials/` belong to the embedded Awakenology archive and its source materials. The site builder copies this directory into the generated output.

These files may be original article illustrations, diagrams, screenshots, historical website assets, or other source material. They must not be recolored, redrawn, compressed destructively, renamed, or replaced as part of a decorative site-wide redesign. Preserve their original content and provenance.

If a future project explicitly redesigns the Awakenology site itself, treat that as a separate visual migration with its own inventory and approval process.

## 5. Visual system for new Science of Origin illustrations

- Dark cinematic compositions with near-black and charcoal foundations.
- White and silver typography and line work.
- Restrained spectral accents (primarily cool cyan, blue, and occasional violet).
- High contrast, generous negative space, and clear visual hierarchy.
- Conceptual imagery should illustrate the subject without presenting invented measurements or research results as evidence.
- SVG artwork should remain responsive, accessible, and self-contained.
- Page content, research terminology, navigation, shared site architecture, and functionality remain unchanged.

## 6. Implementation and verification checklist

- [x] Add the three redesigned SVG illustrations.
- [x] Update the three page references and meaningful alternative text.
- [x] Apply the cinematic palette to the interactive Research Map without changing its data or behavior.
- [x] Preserve original raster assets (verified unchanged Git blob IDs).
- [x] Preserve Logo 4, the approved 32 × 32 favicon, and historical logo assets (verified unchanged Git blob IDs).
- [x] Build all 114 root-level HTML pages successfully.
- [x] Verify every new image reference resolves.
- [x] Check SVG viewBoxes, titles, descriptions and responsive image styling.
- [ ] Review desktop and mobile rendering.
- [x] Keep changes on the redesign branch until review and approval.
