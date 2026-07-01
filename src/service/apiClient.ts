import { getToken } from './authService';

export const DEFAULT_ADMIN_AUTH_TOKEN = 'admin';
export const DEFAULT_SUPER_ADMIN_AUTH_TOKEN = 'superadmin-token';

type ApiRequestOptions = Omit<RequestInit, 'body' | 'headers'> & {
  body?: unknown;
  headers?: HeadersInit;
  token?: string | null;
};

export async function apiRequest<T>(url: string, options: ApiRequestOptions = {}): Promise<T> {
  const { body, headers, token, ...requestOptions } = options;
  const authToken = token === undefined ? getToken() : token;
  const requestHeaders: HeadersInit = {
    ...(body ? { 'Content-Type': 'application/json' } : {}),
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    ...headers,
  };

  const response = await fetch(url, {
    ...requestOptions,
    headers: requestHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  const contentType = response.headers.get('content-type') || '';
  const responseText = await response.text();
  const data = responseText && contentType.includes('application/json')
    ? JSON.parse(responseText)
    : responseText || null;

  if (!response.ok) {
    const message =
      typeof data === 'object' && data !== null
        ? data.error || data.message
        : data;
    throw new Error(message || `API request failed with status ${response.status}`);
  }

  return data as T;
}

export function isMissingEndpointError(error: unknown): boolean {
  return error instanceof Error && (error.message.includes('Cannot GET') || error.message.includes('404'));
}
