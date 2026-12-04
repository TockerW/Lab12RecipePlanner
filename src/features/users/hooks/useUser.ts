import { useQuery } from '@tanstack/react-query';
import { userRepository } from '../api/userRepository';

/**
 * Dependent query: автор завантажується, лише коли відомий authorId
 * (він приходить із відповіді першого запиту — рецепта).
 */
export function useAuthor(authorId: number | undefined) {
  return useQuery({
    queryKey: ['users', 'detail', authorId],
    queryFn: ({ signal }) => userRepository.getById(authorId as number, signal),
    enabled: authorId !== undefined,
    staleTime: 10 * 60_000,
  });
}
