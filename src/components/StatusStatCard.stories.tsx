import type { Meta, StoryObj } from '@storybook/react';
import { Button } from 'antd';
import { StatusStatCard } from '@/components/StatusStatCard';

const meta = {
  title: 'Components/StatusStatCard',
  component: StatusStatCard,
  tags: ['autodocs'],
  args: {
    title: '活跃用户',
    value: '12,480',
    description: '过去 24 小时内有登录行为的用户数量。',
    trend: '较昨日 +12.4%',
    status: 'success'
  }
} satisfies Meta<typeof StatusStatCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Warning: Story = {
  args: {
    title: '接口告警',
    value: 7,
    description: '当前有 7 个接口在过去 10 分钟内平均耗时偏高。',
    trend: '较 1 小时前 +3',
    status: 'warning'
  }
};

export const Danger: Story = {
  args: {
    title: '失败任务',
    value: 18,
    description: '定时任务队列中存在连续失败的任务，请优先排查。',
    trend: '需要立即处理',
    status: 'danger',
    extra: <Button danger size="small">处理</Button>
  }
};

export const Loading: Story = {
  args: {
    title: '数据载入中',
    value: '--',
    loading: true
  }
};
