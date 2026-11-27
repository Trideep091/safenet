import re
import socket
from typing import List, Dict, Any, Tuple, Set, Optional
from urllib.parse import urlparse, parse_qs

# Suspicious TLDs frequently abused in Indian phishing and SMS scams
SUSPICIOUS_TLDS: Set[str] = {
    "xyz", "top", "club", "work", "click", "buzz", "online", "site",
    "icu", "link", "rest", "cam", "live", "tk", "ml", "ga", "cf", "gq",
    "vip", "cc", "monster", "cfd", "sbs", "beauty", "hair", "skin", "quest",
    "shop", "loan", "support", "lat", "fit", "fund", "date", "agency"
}

# Known URL shorteners
SHORTENERS: Set[str] = {
    "bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "rb.gy",
    "shorturl.at", "ow.ly", "goo.gl", "buff.ly", "rebrand.ly", "bl.ink",
    "qrco.de", "v.gd"
}

# Official Allowlisted Domains and TLD suffixes
OFFICIAL_SUFFIXES: List[str] = [
    ".gov.in",
    ".nic.in",
    ".sbi",
    ".ac.in",
    ".res.in",
    ".mil.in"
]

OFFICIAL_DOMAINS: Set[str] = {
    # Government and Law Enforcement
    "cybercrime.gov.in",
    "sancharsaathi.gov.in",
    "incometax.gov.in",
    "uidai.gov.in",
    "epfindia.gov.in",
    "parivahan.gov.in",
    "indiapost.gov.in",
    "meity.gov.in",
    "rbi.org.in",
    "npci.org.in",
    "mha.gov.in",
    "ceir.sancharsaathi.gov.in",

    # Major Indian Banks
    "sbi.co.in",
    "onlinesbi.sbi",
    "hdfcbank.com",
    "icicibank.com",
    "axisbank.com",
    "pnbindia.in",
    "bankofbaroda.in",
    "canarabank.com",
    "kotak.com",
    "indusind.com",
    "idbibank.in",
    "yesbank.in",
    "unionbankofindia.co.in",
    "bankofindia.co.in",
    "centralbankofindia.co.in",
    "punjabandbank.co.in",

    # Payment Platforms and Telecom
    "paytm.com",
    "phonepe.com",
    "google.com",
    "pay.google.com",
    "amazon.in",
    "airtel.in",
    "jio.com",
    "myvi.in",
    "bsnl.co.in"
}

# Brands targeted by scammers with lookalike domains
TARGETED_BRANDS: List[str] = [
    "sbi", "onlinesbi", "yono", "hdfc", "icici", "axis", "pnb", "bob", "kotak",
    "paytm", "phonepe", "gpay", "bhim", "upi",
    "indiapost", "speedpost", "epfo", "aadhaar", "uidai", "incometax",
    "bsnl", "jio", "airtel", "electricity", "bijli", "challan", "parivahan"
]

URL_REGEX = re.compile(
    r'(?:https?://|www\.)[^\s<>"]+|(?:\b[a-zA-Z0-9][-a-zA-Z0-9]*\.(?:com|org|in|co\.in|net|xyz|top|live|site|online|link|info|biz|club|cc|me|app)[^\s<>"]*)',
    re.IGNORECASE
)

UPI_REGEX = re.compile(r'^upi://pay\?[^\s]+', re.IGNORECASE)


def extract_urls(text: str) -> List[str]:
    """Safely extract all HTTP/HTTPS links, bare web addresses, and upi:// schemes."""
    if not text:
        return []
    
    urls: List[str] = []
    
    # Check for UPI deep links
    for match in re.finditer(r'upi://pay\?[^\s"\'<>]+', text, re.IGNORECASE):
        urls.append(match.group(0))
        
    for match in URL_REGEX.finditer(text):
        url = match.group(0)
        # Avoid double-adding if part of query string
        if not url.startswith("upi://"):
            urls.append(url)
            
    return list(dict.fromkeys(urls))  # Deduplicate while preserving order


