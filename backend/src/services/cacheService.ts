/**
 * Cache Service
 * Provides caching functionality (uses Redis if available, otherwise in-memory)
 */

import { createClient } from 'redis';

let redisClient: ReturnType<typeof createClient> | null = null;
const memoryCache = new Map<string, { data: any; expiry: number }>();

/**
 * Initialize Redis client
 */
export async function initializeCache(): Promise<void> {
  try {
    if (process.env.REDIS_URL) {
      redisClient = createClient({ url: process.env.REDIS_URL });
      await redisClient.connect();
      console.log('Redis cache connected');
    } else {
      console.log('Redis not configured, using in-memory cache');
    }
  } catch (error) {
    console.warn('Failed to connect to Redis, using in-memory cache:', error);
  }
}

/**
 * Get value from cache
 */
export async function getCache(key: string): Promise<any | null> {
  try {
    if (redisClient && redisClient.isOpen) {
      const value = await redisClient.get(key);
      return value ? JSON.parse(value) : null;
    } else {
      // Use in-memory cache
      const cached = memoryCache.get(key);
      if (cached && cached.expiry > Date.now()) {
        return cached.data;
      }
      memoryCache.delete(key);
      return null;
    }
  } catch (error) {
    console.error('Cache get error:', error);
    return null;
  }
}

/**
 * Set value in cache
 */
export async function setCache(key: string, value: any, ttl: number = 3600): Promise<void> {
  try {
    if (redisClient && redisClient.isOpen) {
      await redisClient.setEx(key, ttl, JSON.stringify(value));
    } else {
      // Use in-memory cache
      memoryCache.set(key, {
        data: value,
        expiry: Date.now() + ttl * 1000,
      });
    }
  } catch (error) {
    console.error('Cache set error:', error);
  }
}

/**
 * Delete value from cache
 */
export async function deleteCache(key: string): Promise<void> {
  try {
    if (redisClient && redisClient.isOpen) {
      await redisClient.del(key);
    } else {
      memoryCache.delete(key);
    }
  } catch (error) {
    console.error('Cache delete error:', error);
  }
}

/**
 * Clear all cache
 */
export async function clearCache(): Promise<void> {
  try {
    if (redisClient && redisClient.isOpen) {
      await redisClient.flushDb();
    } else {
      memoryCache.clear();
    }
  } catch (error) {
    console.error('Cache clear error:', error);
  }
}

