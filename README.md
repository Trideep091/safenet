# SafeNet | Scam Detection & Incident Response Platform

**Pause. Verify. Stay Safe.**

SafeNet is an India-focused scam detection and incident-response platform designed to protect people from digital fraud. It helps users identify suspicious messages, phishing links, fraudulent emails, malicious QR codes, deceptive screenshots, and potentially harmful Android applications.

By combining explainable rule-based threat detection with actionable incident-response guidance, SafeNet helps users understand not only whether something looks suspicious, but also what they should do next.

---

## The Problem

Digital fraud is becoming increasingly sophisticated. Scammers exploit urgency, impersonate trusted organizations, and manipulate people into sharing sensitive information or transferring money.

Common examples include:
- Fake bank KYC verification messages.
- UPI payment and cashback scams.
- Fraudulent electricity disconnection alerts.
- Fake job and work-from-home offers.
- Phishing websites and deceptive QR codes.
- Digital arrest and law-enforcement impersonation.
- Malicious Android applications disguised as legitimate services.

Many users recognize a scam only after losing money or sharing confidential information.

**SafeNet aims to move digital fraud protection from reactive awareness to proactive prevention and guided response.**

---

## What SafeNet Does

SafeNet provides multiple analysis capabilities through a unified platform.

### 1. Message & SMS Scam Detection
Analyze suspicious SMS and WhatsApp messages to identify:
- Fake KYC and account-blocking warnings.
- Urgent payment requests.
- Fraudulent lottery and reward claims.
- Fake electricity bill notifications.
- Suspicious phone numbers and embedded links.
- Common social-engineering patterns.

Supports English, Hinglish, Hindi, Bengali, Marathi, and Kannada detection patterns.

### 2. Email Forensics
Inspect suspicious emails by analyzing:
- Sender and Reply-To mismatches.
- Display-name impersonation.
- SPF, DKIM, and DMARC authentication results.
- Misleading hyperlinks.
- Potentially dangerous attachments.
- Suspicious email headers.

Supports pasted email data and `.eml` file analysis.

### 3. URL & Website Risk Analysis
Evaluate suspicious URLs using heuristic checks for:
- Lookalike domains and brand impersonation.
- Punycode and homograph attacks.
- Suspicious top-level domains.
- Raw IP-based URLs.
- Excessive subdomains.
- URL shorteners.
- Suspicious domain structures.

### 4. QR Code Verification
Decode and inspect QR codes using:
- Camera-based scanning.
- QR image uploads.
- UPI payment link analysis.
- Suspicious payment destination indicators.
- Deceptive merchant and payment information.

### 5. Screenshot Analysis
Extract text from screenshots using OCR and analyze the extracted content for suspicious patterns.

Useful for examining:
- Payment screenshots.
- Fraudulent messages.
- Fake customer-support conversations.
- Suspicious advertisements.
- Banking and delivery notifications.

### 6. Android APK Inspection
Perform static inspection of Android APK files without installing or executing them.

Analyze:
- AndroidManifest.xml permissions.
- Accessibility service permissions.
- SMS and contacts access.
- Device administrator capabilities.
- Overlay permissions.
- Suspicious application indicators.
- Potential predatory loan application patterns.

### 7. Incident Response & Recovery
SafeNet does not stop at detection. It provides guidance based on the user's situation.

| User situation | Recommended response |
|---|---|
| Haven't interacted | Avoid clicking, replying, or sharing information. |
| Clicked or shared details | Secure accounts, reset credentials, and contact official service providers. |
| Transferred money | Contact the bank immediately and call India's cybercrime helpline 1930. |

Additional support includes:
- Structured incident report generation.
- Family and community scam-warning messages.
- Official cybercrime reporting resources.

---

## How It Works

1. **Submit:** Paste a message, enter a URL, upload a screenshot, email, QR image, or APK.
2. **Analyze:** SafeNet processes the submitted content using the relevant detection module.
3. **Detect:** The engine evaluates suspicious patterns, metadata, permissions, and other indicators.
4. **Assess:** Receive a risk assessment with the indicators contributing to the result.
5. **Respond:** Get actionable recommendations based on the identified threat and your situation.

---

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | Next.js 14, React 18, TypeScript |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Validation | Pydantic v2 |
| Database | SQLAlchemy 2, SQLite, PostgreSQL support |
| QR Detection | jsQR |
| OCR | Tesseract.js, Pytesseract |
| Configuration | PyYAML |
| Rate Limiting | Redis support, in-memory fallback |
| Testing | Pytest, Pytest-Asyncio |
| Deployment | Docker, Docker Compose, Vercel configuration |

