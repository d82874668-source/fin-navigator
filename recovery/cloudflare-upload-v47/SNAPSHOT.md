# Cloudflare upload v47 — source backup

Captured from the latest uploaded Worker script content on 2026-11-29. This is a source snapshot of the v47 candidate, not a complete production backup.

Files:
- `worker.js` — Worker entrypoint (99,029 characters)
- `template.html` — main page template (56,586 characters)
- `admin.html` — admin interface (44,029 characters)

Important state:
- Production remains Worker version 46 at 100% traffic.
- Version 47 is an uploaded candidate only; it is not deployed.
- The v47 upload used an empty static asset manifest. It must not be deployed as-is.
- This source snapshot does not include the static asset files, KV contents, Durable Object data, secrets, or other external state.
- The active offer records remain in the OFFERS KV namespace and were separately inventoried in `../live-assets/OFFER-IMAGE-INVENTORY.md`.
- Do not use `keep_assets: true` as a recovery assumption without verifying which previously uploaded asset set Cloudflare will retain.

Recovery rule: preserve version 46 in production until all required static assets and bindings have been restored and a complete candidate has been tested.
