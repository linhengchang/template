import { lazy, Suspense, useEffect, useState } from 'react';
import { Card, Col, Row, Statistic, Typography, Button, Space, Alert, Skeleton } from 'antd';
import { observer } from 'mobx-react-lite';
import { rootStore } from '@/stores/rootStore';

const ModulesTable = lazy(() => import('@/pages/demo/components/ModulesTable'));
const HeavyAntdPanel = lazy(() => import('@/pages/demo/components/heavy/HeavyAntdPanel'));

const DemoPage = observer(() => {
  const { demoStore, appStore } = rootStore;
  const [showHeavyPanel, setShowHeavyPanel] = useState(false);

  useEffect(() => {
    if (!demoStore.loaded) {
      void demoStore.fetchDashboard();
    }
  }, [demoStore]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Typography.Title level={2} className="!mb-1">
            Demo 首页
          </Typography.Title>
          <Typography.Text type="secondary">
            默认布局已接通，包含头部、内容区、底部，以及左侧菜单。
          </Typography.Text>
        </div>
        <Space>
          <Button onClick={() => demoStore.clearCache()}>清理请求缓存</Button>
          <Button type="primary" onClick={() => demoStore.fetchDashboard(true)} loading={demoStore.loading}>
            刷新数据
          </Button>
        </Space>
      </div>

      <Alert
        type="info"
        showIcon
        message={`License 网关：${appStore.licenseValidated ? '已通过校验' : '未通过校验'}`}
      />

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card bordered={false} className="rounded-2xl">
            <Statistic title="在线用户" value={demoStore.summary.onlineUsers} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card bordered={false} className="rounded-2xl">
            <Statistic title="接口耗时" value={demoStore.summary.apiLatency} suffix="ms" />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card bordered={false} className="rounded-2xl">
            <Statistic title="缓存命中" value={demoStore.summary.cacheHits} suffix="次" />
          </Card>
        </Col>
      </Row>

      <Card bordered={false} className="rounded-2xl">
        <Suspense fallback={<Skeleton active paragraph={{ rows: 6 }} />}>
          <ModulesTable loading={demoStore.loading} dataSource={demoStore.modules} />
        </Suspense>
      </Card>

      <Card bordered={false} className="rounded-2xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <Typography.Title level={4} className="!mb-1">
              交互后加载的重组件示例
            </Typography.Title>
            <Typography.Text type="secondary">
              把 DatePicker、Upload、Modal、复杂 Form 放到真正需要时再加载。
            </Typography.Text>
          </div>
          {!showHeavyPanel ? (
            <Button type="primary" onClick={() => setShowHeavyPanel(true)}>
              加载重组件面板
            </Button>
          ) : (
            <Button onClick={() => setShowHeavyPanel(false)}>卸载重组件面板</Button>
          )}
        </div>

        {showHeavyPanel ? (
          <Suspense fallback={<Skeleton active paragraph={{ rows: 8 }} />}>
            <HeavyAntdPanel onClose={() => setShowHeavyPanel(false)} />
          </Suspense>
        ) : (
          <Alert
            type="warning"
            showIcon
            message="当前未加载重组件面板"
            description="这样默认首页不会提前引入 DatePicker、Upload、Modal、复杂 Form 的运行时代码。"
          />
        )}
      </Card>
    </div>
  );
});

export default DemoPage;
