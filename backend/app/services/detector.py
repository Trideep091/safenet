import logging
from typing import Dict, Any, List, Optional
from urllib.parse import urlparse

from app.services.url_analyzer import extract_urls, analyze_urls, analyze_single_url
from app.services.text_analyzer import TextScamAnalyzer
from app.services.email_analyzer import EmailScamAnalyzer
from app.services.apk_analyzer import SafeApkInspector
from app.services.onnx_classifier import PluggableOnnxClassifier
from app.services.action_engine import ActionEngine
from app.core.security import hash_domain_salted

logger = logging.getLogger(__name__)


class ScamDetector:
    """Unified detector coordinating text, URL, email, QR, and APK threat analysis."""

    def __init__(self, action_engine: Optional[ActionEngine] = None):
        self.text_analyzer = TextScamAnalyzer()
        self.email_analyzer = EmailScamAnalyzer()
        self.apk_inspector = SafeApkInspector()
        self.onnx_classifier = PluggableOnnxClassifier()
        self.action_engine = action_engine or ActionEngine()

    def _determine_risk_level(self, score: int) -> str:
        """Map numerical threat score to categorical risk level."""
        if score >= 75:
            return "critical"
        elif score >= 50:
            return "high"
        elif score >= 25:
            return "medium"
        return "low"

    def analyze(
        self,
        input_type: str,
        content: str,
        email_metadata: Optional[Dict[str, Any]] = None,
        user_state: str = "not_acted"
    ) -> Dict[str, Any]:
        """Analyze message, URL, QR, or email content and return verdict with actionable guidance."""
        input_type = (input_type or "text").lower().strip()
        user_state = (user_state or "not_acted").lower().strip()

        indicators: List[str] = []
        reason_codes: List[str] = []
        extracted_domains: List[str] = []
        domain_hashes: List[str] = []
        language = "en"
        category = "OTHER"
        total_score = 0

        # Branch by input type
        if input_type == "url":
            raw_url = content.strip()
            url_res = analyze_single_url(raw_url)
            total_score = url_res["score"]
            indicators.extend(url_res.get("indicators", []))
            
            if url_res.get("domain") and url_res["domain"] != "upi://pay":
                extracted_domains.append(url_res["domain"])
                domain_hashes.append(hash_domain_salted(url_res["domain"]))

            if url_res.get("impersonated_brand"):
                category = "FAKE_BANK_LINK"
            elif raw_url.startswith("upi://"):
                category = "MALICIOUS_QR"
            elif total_score >= 50:
                category = "FAKE_BANK_LINK"
            else:
                category = "OTHER"

        elif input_type == "qr":
            raw_payload = content.strip()
            if raw_payload.startswith("upi://"):
                url_res = analyze_single_url(raw_payload)
                total_score = max(url_res["score"], 30)
                indicators.extend(url_res.get("indicators", []))
                category = "MALICIOUS_QR"
            else:
                # Could be a URL or text
                urls = extract_urls(raw_payload)
                if urls:
                    url_analysis = analyze_urls(urls)
                    total_score = url_analysis["max_score"]
                    indicators.extend(url_analysis.get("indicators", []))
                    for u_item in url_analysis.get("results", []):
                        if u_item.get("domain") and u_item["domain"] != "upi://pay":
                            extracted_domains.append(u_item["domain"])
                            domain_hashes.append(hash_domain_salted(u_item["domain"]))
                    category = "MALICIOUS_QR" if total_score > 30 else "OTHER"
                else:
                    text_res = self.text_analyzer.analyze(raw_payload)
                    total_score = text_res["score"]
                    category = "MALICIOUS_QR"
                    language = text_res["language"]

        elif input_type == "email":
            # Email analysis: text content and optional email_metadata
            meta = email_metadata or {}
            email_res = self.email_analyzer.analyze_fields(
                subject=meta.get("subject", ""),
                from_header=meta.get("from", meta.get("from_header", "")),
                reply_to_header=meta.get("reply_to", meta.get("reply_to_header", "")),
                return_path_header=meta.get("return_path", meta.get("return_path_header", "")),
                auth_results_header=meta.get("auth_results", meta.get("auth_results_header", "")),
                received_headers=meta.get("received", []),
                body_text=content,
                body_html=meta.get("body_html", ""),
                attachment_names=meta.get("attachment_names", [])
            )
            total_score = email_res["score"]
            indicators.extend(email_res.get("indicators", []))
            category = email_res.get("category", "EMAIL_PHISHING")
            
            # Text cues in body
            text_res = self.text_analyzer.analyze(content)
            if text_res["score"] > 30:
                total_score = min(total_score + (text_res["score"] // 3), 100)
                if text_res["category"] != "OTHER":
                    category = text_res["category"]
            language = text_res["language"]

            # Extracted domains
            for u in email_res.get("extracted_urls", []):
                try:
                    d = urlparse(u if u.startswith(("http://", "https://")) else f"http://{u}").netloc.split(":")[0].lower()
                    if d:
                        extracted_domains.append(d)
                        domain_hashes.append(hash_domain_salted(d))
                except Exception:
                    pass

        else:
            # Default input_type == 'text' (SMS, WhatsApp, plain text)
            text_res = self.text_analyzer.analyze(content)
            language = text_res["language"]
            category = text_res["category"]
            base_text_score = text_res["score"]

            # Extract and analyze URLs
            urls = extract_urls(content)
            url_score = 0
            if urls:
                url_analysis = analyze_urls(urls)
                url_score = url_analysis["max_score"]
                indicators.extend(url_analysis.get("indicators", []))
                for u_item in url_analysis.get("results", []):
                    if u_item.get("domain") and u_item["domain"] != "upi://pay":
                        extracted_domains.append(u_item["domain"])
                        domain_hashes.append(hash_domain_salted(u_item["domain"]))

            # Combine text and URL scores
            if base_text_score > 0 and url_score > 0:
                total_score = min(base_text_score + (url_score // 2), 100)
            elif url_score > 0:
                total_score = url_score
            else:
                total_score = base_text_score

            if text_res.get("urgency_detected"):
                indicators.append("HIGH_URGENCY: Message uses artificial deadlines or threats to rush decision-making.")
            if text_res.get("credential_harvesting"):
                indicators.append("CREDENTIAL_HARVESTING: Message requests OTP, PIN, password, or sensitive banking credentials.")

            for m in text_res.get("matches", []):
                indicators.append(f"SCAM_PATTERN_MATCH: Matched trigger phrase: '{m}'.")

        # Normalize score
        final_score = min(max(total_score, 0), 100)
        risk_level = self._determine_risk_level(final_score)

        # Generate reason codes (plain human-readable identifiers)
        for ind in indicators:
            code = ind.split(":")[0].strip() if ":" in ind else "SUSPICIOUS_INDICATOR"
            if code not in reason_codes:
                reason_codes.append(code)

        if not reason_codes and final_score < 25:
            reason_codes.append("NO_KNOWN_THREAT_SIGNATURES")
            indicators.append("NO_KNOWN_THREAT_SIGNATURES: Content does not match recognized Indian scam patterns or malicious domains.")

        # Resolve actions for user state
        actions_data = self.action_engine.get_actions(
            category=category,
            risk_level=risk_level,
            user_state=user_state
        )

        # Remove duplicate domains
        unique_domain_hashes = list(dict.fromkeys(domain_hashes))

        return {
            "category": category,
            "risk_level": risk_level,
            "score": final_score,
            "language": language,
            "indicators": indicators,
            "reason_codes": reason_codes,
            "domain_hashes": unique_domain_hashes,
            "rules_version": self.action_engine.version,
            "user_state": user_state,
            "emergency_numbers": actions_data.get("emergency_numbers", ["1930"]),
            "official_portals": actions_data.get("official_portals", []),
            "action_steps": actions_data.get("steps", []),
            "share_text": actions_data.get("share_text", ""),
            "ml_status": self.onnx_classifier.get_status()
        }
