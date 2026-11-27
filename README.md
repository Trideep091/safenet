# SafeNet: Scam Detection and Incident Response Platform

SafeNet is a mobile-first scam verification and emergency incident-response Progressive Web App (PWA) designed for Indian digital users. It combines deterministic heuristic threat analysis with clear, category-specific recovery steps so citizens know how to respond before clicking links, entering credentials, or transferring money.

SafeNet is an open public-interest utility. There is no pricing, no paid subscription tiers, and no advertisements.

---

## 1. Supported Input Channels

1. **SMS and WhatsApp Analysis:** Detects prevalent Indian scam vectors including fake electricity bill disconnections, fraudulent bank KYC warnings, UPI collect requests disguised as rewards, India Post customs fees, CBI/police digital arrest threats, part-time job task fraud, and lottery claims across English, Hinglish, Hindi, Bengali, Marathi, and Kannada.
2. **Dedicated Email Forensics:** Analyzes pasted email headers or uploaded RFC 822 `.eml` files. Flags sender and Reply-To domain mismatches, display-name spoofing (e.g. claiming to be State Bank of India from a `@gmail.com` address), SPF/DKIM/DMARC authentication failures, deceptive HTML anchor links where visible text differs from the real href target, and dangerous executable/script attachments (`.apk`, `.exe`, `.html`, `.zip`, `.pdf.exe`). Never opens remote content or executes attachments.
3. **URL and Domain Heuristics:** Evaluates links against an official allowlist (`.gov.in`, `.nic.in`, `.sbi`, major banks), checks for punycode homographs (`xn--`), raw IP addresses, excessive subdomains, link shorteners, suspicious TLDs (`.xyz`, `.top`, `.cam`, `.work`), and lookalike brands targeting Indian banking and UPI infrastructure.
4. **QR Code Verification:** Decodes QR codes directly in the browser via `jsQR` through camera scanning or image upload. Analyzes UPI deep links (`upi://pay`) for deceptive merchant names, disguised collect requests, and suspicious amounts.
5. **Screenshot OCR:** In-browser client-side OCR using Tesseract.js for instant text extraction from mobile screenshots, backed by an optional server-side OCR endpoint that returns explicit status if system Tesseract is unavailable.
6. **Android APK Static Inspection:** Safely unpacks APK packages as zip archives to inspect `AndroidManifest.xml` permissions (`BIND_ACCESSIBILITY_SERVICE`, `RECEIVE_SMS`, `READ_CONTACTS`, `SYSTEM_ALERT_WINDOW`, `BIND_DEVICE_ADMIN`) and binary strings for predatory loan clauses. Never executes or installs the package.

---

## 2. Emergency Incident Response Matrix

SafeNet reads ordered action guidance from `rules/actions.yaml`, keyed by Threat Category x Risk Level x User Intervention State:

- **State 1 (I have not acted):** Preventative instructions. Do not click links, do not call numbers provided in the message, and report the sender phone number on Sanchar Saathi (Chakshu) to disconnect scam lines.
- **State 2 (I clicked or entered details):** Rapid credential protection. Immediate instructions to reset UPI PIN, change netbanking passwords, freeze netbanking access via official bank customer care, and monitor incoming SMS for unauthorized OTP requests.
- **State 3 (I transferred money):** Golden hour financial emergency protocols:
  - **National Cyber Crime Helpline: Dial 1930 immediately.** Calling within 2 to 3 hours allows financial institutions to freeze recipient transit accounts before funds are withdrawn.
  - **National Cyber Crime Portal:** https://cybercrime.gov.in
  - **Telecom Scam Reporting (Chakshu):** https://sancharsaathi.gov.in
  - **Official Bank Escalation:** Contact bank using only the number printed on debit cards or verified apps, never numbers from suspect messages.
  - **Complaint Generator:** Generates a structured incident text file ready for copy-pasting into official police portals.
  - **WhatsApp Alert Helper:** Formats non-alarmist warning text to protect family members from similar campaigns.

---

## 3. Strict Design and Accessibility System

SafeNet strictly adheres to a calm, trustworthy public-service design specification:

- **Color Palette:** Warm off-white paper background (`#F3EFE6`), paper card surface (`#FAF8F5`), near-black ink text (`#1C1B18`), and single deep forest green brand color (`#1F4D3A`).
- **Accessible Risk Scale:** Muted earthy indicators meeting WCAG AAA contrast for verdicts:
  - Low Risk: `#2F6B4F` with ShieldCheck icon
  - Medium Risk: `#9A6A0B` with WarningCircle icon
  - High Risk: `#B04A12` with WarningDiamond icon
  - Critical Risk: `#8E1B1B` with WarningOctagon icon
  - Visual meaning is never communicated by color alone: each risk state carries a distinct icon shape and text label.
- **Typography:** Source Serif 4 (headings), IBM Plex Sans (body and UI), IBM Plex Mono (technical codes and scores), with Noto Sans Devanagari, Bengali, and Kannada fallbacks.
- **Surfaces and Layout:** Flat solid colors only: no drop shadows, no glassmorphism, no backdrop blur, no gradients, and no colored left stripes. 1px solid borders with tight 2px to 4px corners.
- **Iconography:** `@phosphor-icons/react` at regular weight only. Zero emojis anywhere in UI or documentation.

---

## 4. Privacy and Cryptographic Protections

- **Zero Raw Text Logging:** Raw messages, emails, phone numbers, and recipient addresses are never stored in the database or written to disk.
- **Salted HMAC Domain Hashes:** Domain names are hashed using HMAC-SHA256 with a private server-side secret key (`SALT_SECRET`). This prevents rainbow-table dictionary inversion while enabling aggregate threat metrics.

---

## 5. Technology Stack

- **Backend:** Python 3.11, FastAPI, Pydantic v2, SQLAlchemy 2 (async), aiosqlite / PostgreSQL, PyYAML.
- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, `@phosphor-icons/react`, jsQR, Tesseract.js, Recharts.
- **PWA Shell:** Web app manifest and offline caching service worker.
- **Containerization:** Multi-stage Dockerfiles and `docker-compose.yml`.

---

## 6. Local Development Setup

### Backend Setup
```bash
# Create and activate virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

# Run backend test suite
PYTHONPATH=backend:. pytest backend/tests/ -v

# Run backend development server
PYTHONPATH=backend uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Run frontend build verification
npm run build

# Start Next.js development server
npm run dev
```

### Design Rule Linter
To verify that no em dashes, emojis, forbidden fonts, or unauthorized CSS styles exist in the codebase:
```bash
python3 qa/lint_design_rules.py
```

---

## 7. Running with Docker Compose

Run the entire application stack from a clean checkout with a single command:

```bash
docker compose up --build
```

- SafeNet Web Application: http://localhost:3000
- SafeNet Backend API: http://localhost:8000
- API Documentation (Swagger): http://localhost:8000/docs
- Health Check: http://localhost:8000/api/health

---

## 8. License & Public Interest Notice
SafeNet is open-source public service software developed for citizen defense against cyber fraud.
