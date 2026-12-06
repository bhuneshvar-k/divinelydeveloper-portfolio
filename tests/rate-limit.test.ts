import { describe, expect, test } from "vitest";
import { createRateLimiter } from "@/lib/ask/rate-limit";

describe("createRateLimiter", () => {
  test("allows requests up to the limit then blocks", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(limiter.check("a", 0)).toBe(true);
    expect(limiter.check("a", 10)).toBe(true);
    expect(limiter.check("a", 20)).toBe(false);
  });

  test("tracks keys independently", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(limiter.check("a", 0)).toBe(true);
    expect(limiter.check("b", 0)).toBe(true);
  });

  test("allows again once the window has passed", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(limiter.check("a", 0)).toBe(true);
    expect(limiter.check("a", 500)).toBe(false);
    expect(limiter.check("a", 1001)).toBe(true);
  });

  test("forgets expired keys so memory stays bounded under many distinct clients", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, maxKeys: 100 });
    for (let i = 0; i < 1000; i++) limiter.check(`client-${i}`, i);
    expect(limiter.size()).toBeLessThanOrEqual(100);
  });

  test("never grows past maxKeys even when every key is still live", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 60_000, maxKeys: 50 });
    for (let i = 0; i < 500; i++) limiter.check(`client-${i}`, 0);
    expect(limiter.size()).toBeLessThanOrEqual(50);
  });
});
