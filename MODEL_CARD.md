# SafeNet Detection Engine: Model and Rules Card

## 1. Engine Overview
SafeNet operates as a deterministic, rules-based threat scanner designed for high-precision scam detection across Indian digital channels. It evaluates text messages, emails, URLs, QR payloads, screenshots, and Android APK packages.

- Primary Engine: Heuristic Rule Engine (v1.0.0)
- Machine Learning Layer: Pluggable ONNX wrapper interface (inactive by default)
- Supported Languages: English, Hinglish, Hindi (Devanagari), Bengali (Bangla), Marathi, Kannada
- Execution Guarantee: SafeNet never executes uploaded APKs, never renders remote email HTML images, and never downloads remote web page contents.

## 2. Threat Categories and Detection Logic

### Fake KYC Alerts (FAKE_KYC)
- Attack Pattern: Unsolicited warnings claiming bank accounts, netbanking, or PAN/Aadhaar links are expired or suspended.
- Indicators: Matches urgent suspension terms, keywords ("khata block", "kyc pending", "pan link"), and deceptive external links.

### Electricity Bill Disconnection (ELECTRICITY_BILL)
- Attack Pattern: Evening power disconnection threats instructing victims to contact a fake "power officer" telephone number.
- Indicators: Matches "electricity power cutoff tonight", "previous month bill not updated", "contact bijli officer".

### UPI Collect Requests (UPI_COLLECT_FRAUD)
- Attack Pattern: Scammers masquerading as buyers or platforms sending payment collect requests disguised as "cashback" or "refunds", falsely claiming the victim must enter their UPI PIN to receive money.
- Indicators: Matches "enter UPI PIN to receive", "collect request", "cashback reward", deceptive VPA handles.

### Digital Arrest and Agency Impersonation (DIGITAL_ARREST)
- Attack Pattern: Scammers posing as officers from Mumbai Police, Delhi Police, CBI, ED, or Narcotics Control Bureau (NCB), claiming an illegal package was intercepted in Cambodia or Taiwan and ordering the victim to stay on continuous Skype video call.
- Indicators: Matches agency names, "digital arrest", "narcotics parcel", "stay on video call", "non-bailable warrant".

### Parcel Redelivery Fees (PARCEL_DELIVERY)
- Attack Pattern: Fake delivery failure alerts impersonating India Post, Delhivery, or BlueDart requesting small redelivery fees (Rs 25 to Rs 50) to steal debit card credentials.
- Indicators: Matches package numbers, "held at customs", "redelivery fee", deceptive lookalike tracking domains.

### Job and Task Scams (JOB_SCAM)
- Attack Pattern: Fraudulent part-time work-from-home offers promising Rs 3,000 to Rs 8,000 daily for liking YouTube videos or writing Google Maps reviews, leading to prepaid cryptocurrency task fraud.
- Indicators: Matches "part time job", "like youtube video", "daily earn", "telegram task group", "prepaid task".

### Predatory Loan Applications (PREDATORY_LOAN_APK)
- Attack Pattern: Malicious Android APK packages offering instant micro-loans without CIBIL documentation, designed to harvest contacts and photos for extortion.
- Indicators: Static inspection of `AndroidManifest.xml` for `BIND_ACCESSIBILITY_SERVICE`, `RECEIVE_SMS`, `READ_CONTACTS`, `SYSTEM_ALERT_WINDOW`, and DEX text matching for 7-day loan clauses.

### Email Phishing (EMAIL_PHISHING)
- Attack Pattern: Header spoofing, display-name bank impersonation sent from public freemail addresses (e.g. `@gmail.com`), mismatched Reply-To routing, SPF/DKIM authentication failures, and misleading HTML anchor hyperlinks.
- Indicators: RFC 822 header parsing, domain mismatch checks, dangerous attachment extensions (`.apk`, `.exe`, `.html`, `.zip`, `.pdf.exe`).

## 3. Pluggable Machine Learning Interface
SafeNet includes an architectural adapter (`PluggableOnnxClassifier`) for an optional ONNX-based transformer model.
- Default State: INACTIVE. SafeNet ships by default with the deterministic baseline rule engine.
- Honesty Principle: SafeNet explicitly indicates in every scan response whether an ML model is active or whether the baseline rule engine provided the verdict. No false claims of artificial intelligence are generated.

## 4. Privacy and Telemetry Architecture
- No Raw Content Storage: Raw message strings, email bodies, phone numbers, and sender addresses are discarded immediately after evaluation.
- Salted Domain Hashes: Extracted URLs and domains are hashed using HMAC-SHA256 with a private server-side salt, preventing dictionary inversion while enabling aggregate threat metrics.

## 5. Limitations
SafeNet evaluates pattern indicators and known signatures. It does not replace human judgment. Attackers continuously alter phrasing, rotate domain names, and purchase fresh mobile numbers. A "Low Risk" result does not guarantee that a message is genuine. Always verify unexpected alerts using official banking telephone numbers.
