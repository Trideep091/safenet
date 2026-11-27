import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.core.database import init_db
from app.core.rate_limiter import rate_limiter
from app.api.endpoints.analyze import router as analyze_router
from app.api.endpoints.incidents import router as incidents_router
from app.api.endpoints.stats import router as stats_router
from app.api.endpoints.auth import router as auth_router

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("safenet")


@asynccontextmanager
async def lifespan(app: FastAPI):
    settings.validate_production_security()
    logger.info("Initializing database schemas...")
    await init_db()
    logger.info("SafeNet threat detection engine initialized successfully.")
    yield
    logger.info("SafeNet shutting down...")


app = FastAPI(
    title="SafeNet Threat Detection & Incident Response API",
    description="Mobile-first scam detection and incident-response engine for Indian digital users.",
    version="1.0.0",
    lifespan=lifespan
)

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def rate_limiting_middleware(request: Request, call_next):
    """Enforce rate limits per client IP with in-memory fallback."""
    client_ip = request.client.host if request.client else "unknown"
    if not rate_limiter.is_allowed(client_ip):
        return JSONResponse(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            content={
                "error": "RATE_LIMIT_EXCEEDED",
                "message": "Too many requests. Please wait a moment before analyzing another payload."
            }
        )
    return await call_next(request)


# Sanitize exceptions to prevent leaking internal stack traces
@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    logger.error("Unhandled error processing %s: %s", request.url.path, str(exc), exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "error": "INTERNAL_SERVER_ERROR",
            "message": "An error occurred while processing your request. Please try again or report the issue."
        }
    )


# Include API Routers under /api
app.include_router(analyze_router, prefix="/api")
app.include_router(incidents_router, prefix="/api")
app.include_router(stats_router, prefix="/api")
app.include_router(auth_router, prefix="/api")


@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "SafeNet API",
        "version": "1.0.0",
        "rules_version": "v1.0.0"
    }


@app.get("/")
async def root():
    return {
        "name": "SafeNet Scam Detection API",
        "status": "operational",
        "docs": "/docs",
        "helpline": "1930"
    }
