import type { MockMethod } from 'vite-plugin-mock';

function success(data: unknown) {
  return {
    code: 0,
    message: 'ok',
    data
  };
}

export default [
  {
    url: '/api/auth/login',
    method: 'post',
    response: ({ body }) => {
      const userName = body?.username || 'admin';
      return success({
        accessToken: `mock-token-${Date.now()}`,
        userName,
        licenseValid: true
      });
    }
  },
  {
    url: '/api/auth/token-login',
    method: 'post',
    response: ({ body }) => {
      if (!body?.token) {
        return {
          code: 4001,
          message: 'token 无效',
          data: null
        };
      }

      return success({
        accessToken: body.token,
        userName: 'route-user',
        licenseValid: true
      });
    }
  },
  {
    url: '/api/license/validate',
    method: 'get',
    response: () =>
      success({
        valid: true
      })
  }
] as MockMethod[];
