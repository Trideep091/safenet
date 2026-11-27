from typing import Dict, Any, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Header, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete

from app.core.database import get_db
from app.models.incident import Incident
from app.models.user import User

router = APIRouter(prefix="/auth", tags=["auth"])


@router.get("/me")
async def get_current_user(
    authorization: Optional[str] = Header(None),
    db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    """Retrieve profile of authenticated user or anonymous session status."""
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "authenticated": False,
            "user": None
        }

    token = authorization.split(" ")[1]
    # Check if user exists with matching token or ID
    stmt = select(User).where(User.id == token)
    result = await db.execute(stmt)
    user = result.scalar_one_or_none()

    if not user:
        return {
            "authenticated": False,
            "user": None
        }

    return {
        "authenticated": True,
        "user": {
            "id": user.id,
            "email": user.email,
            "name": user.name,
            "picture": user.picture
        }
    }


@router.get("/history")
async def get_user_incident_history(
    authorization: Optional[str] = Header(None),
    db: AsyncSession = Depends(get_db)
) -> List[Dict[str, Any]]:
    """Retrieve recent non-identifying scan history for authenticated user."""
    if not authorization or not authorization.startswith("Bearer "):
        return []

    user_id = authorization.split(" ")[1]
    stmt = (
        select(Incident)
        .where(Incident.user_id == user_id)
        .order_by(Incident.created_at.desc())
        .limit(50)
    )
    result = await db.execute(stmt)
    incidents = result.scalars().all()

    return [
        {
            "id": inc.id,
            "input_type": inc.input_type,
            "category": inc.category,
            "risk_level": inc.risk_level,
            "score": inc.score,
            "user_action_state": inc.user_action_state,
            "created_at": inc.created_at.isoformat()
        }
        for inc in incidents
    ]


@router.delete("/history")
async def clear_user_incident_history(
    authorization: Optional[str] = Header(None),
    db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    """Permanently delete all historical scan records belonging to the authenticated user."""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Valid authorization token required to delete history."
        )

    user_id = authorization.split(" ")[1]
    stmt = delete(Incident).where(Incident.user_id == user_id)
    result = await db.execute(stmt)
    await db.commit()

    return {
        "success": True,
        "deleted_count": result.rowcount
    }
