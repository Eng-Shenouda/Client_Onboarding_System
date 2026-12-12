<div align="center">

# ⚡ OnboardX | AI Client Onboarding + FlexiPay (BNPL)

**AI-powered KYC onboarding and a Buy-Now-Pay-Later store platform for FlexiPay, orchestrated end-to-end with n8n.**

[![Workflow Engine](https://img.shields.io/badge/Automation-n8n_Workflows-FF6D5A?style=for-the-badge&logo=n8n&logoColor=white)](#-workflows--integrations-n8n)
[![AI](https://img.shields.io/badge/AI-Gemini_OCR_%2B_Chatbot-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](#-key-features)
[![Hosting](https://img.shields.io/badge/Site-GitHub_Pages-222?style=for-the-badge&logo=github&logoColor=white)](#-deployment)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

### 🔄 Scan store QR → Sign up with ID + selfie → AI verification → Instant credit limit → Buy in instalments

*DEPI graduation project – FlexiPay BNPL case study*

</div>

## 📖 Overview

**OnboardX** replaces manual paperwork with a single automated pipeline. A customer scans a partner store's QR code, creates an account by photographing their national ID and a selfie, and an n8n workflow runs OCR, face matching and risk rules. Low-risk applicants are approved instantly and get a credit limit; borderline cases go to a staff review dashboard.

**FlexiPay** is the BNPL storefront on top of it: 36 partner stores, products with per-product instalment terms, a calculator, orders and digital contracts. The website itself is one static HTML page (GitHub Pages) talking to n8n webhooks, so no separate backend server is needed.

---

## 🏗️ System Architecture

```text
 ┌─────────────────────────┐   HTTPS / JSON    ┌──────────────────────────────┐
 │  FlexiPay website       │ ────────────────▶ │  n8n (webhooks)              │
 │  (GitHub Pages, 1 HTML) │ ◀──────────────── │  /flexipay/api   account API │
 │  customer · staff ·     │                   │  /onboardx/api/submit  intake│
 │  merchant · IT          │                   │  /onboardx/api/ocr     OCR   │
 └─────────────────────────┘                   │  /onboardx/api/admin   admin │
                                               │  /onboardx/api/chat    bot   │
                                               └──────────────┬───────────────┘
                     ┌────────────────────┬───────────────────┼───────────────────┐
                     ▼                    ▼                   ▼                   ▼
              Google Gemini        Google Sheets        Google Drive        Email / Telegram
          (OCR, face check, chat)  (users, apps, cfg)  (ID images, contracts)  (notifications)
```

---

## ✨ Key Features

### 👤 Four roles, one site
| Role | What they get |
| :--- | :--- |
| **Customer** | Browse stores, scan store QR, sign up with ID + selfie, instalment calculator, orders, contracts, multi-device login |
| **Staff** | Review dashboard with role-based access (analyst, compliance, risk manager, ops, admin), decisions, KPIs |
| **Merchant** | Sign up / log in, create a store (brand name, logo, colors) with an auto-generated QR, add / edit / delete products, set price, discount, stock, interest, minimum down payment and maximum tenor per product |
| **IT engineer** | System console: health, architecture and security overview |

### 🤖 AI inside the flow
- **ID OCR + face match** with Gemini during sign-up.
- **Risk rules** → instant approval, manual review, or retake request.
- **Floating chat assistant** (bottom corner of every page) backed by an n8n AI Agent with per-session memory; staff get queue/case-aware answers.

### 💳 FlexiPay BNPL
- Per-product instalment terms (monthly rate, min down payment, max tenor) or the standard plans.
- Live calculator with down-payment and tenor suggestions.
- Digital contract with on-screen signature, printable.

### 📱 QR everywhere
- Each store has its own QR; on desktop the site shows a QR directory, on phone the built-in scanner opens the store.
- **Device linking** (WhatsApp-style): scan a one-time code to sign in on another device; manage linked devices from the account page.

### 🎨 UX
Arabic/English (RTL/LTR), light/dark mode, responsive down to small phones, animated logo, scroll-reveal motion, vector product renders and merchant photo upload.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Workflow Automation** | **n8n** – Webhook, Code, IF/Switch, Google Sheets, Drive, AI Agent nodes |
| **AI** | Google Gemini (OCR, face check, chatbot with window memory) |
| **Front-End** | Vanilla HTML5 / CSS3 / JavaScript (ES6+), single-file build, `qrcode-generator`, `jsQR` |
| **Data** | Google Sheets (Users, Applications, Config, Merchants, ChatLog), n8n static data (merchant stores & sessions) |
| **Hosting** | GitHub Pages (site) + n8n Cloud or self-hosted n8n (Docker) |

---

## 📂 Project Structure

```text
OnboardX/
├── README.md
├── index.html                 # FlexiPay website (single self-contained file)
├── 404.html                   # same file, for direct links
├── demo.html                  # offline demo (no backend, data in the browser)
├── .nojekyll                  # required by GitHub Pages
├── n8n/
│   ├── Account_API_code_v3.js   # paste into the "Account API" Code node
│   ├── Admin_Router_code.js     # paste into "Admin Router & RBAC"
│   ├── ID_Read_Nodes.json       # OCR nodes
│   ├── Contracts_Drive_Nodes.json
│   └── *.json                   # exported workflows
├── selfhost/                  # optional: run n8n on your own machine
│   ├── docker-compose.yml
│   ├── nginx.conf / proxy.inc   # exposes only /webhook/*
│   └── .env.example             # template only – never commit the real .env
└── docs/
    ├── SETUP_AR.md
    └── MIGRATION_AR.md
```

> The page is built from `core.js`, `app.js`, `extra.js`, `chat.js` and `app.css` into one HTML file. Nothing secret lives in client code.

---

## 🔄 Workflows & Integrations (n8n)

| Endpoint | Purpose |
| :--- | :--- |
| `POST /webhook/flexipay/api` | Account API: sign-up/sign-in, devices, orders, contracts, merchant dashboard |
| `POST /webhook/onboardx/api/submit` | Onboarding intake + risk decision |
| `POST /webhook/onboardx/api/ocr` | ID OCR / face check (Gemini) |
| `POST /webhook/onboardx/api/admin` | Staff dashboard (RBAC) |
| `POST /webhook/onboardx/api/chat` | AI assistant (Gemini + memory) |
| `GET  /webhook/flexipay` | Serves the website directly from n8n (optional) |

### How to import into n8n
1. Open n8n (Cloud or self-hosted) → **Workflows → Import from File**.
2. Import the workflow JSON files from `n8n/`.
3. Re-attach credentials: Google Sheets, Google Drive, Gemini (and Telegram / Gmail if used).
4. Paste `Account_API_code_v3.js` into the **Account API** Code node and `Admin_Router_code.js` into **Admin Router & RBAC**.
5. Set `public_base_url` in the **Config** sheet tab to your site URL.
6. **Publish** the workflow, then hard-refresh the site.

---

## ⚙️ Setup & Configuration

### 1. Prerequisites
- An n8n instance (Cloud or Docker) with Google and Gemini credentials.
- A Google Sheet with the tabs used by the workflow (Users, Applications, Config, Merchants, ChatLog).
- A GitHub account for hosting the site.

### 2. Point the site to your n8n
The site is built with your webhook base URL:

```bash
cd site
FP_BASE=https://<your-n8n>/webhook python3 build_site.py
```

The output (`dist/flexipay.html`) is the single file you upload.

### 3. Test end-to-end
1. Open the site → choose a role.
2. As a customer: scan/enter a store code → sign up → check the n8n **Executions** list.
3. As a merchant: create a store, add a product, open it from the customer side.
4. Open the chat button and ask a question.

> **Security:** keep API keys, the ngrok token and `N8N_ENCRYPTION_KEY` in environment variables / n8n credentials only. Never commit `.env`.

---

## 🚀 Deployment

**GitHub Pages:** upload `index.html`, `404.html`, `demo.html`, `.nojekyll` to the repo root → *Settings → Pages → Deploy from branch → main / root*. Open the site in Chrome or Safari (not an in-app browser) so the camera works.

**Free forever option:** self-host n8n Community Edition with the `selfhost/` package (Docker + nginx gate + free static tunnel domain). The n8n Cloud trial lasts only 14 days.

---

## 🧪 Troubleshooting

- **Webhook not triggered:** the workflow must be **Published**; check the URL and CORS.
- **Camera doesn't open:** use GitHub Pages over HTTPS in a real browser; allow camera permission. A photo-upload fallback is built into the scan page.
- **Chat shows a demo answer:** you opened the demo file; the live bot works only when the site talks to n8n.
- **Merchant data missing after changes:** merchant stores live in n8n static data; they are saved only when the workflow runs as *published/production*.
- **Execution quota reached (n8n Cloud):** each webhook call is one execution; use a new account or self-host.

---

## 🗺️ Roadmap

- [x] Role system (customer / staff / merchant / IT)
- [x] Merchant dashboard with per-product instalment terms
- [x] QR device linking and multi-device sessions
- [x] Floating AI assistant
- [ ] Move merchant data from n8n static data to a database (Sheets / Postgres)
- [ ] Real product photo library
- [ ] Payment gateway integration and repayment reminders
- [ ] Admin analytics for stores and defaults

---

## 👥 Team & Support

Built by **Shenouda Romany** and team as the DEPI graduation project. Issues and suggestions are welcome – test against a staging webhook before touching production.
