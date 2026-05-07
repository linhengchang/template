import { makeAutoObservable, runInAction } from 'mobx';
import type { LoginParams } from '@/api/auth';
import { loginApi, validateLicenseApi, verifyRouteTokenApi } from '@/api/auth';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { indexedDbStorage } from '@/utils/indexedDb';
import type { AppStore } from '@/stores/AppStore';

export class AuthStore {
  token = localStorage.getItem(STORAGE_KEYS.accessToken) || '';
  userName = '';
  loginPending = false;
  tokenLoginPending = false;
  bootstrapPending = true;

  constructor(private readonly appStore: AppStore) {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get isAuthenticated() {
    return Boolean(this.token);
  }

  async bootstrap() {
    try {
      const cachedProfile = await indexedDbStorage.get<{ userName: string }>(STORAGE_KEYS.userProfile);
      if (cachedProfile?.userName) {
        runInAction(() => {
          this.userName = cachedProfile.userName;
        });
      }

      if (this.token && this.appStore.licenseGateEnabled) {
        const result = await validateLicenseApi();
        runInAction(() => {
          this.appStore.setLicenseValidated(result.valid);
        });
      }
    } finally {
      runInAction(() => {
        this.bootstrapPending = false;
      });
    }
  }

  async login(payload: LoginParams) {
    this.loginPending = true;
    try {
      const result = await loginApi(payload);
      await this.persistAuth(result.accessToken, result.userName, result.licenseValid);
    } finally {
      runInAction(() => {
        this.loginPending = false;
      });
    }
  }

  async loginByRouteToken(token: string) {
    if (!token || this.tokenLoginPending) {
      return;
    }

    this.tokenLoginPending = true;
    try {
      const result = await verifyRouteTokenApi(token);
      await this.persistAuth(result.accessToken, result.userName, result.licenseValid);
    } finally {
      runInAction(() => {
        this.tokenLoginPending = false;
      });
    }
  }

  async persistAuth(token: string, userName: string, licenseValid: boolean) {
    localStorage.setItem(STORAGE_KEYS.accessToken, token);
    await indexedDbStorage.set(STORAGE_KEYS.userProfile, { userName });
    runInAction(() => {
      this.token = token;
      this.userName = userName;
      this.appStore.setLicenseValidated(licenseValid);
    });
  }

  logout() {
    localStorage.removeItem(STORAGE_KEYS.accessToken);
    void indexedDbStorage.delete(STORAGE_KEYS.userProfile);
    runInAction(() => {
      this.token = '';
      this.userName = '';
      this.appStore.setLicenseValidated(!this.appStore.licenseGateEnabled);
    });
  }
}
