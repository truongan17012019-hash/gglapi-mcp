/**
 * @gglapi/sdk — Official zero-dependency JavaScript / TypeScript SDK (Node 18+ / Edge / Browser).
 * Docs & 200 free credits: https://gglapi.com/developers
 */
export class GGLAPIError extends Error {
  constructor(status, code, message, body = null) {
    super(`GGL API HTTP ${status} (${code}): ${message}`);
    this.name = "GGLAPIError";
    this.status = status;
    this.code = code;
    this.body = body;
  }
}

export class GGLClient {
  constructor(apiKey, opts = {}) {
    if (!apiKey || !String(apiKey).trim()) {
      throw new Error("apiKey is required — get 200 free credits at https://gglapi.com/#signup");
    }
    const baseUrl = typeof opts === "string" ? opts : (opts.baseUrl || "https://gglapi.com");
    this.apiKey = String(apiKey).trim();
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.headers = {
      "X-Scapi-Key": this.apiKey,
      "Accept": "application/json",
    };
    if (opts && typeof opts === "object" && opts.proxy) {
      this.headers["X-Proxy"] = opts.proxy;
    }
  }

  async get(path, params = {}) {
    const clean = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== null)
    );
    const qs = new URLSearchParams(clean).toString();
    const res = await fetch(`${this.baseUrl}${path}${qs ? "?" + qs : ""}`, { headers: this.headers });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = body?.error || {};
      throw new GGLAPIError(res.status, err.code || `http_${res.status}`, err.message || body?.detail || res.statusText, body);
    }
    return body;
  }

  async post(path, payload = {}) {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: "POST",
      headers: { ...this.headers, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = body?.error || {};
      throw new GGLAPIError(res.status, err.code || `http_${res.status}`, err.message || body?.detail || res.statusText, body);
    }
    return body;
  }

  // Account
  balance() { return this.get("/v1/account/balance"); }

  // Multi-Platform Ad Intelligence
  metaAds(q, opts = {}) {
    return this.get("/v1/ads/meta", {
      q, country: opts.country || "US", min_days: opts.minDays ?? 0,
      media_type: opts.mediaType || "all", sort: opts.sort || "top", limit: opts.limit ?? 30,
    });
  }
  metaPageAds(page, opts = {}) {
    return this.get("/v1/ads/meta/page", { page, country: opts.country || "US", sort: opts.sort || "top", limit: opts.limit ?? 50 });
  }
  tiktokTopAds(opts = {}) {
    return this.get("/v1/ads/tiktok_top", { country: opts.country || "US", period: opts.period ?? 30, limit: opts.limit ?? 20 });
  }
  googleAds(domain, opts = {}) {
    return this.get("/v1/ads/google/ads", { domain, region: opts.region || "US", limit: opts.limit ?? 20 });
  }
  snapchatAds(q, opts = {}) {
    return this.get("/v1/ads/snapchat", { q, limit: opts.limit ?? 20 });
  }
  uncloakAdFunnel(url, country = "US") {
    return this.get("/v1/forensics/ad_funnel", { url, country });
  }

  // TikTok, YouTube & Douyin
  tiktokUser(username) { return this.get("/v1/tiktok/user", { username }); }
  tiktokPosts(username, limit = 10) { return this.get("/v1/tiktok/posts", { username, limit }); }
  tiktokProfileReport(username) { return this.get("/v1/tiktok/profile_report", { username }); }
  tiktokTrending(limit = 20) { return this.get("/v1/tiktok/trending", { limit }); }
  tiktokDownload(urlOrId) { return this.get("/v1/tiktok/video_download", { url_or_id: urlOrId }); }
  youtubeSearch(q, limit = 15) { return this.get("/v1/youtube/search", { q, limit }); }
  youtubeTranscript(urlOrId, opts = {}) {
    return this.get("/v1/youtube/transcript", { url_or_id: urlOrId, lang: opts.lang || "en", addons: opts.addons });
  }
  youtubeComments(urlOrId, limit = 20) { return this.get("/v1/youtube/comments", { url_or_id: urlOrId, limit }); }
  douyinTrending(limit = 20) { return this.get("/v1/douyin/trending", { limit }); }

  // Social & Lead Gen
  instagramUser(username) { return this.get("/v1/instagram/user", { username }); }
  facebookPagePosts(page, limit = 10) { return this.get("/v1/facebook/page/posts", { page, limit }); }
  facebookPost(url) { return this.get("/v1/facebook/post", { url }); }
  twitterUser(username) { return this.get("/v1/twitter/user", { username }); }
  redditSearch(q, limit = 15) { return this.get("/v1/reddit/search", { q, limit }); }
  githubTrending(opts = {}) {
    return this.get("/v1/github/trending", { since: opts.since || "weekly", language: opts.language, limit: opts.limit ?? 20 });
  }
  twitchChannel(channel) { return this.get("/v1/twitch/channel", { channel }); }
  kickChannel(channel) { return this.get("/v1/kick/channel", { channel }); }
  mapsSearch(q, location, limit = 20) { return this.get("/v1/maps/search", { q, location, limit }); }

  // Global E-Commerce & Web-to-Markdown
  shopifyProducts(domain, limit = 20) { return this.get("/v1/ecommerce/shopify", { domain, limit }); }
  shopifyCatalog(domain) { return this.get("/v1/ecommerce/shopify/catalog", { domain }); }
  amazonSearch(q, opts = {}) {
    return this.get("/v1/market/amazon", { q, country: opts.country || "US", limit: opts.limit ?? 20 });
  }
  amazonBestsellers(opts = {}) {
    return this.get("/v1/ecommerce/bestsellers", { platform: "amazon", country: opts.country || "US", limit: opts.limit ?? 20 });
  }
  detectStore(domain) { return this.get("/v1/web/store", { domain }); }
  scrapeMarkdown(url, country = "US") { return this.get("/v1/scrape/markdown", { url, country }); }

  // Batch Jobs
  createBatch(items, webhookUrl) { return this.post("/v1/batch/jobs", { items, webhook_url: webhookUrl }); }
  getBatch(jobId) { return this.get(`/v1/batch/jobs/${jobId}`); }
}

export default GGLClient;
