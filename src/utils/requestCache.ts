import { indexedDbStorage } from '@/utils/indexedDb';

export async function getRequestCache<T>(key: string) {
  return indexedDbStorage.getCache<T>(key);
}

export async function setRequestCache(key: string, data: unknown, ttl = 60_000) {
  await indexedDbStorage.setCache(key, data, ttl);
}

export async function clearRequestCache() {
  await indexedDbStorage.clearCache();
}
