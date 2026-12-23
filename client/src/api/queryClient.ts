import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';

function evictOn401(error: unknown) {
  const status = error instanceof Error ? (error as { status?: number }).status : undefined;
  if (status === 401) {
    const { pathname } = window.location;
    if (pathname !== '/login' && pathname !== '/register') {
      window.location.assign('/login');
    }
  }
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: evictOn401 }),
  mutationCache: new MutationCache({ onError: evictOn401 }),
  defaultOptions: { queries: { retry: false } },
});