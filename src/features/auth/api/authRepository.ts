import { HttpError } from '@/shared/api/errors';
import { httpClient } from '@/shared/api/httpClient';
import type {
  ApiAuthUser,
  ApiLoginResponse,
  AuthenticatedRole,
  LoginCredentials,
  SessionUser,
} from '../model/types';

/** Роль з API → роль застосунку. Невідомі значення вважаються звичайним користувачем. */
function toRole(apiRole: string | undefined): AuthenticatedRole {
  if (apiRole === 'admin' || apiRole === 'moderator') return apiRole;
  return 'user';
}

function toSessionUser(user: ApiAuthUser): SessionUser {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    image: user.image,
    role: toRole(user.role),
  };
}

export const authRepository = {
  /** POST /auth/login: повертає accessToken. */
  async login({ username, password }: LoginCredentials, signal?: AbortSignal) {
    try {
      const data = await httpClient.post<ApiLoginResponse>(
        '/auth/login',
        { username, password, expiresInMins: 60 },
        { signal },
      );
      return { accessToken: data.accessToken };
    } catch (error) {
      // DummyJSON відповідає 400 на невірні облікові дані.
      if (error instanceof HttpError && error.status === 400) {
        throw new Error('Невірний логін або пароль.');
      }
      throw error;
    }
  },

  /** GET /auth/me з Authorization: Bearer (токен береться з provider або передається явно). */
  async getCurrentUser(options: { signal?: AbortSignal; token?: string } = {}) {
    const user = await httpClient.get<ApiAuthUser>('/auth/me', { auth: true, ...options });
    return toSessionUser(user);
  },
};
