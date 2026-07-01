import { API_URLS } from '../utils/urls';
import { apiRequest, DEFAULT_ADMIN_AUTH_TOKEN } from './apiClient';

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string;
}

export interface CustomerPayload {
  name: string;
  email: string;
  phone?: string;
  password?: string;
}

export async function registerCustomer(data: CustomerPayload): Promise<Customer> {
  return apiRequest<Customer>(API_URLS.customers, {
    method: 'POST',
    token: null,
    body: data,
  });
}

export async function fetchCustomers(token = DEFAULT_ADMIN_AUTH_TOKEN): Promise<Customer[]> {
  return apiRequest<Customer[]>(API_URLS.customers, { token });
}

export async function fetchCustomerById(id: string | number, token = DEFAULT_ADMIN_AUTH_TOKEN): Promise<Customer> {
  return apiRequest<Customer>(API_URLS.customerById(id), { token });
}

export async function updateCustomer(
  id: string | number,
  data: Partial<CustomerPayload>,
  token = DEFAULT_ADMIN_AUTH_TOKEN,
): Promise<Customer> {
  return apiRequest<Customer>(API_URLS.customerById(id), {
    method: 'PUT',
    token,
    body: data,
  });
}

export async function deleteCustomer(id: string | number, token = DEFAULT_ADMIN_AUTH_TOKEN): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(API_URLS.customerById(id), {
    method: 'DELETE',
    token,
  });
}
