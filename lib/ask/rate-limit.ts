export interface RateLimiterOptions {
  limit: number;
  windowMs: number;
  /** Upper bound on tracked keys, so a flood of distinct clients cannot exhaust memory. */
  maxKeys?: number;
}

export interface RateLimiter {
  /** Returns true if the request is allowed and records it. */
  check: (key: string, now?: number) => boolean;
  /** Number of keys currently tracked. */
  size: () => number;
}

const DEFAULT_MAX_KEYS = 5_000;

/**
 * Sliding-window limiter held in memory. Best effort on serverless; the platform firewall is the real backstop.
 * When the table is full of live keys it fails closed for new keys rather than growing.
 */
export function createRateLimiter({ limit, windowMs, maxKeys = DEFAULT_MAX_KEYS }: RateLimiterOptions): RateLimiter {
  const hits = new Map<string, number[]>();

  const dropExpired = (now: number): void => {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(key);
    }
  };

  return {
    check(key, now = Date.now()) {
      if (!hits.has(key) && hits.size >= maxKeys) {
        dropExpired(now);
        if (hits.size >= maxKeys) return false;
      }
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      hits.set(key, [...recent, now]);
      return true;
    },
    size: () => hits.size,
  };
}
