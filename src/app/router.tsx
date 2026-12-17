import { createBrowserHistory, createRootRoute, createRoute, createRouter, notFound, type RouterHistory } from '@tanstack/react-router';
import { AppLayout } from '@/components/layout/AppLayout';
import { NotFound, RouteError } from '@/components/layout/RouteError';
import { findScene } from '@/features/simulation/scenes';
import { HomePage } from '@/routes/HomePage';
import { SimulationPage } from '@/routes/SimulationPage';

const rootRoute = createRootRoute({
  component: AppLayout,
  errorComponent: RouteError,
  notFoundComponent: NotFound,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

export const sceneRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/$sceneId',
  loader: ({ params }) => {
    const scene = findScene(params.sceneId);
    if (!scene) throw notFound();
    return scene;
  },
  // Scenes are static and the engine keeps its own state; never refetch.
  staleTime: Infinity,
  component: function SceneRouteComponent() {
    return <SimulationPage scene={sceneRoute.useLoaderData()} />;
  },
});

const routeTree = rootRoute.addChildren([indexRoute, sceneRoute]);

export function migrateLegacyHashRoute() {
  const { pathname, hash, origin } = window.location;
  if (pathname !== '/' || !hash.startsWith('#/') || hash.startsWith('#//') || hash.startsWith('#/\\')) return;
  const url = new URL(hash.slice(1), origin);
  if (url.origin !== origin) return;
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
}

export function createAppRouter(history: RouterHistory = createBrowserHistory()) {
  return createRouter({ routeTree, history, scrollRestoration: true });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createAppRouter>;
  }
}
