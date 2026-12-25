import type { Configuration, HTTPHeaders } from './generated/runtime';

export function bearerToken(token: string): string {
  return /^Bearer\s/i.test(token) ? token : 'Bearer ' + token;
}

type Scheme = [name: string, scopes: string[]];

/** Prefer the last scheme of the previous generator when several credentials exist. */
export async function authorize(
  configuration: Configuration,
  headers: HTTPHeaders,
  alternatives: Scheme[],
): Promise<void> {
  const resolve = configuration.accessToken;
  if (!resolve) return;
  for (const [name, scopes] of alternatives) {
    const token = (await resolve(name, scopes))?.trim();
    if (!token) continue;
    headers.Authorization = bearerToken(token);
    return;
  }
}
