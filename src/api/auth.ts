import { http } from '@/utils/request';

export interface LoginParams {
  username: string;
  password: string;
}

export interface AuthPayload {
  accessToken: string;
  userName: string;
  licenseValid: boolean;
}

export function loginApi(payload: LoginParams) {
  return http<AuthPayload>({
    url: '/auth/login',
    method: 'post',
    data: payload
  });
}

export function verifyRouteTokenApi(token: string) {
  return http<AuthPayload>({
    url: '/auth/token-login',
    method: 'post',
    data: { token }
  });
}

export function validateLicenseApi() {
  return http<{ valid: boolean }>({
    url: '/license/validate',
    method: 'get',
    cache: true,
    cacheTtl: 30_000
  });
}
