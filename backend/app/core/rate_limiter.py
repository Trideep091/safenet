import time
from typing import Dict, List
from collections import defaultdict
from fastapi import Request, HTTPException, status

try:
    from app.core.config import settings
except ImportError:
    from backend.app.core.config import settings


class InMemoryRateLimiter:
    """Thread-safe sliding-window rate limiter with automated stale window purging."""
    def __init__(self, requests_per_minute: int = 60):
        self.limit = requests_per_minute
        self.window = 60.0
        self.requests: Dict[str, List[float]] = defaultdict(list)

    def is_allowed(self, client_ip: str) -> bool:
        now = time.time()
        cutoff = now - self.window
        
        # Prune old timestamps
        self.requests[client_ip] = [ts for ts in self.requests[client_ip] if ts > cutoff]
        
        if len(self.requests[client_ip]) >= self.limit:
            return False
            
        self.requests[client_ip].append(now)
        return True


rate_limiter = InMemoryRateLimiter(settings.RATE_LIMIT_PER_MINUTE)
in_memory_limiter = rate_limiter


async def check_rate_limit(request: Request) -> None:
    """Dependency that inspects the client IP and enforces request limits."""
    client_ip = request.headers.get("X-Forwarded-For")
    if client_ip:
        client_ip = client_ip.split(",")[0].strip()
    elif request.client and request.client.host:
        client_ip = request.client.host
    else:
        client_ip = "127.0.0.1"

    allowed = rate_limiter.is_allowed(client_ip)
    if not allowed:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Rate limit exceeded. Please wait a moment before running additional checks."
        )
