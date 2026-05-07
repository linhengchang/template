import type { ProxyOptions } from 'vite';
type EnvMap = Record<string, string>;
export declare function createProxyConfig(env: EnvMap): Record<string, string | ProxyOptions>;
export {};
