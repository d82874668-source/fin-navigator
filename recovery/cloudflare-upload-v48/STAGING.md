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
