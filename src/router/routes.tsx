import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';
import { RouteGuard } from '@/router/RouteGuard';

const LoginPage = lazy(() => import('@/pages/login/LoginPage'));
const DemoPage = lazy(() => import('@/pages/demo/DemoPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));
const AppLayout = lazy(() => import('@/layouts/AppLayout').then((module) => ({ default: module.AppLayout })));

export const routes: RouteObject[] = [
  {
    path: '/login',
    element: (
      <RouteGuard publicOnly>
        <LoginPage />
      </RouteGuard>
    )
  },
  {
    path: '/',
    element: (
      <RouteGuard>
        <AppLayout />
      </RouteGuard>
    ),
    children: [
      {
        index: true,
        element: <DemoPage />
      },
      {
        path: 'demo',
        element: <DemoPage />
      }
    ]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
];
