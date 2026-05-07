import { rootStore } from '@/stores/rootStore';

export function initializeApp() {
  void rootStore.authStore.bootstrap();
}
