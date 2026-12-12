"""Official synchronous & asynchronous Python clients for GGL API (https://gglapi.com)."""
from typing import Any, Dict, List, Optional
import httpx


class GGLAPIError(RuntimeError):
    """Raised when GGL API returns a non-2xx HTTP response."""

    def __init__(self, status_code: int, code: str, message: str, body: Any = None):
        self.status_code = status_code
        self.code = code
        self.message = message
        self.body = body
        super().__init__(f"GGL API HTTP {status_code} ({code}): {message}")


def _clean_params(params: Dict[str, Any]) -> Dict[str, Any]:
    return {k: v for k, v in params.items() if v is not None}


def _parse_response(resp: httpx.Response) -> Any:
    try:
        body = resp.json()
    except Exception:
        body = {"raw": resp.text[:500]}
    if resp.status_code >= 400:
        err = body.get("error") if isinstance(body, dict) else None
        code = (err.get("code") if isinstance(err, dict) else None) or f"http_{resp.status_code}"
        msg = (
            (err.get("message") if isinstance(err, dict) else None)
            or (body.get("detail") if isinstance(body, dict) else None)
            or resp.text[:240]
        )
        raise GGLAPIError(resp.status_code, str(code), str(msg), body=body)
    return body


class GGLClient:
    """Synchronous client for GGL API (325+ endpoints across 30+ platforms)."""

    def __init__(
        self,
        api_key: str,
        *,
        base_url: str = "https://gglapi.com",
        timeout: float = 30.0,
        proxy: Optional[str] = None,
    ) -> None:
        if not api_key or not api_key.strip():
            raise ValueError("api_key is required. Claim 200 free credits at https://gglapi.com/#signup")
        self.api_key = api_key.strip()
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        headers = {
            "X-Scapi-Key": self.api_key,
            "Accept": "application/json",
            "User-Agent": "gglapi-python/1.0.0",
        }
        if proxy:
            headers["X-Proxy"] = proxy  # Zero-Log BYO proxy forwarded per request
        self._client = httpx.Client(base_url=self.base_url, headers=headers, timeout=timeout)

    def close(self) -> None:
        self._client.close()

    def __enter__(self) -> "GGLClient":
        return self

    def __exit__(self, *args: Any) -> None:
        self.close()

    def get(self, path: str, params: Optional[Dict[str, Any]] = None) -> Any:
        return _parse_response(self._client.get(path, params=_clean_params(params or {})))

    def post(self, path: str, json_body: Optional[Dict[str, Any]] = None) -> Any:
        return _parse_response(self._client.post(path, json=json_body or {}))

    # --- Account ---
    def balance(self) -> Any:
        return self.get("/v1/account/balance")

    # --- Multi-Platform Ad Intelligence ---
    def meta_ads(
        self, q: str, *, country: str = "US", min_days: int = 0,
        media_type: str = "all", sort: str = "top", limit: int = 30, exact_phrase: bool = False,
    ) -> Any:
        return self.get("/v1/ads/meta", {
            "q": q, "country": country, "min_days": min_days,
            "media_type": media_type, "sort": sort, "limit": limit, "exact_phrase": exact_phrase,
        })

    def meta_page_ads(self, page: str, *, country: str = "US", sort: str = "top", limit: int = 50) -> Any:
        return self.get("/v1/ads/meta/page", {"page": page, "country": country, "sort": sort, "limit": limit})

    def tiktok_top_ads(self, *, country: str = "US", period: int = 30, limit: int = 20) -> Any:
        return self.get("/v1/ads/tiktok_top", {"country": country, "period": period, "limit": limit})

    def google_ads(self, domain: str, *, region: str = "US", limit: int = 20) -> Any:
        return self.get("/v1/ads/google/ads", {"domain": domain, "region": region, "limit": limit})

    def snapchat_ads(self, q: str, *, limit: int = 20) -> Any:
        return self.get("/v1/ads/snapchat", {"q": q, "limit": limit})

    def uncloak_ad_funnel(self, url: str, *, country: str = "US") -> Any:
        return self.get("/v1/forensics/ad_funnel", {"url": url, "country": country})

    # --- TikTok, YouTube & Douyin ---
    def tiktok_user(self, username: str) -> Any:
        return self.get("/v1/tiktok/user", {"username": username})

    def tiktok_posts(self, username: str, *, limit: int = 10) -> Any:
        return self.get("/v1/tiktok/posts", {"username": username, "limit": limit})

    def tiktok_profile_report(self, username: str) -> Any:
        return self.get("/v1/tiktok/profile_report", {"username": username})

    def tiktok_trending(self, *, limit: int = 20) -> Any:
        return self.get("/v1/tiktok/trending", {"limit": limit})

    def tiktok_video_download(self, url_or_id: str) -> Any:
        return self.get("/v1/tiktok/video_download", {"url_or_id": url_or_id})

    def youtube_search(self, q: str, *, limit: int = 15) -> Any:
        return self.get("/v1/youtube/search", {"q": q, "limit": limit})

    def youtube_transcript(self, url_or_id: str, *, lang: str = "en", addons: Optional[str] = None) -> Any:
        return self.get("/v1/youtube/transcript", {"url_or_id": url_or_id, "lang": lang, "addons": addons})

    def youtube_comments(self, url_or_id: str, *, limit: int = 20) -> Any:
        return self.get("/v1/youtube/comments", {"url_or_id": url_or_id, "limit": limit})

    def douyin_trending(self, *, limit: int = 20) -> Any:
        return self.get("/v1/douyin/trending", {"limit": limit})

    # --- Social & Lead Gen ---
    def instagram_user(self, username: str) -> Any:
        return self.get("/v1/instagram/user", {"username": username})

    def facebook_page_posts(self, page: str, *, limit: int = 10) -> Any:
        return self.get("/v1/facebook/page/posts", {"page": page, "limit": limit})

    def facebook_post(self, url: str) -> Any:
        return self.get("/v1/facebook/post", {"url": url})

    def twitter_user(self, username: str) -> Any:
        return self.get("/v1/twitter/user", {"username": username})

    def reddit_search(self, q: str, *, limit: int = 15) -> Any:
        return self.get("/v1/reddit/search", {"q": q, "limit": limit})

    def github_trending(self, *, since: str = "weekly", language: Optional[str] = None, limit: int = 20) -> Any:
        return self.get("/v1/github/trending", {"since": since, "language": language, "limit": limit})

    def twitch_channel(self, channel: str) -> Any:
        return self.get("/v1/twitch/channel", {"channel": channel})

    def kick_channel(self, channel: str) -> Any:
        return self.get("/v1/kick/channel", {"channel": channel})

    def maps_search(self, q: str, location: str, *, limit: int = 20) -> Any:
        return self.get("/v1/maps/search", {"q": q, "location": location, "limit": limit})

    # --- Global E-Commerce & Web-to-Markdown ---
    def shopify_products(self, domain: str, *, limit: int = 20) -> Any:
        return self.get("/v1/ecommerce/shopify", {"domain": domain, "limit": limit})

    def shopify_catalog(self, domain: str) -> Any:
        return self.get("/v1/ecommerce/shopify/catalog", {"domain": domain})

    def amazon_search(self, q: str, *, country: str = "US", limit: int = 20) -> Any:
        return self.get("/v1/market/amazon", {"q": q, "country": country, "limit": limit})

    def amazon_bestsellers(self, *, country: str = "US", category: Optional[str] = None, limit: int = 20) -> Any:
        return self.get("/v1/ecommerce/bestsellers", {"platform": "amazon", "country": country, "category": category, "limit": limit})

    def detect_store(self, domain: str) -> Any:
        return self.get("/v1/web/store", {"domain": domain})

    def scrape_markdown(self, url: str, *, country: str = "US") -> Any:
        return self.get("/v1/scrape/markdown", {"url": url, "country": country})

    # --- Batch & Competitor Watches ---
    def create_batch(self, items: List[Dict[str, Any]], *, webhook_url: Optional[str] = None) -> Any:
        return self.post("/v1/batch/jobs", {"items": items, "webhook_url": webhook_url})

    def get_batch(self, job_id: str) -> Any:
        return self.get(f"/v1/batch/jobs/{job_id}")


