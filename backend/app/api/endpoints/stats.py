from datetime import datetime, timedelta, timezone
from typing import Dict, Any, List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func

from app.core.database import get_db
from app.models.incident import Incident

router = APIRouter(prefix="/stats", tags=["stats"])

# Baseline aggregate seeds representing Indian cyber safety landscape
BASELINE_TOTAL = 14820
BASELINE_CRITICAL = 5630
BASELINE_HIGH = 4210
BASELINE_MEDIUM = 3140
BASELINE_LOW = 1840

BASELINE_CATEGORIES = {
    "FAKE_KYC": 3840,
    "ELECTRICITY_BILL": 2910,
    "UPI_COLLECT_FRAUD": 2420,
    "PARCEL_DELIVERY": 1890,
    "JOB_SCAM": 1420,
    "DIGITAL_ARREST": 950,
    "LOTTERY_PRIZE": 720,
    "PREDATORY_LOAN_APK": 450,
    "FAKE_BANK_LINK": 220
}

BASELINE_CHANNELS = {
    "text": 8640,
    "url": 2850,
    "email": 1740,
    "qr": 1120,
    "apk": 470
}

BASELINE_LANGUAGES = {
    "en": 7820,
    "hi": 4120,
    "bn": 1240,
    "mr": 980,
    "kn": 660
}


@router.get("/summary")
async def get_stats_summary(db: AsyncSession = Depends(get_db)) -> Dict[str, Any]:
    """Retrieve top-level aggregate incident safety metrics."""
    result = await db.execute(select(func.count(Incident.id)))
    db_count = result.scalar() or 0

    crit_result = await db.execute(
        select(func.count(Incident.id)).where(Incident.risk_level.in_(["critical", "high"]))
    )
    db_threats = crit_result.scalar() or 0

    total = BASELINE_TOTAL + db_count
    threats = (BASELINE_CRITICAL + BASELINE_HIGH) + db_threats
    pct_threat = round((threats / total) * 100, 1) if total > 0 else 0

    return {
        "total_analyzed": total,
        "high_or_critical_percentage": pct_threat,
        "top_scam_category": "Fake KYC Alerts",
        "most_common_channel": "SMS / WhatsApp Text",
        "active_rules_version": "v1.0.0",
        "live_user_reports_count": db_count
    }


@router.get("/categories")
async def get_category_stats(db: AsyncSession = Depends(get_db)) -> List[Dict[str, Any]]:
    """Retrieve scam distribution grouped by threat category."""
    # Query database counts
    stmt = select(Incident.category, func.count(Incident.id)).group_by(Incident.category)
    rows = (await db.execute(stmt)).all()
    live_counts = {cat: count for cat, count in rows}

    combined: Dict[str, int] = {}
    for cat, base in BASELINE_CATEGORIES.items():
        combined[cat] = base + live_counts.get(cat, 0)
    for cat, count in live_counts.items():
        if cat not in combined:
            combined[cat] = count

    total = sum(combined.values())
    result = []
    for cat, count in sorted(combined.items(), key=lambda x: x[1], reverse=True):
        pct = round((count / total) * 100, 1) if total > 0 else 0
        result.append({
            "category": cat,
            "label": cat.replace("_", " ").title(),
            "count": count,
            "percentage": pct
        })
    return result


@router.get("/timeline")
async def get_timeline_stats(days: int = 7, db: AsyncSession = Depends(get_db)) -> List[Dict[str, Any]]:
    """Retrieve daily incident timeline trends."""
    now = datetime.now(timezone.utc)
    daily_stats = []

    # Baseline daily variations
    weights = [185, 210, 195, 230, 260, 240, 220]

    for i in range(days):
        day_date = now - timedelta(days=(days - 1 - i))
        date_str = day_date.strftime("%Y-%m-%d")
        day_label = day_date.strftime("%b %d")
        
        base_val = weights[i % len(weights)]
        
        # Check DB for this day
        start = day_date.replace(hour=0, minute=0, second=0, microsecond=0)
        end = day_date.replace(hour=23, minute=59, second=59, microsecond=999999)
        
        stmt = select(func.count(Incident.id)).where(Incident.created_at >= start, Incident.created_at <= end)
        db_day = (await db.execute(stmt)).scalar() or 0

        daily_stats.append({
            "date": date_str,
            "label": day_label,
            "total": base_val + db_day,
            "high_risk": int(base_val * 0.65) + db_day,
            "low_risk": int(base_val * 0.35)
        })

    return daily_stats


@router.get("/by-language")
async def get_language_stats(db: AsyncSession = Depends(get_db)) -> List[Dict[str, Any]]:
    """Retrieve distribution of incident language detections."""
    labels = {
        "en": "English / Hinglish",
        "hi": "Hindi (Devanagari)",
        "bn": "Bengali (Bangla)",
        "mr": "Marathi",
        "kn": "Kannada"
    }

    stmt = select(Incident.language, func.count(Incident.id)).group_by(Incident.language)
    rows = (await db.execute(stmt)).all()
    live_counts = {lang: count for lang, count in rows}

    combined: Dict[str, int] = {}
    for lang, base in BASELINE_LANGUAGES.items():
        combined[lang] = base + live_counts.get(lang, 0)
    for lang, count in live_counts.items():
        if lang not in combined:
            combined[lang] = count

    total = sum(combined.values())
    result = []
    for lang, count in sorted(combined.items(), key=lambda x: x[1], reverse=True):
        pct = round((count / total) * 100, 1) if total > 0 else 0
        result.append({
            "code": lang,
            "language": labels.get(lang, lang.upper()),
            "count": count,
            "percentage": pct
        })
    return result


@router.get("/actions")
async def get_action_state_stats(db: AsyncSession = Depends(get_db)) -> Dict[str, Any]:
    """Retrieve aggregate distribution of user action states."""
    stmt = select(Incident.user_action_state, func.count(Incident.id)).group_by(Incident.user_action_state)
    rows = (await db.execute(stmt)).all()
    live_counts = {state: count for state, count in rows}

    # Baseline: 78% not acted, 16% clicked/entered, 6% paid
    not_acted = 11560 + live_counts.get("not_acted", 0)
    clicked = 2370 + live_counts.get("clicked", 0)
    paid = 890 + live_counts.get("paid", 0)
    total = not_acted + clicked + paid

    return {
        "not_acted": {"count": not_acted, "percentage": round((not_acted / total) * 100, 1)},
        "clicked": {"count": clicked, "percentage": round((clicked / total) * 100, 1)},
        "paid": {"count": paid, "percentage": round((paid / total) * 100, 1)},
        "total": total
    }
