from typing import List, Optional, Literal, Dict, Any
from pydantic import BaseModel, Field

class ActionItem(BaseModel):
    id: str
    title: str
    description: str
    priority: int
    emergency: bool = False
    link: Optional[str] = None

class ReasonCode(BaseModel):
    code: str
    label: str
    explanation: str
    severity: Literal["low", "medium", "high", "critical"]

class DomainIndicator(BaseModel):
    domain: str
    is_suspicious_tld: bool = False
    is_shortener: bool = False
    is_ip_address: bool = False
    is_punycode: bool = False
    is_target_lookalike: bool = False
    targeted_entity: Optional[str] = None
    is_allowlisted: bool = False

class EmailHeaderSignals(BaseModel):
    sender: str
    reply_to: Optional[str] = None
    subject: Optional[str] = None
    has_sender_mismatch: bool = False
    has_display_name_spoofing: bool = False
    has_freemail_bank_impersonation: bool = False
    has_auth_failure: bool = False
    auth_results: Optional[str] = None
    link_mismatches_count: int = 0
    risky_attachments: List[str] = Field(default_factory=list)

class AnalyzeRequest(BaseModel):
    content: str = Field(..., max_length=50000, description="Payload to analyze: message body, raw email text, URL, or decoded QR payload")
    input_type: Literal["text", "email", "url", "qr"] = Field(default="text", description="Target channel or format")
    language: Optional[str] = Field(default="en", description="Client interface language code: en, hi, bn, mr, kn")
    user_action_state: Optional[Literal["not_acted", "clicked", "paid"]] = Field(default="not_acted", description="Current user intervention status")
    email_metadata: Optional[Dict[str, Any]] = None

class ActionStateUpdateRequest(BaseModel):
    user_action_state: Literal["not_acted", "clicked", "paid"]

class AnalyzeResponse(BaseModel):
    incident_id: str
    risk_level: Literal["low", "medium", "high", "critical"]
    score: int = Field(ge=0, le=100)
    category: str
    language: str = "en"
    user_action_state: str = "not_acted"
    reasons: List[ReasonCode] = Field(default_factory=list)
    actions: List[ActionItem] = Field(default_factory=list)
    indicators: List[str] = Field(default_factory=list)
    emergency_numbers: List[str] = Field(default_factory=lambda: ["1930"])
    official_portals: List[str] = Field(default_factory=lambda: ["https://cybercrime.gov.in", "https://sancharsaathi.gov.in"])
    share_text: Optional[str] = None
    domain_indicators: List[DomainIndicator] = Field(default_factory=list)
    email_indicators: Optional[EmailHeaderSignals] = None
    apk_indicators: Optional[Dict[str, Any]] = None
    rules_version: str = "v1.0.0"
    ml_status: Optional[Dict[str, Any]] = None
    disclaimer: str = "A low-risk result does not guarantee safety. Verify with your bank or the official provider."
