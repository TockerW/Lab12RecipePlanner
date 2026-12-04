type TokenProvider = () => string | null;

let provider: TokenProvider = () => null;

/**
 * httpClient не залежить від features/auth: застосунок при старті реєструє
 * функцію, яка повертає поточний accessToken (див. app/setupApi.ts).
 */
export function setTokenProvider(next: TokenProvider) {
  provider = next;
}

export function getAccessToken(): string | null {
  return provider();
}