class AsyncGGLClient:
    """Asynchronous client for GGL API (ideal for FastAPI, LangChain, and AI agents)."""

    def __init__(
        self,
        api_key: str,
        *,
        base_url: str = "https://gglapi.com",
        timeout: float = 30.0,
        proxy: Optional[str] = None,
    ) -> None:
        if not api_key or not api_key.strip():
            raise ValueError("api_key is required. Claim 200 free credits at https://gglapi.com/#signup")
        headers = {
            "X-Scapi-Key": api_key.strip(),
            "Accept": "application/json",
            "User-Agent": "gglapi-python/1.0.0",
        }
        if proxy:
            headers["X-Proxy"] = proxy
        self._client = httpx.AsyncClient(base_url=base_url.rstrip("/"), headers=headers, timeout=timeout)

    async def aclose(self) -> None:
        await self._client.aclose()

    async def __aenter__(self) -> "AsyncGGLClient":
        return self

    async def __aexit__(self, *args: Any) -> None:
        await self.aclose()

    async def get(self, path: str, params: Optional[Dict[str, Any]] = None) -> Any:
        return _parse_response(await self._client.get(path, params=_clean_params(params or {})))

    async def post(self, path: str, json_body: Optional[Dict[str, Any]] = None) -> Any:
        return _parse_response(await self._client.post(path, json=json_body or {}))

    async def balance(self) -> Any:
        return await self.get("/v1/account/balance")

    async def meta_ads(self, q: str, *, country: str = "US", min_days: int = 0, limit: int = 30) -> Any:
        return await self.get("/v1/ads/meta", {"q": q, "country": country, "min_days": min_days, "limit": limit})

    async def tiktok_user(self, username: str) -> Any:
        return await self.get("/v1/tiktok/user", {"username": username})

    async def youtube_transcript(self, url_or_id: str, *, lang: str = "en") -> Any:
        return await self.get("/v1/youtube/transcript", {"url_or_id": url_or_id, "lang": lang})

    async def shopify_products(self, domain: str, *, limit: int = 20) -> Any:
        return await self.get("/v1/ecommerce/shopify", {"domain": domain, "limit": limit})

    async def scrape_markdown(self, url: str, *, country: str = "US") -> Any:
        return await self.get("/v1/scrape/markdown", {"url": url, "country": country})
