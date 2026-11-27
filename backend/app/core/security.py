import hmac
import hashlib
from typing import Optional

try:
    from app.core.config import settings
except ImportError:
    from backend.app.core.config import settings


def hash_domain_salted(domain: Optional[str]) -> Optional[str]:
    """
    Computes a salted HMAC-SHA256 hash of a domain for privacy-preserving incident analytics.
    Plain domain hashes can be vulnerable to dictionary attacks (rainbow tables).
    Using a server-side secret salt guarantees non-invertibility.
    """
    if not domain:
        return None
    cleaned = domain.strip().lower()
    if not cleaned:
        return None
    return hmac.new(
        settings.SALT_SECRET.encode("utf-8"),
        cleaned.encode("utf-8"),
        hashlib.sha256
    ).hexdigest()
