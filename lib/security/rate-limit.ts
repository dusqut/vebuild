interface Bucket {
  timestamps: number[];
}

const stores = new Map<string, Map<string, Bucket>>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * Sliding-window IP rate limiter.
 * Keeps abuse protection lightweight with zero external infrastructure required.
 */
export function checkRateLimit(
  namespace: string,
  key: string,
  maxRequests: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  let nsMap = stores.get(namespace);
  if (!nsMap) {
    nsMap = new Map<string, Bucket>();
    stores.set(namespace, nsMap);
  }

  // Opportunistic cleanup to keep memory bounded
  if (nsMap.size > 500) {
    for (const [k, bucket] of nsMap.entries()) {
      const fresh = bucket.timestamps.filter((ts) => now - ts < windowMs);
      if (fresh.length === 0) {
        nsMap.delete(k);
      } else {
        bucket.timestamps = fresh;
      }
    }
  }

  const bucket = nsMap.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < windowMs);

  if (bucket.timestamps.length >= maxRequests) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    nsMap.set(key, bucket);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  bucket.timestamps.push(now);
  nsMap.set(key, bucket);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - bucket.timestamps.length),
    retryAfterSeconds: 0,
  };
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
}
