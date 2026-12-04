import { QueryClient } from '@tanstack/react-query';

/** QueryClient: кеш server state для всього застосунку. */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  },
});
