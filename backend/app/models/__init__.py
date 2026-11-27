try:
    from app.models.incident import Incident
    from app.models.user import User
except ImportError:
    from backend.app.models.incident import Incident
    from backend.app.models.user import User

__all__ = ["Incident", "User"]
