import { Table, Tag } from 'antd';
import type { DashboardModule } from '@/api/dashboard';

interface ModulesTableProps {
  loading: boolean;
  dataSource: DashboardModule[];
}

const columns = [
  {
    title: '模块',
    dataIndex: 'module'
  },
  {
    title: '状态',
    dataIndex: 'status',
    render: (status: string) => <Tag color={status === 'ready' ? 'success' : 'processing'}>{status}</Tag>
  },
  {
    title: '说明',
    dataIndex: 'description'
  }
];

export default function ModulesTable({ loading, dataSource }: ModulesTableProps) {
  return <Table rowKey="module" loading={loading} columns={columns} dataSource={dataSource} pagination={false} />;
}
