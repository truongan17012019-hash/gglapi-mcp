export class GGLAPIError extends Error {
  status: number;
  code: string;
  body: unknown;
  constructor(status: number, code: string, message: string, body?: unknown);
}

export interface GGLClientOptions {
  baseUrl?: string;
  /** Optional Zero-Log BYO proxy (http/https/socks5) forwarded via X-Proxy header */
  proxy?: string;
}

export class GGLClient {
  apiKey: string;
  baseUrl: string;
  constructor(apiKey: string, opts?: string | GGLClientOptions);

  get<T = any>(path: string, params?: Record<string, string | number | boolean | undefined>): Promise<T>;
  post<T = any>(path: string, payload?: Record<string, unknown>): Promise<T>;

  balance(): Promise<any>;

  metaAds(q: string, opts?: { country?: string; minDays?: number; mediaType?: "all" | "image" | "video"; sort?: "top" | "new" | "default"; limit?: number }): Promise<any>;
  metaPageAds(page: string, opts?: { country?: string; sort?: "top" | "new"; limit?: number }): Promise<any>;
  tiktokTopAds(opts?: { country?: string; period?: number; limit?: number }): Promise<any>;
  googleAds(domain: string, opts?: { region?: string; limit?: number }): Promise<any>;
  snapchatAds(q: string, opts?: { limit?: number }): Promise<any>;
  uncloakAdFunnel(url: string, country?: string): Promise<any>;

  tiktokUser(username: string): Promise<any>;
  tiktokPosts(username: string, limit?: number): Promise<any>;
  tiktokProfileReport(username: string): Promise<any>;
  tiktokTrending(limit?: number): Promise<any>;
  tiktokDownload(urlOrId: string): Promise<any>;
  youtubeSearch(q: string, limit?: number): Promise<any>;
  youtubeTranscript(urlOrId: string, opts?: { lang?: string; addons?: string }): Promise<any>;
  youtubeComments(urlOrId: string, limit?: number): Promise<any>;
  douyinTrending(limit?: number): Promise<any>;

  instagramUser(username: string): Promise<any>;
  facebookPagePosts(page: string, limit?: number): Promise<any>;
  facebookPost(url: string): Promise<any>;
  twitterUser(username: string): Promise<any>;
  redditSearch(q: string, limit?: number): Promise<any>;
  githubTrending(opts?: { since?: "daily" | "weekly" | "monthly"; language?: string; limit?: number }): Promise<any>;
  twitchChannel(channel: string): Promise<any>;
  kickChannel(channel: string): Promise<any>;
  mapsSearch(q: string, location: string, limit?: number): Promise<any>;

  shopifyProducts(domain: string, limit?: number): Promise<any>;
  shopifyCatalog(domain: string): Promise<any>;
  amazonSearch(q: string, opts?: { country?: string; limit?: number }): Promise<any>;
  amazonBestsellers(opts?: { country?: string; limit?: number }): Promise<any>;
  detectStore(domain: string): Promise<any>;
  scrapeMarkdown(url: string, country?: string): Promise<any>;

  createBatch(items: Array<Record<string, unknown>>, webhookUrl?: string): Promise<any>;
  getBatch(jobId: string): Promise<any>;
}

export default GGLClient;
