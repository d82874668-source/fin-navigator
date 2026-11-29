# Isolated Finnavigator preview — 29 November 2026

Preview URL: https://finnavigator-preview.d82874668.workers.dev/

This is a separate Worker named `finnavigator-preview`, created only to validate source-level fixes without changing the production Worker.

## What is included

- The same current HTML template and active offer data from the OFFERS KV binding.
- Restored `/site.css` and `/site.js` responses served directly by the Worker, so the preview does not depend on the missing static asset files.
- `/about`, `/robots.txt`, and `/sitemap.xml` routes.
- A valid theme-toggle script (the previous recovered JS contained HTML-escaped ampersands).
- `/admin` and all `/api/admin/*` routes intentionally return 404.
- No `ADMIN_PASSWORD` secret and no Durable Object binding.
- The preview has no static-assets binding; missing `/img/*.webp` paths remain unavailable.

## Search indexing and access

- `robots.txt` disallows all crawling.
- HTML responses include `X-Robots-Tag: noindex, nofollow`.
- The preview is publicly reachable by URL, but it is not the production domain and receives no production traffic.
- The preview has no admin secret. All `/api/admin/*` routes are blocked before their handlers, so they cannot mutate the production OFFERS KV binding.

## Verified checks

- Homepage renders and displays 60 offers / 20 categories.
- `/site.css` returns the recovered stylesheet.
- `/site.js` returns the corrected theme-toggle script.
- `/about` returns the project page.
- `/robots.txt` disallows crawling.
- `/admin` returns 404.

## Important

This preview is not a replacement for production and should not be used as the permanent public site. It is a safe test copy for inspection. Production `finnavigator.d82874668.workers.dev` remains on version 46 at 100% traffic. Do not deploy the v47/v48 candidates until the static asset situation and the original image set have been resolved.


## Latest preview update

- Latest preview deployment ID: `9eaef512-4e1f-4c68-8b85-d186de676527` (100% of preview traffic).
- `/site.js` now catches image-load errors, hides broken images, and inserts the existing CSS-based finance-card illustration. It also scans for images that failed before the deferred script ran.
- This is only a presentation fallback. The original 37 local offer images remain missing and no offer records were edited.
- The update was deployed only to `finnavigator-preview`; production was not changed.
- The preview continues to have only the read-only `OFFERS` KV binding. `/admin` and `/api/admin/*` return 404; no admin password or statistics Durable Object is bound.

## Browser checks

Captured Chromium screenshots at 390 × 844, 360 × 800, and 768 × 1024, plus a 390 px catalog view. The header, hero, search, calculator start, tablet calculator columns, horizontal category tabs, and first offer card fit their viewports. Additional widths and interaction tests remain outstanding because the screenshot API rate-limited repeated captures.
