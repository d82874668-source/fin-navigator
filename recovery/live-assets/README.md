# Live asset recovery

This folder contains assets recovered from the currently active Financial Navigator Worker (production v46).

- `site.css` — recovered from the live `/site.css` endpoint.
- `site.js` — recovered from the live `/site.js` endpoint.
- `IMAGE-RECOVERY.md` — inventory of the 37 unique local image paths referenced by active offers; all were checked and returned HTTP 404 on 2026-11-29.

Important:
- Production remains on version 46.
- Version 47 is an un-deployed candidate and was uploaded with an empty static-asset manifest.
- Do not deploy v47 as-is.
- Cloudflare's asset upload session requests new CSS/JS bytes (the recovered files are not automatically re-used by hash).
- Uploading asset bytes requires the short-lived upload JWT as an Authorization header. The available Cloudflare API wrapper does not expose custom request headers; a direct upload attempt returned Unauthorized. No assets were changed by that failed attempt.
- The OFFERS KV namespace still contains 60 active offer records. Four user-uploaded WebP images are retained as byte arrays in KV under `img:<uuid>`; the current offer list references one of them at `/img-u/bacfd5f6-0244-4f5f-8022-924a71cc3a68`. The remaining local `/img/*.webp` files are missing from the live asset store.


Additional findings from the 2026-11-29 recovery work:

- The production HTML references `/site.css` and `/site.js`, but both paths currently return 404 on production. A separate preview Worker now serves the recovered stylesheet and corrected theme-toggle script directly from Worker code.
- The recovered `site.js` contained HTML-escaped `&amp;&amp;` operators. The GitHub copy has been corrected to valid JavaScript.
- A Cloudflare-edge ranged-GET check found 4 of the 13 external offer-image URLs currently return usable image content; 9 are blocked or unavailable from the edge. See `OFFER-IMAGE-INVENTORY.md`.
- A separate no-admin, no-Durable-Object preview Worker is available at https://finnavigator-preview.d82874668.workers.dev/ for inspection. It is not production and has no static image assets.
- The preview has `noindex` response headers and `robots.txt` disallows crawling. The admin page returns 404.
- Browser viewport automation could not be run because the connected browser services have no available credits. Mobile status remains a source-level review, not a verified visual test.
