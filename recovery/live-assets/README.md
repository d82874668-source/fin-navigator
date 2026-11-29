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
