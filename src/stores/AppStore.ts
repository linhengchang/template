import { makeAutoObservable } from 'mobx';
import { appConfig } from '@/config/app';

export class AppStore {
  title = appConfig.title;
  siderCollapsed = false;
  routeReady = false;
  licenseGateEnabled = appConfig.licenseGateEnabled;
  licenseValidated = !appConfig.licenseGateEnabled;

  constructor() {
    makeAutoObservable(this);
  }

  toggleSider() {
    this.siderCollapsed = !this.siderCollapsed;
  }

  setRouteReady(value: boolean) {
    this.routeReady = value;
  }

  setLicenseValidated(value: boolean) {
    this.licenseValidated = value;
  }
}
