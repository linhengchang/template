import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { viteMockServe } from 'vite-plugin-mock';
import { visualizer } from 'rollup-plugin-visualizer';
import { createMockConfig } from './config/mock';
import { createProxyConfig } from './config/proxy';
export default defineConfig(function (_a) {
    var mode = _a.mode;
    var env = loadEnv(mode, process.cwd(), '');
    var mockConfig = createMockConfig(mode, env);
    var isAnalyze = mode === 'analyze';
    return {
        plugins: [
            react(),
            viteMockServe({
                mockPath: 'mock',
                enable: mockConfig.enabled,
                logger: true,
                watchFiles: true
            }),
            isAnalyze
                ? visualizer({
                    filename: 'dist/stats.html',
                    gzipSize: true,
                    brotliSize: true,
                    open: false
                })
                : null
        ].filter(Boolean),
        resolve: {
            alias: {
                '@': path.resolve(__dirname, 'src')
            }
        },
        css: {
            devSourcemap: mode === 'development',
            preprocessorOptions: {
                less: {
                    javascriptEnabled: true
                }
            }
        },
        server: {
            host: '0.0.0.0',
            port: Number(env.VITE_PORT || 5173),
            open: false,
            proxy: createProxyConfig(env)
        },
        preview: {
            host: '0.0.0.0',
            port: Number(env.VITE_PREVIEW_PORT || 4173)
        },
        optimizeDeps: {
            include: ['react', 'react-dom', 'react-router-dom', 'mobx', 'mobx-react-lite']
        },
        build: {
            target: 'es2020',
            sourcemap: false,
            cssCodeSplit: true,
            chunkSizeWarningLimit: 700,
            reportCompressedSize: true,
            rollupOptions: {
                treeshake: 'recommended',
                output: {
                    manualChunks: function (id) {
                        if (!id.includes('node_modules')) {
                            return undefined;
                        }
                        if (id.includes('/react/') ||
                            id.includes('/react-dom/') ||
                            id.includes('/scheduler/') ||
                            id.includes('/react-router/') ||
                            id.includes('/@remix-run/')) {
                            return 'react';
                        }
                        if (id.includes('/mobx/') || id.includes('/mobx-react-lite/')) {
                            return 'mobx';
                        }
                        if (id.includes('/axios/') || id.includes('/dayjs/') || id.includes('/idb/') || id.includes('/classnames/')) {
                            return 'vendor-utils';
                        }
                        return undefined;
                    }
                }
            }
        }
    };
});
