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

/* typed wrappers (unchanged) */
export const get = async <T,>(path: string): Promise<ApiResponse<T>> => {
  const res = await api.get(path);
  const json = await res.json().catch(() => ({}));
  return json as ApiResponse<T>;
};

export const post = async <T,>(path: string, body?: any): Promise<ApiResponse<T>> => {
  const res = await api.post(path, { json: body });
  const json = await res.json().catch(() => ({}));
  return json as ApiResponse<T>;
};

export const put = async <T,>(path: string, body?: any): Promise<ApiResponse<T>> => {
  const res = await api.put(path, { json: body });
  const json = await res.json().catch(() => ({}));
  return json as ApiResponse<T>;
};

export const del = async <T,>(path: string): Promise<ApiResponse<T>> => {
  const res = await api.delete(path);
  const json = await res.json().catch(() => ({}));
  return json as ApiResponse<T>;
};

export const requestOrThrow = async <T,>(fn: () => Promise<ApiResponse<T>>): Promise<T> => {
  const result = await fn();
  if (!result?.success) {
    const err: any = new Error(result?.message ?? 'API request failed');
    err.response = result;
    throw err;
  }
  return result.data;
};
