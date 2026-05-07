import { http } from '@/utils/request';

export interface DashboardSummary {
  onlineUsers: number;
  apiLatency: number;
  cacheHits: number;
}

export interface DashboardModule {
  module: string;
  status: string;
  description: string;
}

export interface DashboardPayload {
  summary: DashboardSummary;
  modules: DashboardModule[];
}

export function getDashboardApi(forceRefresh = false) {
  return http<DashboardPayload>({
    url: '/dashboard/summary',
    method: 'get',
    cache: !forceRefresh,
    cacheTtl: 45_000
  });
}
