# gglapi — Official Python SDK

Lightweight sync & async Python client for **GGL API** (`https://gglapi.com`): 325+ endpoints across TikTok, YouTube transcripts, Meta/Google/TikTok/Snapchat Ad Libraries, Instagram, Facebook, Reddit, Amazon, Shopify, and Web-to-Markdown.

- **200 free never-expiring credits** on signup: https://gglapi.com/#signup
- **0 credits** on cache hits · **100% auto-refund** on blocked/empty upstream responses
- Global pay-as-you-go via **USDT (TRC20)** starting at $5

## Install

```bash
pip install .   # from the downloaded gglapi-python-sdk.zip
# or once published on PyPI:
pip install gglapi
```

## Quickstart

```python
from gglapi import GGLClient

api = GGLClient("scapi_YOUR_API_KEY")

# 1. Meta Ad Library — winning ads running >= 21 days in the US
ads = api.meta_ads("posture corrector", country="US", min_days=21, limit=20)
print(ads["data"]["analysis"]["winners"][:3])

# 2. YouTube timestamped transcript for RAG / LLM
tx = api.youtube_transcript("dQw4w9WgXcQ", lang="en")
print(tx["data"]["text"][:300])

# 3. TikTok creator audit
rep = api.tiktok_profile_report("khaby.lame")
print(rep["data"])

# 4. Competitor Shopify products
shop = api.shopify_products("colourpop.com", limit=10)
print(shop["data"]["products"][0])

# 5. Anti-WAF Web-to-Markdown
md = api.scrape_markdown("https://example.com")
print(md["data"]["markdown"][:200])
```

## Async Usage (FastAPI / AI Agents)

```python
import asyncio
from gglapi import AsyncGGLClient

async def main():
    async with AsyncGGLClient("scapi_YOUR_API_KEY") as api:
        me = await api.balance()
        print(me)

asyncio.run(main())
```
