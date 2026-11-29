# Mobile source audit — 29 November 2026

Scope: read-only inspection of the recovered v47 template and the live `/site.css` file. No production code or data was changed.

## Existing responsive foundations

- The page includes `<meta name="viewport" content="width=device-width,initial-scale=1">`.
- The main template contains 2 inline style blocks with approximately 28.4 KB of CSS.
- The inline styles contain 25 responsive media-query blocks, plus the linked `site.css` contains 3 more.
- Breakpoints currently include 1120, 1024, 900, 760, 680, 650, 420, 380 and 360 px.
- The source already includes mobile navigation, one-column calculator layout, compact catalog cards, horizontally scrollable tabs, safe-area insets, reduced-motion handling and horizontal-overflow containment.

## Cleanup opportunities

- Mobile rules are distributed across many inline style blocks and overlap at 760, 420 and 380 px.
- Several selectors are overridden more than once (notably navigation, catalog grid, card layout, modal/sheet and comparison dock).
- Some mobile-specific overrides use `!important`, which makes later changes harder to reason about.
- The CSS has both `100vh` and `100dvh` sizing rules; modern mobile browsers handle `dvh` better when browser chrome expands/collapses, but the fallback order should be checked.
- The catalog deliberately changes from two columns at 560–760 px to one column below 560 px; this should be validated on real device widths.

## Verification status

A first real browser screenshot was captured from the isolated preview at 390 × 844 CSS pixels (mobile emulation, touch enabled). The top fold rendered without horizontal overflow: the header controls fit on one row, the hero heading and search field fit inside the card, and the credit calculator begins below the hero. The cookie-consent panel overlays the lower viewport as designed and obscures part of the calculator until a choice is made. This is a single-width, top-fold check only; it does not establish that every mobile screen or interaction has been verified.

## Recommended next implementation

1. Consolidate the scattered mobile overrides into a single, ordered responsive section while preserving desktop rules.
2. Verify 390 px (iPhone class), 360 px (compact Android), 430 px (large phone), 768 px (tablet portrait), and a foldable inner display width.
3. Check navigation, search, card actions, calculators, comparison dock, modal sheets, cookie banner, and footer.
4. Re-test all image paths separately; responsive CSS cannot repair missing static assets.

Production remains on version 46. Do not deploy a replacement until the static asset manifest is restored and a complete candidate passes visual and functional checks.


## Isolated preview available

A separate no-admin preview Worker is available at https://finnavigator-preview.d82874668.workers.dev/ . It serves the recovered CSS and corrected theme JavaScript directly from the Worker, displays the 60 active offers, and includes the /about route. It has no static-assets binding, so the missing local image files still appear as unavailable. The preview is excluded from indexing.

The Cloudflare Browser Rendering screenshot API was available for one 390 × 844 preview capture. Additional viewport captures were rate-limited, so 360 px, 430 px, tablet, foldable and desktop checks remain outstanding. The screenshot confirms the initial mobile fold is structurally sound, but the full responsive audit and interactive flows still need testing.
