import { BASE_URL } from '../utils/urls';

export interface LoginResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: 'customer' | 'admin' | 'super admin';
  };
}

export function getToken(): string | null {
  return localStorage.getItem('craftzone_token');
}

export function setToken(token: string): void {
  localStorage.setItem('craftzone_token', token);
}

export function clearToken(): void {
  localStorage.removeItem('craftzone_token');
  localStorage.removeItem('craftzone_user');
}

export function getUser(): LoginResponse['user'] | null {
  const raw = localStorage.getItem('craftzone_user');
  return raw ? JSON.parse(raw) : null;
}

export function isAuthenticated(): boolean {
  return !!getToken();
}

export async function loginCustomer(email: string, password: string): Promise<LoginResponse> {
  // TODO: Replace with actual backend login endpoint when available
  // const response = await fetch(`${BASE_URL}/auth/login`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email, password, role: 'customer' }),
  // });
  // if (!response.ok) {
  //   const err = await response.json();
  //   throw new Error(err.error || 'Login failed');
  // }
  // return await response.json();

  // Mock fallback until backend auth is ready
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        const resp: LoginResponse = {
          token: 'mock-token-customer',
          user: { id: 1, name: email.split('@')[0], email, role: 'customer' },
        };
        resolve(resp);
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 800);
  });
}

export async function loginAdmin(email: string, password: string): Promise<LoginResponse> {
  // TODO: Replace when backend auth exists
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        const resp: LoginResponse = {
          token: 'mock-token-admin',
          user: { id: 1, name: email.split('@')[0], email, role: 'admin' },
        };
        resolve(resp);
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 800);
  });
}
