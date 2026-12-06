# FlexiPay · OnboardX

AI-powered digital onboarding and instalment shopping. This is the DEPI graduation project (case study: FlexiPay BNPL).

**Live site:** this repo is hosted on GitHub Pages. The pages call the n8n backend at `https://shenouda2026.app.n8n.cloud/webhook`.

## Pages
| Customers | Platform | Staff |
|---|---|---|
| `#home` deals and stores | `#tour` demo script | `#admin` review desk |
| `#stores` 35 stores · 270 products | `#architecture` system design | `#analytics` KPIs and charts |
| `#calculator` instalment plans | `#security` protection layers and RBAC | `#merchant` store dashboard |
| `#scan` store QR | `#docs` API reference | |
| `#how` how it works | `#system` live health checks | |
| `#track` track by reference + mobile | | |
| `#signup` → `#verify` → `#status` → `#orders` | | |

## Stack
- Static single-page front end: HTML, CSS and JS in one file, no build step needed to host.
- n8n Cloud: 122-node onboarding workflow, plus the Account API workflow.
- Google Gemini: OCR, face match, liveness and document authenticity, each with a fallback model.
- Google Sheets as the database, Google Drive for images, Telegram and Gmail for notifications.

## Modes
- Store catalogue stays hidden until a store QR is scanned (phone scan opens the store on the other signed-in device).
- ID photos: live camera or upload from device. Orders require reading and e-signing an instalment contract.
- On `*.github.io` the site runs live against n8n.
- Add `?demo=1` to run fully offline in the browser with demo data. The staff token in demo mode is `demo-admin`.

All stores, products and people shown are fictional.
