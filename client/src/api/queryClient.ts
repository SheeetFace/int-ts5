import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { sessionQueryKey } from '../hooks/useSession';

const GUEST_PATHS = ['/login', '/register'];

function evictOn401(error: unknown) {
  const status = error instanceof Error ? (error as { status?: number }).status : undefined;
  if (status !== 401) return;
  if (GUEST_PATHS.includes(window.location.pathname)) return;
  if (!queryClient.getQueryData(sessionQueryKey)) return;
  queryClient.clear();
  window.location.assign('/login');
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: evictOn401 }),
  mutationCache: new MutationCache({ onError: evictOn401 }),
  defaultOptions: { queries: { retry: false } },
});