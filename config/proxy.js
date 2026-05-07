export function createProxyConfig(env) {
    var _a;
    var prefix = env.VITE_PROXY_PREFIX || '/api';
    var target = env.VITE_PROXY_TARGET || 'http://localhost:3000';
    return _a = {},
        _a[prefix] = {
            target: target,
            changeOrigin: true,
            secure: false,
            ws: true
        },
        _a;
}
