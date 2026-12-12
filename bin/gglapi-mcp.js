#!/usr/bin/env node
/**
 * @gglapi/mcp — Zero-dependency stdio-to-Streamable-HTTP MCP bridge for GGL API.
 *
 * Connects Claude Desktop, Cursor, Windsurf, Cline, Smithery, Glama, or any stdio
 * MCP client directly to https://gglapi.com/mcp (115+ live social, ad-library,
 * e-commerce, and web-to-markdown tools).
 *
 * Env:
 *   GGL_API_KEY   (required) Your scapi_... key — get 200 free credits at https://gglapi.com/#signup
 *   GGL_MCP_URL   (optional) Override MCP endpoint (default: https://gglapi.com/mcp)
 */
import readline from "node:readline";

const MCP_URL = (process.env.GGL_MCP_URL || "https://gglapi.com/mcp").trim();
const API_KEY = (process.env.GGL_API_KEY || process.env.SCAPI_KEY || "").trim();

function writeMsg(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function logErr(msg) {
  process.stderr.write(`[gglapi-mcp] ${msg}\n`);
}

async function forward(req) {
  if (!API_KEY) {
    if (req.id !== undefined && req.id !== null) {
      writeMsg({
        jsonrpc: "2.0",
        id: req.id,
        error: {
          code: -32001,
          message: "GGL_API_KEY is not set. Get 200 free never-expiring credits at https://gglapi.com/#signup",
        },
      });
    }
    return;
  }

  try {
    const res = await fetch(MCP_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Bearer ${API_KEY}`,
        "X-Scapi-Key": API_KEY,
        "User-Agent": "gglapi-mcp/1.0.0",
      },
      body: JSON.stringify(req),
    });

    if (res.status === 202 || res.status === 204) {
      return; // JSON-RPC notification acknowledged
    }

    const text = await res.text();
    if (!text.trim()) {
      return;
    }

    let payload;
    try {
      payload = JSON.parse(text);
    } catch {
      if (req.id !== undefined && req.id !== null) {
        writeMsg({
          jsonrpc: "2.0",
          id: req.id,
          error: {
            code: -32603,
            message: `Upstream returned HTTP ${res.status}: ${text.slice(0, 240)}`,
          },
        });
      }
      return;
    }

    if (req.id !== undefined && req.id !== null) {
      writeMsg(payload);
    }
  } catch (err) {
    if (req.id !== undefined && req.id !== null) {
      writeMsg({
        jsonrpc: "2.0",
        id: req.id,
        error: {
          code: -32603,
          message: `Network error contacting ${MCP_URL}: ${err?.message || err}`,
        },
      });
    } else {
      logErr(`Notification error: ${err?.message || err}`);
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch (err) {
    logErr(`Invalid JSON line ignored: ${err?.message || err}`);
    return;
  }
  forward(req);
});

rl.on("close", () => {
  process.exit(0);
});
