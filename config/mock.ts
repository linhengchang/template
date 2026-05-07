type EnvMap = Record<string, string>;

export interface MockConfig {
  enabled: boolean;
}

export function createMockConfig(mode: string, env: EnvMap): MockConfig {
  const envEnabled = env.VITE_USE_MOCK === 'true';
  const enabled = mode === 'development' ? envEnabled : false;

  return {
    enabled
  };
}
