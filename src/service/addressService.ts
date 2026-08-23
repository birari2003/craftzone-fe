import { API_URLS } from '../utils/urls';
import { apiRequest } from './apiClient';

export interface Address {
  id: number;
  userId: number;
  fullName: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export type AddressInput = Omit<Address, 'id' | 'userId'>;

export async function fetchAddresses(): Promise<Address[]> {
  return apiRequest<Address[]>(API_URLS.addresses);
}

export async function addAddress(input: Partial<AddressInput>): Promise<Address> {
  return apiRequest<Address>(API_URLS.addresses, { method: 'POST', body: input });
}

export async function updateAddress(id: number, input: Partial<AddressInput>): Promise<Address> {
  return apiRequest<Address>(API_URLS.addressById(id), { method: 'PUT', body: input });
}

export async function deleteAddress(id: number): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(API_URLS.addressById(id), { method: 'DELETE' });
}
