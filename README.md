<div align="center">

# ⚡ OnboardX | Intelligent Client & Employee Onboarding + FlexiPay

**An end-to-end automated onboarding and billing platform combining smart intake flows, FlexiPay checkout, and n8n workflow orchestration—engineered to eliminate manual bottlenecks and deliver a seamless onboarding experience.**

[![Workflow Engine](https://img.shields.io/badge/Automation-n8n_Workflows-FF6D5A?style=for-the-badge&logo=n8n&logoColor=white)](#workflows--integrations-n8n)
[![Checkout Flow](https://img.shields.io/badge/Billing-FlexiPay_Checkout-00C853?style=for-the-badge&logo=stripe&logoColor=white)](#flexipay-checkout-experience)
[![Architecture](https://img.shields.io/badge/Architecture-Event--Driven_Pipeline-0078D4?style=for-the-badge&logo=githubactions&logoColor=white)](#core-architecture)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

---

### 🔄 **Automated Intake → FlexiPay Billing → n8n Orchestration → Instant Provisioning**

</div>

## 📖 Overview

**OnboardX** unifies fragmented onboarding steps into a single, automated, event-driven system. Instead of relying on manual follow-ups, disconnected spreadsheets, and delayed billing checks, **OnboardX** connects user intake, **FlexiPay** payment/plan selection, and **n8n** automation workflows into one cohesive pipeline.

Whether onboarding new clients, subscribers, or team members, the platform validates data, handles checkout states, triggers downstream notifications and records, and keeps teams in sync with minimal manual intervention.

---

## 🏗️ System Architecture & Data Flow

```text
+---------------------------+     Webhook / Form Payload     +---------------------------+
|                           | -----------------------------> |                           |
|   Onboarding & Intake UI  |                                |    n8n Automation Engine  |
|                           | <----------------------------- |                           |
+---------------------------+     Status / Redirects / API     +-------------+-------------+
                                                                              |
                              +-----------------------------------------------+-----------------------------------------------+
                              |                                               |                                               |
                              v                                               v                                               v
               +--------------+--------------+                 +--------------+--------------+                 +--------------+--------------+
               |                             |                 |                             |                 |                             |
               |   FlexiPay Checkout Flow    |                 |  CRM / Database / Sheets    |                 |  Email / Alerts / Provision |
               |                             |                 |                             |                 |                             |
               +-----------------------------+                 +-----------------------------+                 +-----------------------------+
```

---

## ✨ Key Features

### 1️⃣ End-to-End Automated Onboarding
- **Structured Intake Capture:** Collects essential user/client details and validates required fields before processing.
- **Event-Driven Triggers:** Connects form submissions and **FlexiPay** checkout events directly to **n8n** webhooks.
- **Automated Provisioning & Updates:** Updates records, dispatches onboarding instructions, and notifies internal stakeholders automatically.

### 2️⃣ FlexiPay Checkout Experience
- **Transparent Plan & Order Summary:** Presents selected plans, billing terms, and totals clearly prior to submission.
- **Client-Side Validation & States:** Handles input checks, loading indicators, confirmation views, and error feedback cleanly.
- **Seamless Backend / n8n Handoff:** Forwards customer and payment metadata reliably to trigger post-checkout automation.

### 3️⃣ Modular n8n Automation Workflows
- **Data Normalization & Routing:** Sanitizes payloads and routes execution paths (`IF` / `Switch`) by plan tier, status, or user type.
- **Multi-Service Integrations:** Connects webhooks, HTTP APIs, databases/spreadsheets, email services, and messaging channels.
- **Observability & Error Handling:** Uses **n8n** execution logs and error branches to inspect payloads and recover from failures.

---

## 🛠️ Tech Stack & Components

| Category | Technologies & Tools |
| :--- | :--- |
| **Workflow Automation** | **n8n** (Webhooks, HTTP/API Nodes, Conditional Logic, JSON Transformations) |
| **Checkout & Billing** | **FlexiPay** Checkout UI, State & Validation Logic, Payment Event Webhooks |
| **Front-End Layer** | HTML5, CSS3, JavaScript (ES6+) |
| **Data & Integrations** | REST APIs, JSON Payloads, Databases / Sheets / CRM / Notifications |
| **Configuration & Ops** | Environment Variables (`.env`), Webhook Endpoints, Execution Monitoring |

---

## 📂 Project Structure

```text
OnboardX/
│
├── README.md                  # Comprehensive project documentation
├── flexipay/                  # FlexiPay checkout interface & client logic
│   ├── index.html             # Checkout layout & order summary structure
│   ├── styles.css             # Styling, responsive layout & UI states
│   └── app.js                 # Form validation, payment flow & webhook dispatch
├── n8n/                       # Exported n8n workflow definitions
│   └── *.json                 # Intake, FlexiPay & onboarding automation workflows
└── config/                    # Configuration templates & environment examples
    └── .env.example           # Sample webhook URLs & environment settings
```

> *Note: Update folder or file names in the tree above to match your exact local repository layout if any files were organized differently.*

---

## 🔄 Workflows & Integrations (n8n)

### Core Automation Pipeline
1. **Webhook Trigger:** Listens for incoming JSON payloads from the onboarding form or **FlexiPay** checkout flow.
2. **Validation & Formatting:** Cleans strings, normalizes fields, and verifies required attributes.
3. **Conditional Branching:** Routes records based on payment status (`paid`, `pending`, `failed`), package tier, or onboarding type.
4. **External Actions:**
   - Creates or updates customer/onboarding records in your database, sheet, or CRM.
   - Sends welcome messages, confirmations, or setup details.
   - Alerts the operations/sales team with key onboarding details.
5. **Error Capture:** Routes failed runs or malformed payloads for inspection and safe replay.

### How to Import into n8n
1. Open your **n8n** dashboard (Cloud or self-hosted).
2. Go to **Workflows** → **Import from File**.
3. Select the exported `.json` file(s) from `n8n/`.
4. Attach your credentials and update any environment/endpoint values.
5. Test with sample payloads and toggle the workflow to **Active**.

---

## ⚙️ Setup & Configuration

### 1. Prerequisites
- Active **n8n** instance (n8n Cloud, Docker, or Node).
- Local web server or static host (e.g., VS Code Live Server, `npx serve`, or Python `http.server`) for serving the frontend/FlexiPay files.
- Credentials for target integrations (email, database/CRM, messaging, or payment gateway).

### 2. Configure Webhooks & Environment
Copy `.env.example` (where applicable) and configure your endpoints:

| Setting / Variable | Purpose | Example |
| :--- | :--- | :--- |
| `N8N_ONBOARDING_WEBHOOK_URL` | Receives initial onboarding intake data | `https://n8n.yourdomain.com/webhook/onboardx-intake` |
| `N8N_FLEXIPAY_WEBHOOK_URL` | Receives FlexiPay checkout & payment events | `https://n8n.yourdomain.com/webhook/flexipay-checkout` |
| `SUCCESS_REDIRECT_URL` | Destination after successful checkout/onboarding | `https://yourdomain.com/success` |
| `CANCEL_REDIRECT_URL` | Destination if checkout is cancelled | `https://yourdomain.com/cancel` |

> **Security Best Practice:** Keep live API keys, tokens, and production secrets in environment variables or n8n credentials—never hardcode them in public client code.

### 3. Test End-to-End
1. Activate your **n8n** workflow (or listen on the **Test URL**).
2. Point the **FlexiPay** / intake script to your **n8n** webhook URL.
3. Submit a test entry and verify both the UI state and the **n8n Executions** output.

---

## 🧪 Troubleshooting & Best Practices

- **Webhook Not Triggered:** Confirm the **n8n** workflow is **Active** (or using the active **Test URL**), check for typos in the webhook URL, and verify CORS/network accessibility.
- **Duplicate Submissions:** Disable the submit button during in-flight requests and enforce deduplication/idempotency checks inside **n8n**.
- **Access & Billing Alignment:** Confirm verified payment/completion status before granting full access or sending final credentials.
- **Debugging Failures:** Inspect node-by-node input/output JSON inside **n8n → Executions**.

---

## 🗺️ Roadmap

- [ ] Multi-step progress indicator across intake, **FlexiPay**, and provisioning
- [ ] Retry policies and dead-letter logging for external API failures
- [ ] Admin summary view for onboarding & payment tracking
- [ ] Expanded payment methods and localization support

---

## 🤝 Contributing & Support

Suggestions, workflow improvements, and issue reports are always welcome. If you extend **OnboardX** with new **n8n** nodes or **FlexiPay** features, test against a staging webhook first and keep configuration examples updated.
