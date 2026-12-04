export const authKeys = {
  all: ['auth'] as const,
  me: (token: string | null) => ['auth', 'me', token] as const,
};
