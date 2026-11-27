from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.models.incident import Incident
from app.schemas.analyze import ActionStateUpdateRequest, ActionItem
from app.services.action_engine import ActionEngine

router = APIRouter(prefix="/incidents", tags=["incidents"])
action_engine = ActionEngine()


@router.post("/{incident_id}/action-state")
async def update_action_state(
    incident_id: str,
    payload: ActionStateUpdateRequest,
    db: AsyncSession = Depends(get_db)
):
    """Update user response status (not_acted, clicked, paid) and return dynamic response guidance."""
    stmt = select(Incident).where(Incident.id == incident_id)
    result = await db.execute(stmt)
    incident = result.scalar_one_or_none()

    if not incident:
        # If incident expired or not found, still resolve actions for user state cleanly
        actions_data = action_engine.get_actions("OTHER", "high", payload.user_action_state)
        return {
            "incident_id": incident_id,
            "user_action_state": payload.user_action_state,
            "actions": actions_data["steps"],
            "emergency_numbers": actions_data["emergency_numbers"],
            "official_portals": actions_data["official_portals"],
            "share_text": actions_data["share_text"]
        }

    # Update incident state in database
    incident.user_action_state = payload.user_action_state
    await db.commit()

    actions_data = action_engine.get_actions(
        category=incident.category,
        risk_level=incident.risk_level,
        user_state=payload.user_action_state
    )

    return {
        "incident_id": incident_id,
        "category": incident.category,
        "risk_level": incident.risk_level,
        "user_action_state": payload.user_action_state,
        "actions": actions_data["steps"],
        "emergency_numbers": actions_data["emergency_numbers"],
        "official_portals": actions_data["official_portals"],
        "share_text": actions_data["share_text"]
    }
