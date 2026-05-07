import { AppStore } from '@/stores/AppStore';
import { AuthStore } from '@/stores/AuthStore';
import { DemoStore } from '@/stores/DemoStore';

class RootStore {
  appStore = new AppStore();
  authStore = new AuthStore(this.appStore);
  demoStore = new DemoStore();
}

export const rootStore = new RootStore();
