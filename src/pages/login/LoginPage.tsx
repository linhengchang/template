import { useState } from 'react';
import { Button, Card, Form, Input, Typography, Alert } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { observer } from 'mobx-react-lite';
import { useLocation, useNavigate } from 'react-router-dom';
import { rootStore } from '@/stores/rootStore';

interface LoginFormValues {
  username: string;
  password: string;
}

const featureList = ['路由鉴权与 token 登录', 'License 网关预留', '请求缓存和 IndexedDB 存储', 'Mock / Proxy 独立配置'];

const LoginPage = observer(() => {
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { authStore } = rootStore;

  const onFinish = async (values: LoginFormValues) => {
    try {
      setErrorMessage('');
      await authStore.login(values);
      const redirect = new URLSearchParams(location.search).get('redirect') || '/';
      navigate(redirect, { replace: true });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : '登录失败');
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-hero-grid bg-[size:28px_28px] opacity-80" />
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl" />
      <div className="absolute -right-10 bottom-10 h-80 w-80 rounded-full bg-cyan-300/25 blur-3xl" />
      <Card className="panel-surface relative z-10 w-full max-w-[980px] overflow-hidden rounded-[32px] border-0">
        <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <section className="rounded-[28px] bg-slate-950 px-8 py-10 text-white">
            <Typography.Text className="!text-emerald-300">PROJECT BOOTSTRAP</Typography.Text>
            <Typography.Title level={1} className="!mt-4 !text-white">
              企业前端中台基础模板
            </Typography.Title>
            <Typography.Paragraph className="!mt-4 !text-slate-300">
              默认集成 React 18、MobX、Ant Design、Vite、Less、Tailwind CSS，并预置常用工程化能力。
            </Typography.Paragraph>
            <div className="mt-8 grid gap-4">
              {featureList.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100">
                  {item}
                </div>
              ))}
            </div>
          </section>
          <section className="flex items-center">
            <div className="w-full px-2 md:px-6">
              <Typography.Title level={2}>登录</Typography.Title>
              <Typography.Paragraph type="secondary">
                演示账号可直接输入任意用户名，密码长度不少于 6 位。
              </Typography.Paragraph>
              {errorMessage ? <Alert className="mb-4" message={errorMessage} type="error" showIcon /> : null}
              <Form layout="vertical" onFinish={onFinish} autoComplete="off">
                <Form.Item
                  name="username"
                  label="用户名"
                  rules={[{ required: true, message: '请输入用户名' }]}
                >
                  <Input prefix={<UserOutlined />} placeholder="admin" size="large" />
                </Form.Item>
                <Form.Item
                  name="password"
                  label="密码"
                  rules={[
                    { required: true, message: '请输入密码' },
                    { min: 6, message: '密码至少 6 位' }
                  ]}
                >
                  <Input.Password prefix={<LockOutlined />} placeholder="123456" size="large" />
                </Form.Item>
                <Form.Item className="mb-0 mt-8">
                  <Button type="primary" htmlType="submit" size="large" block loading={authStore.loginPending}>
                    登录进入系统
                  </Button>
                </Form.Item>
              </Form>
            </div>
          </section>
        </div>
      </Card>
    </div>
  );
});

export default LoginPage;
