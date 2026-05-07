import { openDB, type DBSchema, type IDBPDatabase } from 'idb';

interface AppDatabase extends DBSchema {
  kv: {
    key: string;
    value: unknown;
  };
  request_cache: {
    key: string;
    value: {
      data: unknown;
      expireAt: number;
    };
  };
}

const DB_NAME = 'react18-mobx-antd-template';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<AppDatabase>> | null = null;

function getDatabase() {
  if (!dbPromise) {
    dbPromise = openDB<AppDatabase>(DB_NAME, DB_VERSION, {
      upgrade(database) {
        if (!database.objectStoreNames.contains('kv')) {
          database.createObjectStore('kv');
        }
        if (!database.objectStoreNames.contains('request_cache')) {
          database.createObjectStore('request_cache');
        }
      }
    });
  }

  return dbPromise;
}

export const indexedDbStorage = {
  async set(key: string, value: unknown) {
    const db = await getDatabase();
    await db.put('kv', value, key);
  },
  async get<T>(key: string) {
    const db = await getDatabase();
    return (await db.get('kv', key)) as T | undefined;
  },
  async delete(key: string) {
    const db = await getDatabase();
    await db.delete('kv', key);
  },
  async setCache(key: string, data: unknown, ttl: number) {
    const db = await getDatabase();
    await db.put('request_cache', { data, expireAt: Date.now() + ttl }, key);
  },
  async getCache<T>(key: string) {
    const db = await getDatabase();
    const cached = await db.get('request_cache', key);
    if (!cached) {
      return undefined;
    }
    if (cached.expireAt < Date.now()) {
      await db.delete('request_cache', key);
      return undefined;
    }
    return cached.data as T;
  },
  async clearCache() {
    const db = await getDatabase();
    await db.clear('request_cache');
  }
};
