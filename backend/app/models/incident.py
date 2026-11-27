import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, DateTime, JSON

try:
    from app.core.database import Base
except ImportError:
    from backend.app.core.database import Base


class Incident(Base):
    """
    Stores non-identifying threat telemetry and incident response actions.
    PRIVACY MANDATE: NEVER store raw message text, email content, phone numbers, or sender addresses.
    """
    __tablename__ = "incidents"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    input_type = Column(String(32), nullable=False, default="text")
    category = Column(String(64), nullable=False)
    risk_level = Column(String(16), nullable=False)  # low, medium, high, critical
    score = Column(Integer, nullable=False, default=0)
    reason_codes = Column(JSON, nullable=False, default=list)
    language = Column(String(8), nullable=False, default="en")
    rules_version = Column(String(16), nullable=False, default="v1.0.0")
    domain_hash = Column(String(64), nullable=True, index=True)
    user_action_state = Column(String(32), nullable=False, default="not_acted")  # not_acted, clicked, paid
    user_id = Column(String(128), nullable=True, index=True)
    created_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc), index=True)
