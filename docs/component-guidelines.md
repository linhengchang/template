# 公共组件开发规范

## 目的

这份文档不是讲 Storybook 怎么开，而是讲这个项目里公共组件应该怎么设计、怎么拆、怎么命名，以及什么时候不该抽成公共组件。

如果你只是想看 Storybook 使用方式，先看：

- `docs/storybook.md`

## 什么叫公共组件

在这个项目里，公共组件通常指：

- 会在多个页面或多个业务模块复用
- 有相对稳定的输入输出
- 可以通过 props 配置行为和展示
- 不依赖某一个页面的私有状态结构

这类组件应该放在：

```bash
src/components
```

## 什么情况应该抽成公共组件

满足下面任意 2 条，通常就可以考虑抽：

- 同样的 UI 结构在两个及以上页面重复出现
- 交互规则一致，只是文案或数据不同
- 页面里已经出现明显复制粘贴
- 后续大概率还会被复用
- 组件本身适合独立在 Storybook 中验收

常见例子：

- 状态卡片
- 标签组件
- 空态组件
- 表单片段
- 通用筛选栏
- 上传卡片
- 结果提示块

## 什么情况不要急着抽

下面这些情况，不建议一开始就抽公共组件：

- 只在一个页面里用一次
- 页面业务逻辑很重，props 设计还不稳定
- 组件名字还说不清，说明抽象层级还没想清楚
- 为了“看起来复用”而硬抽，结果 props 越来越多
- 组件实际上只是一段页面布局，不具备独立语义

判断标准很简单：

如果抽出来后名字依然自然、职责依然清晰，那就值得抽。
如果抽出来只能叫 `CommonBlock`、`InfoWrap`、`ListBox2` 这种名字，通常说明还不该抽。

## 目录规则

### 简单组件

适用于单文件就能说清的组件：

```bash
src/components/StatusTag.tsx
src/components/StatusTag.stories.tsx
```

### 稍复杂组件

如果组件有明显业务域，可按目录分组：

```bash
src/components/metrics/StatusStatCard.tsx
src/components/metrics/StatusStatCard.stories.tsx
```

### 不建议

- 不要把页面专用块放进 `src/components`
- 不要随便创建很深的目录层级
- 不要把完全无关的组件塞进一个大目录里

## 命名规则

### 组件名

- 用明确的业务语义
- 用 PascalCase
- 名字尽量能表达用途，而不是表现形式

推荐：

- `StatusStatCard`
- `UserSummaryPanel`
- `UploadTriggerCard`
- `FilterToolbar`

不推荐：

- `CommonCard`
- `BoxWrap`
- `InfoBlock`
- `ContentItem`

### Props 名

- 尽量简短但有语义
- 布尔值用 `is`、`has`、`show`、`disabled`、`loading` 这类常见前缀
- 事件用 `onXxx`

推荐：

- `loading`
- `status`
- `description`
- `extra`
- `onSubmit`

## 设计规则

### 1. 优先 props 驱动

公共组件尽量通过 props 控制展示和行为，而不是直接依赖：

- 某个页面的 store
- 某个页面的接口返回结构
- 某个页面的路由参数

如果组件直接绑定页面 store，这个组件通常就不是真正的公共组件。

### 2. 尽量职责单一

一个组件尽量只解决一类问题。

例如：

- `StatusStatCard` 负责展示状态统计卡片
- 不要让它同时负责拉数据、弹窗、上传、分页、筛选、跳路由

组件一旦同时承担太多责任，后续一定会变成“很难复用但也不敢删”的东西。

### 3. 少做超大而万能的组件

常见错误是抽一个“万能组件”，最后 props 很多：

- `type`
- `mode`
- `scene`
- `variant`
- `layout`
- `kind`
- `bizType`

如果你发现一个组件已经需要很多分支才能覆盖场景，说明应该拆，而不是继续堆 props。

### 4. 视觉组件优先独立可预览

只要是有明显 UI 的组件，应该尽量能在 Storybook 单独预览。

这样做有几个好处：

- 不需要进业务页面才能调样式
- 产品和设计可以单独看状态
- 回归时更容易发现视觉退化

## 样式规则

这个项目里组件默认遵循：

- 优先 Tailwind CSS
- 复杂样式或共享样式再考虑 Less
- 不要为了一个小组件单独加很多全局样式

推荐做法：

- 布局、间距、颜色、圆角用 Tailwind
- 极少数复杂选择器或复用样式再落 Less

不推荐：

- 新组件一上来就新建全局 less 文件
- 用很多内联 style 替代清晰的类名

## Storybook 规则

公共组件默认要补 story。

最低要求：

- 有 `title`
- 有 `component`
- 有 `Default`

更推荐补这些状态：

- Default
- Loading
- Empty
- Disabled
- Error 或 Warning

如果组件依赖上下文：

- 优先在 story 里用 decorator 补 provider
- 不要为了 story 去污染组件本身实现

如果你不想手写基础模板，可以直接执行：

```bash
npm run story:generate -- src/components/YourComponent.tsx
```

## 开发流程建议

新增公共组件时，建议按这个顺序：

1. 先判断它是不是真的公共组件
2. 在 `src/components` 创建组件
3. 用 props 先做出最小可用版本
4. 创建或生成 `*.stories.tsx`
5. 在 Storybook 里看交互和样式
6. 需要时再接入页面
7. 提交前运行：

```bash
npm run typecheck
npm run build-storybook
```

## 验收标准

一个公共组件至少应该满足这些条件：

- 命名清晰
- props 可理解
- 不强耦合某个页面
- story 能独立展示
- 不需要进业务页面才能验证基础效果

如果组件做完后仍然只能在某一个页面上下文中勉强工作，那它大概率还不是合格的公共组件。

## 页面组件和公共组件的边界

### 放 `src/components`

- 可复用
- 可独立展示
- 职责明确

### 放 `src/pages/.../components`

- 只给某个页面使用
- 严重依赖页面上下文
- 复用价值暂时不明确

边界不清时，先放页面目录更稳妥。确认复用后再上提到 `src/components`。

## 团队默认约定

以后如果需求里出现：

- “做一个公共组件”
- “做一个可复用卡片”
- “做一个通用筛选块”
- “做一个组件库里的组件”

默认按下面标准执行：

- 放 `src/components`
- 补 `*.stories.tsx`
- 进入 Storybook
- 通过 `typecheck`
- 通过 `build-storybook`
