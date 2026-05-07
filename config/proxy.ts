import type { ProxyOptions } from 'vite';

type EnvMap = Record<string, string>;

export function createProxyConfig(env: EnvMap): Record<string, string | ProxyOptions> {
  const prefix = env.VITE_PROXY_PREFIX || '/api';
  const target = env.VITE_PROXY_TARGET || 'http://localhost:3000';

  return {
    [prefix]: {
      target,
      changeOrigin: true,
      secure: false,
      ws: true
    }
  };
}
