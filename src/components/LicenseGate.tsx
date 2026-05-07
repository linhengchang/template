import type { PropsWithChildren } from 'react';
import { Result, Button } from 'antd';
import { observer } from 'mobx-react-lite';
import { useNavigate } from 'react-router-dom';
import { rootStore } from '@/stores/rootStore';

export const LicenseGate = observer(({ children }: PropsWithChildren) => {
  const navigate = useNavigate();
  const { appStore, authStore } = rootStore;

  if (!appStore.licenseGateEnabled) {
    return <>{children}</>;
  }

  if (appStore.licenseValidated) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Result
        status="warning"
        title="License 校验未通过"
        subTitle="网关层已预留，当前只有通过 license 验证的用户才能进入业务页面。"
        extra={[
          <Button
            key="retry"
            type="primary"
            onClick={() => {
              void authStore.bootstrap();
            }}
          >
            重新校验
          </Button>,
          <Button
            key="logout"
            onClick={() => {
              authStore.logout();
              navigate('/login', { replace: true });
            }}
          >
            返回登录
          </Button>
        ]}
      />
    </div>
  );
});
