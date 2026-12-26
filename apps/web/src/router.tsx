import { QueryClient } from '@tanstack/react-query'
import { createRouter } from '@tanstack/react-router'
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query'
import { routeTree } from './routeTree.gen'

const FRESH_UNTIL_THE_NEXT_DEPLOYMENT = Infinity

export function getRouter() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: FRESH_UNTIL_THE_NEXT_DEPLOYMENT,
        retry: false
      }
    }
  })

  const router = createRouter({
    routeTree,
    context: {
      queryClient
    },
    defaultPreload: 'intent',
    defaultPendingMinMs: 200,
    defaultViewTransition: true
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