---

## Detection Methodology

SafeNet primarily uses a deterministic, rule-based heuristic detection engine.

The system evaluates known fraud indicators, suspicious patterns, URL structures, email metadata, and Android application permissions.

An optional ONNX classifier interface is included in the architecture but is inactive by default.

SafeNet does not claim that an AI model is responsible for a verdict when the rule-based engine is being used.

For detailed information about detection categories, indicators, and limitations, refer to [MODEL_CARD.md](MODEL_CARD.md).

---

## Project Architecture

```text
                 ┌──────────────────────┐
                 │      SafeNet UI      │
                 │   Next.js + React    │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │    Input Processing  │
                 │                      │
                 │ Messages / URLs      │
                 │ Emails / QR Codes    │
                 │ Screenshots / APKs   │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │    FastAPI Backend   │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │  Detection Services  │
                 │                      │
                 │ Heuristic Rules      │
                 │ URL Analysis         │
                 │ Email Forensics      │
                 │ APK Inspection       │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │   Risk Assessment    │
                 │   & Classification   │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼───────────┐
                 │ Incident Response    │
                 │   & Action Guidance  │
                 └──────────────────────┘
```

---

## Getting Started

### Prerequisites

Make sure you have installed:

- Python 3.11+
- Node.js 18+
- npm
- Git
- Docker Desktop (optional)

### 1. Clone the Repository

```bash
git clone https://github.com/Trideep091/safenet.git

cd safenet
```

### 2. Configure Environment Variables

Create your environment file:

```bash
cp .env.example .env
```

Update the environment variables as required.

Important: Replace the example `SECRET_KEY` and `SALT_SECRET` with strong, randomly generated values before production deployment.

Never commit your `.env` file or expose private credentials.

### 3. Backend Setup

Create a virtual environment:

```bash
python3 -m venv .venv
```

Activate it on macOS/Linux:

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

Start the backend server:

```bash
PYTHONPATH=backend uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Backend will run at:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Make sure the frontend API URL points to the running backend.

---

## Running with Docker

You can start the complete application using Docker Compose.

Build and run:

```bash
docker compose up --build
```

Services:

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:8000 |
| API Documentation | http://localhost:8000/docs |
| Health Check | http://localhost:8000/api/health |

Stop containers:

```bash
docker compose down
```

---

## Testing

Run backend tests:

```bash
PYTHONPATH=backend:. pytest backend/tests/ -v
```

Build the frontend:

```bash
cd frontend
npm run build
```

Run design-rule validation from the repository root:

```bash
python3 qa/lint_design_rules.py
```

---

## Repository Structure

```text
safenet/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── services/
│   │
│   ├── tests/
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── Dockerfile
│
├── rules/
│   └── actions.yaml
│
├── qa/
│   ├── lint_design_rules.py
│   └── design_checklist.md
│
├── .env.example
├── docker-compose.yml
├── MODEL_CARD.md
└── README.md
```

---

## Privacy & Security

SafeNet is designed with privacy-conscious processing in mind.

- Raw message text and email content are not intended to be retained as scan history.
- Domain indicators are protected using keyed HMAC-SHA256 hashing.
- Uploaded APK files are inspected statically and never executed.
- Remote email images and active content are not rendered during analysis.
- API requests are protected with rate limiting.
- Error responses are sanitized to avoid exposing internal stack traces.

For production deployments, configure HTTPS, strong secrets, restrictive CORS policies, and appropriate database access controls.

---

## Important Limitations

SafeNet is an assistance tool, not a guarantee of security.

- A low-risk result does not guarantee that a message or file is legitimate.
- Rule-based detection may miss newly developed scam techniques.
- APK permissions are indicators, not definitive proof of malware.
- OCR accuracy depends on image quality and language.
- Always verify unexpected financial requests through official channels.

If you have lost money to cyber fraud in India:

**Cybercrime Helpline: 1930**

**Official Portal:** https://cybercrime.gov.in/

**Sanchar Saathi:** https://sancharsaathi.gov.in/

---

## Contributing

Contributions are welcome!

1. Fork this repository.
2. Create a new feature branch.
3. Make your changes.
4. Add or update tests.
5. Submit a pull request with a description of your contribution.

Please use synthetic data for security tests and never commit real personal information, credentials, or unredacted incident evidence.

---

## License

No license file is currently included in this repository. All rights are reserved unless a license is added.

---

<p align="center">
  <strong>SafeNet</strong>
  <br/>
  Making digital spaces safer, one verification at a time.
</p>
