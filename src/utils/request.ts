import axios, { type AxiosRequestConfig } from 'axios';
import { message } from 'antd';
import { appConfig } from '@/config/app';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { getRequestCache, setRequestCache } from '@/utils/requestCache';

interface RequestOptions extends AxiosRequestConfig {
  cache?: boolean;
  cacheTtl?: number;
  skipErrorToast?: boolean;
}

interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

function createCacheKey(config: AxiosRequestConfig) {
  const { url = '', method = 'get', params, data } = config;
  return JSON.stringify([method.toLowerCase(), url, params || null, data || null]);
}

export const request = axios.create({
  baseURL: appConfig.apiPrefix,
  timeout: 12_000
});

request.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.accessToken);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers['X-Requested-With'] = 'XMLHttpRequest';
  return config;
});

request.interceptors.response.use(
  (response) => {
    const payload = response.data as ApiResponse<unknown>;
    if (typeof payload?.code === 'number' && payload.code !== 0) {
      return Promise.reject(new Error(payload.message || '请求失败'));
    }
    return payload?.data ?? response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_KEYS.accessToken);
    }
    return Promise.reject(error);
  }
);

export async function http<T>(options: RequestOptions) {
  const requestMethod = (options.method || 'get').toLowerCase();
  const shouldCache = appConfig.requestCacheEnabled && options.cache && requestMethod === 'get';
  const cacheKey = shouldCache ? createCacheKey(options) : '';

  if (shouldCache) {
    const cached = await getRequestCache<T>(cacheKey);
    if (cached !== undefined) {
      return cached;
    }
  }

  try {
    const result = await request.request<unknown, T>(options);
    if (shouldCache) {
      await setRequestCache(cacheKey, result, options.cacheTtl ?? 60_000);
    }
    return result;
  } catch (error) {
    if (!options.skipErrorToast) {
      message.error(error instanceof Error ? error.message : '网络请求异常');
    }
    throw error;
  }
}
