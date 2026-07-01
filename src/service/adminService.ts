import { API_URLS } from '../utils/urls';
import {
  apiRequest,
  DEFAULT_ADMIN_AUTH_TOKEN,
  DEFAULT_SUPER_ADMIN_AUTH_TOKEN,
} from './apiClient';

export interface Admin {
  id: number;
  name: string;
  email: string;
  phone?: string;
  roleId?: number;
  role?: {
    id: number;
    name: 'admin' | 'super admin';
  };
}

export interface AdminPayload {
  name: string;
  email: string;
  phone?: string;
  password?: string;
  roleId: number;
}

export async function fetchAdmins(token = DEFAULT_ADMIN_AUTH_TOKEN): Promise<Admin[]> {
  return apiRequest<Admin[]>(API_URLS.admins, { token });
}

export async function fetchAdminById(id: string | number, token = DEFAULT_ADMIN_AUTH_TOKEN): Promise<Admin> {
  return apiRequest<Admin>(API_URLS.adminById(id), { token });
}

export async function registerAdmin(data: AdminPayload): Promise<Admin> {
  return apiRequest<Admin>(API_URLS.admins, {
    method: 'POST',
    token: DEFAULT_SUPER_ADMIN_AUTH_TOKEN,
    body: data,
  });
}

export async function updateAdmin(
  id: string | number,
  data: Partial<AdminPayload>,
  token = DEFAULT_ADMIN_AUTH_TOKEN,
): Promise<Admin> {
  return apiRequest<Admin>(API_URLS.adminById(id), {
    method: 'PUT',
    token,
    body: data,
  });
}

export async function deleteAdmin(id: string | number, token = DEFAULT_SUPER_ADMIN_AUTH_TOKEN): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(API_URLS.adminById(id), {
    method: 'DELETE',
    token,
  });
}
