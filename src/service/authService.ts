import { apiRequest } from './apiClient';
import { API_URLS } from '../utils/urls';

export type UserRole = 'admin' | 'seller' | 'customer';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  status: 'active' | 'suspended';
  sellerProfile?: {
    id: number;
    storeName: string;
    storeDescription?: string | null;
    upiId?: string | null;
    qrImageUrl?: string | null;
  };
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

const TOKEN_KEY = 'craftzone_token';
const USER_KEY = 'craftzone_user';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setSession(auth: AuthResponse): void {
  localStorage.setItem(TOKEN_KEY, auth.token);
  localStorage.setItem(USER_KEY, JSON.stringify(auth.user));
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function isAuthenticated(): boolean {
  return !!getToken();
}

export async function registerCustomer(input: {
  name: string;
  email: string;
  phone?: string;
  password: string;
}): Promise<AuthResponse> {
  const response = await apiRequest<AuthResponse>(API_URLS.register, {
    method: 'POST',
    body: input,
    token: null,
  });
  setSession(response);
  return response;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const response = await apiRequest<AuthResponse>(API_URLS.login, {
    method: 'POST',
    body: { email, password },
    token: null,
  });
  setSession(response);
  return response;
}

export async function fetchMe(): Promise<AuthUser> {
  return apiRequest<AuthUser>(API_URLS.me);
}

export async function updateProfile(input: { name?: string; email?: string; phone?: string | null }): Promise<AuthUser> {
  const current = getUser();
  if (!current) throw new Error('Not signed in');
  // Server response nests role as {id, name}; keep the client's flat AuthUser shape,
  // only overwriting the fields this endpoint actually changes.
  const response = await apiRequest<{ name: string; email: string; phone: string | null }>(API_URLS.userById(current.id), {
    method: 'PUT',
    body: input,
  });
  const updated: AuthUser = { ...current, name: response.name, email: response.email, phone: response.phone };
  localStorage.setItem(USER_KEY, JSON.stringify(updated));
  return updated;
}

export async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  await apiRequest<{ message: string }>(API_URLS.changePassword, {
    method: 'POST',
    body: { currentPassword, newPassword },
  });
}

export function logout(): void {
  clearToken();
}
