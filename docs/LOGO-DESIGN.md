# Science of Origin — Logo 4 Design Master

**Status:** Locked geometry; random one-at-a-time disappearance under review  
**Effective:** 2026-12-02  
**Canonical static artwork:** `assets/logo4.svg`  
**Homepage/header:** `src/components/header.html`  
**Favicon:** `assets/logo4.svg` (static, for broad browser compatibility)  
**Design history:** `docs/LOGO-HISTORY.md`

## 1. Meaning

**Origin is invisible. Manifestations are visible.**

**Origin = 0. Manifestation = ∞ (8).**

The empty centre represents the invisible Origin. The eight visible dots represent manifestations. Eight is a visual symbol for unlimited multiplicity, not a literal count or limit.

## 2. Locked visual construction

- Eight solid white circular dots.
- All eight dots have equal size.
- Dots are arranged radially around an empty centre.
- No central dot, central object, outline, ring, connecting line, or enclosing boundary.
- Solid black square background.
- White marks on black; retain this monochrome treatment.
- Preserve the approved proportions and geometry in the canonical SVG.

## 3. Canonical master artwork

`assets/logo4.svg` remains the canonical static artwork and favicon source. The homepage header renders the same eight-dot geometry inline so individual dots can disappear instantly.

The approved uses include 16 × 16, 32 × 32, 48 × 48 and 96 × 96 pixels. The current homepage header uses the same geometry at 48 × 48 pixels.

## 4. Random disappearance behaviour

- Exactly one randomly selected dot disappears instantly at a time.
- A disappeared dot stays absent while the remaining dots disappear one by one.
- After all eight dots have disappeared, the complete mark reappears and a new cycle begins.
- The first delay and each interval between disappearances are randomized.
- No fixed order, synchronized dimming, fading, or predictable sequence is used.
- Dot positions, sizes, proportions, and the empty centre never change.
- The animation respects the user's reduced-motion preference.
- The favicon remains static because animated favicon support is inconsistent across browsers.

## 5. Implementation rules

- Favicon reference: `assets/logo4.svg?v=20261201-8` (cache version may be incremented when the artwork changes).
- Header geometry must match `assets/logo4.svg`.
- The static-site builder must emit exactly one Logo 4 SVG favicon reference on generated pages.
- Do not modify or delete `assets/eye.svg` (Logo 1) or `assets/favicon-logo3.svg` (Logo 3); retain them as historical reference and rollback assets.
- Any proposed change to dot count, dot size, spacing, proportions, colour, centre, ring, or background is a design revision and requires review rather than silently replacing this master.

## 6. Reference files

- `assets/logo4.svg` — canonical static vector master.
- `assets/logo-comparison.svg` — visual comparison of Logos 1, 3 and 4.
- `assets/logo4-preview.html` — multi-size preview.
- `docs/LOGO-HISTORY.md` — design evolution and rationale.
- `assets/eye.svg` — Logo 1 historical artwork.
- `assets/favicon-logo3.svg` — Logo 3 historical artwork.

## 7. Locked design principle

The logo expresses the distinction between an invisible Origin and visible manifestations. The empty centre is intentional and must remain empty. The eight dots symbolize unlimited manifestations; they do not define a finite quantity. Random disappearance changes neither the geometry nor the meaning of the mark.
