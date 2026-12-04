/** Ролі: guest — неавторизований користувач, решта приходять з поля role у DummyJSON. */
export type Role = 'guest' | 'user' | 'moderator' | 'admin';

export type AuthenticatedRole = Exclude<Role, 'guest'>;

export interface SessionUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  role: AuthenticatedRole;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

/** DTO: відповіді DummyJSON. */
export interface ApiLoginResponse {
  accessToken: string;
  refreshToken: string;
}

export interface ApiAuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  role?: string;
}
