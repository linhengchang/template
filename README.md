# React 18 + MobX + Ant Design + Vite Template

## 技术栈

- React 18
- MobX
- Ant Design 5
- Vite 5
- TypeScript
- Less
- Tailwind CSS
- Axios
- IndexedDB

## 已集成能力

- 默认布局：上中下，中间为左侧菜单 + 右侧内容
- 登录页、路由鉴权、未登录跳转
- 路由 `?token=xxx` 自动登录
- License 网关层预留
- 统一请求拦截器
- GET 请求缓存
- IndexedDB 持久化
- Mock 开关
- Vite dev proxy 独立配置
- 路由懒加载与手动分包

## 配置位置

- 代理配置：[config/proxy.ts](./config/proxy.ts)
- Mock 开关：[config/mock.ts](./config/mock.ts)
- 应用配置：[src/config/app.ts](./src/config/app.ts)
- 环境变量：`.env*`

## 启动

```bash
npm install
npm run dev
```

## Mock 与代理

- 开发环境默认 `VITE_USE_MOCK=true`
- 若接真实后端，可将 `.env.development` 中的 `VITE_USE_MOCK=false`
- 后端地址通过 `VITE_PROXY_TARGET` 控制

## 建议后续补充

- 补接真实权限模型和菜单权限
- 将 license 校验结果细化为过期、禁用、试用等状态
- 为请求缓存增加命名空间和主动失效策略
- 增加单元测试和 E2E

## Ant Design 体积优化说明

- 不再强拆 `antd` 内部依赖树。更有效的是页面级和重组件级懒加载，而不是把 `rc-*` 生态切成很多 vendor chunk
- `AppLayout` 已改为懒加载，登录页不会首屏加载后台壳组件
- Demo 页里的表格已拆成异步组件
- Demo 页新增了“点击后再加载”的重组件面板，用来演示 `DatePicker / Upload / Modal / Form` 的延迟加载模式
- 若继续深度优化，可优先考虑：
  - 避免在全局入口引入不必要的重组件
  - 将大表格、日期组件、上传组件放到独立业务页 chunk
  - 图标只保留实际使用项，避免业务代码层面二次聚合导出
  - 对超大页面继续做组件级 `lazy` 或交互后加载

## 打包分析

```bash
npm run build:analyze
```

- 构建完成后会生成 `dist/stats.html`
- 适合用来观察哪些页面、哪些组件、哪些依赖最重

## Storybook

```bash
npm run storybook
```

- 默认端口 `6006`
- 会自动收集 `src/components/**/*.stories.tsx`
- 当前已提供：
  - `src/components/LicenseGate.stories.tsx`
  - `src/components/__stories__/ComponentsIndex.stories.tsx`

若你后续往 `src/components` 新增组件，只要补对应的 `*.stories.tsx`，就会自动显示在 Storybook 中。

详细规则见：[docs/storybook.md](./docs/storybook.md)

公共组件开发规范见：[docs/component-guidelines.md](./docs/component-guidelines.md)
