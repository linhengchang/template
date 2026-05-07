import { makeAutoObservable, runInAction } from 'mobx';
import { getDashboardApi, type DashboardModule, type DashboardSummary } from '@/api/dashboard';
import { clearRequestCache } from '@/utils/requestCache';

const defaultSummary: DashboardSummary = {
  onlineUsers: 0,
  apiLatency: 0,
  cacheHits: 0
};

export class DemoStore {
  loading = false;
  loaded = false;
  summary: DashboardSummary = defaultSummary;
  modules: DashboardModule[] = [];

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  async fetchDashboard(forceRefresh = false) {
    this.loading = true;
    try {
      const result = await getDashboardApi(forceRefresh);
      runInAction(() => {
        this.summary = result.summary;
        this.modules = result.modules;
        this.loaded = true;
      });
    } finally {
      runInAction(() => {
        this.loading = false;
      });
    }
  }

  async clearCache() {
    await clearRequestCache();
  }
}