def is_ip_address(host: str) -> bool:
    """Check if host is an IPv4 or IPv6 address."""
    clean_host = host.split(":")[0].strip("[]")
    try:
        socket.inet_aton(clean_host)
        return True
    except socket.error:
        pass
    try:
        socket.inet_pton(socket.AF_INET6, clean_host)
        return True
    except (socket.error, AttributeError):
        pass
    return False


def is_official_domain(domain: str) -> bool:
    """Check if domain is verified on the Indian official allowlist."""
    domain = domain.lower().strip()
    if domain in OFFICIAL_DOMAINS:
        return True
    for suffix in OFFICIAL_SUFFIXES:
        if domain.endswith(suffix):
            return True
    for official in OFFICIAL_DOMAINS:
        if domain.endswith("." + official):
            return True
    return False


def analyze_upi_payload(upi_url: str) -> Dict[str, Any]:
    """Parse and analyze a upi://pay deep link or QR string."""
    parsed = urlparse(upi_url)
    params = parse_qs(parsed.query)
    
    pa_list = params.get("pa", [])
    pn_list = params.get("pn", [])
    am_list = params.get("am", [])
    cu_list = params.get("cu", ["INR"])
    
    payee_vpa = pa_list[0] if pa_list else ""
    payee_name = pn_list[0] if pn_list else ""
    amount = am_list[0] if am_list else ""
    currency = cu_list[0] if cu_list else "INR"
    
    indicators = []
    risk_score = 15  # baseline caution for financial link
    
    if not payee_vpa:
        indicators.append("UPI_MISSING_PAYEE_VPA: The UPI link does not specify a valid recipient address.")
        risk_score += 30
        
    # Check if payee uses common deceptive terms
    suspicious_keywords = ["refund", "cashback", "reward", "lottery", "support", "helpdesk", "gift"]
    for word in suspicious_keywords:
        if word in payee_vpa.lower() or word in payee_name.lower():
            indicators.append(f"UPI_DECEPTIVE_HANDLE: Payee address or name contains deceptive reward or support claim: '{word}'.")
            risk_score += 40
            break
            
    if amount:
        try:
            val = float(amount)
            if val > 10000:
                indicators.append(f"UPI_HIGH_AMOUNT: High transfer amount specified ({val} {currency}).")
                risk_score += 15
        except ValueError:
            pass

    return {
        "payee_vpa": payee_vpa,
        "payee_name": payee_name,
        "amount": amount,
        "currency": currency,
        "indicators": indicators,
        "score": min(risk_score, 100)
    }


