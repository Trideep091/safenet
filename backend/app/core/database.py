from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import declarative_base

try:
    from app.core.config import settings
except ImportError:
    from backend.app.core.config import settings

db_url = settings.DATABASE_URL
# Normalise standard sqlite/postgres urls for SQLAlchemy async drivers
if db_url.startswith("sqlite:///"):
    db_url = db_url.replace("sqlite:///", "sqlite+aiosqlite:///")
elif db_url.startswith("postgresql://"):
    db_url = db_url.replace("postgresql://", "postgresql+asyncpg://")

engine = create_async_engine(
    db_url,
    echo=False,
    future=True
)

AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False
)

Base = declarative_base()

async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()

async def init_db() -> None:
    """Initializes tables when running without Alembic in dev mode."""
    # Ensure models are imported so Base.metadata knows about them
    try:
        from app.models.incident import Incident
        from app.models.user import User
    except ImportError:
        from backend.app.models.incident import Incident
        from backend.app.models.user import User

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

init_db_schema = init_db
