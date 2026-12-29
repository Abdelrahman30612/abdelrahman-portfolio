import type { NextRequest } from "next/server";

/**
 * Best-effort, in-memory rate limiting.
 *
 * NOTE (serverless limitation): this state lives in a single function
 * instance's memory. On Vercel each concurrent instance has its own map and
 * state resets on cold starts, so limits are approximate — they slow down
 * brute-force/spam from one source but are not a hard global cap. For a hard
 * cap, back this with a shared store (e.g. Upstash Redis / Vercel KV).
 */

type Bucket = { hits: number[] };
const buckets = new Map<string, Bucket>();

// Opportunistic cleanup so the map cannot grow unbounded.
function prune(now: number, windowMs: number) {
  if (buckets.size < 1000) return;
  for (const [key, bucket] of buckets) {
    bucket.hits = bucket.hits.filter((t) => now - t < windowMs);
    if (bucket.hits.length === 0) buckets.delete(key);
  }
}

export function clientIp(req: NextRequest): string {
  // Prefer Vercel's own header: x-forwarded-for can be overwritten/spoofed if
  // a proxy/CDN is ever placed in front of Vercel, x-vercel-forwarded-for cannot.
  const forwarded =
    req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export type RateLimitResult = { allowed: boolean; retryAfterSec: number };

/** Check without recording a hit. */
export function checkRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  prune(now, windowMs);
  const bucket = buckets.get(key);
  if (!bucket) return { allowed: true, retryAfterSec: 0 };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);
  if (bucket.hits.length < limit) return { allowed: true, retryAfterSec: 0 };
  const retryAfterSec = Math.max(1, Math.ceil((bucket.hits[0] + windowMs - now) / 1000));
  return { allowed: false, retryAfterSec };
}

export function recordHit(key: string, windowMs: number): void {
  const now = Date.now();
  prune(now, windowMs);
  const bucket = buckets.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);
  bucket.hits.push(now);
  buckets.set(key, bucket);
}

export function clearRateLimit(key: string): void {
  buckets.delete(key);
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * CSRF defense-in-depth for state-changing admin APIs: browsers always send
 * Origin on POST fetches, so reject when Origin is present and its host does
 * not match the request host, or when Sec-Fetch-Site says cross-site.
 * Requests without Origin (non-browser clients) are left to cookie auth.
 */
export function isSameOrigin(req: NextRequest): boolean {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === req.nextUrl.host;
  } catch {
    return false;
  }
}
