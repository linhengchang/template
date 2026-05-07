export const appConfig = {
  title: import.meta.env.VITE_APP_TITLE || 'React18 MobX Antd Template',
  apiPrefix: import.meta.env.VITE_API_PREFIX || '/api',
  licenseGateEnabled: import.meta.env.VITE_ENABLE_LICENSE_GATE !== 'false',
  requestCacheEnabled: import.meta.env.VITE_ENABLE_REQUEST_CACHE !== 'false',
  useMock: import.meta.env.VITE_USE_MOCK === 'true'
};
