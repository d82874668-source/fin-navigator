# Admin responsive patch (draft)

Updated `admin.html` with an additional responsive pass for:
- foldable inner screens and compact tablets (720–900 CSS px): two-column offer list/editor layout;
- narrow tablet widths (681–719 px): stacked layout;
- phones (up to 680 px): safe-area-aware horizontal containment and bottom controls;
- very narrow phones (up to 380 px): tighter spacing and full-width form actions;
- short landscape screens: reduced list height and compact login spacing.

## Validation

- HTML file fetched back from GitHub after commit.
- CSS braces checked: balanced; no negative nesting depth.
- Viewport meta tag retained.
- Existing scripts retained.

## Deployment status

**Not deployed.** This edit is based on the archived latest-uploaded Worker snapshot v45, not the active production Worker v36. Do not copy this file into production until it has been reconciled with v36, the Cloudflare Static Assets binding/configuration has been preserved, and visual tests have passed on real devices.
