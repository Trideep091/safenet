import uuid
from typing import Optional, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.models.incident import Incident
from app.schemas.analyze import (
    AnalyzeRequest,
    AnalyzeResponse,
    ReasonCode,
    ActionItem,
    DomainIndicator,
    EmailHeaderSignals
)
from app.services.detector import ScamDetector
from app.services.email_analyzer import EmailScamAnalyzer
from app.services.apk_analyzer import SafeApkInspector
from app.services.ocr_service import OcrService
from app.services.action_engine import ActionEngine

router = APIRouter(prefix="/analyze", tags=["analyze"])

detector = ScamDetector()
email_analyzer = EmailScamAnalyzer()
apk_inspector = SafeApkInspector()
ocr_service = OcrService()
action_engine = ActionEngine()


@router.post("", response_model=AnalyzeResponse)
async def analyze_content(
    payload: AnalyzeRequest,
    db: AsyncSession = Depends(get_db)
):
    """Analyze text, URL, QR, or structured email content and return threat verdict with guidance."""
    result = detector.analyze(
        input_type=payload.input_type,
        content=payload.content,
        email_metadata=payload.email_metadata,
        user_state=payload.user_action_state or "not_acted"
    )

    incident_id = str(uuid.uuid4())
    domain_hash = result["domain_hashes"][0] if result.get("domain_hashes") else None

    # Persist non-identifying telemetry (NEVER store raw text or personal data)
    incident = Incident(
        id=incident_id,
        input_type=payload.input_type,
        category=result["category"],
        risk_level=result["risk_level"],
        score=result["score"],
        reason_codes=result["reason_codes"],
        language=result["language"],
        rules_version=result["rules_version"],
        domain_hash=domain_hash,
        user_action_state=payload.user_action_state or "not_acted"
    )
    db.add(incident)
    await db.commit()

    reasons = [
        ReasonCode(
            code=code,
            label=code.replace("_", " ").title(),
            explanation=ind,
            severity=result["risk_level"]
        )
        for code, ind in zip(result["reason_codes"], result["indicators"])
    ]
    if not reasons and result["reason_codes"]:
        for code in result["reason_codes"]:
            reasons.append(
                ReasonCode(
                    code=code,
                    label=code.replace("_", " ").title(),
                    explanation="Identified threat indicator from heuristic baseline.",
                    severity=result["risk_level"]
                )
            )

    return AnalyzeResponse(
        incident_id=incident_id,
        risk_level=result["risk_level"],
        score=result["score"],
        category=result["category"],
        language=result["language"],
        user_action_state=payload.user_action_state or "not_acted",
        reasons=reasons,
        actions=result["action_steps"],
        indicators=result["indicators"],
        emergency_numbers=result["emergency_numbers"],
        official_portals=result["official_portals"],
        share_text=result["share_text"],
        rules_version=result["rules_version"],
        ml_status=result.get("ml_status")
    )


@router.post("/email-file", response_model=AnalyzeResponse)
async def analyze_email_file(
    file: UploadFile = File(...),
    user_action_state: Optional[str] = Form("not_acted"),
    db: AsyncSession = Depends(get_db)
):
    """Parse and analyze an uploaded .eml RFC 822 email file."""
    if not file.filename.lower().endswith((".eml", ".msg", ".txt")):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file must have an .eml, .msg, or .txt extension."
        )

    file_bytes = await file.read()
    if len(file_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="Email file exceeds maximum permitted size of 10 MB."
        )

    email_res = email_analyzer.analyze_raw_eml(file_bytes)
    risk_level = detector._determine_risk_level(email_res["score"])
    category = email_res["category"]
    actions_data = action_engine.get_actions(category, risk_level, user_action_state or "not_acted")

    incident_id = str(uuid.uuid4())
    reason_codes = [ind.split(":")[0].strip() for ind in email_res["indicators"] if ":" in ind]
    if not reason_codes:
        reason_codes = ["EMAIL_SCANNED_CLEAN"]

    incident = Incident(
        id=incident_id,
        input_type="email",
        category=category,
        risk_level=risk_level,
        score=email_res["score"],
        reason_codes=reason_codes,
        language="en",
        rules_version=action_engine.version,
        user_action_state=user_action_state or "not_acted"
    )
    db.add(incident)
    await db.commit()

    reasons = [
        ReasonCode(
            code=ind.split(":")[0].strip() if ":" in ind else "INDICATOR",
            label=ind.split(":")[0].replace("_", " ").title() if ":" in ind else "Indicator",
            explanation=ind,
            severity=risk_level
        )
        for ind in email_res["indicators"]
    ]

    return AnalyzeResponse(
        incident_id=incident_id,
        risk_level=risk_level,
        score=email_res["score"],
        category=category,
        language="en",
        user_action_state=user_action_state or "not_acted",
        reasons=reasons,
        actions=actions_data["steps"],
        indicators=email_res["indicators"],
        emergency_numbers=actions_data["emergency_numbers"],
        official_portals=actions_data["official_portals"],
        share_text=actions_data["share_text"],
        rules_version=action_engine.version
    )


