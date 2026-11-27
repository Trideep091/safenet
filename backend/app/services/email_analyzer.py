import re
import email
from email import policy
from email.parser import BytesParser, Parser
from html.parser import HTMLParser
from typing import Dict, Any, List, Optional, Tuple
from urllib.parse import urlparse

from app.services.url_analyzer import extract_urls, analyze_single_url, is_official_domain

# Free email provider domains
FREEMAIL_DOMAINS = {
    "gmail.com", "yahoo.com", "yahoo.co.in", "outlook.com", "hotmail.com",
    "rediffmail.com", "protonmail.com", "icloud.com", "mail.com", "zoho.com", "yandex.com"
}

# Organizations frequently impersonated in Indian email phishing
IMPERSONATED_ENTITIES = [
    {"name": "State Bank of India", "patterns": ["sbi", "state bank", "onlinesbi", "yono"], "official_domains": ["sbi.co.in", "onlinesbi.sbi"]},
    {"name": "HDFC Bank", "patterns": ["hdfc"], "official_domains": ["hdfcbank.com"]},
    {"name": "ICICI Bank", "patterns": ["icici"], "official_domains": ["icicibank.com"]},
    {"name": "Axis Bank", "patterns": ["axis bank", "axisbank"], "official_domains": ["axisbank.com"]},
    {"name": "Punjab National Bank", "patterns": ["pnb", "punjab national bank"], "official_domains": ["pnbindia.in"]},
    {"name": "Reserve Bank of India", "patterns": ["rbi", "reserve bank"], "official_domains": ["rbi.org.in"]},
    {"name": "Income Tax Department", "patterns": ["income tax", "incometax", "it department", "tax refund"], "official_domains": ["incometax.gov.in"]},
    {"name": "India Post", "patterns": ["india post", "indiapost", "speed post"], "official_domains": ["indiapost.gov.in"]},
    {"name": "EPFO", "patterns": ["epfo", "provident fund", "epfindia"], "official_domains": ["epfindia.gov.in"]},
    {"name": "UIDAI / Aadhaar", "patterns": ["uidai", "aadhaar", "aadhar"], "official_domains": ["uidai.gov.in"]},
    {"name": "Police / Cyber Crime", "patterns": ["mumbai police", "delhi police", "cbi", "cyber crime", "crime branch"], "official_domains": ["cybercrime.gov.in", "mha.gov.in"]},
]

# Risky executable and script attachments
DANGEROUS_EXTENSIONS = {
    ".exe", ".apk", ".bat", ".cmd", ".scr", ".vbs", ".js", ".hta", ".iso", ".wsf",
    ".jar", ".msi", ".reg", ".ps1", ".htm", ".html"
}

# Archive extensions that might carry payloads
ARCHIVE_EXTENSIONS = {".zip", ".rar", ".7z", ".tar", ".gz"}


class HTMLAnchorExtractor(HTMLParser):
    """Safely parse HTML email bodies to extract anchor hrefs and visible text without executing anything."""
    def __init__(self):
        super().__init__()
        self.links: List[Dict[str, str]] = []
        self._current_href: Optional[str] = None
        self._current_text: List[str] = []

    def handle_starttag(self, tag, attrs):
        if tag.lower() == "a":
            for attr, val in attrs:
                if attr.lower() == "href" and val:
                    self._current_href = val.strip()
                    self._current_text = []

    def handle_data(self, data):
        if self._current_href is not None:
            self._current_text.append(data.strip())

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._current_href is not None:
            full_text = " ".join(filter(None, self._current_text))
            self.links.append({
                "href": self._current_href,
                "text": full_text
            })
            self._current_href = None
            self._current_text = []


