# GGL API — Official MCP Server & SDKs (Python / TypeScript)

[![MCP Remote](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-a3e635?style=flat-square)](https://gglapi.com/developers)
[![Tools](https://img.shields.io/badge/Live%20Tools-115%2B-0f172a?style=flat-square)](https://gglapi.com/docs-site/)
[![Status](https://img.shields.io/badge/Canary%20Status-24%2F7%20Live-22c55e?style=flat-square)](https://gglapi.com/status)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

Give **Claude Desktop, Cursor, Windsurf, Cline, n8n, Python, and Node.js** live access to **325+ endpoints & 115+ MCP tools across 30+ platforms** with a single API key:

- **Ad Intelligence**: Meta (Facebook & Instagram) Ad Library with built-in winner/testing analysis, Google Ads Transparency, TikTok Creative Center Top Ads, Snapchat Ads
- **Video & Creators**: TikTok profiles, videos, profile reports, no-watermark download, YouTube search & timestamped RAG transcripts, Douyin hot-search trends
- **Social & Dev**: Instagram, Facebook pages & posts, X/Twitter, Reddit, GitHub Trending, Twitch, Kick, Google Maps leads
- **Global E-Commerce & Web-to-Markdown**: Shopify storefronts, Amazon products & bestsellers, store/dropship detector, anti-WAF Web-to-Markdown for LLM/RAG

> **200 free never-expiring credits on signup (no card required)** → **[Claim your free key at gglapi.com](https://gglapi.com/#signup)**  
> **0 credits** on cache hits · **100% automatic refund** on blocked/empty upstream calls · Pay-as-you-go with **USDT (TRC20)** starting at **$2**.

---

## 1. Quickstart — Remote Streamable HTTP MCP (Zero Install)

Works natively in **Cursor (`.cursor/mcp.json`), Windsurf, Cline, Claude, and n8n**:

```json
{
  "mcpServers": {
    "gglapi": {
      "url": "https://gglapi.com/mcp",
      "headers": {
        "Authorization": "Bearer scapi_YOUR_API_KEY"
      }
    }
  }
}
```

## 2. Quickstart — Local stdio MCP Server (Claude Desktop / Smithery / Glama)

Zero dependencies — uses Node 18+ built-in `fetch`:

```json
{
  "mcpServers": {
    "gglapi": {
      "command": "npx",
      "args": ["-y", "@gglapi/mcp"],
      "env": {
        "GGL_API_KEY": "scapi_YOUR_API_KEY"
      }
    }
  }
}
```

Or run directly from this repository:

```bash
git clone https://github.com/truongan17012019-hash/gglapi-mcp.git
cd gglapi-mcp
GGL_API_KEY=scapi_YOUR_API_KEY node bin/gglapi-mcp.js
```

---

## 3. Official SDKs Included in This Repo

### Python SDK (`python/` — Sync & Async)

```bash
pip install "git+https://github.com/truongan17012019-hash/gglapi-mcp.git#subdirectory=python"
```

```python
from gglapi import GGLClient

api = GGLClient("scapi_YOUR_API_KEY")

# Meta Ad Library — winning US ads running >= 21 days
ads = api.meta_ads("skincare", country="US", min_days=21, limit=20)

# YouTube timestamped transcript (RAG-ready)
tx = api.youtube_transcript("dQw4w9WgXcQ", lang="en")

# TikTok creator profile audit
rep = api.tiktok_profile_report("khaby.lame")

# Anti-WAF Web-to-Markdown
md = api.scrape_markdown("https://example.com")
```

### JavaScript / TypeScript SDK (`js/` — Zero Dependencies)

```js
import { GGLClient } from "./js/index.mjs";

const api = new GGLClient(process.env.GGL_API_KEY);
const ads = await api.metaAds("skincare", { country: "US", minDays: 21 });
const tx  = await api.youtubeTranscript("dQw4w9WgXcQ", { lang: "en" });
const md  = await api.scrapeMarkdown("https://example.com");
```

---

## 4. Flagship Endpoints

| Category | Endpoint | Cost | Description |
|---|---|---|---|
| Ad Spy | `GET /v1/ads/meta` | 1 cr | Meta/IG Ad Library + built-in `winners` / `testing` / `competitors` analysis |
| Ad Spy | `GET /v1/ads/google/ads` | 3 cr | Google Ads Transparency (Search, YouTube, Shopping) |
| Ad Spy | `GET /v1/ads/tiktok_top` | 2 cr | TikTok Creative Center Top Ads with CTR tiers |
| Ad Spy | `GET /v1/ads/snapchat` | 2 cr | Snapchat Ad Library creatives & advertisers |
| Video | `GET /v1/tiktok/user` | 1 cr | TikTok creator profile, followers, hearts & bio |
| Video | `GET /v1/tiktok/profile_report` | 3 cr | Median views, posting cadence & breakout videos |
| Video | `GET /v1/youtube/transcript` | 1 cr | Timestamped YouTube transcript (`&addons=ai_summary` optional) |
| Video | `GET /v1/youtube/search` | 1 cr | Live YouTube search results |
| Video | `GET /v1/douyin/trending` | 1 cr | Real-time Douyin hot-search viral board |
| Social | `GET /v1/instagram/user` | 1 cr | Public Instagram profile metrics |
| Social | `GET /v1/facebook/page/posts` | 2 cr | Public Facebook Page posts & engagement |
| Dev | `GET /v1/github/trending` | 1 cr | GitHub trending repositories by language & timeframe |
| Streaming | `GET /v1/twitch/channel` | 1 cr | Twitch live status, viewers & channel info |
| Streaming | `GET /v1/kick/channel` | 1 cr | Kick live streamer metrics |
| Web / RAG | `GET /v1/scrape/markdown` | 1 cr | Stealth TLS Web-to-Markdown for AI agents & RAG |
| E-com | `GET /v1/web/store` | 1 cr | E-commerce platform, pixels, apps & dropship score |

---

## Links & Resources

- **Free API Key (200 credits)**: https://gglapi.com/#signup
- **Developer & MCP Hub**: https://gglapi.com/developers
- **Live 24/7 Uptime Status**: https://gglapi.com/status
- **MCP Discovery Card**: https://gglapi.com/.well-known/mcp.json
- **OpenAPI 3.1 Spec**: https://gglapi.com/spec.json
- **Compare vs Apify**: https://gglapi.com/compare
- **Global n8n Starter Pack**: https://gglapi.com/downloads/ggl-n8n-global-workflows.json
- **Postman Collection**: https://gglapi.com/downloads/ggl-postman-collection.json

## Try Online via Glama MCP Directory

Browse the server's tools, check its quality score, or test live endpoints online using the [Glama MCP Inspector](https://glama.ai/mcp/inspector) on the [GGL API Glama MCP listing](https://glama.ai/mcp/servers/@truongan17012019-hash/gglapi-mcp):

[![GGL API MCP server](https://glama.ai/mcp/servers/@truongan17012019-hash/gglapi-mcp/badge)](https://glama.ai/mcp/servers/@truongan17012019-hash/gglapi-mcp)
