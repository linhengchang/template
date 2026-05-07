import type { Meta, StoryObj } from '@storybook/react';
import { Card, List, Tag, Typography } from 'antd';

const componentModules = import.meta.glob('../**/*.tsx');
const storyModules = import.meta.glob('../**/*.stories.@(ts|tsx)');

const storyBaseNames = new Set(
  Object.keys(storyModules).map((path) => path.replace('../', '').replace(/\.stories\.(ts|tsx)$/, ''))
);

const componentEntries = Object.keys(componentModules)
  .filter((path) => !path.includes('.stories.') && !path.includes('/__stories__/'))
  .map((path) => ({
    path: path.replace('../', 'src/components/'),
    name: path.split('/').pop()?.replace('.tsx', '') || 'Unknown',
    hasStory: storyBaseNames.has(path.replace('../', '').replace('.tsx', ''))
  }))
  .sort((a, b) => a.path.localeCompare(b.path));

function ComponentsIndex() {
  return (
    <Card className="w-[720px] max-w-full rounded-3xl">
      <Typography.Title level={3}>src/components 组件索引</Typography.Title>
      <Typography.Paragraph type="secondary">
        新增组件文件后，这里会自动列出 `src/components` 目录中的组件，并标记是否已经有对应 story。
      </Typography.Paragraph>
      <List
        dataSource={componentEntries}
        renderItem={(item) => (
          <List.Item className="!px-0">
            <div className="flex w-full flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Typography.Text strong>{item.name}</Typography.Text>
                <Tag color={item.hasStory ? 'success' : 'warning'}>{item.hasStory ? 'Has Story' : 'Missing Story'}</Tag>
              </div>
              <Tag>{item.path}</Tag>
            </div>
          </List.Item>
        )}
      />
    </Card>
  );
}

const meta = {
  title: 'Components/Index',
  component: ComponentsIndex,
  tags: ['autodocs']
} satisfies Meta<typeof ComponentsIndex>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Overview: Story = {};