def extract_email_address_and_domain(header_val: str) -> Tuple[str, str, str]:
    """Parse header like 'SBI Support <alerts@gmail.com>' into (display_name, email_address, domain)."""
    if not header_val:
        return ("", "", "")
    
    # Try regex match for Display Name <email@domain.com>
    match = re.search(r'^(.*?)\s*<([a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)>\s*$', header_val.strip())
    if match:
        display_name = match.group(1).strip().strip('"').strip("'")
        addr = match.group(2).strip().lower()
        domain = addr.split("@")[-1] if "@" in addr else ""
        return (display_name, addr, domain)
    
    # Otherwise check if bare email address
    if "@" in header_val:
        addr = header_val.strip().strip("<>").lower()
        domain = addr.split("@")[-1]
        return ("", addr, domain)
        
    return (header_val.strip(), "", "")


def parse_authentication_results(auth_header: str) -> Dict[str, Any]:
    """Parse Authentication-Results header to identify SPF, DKIM, and DMARC status."""
    results = {
        "spf": "none",
        "dkim": "none",
        "dmarc": "none",
        "indicators": []
    }
    if not auth_header:
        return results

    auth_lower = auth_header.lower()

    # SPF check
    if "spf=pass" in auth_lower:
        results["spf"] = "pass"
    elif "spf=fail" in auth_lower:
        results["spf"] = "fail"
        results["indicators"].append("SPF_FAIL: Sender Policy Framework check failed (unauthorized sending IP).")
    elif "spf=softfail" in auth_lower:
        results["spf"] = "softfail"
        results["indicators"].append("SPF_SOFTFAIL: Sender Policy Framework softfailed (likely unauthorized sending IP).")

    # DKIM check
    if "dkim=pass" in auth_lower:
        results["dkim"] = "pass"
    elif "dkim=fail" in auth_lower:
        results["dkim"] = "fail"
        results["indicators"].append("DKIM_FAIL: Cryptographic signature verification failed.")

    # DMARC check
    if "dmarc=pass" in auth_lower:
        results["dmarc"] = "pass"
    elif "dmarc=fail" in auth_lower:
        results["dmarc"] = "fail"
        results["indicators"].append("DMARC_FAIL: Domain-based Message Authentication check failed.")

    return results


def check_anchor_mismatch(href: str, text: str) -> Optional[str]:
    """Flag deceptive links where visible text displays an official link while href points elsewhere."""
    if not href or not text:
        return None
        
    # Check if visible text looks like a URL or domain
    text_clean = text.lower().strip()
    if text_clean.startswith("http://") or text_clean.startswith("https://") or text_clean.startswith("www.") or any(text_clean.endswith(ext) for ext in [".com", ".in", ".gov.in", ".sbi", ".org"]):
        try:
            # Parse destination href host
            href_target = href if href.startswith(("http://", "https://")) else f"http://{href}"
            href_host = urlparse(href_target).netloc.split(":")[0].lower()
            
            # Check what host text purports to be
            text_target = text_clean if text_clean.startswith(("http://", "https://")) else f"http://{text_clean}"
            text_host = urlparse(text_target).netloc.split(":")[0].lower()
            
            if text_host and href_host and text_host != href_host:
                # If target is not a sub-domain or alias
                if not href_host.endswith("." + text_host):
                    return f"MISLEADING_HYPERLINK: Display text shows '{text}' but links to different domain '{href_host}'."
        except Exception:
            pass
            
    return None


def inspect_attachment_names(filenames: List[str]) -> List[str]:
    """Check attachment filenames for malicious extensions and double extensions."""
    indicators = []
    for fname in filenames:
        fname_lower = fname.lower().strip()
        
        # Check double extensions (e.g. invoice.pdf.exe)
        parts = fname_lower.split(".")
        if len(parts) > 2:
            last_ext = "." + parts[-1]
            penultimate_ext = "." + parts[-2]
            if last_ext in DANGEROUS_EXTENSIONS and penultimate_ext in [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".jpg", ".png", ".txt"]:
                indicators.append(f"DOUBLE_EXTENSION_ATTACHMENT: Dangerous hidden executable pattern detected: '{fname}'.")
                continue

        # Check dangerous extension
        for ext in DANGEROUS_EXTENSIONS:
            if fname_lower.endswith(ext):
                indicators.append(f"DANGEROUS_ATTACHMENT: Executable or script attachment detected: '{fname}' ({ext}).")
                break
                
        # Check archive extension
        for aext in ARCHIVE_EXTENSIONS:
            if fname_lower.endswith(aext):
                indicators.append(f"ARCHIVE_ATTACHMENT: Compressed archive attachment detected: '{fname}'. Scammers use archives to evade antivirus scanning.")
                break

    return indicators


