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
    url: '/api/dashboard/summary',
    method: 'get',
    timeout: 500,
    response: () =>
      success({
        summary: {
          onlineUsers: 1280,
          apiLatency: 86,
          cacheHits: 42
        },
        modules: [
          {
            module: '登录与鉴权',
            status: 'ready',
            description: '支持普通登录、路由 token 登录、未登录跳转'
          },
          {
            module: 'License 网关',
            status: 'ready',
            description: '登录后可接入 license 校验，不通过则阻断页面渲染'
          },
          {
            module: '请求层',
            status: 'ready',
            description: '统一 axios 实例、拦截器、错误提示和缓存控制'
          },
          {
            module: 'IndexedDB 存储',
            status: 'ready',
            description: '适合更大数据量的浏览器本地存储'
          }
        ]
      })
  }
] as MockMethod[];
