import ky from 'ky';
import type { BeforeRequestHook, Input } from 'ky';
import type { ApiResponse } from '@vehiclerental/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1';
let inMemoryToken: string | null = null;

export const getToken = (): string | null => {
  if (inMemoryToken) return inMemoryToken;
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

export const setToken = (token: string | null): void => {
  inMemoryToken = token;
};

/**
 * clearAuth - remove token(s) from memory & storage
 */
export const clearAuth = (): void => {
  inMemoryToken = null;
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
  }
};

/**
 * Type guard: checks whether the input has a headers property that's a Headers instance.
 * This covers both browser Request and ky's internal Request-like object.
 */
const hasHeaders = (input: Input | Request | unknown): input is { headers: Headers } =>
  typeof input === 'object' && input !== null && 'headers' in (input as any) && (input as any).headers instanceof Headers;

/**
 * Auth hook for ky beforeRequest.
 * We intentionally keep it defensive: if the input is a string (URL) we skip — ky will add headers later when building the Request.
 */
const authHook: BeforeRequestHook = (input) => {
  const token = getToken();
  if (!token) return;

  if (hasHeaders(input)) {
    // safe to set header
    input.headers.set('Authorization', `Bearer ${token}`);
  } else {
    // input may be a string or something without headers; do nothing.
    // ky will construct the Request later and there are other hook extension points for node environments.
  }
};

export const api = ky.create({
  prefixUrl: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  throwHttpErrors: false,
  hooks: {
    beforeRequest: [authHook],
  },
});

/**
 * tryRefresh - attempts to refresh JWT using refresh token stored in localStorage.
 * Returns true when succeeded (and sets token), false otherwise.
 *
 * NOTE: this uses a fresh ky instance (no hooks) to avoid recursion.
 */
export const tryRefresh = async (): Promise<boolean> => {
  if (typeof window === 'undefined') return false;
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) return false;

  try {
    const raw = ky.create({ prefixUrl: API_BASE, headers: { 'Content-Type': 'application/json' }, throwHttpErrors: false });
    const res = await raw.post('auth/refresh', { json: { refreshToken } });
    if (res.status === 200) {
      const json = (await res.json().catch(() => ({}))) as ApiResponse<{ token: string; refreshToken?: string }>;
      if (json?.data?.token) {
        const newToken = json.data.token;
        setToken(newToken);
        localStorage.setItem('token', newToken);
        if (json.data.refreshToken) {
          localStorage.setItem('refreshToken', json.data.refreshToken);
        }
        return true;
      }
    }
  } catch (err) {
    // ignore
  }
  // if refresh failed, clear tokens
  clearAuth();
  return false;
};

/**
 * Helpers: perform request, if 401 try refresh once and retry.
 * We implemented this logic here so all wrappers will behave consistently.
 */
const requestWithAuthRetry = async <T,>(fn: () => Promise<Response>): Promise<ApiResponse<T>> => {
  const res = await fn();
  // if unauthorized, try refresh and retry once
  if (res.status === 401) {
    const refreshed = await tryRefresh();
    if (refreshed) {
      // retry original request with new token (api has beforeRequest hook)
      const resRetry = await fn();
      const jsonRetry = await resRetry.json().catch(() => ({}));
      return jsonRetry as ApiResponse<T>;
    }
    // refresh didn't help — return original response JSON (likely contains message)
    const json = await res.json().catch(() => ({}));
    return json as ApiResponse<T>;
  }

  const json = await res.json().catch(() => ({}));
  return json as ApiResponse<T>;
};

/**
 * get/post/put/del using requestWithAuthRetry
 */
export const get = async <T,>(path: string): Promise<ApiResponse<T>> => {
  return requestWithAuthRetry<T>(() => api.get(path));
};

export const post = async <T,>(path: string, body?: any): Promise<ApiResponse<T>> => {
  return requestWithAuthRetry<T>(() => api.post(path, { json: body }));
};

export const put = async <T,>(path: string, body?: any): Promise<ApiResponse<T>> => {
  return requestWithAuthRetry<T>(() => api.put(path, { json: body }));
};

export const del = async <T,>(path: string): Promise<ApiResponse<T>> => {
  return requestWithAuthRetry<T>(() => api.delete(path));
};

/**
 * requestOrThrow — optional helper
 */
export const requestOrThrow = async <T,>(fn: () => Promise<ApiResponse<T>>): Promise<T> => {
  const result = await fn();
  if (!result?.success) {
    const err: any = new Error(result?.message ?? 'API request failed');
    err.response = result;
    throw err;
  }
  return result.data as T;
};
