import os
import yaml
from typing import List, Dict, Any, Optional

try:
    from app.schemas.analyze import ActionItem
except ImportError:
    from backend.app.schemas.analyze import ActionItem


class ActionEngine:
    """
    Loads and evaluates the response guidance matrix from rules/actions.yaml.
    Keys actions by (category, risk_level, user_action_state).
    """
    def __init__(self, rules_path: str = "rules/actions.yaml"):
        self.rules_path = rules_path
        self.rules: Dict[str, Any] = {}
        self.action_defs: Dict[str, Dict[str, Any]] = {}
        self.categories: Dict[str, Any] = {}
        self.version = "v1.0.0"
        self._load_rules()

    def _load_rules(self):
        # Resolve path
        candidates = [
            self.rules_path,
            os.path.join(os.getcwd(), "rules/actions.yaml"),
            os.path.join(os.path.dirname(__file__), "../../../rules/actions.yaml"),
            os.path.join(os.path.dirname(__file__), "../../rules/actions.yaml")
        ]
        
        found_path = None
        for path in candidates:
            if os.path.exists(path):
                found_path = path
                break

        if found_path:
            self.rules_path = found_path
            with open(found_path, "r", encoding="utf-8") as f:
                data = yaml.safe_load(f) or {}
                self.rules = data
                self.version = data.get("version", "v1.0.0")
                self.action_defs = data.get("actions", {})
                self.categories = data.get("categories", {})
        else:
            self._load_fallback_defaults()

    def _load_fallback_defaults(self):
        self.action_defs = {
            "REPORT_1930": {
                "id": "REPORT_1930",
                "title": "Call Cyber Crime Helpline 1930 immediately",
                "description": "Dial 1930 without delay. The first 2 to 3 hours are crucial for banks to freeze fraudulent transfers.",
                "priority": 1,
                "emergency": True,
                "link": "tel:1930"
            },
            "CALL_BANK": {
                "id": "CALL_BANK",
                "title": "Contact your bank using official card or website number",
                "description": "Call your bank customer care to freeze compromised accounts or UPI IDs.",
                "priority": 2,
                "emergency": True
            },
            "SAVE_EVIDENCE": {
                "id": "SAVE_EVIDENCE",
                "title": "Preserve all screenshots and transaction references",
                "description": "Do not delete SMS, chat history, or payment receipts.",
                "priority": 3,
                "emergency": False
            }
        }
        self.categories = {
            "OTHER": {
                "low": {"not_acted": ["SAVE_EVIDENCE"], "clicked": ["CALL_BANK"], "paid": ["REPORT_1930", "CALL_BANK"]},
                "medium": {"not_acted": ["SAVE_EVIDENCE"], "clicked": ["CALL_BANK"], "paid": ["REPORT_1930", "CALL_BANK"]},
                "high": {"not_acted": ["SAVE_EVIDENCE"], "clicked": ["CALL_BANK"], "paid": ["REPORT_1930", "CALL_BANK"]},
                "critical": {"not_acted": ["CALL_BANK"], "clicked": ["CALL_BANK", "REPORT_1930"], "paid": ["REPORT_1930", "CALL_BANK", "SAVE_EVIDENCE"]}
            }
        }

    def resolve_actions(self, category: str, risk_level: str, user_state: str = "not_acted") -> List[ActionItem]:
        cat_key = category.upper()
        if cat_key not in self.categories:
            cat_key = "OTHER"

        risk_key = risk_level.lower()
        if risk_key not in ["low", "medium", "high", "critical"]:
            risk_key = "medium"

        state_key = user_state.lower()
        if state_key not in ["not_acted", "clicked", "paid"]:
            state_key = "not_acted"

        cat_matrix = self.categories.get(cat_key, self.categories.get("OTHER", {}))
        risk_matrix = cat_matrix.get(risk_key, cat_matrix.get("medium", {}))
        action_keys = risk_matrix.get(state_key, [])

        if not action_keys:
            action_keys = self.categories.get("OTHER", {}).get(risk_key, {}).get(state_key, ["SAVE_EVIDENCE"])

        items: List[ActionItem] = []
        for key in action_keys:
            defn = self.action_defs.get(key)
            if defn:
                items.append(ActionItem(
                    id=defn.get("id", key),
                    title=defn.get("title", key),
                    description=defn.get("description", ""),
                    priority=defn.get("priority", 99),
                    emergency=defn.get("emergency", False),
                    link=defn.get("link")
                ))

        # Always sort emergency actions to top, then by priority
        items.sort(key=lambda x: (not x.emergency, x.priority))
        return items

    def get_actions(self, category: str, risk_level: str, user_state: str = "not_acted") -> Dict[str, Any]:
        """Return full action package including steps, emergency numbers, and share text."""
        items = self.resolve_actions(category, risk_level, user_state)
        
        # Base emergency resources
        emergency_numbers = ["1930"]
        official_portals = ["https://cybercrime.gov.in", "https://sancharsaathi.gov.in"]

        # Category-tailored warning text for WhatsApp share helper
        category_human = category.replace("_", " ").title()
        share_text = (
            f"Alert: I checked a suspicious {category_human} message on SafeNet (safenet.in). "
            f"It was flagged as {risk_level.upper()} risk. "
            "Please be careful: do not click links, never enter your UPI PIN to receive money, and do not share OTPs with anyone. "
            "If someone asked you for money, dial 1930 immediately or visit cybercrime.gov.in."
        )

        return {
            "steps": items,
            "emergency_numbers": emergency_numbers,
            "official_portals": official_portals,
            "share_text": share_text
        }


action_engine = ActionEngine()
