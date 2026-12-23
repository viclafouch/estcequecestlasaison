import { QueryClient } from '@tanstack/react-query'
import { createRouter } from '@tanstack/react-router'
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query'
import { clientEnv } from '@/env'
import { routeTree } from './routeTree.gen'

const DEFAULT_STALE_TIME_MS = 30_000
const DEFAULT_GC_TIME_MS = 300_000

export function getRouter() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_STALE_TIME_MS,
        gcTime: DEFAULT_GC_TIME_MS,
        refetchOnWindowFocus: clientEnv.PROD,
        networkMode: 'online',
        retry: false
      },
      mutations: {
        retry: false,
        networkMode: 'online',
        gcTime: DEFAULT_GC_TIME_MS
      }
    }
  })

  const router = createRouter({
    routeTree,
    context: {
      queryClient
    },
    defaultPreload: 'intent',
    defaultPreloadDelay: 50,
    defaultPreloadStaleTime: 30_000,
    defaultPendingMs: 1000,
    defaultPendingMinMs: 200,
    notFoundMode: 'fuzzy',
    defaultViewTransition: true,
    scrollRestoration: false
  })

  setupRouterSsrQueryIntegration({
    router,
    queryClient
  })

  return router
}

declare module '@tanstack/react-router' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- the router reads its type through interface merging, a type alias cannot merge
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
