import { env } from './env';

interface CacheStore {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, ttlSeconds?: number): Promise<void>;
  del(key: string): Promise<void>;
}

// In-memory cache fallback when Redis is not configured
class InMemoryCache implements CacheStore {
  private store = new Map<string, { value: string; expiry: number | null }>();

  async get(key: string): Promise<string | null> {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (entry.expiry && Date.now() > entry.expiry) {
      this.store.delete(key);
      return null;
    }
    return entry.value;
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    this.store.set(key, {
      value,
      expiry: ttlSeconds ? Date.now() + ttlSeconds * 1000 : null,
    });
  }

  async del(key: string): Promise<void> {
    this.store.delete(key);
  }
}

function createCache(): CacheStore {
  if (env.REDIS_URL) {
    // Redis can be added later without code changes
    console.info('[CACHE] Redis URL provided but Redis client not installed. Using in-memory cache.');
  }
  console.info('[CACHE] Using in-memory cache');
  return new InMemoryCache();
}

export const cache = createCache();
