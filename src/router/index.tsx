import { Suspense } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { Spin } from 'antd';
import { routes } from '@/router/routes';

const fallback = (
  <div className="flex min-h-screen items-center justify-center">
    <Spin size="large" />
  </div>
);

function wrapRouteWithSuspense(route: RouteObject): RouteObject {
  const wrappedRoute: RouteObject = {
    ...route,
    element: route.element ? <Suspense fallback={fallback}>{route.element}</Suspense> : route.element
  };

  if ('children' in route && route.children) {
    wrappedRoute.children = route.children.map(wrapRouteWithSuspense);
  }

  return wrappedRoute;
}

export const router = createBrowserRouter(routes.map(wrapRouteWithSuspense));