@router.post("/apk", response_model=AnalyzeResponse)
async def analyze_apk_file(
    file: UploadFile = File(...),
    user_action_state: Optional[str] = Form("not_acted"),
    db: AsyncSession = Depends(get_db)
):
    """Safely inspect an uploaded Android APK file as a zip archive without execution."""
    if not file.filename.lower().endswith(".apk"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File must be an Android application package (.apk)."
        )

    apk_bytes = await file.read()
    if len(apk_bytes) > 40 * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="APK exceeds maximum permitted size of 40 MB."
        )

    apk_res = apk_inspector.inspect_apk(apk_bytes, filename=file.filename)
    if not apk_res.get("valid_apk", False):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=apk_res.get("error", "Invalid or corrupted APK file.")
        )

    risk_level = apk_res["risk_level"]
    category = apk_res["category"]
    actions_data = action_engine.get_actions(category, risk_level, user_action_state or "not_acted")

    incident_id = str(uuid.uuid4())
    reason_codes = [ind.split(":")[0].strip() for ind in apk_res["indicators"] if ":" in ind]
    if not reason_codes:
        reason_codes = ["APK_SCANNED_BENIGN"]

    incident = Incident(
        id=incident_id,
        input_type="apk",
        category=category,
        risk_level=risk_level,
        score=apk_res["score"],
        reason_codes=reason_codes,
        language="en",
        rules_version=action_engine.version,
        user_action_state=user_action_state or "not_acted"
    )
    db.add(incident)
    await db.commit()

    reasons = [
        ReasonCode(
            code=ind.split(":")[0].strip() if ":" in ind else "INDICATOR",
            label=ind.split(":")[0].replace("_", " ").title() if ":" in ind else "Indicator",
            explanation=ind,
            severity=risk_level
        )
        for ind in apk_res["indicators"]
    ]

    return AnalyzeResponse(
        incident_id=incident_id,
        risk_level=risk_level,
        score=apk_res["score"],
        category=category,
        language="en",
        user_action_state=user_action_state or "not_acted",
        reasons=reasons,
        actions=actions_data["steps"],
        indicators=apk_res["indicators"],
        emergency_numbers=actions_data["emergency_numbers"],
        official_portals=actions_data["official_portals"],
        share_text=actions_data["share_text"],
        rules_version=action_engine.version,
        apk_indicators={
            "permissions": apk_res["detected_permissions"],
            "predatory_loan_clauses": apk_res["predatory_loan_clauses"],
            "file_size": apk_res["file_size_bytes"]
        }
    )


@router.post("/ocr", response_model=AnalyzeResponse)
async def analyze_screenshot_ocr(
    file: UploadFile = File(...),
    user_action_state: Optional[str] = Form("not_acted"),
    db: AsyncSession = Depends(get_db)
):
    """Run backend OCR on screenshot using system Tesseract if available."""
    if not ocr_service.is_available():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="System Tesseract is not installed on the server. Please use client-side in-browser OCR (Tesseract.js)."
        )

    img_bytes = await file.read()
    ocr_res = ocr_service.extract_text(img_bytes)
    if not ocr_res["success"]:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=ocr_res["error"]
        )

    extracted_text = ocr_res["text"]
    if not extracted_text:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="No readable text could be recognized from the provided image."
        )

    req = AnalyzeRequest(
        content=extracted_text,
        input_type="text",
        user_action_state=user_action_state or "not_acted"
    )
    return await analyze_content(req, db=db)