def analyze_single_url(raw_url: str) -> Dict[str, Any]:
    """Analyze a single URL against Indian threat signatures and lexical heuristics."""
    url = raw_url.strip()
    
    if url.startswith("upi://"):
        upi_res = analyze_upi_payload(url)
        return {
            "url": url,
            "domain": "upi://pay",
            "is_official": False,
            "is_shortener": False,
            "is_ip": False,
            "is_punycode": False,
            "suspicious_tld": False,
            "impersonated_brand": None,
            "subdomain_depth": 0,
            "indicators": upi_res["indicators"],
            "score": upi_res["score"],
            "upi_details": upi_res
        }
        
    if not url.startswith(("http://", "https://")):
        url = "http://" + url
        
    try:
        parsed = urlparse(url)
        host = (parsed.netloc or "").split(":")[0].lower()
    except Exception:
        host = url.split("/")[0].lower()
        
    if not host:
        return {
            "url": raw_url,
            "domain": "",
            "is_official": False,
            "is_shortener": False,
            "is_ip": False,
            "is_punycode": False,
            "suspicious_tld": False,
            "impersonated_brand": None,
            "subdomain_depth": 0,
            "indicators": ["MALFORMED_URL: Unable to extract a valid domain host from the provided address."],
            "score": 30
        }

    indicators: List[str] = []
    score = 0
    
    # 1. Official allowlist check
    if is_official_domain(host):
        return {
            "url": raw_url,
            "domain": host,
            "is_official": True,
            "is_shortener": False,
            "is_ip": False,
            "is_punycode": False,
            "suspicious_tld": False,
            "impersonated_brand": None,
            "subdomain_depth": len(host.split(".")) - 2,
            "indicators": ["OFFICIAL_VERIFIED_DOMAIN: The domain belongs to an official allowlisted organization."],
            "score": 0
        }

    # 2. IP-based host check
    is_ip = is_ip_address(host)
    if is_ip:
        indicators.append("IP_HOST: URL uses a raw IP address instead of a recognized domain name.")
        score += 50

    # 3. Punycode check
    is_puny = "xn--" in host
    if is_puny:
        indicators.append("PUNYCODE_HOMOGRAPH: Domain uses punycode characters, often used in lookalike spoofing.")
        score += 45

    # 4. URL Shortener check
    is_short = host in SHORTENERS
    if is_short:
        indicators.append("URL_SHORTENER: URL is masked using a link shortening service to hide the final destination.")
        score += 35

    # 5. Suspicious TLD check
    tld = host.split(".")[-1] if "." in host else ""
    suspicious_tld = tld in SUSPICIOUS_TLDS
    if suspicious_tld:
        indicators.append(f"SUSPICIOUS_TLD: Uses top-level domain '.{tld}', commonly associated with low-cost scam domains.")
        score += 35

    # 6. Excessive subdomains check
    parts = host.split(".")
    subdomain_depth = len(parts) - 2 if len(parts) >= 2 else 0
    if subdomain_depth >= 3:
        indicators.append(f"EXCESSIVE_SUBDOMAINS: Host has {subdomain_depth} subdomains, a pattern used to evade domain filters.")
        score += 25

    # 7. Brand lookalike and impersonation check
    impersonated = None
    for brand in TARGETED_BRANDS:
        pattern = rf'(?:^|[-_.0-9]){re.escape(brand)}(?:[-_.0-9]|$)'
        if re.search(pattern, host):
            impersonated = brand
            indicators.append(f"BRAND_IMPERSONATION: Domain mimics trusted entity or bank name '{brand}' without official domain authorization.")
            score += 55
            break

    # 8. Suspicious path keywords
    path = parsed.path.lower()
    path_keywords = ["login", "verify", "kyc", "pan", "aadhaar", "otp", "banking", "secure", "update", "bonus", "reward"]
    matched_path = [k for k in path_keywords if k in path]
    if matched_path and not is_official_domain(host):
        indicators.append(f"SENSITIVE_PATH_KEYWORDS: URL path contains credential-harvesting triggers: {', '.join(matched_path)}.")
        score += 20

    return {
        "url": raw_url,
        "domain": host,
        "is_official": False,
        "is_shortener": is_short,
        "is_ip": is_ip,
        "is_punycode": is_puny,
        "suspicious_tld": suspicious_tld,
        "impersonated_brand": impersonated,
        "subdomain_depth": subdomain_depth,
        "indicators": indicators,
        "score": min(score, 100)
    }


def analyze_urls(urls: List[str]) -> Dict[str, Any]:
    """Analyze a batch of extracted URLs and return consolidated metrics."""
    if not urls:
        return {
            "has_urls": False,
            "urls_analyzed": 0,
            "max_score": 0,
            "indicators": [],
            "results": []
        }
        
    results = [analyze_single_url(u) for u in urls]
    max_score = max((r["score"] for r in results), default=0)
    all_indicators = []
    for r in results:
        all_indicators.extend(r.get("indicators", []))
        
    return {
        "has_urls": True,
        "urls_analyzed": len(results),
        "max_score": max_score,
        "indicators": list(dict.fromkeys(all_indicators)),
        "results": results
    }
