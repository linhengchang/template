export function createMockConfig(mode, env) {
    var envEnabled = env.VITE_USE_MOCK === 'true';
    var enabled = mode === 'development' ? envEnabled : false;
    return {
        enabled: enabled
    };
}
