import { Card, Skeleton, Tag, Typography } from 'antd';
import classNames from 'classnames';
import type { ReactNode } from 'react';

type StatusTone = 'neutral' | 'success' | 'warning' | 'danger';

export interface StatusStatCardProps {
  title: string;
  value: string | number;
  description?: string;
  trend?: string;
  status?: StatusTone;
  loading?: boolean;
  extra?: ReactNode;
}

const statusMap: Record<StatusTone, { tagColor: string; valueClassName: string }> = {
  neutral: {
    tagColor: 'default',
    valueClassName: 'text-slate-900'
  },
  success: {
    tagColor: 'success',
    valueClassName: 'text-emerald-600'
  },
  warning: {
    tagColor: 'warning',
    valueClassName: 'text-amber-600'
  },
  danger: {
    tagColor: 'error',
    valueClassName: 'text-rose-600'
  }
};

export function StatusStatCard({
  title,
  value,
  description,
  trend,
  status = 'neutral',
  loading = false,
  extra
}: StatusStatCardProps) {
  const currentStatus = statusMap[status];

  return (
    <Card bordered={false} className="w-[340px] max-w-full rounded-[28px] shadow-panel">
      {loading ? (
        <Skeleton active paragraph={{ rows: 3 }} />
      ) : (
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Typography.Text type="secondary">{title}</Typography.Text>
              <Typography.Title
                level={2}
                className={classNames('!mb-0 !mt-2 text-[32px] leading-none', currentStatus.valueClassName)}
              >
                {value}
              </Typography.Title>
            </div>
            <div className="flex items-center gap-2">
              <Tag color={currentStatus.tagColor}>{status.toUpperCase()}</Tag>
              {extra}
            </div>
          </div>

          {trend ? (
            <div className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {trend}
            </div>
          ) : null}

          {description ? (
            <Typography.Paragraph className="!mb-0 !text-slate-500">{description}</Typography.Paragraph>
          ) : null}
        </div>
      )}
    </Card>
  );
}
