# @gglapi/sdk — Official JavaScript / TypeScript SDK

Zero-dependency ESM client for Node 18+, Cloudflare Workers, Deno, Bun, and modern browsers.

- **200 free never-expiring credits**: https://gglapi.com/#signup
- **Developer & MCP Hub**: https://gglapi.com/developers

```js
import { GGLClient } from "@gglapi/sdk";

const api = new GGLClient(process.env.GGL_API_KEY);

const ads = await api.metaAds("skincare", { country: "US", minDays: 21 });
const transcript = await api.youtubeTranscript("dQw4w9WgXcQ", { lang: "en" });
const shop = await api.shopifyProducts("colourpop.com", 10);
const md = await api.scrapeMarkdown("https://example.com");
```
