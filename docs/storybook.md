# Storybook 使用与组件规则

## 结论先说

- 新增 `src/components` 下的公共组件后，**不会自动生成可交互 story**
- 但它会自动出现在 Storybook 的组件索引页里
- 如果你希望它真正能在 Storybook 左侧菜单中单独点开预览，**还需要补一个 `*.stories.tsx` 文件**

当前项目的行为分两层：

1. Storybook 自动收集：
   - `src/components/**/*.stories.tsx`
2. 组件索引页自动扫描：
   - `src/components/**/*.tsx`
   - 并标识该组件是否已有 story

另外现在还支持一个 story 模板生成命令：

- 可为已有组件自动生成基础 `*.stories.tsx`
- 若 story 已存在则不会覆盖

## 如何开启

启动开发模式：

```bash
npm run storybook
```

默认端口：

```bash
http://localhost:6006
```

构建静态文档站：

```bash
npm run build-storybook
```

生成 story 模板：

```bash
npm run story:generate -- src/components/StatusTag.tsx
```

构建产物目录：

```bash
storybook-static
```

## 当前配置位置

- Storybook 主配置：
  - `.storybook/main.ts`
- 全局预览配置：
  - `.storybook/preview.tsx`
- 组件索引页：
  - `src/components/__stories__/ComponentsIndex.stories.tsx`
- 公共组件开发规范：
  - `docs/component-guidelines.md`

## 自动展示规则

### 1. 自动进入左侧 Storybook 菜单

满足下面条件才会自动出现在 Storybook 菜单中：

- 文件位于 `src/components`
- 文件名符合：

```ts
*.stories.tsx
```

例如：

```ts
src/components/Button.stories.tsx
src/components/user/UserCard.stories.tsx
```

如果不想手写 story，可以直接执行：

```bash
npm run story:generate -- src/components/user/UserCard.tsx
```

### 2. 自动进入组件索引页

满足下面条件会自动列在 `Components/Index` 页面中：

- 文件位于 `src/components`
- 文件是 `*.tsx`
- 不是 `*.stories.tsx`
- 不在 `__stories__` 目录内

也就是说，哪怕你只新增了组件文件，还没写 story，它也会先在索引页里显示出来，并标记 `Missing Story`。

## 推荐目录规则

### 简单组件

```tsx
src/components/StatusTag.tsx
src/components/StatusTag.stories.tsx
```

### 复杂组件

```tsx
src/components/user/UserCard.tsx
src/components/user/UserCard.stories.tsx
```

## 推荐 story 写法

最少应该有这些内容：

1. `title`
2. `component`
3. 至少一个可直接预览的状态

示例：

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { StatusTag } from '@/components/StatusTag';

const meta = {
  title: 'Components/StatusTag',
  component: StatusTag,
  tags: ['autodocs']
} satisfies Meta<typeof StatusTag>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    status: 'success'
  }
};
```

## 公共组件规则

新增公共组件时，建议遵守这些规则：

### 1. 放到 `src/components`

- 公共组件不要放到 `src/pages`
- 页面专用拼装块才放页面目录

### 2. 优先做纯展示或低耦合组件

- 尽量通过 props 驱动
- 少直接依赖页面私有状态
- 少直接耦合具体路由页面逻辑

### 3. 可复用组件必须补 story

建议标准：

- 只要是视觉组件
- 只要是业务上会复用
- 只要你希望独立调样式或验收

都应该补 `*.stories.tsx`

### 4. Story 要覆盖关键状态

至少覆盖：

- 默认态
- 空态
- 禁用态
- 加载态
- 异常态

不是每个组件都必须有全部状态，但要覆盖最关键的几种。

### 5. 尽量避免在 story 里写复杂异步逻辑

- story 主要用于预览组件状态
- 复杂数据获取逻辑应尽量 mock 或通过 props 注入

## 对当前项目的建议

这个项目里，新增组件后建议遵循下面流程：

1. 在 `src/components` 新建组件文件
2. 同目录补一个 `*.stories.tsx`
   或执行：

```bash
npm run story:generate -- src/components/YourComponent.tsx
```

3. 跑：

```bash
npm run storybook
```

4. 在 `Components/Index` 检查是否已被识别
5. 在对应 story 页面检查交互和样式
6. 提交前跑：

```bash
npm run build-storybook
```

## 常见误区

### 误区 1

“我新增了 `src/components/Foo.tsx`，为什么左侧没有自动出现？”

原因：

- Storybook 只会自动收集 story 文件
- 组件文件本身不会直接变成一个 story
- 但现在可以用生成命令快速补一个模板

### 误区 2

“组件索引页里有这个组件，为什么不能直接点开组件预览？”

原因：

- 索引页只是扫描结果，不是自动生成的 story
- 要能单独预览，仍然需要 `Foo.stories.tsx`

### 误区 3

“页面里的模块能不能也放到 Storybook？”

可以，但建议先判断：

- 如果是复用组件，放 `src/components`
- 如果是页面私有块，优先留在 `src/pages/.../components`

## 建议执行标准

以后如果你说“新增一个公共组件”，建议默认按下面标准执行：

- 创建组件
- 创建 story，或执行生成命令自动补模板
- 确保出现在 `Components/Index`
- 确保 `build-storybook` 能通过
