export interface RateLimiterOptions {
  limit: number;
  windowMs: number;
}

export interface RateLimiter {
  /** Returns true if the request is allowed and records it. */
  check: (key: string, now?: number) => boolean;
}

/** Sliding-window limiter held in memory. Best effort on serverless; the platform firewall is the real backstop. */
export function createRateLimiter({ limit, windowMs }: RateLimiterOptions): RateLimiter {
  const hits = new Map<string, number[]>();

  return {
    check(key, now = Date.now()) {
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      hits.set(key, [...recent, now]);
      return true;
    },
  };
}