class EmailScamAnalyzer:
    """Comprehensive email threat and spoofing analyzer."""

    def analyze_raw_eml(self, eml_bytes: bytes) -> Dict[str, Any]:
        """Parse raw RFC 822 .eml byte stream."""
        try:
            msg = BytesParser(policy=policy.default).parsebytes(eml_bytes)
        except Exception:
            msg = email.message_from_bytes(eml_bytes)
            
        subject = str(msg.get("subject", ""))
        from_hdr = str(msg.get("from", ""))
        reply_to_hdr = str(msg.get("reply-to", ""))
        return_path_hdr = str(msg.get("return-path", ""))
        auth_results_hdr = str(msg.get("authentication-results", ""))
        received_hdrs = msg.get_all("received", [])

        # Extract attachments
        attachment_names = []
        body_parts = []
        html_parts = []

        if msg.is_multipart():
            for part in msg.walk():
                content_disposition = str(part.get("Content-Disposition", ""))
                filename = part.get_filename()
                if filename:
                    attachment_names.append(filename)
                elif "attachment" in content_disposition:
                    attachment_names.append("unnamed_attachment")
                
                content_type = part.get_content_type()
                if content_type == "text/plain":
                    try:
                        body_parts.append(part.get_content())
                    except Exception:
                        pass
                elif content_type == "text/html":
                    try:
                        html_parts.append(part.get_content())
                    except Exception:
                        pass
        else:
            ctype = msg.get_content_type()
            try:
                content = msg.get_content()
                if ctype == "text/html":
                    html_parts.append(content)
                else:
                    body_parts.append(content)
            except Exception:
                pass

        full_body = "\n".join(body_parts)
        full_html = "\n".join(html_parts)

        return self.analyze_fields(
            subject=subject,
            from_header=from_hdr,
            reply_to_header=reply_to_hdr,
            return_path_header=return_path_hdr,
            auth_results_header=auth_results_hdr,
            received_headers=received_hdrs,
            body_text=full_body,
            body_html=full_html,
            attachment_names=attachment_names
        )

    def analyze_fields(
        self,
        subject: str,
        from_header: str,
        reply_to_header: str = "",
        return_path_header: str = "",
        auth_results_header: str = "",
        received_headers: Optional[List[str]] = None,
        body_text: str = "",
        body_html: str = "",
        attachment_names: Optional[List[str]] = None
    ) -> Dict[str, Any]:
        """Analyze structured email fields."""
        if received_headers is None:
            received_headers = []
        if attachment_names is None:
            attachment_names = []

        indicators: List[str] = []
        score = 0

        # 1. Parse Sender Details
        from_name, from_addr, from_domain = extract_email_address_and_domain(from_header)
        reply_name, reply_addr, reply_domain = extract_email_address_and_domain(reply_to_header)
        return_name, return_addr, return_domain = extract_email_address_and_domain(return_path_header)

        # 2. Check Display-Name Spoofing & Freemail Impersonation
        impersonated_org = None
        for org in IMPERSONATED_ENTITIES:
            # Check if organization name appears in from_name or subject
            name_check = from_name.lower() + " " + subject.lower()
            matched = any(p in name_check for p in org["patterns"])
            if matched:
                impersonated_org = org["name"]
                # Verify if sending domain matches official domains
                is_authorized = any(from_domain == off or from_domain.endswith("." + off) for off in org["official_domains"])
                if not is_authorized:
                    if from_domain in FREEMAIL_DOMAINS:
                        indicators.append(
                            f"FREEMAIL_IMPERSONATION: Sender claims to be '{org['name']}' but sent email from public webmail domain '@{from_domain}'."
                        )
                        score += 55
                    else:
                        indicators.append(
                            f"UNAUTHORIZED_SENDER_DOMAIN: Sender claims to be '{org['name']}' from unauthorized domain '@{from_domain}'."
                        )
                        score += 45
                break

        # 3. Check Reply-To Mismatch
        if reply_domain and from_domain and reply_domain != from_domain:
            indicators.append(
                f"REPLY_TO_MISMATCH: Responses are routed to a different domain ('@{reply_domain}') than the sender ('@{from_domain}')."
            )
            score += 35

        # 4. Check Return-Path Mismatch
        if return_domain and from_domain and return_domain != from_domain:
            # Allow common ESP bounce domains like amazonses, sendgrid, etc.
            esp_whitelist = ["sendgrid.net", "amazonses.com", "mailchimpapp.net", "sparkpostmail.com"]
            if not any(return_domain.endswith(esp) for esp in esp_whitelist):
                indicators.append(
                    f"RETURN_PATH_MISMATCH: Bounce return path ('@{return_domain}') differs from sender domain ('@{from_domain}')."
                )
                score += 20

        # 5. Check Authentication-Results (SPF, DKIM, DMARC)
        auth_data = parse_authentication_results(auth_results_header)
        for ind in auth_data["indicators"]:
            indicators.append(ind)
            score += 30

        # 6. Parse and Analyze Links
        # From HTML anchor tags
        html_links = []
        if body_html:
            extractor = HTMLAnchorExtractor()
            try:
                extractor.feed(body_html)
                for link in extractor.links:
                    html_links.append(link["href"])
                    mismatch_err = check_anchor_mismatch(link["href"], link["text"])
                    if mismatch_err:
                        indicators.append(mismatch_err)
                        score += 40
            except Exception:
                pass

        # From raw text
        all_raw_urls = extract_urls(body_text + " " + body_html + " " + subject)
        combined_urls = list(dict.fromkeys(html_links + all_raw_urls))
        
        # Analyze each extracted URL
        malicious_urls = []
        for url in combined_urls:
            ures = analyze_single_url(url)
            if ures["score"] > 25:
                malicious_urls.append(ures)
                for uind in ures["indicators"]:
                    indicators.append(f"EMAIL_URL: {uind}")
                score += ures["score"] // 2

        # 7. Check Attachments
        attachment_indicators = inspect_attachment_names(attachment_names)
        for aind in attachment_indicators:
            indicators.append(aind)
            score += 45

        # 8. Check Urgency / Threats in Subject and Body
        urgency_terms = ["immediately", "within 24 hours", "account suspended", "legal action", "arrest warrant", "final warning", "tax refund due", "lottery winner"]
        subject_and_body = (subject + " " + body_text).lower()
        matched_urgency = [term for term in urgency_terms if term in subject_and_body]
        if matched_urgency:
            indicators.append(f"THREAT_OR_URGENCY_LANGUAGE: Email contains high-pressure terms: {', '.join(matched_urgency)}.")
            score += 20

        category = "EMAIL_PHISHING"
        if impersonated_org:
            if "SBI" in impersonated_org or "Bank" in impersonated_org:
                category = "FAKE_BANK_LINK"
            elif "Police" in impersonated_org or "CBI" in impersonated_org:
                category = "DIGITAL_ARREST"
            elif "Income Tax" in impersonated_org or "EPFO" in impersonated_org or "Aadhaar" in impersonated_org:
                category = "FAKE_KYC"
            elif "Post" in impersonated_org:
                category = "PARCEL_DELIVERY"

        return {
            "category": category,
            "score": min(score, 100),
            "from_name": from_name,
            "from_address": from_addr,
            "from_domain": from_domain,
            "reply_to_domain": reply_domain,
            "impersonated_organization": impersonated_org,
            "indicators": list(dict.fromkeys(indicators)),
            "auth_results": auth_data,
            "extracted_urls": combined_urls,
            "suspicious_urls": malicious_urls,
            "attachment_names": attachment_names
        }
