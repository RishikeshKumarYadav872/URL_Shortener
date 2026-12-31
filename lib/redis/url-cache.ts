import redis from "./client";

export interface CachedUrl {
  id: string;
  slug: string;
  destination: string;
  expiresAt: string | null;
  isActive: boolean;
}

const CACHE_PREFIX = "url:";
const DEFAULT_TTL = 60 * 60 * 24; // 24 hours

// Slugs are unique across the whole app, so every reader and writer uses the same key.
function cacheKey(slug: string): string {
  return `${CACHE_PREFIX}${slug}`;
}

export async function getCachedUrl(slug: string): Promise<CachedUrl | null> {
  if (!redis) return null;
  try {
    const data = await redis.get<CachedUrl>(cacheKey(slug));
    return data;
  } catch (e) {
    console.error("Redis GET error:", e);
    return null;
  }
}

export async function setCachedUrl(data: CachedUrl): Promise<void> {
  if (!redis) return;
  try {
    let ttl = DEFAULT_TTL;
    if (data.expiresAt) {
      const timeUntilExpiry = Math.floor(
        (new Date(data.expiresAt).getTime() - Date.now()) / 1000
      );
      if (timeUntilExpiry <= 0) return; // don't cache expired
      ttl = Math.min(ttl, timeUntilExpiry);
    }
    await redis.set(cacheKey(data.slug), data, { ex: ttl });
  } catch (e) {
    console.error("Redis SET error:", e);
  }
}

export async function invalidateCachedUrl(slug: string): Promise<void> {
  if (!redis) return;
  try {
    await redis.del(cacheKey(slug));
  } catch (e) {
    console.error("Redis DEL error:", e);
  }
}
