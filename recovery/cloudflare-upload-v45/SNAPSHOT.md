# Cloudflare source snapshot — latest uploaded version v45

Captured from the Cloudflare Worker download endpoint on 2026-11-29.

- Latest uploaded Worker version at capture time: **v45** (`c4d75ece-7a5b-4a64-b1a7-297526e9d7c4`).
- This is **not** the active production version. Production traffic was verified at **v36** (100%).
- Files in this folder are a complete extraction of the latest uploaded Worker bundle and its two embedded HTML templates. They are retained for recovery/reference only.
- Do not deploy these files as production without review and testing.
- This snapshot does not include Cloudflare Static Assets, KV contents, Durable Object data, or the source code for active production v36.
- A basic automated scan found no obvious hard-coded password, API token, or private key patterns. This is not a full security audit.

Files:
- `worker.js` — bundled Worker code
- `template.html` — page template
- `admin.html` — admin panel template
