import os
import sys
from typing import List
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    ENVIRONMENT: str = "development"
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    SECRET_KEY: str = "safenet-dev-insecure-secret-key-change-in-production-min32chars"
    SALT_SECRET: str = "safenet-dev-hmac-domain-salt-secret-change-in-prod"
    
    # Database
    DATABASE_URL: str = "sqlite+aiosqlite:////tmp/safenet.db" if os.environ.get("VERCEL") else "sqlite+aiosqlite:///./safenet.db"
    
    # Redis (Optional)
    REDIS_URL: str = ""
    
    # Security & Limits
    CORS_ORIGINS: str = "http://localhost:3000,http://127.0.0.1:3000,http://localhost:8000"
    RATE_LIMIT_PER_MINUTE: int = 60
    MAX_INPUT_CHARS: int = 10000
    MAX_UPLOAD_BYTES: int = 15728640  # 15 MB
    
    # OCR
    TESSERACT_CMD: str = "tesseract"
    
    # Optional Google Auth
    GOOGLE_CLIENT_ID: str = ""
    GOOGLE_CLIENT_SECRET: str = ""
    GOOGLE_REDIRECT_URI: str = "http://localhost:3000/api/auth/callback"

    @property
    def cors_origin_list(self) -> List[str]:
        origins = [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]
        vercel_url = os.environ.get("VERCEL_URL")
        if vercel_url:
            origins.append(f"https://{vercel_url}")
        return origins

    def validate_production_security(self) -> None:
        """Enforces that production deployments do not run with default secret keys."""
        if self.ENVIRONMENT.lower() in ["production", "prod"]:
            if "safenet-dev" in self.SECRET_KEY or len(self.SECRET_KEY) < 32:
                print("FATAL SECURITY ERROR: SECRET_KEY must be a secure random string of at least 32 characters in production.", file=sys.stderr)
                sys.exit(1)
            if "safenet-dev" in self.SALT_SECRET or len(self.SALT_SECRET) < 16:
                print("FATAL SECURITY ERROR: SALT_SECRET must be configured securely in production.", file=sys.stderr)
                sys.exit(1)

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        extra = "ignore"

settings = Settings()
settings.validate_production_security()
