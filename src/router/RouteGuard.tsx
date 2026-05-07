import { useEffect, useState, type PropsWithChildren } from 'react';
import { Spin } from 'antd';
import { observer } from 'mobx-react-lite';
import { Navigate, useLocation, useSearchParams } from 'react-router-dom';
import { LicenseGate } from '@/components/LicenseGate';
import { rootStore } from '@/stores/rootStore';

interface RouteGuardProps {
  publicOnly?: boolean;
}

export const RouteGuard = observer(({ children, publicOnly = false }: PropsWithChildren<RouteGuardProps>) => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const { authStore, appStore } = rootStore;
  const [routeTokenHandled, setRouteTokenHandled] = useState(!token);

  useEffect(() => {
    let active = true;

    if (!token) {
      setRouteTokenHandled(true);
      return () => {
        active = false;
      };
    }

    setRouteTokenHandled(false);
    void authStore.loginByRouteToken(token).finally(() => {
      if (active) {
        setRouteTokenHandled(true);
      }
    });

    return () => {
      active = false;
    };
  }, [authStore, token]);

  useEffect(() => {
    appStore.setRouteReady(true);
  }, [appStore, location.pathname]);

  if (authStore.tokenLoginPending || authStore.bootstrapPending || (token && !routeTokenHandled)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  if (publicOnly && authStore.isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (!publicOnly && !authStore.isAuthenticated) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
  }

  return publicOnly ? <>{children}</> : <LicenseGate>{children}</LicenseGate>;
});
