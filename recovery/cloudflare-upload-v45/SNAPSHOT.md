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

## Draft homepage improvements (not deployed)

- Added responsive loan-payment and deposit-income calculators to `template.html`.
- Loan calculator inputs: principal, annual interest rate, and term in months; calculates estimated annuity payment, total repayment, and overpayment.
- Deposit calculator inputs: principal, annual interest rate, and term; estimates maturity value and interest using monthly capitalization.
- Includes a clear disclaimer that the calculation is illustrative and actual lender terms may differ.
- Added a sticky-header-aware anchor route and compact mobile layout.
- The calculator is part of the v45 recovery snapshot only. It has **not** been published to production and must not be copied into v36 until the exact production source and Static Assets manifest are recovered and tested.

- Added a catalogue comparison shortlist: visitors can select up to three offers, keep the selection in local storage, compare the published descriptions side by side, remove individual items, or clear the list.
- Comparison is deliberately limited to information already present in each offer record; it does not invent rates, fees, limits, or approval odds. The comparison view reminds visitors to verify full terms with the provider.
- The comparison feature is also draft-only and has **not** been deployed.
