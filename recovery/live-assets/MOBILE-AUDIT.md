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

Historical status at the time of this original audit: production was on version 46. This was superseded on 29 November 2026 by production versions 51 and 52. Version 51 restored Worker-served CSS/JS and safe image fallbacks; version 52 added the mobile finishing changes recorded below.


## Isolated preview available

A separate no-admin preview Worker is available at https://finnavigator-preview.d82874668.workers.dev/ . It serves the recovered CSS and corrected theme JavaScript directly from the Worker, displays the 60 active offers, and includes the /about route. It has no static-assets binding, so the missing local image files still appear as unavailable. The preview is excluded from indexing.

The Cloudflare Browser Rendering screenshot API was available for one 390 × 844 preview capture. Additional viewport captures were rate-limited, so 360 px, 430 px, tablet, foldable and desktop checks remain outstanding. The screenshot confirms the initial mobile fold is structurally sound, but the full responsive audit and interactive flows still need testing.


## Browser viewport checks — 29 November 2026

Cloudflare Browser Rendering was used for real Chromium screenshots of the isolated preview:

| Viewport | Check | Result |
|---|---|---|
| 390 × 844 | Mobile top fold | Header controls fit on one row; hero, search and stats fit; calculator begins below the hero. |
| 360 × 800 | Compact phone top fold | Header and hero fit; calculator title wraps cleanly; no horizontal overflow visible. |
| 768 × 1024 | Tablet portrait top fold | Desktop-style header and two-column calculator render; hero and search fit the available width. |
| 430 × 932 | Large-phone top fold | Header, hero and search fit; calculator fields remain readable in a two-column row; cookie panel overlays the lower part of the viewport. |
| 390 × 844 | Catalog section | Category tabs scroll horizontally; sort control fits; first offer card, disclosure and action buttons fit the viewport. |

The cookie-consent panel intentionally overlays the bottom of the initial viewport until the visitor makes a choice. The catalog screenshot hid that panel only for inspection.

A safe fallback was added to the preview's `/site.js`: if an offer image fails, the broken image is hidden and the existing CSS finance-card illustration is shown instead. It also checks for images that had already failed before the deferred script ran. This is a visual fallback only; it does not restore the original 37 image files or change offer records. The updated preview Worker was deployed separately from production.

Additional 430 px, 820 px, 1024 px and desktop viewport checks, plus interactive calculator/modal/menu tests, remain outstanding. Browser Rendering rate limits interrupted repeated screenshot captures, so the table above records only viewports actually captured.


A forced image-error test was also captured at 390 × 844 on the isolated preview. The missing image element and its alt text are hidden; the existing CSS finance-card illustration appears cleanly in the same image area. This verifies the visual fallback path, not recovery of the original image files.


The 390 px mobile navigation was also opened in Chromium: the menu drops below the header, displays all eight links in a scrollable panel, and stays within the viewport width. A separate modal-sheet screenshot was attempted but rate-limited; modal behavior remains unverified.


## Production mobile finishing — 29 November 2026

Production is now on Worker version 52 (100% traffic).

Changes in v52:
- Replaced the delayed mobile-menu state check with a deterministic open/close controller.
- Escape closes the mobile menu and returns keyboard focus to the menu button.
- Added visible keyboard-focus outlines for the menu button and navigation links.
- The cookie-consent panel now respects the bottom safe area on mobile devices and stays within the available dynamic viewport height.
- Compact widths at or below 380 px receive tighter header spacing and vertically stacked consent actions.
- Disabled smooth scrolling when the visitor requests reduced motion.

Preserved resources:
- `ADMIN_PASSWORD` secret binding
- `OFFERS` KV namespace
- `STATS` Durable Object namespace and SQLite export

Post-deploy checks:
- Latest production deployment points to v52 at 100%.
- Homepage still renders 60 offers and 20 categories.
- `/site.css?v=52` and `/site.js?v=52` return content.
- `/admin` continues to serve the admin interface.

Image status is unchanged: the 37 original offer-card image files remain unavailable and are represented by the existing safe fallback; no unrelated retained KV images were substituted. A full interactive browser run was not completed in this pass, so the previously documented Chromium viewport checks remain the visual baseline rather than a fresh end-to-end confirmation of every device width.
