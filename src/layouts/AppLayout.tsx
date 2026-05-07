import { Layout, Menu, Button, Avatar, Typography, Space, Tag } from 'antd';
import {
  DashboardOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  SafetyCertificateOutlined
} from '@ant-design/icons';
import { observer } from 'mobx-react-lite';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { rootStore } from '@/stores/rootStore';

const { Header, Sider, Content, Footer } = Layout;

const menuItems = [
  {
    key: '/demo',
    icon: <DashboardOutlined />,
    label: 'Demo 面板'
  }
];

export const AppLayout = observer(() => {
  const navigate = useNavigate();
  const location = useLocation();
  const { appStore, authStore } = rootStore;

  return (
    <Layout className="app-shell">
      <Header className="flex items-center justify-between border-b border-slate-200/60 bg-white/80 px-5 backdrop-blur">
        <Space size="middle">
          <Button
            type="text"
            icon={appStore.siderCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => appStore.toggleSider()}
          />
          <div>
            <Typography.Title level={4} className="!mb-0 !text-slate-900">
              {appStore.title}
            </Typography.Title>
            <Typography.Text type="secondary">React 18 + MobX + Ant Design + Vite</Typography.Text>
          </div>
        </Space>
        <Space size="middle">
          <Tag icon={<SafetyCertificateOutlined />} color={appStore.licenseValidated ? 'success' : 'warning'}>
            {appStore.licenseValidated ? 'License 有效' : 'License 待校验'}
          </Tag>
          <Avatar className="bg-teal-700">{authStore.userName.slice(0, 1).toUpperCase()}</Avatar>
          <Button
            icon={<LogoutOutlined />}
            onClick={() => {
              authStore.logout();
              navigate('/login', { replace: true });
            }}
          >
            退出登录
          </Button>
        </Space>
      </Header>
      <Layout>
        <Sider
          width={240}
          collapsed={appStore.siderCollapsed}
          collapsedWidth={80}
          className="border-r border-slate-200/60 bg-slate-950/95"
        >
          <div className="px-4 py-6 text-sm font-semibold tracking-[0.24em] text-white/75">
            {appStore.siderCollapsed ? 'APP' : 'PROJECT SHELL'}
          </div>
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[location.pathname === '/' ? '/demo' : location.pathname]}
            items={menuItems}
            onClick={({ key }) => navigate(key)}
          />
        </Sider>
        <Layout>
          <Content className="min-h-[calc(100vh-128px)] p-5">
            <div className="panel-surface min-h-full rounded-3xl p-5">
              <Outlet />
            </div>
          </Content>
          <Footer className="border-t border-slate-200/60 bg-transparent text-center text-slate-500">
            Built with Vite, MobX, Ant Design, Tailwind CSS and Less
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
});
