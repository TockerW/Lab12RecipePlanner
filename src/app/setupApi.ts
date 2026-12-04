import { useAuthStore } from '@/features/auth/store/authStore';
import { setTokenProvider } from '@/shared/api/tokenProvider';

/** Підключає httpClient до сховища сесії (httpClient не залежить від features). */
export function setupApi() {
  setTokenProvider(() => useAuthStore.getState().accessToken);
}
