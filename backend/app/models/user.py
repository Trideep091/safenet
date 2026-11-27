from datetime import datetime, timezone
from sqlalchemy import Column, String, DateTime

try:
    from app.core.database import Base
except ImportError:
    from backend.app.core.database import Base


class User(Base):
    """Voluntary authenticated account profile for scan history synchronization."""
    __tablename__ = "users"

    id = Column(String(128), primary_key=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    name = Column(String(255), nullable=True)
    picture = Column(String(512), nullable=True)
    created_at = Column(DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
